import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '../../../components/GuideArticle';
import { guideFor, guideLanguageAlternates } from '../../../content/guides';
import { pageMetadata } from '../../../seo';

const guide = guideFor('/guides/how-to-make-a-bill-without-a-gst-number');
const description = 'A shop without GST registration can give an ordinary bill with no GSTIN and no tax lines. See what goes on it, how the app makes it, and the official rules.';
const sectoralFaqs = 'https://cbic-gst.gov.in/sectoral-faq.html';
const registrationFaqs = 'https://cbic-gst.gov.in/faqs-user-manual-new-gst-registration.html';
const faq = [
  { q: 'Can I make a bill without a GST number?', a: 'Yes. A shop that is not registered for GST can give an ordinary bill showing its name, the items, the quantities, the prices and the total. The bill carries no GSTIN and no GST lines, and it is not a tax invoice.' },
  { q: 'Can I show GST on the bill if my shop is not registered?', a: 'CBIC’s published GST FAQs say that only registered persons issue tax invoices, and that an unregistered person cannot issue one. In Samaan Bol, a shop with no GST settings makes bills without a GSTIN or tax lines. If you are unsure about your own case, ask your accountant.' },
  { q: 'What if a customer asks for a GST bill?', a: 'A customer who needs a tax invoice cannot get one from a shop that is not registered, because only registered persons issue them. You can give your ordinary bill as the record of the sale.' },
  { q: 'Do I need GST registration to use Samaan Bol?', a: 'No. A shop without GST registration can bill, track stock and record payments without the GST settings. Everyday billing and stock are in the Free plan.' },
  { q: 'Will Samaan Bol tell me when I have to register for GST?', a: 'No. The app does not decide whether your shop must register and does not watch your turnover against any limit. That is a question for you and your accountant or tax adviser, using the official rules.' },
];

export const metadata: Metadata = pageMetadata({ title: `${guide.title} — Samaan Bol`, description, path: guide.path, languages: guideLanguageAlternates(guide.path) });

export default function BillWithoutGstNumberGuide() {
  return (
    <GuideArticle
      guide={guide}
      description={description}
      faq={faq}
      faqHeading="Questions about bills without GST"
      lead="A shop that is not registered for GST can still give every customer a proper bill. It is an ordinary bill: your shop’s name, the items, the quantities, the prices and the total, with no GSTIN and no tax lines. What it cannot be is a tax invoice. This guide shows what goes on that bill, how to make one in Samaan Bol, where billing without GST settings is free, and where to read the official rules. It explains how the app works. It is not tax or legal advice."
    >
      <section className="subscription-section">
        <h2>The short answer</h2>
        <p>The Central Board of Indirect Taxes and Customs (CBIC) answers this in its published GST FAQs. Only registered persons issue tax invoices. An unregistered person may sell on an ordinary commercial invoice and cannot issue a tax invoice. <a href={sectoralFaqs} rel="noopener">Read the answer in CBIC’s Sectoral FAQs</a>, in the section on invoices.</p>
        <p>In practice, the bill from an unregistered shop is a plain record of the sale. It names the shop, lists what was sold and states the total. It carries no GSTIN, and it is not headed as a tax invoice.</p>
      </section>
      <section className="subscription-section">
        <h2>What goes on the bill</h2>
        <div className="guide-table"><table><caption>An ordinary bill and a GST bill in Samaan Bol</caption><thead><tr><th scope="col">On the bill</th><th scope="col">Shop without a GST number</th><th scope="col">GST-registered shop</th></tr></thead><tbody>
          <tr><th scope="row">Shop name</th><td>Yes</td><td>Yes</td></tr>
          <tr><th scope="row">Bill number and date</th><td>Yes</td><td>Yes</td></tr>
          <tr><th scope="row">Items, quantity, rate and amount</th><td>Yes</td><td>Yes</td></tr>
          <tr><th scope="row">Discount and total</th><td>Yes</td><td>Yes</td></tr>
          <tr><th scope="row">Balance due on udhaar</th><td>Yes, with Premium</td><td>Yes, with Premium</td></tr>
          <tr><th scope="row">GSTIN</th><td>No</td><td>From your GST settings</td></tr>
          <tr><th scope="row">Tax shown on each line</th><td>No</td><td>From each product’s tax profile, on supported GST bills</td></tr>
        </tbody></table></div>
        <p>The price you save for a product is the price the customer pays. With no GST settings, nothing is added to it and nothing is split out of it.</p>
      </section>
      <section className="subscription-section">
        <h2>Make the bill in Samaan Bol</h2>
        <ol className="step-list">
          <li><strong>Create your shop and leave the GST settings alone.</strong> A shop without GST registration can bill, track stock and record payments without them.</li>
          <li><strong>Save your products with their selling prices.</strong> Enter the name, the price and the unit. Add the stock you have today.</li>
          <li><strong>Add the items to a bill.</strong> Search by name or scan the barcode in the Free plan. Speaking the bill is a Premium feature and needs internet.</li>
          <li><strong>Check each line.</strong> Product, quantity, unit and price.</li>
          <li><strong>Choose cash, UPI or udhaar.</strong> For UPI, confirm yourself that the money arrived. Udhaar is a Premium feature.</li>
          <li><strong>Complete the sale and share the bill.</strong> Send it on WhatsApp as a message, an image or a PDF. Stock goes down with the sale.</li>
        </ol>
        <p><Link href="/guides/how-to-make-a-bill-on-your-phone">See the full walk-through of making a bill on your phone</Link>.</p>
      </section>
      <section className="subscription-section">
        <h2>Who decides whether you must register</h2>
        <p>Not the app, and not this guide. Whether a shop must register depends on the GST law: its turnover, what it sells and how it sells. The limits and conditions change from time to time, so no figure is printed here.</p>
        <p><strong>Read the official source.</strong> CBIC publishes the <a href={registrationFaqs} rel="noopener">FAQs and user manuals on GST registration</a>. They cover who applies and how the application works.</p>
        <p><strong>Ask a person who knows your shop.</strong> An accountant or tax adviser can look at your sales and tell you where you stand. Samaan Bol’s records of bills and purchases give them something to work from.</p>
      </section>
      <section className="subscription-section">
        <h2>If you register later</h2>
        <p>Open the GST settings for your shop and enter the registration details exactly as they appear on your certificate. Then give each product its tax details. From there, supported bills carry your GSTIN and the tax. GST-enabled billing is part of the Free plan. <Link href="/guides/gst-billing-for-small-shops">See what to set up before your first GST bill</Link>.</p>
        <p>Samaan Bol does not file returns and makes no blanket claim of GST compliance. <Link href="/billing-app-for">See how billing fits each shop type</Link>, or <Link href="/voice-billing">how a bill is made by voice</Link>.</p>
      </section>
    </GuideArticle>
  );
}
