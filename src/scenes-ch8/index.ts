import {S01Hook} from './S01Hook';
import {S02Deal} from './S02Deal';
import {S03Acid} from './S03Acid';
import {S04Multi} from './S04Multi';
import {S05ReadCommitted} from './S05ReadCommitted';
import {S06Snapshot} from './S06Snapshot';
import {S07LostUpdate} from './S07LostUpdate';
import {S08WriteSkew} from './S08WriteSkew';
import {S09Serial} from './S09Serial';
import {S10SSI} from './S10SSI';
import {S11TwoPC} from './S11TwoPC';
import {S12Recap} from './S12Recap';

export const SCENES_CH8 = [
  {id: 'C8-S01-Hook', component: S01Hook},
  {id: 'C8-S02-Deal', component: S02Deal},
  {id: 'C8-S03-Acid', component: S03Acid},
  {id: 'C8-S04-Multi', component: S04Multi},
  {id: 'C8-S05-ReadCommitted', component: S05ReadCommitted},
  {id: 'C8-S06-Snapshot', component: S06Snapshot},
  {id: 'C8-S07-LostUpdate', component: S07LostUpdate},
  {id: 'C8-S08-WriteSkew', component: S08WriteSkew},
  {id: 'C8-S09-Serial', component: S09Serial},
  {id: 'C8-S10-SSI', component: S10SSI},
  {id: 'C8-S11-TwoPC', component: S11TwoPC},
  {id: 'C8-S12-Recap', component: S12Recap},
];
