import React from 'react';
import {C, HEAD, MONO, Scene, sceneTiming} from '../common';

export const cues = (n: number) => sceneTiming(n, 2).cues;

export const S2: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={2} {...p} />;

/** Small titled label used across chapter 2 diagrams. */
export const Label: React.FC<{color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  color = C.ink,
  size = 40,
  style,
  children,
}) => <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.15, ...style}}>{children}</div>;

export const Mono: React.FC<{color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  color = C.muted,
  size = 30,
  style,
  children,
}) => <div style={{fontFamily: MONO, fontWeight: 600, fontSize: size, color, letterSpacing: 1, ...style}}>{children}</div>;

/** Deterministic pseudo-random in [0,1). */
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
