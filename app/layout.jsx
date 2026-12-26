import './globals.css';
import { siteUrl } from './site-metadata';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Waystone',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
