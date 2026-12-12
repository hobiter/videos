export const cashFlow = [
  {year: 2024, operating: 28090, purchases: 1069, principal: 74},
  {year: 2025, operating: 64089, purchases: 3236, principal: 129},
  {year: 2026, operating: 102718, purchases: 6042, principal: 101},
].map(row => ({...row, free: row.operating - row.purchases - row.principal}));

export const market = {
  date: '2026 年 12 月 4 日', marketCapTrillion: 3.35, close: 138.81, consensusFY2028: 16.61,
  closes: [{day:'11.27',price:150.49,offset:0},{day:'12.03',price:150.57,offset:6},{day:'12.04',price:138.81,offset:7}],
};
export const quarter = {revenueBillions:115.844,dataCenterBillions:107.6,revenueGrowth:103,grossMargin:74.8};
export const guidance = {growthFY2028: 75, grossMarginFY2028: [72, 73]};
export const groqPayment = 13000;
export const forwardPE = market.close / market.consensusFY2028;
export const ep003Scenes = [
  {id:'brand', start:0, title:'Hobite Capital', sources:''},
  {id:'value', start:5, title:'NVDA 收盘价', sources:'S39 / S40 / S47 · 2026 年 · 美元／股'},
  {id:'quarter', start:13, title:'2027 财年第三季度', sources:'S02 · 2026.11.17 · 公司已公布数据'},
  {id:'history', start:23, title:'自由现金流', sources:'S13 / S15 · 十亿美元'},
  {id:'bridge', start:34, title:'2026 财年现金流', sources:'S13 / S15 · 十亿美元'},
  {id:'multiple', start:45, title:'2028 财年前瞻市盈率', sources:'S39 / S40 / S49 · 2026.12.04 收盘价 ÷ FY2028E EPS'},
  {id:'guidance', start:55, title:'2028 财年管理层预期', sources:'S48 · 2026.11.17 · 增长同比'},
  {id:'close', start:66, title:'2028 财年 · 预期', sources:'S39 / S40 / S48 / S49'},
] as const;
export const ep003Seconds = 72;
