import type { Metadata } from 'next';
import Link from 'next/link';
import { pathLanguageAlternates } from '../../i18n';
import { JsonLd } from '../../components/JsonLd';
import { SubscriptionNav, SubscriptionFooter } from '../../components/SubscriptionChrome';
import { HomeEffects } from '../../components/HomeEffects';
import { LanguageSelectEffects } from '../../components/LanguageSelectEffects';
import { guides } from '../../content/guides';
import { absoluteUrl, breadcrumbSchema, organizationSchema, pageMetadata } from '../../seo';

const path = '/guides';
const title = 'Guides for kirana and small shop owners — Samaan Bol';
const description = 'Practical guides on billing, GST bills, stock and choosing a billing app, written for kirana stores and other small shops in India.';

export const metadata: Metadata = pageMetadata({ title, description, path, languages: pathLanguageAlternates(path) });

export default function GuidesPage() {
  return <>
    <JsonLd data={[organizationSchema, breadcrumbSchema([['Samaan Bol', '/'], ['Guides', path]]), {
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'Samaan Bol guides',
      itemListElement: guides.map((guide, index) => ({ '@type': 'ListItem', position: index + 1, name: guide.title, url: absoluteUrl(guide.path) })),
    }]} />
    <SubscriptionNav page="home" path={path} />
    <main className="subscription-main guide-main">
      <nav aria-label="Breadcrumb"><Link href="/">Samaan Bol</Link> / Guides</nav>
      <section className="subscription-section">
        <h1>Guides for shop owners</h1>
        <p className="subscription-lead">Short, practical guides on billing, GST bills and stock. They are written for kirana stores first, and they apply to general stores, provision stores and other small shops that sell from a counter.</p>
        <div className="guide-list">{guides.map((guide) => <Link key={guide.path} href={guide.path}><strong>{guide.title}</strong><span>{guide.summary}</span></Link>)}</div>
      </section>
    </main>
    <SubscriptionFooter page="home" />
    <HomeEffects />
    <LanguageSelectEffects />
  </>;
}
