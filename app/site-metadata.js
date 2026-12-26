export const siteUrl = 'https://waystone-4k6.pages.dev';

const socialImage = {
  url: '/waystone-preview.png',
  width: 1200,
  height: 630,
  alt: 'Waystone, a Path of Exile 2 campaign tracker with zone checklists, permanent upgrades, and shareable guides.',
};

export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'Waystone',
      url: path,
      title,
      description,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage],
    },
  };
}

export function actMetadata(act, description) {
  return pageMetadata({
    title: 'PoE 2 Act ' + act.number + ' – ' + act.name + ' | Waystone',
    description,
    path: act.href,
  });
}
