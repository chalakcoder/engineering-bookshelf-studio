import {S01Hook} from './S01Hook';
import {S02Timeline} from './S02Timeline';
import {S03FanOut} from './S03FanOut';
import {S04Queues} from './S04Queues';
import {S05Percentiles} from './S05Percentiles';
import {S06Tails} from './S06Tails';
import {S07Faults} from './S07Faults';
import {S08People} from './S08People';
import {S09Scale} from './S09Scale';
import {S10Maintain} from './S10Maintain';
import {S11Recap} from './S11Recap';

export const SCENES_CH2 = [
  {id: 'C2-S01-Hook', component: S01Hook},
  {id: 'C2-S02-Timeline', component: S02Timeline},
  {id: 'C2-S03-Fan-out', component: S03FanOut},
  {id: 'C2-S04-Queues', component: S04Queues},
  {id: 'C2-S05-Percentiles', component: S05Percentiles},
  {id: 'C2-S06-Tails-SLO', component: S06Tails},
  {id: 'C2-S07-Faults', component: S07Faults},
  {id: 'C2-S08-People', component: S08People},
  {id: 'C2-S09-Scale', component: S09Scale},
  {id: 'C2-S10-Maintain', component: S10Maintain},
  {id: 'C2-S11-Recap', component: S11Recap},
];
