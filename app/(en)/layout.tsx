import type { Metadata } from 'next';
import { RootShell } from '../components/RootShell';
import { getLocaleMeta } from '../i18n';
import { defaultDescription, defaultTitle, pageMetadata } from '../seo';

export const metadata: Metadata = pageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: '/',
});

/** Root layout for every unprefixed (English) route. Translated routes use app/[locale]/layout.tsx. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang={getLocaleMeta('en').hreflang}>{children}</RootShell>;
}
