'use client';

import { useEffect } from 'react';

export default function LegacyCampaignRoute({ href, hashes }) {
  useEffect(() => {
    const { hash, search } = window.location;
    if (hashes && !hashes.includes(hash)) return;
    window.location.replace(href + search + hash);
  }, [href, hashes]);

  return null;
}
