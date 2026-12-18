import React from 'react';
import {Scene, sceneTiming} from '../common';

export {Code, Label, MiniTable, Mono, rnd} from '../scenes-ch3/kit';

export const cues = (n: number) => sceneTiming(n, 4).cues;

export const S4: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={4} {...p} />;
