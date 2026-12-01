import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { GuideToc } from './GuideToc';
import { GuideCard } from './GuideCard';
import { GuideAuthorLine } from './GuideArticle';
import { SubscriptionNav, SubscriptionFooter, AppDownloadLinks } from './SubscriptionChrome';
import { HomeEffects } from './HomeEffects';
import {
  comparePath, compareModified, comparePublished, comparisons, factsCheckedOn, hub, products, rowLabels, rowOrder, samaanBolLimits, sources,
  type Comparison, type Fact, type Faq, type SourceKey,
} from '../content/comparisons';
import { absoluteUrl, breadcrumbSchema, company, faqPageSchema, guideAuthor, organizationSchema } from '../seo';

const displayDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const checkedOnText = `Facts checked on ${displayDate(factsCheckedOn)}`;

/** Links to the company pages a statement rests on. */
function SourceLinks({ from }: { from?: SourceKey[] }) {
  if (!from?.length) return null;
  return <span className="cmp-src">Source{from.length > 1 ? 's' : ''}: {from.map((key, index) => <span key={key}>{index ? ', ' : ''}<a href={sources[key].url} rel="nofollow noopener" target="_blank">{sources[key].label}</a></span>)}</span>;
}

function FactText({ fact }: { fact: Fact }) {
  return <>{fact.text} <SourceLinks from={fact.from} /></>;
}

/** Article, breadcrumb and question schema. No review or rating types, and other companies are never marked up as products. */
function CompareSchema({ path, headline, description, trail, faq }: { path: string; headline: string; description: string; trail: Array<[string, string]>; faq: Faq[] }) {
  return <JsonLd data={[organizationSchema, {
    '@context': 'https://schema.org', '@type': 'Article', '@id': absoluteUrl(`${path}#article`),
    headline, description, inLanguage: 'en-IN', mainEntityOfPage: absoluteUrl(path),
    author: guideAuthor,
    publisher: { '@id': absoluteUrl('/#organization') }, datePublished: comparePublished, dateModified: compareModified,
  }, breadcrumbSchema(trail), faqPageSchema(faq.map(({ q, a }) => ({ q, a })))]} />;
}

/** The trademark and corrections line shown on every comparison page. */
export function TrademarkLine() {
  return <p className="cmp-legal" data-compare-legal>The product names on this page are trademarks of their owners. Samaan Bol is not connected with these companies. The comparison is based on public information on {displayDate(factsCheckedOn)}. If something here is wrong or out of date, <Link href="/contact">tell us and we will correct it</Link>.</p>;
}

function FaqList({ faq }: { faq: Faq[] }) {
  return <div className="faq-list">{faq.map(({ q, a, from }) => <details key={q} open><summary>{q}</summary><p>{a} <SourceLinks from={from} /></p></details>)}</div>;
}

function ClosingCard() {
  return <section className="subscription-section gd-cta">
    <h2>Try Samaan Bol with your own products</h2>
    <p>Everyday billing and stock are free. Premium, with voice billing and udhaar, is ₹499 a month or ₹3,999 a year per shop. <Link href="/pricing">See what is in Free and Premium</Link>, read about <a href="/voice-billing">voice billing</a>, or find <a href="/billing-app-for">the billing app for your kind of shop</a>.</p>
    <AppDownloadLinks />
  </section>;
}

export function ComparisonArticle({ comparison }: { comparison: Comparison }) {
  const path = comparePath(comparison.slug);
  const others = comparisons.filter((item) => item.slug !== comparison.slug);
  const competitors = comparison.columns.filter((id) => id !== 'samaanbol');
  return <>
    <CompareSchema path={path} headline={comparison.h1} description={comparison.description} faq={comparison.faq}
      trail={[['Samaan Bol', '/'], ['Compare', hub.path], [comparison.cardTitle, path]]} />
    <SubscriptionNav page="home" showLanguageSwitcher={false} />
    <main className="subscription-main guide-main gd gd--article cmp">
      <article>
        <header className="gd-hero">
          <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href="/">Samaan Bol</Link><i>/</i><Link href={hub.path}>Compare</Link><i>/</i><span>{comparison.cardTitle}</span></nav>
          <p className="section-label">Comparison</p>
          <h1>{comparison.h1}</h1>
          <p className="gd-lead" data-compare-verdict><FactText fact={comparison.verdict} /></p>
          <p className="gd-meta"><span>By <Link href="/about">{company.name}</Link></span><span data-compare-checked>{checkedOnText}</span></p>
        </header>
        <div className="gd-layout">
          <GuideToc label={comparison.cardTitle} />
          <div className="gd-prose" data-guide-body>
            {comparison.intro ? <section className="subscription-section">
              <h2>{comparison.intro.heading}</h2>
              <p>{comparison.intro.items.map(({ id, fact }) => <span key={id}><FactText fact={fact} /> </span>)}</p>
            </section> : null}
            <section className="subscription-section">
              <h2>Side by side</h2>
              <p>{checkedOnText}. Everything about another company comes from that company’s own public pages, and each cell links to the page it came from. “Not stated on their public pages” means the pages we read did not say it. It does not mean the product lacks the feature.</p>
              <div className="guide-table cmp-table" style={{ '--cmp-cols': comparison.columns.length } as React.CSSProperties} tabIndex={0} role="region" aria-label={comparison.tableCaption}>
                <table>
                  <caption>{checkedOnText} · {comparison.tableCaption}</caption>
                  <thead><tr><th scope="col"><span className="sr-only">What is compared</span></th>{comparison.columns.map((id) => <th key={id} scope="col">{products[id].name}</th>)}</tr></thead>
                  <tbody>{rowOrder.map((row) => <tr key={row}>
                    <th scope="row">{rowLabels[row]}</th>
                    {comparison.columns.map((id) => <td key={id} className={id === 'samaanbol' ? 'cmp-own' : undefined}><FactText fact={products[id].cells[row]} /></td>)}
                  </tr>)}</tbody>
                </table>
              </div>
            </section>
            <section className="subscription-section">
              <h2>Who should pick which</h2>
              {comparison.choose.map(({ heading, fact }) => <div key={heading} className="cmp-choose"><h3>{heading}</h3><p><FactText fact={fact} /></p></div>)}
            </section>
            <section className="subscription-section">
              <h2>What Samaan Bol does not do</h2>
              <ul className="guide-points">{samaanBolLimits.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section className="subscription-section gd-faq">
              <h2>Questions people ask</h2>
              <FaqList faq={comparison.faq} />
            </section>
            <section className="subscription-section">
              <h2>Sources and corrections</h2>
              <p>{checkedOnText}. These are the pages we read:</p>
              <ul className="cmp-sources">{competitors.map((id) => <li key={id}><strong>{products[id].name}</strong>{products[id].pagesRead.map((key) => <a key={key} href={sources[key].url} rel="nofollow noopener" target="_blank">{sources[key].label}</a>)}</li>)}</ul>
              <p>Statements about Samaan Bol come from this website: <Link href="/pricing">pricing</Link>, <Link href="/about">about</Link> and the <Link href="/guides">guides</Link>.</p>
              <TrademarkLine />
            </section>
            <ClosingCard />
            <section className="subscription-section gd-more">
              <h2>More comparisons</h2>
              <div className="gd-cards">
                {others.map((item) => <GuideCard key={item.slug} href={comparePath(item.slug)} slug={`compare-${item.slug}`} title={item.cardTitle} summary={item.summary} />)}
                <GuideCard href={hub.path} slug="compare" title="All comparisons" summary="Every comparison, and how the facts are checked." />
              </div>
            </section>
            <GuideAuthorLine />
          </div>
        </div>
      </article>
    </main>
    <SubscriptionFooter page="home" />
    <HomeEffects />
  </>;
}

/** The /compare hub: the five comparisons and how they are made. */
export function ComparisonHub() {
  const ordered = [...comparisons].sort((a, b) => Number(b.slug === 'voice-billing-apps-india') - Number(a.slug === 'voice-billing-apps-india'));
  return <>
    <CompareSchema path={hub.path} headline={hub.h1} description={hub.description} faq={hub.faq} trail={[['Samaan Bol', '/'], ['Compare', hub.path]]} />
    <SubscriptionNav page="home" showLanguageSwitcher={false} />
    <main className="subscription-main guide-main gd gd--hub cmp">
      <article>
        <header className="gd-hero">
          <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href="/">Samaan Bol</Link><i>/</i><span>Compare</span></nav>
          <p className="section-label">Compare</p>
          <h1>{hub.h1}</h1>
          <p className="gd-lead">{hub.lead}</p>
          <p className="gd-meta"><span>By <Link href="/about">{company.name}</Link></span><span data-compare-checked>{checkedOnText}</span></p>
        </header>
        <div className="gd-cards">{ordered.map((item) => <GuideCard key={item.slug} href={comparePath(item.slug)} slug={`compare-${item.slug}`} title={item.cardTitle} summary={item.summary} />)}</div>
        <div className="gd-prose cmp-hub-prose">
          <section className="subscription-section">
            <h2>How these comparisons are made</h2>
            <ul className="guide-points">
              <li>Every statement about another company comes from that company’s own public pages, with a link to the page.</li>
              <li>The pages state facts, not opinions, and each one says where the other product is the better choice.</li>
              <li>Every price is shown with its plan, its period and the date it was read.</li>
              <li>Anything we could not confirm on a company’s own page is marked “not stated on their public pages” or left out.</li>
              <li>The date changes only when the pages have been read again.</li>
            </ul>
          </section>
          <section className="subscription-section gd-faq">
            <h2>Questions about these pages</h2>
            <FaqList faq={hub.faq} />
          </section>
          <section className="subscription-section">
            <TrademarkLine />
          </section>
          <ClosingCard />
          <GuideAuthorLine />
        </div>
      </article>
    </main>
    <SubscriptionFooter page="home" />
    <HomeEffects />
  </>;
}
