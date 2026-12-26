import { actMetadata } from '../../site-metadata';
import { ogham } from '../campaign';
import { actOne } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = actMetadata(
  ogham,
  'Follow Act 1 from the Riverbank to Ogham Manor and the Vastiri Outskirts, with optional zones and permanent upgrades.',
);

export default function ActOne() {
  return <RouteChecklist act={ogham} stops={actOne} />;
}
