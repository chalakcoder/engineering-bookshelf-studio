import {S01Hook} from './S01Hook';
import {S02SimpleDb} from './S02SimpleDb';
import {S03SSTable} from './S03SSTable';
import {S04Lsm} from './S04Lsm';
import {S05Bloom} from './S05Bloom';
import {S06BTree} from './S06BTree';
import {S07Versus} from './S07Versus';
import {S08Secondary} from './S08Secondary';
import {S09Columns} from './S09Columns';
import {S10Compress} from './S10Compress';
import {S11Beyond} from './S11Beyond';
import {S12Recap} from './S12Recap';

export const SCENES_CH4 = [
  {id: 'C4-S01-Hook', component: S01Hook},
  {id: 'C4-S02-Simple-DB', component: S02SimpleDb},
  {id: 'C4-S03-SSTable', component: S03SSTable},
  {id: 'C4-S04-LSM', component: S04Lsm},
  {id: 'C4-S05-Bloom', component: S05Bloom},
  {id: 'C4-S06-BTree', component: S06BTree},
  {id: 'C4-S07-Versus', component: S07Versus},
  {id: 'C4-S08-Secondary', component: S08Secondary},
  {id: 'C4-S09-Columns', component: S09Columns},
  {id: 'C4-S10-Compress', component: S10Compress},
  {id: 'C4-S11-Beyond', component: S11Beyond},
  {id: 'C4-S12-Recap', component: S12Recap},
];
