import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '../../../components/GuideArticle';
import { guideFor, guideLanguageAlternates } from '../../../content/guides';
import { pageMetadata } from '../../../seo';

const guide = guideFor('/guides/how-to-keep-a-stock-register-on-your-phone');
const description = 'Keep your shop’s stock register on your phone: enter opening stock once, record deliveries, let each bill take out what sold, and read the balance any time.';
const faq = [
  { q: 'How do I maintain stock on my mobile?', a: 'Save each product with its unit and the stock you have today. Record every delivery when it arrives and make a bill for every sale. The app then works out the balance for each product, and you correct it whenever a count differs.' },
  { q: 'Is there a free app to keep a stock register?', a: 'In Samaan Bol, products and stock are part of the Free plan, together with typing, search and barcode billing. Voice billing, udhaar and full sales reports are Premium.' },
  { q: 'Do I have to write sales into the stock register separately?', a: 'No. When a bill is completed, the stock of each item on it goes down. Entering the sale again as a stock removal would count it twice.' },
  { q: 'Can I bring my existing stock list in from Excel?', a: 'Yes. You can import products from Excel or CSV, review the rows, and prepare the starting stock for the owner to confirm.' },
  { q: 'Can my helper update the stock register?', a: 'A helper can sell and can record a stock adjustment with a reason. Creating and editing products, adding stock and setting an exact count are for owners and managers.' },
];

export const metadata: Metadata = pageMetadata({ title: `${guide.title} — Samaan Bol`, description, path: guide.path, languages: guideLanguageAlternates(guide.path) });

export default function StockRegisterGuide() {
  return (
    <GuideArticle
      guide={guide}
      description={description}
      faq={faq}
      faqHeading="Questions about a stock register on a phone"
      lead="A stock register has four columns for every item: what you started with, what came in, what went out and what is left. On your phone you enter the opening stock once, record deliveries when they arrive, and let each bill take out what was sold. The balance is then worked out for you. In Samaan Bol, products and stock are part of the Free plan. Voice billing is a Premium feature with a trial and needs internet. This guide moves a paper register onto your phone, column by column."
    >
      <section className="subscription-section">
        <h2>The register’s columns, on paper and on a phone</h2>
        <div className="guide-table"><table><caption>Where each column of a stock register lives in Samaan Bol</caption><thead><tr><th scope="col">Column</th><th scope="col">In a paper register</th><th scope="col">On your phone</th></tr></thead><tbody>
          <tr><th scope="row">Opening stock</th><td>Counted and written at the top of the page.</td><td>Entered with the product, or imported from Excel or CSV.</td></tr>
          <tr><th scope="row">Inward: goods received</th><td>Copied from the supplier’s bill.</td><td>Added to the product when the goods arrive, with the quantity and, if you want, the purchase price, lot number and expiry date.</td></tr>
          <tr><th scope="row">Outward: sales</th><td>Copied from the bill book, often late.</td><td>Taken out by itself when a bill is completed.</td></tr>
          <tr><th scope="row">Outward: everything else</th><td>Often not written at all.</td><td>A stock adjustment with a reason.</td></tr>
          <tr><th scope="row">Balance</th><td>Worked out by hand.</td><td>Shown against the product and updated after every entry.</td></tr>
        </tbody></table></div>
        <p>The paper register fails at the two “outward” rows. Sales are copied late and losses are not copied at all. On the phone the sale row fills itself, which leaves you one habit to keep: record what arrives and what is lost.</p>
      </section>
      <section className="subscription-section">
        <h2>Move your register onto your phone</h2>
        <ol className="step-list">
          <li><strong>List your products with the right unit.</strong> Decide for each item whether you count it in pieces, kilograms, litres, metres or packs. The register is only as good as its units.</li>
          <li><strong>Count and enter the opening stock.</strong> Use today’s shelf count, not last month’s page. If your list is already in Excel, import it and review the rows before confirming.</li>
          <li><strong>Set a low-stock level on the items that matter.</strong> Choose the quantity at which you want to be told. Start with the items you cannot afford to run out of.</li>
          <li><strong>Bill every sale from the next morning.</strong> Speak, search or scan the items. Each completed bill is an entry in the outward column. <Link href="/guides/how-to-make-a-bill-on-your-phone">See how to make a bill on your phone</Link>.</li>
          <li><strong>Record each delivery on the day it arrives.</strong> Add the quantity to the product. Put in the expiry date for goods that have one.</li>
          <li><strong>Write off losses with a reason.</strong> The reasons in the app are damaged, expired, theft or lost, count correction, returned to supplier, personal use and other.</li>
        </ol>
      </section>
      <section className="subscription-section">
        <h2>Read the register during the day</h2>
        <p><strong>The balance.</strong> Open a product to see how much is in stock now. This is the last column of your old register, already totalled.</p>
        <p><strong>What is running low.</strong> The Low Stock view lists the products that have reached the level you set. Use it to write the next order.</p>
        <p><strong>What is close to expiry.</strong> The Near Expiry view lists stock with an expiry date coming up. A medical or food shop should look at it every week.</p>
        <p><strong>Who changed what.</strong> Recorded shop activity shows who sold, who added stock and who adjusted it. The Free plan shows the last seven days. Full history is in Premium.</p>
      </section>
      <section className="subscription-section">
        <h2>Keep the paper register for one more week</h2>
        <p>Do not throw the register away on the first day. Run both for a week. Each evening, pick five products and compare the paper balance, the phone balance and the shelf. Where they differ, find out why before you correct anything. The usual causes are a sale that was not billed and a delivery that was not recorded.</p>
        <p>After a week of matching numbers, stop writing the paper register and count ten products a day against the phone instead. <Link href="/guides/stock-tracking-for-small-shops">See the full guide to keeping stock right</Link>.</p>
      </section>
      <section className="subscription-section">
        <h2>Who can write in the register</h2>
        <p>Samaan Bol has owner, manager and helper roles. Everyone can sell and record a stock adjustment with a reason. Adding stock, creating and editing products and setting an exact count are for owners and managers.</p>
        <p>Stock records need a connection to stay in step across phones and the browser. The steps are the same for every kind of shop. <Link href="/billing-app-for">See how billing and stock fit your kind of shop</Link>, or <Link href="/voice-billing">how a sale is made by voice</Link>.</p>
      </section>
    </GuideArticle>
  );
}
