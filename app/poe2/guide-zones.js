import { actOne } from './act1/checklist-data';
import { actTwo } from './act2/checklist-data';
import { actThree } from './act3/checklist-data';
import { actFour } from './act4/checklist-data';
import { actFive } from './act5/checklist-data';
import { actSix } from './act6/checklist-data';
import { noteStorageKey } from './creator-notes';

export const guideZones = new Map(
  [actOne, actTwo, actThree, actFour, actFive, actSix].flatMap((stops, index) =>
    stops.map(({ id }) => [noteStorageKey(index + 1, id), [index + 1, id]]),
  ),
);
