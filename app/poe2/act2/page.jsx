import { actMetadata } from '../../site-metadata';
import { vastiri } from '../campaign';
import { actTwo } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = actMetadata(
  vastiri,
  'Follow the caravan through Vastiri, collect permanent upgrades, and unlock your first Ascendancy before the Dreadnought.',
);

export default function ActTwo() {
  return <RouteChecklist act={vastiri} stops={actTwo} />;
}
