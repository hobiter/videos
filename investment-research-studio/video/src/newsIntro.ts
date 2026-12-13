import {fps} from './episode.ts';

export const newsIntro = {
  hearing: {
    frames: 7 * fps,
    date: 'DEC 03, 2026',
    photos: [
      {file: 'HYqRYD5bcAA8GXL.jpg', credit: 'Anna Moneymaker / Getty Images'},
      {file: 'HYqRYD4bgAAPHan.jpg', credit: 'Chip Somodevilla / Getty Images'},
    ],
    source: 'S46 · Senate Banking Committee',
  },
  selloff: {
    frames: 7 * fps,
    date: 'DEC 04, 2026',
    image: 'NvdaTech/NVDACrushed.jpg',
    close: '$138.81',
    change: '−7.81%',
    source: 'S39 / S40 · Regular-session close',
  },
  valuation: {
    frames: 8 * fps,
    marketCap: '≈ $3.35T',
    source: 'S47 · Estimated market capitalization · Dec 4, 2026',
  },
};

export const newsIntroFrames = newsIntro.hearing.frames + newsIntro.selloff.frames + newsIntro.valuation.frames;
