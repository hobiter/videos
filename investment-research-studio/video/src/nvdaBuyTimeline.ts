export const buyDurations = [
  8, // s01Intro
  28, // s02Window
  28, // s03Cover
  44, // s04Position
  44, // s05Events
  46, // s06TechPE
  47, // s07PrimeFlow
  40, // s08Vix
  75, // s09Oil
  35, // s10Fed
  30, // s11SpEarn
  30, // s12FactSet
  24, // s13CapexChart
  26, // s14Demand
  27, // s15Gdp
  33, // s16Qqq1
  33, // s17Qqq2
  62, // s18Spring
  85, // s19Targets
  65, // s20Buyback
  45, // s21Hold240
  25, // s22Moats
  20, // s23Comp
  22, // s24Rubin3D
  28, // s25Tech
  25, // s26Rack
  55, // s27SpaceX
  45, // s28Memphis
  50, // s29Payback
  42, // s30Margins
  43, // s31Buffer
  80, // s32CashCow
  75, // s33Google
  85, // s34Panic
  75, // s35Contrarian
  65, // s36History
  60, // s37Cost80
  65, // s38HoldCalm
  50, // s39PriceBeat
  35, // s40Decade
  35, // s41Fin
  75, // s42NotMemory
  35, // s43Tokens
  30, // s44MoatsEnd
  45, // s45BearBase
  45, // s46BaseBull
  45, // s47ValTable
  45, // s48BullVal
  30, // s49Trades1
  20, // s50Trades2
  20, // s51Trades3
  20, // s52Trades4
  46, // s53Closing
  15, // s54Outro
] as const;

let cursor = 0;
export const buyScenes = buyDurations.map((dur) => {
  const start = cursor;
  cursor += dur;
  return {start, dur};
});
export const buySeconds = cursor;
