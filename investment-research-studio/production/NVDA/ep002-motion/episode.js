(() => {
  if (query.has('dir')) return;
  const locale = window.EP002Locale;
  const translate = value => locale?.copy[value] ?? value;
  const text = (x,y,size,copy,fill,weight,extra) =>
    window.text(x,y,Math.min(size,locale?.maxSize?.[copy] ?? size),translate(copy),fill,weight,extra);
  const footer = (copy,color) => window.footer(translate(copy),color);
  const palette = {
    navy:'#08141f', slate:'#19384a', paper:'#eef4f8', gray:'#aec3d4',
    lime:'#c5f267', sky:'#67c8ff', teal:'#53e1cb', red:'#ff7387', line:'#31536a',
  };
  const {navy, slate, paper, gray, lime, sky, teal, red, line} = palette;
  const assets = {
    arrival:'media/HYqRYD5bcAA8GXL.jpg',
    testimony:'media/HYqRYD4bgAAPHan.jpg',
    liquid:'media/NVDACrushed.jpg',
  };
  const revenue = [47.525, 115.186, 193.737];
  const totalRevenue = 215.938;
  const training = [
    {label:'AMD MI355X', time:78.339, color:teal},
    {label:'NVIDIA B200', time:80.907, color:lime},
  ];
  const rise = (t, delay = 0, duration = .72) => ease((t - delay) / duration);
  const caption = (x,y,copy,color=gray) => text(x,y,29,copy,color,600,'letter-spacing="2"');
  const rule = (x1,y1,x2,y2,color=line,width=2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
  const group = (content, opacity = 1, dx = 0, dy = 0) =>
    `<g opacity="${opacity}" transform="translate(${dx} ${dy})">${content}</g>`;
  const photo = (href,x,y,w,h) => `<image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
  const heading = (copy, y = 240) => text(96,y,106,copy,paper,850,'letter-spacing="-5"');

  function frame(content, tag, source, globalTime) {
    return `<defs>
      <radialGradient id="blue-light" cx="78%" cy="19%" r="84%"><stop stop-color="${slate}"/><stop offset="1" stop-color="${navy}"/></radialGradient>
      <pattern id="grid-blue" width="55" height="55" patternUnits="userSpaceOnUse"><path d="M55 0H0V55" fill="none" stroke="${sky}" stroke-opacity=".08"/></pattern>
    </defs>` +
      rect(0,0,1920,1080,'url(#blue-light)') + rect(0,0,1920,1080,'url(#grid-blue)') +
      rect(96,83,34,6,lime) + caption(149,98,'EP002  /  NVIDIA',paper) +
      text(1824,98,25,tag,gray,600,'text-anchor="end" letter-spacing="3"') +
      content + footer(source,gray) + rect(0,1073,1920 * globalTime / window.DUR,7,lime);
  }
  function hearing(t) {
    const mandarinIntro = locale ? 2.74 : 0;
    if (t < mandarinIntro) {
      const stamp = rise(t,.46,.7);
      return heading('NVIDIA in the news',470) +
        group(foot(1460,521,lime,2.6),stamp,0,38*(1-stamp)) +
        text(99,597,51,'Hobbit',sky,750);
    }
    const p = rise(t,mandarinIntro,.75);
    const next = rise(t,locale ? 5.3 : 3.15,.6);
    return group(caption(96,319,'DEC 03, 2026',lime) +
      text(92,432,86,'Jensen Huang',paper,850,'letter-spacing="-4"') +
      text(92,535,101,'testifies',paper,850,'letter-spacing="-5"') +
      caption(98,617,'AI CHIP EXPORT CONTROLS',sky),1,0,(1-p)*25) +
      rule(101,661,101+515*p,661,lime,5) +
      rect(742,147,1082,722,navy,`rx="13" stroke="${line}" stroke-width="2"`) +
      group(photo(assets.arrival,751,155,1064,706),1-next,0,10*(1-p)) +
      group(photo(assets.testimony,751,155,1064,706),next,0,12*(1-next)) +
      text(1808,915,25,next>.5?'Chip Somodevilla / Getty Images':'Anna Moneymaker / Getty Images',gray,500,'text-anchor="end"');
  }
  function market(t) {
    const toChart = rise(t,3.6,.85);
    const trace = rise(t,3.8,2.15);
    const x = 801 + 835*trace;
    const y = 402 + 247*trace;
    return caption(96,291,'DEC 04, 2026',sky) +
      text(88,490,180,'−7.81%',red,900,'letter-spacing="-12"') +
      caption(104,567,'NVDA AT THE U.S. CLOSE',paper) +
      rule(96,620,626,620,line,2) +
      text(96,731,95,'$138.81',paper,800,'letter-spacing="-4"') +
      group(photo(assets.liquid,745,159,1065,710) +
        text(1810,913,25,'Liquid · Separate rolling 24-hour snapshot',gray,500,'text-anchor="end"'),1-toChart) +
      group(caption(794,289,'REGULAR-SESSION CLOSES',sky) +
        rule(802,402,x,y,red,9) + dot(802,402,13,sky) + dot(x,y,15,red) +
        text(796,363,56,'$150.57',paper) + caption(797,468,'DEC 03',gray) +
        group(text(1456,755,74,'$138.81',paper) + caption(1464,803,'DEC 04',gray),rise(t,5.3)),toChart);
  }
  function question(t) {
    const p = rise(t,1);
    const arc = rise(t,.2,1.35);
    return `<circle cx="1420" cy="509" r="286" fill="none" stroke="${line}" stroke-width="2" stroke-dasharray="4 12"/>` +
      `<circle cx="1420" cy="509" r="220" pathLength="1" fill="none" stroke="${sky}" stroke-width="4" stroke-opacity=".53" stroke-dasharray="${arc} 1" transform="rotate(-90 1420 509)"/>` +
      group(foot(1421,500,lime,2.4,-17),rise(t,1.45),0,27*(1-rise(t,1.45))) +
      caption(98,345,'MARKET CAPITALIZATION',sky) +
      text(85,540,185,'≈ $3.35T',paper,900,'letter-spacing="-12"') +
      rule(98,603,890*p,603,lime,5) +
      group(text(96,769,95,'Sell, hold, or buy?',lime,850,'letter-spacing="-4"'),p,0,(1-p)*25);
  }
  function dataCenter(t) {
    const shareAt = locale ? 12.5 : 9.3;
    if (t >= shareAt) {
      const p = rise(t,shareAt,1.2);
      const share = revenue[2] / totalRevenue;
      return heading('Data Center',283) + caption(102,371,'FY26 SHARE OF TOTAL REVENUE',sky) +
        rect(102,503,1709,113,line,'rx="10"') +
        rect(102,503,1709*share*p,113,lime,'rx="10"') +
        text(94,836,155,'89.7%',lime,900,'letter-spacing="-8"') +
        caption(595,801,'$193.7B OF $215.9B',paper);
    }
    return heading('Data Center',246) + caption(102,309,'REVENUE  /  USD BILLIONS',sky) +
      [0,50,100,150,200].map(tick => {
        const x=360 + tick*5.8;
        return rule(x,344,x,858,line) + text(x,903,25,String(tick),gray,500,'text-anchor="middle"');
      }).join('') +
      revenue.map((value,i) => {
        const p=rise(t,i*.44,1.35);
        const width=5.8*value*p;
        const y=398+153*i;
        return caption(101,y+54,`FY${24+i}`,paper) +
          rect(360,y,width,78,i===2?lime:sky,'rx="6"') +
          group(text(385+width,y+59,59,value.toFixed(1),paper,800),rise(t,i*.44+.65));
      }).join('');
  }
  function platform(t) {
    const outward = rise(t,4.8,1.15);
    const names = ['CUDA / software','GPU accelerators','Networking'];
    const rivals = ['Google TPU','AWS Trainium','AMD Instinct'];
    return heading('The NVIDIA platform',245) +
      names.map((name,i) => {
        const p = rise(t,i*.42,1.1);
        const y=354+157*i;
        return group(rect(103,y,622,112,'#163449',`rx="15" stroke="${i===0?lime:sky}" stroke-width="3"`) +
          caption(142,y+67,name,paper),p,-53*(1-p));
      }).join('') +
      group(caption(1095,334,'ALTERNATIVE ACCELERATORS',sky) +
        rivals.map((name,i) => {
          const y=430+168*i;
          const x=902+176*outward;
          return rule(725,563,x,y,teal,3) + dot(x,y,10,teal) +
            text(1124,y+16,49,name,paper,750);
        }).join(''),outward);
  }
  function benchmark(t) {
    return heading('Same training target',243) +
      caption(103,320,'LLAMA 3.1 8B  /  8 ACCELERATORS PER SYSTEM',sky) +
      [0,30,60,90].map(tick => {
        const x=497+12.9*tick;
        return rule(x,396,x,831,line) + text(x,875,24,String(tick),gray,500,'text-anchor="middle"');
      }).join('') +
      training.map(({label,time,color},i) => {
        const y=470+i*171;
        const start = locale ? [3.05,6.9][i] : .4;
        const p = rise(t,start,locale ? 3.9 : 3.4);
        return text(97,y+56,43,label,paper,780) +
          rect(497,y,time*12.9*p,74,color,'rx="6"') +
          group(text(515+time*12.9,y+56,43,time.toFixed(1),paper,820),rise(t,locale ? start+3.25 : 2.75));
      }).join('') + caption(723,923,'MINUTES TO TARGET',gray);
  }
  function serving(t) {
    if (t > 8.5) {
      const p=rise(t,8.5,.9);
      return caption(98,370,'THE INVESTMENT QUESTION',sky) +
        text(92,584,142,'Sell, hold, or buy?',paper,900,'letter-spacing="-8"') +
        rule(100,652,1265*p,652,lime,6) +
        group(foot(1635,591,lime,2.4),p,0,23*(1-p));
    }
    return heading('The serving test',253) +
      ['Same model','Same quality','Same latency'].map((label,i) => {
        const p=rise(t,i*.38);
        const x=96+576*i;
        return group(rect(x,351,543,113,'#17364d',`rx="13" stroke="${i===2?lime:sky}" stroke-width="2"`) +
          text(x+30,420,43,label,paper,760),p,0,21*(1-p));
      }).join('') +
      group(text(102,638,52,'Infrastructure + operations + switching',paper,750) +
        rule(101,678,1160,678,lime,5) +
        text(103,771,58,'Useful tokens delivered',paper,750) +
        caption(103,862,'COST PER USEFUL TOKEN',sky),rise(t,2.5)) +
      group(caption(1310,725,'COMPARABLE DATA',gray) + text(1310,795,58,'Pending',lime,800),rise(t,4.9));
  }
  const shots = [
    {from:0, draw:hearing, tag:'SENATE HEARING', source:'S46 · U.S. Senate Banking Committee · Dec 3, 2026'},
    {from:8, draw:market, tag:'THE SELLOFF', source:'S39 / S40 · USD per share · Dec 3–4, 2026'},
    {from:19, draw:question, tag:'THE DECISION', source:'S47 · Estimated market capitalization · Dec 4, 2026'},
    {from:29, draw:dataCenter, tag:'THE BUSINESS', source:'S13 · NVIDIA FY2026 Form 10-K · Data Center end market'},
    {from:44, draw:platform, tag:'THE PLATFORM', source:'S06 / S13 / S30–S32 · Vendor disclosures · Schematic'},
    {from:56, draw:benchmark, tag:'TRAINING COMPARISON', source:'S12 / S33 / S42 · MLPerf Training v6.1 Closed · Crusoe vs. Dell · Nov 2026'},
    {from:70, draw:serving, tag:'THE SERVING TEST', source:'Research framework · Serving economics and valuation remain open'},
  ];
  window.DUR = locale?.duration ?? 82;
  window.READY = false;
  window.render = (time) => {
    const t = Math.min(Math.max(time,0),window.DUR-.001);
    const starts = locale?.starts ?? shots.map(({from}) => from);
    const index = starts.findLastIndex(from => t >= from);
    const shot = shots[index];
    const span = (starts[index+1] ?? window.DUR) - starts[index];
    const normalSpan = (shots[index+1]?.from ?? 82) - shot.from;
    const localTime = (t-starts[index])*normalSpan/span;
    stage.innerHTML = frame(shot.draw(localTime),shot.tag,shot.source,t);
  };
  const images = Object.values(assets).map(src => {
    const image = new Image();
    image.src = src;
    return image.decode();
  });
  Promise.all([document.fonts.ready,...images]).then(() => {
    window.render(0);
    window.READY = true;
  }).catch(error => {
    stage.innerHTML = text(96,240,64,'Source media could not load.',paper);
    throw error;
  });
  if (query.has('review') || location.protocol === 'file:') {
    const controls = document.querySelector('#controls');
    controls.hidden = false;
    const play = document.createElement('button');
    const seek = document.createElement('input');
    seek.type = 'range';
    seek.max = String(window.DUR);
    seek.step = '0.033333';
    seek.value = '0';
    seek.setAttribute('aria-label','Playback position');
    seek.style.width = 'min(58vw, 800px)';
    const position = document.createElement('output');
    const audio = locale?.audio ? new Audio(locale.audio) : null;
    let playing = false;
    let origin = 0;
    const playLabel = locale ? '播放' : 'Play';
    const pauseLabel = locale ? '暂停' : 'Pause';
    function update(t) {
      window.render(t);
      seek.value = String(t);
      position.value = `${t.toFixed(1)} / ${window.DUR} s`;
    }
    function tick(time) {
      if (!playing) return;
      const t = Math.min(audio ? audio.currentTime : (time-origin)/1000,window.DUR);
      update(t);
      if (t < window.DUR && !audio?.ended) requestAnimationFrame(tick);
      else { playing = false; play.textContent = playLabel; }
    }
    play.textContent = playLabel;
    play.onclick = async () => {
      playing = !playing;
      play.textContent = playing ? pauseLabel : playLabel;
      if (!playing) { audio?.pause(); return; }
      const from = Number(seek.value) >= window.DUR-.05 ? 0 : Number(seek.value);
      origin = performance.now() - from*1000;
      if (audio) {
        try {
          audio.currentTime = from;
          await audio.play();
        } catch {
          playing = false;
          play.textContent = playLabel;
          position.value = '无法播放旁白';
          return;
        }
      }
      requestAnimationFrame(tick);
    };
    seek.oninput = () => {
      const time = Number(seek.value);
      origin = performance.now()-time*1000;
      if (audio) audio.currentTime = time;
      update(time);
    };
    position.value = `0.0 / ${window.DUR} s`;
    controls.append(play,seek,position);
  }
})();
