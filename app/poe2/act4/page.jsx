import { actMetadata } from '../../site-metadata';
import { karui } from '../campaign';
import { actFour } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = actMetadata(
  karui,
  'Sail from Kingsmarch to find the three weapon pieces, track permanent upgrades and optional finds, and finish the voyage to Oriath.',
);

export default function ActFour() {
  return <RouteChecklist act={karui} stops={actFour} />;
}
