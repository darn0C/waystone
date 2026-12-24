import { oriath } from '../campaign';
import { actFive } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = {
  title: 'PoE 2 Act 5 · Waystone',
  description: 'Follow the Oriath campaign from the harbour to the Square of the Saviour, with permanent upgrades and optional finds.',
};

export default function ActFive() {
  return <RouteChecklist act={oriath} stops={actFive} />;
}
