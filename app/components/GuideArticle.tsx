import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { SubscriptionNav, SubscriptionFooter, AppDownloadLinks } from './SubscriptionChrome';
import { HomeEffects } from './HomeEffects';
import { LanguageSelectEffects } from './LanguageSelectEffects';
import { guides, type Guide } from '../content/guides';
import { absoluteUrl, breadcrumbSchema, faqPageSchema, organizationSchema } from '../seo';

const displayDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

type Faq = Array<{ q: string; a: string }>;

/** Shared frame for an English guide (translations render through LocalizedGuide): schema, breadcrumb, byline, questions and links to the other guides. */
export function GuideArticle({ guide, description, lead, faq, faqHeading, children }: {
  guide: Guide;
  description: string;
  lead: string;
  faq: Faq;
  faqHeading: string;
  children: React.ReactNode;
}) {
  const others = guides.filter((item) => item.path !== guide.path);
  return <>
    <JsonLd data={[organizationSchema, {
      '@context': 'https://schema.org', '@type': 'Article', '@id': absoluteUrl(`${guide.path}#article`),
      headline: guide.title, description, inLanguage: 'en-IN', mainEntityOfPage: absoluteUrl(guide.path),
      author: { '@type': 'Organization', name: 'Samaan Bol', url: absoluteUrl('/about') },
      publisher: { '@id': absoluteUrl('/#organization') }, datePublished: guide.published, dateModified: guide.modified,
    }, breadcrumbSchema([['Samaan Bol', '/'], ['Guides', '/guides'], [guide.title, guide.path]]), faqPageSchema(faq)]} />
    <SubscriptionNav page="home" path={guide.path} />
    <main className="subscription-main guide-main">
      <nav aria-label="Breadcrumb"><Link href="/">Samaan Bol</Link> / <Link href="/guides">Guides</Link> / {guide.title}</nav>
      <article>
        <header className="subscription-section">
          <p className="guide-byline">By <Link href="/about">Samaan Bol</Link> · Updated {displayDate(guide.modified)}</p>
          <h1>{guide.title}</h1>
          <p className="subscription-lead">{lead}</p>
        </header>
        {children}
        <section className="subscription-section">
          <h2>{faqHeading}</h2>
          <div className="faq-list">{faq.map(({ q, a }) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
        <section className="subscription-section">
          <h2>Try it with your own products</h2>
          <p>Samaan Bol is free to download. Start with a few familiar products and check the bills and stock yourself before relying on it at a busy counter. <Link href="/pricing">See what is in Free and Premium</Link>.</p>
          <AppDownloadLinks />
        </section>
        <section className="subscription-section">
          <h2>More guides</h2>
          <div className="guide-list">{others.map((item) => <Link key={item.path} href={item.path}><strong>{item.title}</strong><span>{item.summary}</span></Link>)}</div>
        </section>
      </article>
    </main>
    <SubscriptionFooter page="home" />
    <HomeEffects />
    <LanguageSelectEffects />
  </>;
}
