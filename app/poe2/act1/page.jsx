import { ogham } from '../../campaign';
import { actOne } from '../../act-one';
import RouteChecklist from '../../route-checklist';

export const metadata = {
  title: 'PoE 2 Act 1 · Waystone',
  description: 'A zone-by-zone Path of Exile 2 Act 1 checklist with optional rewards and detours.',
};

export default function ActOne() {
  return <RouteChecklist act={ogham} stops={actOne} />;
}
