import { campaignActs } from './poe2/campaign';
import { siteUrl } from './site-metadata';

export const dynamic = 'force-static';

export default function sitemap() {
  return ['/', ...campaignActs.map(({ href }) => href)].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
