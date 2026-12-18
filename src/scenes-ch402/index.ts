import React from 'react';
import {S01Hook} from './S01Hook';
import {S02Pages} from './S02Pages';
import {S03Lookup} from './S03Lookup';
import {S04Branching} from './S04Branching';
import {S05Split} from './S05Split';
import {S06Crash} from './S06Crash';
import {S07Wal} from './S07Wal';
import {S08Cow} from './S08Cow';
import {S09Latches} from './S09Latches';
import {S10SoFar} from './S10SoFar';
import {S11Speed} from './S11Speed';
import {S12Ssd} from './S12Ssd';
import {S13WriteAmp} from './S13WriteAmp';
import {S14Space} from './S14Space';
import {S15Compaction} from './S15Compaction';
import {S16Who} from './S16Who';
import {S17Recap} from './S17Recap';

export const SCENES_CH402: {id: string; component: React.FC}[] = [
  {id: 'C402-S01-Hook', component: S01Hook},
  {id: 'C402-S02-Pages', component: S02Pages},
  {id: 'C402-S03-Lookup', component: S03Lookup},
  {id: 'C402-S04-Branching', component: S04Branching},
  {id: 'C402-S05-Split', component: S05Split},
  {id: 'C402-S06-Crash', component: S06Crash},
  {id: 'C402-S07-Wal', component: S07Wal},
  {id: 'C402-S08-Cow', component: S08Cow},
  {id: 'C402-S09-Latches', component: S09Latches},
  {id: 'C402-S10-SoFar', component: S10SoFar},
  {id: 'C402-S11-Speed', component: S11Speed},
  {id: 'C402-S12-Ssd', component: S12Ssd},
  {id: 'C402-S13-WriteAmp', component: S13WriteAmp},
  {id: 'C402-S14-Space', component: S14Space},
  {id: 'C402-S15-Compaction', component: S15Compaction},
  {id: 'C402-S16-Who', component: S16Who},
  {id: 'C402-S17-Recap', component: S17Recap},
];
