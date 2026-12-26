import Link from 'next/link';
import { actOne } from './poe2/act1/checklist-data';
import { campaignActs, ogham } from './poe2/campaign';
import { checklistTasks } from './poe2/checklist';
import LegacyCampaignRoute from './legacy-campaign-route';
import { pageMetadata } from './site-metadata';

export const metadata = pageMetadata({
  title: 'Waystone | Path of Exile 2 Campaign Tracker',
  description: 'Track all six Path of Exile 2 acts zone by zone, find permanent upgrades, and share creator guides. Built to use on a second monitor while leveling.',
  path: '/',
});

const actOneBookmarks = [
  '#zone-nav-title',
  ...actOne.map(({ id }) => '#' + id),
  ...checklistTasks(actOne).map(({ id }) => '#step-' + id),
];

export default function Home() {
  return (
    <>
      <LegacyCampaignRoute href={ogham.href} hashes={actOneBookmarks} />
      <header className="site-header">
        <div className="shell header-content">
          <span className="brand"><span className="brand-mark" aria-hidden="true" />Waystone</span>
        </div>
      </header>
      <main className="shell campaign-picker">
        <h1>Choose a campaign</h1>
        <div className="campaign-options">
          <button type="button" className="campaign-option" disabled>
            <span>
              <strong>Path of Exile</strong>
              <span className="campaign-option-detail">Coming later</span>
            </span>
          </button>
          <Link href={ogham.href} className="campaign-option">
            <span>
              <strong>Path of Exile 2</strong>
              <span className="campaign-option-detail">Acts 1–{campaignActs.at(-1).number} available</span>
            </span>
            <span className="campaign-option-arrow" aria-hidden="true">›</span>
          </Link>
        </div>
      </main>
    </>
  );
}
