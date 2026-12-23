import { actOne } from './act-one';
import RouteChecklist from './route-checklist';

const act = {
  number: 1,
  name: 'Ogham',
  summary: 'The Riverbank to Ogham Manor',
  next: '/act-2/',
  sources: [
    { name: 'PoE2DB', href: 'https://poe2db.tw/us/Act_1' },
    { name: '1.0 walkthrough', href: 'https://pathofexile.gg/path-of-exile-2-act-1-walkthrough/' },
    { name: 'Zone layouts', href: 'https://mobalytics.gg/poe-2/guides/campaign-layout-act-1' },
  ],
};

export const metadata = {
  title: 'PoE 2 Act 1 · Waystone',
  description: 'A zone-by-zone Path of Exile 2 Act 1 checklist with optional rewards and detours.',
};

export default function Home() {
  return <RouteChecklist act={act} stops={actOne} />;
}
