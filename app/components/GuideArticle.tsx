import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { GuideToc } from './GuideToc';
import { GuideCard } from './GuideCard';
import { SubscriptionNav, SubscriptionFooter, AppDownloadLinks } from './SubscriptionChrome';
import { HomeEffects } from './HomeEffects';
import { LanguageSelectEffects } from './LanguageSelectEffects';
import { guideLocaleCodes, guides, type Guide } from '../content/guides';
import { absoluteUrl, breadcrumbSchema, company, faqPageSchema, guideAuthor, organizationSchema } from '../seo';

const displayDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

type Faq = Array<{ q: string; a: string }>;

/** The closing credit under every English guide. */
export function GuideAuthorLine() {
  return <p className="gd-meta gd-author"><span>Written by {company.name}, the Bengaluru company that makes Samaan Bol.</span><span><Link href="/about">About Samaan Bol</Link></span></p>;
}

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
      author: guideAuthor,
      publisher: { '@id': absoluteUrl('/#organization') }, datePublished: guide.published, dateModified: guide.modified,
    }, breadcrumbSchema([['Samaan Bol', '/'], ['Guides', '/guides'], [guide.title, guide.path]]), faqPageSchema(faq)]} />
    <SubscriptionNav page="home" path={guide.path} locales={guideLocaleCodes(guide.path)} />
    <main className="subscription-main guide-main gd gd--article">
      <article>
        <header className="gd-hero">
          <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href="/">Samaan Bol</Link><i>/</i><Link href="/guides">Guides</Link><i>/</i><span>{guide.title}</span></nav>
          <p className="section-label">Guide</p>
          <h1>{guide.title}</h1>
          <p className="gd-lead">{lead}</p>
          <p className="gd-meta"><span>By <Link href="/about">{company.name}</Link></span><span>Updated {displayDate(guide.modified)}</span></p>
        </header>
        <div className="gd-layout">
          <GuideToc label={guide.title} />
          <div className="gd-prose" data-guide-body>
            {children}
            <section className="subscription-section gd-faq">
              <h2>{faqHeading}</h2>
              <div className="faq-list">{faq.map(({ q, a }) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</div>
            </section>
            <section className="subscription-section gd-cta">
              <h2>Try it with your own products</h2>
              <p>Samaan Bol is free to download. Start with a few familiar products and check the bills and stock yourself before relying on it at a busy counter. <Link href="/pricing">See what is in Free and Premium</Link>.</p>
              <AppDownloadLinks />
            </section>
            <section className="subscription-section gd-more">
              <h2>More guides</h2>
              <div className="gd-cards">{others.map((item) => <GuideCard key={item.path} href={item.path} slug={item.path.replace('/guides/', '')} title={item.title} summary={item.summary} />)}</div>
            </section>
            <GuideAuthorLine />
          </div>
        </div>
      </article>
    </main>
    <SubscriptionFooter page="home" />
    <HomeEffects />
    <LanguageSelectEffects />
  </>;
}
