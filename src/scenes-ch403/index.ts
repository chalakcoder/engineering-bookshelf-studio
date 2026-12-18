import React from 'react';
import {S01Hook} from './S01Hook';
import {S02Secondary} from './S02Secondary';
import {S03Heap} from './S03Heap';
import {S04Clustered} from './S04Clustered';
import {S05Covering} from './S05Covering';
import {S06InMemory} from './S06InMemory';
import {S07Durable} from './S07Durable';
import {S08SoFar} from './S08SoFar';
import {S09Concat} from './S09Concat';
import {S10Geo} from './S10Geo';
import {S11Inverted} from './S11Inverted';
import {S12Fuzzy} from './S12Fuzzy';
import {S13Embed} from './S13Embed';
import {S14FlatIvf} from './S14FlatIvf';
import {S15Hnsw} from './S15Hnsw';
import {S16Recap} from './S16Recap';

export const SCENES_CH403: {id: string; component: React.FC}[] = [
  {id: 'C403-S01-Hook', component: S01Hook},
  {id: 'C403-S02-Secondary', component: S02Secondary},
  {id: 'C403-S03-Heap', component: S03Heap},
  {id: 'C403-S04-Clustered', component: S04Clustered},
  {id: 'C403-S05-Covering', component: S05Covering},
  {id: 'C403-S06-InMemory', component: S06InMemory},
  {id: 'C403-S07-Durable', component: S07Durable},
  {id: 'C403-S08-SoFar', component: S08SoFar},
  {id: 'C403-S09-Concat', component: S09Concat},
  {id: 'C403-S10-Geo', component: S10Geo},
  {id: 'C403-S11-Inverted', component: S11Inverted},
  {id: 'C403-S12-Fuzzy', component: S12Fuzzy},
  {id: 'C403-S13-Embed', component: S13Embed},
  {id: 'C403-S14-FlatIvf', component: S14FlatIvf},
  {id: 'C403-S15-Hnsw', component: S15Hnsw},
  {id: 'C403-S16-Recap', component: S16Recap},
];
