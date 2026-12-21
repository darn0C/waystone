import './globals.css';

export const metadata = {
  title: 'Waystone — Campaign Tracker',
  description: 'A second-monitor campaign checklist for Path of Exile and Path of Exile 2.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
