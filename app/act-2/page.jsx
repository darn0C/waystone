import { actTwo } from '../act-two';
import RouteChecklist from '../route-checklist';

const act = {
  number: 2,
  name: 'Vastiri',
  summary: 'Vastiri Outskirts to the Dreadnought',
  previous: '/',
  sources: [
    { name: '1.0 walkthrough', href: 'https://pathofexile.gg/path-of-exile-2-act-2-walkthrough/' },
    { name: 'Zone rewards and route', href: 'https://exilesbase.com/blog/poe2-act-2-walkthrough' },
    { name: 'Leveling route', href: 'https://mobalytics.gg/poe-2/profile/guythatdies/guides/how-to-complete-act-2' },
  ],
};

export const metadata = {
  title: 'PoE 2 Act 2 · Waystone',
  description: 'Follow the Vastiri campaign route, collect permanent upgrades, and find your first Ascendancy.',
};

export default function ActTwo() {
  return <RouteChecklist act={act} stops={actTwo} />;
}
