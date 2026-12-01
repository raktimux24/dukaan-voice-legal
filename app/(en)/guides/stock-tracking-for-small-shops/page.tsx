import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '../../../components/GuideArticle';
import { guideFor } from '../../../content/guides';
import { pathLanguageAlternates } from '../../../i18n';
import { pageMetadata } from '../../../seo';

const guide = guideFor('/guides/stock-tracking-for-small-shops');
const description = 'How a kirana, general store or other small shop keeps stock accurate: opening stock, sales, deliveries, adjustments and counts, using Samaan Bol as the example.';
const faq = [
  { q: 'Do I have to update stock after every sale?', a: 'No. In Samaan Bol, tracked stock updates when a sale is completed. You do not record the same sale again as a separate stock removal.' },
  { q: 'Why does the app’s stock not match my shelf?', a: 'The usual causes are sales that were not billed, deliveries that were not recorded, and damage or expiry that was never written down. Count the item, correct the quantity, and record the reason so you can see the pattern later.' },
  { q: 'Can the app tell me what to reorder?', a: 'You can set reorder levels and review low-stock or near-expiry items, then use the available suggestions to prepare a buy list. Suggestions depend on the records available. They are not guaranteed forecasts and nothing is ordered automatically.' },
  { q: 'Can I import my existing product list?', a: 'Yes. You can import products from Excel or CSV, review the mapped rows, and prepare starting stock for the owner to confirm.' },
  { q: 'Is stock tracking free?', a: 'Yes. Products and stock are part of the Free plan, along with manual and barcode billing.' },
];

export const metadata: Metadata = pageMetadata({ title: `${guide.title} — Samaan Bol`, description, path: guide.path, languages: pathLanguageAlternates(guide.path) });

export default function StockTrackingGuide() {
  return (
    <GuideArticle
      guide={guide}
      description={description}
      faq={faq}
      faqHeading="Questions about stock"
      lead="Stock goes wrong in a small shop for one reason: something changed on the shelf and nobody wrote it down. Only five things change stock. If each one is recorded where it happens, the number in the app stays close to the number on the shelf. This guide covers all five for a kirana, general store or any other small shop that keeps stock."
    >
      <section className="subscription-section">
        <h2>The five things that change stock</h2>
        <div className="guide-table"><table><caption>Each stock change and where to record it in Samaan Bol</caption><thead><tr><th scope="col">What happened</th><th scope="col">Stock goes</th><th scope="col">How it is recorded</th></tr></thead><tbody>
          <tr><th scope="row">A sale</th><td>Down</td><td>Automatically, when the bill is completed.</td></tr>
          <tr><th scope="row">A customer return</th><td>Up</td><td>From the original bill.</td></tr>
          <tr><th scope="row">A delivery from a supplier</th><td>Up</td><td>Recorded when the goods arrive.</td></tr>
          <tr><th scope="row">Damage, expiry or own use</th><td>Down</td><td>As a stock adjustment with a reason, not as a sale.</td></tr>
          <tr><th scope="row">A count that differs</th><td>Either way</td><td>By correcting the quantity to what you counted.</td></tr>
        </tbody></table></div>
      </section>
      <section className="subscription-section">
        <h2>Set it up once</h2>
        <ol className="step-list">
          <li><strong>Add your products with the right unit.</strong> Rice sold loose by the kilogram is a different product from a one-kilogram packet. Get the unit right and the stock arithmetic follows.</li>
          <li><strong>Enter opening stock.</strong> Count what is on the shelf today and enter it. Later changes mean nothing without a starting number. If you already keep a list, import it from Excel or CSV and review the rows before confirming.</li>
          <li><strong>Set reorder levels on the items that matter.</strong> Pick the level at which you would want to know, for the twenty or thirty products you cannot afford to run out of.</li>
        </ol>
      </section>
      <section className="subscription-section">
        <h2>Keep it right every day</h2>
        <p><strong>Bill every sale.</strong> Stock falls only when a sale is completed in the app. A sale written on paper leaves the app showing more stock than the shelf holds. Speak the sale, search for the item or scan its barcode, whichever is quickest. <Link href="/guides/voice-billing-for-kirana">See how a sale is made by voice</Link>.</p>
        <p><strong>Record deliveries when they arrive.</strong> Build a buy list, prepare a purchase order if you use one, and record what was actually received. Recording the delivery on the day keeps tomorrow’s stock honest. Purchasing tools need the appropriate role and a connection.</p>
        <p><strong>Write down losses as losses.</strong> A torn packet or an expired item is not a sale. Record it as a stock adjustment and give the reason. Your sales figures stay true and you can see how much you lose.</p>
      </section>
      <section className="subscription-section">
        <h2>Count a little, often</h2>
        <p>A full stock count is a day’s work that most shops put off. Count ten products a day instead, starting with the fast sellers and anything expensive. Where the count differs from the app, correct the quantity. Over a month you will have checked the whole shop. Moving over from a paper register? <Link href="/guides/how-to-keep-a-stock-register-on-your-phone">See how to keep a stock register on your phone</Link>.</p>
        <p>Review low-stock and near-expiry items when you plan a purchase. The suggestions are a starting list for your own judgement. They depend on the records you have kept and they do not place orders.</p>
      </section>
      <section className="subscription-section">
        <h2>Who can change stock</h2>
        <p>Samaan Bol has owner, manager and helper roles. Everyone can sell and record a stock adjustment with a reason. Creating and editing products, adding stock and setting an exact count are for owners and managers. Recorded shop activity shows who did what. <Link href="/guides/how-to-choose-a-billing-app-for-your-shop">See what else to check when choosing a billing app</Link>.</p>
      </section>
    </GuideArticle>
  );
}
