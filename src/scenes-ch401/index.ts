import React from 'react';
import {S01Hook} from './S01Hook';
import {S02Simplest} from './S02Simplest';
import {S03Tradeoff} from './S03Tradeoff';
import {S04HashMap} from './S04HashMap';
import {S05Segments} from './S05Segments';
import {S06Tombstone} from './S06Tombstone';
import {S07Crash} from './S07Crash';
import {S08WhyAppend} from './S08WhyAppend';
import {S09SoFar} from './S09SoFar';
import {S10SSTable} from './S10SSTable';
import {S11WritePath} from './S11WritePath';
import {S12Reads} from './S12Reads';
import {S13Bloom} from './S13Bloom';
import {S14SizeTiered} from './S14SizeTiered';
import {S15Leveled} from './S15Leveled';
import {S16Recap} from './S16Recap';

export const SCENES_CH401: {id: string; component: React.FC}[] = [
  {id: 'C401-S01-Hook', component: S01Hook},
  {id: 'C401-S02-Simplest', component: S02Simplest},
  {id: 'C401-S03-Tradeoff', component: S03Tradeoff},
  {id: 'C401-S04-HashMap', component: S04HashMap},
  {id: 'C401-S05-Segments', component: S05Segments},
  {id: 'C401-S06-Tombstone', component: S06Tombstone},
  {id: 'C401-S07-Crash', component: S07Crash},
  {id: 'C401-S08-WhyAppend', component: S08WhyAppend},
  {id: 'C401-S09-SoFar', component: S09SoFar},
  {id: 'C401-S10-SSTable', component: S10SSTable},
  {id: 'C401-S11-WritePath', component: S11WritePath},
  {id: 'C401-S12-Reads', component: S12Reads},
  {id: 'C401-S13-Bloom', component: S13Bloom},
  {id: 'C401-S14-SizeTiered', component: S14SizeTiered},
  {id: 'C401-S15-Leveled', component: S15Leveled},
  {id: 'C401-S16-Recap', component: S16Recap},
];
