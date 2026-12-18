import {S01Hook} from './S01Hook';
import {S02Tradeoffs} from './S02Tradeoffs';
import {S03OltpOlap} from './S03OltpOlap';
import {S04Warehouse} from './S04Warehouse';
import {S05LakeEtl} from './S05LakeEtl';
import {S06SourceOfTruth} from './S06SourceOfTruth';
import {S07Cloud} from './S07Cloud';
import {S08StorageCompute} from './S08StorageCompute';
import {S09Distributed} from './S09Distributed';
import {S10Law} from './S10Law';
import {S11Recap} from './S11Recap';

export const SCENES = [
  {id: 'S01-Hook', component: S01Hook},
  {id: 'S02-Tradeoffs', component: S02Tradeoffs},
  {id: 'S03-OLTP-OLAP', component: S03OltpOlap},
  {id: 'S04-Warehouse', component: S04Warehouse},
  {id: 'S05-Lake-ETL', component: S05LakeEtl},
  {id: 'S06-Source-of-truth', component: S06SourceOfTruth},
  {id: 'S07-Cloud', component: S07Cloud},
  {id: 'S08-Storage-compute', component: S08StorageCompute},
  {id: 'S09-Distributed', component: S09Distributed},
  {id: 'S10-Law', component: S10Law},
  {id: 'S11-Recap', component: S11Recap},
];
