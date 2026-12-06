"""Validate EP001 research artifacts with Python's standard library."""
import csv
from datetime import date
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CUTOFF = date(2026, 12, 5)


def read(name, required):
    with (ROOT / name).open(encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file, strict=True)
        assert reader.fieldnames and set(required) <= set(reader.fieldnames), name
        assert len(reader.fieldnames) == len(set(reader.fieldnames)), name
        rows = list(reader)
    assert rows and all(None not in row and None not in row.values() for row in rows), name
    return rows


def unique(rows, *fields):
    keys = [tuple(row[field] for field in fields) for row in rows]
    assert len(keys) == len(set(keys)), fields


def amount(row, field):
    return Decimal(row[field]) if row[field] else None


sources = read("sources.csv", ["id", "url", "published_date", "reviewed_as_of"])
unique(sources, "id")
source_ids = {row["id"] for row in sources}
for row in sources:
    assert row["url"].startswith("https://"), row
    assert date.fromisoformat(row["reviewed_as_of"]) <= CUTOFF, row
    if len(row["published_date"]) == 10:
        assert date.fromisoformat(row["published_date"]) <= CUTOFF, row


def linked(value, *, allow_blank=False):
    if not value and allow_blank:
        return
    assert value and set(value.split(";")) <= source_ids, value


matrix = read("evidence_matrix.csv", ["claim_id", "source_ids", "status", "next_action"])
unique(matrix, "claim_id")
for item in matrix:
    assert item["status"] and item["next_action"], item
    linked(item["source_ids"], allow_blank=item["status"] == "blocked")

legacy = read("financials.csv", ["metric", "period", "value", "data_type", "source_id", "unit"])
unique(legacy, "period", "metric")
for row in legacy:
    assert row["data_type"] in {"reported", "derived", "guidance"}, row
    assert amount(row, "value") is not None and row["unit"], row
    linked(row["source_id"])

numeric = (
    "revenue_usd_m", "gross_profit_usd_m", "operating_income_usd_m", "net_income_usd_m",
    "data_center_usd_m", "data_center_precision_usd_m", "cfo_usd_m", "property_and_intangibles_usd_m",
    "related_principal_usd_m", "fcf_usd_m", "eps_usd_split_adjusted", "rd_usd_m",
    "sbc_usd_m", "diluted_shares_m_split_adjusted", "cash_usd_m", "assets_usd_m",
    "liabilities_usd_m", "short_debt_usd_m", "long_debt_usd_m",
)
source_columns = ("income_sources", "platform_sources", "cash_flow_sources", "balance_sources")
history = read("financial_history.csv", ["period", "kind", "fiscal_end", "status", *numeric, *source_columns])
unique(history, "period")
by_period = {row["period"]: row for row in history}
quarters = [row for row in history if row["kind"] == "Q"]
annual = [row for row in history if row["kind"] == "FY"]
assert [row["period"] for row in annual] == [f"FY{y}" for y in range(2021, 2027)]
expected = ["FY2024-Q4", *[f"FY{y}-Q{q}" for y in (2025, 2026) for q in range(1, 5)],
            *[f"FY2027-Q{q}" for q in range(1, 4)]]
assert [row["period"] for row in quarters] == expected
ends = [date.fromisoformat(row["fiscal_end"]) for row in quarters]
assert all((later - earlier).days in (91, 98) for earlier, later in zip(ends, ends[1:]))

for row in history:
    period = row["period"]
    assert row["status"] in {"filed_annual", "filed_interim", "furnished_q4", "furnished_10q_delayed"}, row
    assert date.fromisoformat(row["fiscal_end"]) <= CUTOFF, row
    for column in source_columns:
        linked(row[column])
    figures = {name: amount(row, name) for name in numeric}
    assert all(figure is not None and figure.is_finite() for figure in figures.values()), period
    for key in numeric:
        if figures[key] is not None and key != "eps_usd_split_adjusted":
            assert figures[key] == figures[key].to_integral_value(), (period, key)
    revenue = figures["revenue_usd_m"]
    assert 0 < figures["data_center_usd_m"] <= revenue, period
    assert 0 < figures["gross_profit_usd_m"] <= revenue, period
    assert figures["data_center_precision_usd_m"] in (1, 100), period
    assert figures["data_center_usd_m"] % figures["data_center_precision_usd_m"] == 0, period
    assert (figures["cfo_usd_m"] - figures["property_and_intangibles_usd_m"]
            - figures["related_principal_usd_m"] == figures["fcf_usd_m"]), period
    if figures["assets_usd_m"] is not None:
        assert figures["assets_usd_m"] >= figures["liabilities_usd_m"], period
        assert 0 <= figures["short_debt_usd_m"] + figures["long_debt_usd_m"] <= figures["liabilities_usd_m"], period

additive = (*numeric[:5], *numeric[6:10], "rd_usd_m", "sbc_usd_m")
tolerances = {
    "FY2025": {"gross_profit_usd_m": 1, "operating_income_usd_m": 1, "cfo_usd_m": 2,
               "related_principal_usd_m": 1, "fcf_usd_m": 1, "sbc_usd_m": 1},
    "FY2026": {"cfo_usd_m": 1, "property_and_intangibles_usd_m": 1, "sbc_usd_m": 1},
}
notes = []
for year, allowed in tolerances.items():
    year_quarters = [by_period[f"{year}-Q{q}"] for q in range(1, 5)]
    for field in additive:
        delta = sum(amount(row, field) for row in year_quarters) - amount(by_period[year], field)
        assert abs(delta) <= allowed.get(field, 0), (year, field, delta)
        if delta:
            notes.append(f"{year} {field}: Q1–Q4 minus FY = {delta:+} USDm")
    for field in numeric[14:]:
        assert amount(by_period[year], field) == amount(year_quarters[-1], field), (year, field)

latest = by_period["FY2027-Q3"]
assert latest["status"] == "furnished_10q_delayed" and latest["income_sources"] == "S02"
for period, keys in [("FY27 Q3", "FY2027-Q3"), ("FY27 Q2", "FY2027-Q2"), ("FY26 Q3", "FY2026-Q3")]:
    row = next(item for item in legacy if item["period"] == period and item["metric"] == "revenue")
    assert abs(amount(row, "value") * 1000 - amount(by_period[keys], "revenue_usd_m")) <= 50, period

bench = read("benchmarks.csv", ["id", "value", "unit", "source_ids", "data_type", "published_date"])
unique(bench, "id")
for row in bench:
    linked(row["source_ids"])
    if row["data_type"] == "published_result":
        assert amount(row, "value") > 0 and date.fromisoformat(row["published_date"]) <= CUTOFF, row
    else:
        assert row["data_type"] == "unverified" and amount(row, "value") is None, row

supplemental = read("supplemental_financials.csv", [
    "period", "period_end", "metric", "value", "unit", "data_type", "source_id", "published_date",
])
unique(supplemental, "period", "metric")
for row in supplemental:
    linked(row["source_id"])
    assert row["data_type"] == "reported" and row["unit"] == "USDm", row
    assert amount(row, "value").is_finite(), row
    assert date.fromisoformat(row["period_end"]) <= date.fromisoformat(row["published_date"]) <= CUTOFF, row
    assert row["period"] in {"FY2026", "FY2027-Q3", "FY2026-9M", "FY2027-9M"}, row

print(f"PASS: {len(sources)} sources, {len(matrix)} claims, {len(legacy)} seed metrics, "
      f"{len(annual)} fiscal years, {len(quarters)} consecutive quarters, {len(bench)} benchmark rows, "
      f"{len(supplemental)} supplemental observations.")
for note in notes:
    print("Reconciliation:", note)
