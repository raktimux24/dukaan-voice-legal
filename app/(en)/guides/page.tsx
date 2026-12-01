import type { Metadata } from 'next';
import Link from 'next/link';
import { pathLanguageAlternates } from '../../i18n';
import { GuideCard } from '../../components/GuideCard';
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
    <main className="subscription-main guide-main gd gd--hub">
      <header className="gd-hero">
        <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href="/">Samaan Bol</Link><i>/</i><span>Guides</span></nav>
        <p className="section-label">Guides</p>
        <h1>Guides for shop owners</h1>
        <p className="gd-lead">Short, practical guides on billing, GST bills and stock. They are written for kirana stores first, and they apply to general stores, provision stores and other small shops that sell from a counter.</p>
      </header>
      <div className="gd-cards">{guides.map((guide) => <GuideCard key={guide.path} href={guide.path} slug={guide.path.replace('/guides/', '')} title={guide.title} summary={guide.summary} />)}</div>
    </main>
    <SubscriptionFooter page="home" />
    <HomeEffects />
    <LanguageSelectEffects />
  </>;
}
