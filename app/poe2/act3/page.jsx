import { vaal } from '../../campaign';
import { actThree } from '../../act-three';
import RouteChecklist from '../../route-checklist';

export const metadata = {
  title: 'PoE 2 Act 3 · Waystone',
  description: 'Follow the Vaal jungle route through Utzaal, with permanent upgrades and optional detours.',
};

export default function ActThree() {
  return <RouteChecklist act={vaal} stops={actThree} />;
}
