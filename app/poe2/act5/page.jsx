import { actMetadata } from '../../site-metadata';
import { oriath } from '../campaign';
import { actFive } from './checklist-data';
import RouteChecklist from '../route-checklist';

export const metadata = actMetadata(
  oriath,
  'Follow the Oriath campaign from the harbour to the Square of the Saviour, with four permanent upgrades and optional finds.',
);

export default function ActFive() {
  return <RouteChecklist act={oriath} stops={actFive} />;
}
