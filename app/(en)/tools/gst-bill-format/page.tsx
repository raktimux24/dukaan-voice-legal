import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '../../../components/JsonLd';
import { GstBillTool } from '../../../components/GstBillTool';
import { SubscriptionNav, SubscriptionFooter, AppDownloadLinks } from '../../../components/SubscriptionChrome';
import { HomeEffects } from '../../../components/HomeEffects';
import { absoluteUrl, breadcrumbSchema, company, guideAuthor, organizationSchema, pageMetadata } from '../../../seo';
import { gstBillToolPath as path, gstBillToolUpdated } from '../../../content/tools';

const title = 'GST bill format: free bill maker for PDF, Excel and Word — Samaan Bol';
const description = 'Make a GST bill in your browser. Fill in the shop, customer and items, then print it, save it as a PDF, or download it for Excel or Word. Free, no sign-up.';
const h1 = 'GST bill format: make a bill and download it';

const faq = [
  { q: 'Is this GST bill maker free?', a: 'Yes. There is no sign-up, no limit on the number of bills and no watermark. The bill is made in your browser; nothing you type is saved or sent to Samaan Bol.' },
  { q: 'How do I get the bill as a PDF?', a: 'Press “Print or save as PDF”. In the print window, choose “Save as PDF” as the printer. Only the bill is printed, not the rest of this page.' },
  { q: 'Can I open the bill in Excel or Word?', a: '“Download for Excel” gives a CSV file that Excel, Google Sheets and LibreOffice open. “Download for Word” gives a .doc file with the same bill as a table you can edit.' },
  { q: 'When is the tax shown as CGST and SGST, and when as IGST?', a: 'When your state and the place of supply are the same, the tool splits the tax equally into CGST and SGST. When they differ, it shows the whole tax as IGST.' },
  { q: 'Which GST rate should I type?', a: 'The rate that applies to that item. This tool does not choose rates. Check the CBIC list of GST rates for goods and services, or ask your accountant.' },
  { q: 'My shop is not GST registered. Can I use this?', a: 'Yes. Choose “Bill without GST”. The bill then has no GSTIN, HSN or tax columns. An unregistered shop should not show GST on its bills.' },
  { q: 'Does this file my GST return?', a: 'No. It makes one bill at a time and keeps no records. Returns are filed on the GST portal by you or your accountant.' },
];

export const metadata: Metadata = pageMetadata({
  title, description, path, languageAlternates: false,
  keywords: ['gst bill format', 'gst bill format in excel', 'gst bill format pdf', 'gst bill format in word', 'gst invoice format', 'free gst bill maker'],
});

export default function GstBillFormatPage() {
  return <>
    <JsonLd data={[organizationSchema, breadcrumbSchema([['Samaan Bol', '/'], ['GST bill format', path]]), {
      '@context': 'https://schema.org', '@type': 'WebApplication', '@id': absoluteUrl(`${path}#tool`), url: absoluteUrl(path),
      name: 'GST bill format maker', description, inLanguage: 'en-IN', applicationCategory: 'BusinessApplication', operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      author: guideAuthor, publisher: { '@id': absoluteUrl('/#organization') }, dateModified: gstBillToolUpdated,
    }, {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }]} />
    <SubscriptionNav page="home" path={path} locales={['en']} />
    <main className="subscription-main guide-main gd gd--tool">
      <article>
        <header className="gd-hero">
          <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href="/">Samaan Bol</Link><i>/</i><span>GST bill format</span></nav>
          <p className="section-label">Free tool</p>
          <h1>{h1}</h1>
          <p className="gd-lead">Fill in your shop, the customer and the items. The bill on the right updates as you type, with the tax worked out for each line. Print it, save it as a PDF, or download it for Excel or Word. It is free and nothing you type leaves this page.</p>
          <p className="gd-meta"><span>By <Link href="/about">{company.name}</Link></span><span>Updated 2 December 2026</span></p>
        </header>

        <section className="gbt-section" aria-label="GST bill maker">
          <GstBillTool />
        </section>

        <section className="gd-row">
          <h2>What a GST bill must show</h2>
          <div className="gd-body">
            <p>A registered shop’s tax invoice is set out in Rule 46 of the CGST Rules, 2017. For an ordinary sale of goods, the bill carries:</p>
            <ul className="guide-points">
              <li>Your shop’s name, address and GSTIN.</li>
              <li>A bill number of at most 16 characters, in one running series for the financial year.</li>
              <li>The date of the bill.</li>
              <li>The customer’s name, address and GSTIN, when the customer is registered.</li>
              <li>The HSN code of each item (SAC for a service), its description, quantity and unit.</li>
              <li>The taxable value of each item, after any discount.</li>
              <li>The rate and the amount of tax, shown as CGST and SGST, or as IGST.</li>
              <li>The place of supply, with the state’s name, when the sale is to another state.</li>
              <li>The signature of the shop owner or an authorised person.</li>
            </ul>
            <p>The rule has more conditions than this list, including when a customer’s details may be left out on small sales and how many HSN digits your turnover requires. Read the rule on the <a href="https://taxinformation.cbic.gov.in/" rel="noopener">CBIC tax information portal</a> and the <a href="https://cbic-gst.gov.in/gst-goods-services-rates.html" rel="noopener">CBIC list of GST rates</a>, or ask your accountant. This page explains a tool. It is not tax advice.</p>
          </div>
        </section>

        <section className="gd-row">
          <h2>How the tax is worked out</h2>
          <div className="gd-body">
            <div className="guide-table">
              <table>
                <caption>One item sold for ₹1,180, at a GST rate of 18%</caption>
                <thead><tr><th scope="col">If the ₹1,180…</th><th scope="col">Taxable value</th><th scope="col">Tax</th><th scope="col">Customer pays</th></tr></thead>
                <tbody>
                  <tr><th scope="row">already includes GST</th><td>₹1,000.00</td><td>₹180.00</td><td>₹1,180</td></tr>
                  <tr><th scope="row">does not include GST</th><td>₹1,180.00</td><td>₹212.40</td><td>₹1,392</td></tr>
                </tbody>
              </table>
            </div>
            <p>Most shop shelf prices already include tax, so the tool starts with that box ticked. Within one state the tax is split equally into CGST and SGST. For a sale to another state the whole amount is IGST. The total is rounded to the nearest rupee and the difference is shown as “Round off”.</p>
          </div>
        </section>

        <section className="gd-row">
          <h2>What this tool does not do</h2>
          <div className="gd-body">
            <ul className="guide-points">
              <li>It does not save your bills, number them for you or keep a list of customers.</li>
              <li>It does not choose a GST rate or an HSN code.</li>
              <li>It does not make e-invoices or e-way bills, and it does not file returns.</li>
              <li>It does not handle cess, reverse charge or exports.</li>
            </ul>
            <p>If you make bills every day, an app that remembers your items and updates stock saves the retyping. <Link href="/guides/gst-billing-for-small-shops">See how GST billing works in Samaan Bol</Link>, or read <Link href="/guides/how-to-make-a-bill-without-a-gst-number">how to make a bill without a GST number</Link>.</p>
          </div>
        </section>

        <section className="gd-row">
          <h2>Questions about the GST bill format</h2>
          <div className="gd-body">
            <div className="faq-list">
              {faq.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>

        <section className="gd-row">
          <h2>Make bills by speaking</h2>
          <div className="gd-body">
            <p>Samaan Bol is a billing app for small shops. You say the items, check the bill and take cash, UPI or udhaar; stock updates with the sale. GST-enabled billing is part of the free plan. <Link href="/voice-billing">What voice billing is</Link> · <Link href="/pricing">Pricing</Link></p>
            <AppDownloadLinks />
          </div>
        </section>
      </article>
    </main>
    <SubscriptionFooter page="home" />
    <HomeEffects />
  </>;
}
