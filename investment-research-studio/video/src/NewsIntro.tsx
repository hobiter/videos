import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {newsIntro} from './newsIntro.ts';

const colors = {ink: '#eef4f8', muted: '#a9bbcc', green: '#c5f267', red: '#ff7387', border: '#364d61'};

function reveal(frame: number, delay = 0) {
  return interpolate(frame, [delay, delay + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
}

function NewsFrame({date, source, children}: {date: string; source: string; children: React.ReactNode}) {
  return (
    <AbsoluteFill style={{padding: '62px 100px', color: colors.ink, fontFamily: 'Segoe UI, Arial, sans-serif', background: 'radial-gradient(ellipse at 73% 32%, #193447, #08141f 78%)'}}>
      <header style={{display: 'flex', justifyContent: 'space-between', color: colors.muted, fontSize: 24, letterSpacing: 3}}>
        <span style={{color: colors.green, fontWeight: 700}}>NVDA / IN THE NEWS</span>
        <span>{date}</span>
      </header>
      <main style={{flex: 1, display: 'flex', alignItems: 'center'}}>{children}</main>
      <footer style={{borderTop: '1px solid ' + colors.border, paddingTop: 20, color: colors.muted, fontSize: 22}}>{source}</footer>
    </AbsoluteFill>
  );
}

function MediaPanel({file, width, credit, alt}: {file: string; width: number; credit: string; alt: string}) {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 120], [0.965, 1], {extrapolateRight: 'clamp'});
  return (
    <figure style={{margin: 0, width, flexShrink: 0}}>
      <Img src={staticFile(file)} alt={alt} style={{display: 'block', width, height: width * 2 / 3, objectFit: 'contain', transform: `scale(${scale})`}} />
      <figcaption style={{marginTop: 16, fontSize: 22, color: colors.muted, textAlign: 'right'}}>{credit}</figcaption>
    </figure>
  );
}

function Hearing() {
  const {date, source, photos} = newsIntro.hearing;
  return (
    <NewsFrame date={date} source={source}>
      <div style={{width: 552, marginRight: 54, flexShrink: 0}}>
        <div style={{color: colors.green, fontSize: 27, letterSpacing: 3}}>U.S. SENATE HEARING</div>
        <h1 style={{fontSize: 81, lineHeight: 1.03, margin: '18px 0 24px'}}>Jensen Huang<br />testifies</h1>
        <div style={{color: colors.muted, fontSize: 34}}>AI chip export controls</div>
      </div>
      <div style={{position: 'relative', width: 1114, height: 790}}>
        {photos.map(({file, credit}, index) => (
          <Sequence key={file} from={index * 90} durationInFrames={index === 0 ? 90 : 120} layout="none">
            <MediaPanel file={'jensenOnHerring/' + file} width={1114} credit={credit} alt="Jensen Huang at the Senate Banking Committee hearing" />
          </Sequence>
        ))}
      </div>
    </NewsFrame>
  );
}

function Selloff() {
  const frame = useCurrentFrame();
  const {date, source, image, close, change} = newsIntro.selloff;
  return (
    <NewsFrame date={date} source={source}>
      <div style={{width: 552, marginRight: 54, flexShrink: 0}}>
        <h1 style={{fontSize: 71, lineHeight: 1.04, margin: '0 0 23px'}}>NVIDIA shares<br />slide</h1>
        <div style={{color: colors.red, fontSize: 105, fontWeight: 750, opacity: reveal(frame, 8)}}>{change}</div>
        <div style={{color: colors.muted, fontSize: 32}}>{close} at the U.S. close</div>
      </div>
      <MediaPanel file={image} width={1114} credit="M01 · Liquid graphic · Separate rolling 24-hour snapshot" alt="Liquid's rolling 24-hour NVDA price chart" />
    </NewsFrame>
  );
}

function Valuation() {
  const frame = useCurrentFrame();
  const {marketCap, source} = newsIntro.valuation;
  return (
    <NewsFrame date={newsIntro.selloff.date} source={source}>
      <div style={{width: '100%', textAlign: 'center'}}>
        <div style={{color: colors.muted, fontSize: 35}}>Even after the selloff</div>
        <div style={{color: colors.green, fontSize: 164, fontWeight: 750, lineHeight: 1.12}}>{marketCap}</div>
        <div style={{color: colors.muted, fontSize: 31}}>NVIDIA market cap</div>
        <h1 style={{fontSize: 106, margin: '62px 0 0', opacity: reveal(frame, 74)}}>Sell, hold, or buy?</h1>
      </div>
    </NewsFrame>
  );
}

export function NewsIntro() {
  const {hearing, selloff, valuation} = newsIntro;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={hearing.frames} name="Senate hearing"><Hearing /></Sequence>
      <Sequence from={hearing.frames} durationInFrames={selloff.frames} name="NVDA selloff"><Selloff /></Sequence>
      <Sequence from={hearing.frames + selloff.frames} durationInFrames={valuation.frames} name="Sell, hold, or buy?"><Valuation /></Sequence>
    </AbsoluteFill>
  );
}
