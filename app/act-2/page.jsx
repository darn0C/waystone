import Link from 'next/link';
import { vastiri } from '../campaign';
import LegacyCampaignRoute from '../legacy-campaign-route';

export const metadata = {
  title: 'PoE 2 Act 2 · Waystone',
  alternates: { canonical: vastiri.href },
};

export default function LegacyActTwo() {
  return (
    <main className="shell campaign-picker">
      <LegacyCampaignRoute href={vastiri.href} />
      <Link href={vastiri.href} className="campaign-option">Open the Act 2 checklist</Link>
    </main>
  );
}
