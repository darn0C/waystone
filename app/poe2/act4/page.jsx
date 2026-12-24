import { karui } from '../campaign';
import { actFour } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = {
  title: 'PoE 2 Act 4 · Waystone',
  description: 'Follow the Karui islands from Kingsmarch through the voyage to Oriath, with permanent upgrades and optional finds.',
};

export default function ActFour() {
  return <RouteChecklist act={karui} stops={actFour} />;
}
