import { actMetadata } from '../../site-metadata';
import { vaal } from '../campaign';
import { actThree } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = actMetadata(
  vaal,
  'Follow the Vaal Jungle route to the Black Chambers, with permanent upgrades, optional detours, and the Trial of Chaos.',
);

export default function ActThree() {
  return <RouteChecklist act={vaal} stops={actThree} />;
}
