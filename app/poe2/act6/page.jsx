import { actMetadata } from '../../site-metadata';
import { cataclysm } from '../campaign';
import { actSix } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = actMetadata(
  cataclysm,
  'Rescue the three dreamers in any order, defeat the Beast, and collect both permanent rewards on the way to the Ziggurat Refuge.',
);

export default function ActSix() {
  return <RouteChecklist act={cataclysm} stops={actSix} />;
}
