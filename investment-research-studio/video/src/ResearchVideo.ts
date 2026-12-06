import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {getTimeline, validateEpisode, type Card, type ChartRow, type Episode, type SceneData} from './episode.ts';

const h = React.createElement;
const green = '#c5f267';
const muted = '#aab7b3';
const density = new Intl.NumberFormat('en-US', {minimumFractionDigits: 1, maximumFractionDigits: 1});
const billions = (millions: number) => density.format(millions / 1000);

function RevenueChart({rows, progress}: {rows: ChartRow[]; progress: number}) {
  const max = Math.max(...rows.map((row) => row.total));
  return h('div', {style: {display: 'grid', gap: 20, marginTop: 36}},
    h('div', {style: {fontSize: 23, color: muted}}, 'Data Center / total revenue (USD billions)'),
    rows.map(({label, total, dataCenter}) => h('div', {
      key: label,
      style: {display: 'grid', gridTemplateColumns: '146px 1fr 255px', gap: 22, alignItems: 'center'},
    },
    h('div', {style: {fontSize: 30, color: '#e5eae8'}}, label),
    h('div', {style: {height: 33}},
      h('div', {
        style: {height: '100%', width: (100 * total * progress / max) + '%', background: '#40514d', overflow: 'hidden', borderRadius: 4},
      }, h('div', {style: {height: '100%', width: (100 * dataCenter / total) + '%', background: green}}))),
    h('div', {style: {fontSize: 28, fontVariantNumeric: 'tabular-nums'}},
      h('span', {style: {color: green}}, billions(dataCenter)), ' / ', billions(total)))),
  );
}

function Cards({cards}: {cards: Card[]}) {
  return h('div', {style: {display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 45}},
    cards.map(({title, body, tag}) => h('article', {
      key: title,
      style: {padding: '30px 36px', minHeight: 174, border: '1px solid #354743', borderRadius: 18, background: '#152522'},
    },
    h('div', {style: {fontSize: 23, color: green, marginBottom: 13}}, tag),
    h('div', {style: {fontSize: 43, fontWeight: 700, marginBottom: 10}}, title),
    h('div', {style: {fontSize: 29, color: muted, lineHeight: 1.45}}, body))));
}

function Scene({scene, episode}: {scene: SceneData; episode: Episode}) {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const progress = interpolate(frame, [0, 34], [0, 1], {extrapolateRight: 'clamp'});
  const headline = scene.kind === 'headline';
  const {fps} = useVideoConfig();
  const caption = scene.captions.findLast(({at}) => frame >= at * fps)?.text;
  return h(AbsoluteFill, {
    style: {
      padding: '74px 105px 65px', color: '#f4f7f5',
      background: 'radial-gradient(ellipse at 90% 0%, #223f34 0%, #0d1917 62%)',
      fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
      display: 'flex', flexDirection: 'column',
    },
  },
  h('header', {style: {color: muted, display: 'flex', justifyContent: 'space-between', fontSize: 24}},
    h('span', {}, episode.label), h('span', {}, episode.date)),
  h('main', {style: {marginTop: headline ? 190 : 76, opacity: enter, transform: 'translateY(' + (18 * (1 - enter)) + 'px)'}},
    h('div', {style: {fontSize: 27, fontWeight: 700, color: green, letterSpacing: 2}}, scene.kicker),
    h('h1', {style: {fontSize: headline ? 102 : 75, margin: '14px 0 19px', lineHeight: 1.12}}, scene.title),
    h('div', {style: {fontSize: headline ? 40 : 31, lineHeight: 1.45, color: muted}}, scene.body),
    scene.kind === 'chart' && h(RevenueChart, {rows: scene.rows, progress}),
    scene.kind === 'cards' && h(Cards, {cards: scene.cards})),
  h('div', {style: {position: 'absolute', bottom: 139, left: 105, right: 105, fontSize: 31, color: '#f4f7f5', textAlign: 'center'}}, caption),
  h('footer', {style: {
    marginTop: 'auto', display: 'flex', justifyContent: 'space-between',
    paddingTop: 24, borderTop: '1px solid #42534f', color: muted, fontSize: 24,
  }}, h('span', {}, scene.status), h('span', {}, 'Sources ' + scene.sources.join(' / '))));
}

export function ResearchVideo({episode}: {episode: Episode}) {
  const {fps} = useVideoConfig();
  validateEpisode(episode);
  return h(AbsoluteFill, {},
    getTimeline(episode.scenes, fps).map(({scene, from, durationInFrames}) =>
      h(Sequence, {key: from, from, durationInFrames, name: scene.title, children: h(Scene, {scene, episode})})));
}
