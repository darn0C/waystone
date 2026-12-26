import './globals.css';
import { siteUrl } from './site-metadata';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Waystone',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer className="shell site-credit">
          Built by <a href="https://github.com/darn0C">darn0C</a>
        </footer>
      </body>
    </html>
  );
}
