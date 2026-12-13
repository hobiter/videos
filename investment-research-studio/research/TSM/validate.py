"""Validate research/TSM primary sources, 12-quarter TIFRS reconciliations, 3Q26 waterfall, and ADS IRR math."""
import csv
from pathlib import Path

HERE = Path(__file__).resolve().parent


def read_csv(name):
    with (HERE / name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def irr_bisect(cashflows, lo=-0.5, hi=1.5, steps=80):
    for _ in range(steps):
        mid = (lo + hi) / 2
        npv = sum(cf / ((1 + mid) ** t) for t, cf in enumerate(cashflows))
        if npv > 0:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def main():
    sources = read_csv("sources.csv")
    source_ids = {r["source_id"] for r in sources}
    assert len(source_ids) >= 10, "Expected at least 10 primary/technical sources"

    hist = read_csv("financial_history.csv")
    annual = {r["period"]: r for r in hist if r["period_type"] == "annual"}
    quarters = {r["period"]: r for r in hist if r["period_type"] == "quarterly"}
    assert len(annual) == 5, f"Expected 5 annual rows, got {len(annual)}"
    assert len(quarters) == 12, f"Expected 12 quarterly rows, got {len(quarters)}"

    for r in hist:
        assert r["source_id"] in source_ids, f"Unknown source_id {r['source_id']}"
        ocf = float(r["ocf_b"])
        capex = float(r["capex_b"])
        fcf = float(r["fcf_b"])
        assert abs((ocf - capex) - fcf) < 0.02, f"{r['period']} FCF mismatch: {ocf} - {capex} != {fcf}"

    # Reconcile 2024 and 2025 quarterly totals against annual 20-F
    for yr in ("2024", "2025"):
        qs = [quarters[f"{q}Q{yr[2:]}"] for q in (1, 2, 3, 4)]
        for col, tol in (("revenue_b", 0.05), ("ocf_b", 0.05), ("capex_b", 0.05), ("fcf_b", 0.05)):
            q_sum = sum(float(x[col]) for x in qs)
            a_val = float(annual[yr][col])
            diff = abs(q_sum - a_val)
            assert diff <= tol, f"{yr} {col} sum {q_sum:.2f} vs annual {a_val:.2f} (diff {diff:.2f})"

    # Verify PLAN.md opening waterfall (2Q26 -> 3Q26)
    q2, q3 = quarters["2Q26"], quarters["3Q26"]
    d_ocf = round(float(q3["ocf_b"]) - float(q2["ocf_b"]), 2)
    d_capex = round(float(q3["capex_b"]) - float(q2["capex_b"]), 2)
    d_fcf = round(float(q3["fcf_b"]) - float(q2["fcf_b"]), 2)
    assert d_ocf == 136.41 and d_capex == -52.79 and d_fcf == 189.20, "3Q26 waterfall mismatch"
    assert round(d_ocf / d_fcf * 100, 1) == 72.1
    assert round(-d_capex / d_fcf * 100, 1) == 27.9

    # Verify ADS parity & 5-year IRR scenarios
    spot_ads = 330.97
    tw_close = 2010.00
    fx = 31.8
    parity_ads = (tw_close * 5) / fx
    assert 315.0 < parity_ads < 317.0, f"Unexpected ADS parity {parity_ads}"

    scenarios = read_csv("valuation_scenarios.csv")
    assert len(scenarios) == 3
    for s in scenarios:
        for sid in s["source_id"].split(";"):
            assert sid in source_ids, f"Unknown source {sid}"
        eps0 = float(s["eps_2026e_ads_usd"])
        g = float(s["eps_cagr_5y_pct"]) / 100
        eps5 = round(eps0 * ((1 + g) ** 5), 2)
        assert abs(eps5 - float(s["eps_2031e_ads_usd"])) <= 0.02, f"{s['case_id']} eps5 {eps5}"
        exit_p = round(float(s["eps_2031e_ads_usd"]) * float(s["exit_pe"]), 2)
        assert abs(exit_p - float(s["exit_price_2031_usd"])) <= 0.05
        ann_div = float(s["cum_div_5y_ads_usd"]) / 5.0
        cfs = [-spot_ads, ann_div, ann_div, ann_div, ann_div, ann_div + exit_p]
        irr = round(irr_bisect(cfs) * 100, 1)
        assert abs(irr - float(s["irr_5y_pct"])) <= 0.2, f"{s['case_id']} IRR {irr} vs {s['irr_5y_pct']}"
        for r_pct, col in ((0.08, "buy_price_8pct"), (0.10, "buy_price_10pct"), (0.12, "buy_price_12pct")):
            pv = sum(cfs[t] / ((1 + r_pct) ** t) for t in range(1, 6))
            assert abs(round(pv, 2) - float(s[col])) <= 0.1, f"{s['case_id']} {col} {pv:.2f} vs {s[col]}"

    print(
        f"PASS: {len(sources)} TSM sources, 5 audited years (2021-2025), 12 consecutive quarters (4Q23-3Q26), "
        f"3Q26 FCF waterfall (+189.20B NT$), ADS parity (${parity_ads:.2f} vs ${spot_ads:.2f}), and 3 IRR scenarios verified."
    )


if __name__ == "__main__":
    main()
