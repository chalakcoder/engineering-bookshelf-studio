import React from 'react';
import {S01Hook} from './S01Hook';
import {S02Regions} from './S02Regions';
import {S03Tradeoff} from './S03Tradeoff';
import {S04Offline} from './S04Offline';
import {S05Collab} from './S05Collab';
import {S06Topologies} from './S06Topologies';
import {S07Overtake} from './S07Overtake';
import {S08SoFar} from './S08SoFar';
import {S09Conflict} from './S09Conflict';
import {S10Home} from './S10Home';
import {S11Lww} from './S11Lww';
import {S12Merge} from './S12Merge';
import {S13Crdt} from './S13Crdt';
import {S14Text} from './S14Text';
import {S15Subtle} from './S15Subtle';
import {S16Recap} from './S16Recap';

export const SCENES_CH603: {id: string; component: React.FC}[] = [
  {id: 'C603-S01-Hook', component: S01Hook},
  {id: 'C603-S02-Regions', component: S02Regions},
  {id: 'C603-S03-Tradeoff', component: S03Tradeoff},
  {id: 'C603-S04-Offline', component: S04Offline},
  {id: 'C603-S05-Collab', component: S05Collab},
  {id: 'C603-S06-Topologies', component: S06Topologies},
  {id: 'C603-S07-Overtake', component: S07Overtake},
  {id: 'C603-S08-SoFar', component: S08SoFar},
  {id: 'C603-S09-Conflict', component: S09Conflict},
  {id: 'C603-S10-Home', component: S10Home},
  {id: 'C603-S11-Lww', component: S11Lww},
  {id: 'C603-S12-Merge', component: S12Merge},
  {id: 'C603-S13-Crdt', component: S13Crdt},
  {id: 'C603-S14-Text', component: S14Text},
  {id: 'C603-S15-Subtle', component: S15Subtle},
  {id: 'C603-S16-Recap', component: S16Recap},
];
