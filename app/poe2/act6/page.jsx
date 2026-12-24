import { cataclysm } from '../campaign';
import { actSix } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = {
  title: 'PoE 2 Act 6 · Waystone',
  description: 'Follow the final campaign act through the rescue dreams, the Beast, and the Ziggurat Refuge, with permanent upgrades and optional finds.',
};

export default function ActSix() {
  return <RouteChecklist act={cataclysm} stops={actSix} />;
}
