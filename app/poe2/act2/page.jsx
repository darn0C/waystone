import { vastiri } from '../../campaign';
import { actTwo } from '../../act-two';
import RouteChecklist from '../../route-checklist';

export const metadata = {
  title: 'PoE 2 Act 2 · Waystone',
  description: 'Follow the Vastiri campaign route, collect permanent upgrades, and find your first Ascendancy.',
};

export default function ActTwo() {
  return <RouteChecklist act={vastiri} stops={actTwo} />;
}
