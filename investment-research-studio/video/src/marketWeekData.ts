// Daily raw closes, Dec 4 and Dec 7–11, 2026. See production/MarketWeek-2026-12-14/brief.md.
export const closes = {
  KRE: [66.77,65.72,65.63,65.15,63.75,62.54],
  SOXX: [137.60,131.86,130.95,135.55,128.74,133.75],
  SPY: [728.08,721.14,724.36,724.75,703.50,705.29],
  IWM: [275.80,271.44,270.49,272.44,264.13,263.25],
  TNX: [5.022,5.004,5.004,4.937,4.929,4.883],
};
export const lending = [
  ['住宅',654],['企业',226],['零售',142],['商业地产',100],['其他',52],
] as const;
export const total = lending.reduce((sum, [,n])=>sum+n,0);
const dir = 'MarketWeek20261214/';
export const images = {
  street: dir+'street.jpg', house: dir+'house.jpg', business: dir+'business.jpg',
  ny: dir+'ny.jpg', page: dir+'fed-page-882.png', caveat: dir+'fed-page-880.png',
  rack: 'NvdaTech/nvidia-rubin-platform.jpg', chip:'NvdaBull/nvidia-1201077_1280.jpg',
};
export const shots = [
  'KRE','SOXX','ETF 单日涨跌幅','新增贷款上限',
  '测算假设','住宅占比','贷款分类','咖啡店',
  '企业贷款示例','资本新规时间轴','Rubin 机柜','SOXX 周走势',
  '十年期收益率','PPI 公布时间','IWM 与 SPY','纽约',
] as const;
export const mwBoardSeconds = 6;
export const mwBoardCount = shots.length;
export const mwTotalSeconds = mwBoardCount * mwBoardSeconds;
