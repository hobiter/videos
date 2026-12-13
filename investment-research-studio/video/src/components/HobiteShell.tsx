import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const captionBottom = 104;

type ShellProps = {
  tag: string;
  title: string;
  source: string;
  startSec: number;
  totalSec: number;
  titleSize?: number;
  frameOverride?: number;
  compact?: boolean;
  media?: React.ReactNode;
  overlay?: React.ReactNode;
  children?: React.ReactNode;
};

function charUnits(char: string) {
  if (/[a-z0-9 .,:/|\\()[\]{}+-]/i.test(char)) {
    return /[A-Z]/.test(char) ? 0.72 : 0.56;
  }
  if (/[\x20-\x7e]/.test(char)) return 0.68;
  return 1.03;
}

function fit(text: string, size: number, width: number) {
  const units = Array.from(text).reduce((sum, char) => sum + charUnits(char), 0);
  return Math.min(size, width / Math.max(1, units));
}

export function HobiteShell({
  tag, title, source, startSec, totalSec, titleSize = 78,
  frameOverride, compact = false, media, overlay, children,
}: ShellProps) {
  const current = useCurrentFrame();
  const {fps} = useVideoConfig();
  const frame = frameOverride ?? current;
  const progress = Math.min(1, (startSec + frame / fps) / totalSec);
  const reveal = interpolate(frame, [0, 22], [0, 1], {extrapolateRight: 'clamp'});
  const id = React.useId().replace(/:/g, '');
  const x = compact ? 96 : 100;
  const y = compact ? 80 : 95;
  const canvas = {width: 1920, height: 1080, viewBox: '0 0 1920 1080'};
  return <AbsoluteFill style={{background: '#08141f', fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
    <svg {...canvas} style={{position: 'absolute', inset: 0}}>
      <defs>
        <radialGradient id={id+'bg'} cx="79%" cy="22%" r="85%">
          <stop stopColor="#1a3b53"/><stop offset="1" stopColor="#08141f"/>
        </radialGradient>
        <pattern id={id+'grid'} width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M56 0H0V56" fill="none" stroke="#67c8ff" strokeOpacity=".08"/>
        </pattern>
      </defs>
      <rect width="1920" height="1080" fill={'url(#'+id+'bg)'}/>
      <rect width="1920" height="1080" fill={'url(#'+id+'grid)'}/>
    </svg>
    {media}
    <svg {...canvas} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}} fill="#eef4f8">
      <rect x={x} y={y-17} width="38" height="7" fill="#c5f267"/>
      <text x={x+58} y={y} fontSize={fit(tag, compact ? 26 : 30, 1650)} fontWeight="750"
        fill={compact ? '#c5f267' : '#eef4f8'}>{tag}</text>
      <text x={x} y={(compact ? 148 : 222) + 16*(1-reveal)} opacity={reveal}
        fontSize={fit(title, compact ? 50 : titleSize, 1710)} fontWeight="850">{title}</text>
      {children}
      <line x1={x} x2={1920-x} y1="984" y2="984" stroke="#35536b" strokeWidth="2"/>
      <text x={x} y="1026" fill="#a9bfd0" fontSize={fit(source, compact ? 22 : 24, 1540)} fontWeight="600">{source}</text>
      <text x={1920-x} y="1026" fontSize={compact ? 30 : 35} fontWeight="800" textAnchor="end">hobite</text>
      <rect y="1073" width={1920*progress} height="7" fill="#c5f267"/>
    </svg>
    {overlay}
  </AbsoluteFill>;
}
