import type { Metadata } from 'next';
import Link from 'next/link';
import { pathLanguageAlternates } from '../../i18n';
import { socialButtonsHtml } from '../../content/socialIcons';
import { JsonLd } from '../../components/JsonLd';
import { SubscriptionNav, SubscriptionFooter, AppDownloadLinks } from '../../components/SubscriptionChrome';
import { HomeEffects } from '../../components/HomeEffects';
import { LanguageSelectEffects } from '../../components/LanguageSelectEffects';
import { absoluteUrl, breadcrumbSchema, company, organizationSchema, pageMetadata, supportPhone } from '../../seo';

const path = '/about';
const title = 'About Samaan Bol — voice billing for small shops';
const description = 'Samaan Bol is a voice billing, stock and customer dues app for small shops in India, made in Bengaluru. What it does and how to reach us.';

export const metadata: Metadata = pageMetadata({ title, description, path, languages: pathLanguageAlternates(path) });

export default function AboutPage() {
  return <>
    <JsonLd data={[organizationSchema, breadcrumbSchema([['Samaan Bol', '/'], ['About', path]]), {
      '@context': 'https://schema.org', '@type': 'AboutPage', '@id': absoluteUrl(`${path}#page`), url: absoluteUrl(path),
      name: title, description, inLanguage: 'en-IN', about: { '@id': absoluteUrl('/#organization') },
    }]} />
    <SubscriptionNav page="home" path={path} />
    <main className="subscription-main guide-main gd gd--about">
      <article>
        <header className="gd-hero">
          <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href="/">Samaan Bol</Link><i>/</i><span>About</span></nav>
          <p className="section-label">About</p>
          <h1>About Samaan Bol</h1>
          <p className="gd-lead">Samaan Bol is a voice billing app for small shops in India. You say the items in one of nine languages, check the bill, and choose cash, UPI or udhaar. Stock updates with the sale, and the same shop opens on a phone and in a browser. The name means “say the goods” in Hindi.</p>
        </header>
        <section className="gd-row">
          <h2>Who it is for</h2>
          <div className="gd-body">
            <p>Samaan Bol is for the small shop where one person serves, bills and takes payment at the same time. It began at the kirana counter and now has eight shop types: general, food, fashion, electronics, stationery, medical, hardware and services.</p>
            <p>It runs on iPhone and Android, and the same shop opens in a browser on a laptop. An owner, managers and helpers can work in one shop with access suited to their role.</p>
          </div>
        </section>
        <section className="gd-row">
          <h2>What it does</h2>
          <div className="gd-body">
            <ul className="guide-points">
              <li>Makes a bill from spoken items on the phone, or from search and barcode scanning on the phone or in the browser.</li>
              <li>Takes spoken sales in Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati, Malayalam and English, including Hindi mixed with English.</li>
              <li>Records cash, UPI and udhaar on the bill, and shows a UPI QR for the bill amount.</li>
              <li>Updates tracked stock when a sale is completed, and lists low-stock and near-expiry items.</li>
              <li>Keeps customer dues, purchases, expenses and the day’s cash in the same shop.</li>
              <li>Supports GST-enabled billing and record exports for registered shops.</li>
            </ul>
            <p>Everyday billing and stock are free. Voice billing, udhaar and full sales reports are part of Premium, at ₹499 a month or ₹3,999 a year per shop. <Link href="/pricing">See the plans</Link>.</p>
          </div>
        </section>
        <section className="gd-row">
          <h2>How we think about it</h2>
          <div className="gd-body">
            <p><strong>You check every bill.</strong> Speech recognition makes mistakes, especially in a noisy shop. A spoken sale becomes a draft that you read before it is saved.</p>
            <p><strong>You confirm every payment.</strong> The app can show a UPI QR. It never treats a displayed QR as money received.</p>
            <p><strong>We say what it does not do.</strong> Voice billing needs an internet connection. GST exports are records for review, not return filing. Reorder suggestions are not forecasts.</p>
          </div>
        </section>
        <section className="gd-row">
          <h2>Where we are</h2>
          <div className="gd-body">
            <p>Samaan Bol is made by <a href={company.url} rel="noopener">{company.name}</a>, a design-led website and growth studio in Bengaluru that works across India and the US. Samaan Bol is its own product.</p>
            <p>Phone: <a href={`tel:${supportPhone.tel}`}>{supportPhone.display}</a> · <Link href="/contact">Contact support</Link></p>
            <p className="gd-follow">Follow Samaan Bol:</p>
            <div dangerouslySetInnerHTML={{ __html: socialButtonsHtml() }} />
            <AppDownloadLinks />
          </div>
        </section>
        <section className="gd-row">
          <h2>Read more</h2>
          <div className="gd-body">
            <p><Link href="/guides">Guides for shop owners</Link> · <Link href="/udhaar">Udhaar on the bill</Link> · <Link href="/privacy-policy">Privacy policy</Link> · <Link href="/terms-of-service">Terms of service</Link></p>
          </div>
        </section>
      </article>
    </main>
    <SubscriptionFooter page="home" />
    <HomeEffects />
    <LanguageSelectEffects />
  </>;
}
