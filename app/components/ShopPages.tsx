import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { JsonLd } from './JsonLd';
import { GuideToc } from './GuideToc';
import { GuideCard } from './GuideCard';
import { SubscriptionNav, SubscriptionFooter, AppDownloadLinks } from './SubscriptionChrome';
import { HomeEffects } from './HomeEffects';
import { LanguageSelectEffects } from './LanguageSelectEffects';
import { guides } from '../content/guides';
import { guideLocales } from '../content/guidesLocales';
import { guideKeys, localHref, type GuideSlug } from '../content/guidesLocales/types';
import {
  shopHref, shopHubPath, shopLocales, shopPages, shopPagesUpdated, shopSlugs, voicePagePath,
  type ShopBlock, type ShopFaq, type ShopLocale, type ShopSection, type ShopSlug,
} from '../content/shopPages';
import { getLocaleMeta, pathLanguageAlternatesFor } from '../i18n';
import { absoluteUrl, breadcrumbSchema, faqPageSchema, guideAuthor, organizationSchema, pageMetadata } from '../seo';

const icon = (body: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
const arrow = icon('<path d="M5 12h14M13 6l6 6-6 6"/>');
const mic = icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/>');

/** One line drawing per shop type. */
const shopIcons: Record<ShopSlug, string> = {
  // A shopping basket.
  'kirana-and-general-stores': icon('<path d="M4 10h16l-1.6 9H5.6zM8 10l3-6M16 10l-3-6M9.5 13.5v2.5M14.5 13.5v2.5"/>'),
  // A cross on a box.
  'medical-stores': icon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8.5v7M8.5 12h7"/>'),
  // A hammer.
  'hardware-shops': icon('<path d="M13.5 6.5 6 14l4 4 7.5-7.5"/><path d="m12 5 3-2 6 6-2 3zM5 15l-2 2 4 4 2-2"/>'),
  // A shirt.
  'clothing-shops': icon('<path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>'),
  // A phone.
  'mobile-and-electronics-shops': icon('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>'),
  // An open book.
  'stationery-and-book-shops': icon('<path d="M12 6c-2-1.3-4.7-2-8-2v14c3.3 0 6 .7 8 2 2-1.3 4.7-2 8-2V4c-3.3 0-6 .7-8 2zM12 6v14"/>'),
  // A cake with a candle.
  'bakeries-sweet-shops-and-eateries': icon('<path d="M4 20h16M5 20v-7h14v7M5 16c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0M12 13V9M12 6.5v.01"/>'),
  // A spanner.
  'repair-and-service-shops': icon('<path d="M14.5 5.5a4 4 0 0 0 5 5L11 19a2.1 2.1 0 0 1-3-3l8.5-8.5"/><path d="m14.5 5.5 2-2M18.5 9.5l2-2"/>'),
};

/** Paths that exist under the language prefix: the shop pages themselves, then whatever every language already has. */
function href(locale: ShopLocale, path: string) {
  if (path === shopHubPath || path === voicePagePath || path.startsWith(`${shopHubPath}/`)) return shopHref(locale, path);
  return localHref(locale, path);
}

/** Renders **bold** and [text](href) inside the copy. */
function inline(text: string, locale: ShopLocale): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[1] !== undefined) out.push(<strong key={match.index}>{match[1]}</strong>);
    else if (match[3].startsWith('/')) out.push(<Link key={match.index} href={href(locale, match[3])}>{match[2]}</Link>);
    else out.push(<a key={match.index} href={match[3]} rel="noopener">{match[2]}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function BlockView({ block, locale }: { block: ShopBlock; locale: ShopLocale }) {
  if ('p' in block) return <p>{inline(block.p, locale)}</p>;
  if ('ol' in block) return <ol className="step-list">{block.ol.map((item) => <li key={item}>{inline(item, locale)}</li>)}</ol>;
  if ('ul' in block) return <ul className="guide-points">{block.ul.map((item) => <li key={item}>{inline(item, locale)}</li>)}</ul>;
  if ('said' in block) return <figure className="sp-said">
    <span className="sp-said-icon" dangerouslySetInnerHTML={{ __html: mic }} />
    <blockquote>{block.said}</blockquote>
    {block.note ? <figcaption>{block.note}</figcaption> : null}
  </figure>;
  const { caption, head, rows, foot } = block.table;
  return <div className="guide-table"><table><caption>{caption}</caption>
    <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
    <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{inline(cell, locale)}</td>)}</tr>)}</tbody>
    {foot ? <tfoot><tr>{foot.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}</tr></tfoot> : null}
  </table></div>;
}

function Sections({ sections, locale }: { sections: ShopSection[]; locale: ShopLocale }) {
  return <>{sections.map((section) => <section key={section.h} className="subscription-section">
    <h2>{section.h}</h2>
    {section.blocks.map((block, index) => <BlockView key={index} block={block} locale={locale} />)}
  </section>)}</>;
}

function Questions({ heading, faq }: { heading: string; faq: ShopFaq }) {
  return <section className="subscription-section gd-faq">
    <h2>{heading}</h2>
    <div className="faq-list">{faq.map(({ q, a }) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>;
}

/** The one part every page shares: what is free, what Premium costs, and where to get the app. */
function Price({ locale }: { locale: ShopLocale }) {
  const { common } = shopPages[locale];
  return <section className="subscription-section gd-cta">
    <h2>{common.priceHeading}</h2>
    <p>{inline(common.priceText, locale)}</p>
    <AppDownloadLinks />
  </section>;
}

function ShopCard({ locale, slug }: { locale: ShopLocale; slug: ShopSlug }) {
  const { card } = shopPages[locale].shops[slug];
  return <Link href={shopHref(locale, `${shopHubPath}/${slug}`)} className="gd-card">
    <span className="gd-card-top">
      <span className="gd-card-icon" dangerouslySetInnerHTML={{ __html: shopIcons[slug] }} />
      <span className="gd-card-num" aria-hidden="true" />
    </span>
    <strong>{card.name}</strong>
    <span className="gd-card-sum">{card.summary}</span>
    <span className="gd-card-go" aria-hidden="true" dangerouslySetInnerHTML={{ __html: arrow }} />
  </Link>;
}

function guideCopy(locale: ShopLocale, slug: GuideSlug) {
  if (locale === 'en') return guides.find((guide) => guide.path === `/guides/${slug}`)!;
  const copy = guideLocales[locale][guideKeys[slug]];
  if (!copy) throw new Error(`Guide ${slug} has no ${locale} copy`);
  return copy;
}

function displayDate(locale: ShopLocale) {
  return new Date(`${shopPagesUpdated}T00:00:00Z`).toLocaleDateString(locale === 'en' ? 'en-GB' : getLocaleMeta(locale).hreflang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Schema shared by all ten pages: who publishes it, where it sits, its questions, and that it is about the app. */
function pageSchema(locale: ShopLocale, path: string, copy: { title: string; description: string; faq: ShopFaq }, trail: Array<[string, string]>) {
  const url = absoluteUrl(shopHref(locale, path));
  return [organizationSchema, breadcrumbSchema(trail), faqPageSchema(copy.faq), {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url,
    name: copy.title, description: copy.description, inLanguage: getLocaleMeta(locale).hreflang,
    about: { '@type': 'SoftwareApplication', '@id': absoluteUrl('/#application'), name: 'Samaan Bol', url: absoluteUrl('/') },
    author: guideAuthor, publisher: { '@id': absoluteUrl('/#organization') }, dateModified: shopPagesUpdated,
  }];
}

/** Title, description, canonical and the English, Hindi and default language links for one of these pages. */
export function shopPageMetadata(locale: ShopLocale, path: string): Metadata {
  const all = shopPages[locale];
  const copy = path === voicePagePath ? all.voice : path === shopHubPath ? all.hub : all.shops[path.slice(shopHubPath.length + 1) as ShopSlug];
  return pageMetadata({ title: copy.title, description: copy.description, path: shopHref(locale, path), locale, languages: pathLanguageAlternatesFor(path, shopLocales) });
}

function Frame({ locale, path, kind, children }: { locale: ShopLocale; path: string; kind: 'article' | 'shops'; children: ReactNode }) {
  return <>
    <SubscriptionNav locale={locale} page="home" path={path} locales={shopLocales} />
    <main className={`subscription-main guide-main gd gd--${kind}`} lang={getLocaleMeta(locale).hreflang}>{children}</main>
    <SubscriptionFooter locale={locale} page="home" />
    <HomeEffects />
    <LanguageSelectEffects />
  </>;
}

function Lead({ lead, locale }: { lead: string[]; locale: ShopLocale }) {
  return <>{lead.map((text, index) => <p key={index} className={index === 0 ? 'gd-lead' : 'gd-lead sp-lead-more'}>{inline(text, locale)}</p>)}</>;
}

function Byline({ locale }: { locale: ShopLocale }) {
  return <p className="gd-meta"><span>{inline(shopPages[locale].common.byline.replace('{date}', displayDate(locale)), locale)}</span></p>;
}

function AuthorLine({ locale }: { locale: ShopLocale }) {
  const { common } = shopPages[locale];
  return <p className="gd-meta gd-author"><span>{common.authorLine}</span><span><Link href={href(locale, '/about')}>{common.about}</Link></span></p>;
}

const homePath = (locale: ShopLocale) => (locale === 'en' ? '/' : `/${locale}`);

/** One shop type: the answer, what fits, a worked bill, what works, what does not, questions, price and where to go next. */
export function ShopTypePage({ locale, slug }: { locale: ShopLocale; slug: ShopSlug }) {
  const { common, shops } = shopPages[locale];
  const copy = shops[slug];
  const path = `${shopHubPath}/${slug}`;
  const home = homePath(locale);
  const hub = shopHref(locale, shopHubPath);
  return <Frame locale={locale} path={path} kind="article">
    <JsonLd data={pageSchema(locale, path, copy, [['Samaan Bol', home], [common.hub, hub], [copy.card.name, shopHref(locale, path)]])} />
    <article>
      <header className="gd-hero">
        <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href={home}>Samaan Bol</Link><i>/</i><Link href={hub}>{common.hub}</Link><i>/</i><span>{copy.card.name}</span></nav>
        <p className="section-label">{common.hub}</p>
        <h1>{copy.h1}</h1>
        <Lead lead={copy.lead} locale={locale} />
        <Byline locale={locale} />
      </header>
      <div className="gd-layout">
        <GuideToc label={copy.h1} />
        <div className="gd-prose" data-guide-body>
          <Sections sections={copy.sections} locale={locale} />
          <Questions heading={copy.faqHeading} faq={copy.faq} />
          <Price locale={locale} />
          <section className="subscription-section gd-more">
            <h2>{common.guidesHeading}</h2>
            <div className="gd-cards">
              {copy.guides.map((guide) => <GuideCard key={guide} href={href(locale, `/guides/${guide}`)} slug={guide} title={guideCopy(locale, guide).title} summary={guideCopy(locale, guide).summary} />)}
              <GuideCard href={shopHref(locale, voicePagePath)} slug="voice-billing-for-kirana" title={common.voiceLink} summary={common.voiceLinkSummary} />
            </div>
          </section>
          <section className="subscription-section gd-more sp-others">
            <h2>{common.othersHeading}</h2>
            <ul className="sp-chips">
              {shopSlugs.filter((item) => item !== slug).map((item) => <li key={item}><Link href={shopHref(locale, `${shopHubPath}/${item}`)}><span dangerouslySetInnerHTML={{ __html: shopIcons[item] }} />{shops[item].card.name}</Link></li>)}
            </ul>
          </section>
          <AuthorLine locale={locale} />
        </div>
      </div>
    </article>
  </Frame>;
}

/** The hub: all eight shop types as cards, then which way of billing fits which shop. */
export function ShopsHubPage({ locale }: { locale: ShopLocale }) {
  const { common, hub, shops } = shopPages[locale];
  const home = homePath(locale);
  const url = shopHref(locale, shopHubPath);
  return <Frame locale={locale} path={shopHubPath} kind="shops">
    <JsonLd data={[...pageSchema(locale, shopHubPath, hub, [['Samaan Bol', home], [common.hub, url]]), {
      '@context': 'https://schema.org', '@type': 'ItemList', name: hub.h1, inLanguage: getLocaleMeta(locale).hreflang,
      itemListElement: shopSlugs.map((slug, index) => ({ '@type': 'ListItem', position: index + 1, name: shops[slug].card.name, url: absoluteUrl(shopHref(locale, `${shopHubPath}/${slug}`)) })),
    }]} />
    <header className="gd-hero">
      <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href={home}>Samaan Bol</Link><i>/</i><span>{common.hub}</span></nav>
      <p className="section-label">{common.hub}</p>
      <h1>{hub.h1}</h1>
      <Lead lead={hub.lead} locale={locale} />
    </header>
    <section className="sp-hub-cards" aria-labelledby="shop-types-title">
      <h2 id="shop-types-title">{hub.cardsHeading}</h2>
      <div className="gd-cards">{shopSlugs.map((slug) => <ShopCard key={slug} locale={locale} slug={slug} />)}</div>
    </section>
    <div className="gd-prose sp-hub-prose">
      <Sections sections={hub.sections} locale={locale} />
      <Questions heading={hub.faqHeading} faq={hub.faq} />
      <Price locale={locale} />
      <section className="subscription-section gd-more">
        <h2>{common.guidesHeading}</h2>
        <div className="gd-cards">
          <GuideCard href={shopHref(locale, voicePagePath)} slug="voice-billing-for-kirana" title={common.voiceLink} summary={common.voiceLinkSummary} />
          <GuideCard href={href(locale, '/guides/how-to-choose-a-billing-app-for-your-shop')} slug="how-to-choose-a-billing-app-for-your-shop" title={guideCopy(locale, 'how-to-choose-a-billing-app-for-your-shop').title} summary={guideCopy(locale, 'how-to-choose-a-billing-app-for-your-shop').summary} />
        </div>
      </section>
      <AuthorLine locale={locale} />
    </div>
  </Frame>;
}

/** What voice billing is: the definition, the steps, the languages, the comparison, the limits and the questions. */
export function VoiceBillingPage({ locale }: { locale: ShopLocale }) {
  const { common, voice, shops } = shopPages[locale];
  const home = homePath(locale);
  return <Frame locale={locale} path={voicePagePath} kind="article">
    <JsonLd data={pageSchema(locale, voicePagePath, voice, [['Samaan Bol', home], [common.voiceLabel, shopHref(locale, voicePagePath)]])} />
    <article>
      <header className="gd-hero">
        <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href={home}>Samaan Bol</Link><i>/</i><span>{common.voiceLabel}</span></nav>
        <p className="section-label">{common.voiceLabel}</p>
        <h1>{voice.h1}</h1>
        <Lead lead={voice.lead} locale={locale} />
        <Byline locale={locale} />
      </header>
      <div className="gd-layout">
        <GuideToc label={voice.h1} />
        <div className="gd-prose" data-guide-body>
          <Sections sections={voice.sections} locale={locale} />
          <Questions heading={voice.faqHeading} faq={voice.faq} />
          <Price locale={locale} />
          <section className="subscription-section gd-more">
            <h2>{common.guidesHeading}</h2>
            <div className="gd-cards">
              {(['voice-billing-for-kirana', 'how-to-choose-a-billing-app-for-your-shop'] as const).map((guide) => <GuideCard key={guide} href={href(locale, `/guides/${guide}`)} slug={guide} title={guideCopy(locale, guide).title} summary={guideCopy(locale, guide).summary} />)}
            </div>
          </section>
          <section className="subscription-section gd-more sp-others">
            <h2>{common.hubLink}</h2>
            <ul className="sp-chips">
              {shopSlugs.map((item) => <li key={item}><Link href={shopHref(locale, `${shopHubPath}/${item}`)}><span dangerouslySetInnerHTML={{ __html: shopIcons[item] }} />{shops[item].card.name}</Link></li>)}
            </ul>
          </section>
          <AuthorLine locale={locale} />
        </div>
      </div>
    </article>
  </Frame>;
}
