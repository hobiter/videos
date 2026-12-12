const stage = document.querySelector('#stage');
const query = new URLSearchParams(location.search);
const colors = {ink: '#181726', cream: '#fff0d2', coral: '#ff634e', mint: '#cff878', plum: '#3b2453', blue: '#151c4a', cyan: '#91e9ec'};
const {ink, cream, coral, mint, plum, blue, cyan} = colors;
const clamp = value => Math.max(0, Math.min(1, value));
const ease = value => 1 - (1 - clamp(value)) ** 3;

function text(x, y, size, copy, fill, weight = 700, extra = '') {
  return `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" ${extra}>${copy}</text>`;
}
function rect(x, y, w, h, fill, extra = '') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
}
function dot(x, y, r, fill) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
}
function foot(x, y, fill, scale = 1, angle = -18) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" fill="${fill}">
    <path d="M-19-21C-35-11-37 13-20 27C-11 36-7 46-10 59C-12 73 3 78 15 65C27 51 23 33 19 21C30 8 24-12 11-19C1-25-9-25-19-21Z"/>
    <ellipse cx="-23" cy="-32" rx="7" ry="10"/><ellipse cx="-9" cy="-41" rx="7" ry="11"/>
    <ellipse cx="7" cy="-44" rx="7" ry="12"/><ellipse cx="22" cy="-42" rx="7" ry="12"/>
    <ellipse cx="38" cy="-33" rx="9" ry="14"/>
  </g>`;
}
function footer(copy, color = ink) {
  return `<path d="M96 977H1824" stroke="${color}" opacity=".35" stroke-width="2"/>${text(96, 1021, 25, copy, color, 500)}`;
}
function newsprint(t) {
  const progress = ease((t - .45) / 2.8);
  const decision = ease((t - 4.7) / 1);
  const start = {x: 1030, y: 390};
  const end = {x: 1640, y: 650};
  const x = start.x + (end.x - start.x) * progress;
  const y = start.y + (end.y - start.y) * progress;
  const stamp = ease((t - 5.4) / .65);
  return rect(0, 0, 1920, 1080, cream) +
    `<defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">${dot(4, 4, 2.2, ink)}</pattern></defs>
     <path d="M880 0H1920V944L780 894Z" fill="${plum}"/>
     <path d="M1430 0H1920V900L1685 720Z" fill="url(#dots)" opacity=".35"/>` +
    text(96, 105, 33, 'NVDA   /   MARKET CLOSE', ink, 800, 'letter-spacing="6"') +
    text(96, 410, 170, '−7.81%', ink, 900, 'letter-spacing="-11"') +
    text(106, 470, 32, 'DEC 04, 2026', ink, 700, 'letter-spacing="4"') +
    rect(96, 505, 680 * progress, 14, coral) +
    text(96, 650, 96, '≈ $3.35T', ink, 900, 'letter-spacing="-5"') +
    text(103, 705, 32, 'MARKET CAP', ink, 700, 'letter-spacing="4"') +
    `<line x1="${start.x}" y1="${start.y}" x2="${x}" y2="${y}" stroke="${coral}" stroke-width="15" stroke-linecap="round"/>` +
    dot(start.x, start.y, 13, cream) + dot(x, y, 14, coral) +
    text(990, 337, 57, '$150.57', cream, 800) + text(990, 438, 24, 'DEC 03 CLOSE', cream, 500) +
    `<g opacity="${ease((t - 1.7) / .65)}">` + text(1455, 749, 76, '$138.81', cream, 800) +
    text(1460, 789, 24, 'DEC 04 CLOSE', cream, 500) + '</g>' +
    `<g opacity="${decision}" transform="translate(0 ${(1 - decision) * 27})">` +
    rect(88, 762, 710, 132, mint, 'transform="rotate(-2 88 762)"') +
    text(112, 846, 63, 'Sell, hold, or buy?', ink, 850) + '</g>' +
    `<g opacity="${stamp}">${foot(1762, 864, mint, .62 + stamp * .24)}</g>` +
    footer('S39 / S40 / S47  ·  USD  ·  Dec 3–4, 2026');
}
function blueprint(t) {
  const series = [{year:'FY24', amount:47.525}, {year:'FY25', amount:115.186}, {year:'FY26', amount:193.737}];
  const marks = series.map(({year, amount}, index) => {
    const length = 1070 * amount / 200 * ease((t - index * .3) / 1.35);
    const y = 380 + 174 * index;
    const color = index === 2 ? mint : cyan;
    return text(102, y + 58, 44, year, cyan) +
      rect(372, y, length, 76, color, 'fill-opacity=".85"') +
      text(396 + length, y + 59, 58, amount.toFixed(1), cream, 800);
  }).join('');
  return rect(0, 0, 1920, 1080, blue) +
    `<defs><pattern id="grid" width="55" height="55" patternUnits="userSpaceOnUse"><path d="M55 0H0V55" fill="none" stroke="${cyan}" stroke-opacity=".13"/></pattern></defs>` +
    rect(0, 0, 1920, 1080, 'url(#grid)') + rect(62, 52, 1796, 880, 'none', `stroke="${cyan}" stroke-opacity=".55"`) +
    text(102, 133, 31, 'NVIDIA  /  REVENUE BY END MARKET', cyan, 700, 'letter-spacing="5"') +
    text(99, 255, 115, 'Data Center', cream, 800) + text(105, 310, 33, 'USD BILLIONS', cyan, 500) +
    `<path d="M372 345V902M907 345V902M1442 345V902" stroke="${cyan}" opacity=".36" stroke-dasharray="5 9"/>` +
    marks + text(372, 900, 25, '0', cyan, 500) + text(885, 900, 25, '100', cyan, 500) +
    text(1417, 900, 25, '200', cyan, 500) + foot(1762, 829, mint, .75) +
    footer('S13  ·  NVIDIA FY2026 Form 10-K', cyan);
}
function print(t) {
  const offset = 80 * (1 - ease(t / 1.2));
  return rect(0, 0, 1920, 1080, '#ffcf62') +
    `<defs><pattern id="inkDots" width="14" height="14" patternUnits="userSpaceOnUse">${dot(5, 5, 2, plum)}</pattern></defs>
      <circle cx="1505" cy="408" r="400" fill="url(#inkDots)" opacity=".3"/>
      <path d="M860 238L1785 197L1810 833L892 923Z" fill="${ink}"/>
      <path d="M810 218L1745 174L1780 786L846 877Z" fill="${coral}" transform="translate(${offset} 0)"/>` +
    text(95, 112, 32, 'NVDA  /  DEC 2026', ink, 800, 'letter-spacing="5"') +
    text(91, 381, 153, 'The price', ink, 900, 'letter-spacing="-7"') +
    text(92, 526, 153, 'fell.', ink, 900, 'letter-spacing="-7"') +
    text(98, 665, 83, '−7.81%', plum, 900) + text(106, 718, 31, 'DEC 04 CLOSE', plum, 600) +
    text(957, 383, 59, 'THE QUESTION', ink, 900, 'letter-spacing="2"') +
    text(960, 520, 122, 'SELL?', ink, 900) + text(960, 646, 122, 'HOLD?', ink, 900) +
    text(960, 772, 122, 'BUY?', ink, 900) + foot(1550, 560, cream, 2.0, 19) +
    footer('S39 / S40  ·  NVDA regular-session close  ·  Dec 4, 2026');
}

window.DUR = 8;
window.render = (t, direction = query.get('dir') ?? 'a') => {
  const select = typeof direction === 'string' ? direction : 'a';
  stage.innerHTML = ({a:newsprint, b:blueprint, c:print}[select] ?? newsprint)(t);
};
window.render(6.4);
window.READY = true;

// Playback is confined to the standalone review controls. Capture calls render(t) directly.
if (query.has('dir') && query.has('review')) {
  const controls = document.querySelector('#controls');
  controls.hidden = false;
  let run = 0;
  let selected = 'a';
  for (const [dir, name] of Object.entries({a:'A / Market collage', b:'B / Blueprint', c:'C / Print poster'})) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => { run++; selected = dir; window.render(6.4, dir); };
    controls.append(button);
  }
  const play = document.createElement('button');
  play.textContent = 'Play motion';
  play.onclick = () => {
    const current = ++run;
    const start = performance.now();
    const frame = now => {
      const t = Math.min(window.DUR, (now - start) / 1000);
      if (current !== run) return;
      window.render(t, selected);
      if (t < window.DUR) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  controls.append(play);
}
