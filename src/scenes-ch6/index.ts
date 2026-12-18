import {S01Hook} from './S01Hook';
import {S02Why} from './S02Why';
import {S03Leader} from './S03Leader';
import {S04Sync} from './S04Sync';
import {S05CatchUp} from './S05CatchUp';
import {S06Failover} from './S06Failover';
import {S07Logs} from './S07Logs';
import {S08Lag} from './S08Lag';
import {S09Multi} from './S09Multi';
import {S10Conflicts} from './S10Conflicts';
import {S11Quorum} from './S11Quorum';
import {S12Recap} from './S12Recap';

export const SCENES_CH6 = [
  {id: 'C6-S01-Hook', component: S01Hook},
  {id: 'C6-S02-Why', component: S02Why},
  {id: 'C6-S03-Leader', component: S03Leader},
  {id: 'C6-S04-Sync', component: S04Sync},
  {id: 'C6-S05-CatchUp', component: S05CatchUp},
  {id: 'C6-S06-Failover', component: S06Failover},
  {id: 'C6-S07-Logs', component: S07Logs},
  {id: 'C6-S08-Lag', component: S08Lag},
  {id: 'C6-S09-Multi', component: S09Multi},
  {id: 'C6-S10-Conflicts', component: S10Conflicts},
  {id: 'C6-S11-Quorum', component: S11Quorum},
  {id: 'C6-S12-Recap', component: S12Recap},
];
