import { Inter, DM_Sans, Space_Grotesk, Noto_Sans_Devanagari } from 'next/font/google';
import { Analytics } from './Analytics';
import '../styles/home.css';
import '../styles/landing-redesign.css';
import '../styles/legal-base.css';
import '../styles/subscription.css';
import '../styles/guides.css';
import '../styles/guide-links.css';
import '../styles/compare.css';
import '../styles/shops.css';
import '../styles/tools.css';

const shopDisplay = DM_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-dm-sans' });
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const displayFont = Space_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const devanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], display: 'swap', variable: '--font-devanagari', preload: false });

/**
 * The document shell shared by both root layouts. The language comes from the
 * route, never from a request header, so public pages can be built once and
 * served from cache.
 */
export function RootShell({ lang, children }: Readonly<{ lang: string; children: React.ReactNode }>) {
  return (
    <html lang={lang} className={`${inter.variable} ${shopDisplay.variable} ${displayFont.variable} ${devanagari.variable}`}>
      <head>
        <meta httpEquiv="content-language" content={lang} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
