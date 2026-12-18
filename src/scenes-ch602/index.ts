import React from 'react';
import {S01Hook} from './S01Hook';
import {S02Lag} from './S02Lag';
import {S03Eventual} from './S03Eventual';
import {S04ReadYourWrites} from './S04ReadYourWrites';
import {S05FromLeader} from './S05FromLeader';
import {S06Window} from './S06Window';
import {S07Position} from './S07Position';
import {S08Devices} from './S08Devices';
import {S09SoFar} from './S09SoFar';
import {S10Backwards} from './S10Backwards';
import {S11Pin} from './S11Pin';
import {S12Prefix} from './S12Prefix';
import {S13Shards} from './S13Shards';
import {S14Who} from './S14Who';
import {S15Stronger} from './S15Stronger';
import {S16Recap} from './S16Recap';

export const SCENES_CH602: {id: string; component: React.FC}[] = [
  {id: 'C602-S01-Hook', component: S01Hook},
  {id: 'C602-S02-Lag', component: S02Lag},
  {id: 'C602-S03-Eventual', component: S03Eventual},
  {id: 'C602-S04-ReadYourWrites', component: S04ReadYourWrites},
  {id: 'C602-S05-FromLeader', component: S05FromLeader},
  {id: 'C602-S06-Window', component: S06Window},
  {id: 'C602-S07-Position', component: S07Position},
  {id: 'C602-S08-Devices', component: S08Devices},
  {id: 'C602-S09-SoFar', component: S09SoFar},
  {id: 'C602-S10-Backwards', component: S10Backwards},
  {id: 'C602-S11-Pin', component: S11Pin},
  {id: 'C602-S12-Prefix', component: S12Prefix},
  {id: 'C602-S13-Shards', component: S13Shards},
  {id: 'C602-S14-Who', component: S14Who},
  {id: 'C602-S15-Stronger', component: S15Stronger},
  {id: 'C602-S16-Recap', component: S16Recap},
];
