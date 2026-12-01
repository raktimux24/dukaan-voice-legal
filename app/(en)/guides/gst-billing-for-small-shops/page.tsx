import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '../../../components/GuideArticle';
import { guideFor } from '../../../content/guides';
import { pathLanguageAlternates } from '../../../i18n';
import { pageMetadata } from '../../../seo';

const guide = guideFor('/guides/gst-billing-for-small-shops');
const description = 'What a GST-registered shop should set up in Samaan Bol before its first GST bill, what to check on each bill, and what the app does not do.';
const faq = [
  { q: 'Is GST billing free in Samaan Bol?', a: 'Yes. GST-enabled billing is part of the Free plan. Which GST features you see depends on your shop’s registration details and the capabilities enabled for your shop.' },
  { q: 'Does Samaan Bol file my GST returns?', a: 'No. Samaan Bol keeps billing and purchase records and produces report exports. The exports are for preparation and review by you or your accountant. They are not a return filing.' },
  { q: 'What should I check before issuing a GST bill?', a: 'Check your GSTIN, the tax rate on each product, whether the price includes tax, and the buyer’s details when the buyer needs them on the bill. Correct anything wrong before you complete the sale.' },
  { q: 'Do I need GST registration to use Samaan Bol?', a: 'No. A shop without GST registration can bill, track stock and record payments without the GST settings. Whether your shop must register is a legal question for your accountant or tax adviser, not something the app decides.' },
  { q: 'Can I make a GST bill from the browser?', a: 'Yes. The same shop opens in the phone app and in a browser. Search or scan the items, check prices and quantities, choose the payment method and complete the sale.' },
];

export const metadata: Metadata = pageMetadata({ title: `${guide.title} — Samaan Bol`, description, path: guide.path, languages: pathLanguageAlternates(guide.path) });

export default function GstBillingGuide() {
  return (
    <GuideArticle
      guide={guide}
      description={description}
      faq={faq}
      faqHeading="Questions about GST billing"
      lead="A GST bill is only as correct as the details behind it: your registration, the tax on each product and the buyer’s details. This guide lists what a registered kirana, general store or other small shop should set up in Samaan Bol before the first GST bill, and what to check each time. It explains how the app works. It is not tax advice."
    >
      <section className="subscription-section">
        <h2>What Samaan Bol does for GST, in one paragraph</h2>
        <p>Samaan Bol includes GST settings, product tax profiles, billing and purchase records, and report exports. GST-enabled billing is included in the Free plan. What is available depends on your shop’s registration and the capabilities enabled for it. The exports support preparation and review. Samaan Bol does not file returns.</p>
      </section>
      <section className="subscription-section">
        <h2>Set up before the first GST bill</h2>
        <ol className="step-list">
          <li><strong>Enter your shop’s registration details.</strong> Open the GST settings for your shop and enter the registration details exactly as they appear on your certificate. A wrong GSTIN makes every bill wrong.</li>
          <li><strong>Give each product a tax profile.</strong> Set the tax details on the products you sell. Start with your fastest-selling items, then work through the rest of the list.</li>
          <li><strong>Decide how prices are shown.</strong> For supported bills, review whether GST is included in the selling price or added on top. Shelf prices in most small shops already include tax, so check this before you bill a customer.</li>
          <li><strong>Make one test bill.</strong> Bill a single low-value item and read the result line by line: product, quantity, taxable value, tax and total.</li>
          <li><strong>Agree with your accountant what they need.</strong> Ask which records they want and how often, so the exports you prepare match what they use.</li>
        </ol>
      </section>
      <section className="subscription-section">
        <h2>Check these on every GST bill</h2>
        <div className="guide-table"><table><caption>What to look at before completing the sale</caption><thead><tr><th scope="col">Item</th><th scope="col">Why it matters</th></tr></thead><tbody>
          <tr><th scope="row">Product and quantity</th><td>A misheard or mis-scanned item carries the wrong price and the wrong tax.</td></tr>
          <tr><th scope="row">Tax rate</th><td>The rate comes from the product’s tax profile. If the profile is wrong, the bill is wrong.</td></tr>
          <tr><th scope="row">Price includes or excludes tax</th><td>This changes the total the customer pays.</td></tr>
          <tr><th scope="row">Buyer details</th><td>A business buyer may need their own details on the bill. Enter them before completing it.</td></tr>
          <tr><th scope="row">Payment</th><td>Cash, UPI or udhaar is recorded with the bill. You confirm that a UPI payment has arrived; a displayed QR does not prove it.</td></tr>
        </tbody></table></div>
      </section>
      <section className="subscription-section">
        <h2>Records and exports</h2>
        <p>Billing and purchase records stay in your shop, and you can prepare report exports for a period. Treat an export as a working paper. Read it against your own bills and purchase invoices before you or your accountant rely on it.</p>
        <p>Some special billing and provider features need their own eligibility and activation. If a setting is not visible in your shop, it has not been enabled for it.</p>
      </section>
      <section className="subscription-section">
        <h2>What the app will not do</h2>
        <p>Samaan Bol does not decide whether your shop must register for GST, does not choose tax rates for you and does not file returns. No blanket GST compliance claim is made. Those decisions and filings stay with you and your tax adviser. <Link href="/guides/how-to-choose-a-billing-app-for-your-shop">See what else to check when choosing a billing app</Link>.</p>
        <p><strong>Official sources.</strong> For registration, read CBIC’s <a href="https://cbic-gst.gov.in/faqs-user-manual-new-gst-registration.html" rel="noopener">FAQs and user manuals on GST registration</a>. For tax rates, start from CBIC’s <a href="https://cbic-gst.gov.in/gst-goods-services-rates.html" rel="noopener">GST goods and services rates page</a>, which sends you on to CBIC’s tax information website. A shop that is not registered can still bill: <Link href="/guides/how-to-make-a-bill-without-a-gst-number">see how to make a bill without a GST number</Link>.</p>
      </section>
    </GuideArticle>
  );
}
