import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '../../../components/GuideArticle';
import { guideFor } from '../../../content/guides';
import { pathLanguageAlternates } from '../../../i18n';
import { pageMetadata } from '../../../seo';

const guide = guideFor('/guides/how-to-choose-a-billing-app-for-your-shop');
const description = 'Compare voice, typing, barcode and paper billing for a kirana, general store or other small shop, then check eight things before choosing a billing app.';
const faq = [
  { q: 'What is the fastest way to make a bill in a small shop?', a: 'It depends on what you sell. Barcode scanning is fastest for packaged goods that already carry a barcode, such as a phone charger or a packet of biscuits. Speaking is fastest for loose items sold by weight, length or count, such as rice, cloth by the metre or screws, because nothing needs to be scanned or typed. Most shops use both, with search as the fallback.' },
  { q: 'Can a billing app replace my paper khata?', a: 'It can replace the parts that are records: bills, customer dues, stock and the day’s cash. It does this only if every sale goes through it. A shop that bills some sales on the app and some on paper ends up with two incomplete records.' },
  { q: 'Do I need a laptop or a printer to use a billing app?', a: 'No. Samaan Bol works on a phone, and a bill can be shared on WhatsApp instead of printed. The same shop also opens in a browser, where you can search or scan products, complete a sale and print a receipt.' },
  { q: 'Which kinds of shop is Samaan Bol for?', a: 'Eight kinds of shop: general, food, fashion, electronics, stationery, medical, hardware and services (repair and service shops). It was built first for the kirana counter. Restaurants and eateries can bill at the counter. Table orders and kitchen tickets are not supported.' },
  { q: 'How much does Samaan Bol cost?', a: 'The app is free to download and the Free plan includes manual and barcode billing, products and stock, cash and UPI QR bills and GST-enabled billing. Premium adds voice billing on the phone, udhaar and customer balances, and full sales reports. Premium costs ₹499 a month or ₹3,999 a year per shop.' },
];

export const metadata: Metadata = pageMetadata({ title: `${guide.title} — Samaan Bol`, description, path: guide.path, languages: pathLanguageAlternates(guide.path) });

export default function ChooseBillingAppGuide() {
  return (
    <GuideArticle
      guide={guide}
      description={description}
      faq={faq}
      faqHeading="Questions shop owners ask"
      lead="A billing app is worth using only if it is quicker than your notebook at the counter and more reliable at the end of the day. This guide compares the four ways a small shop can make a bill, then lists eight things to check before you choose an app. It uses Samaan Bol as the worked example and says plainly where it does not fit."
    >
      <section className="subscription-section">
        <h2>Four ways to make a bill</h2>
        <p>Every billing method is a trade between speed at the counter and the record you are left with. Most shops end up using two or three of them together.</p>
        <div className="guide-table"><table><caption>Speaking, typing, scanning and paper compared</caption><thead><tr><th scope="col">Method</th><th scope="col">Works best for</th><th scope="col">What it needs</th><th scope="col">Watch out for</th></tr></thead><tbody>
          <tr><th scope="row">Speaking the items</th><td>Loose goods sold by weight or count, and several items said in one breath.</td><td>A phone, an internet connection and products already saved in the app.</td><td>Noise and similar-sounding names. Always read the bill back before completing it.</td></tr>
          <tr><th scope="row">Typing or searching</th><td>Any saved product, on a phone or a laptop.</td><td>Product names you can find quickly.</td><td>Slow when a customer buys many items.</td></tr>
          <tr><th scope="row">Barcode scanning</th><td>Packaged goods with a printed barcode.</td><td>The barcode saved against the product once.</td><td>Loose items have no barcode, so you still need another method.</td></tr>
          <tr><th scope="row">Paper bill book</th><td>A shop with few sales and no stock to track.</td><td>Nothing.</td><td>No totals, no stock, no list of who owes you. Everything is added up by hand later.</td></tr>
        </tbody></table></div>
        <p>In Samaan Bol you can speak a sale in the phone app, or search and scan in the phone app or the browser. Voice billing needs Premium access and an internet connection. Shops that sell mostly packaged or labelled goods, such as fashion, electronics and medical shops, will mostly scan or search. Voice suits loose and counted goods. <Link href="/guides/voice-billing-for-kirana">See how a spoken sale works step by step</Link>.</p>
      </section>
      <section className="subscription-section">
        <h2>Paper khata or billing app</h2>
        <div className="guide-table"><table><caption>What each one gives you at the end of the day</caption><thead><tr><th scope="col">Question</th><th scope="col">Paper khata</th><th scope="col">Billing app</th></tr></thead><tbody>
          <tr><th scope="row">How much did I sell today?</th><td>Add up the pages.</td><td>Today’s cash and UPI totals are already added.</td></tr>
          <tr><th scope="row">Who owes me money?</th><td>Search the khata, customer by customer.</td><td>One outstanding list, with each credit sale attached to a name.</td></tr>
          <tr><th scope="row">What is running low?</th><td>Look at the shelf.</td><td>Stock falls with each completed sale, so low items can be listed.</td></tr>
          <tr><th scope="row">Can the customer get a copy?</th><td>Tear out a slip.</td><td>Share the bill on WhatsApp or print it.</td></tr>
          <tr><th scope="row">What does it cost me?</th><td>The price of a notebook.</td><td>A phone you already own. Some features are paid.</td></tr>
        </tbody></table></div>
        <p>The app’s numbers are only as good as what is recorded. If a sale is not billed, it is missing from the totals and the stock, exactly as it would be in a notebook. Weighing up a counter machine instead? <Link href="/guides/billing-machine-or-billing-app">See billing machine or billing app</Link>.</p>
      </section>
      <section className="subscription-section">
        <h2>Eight things to check before you choose</h2>
        <ol className="step-list">
          <li><strong>How will you enter most sales?</strong> Count how many of your items are loose and how many carry a barcode. Pick an app that is fast for the larger group.</li>
          <li><strong>Does it speak your language?</strong> Samaan Bol takes spoken sales in Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati, Malayalam and English, including Hindi mixed with English.</li>
          <li><strong>Does stock follow the bill?</strong> Stock should fall when a sale is completed, without a second entry.</li>
          <li><strong>How does it handle credit?</strong> If you sell on udhaar, the amount owed should stay attached to the customer and the bill. <Link href="/udhaar">Read how udhaar works in Samaan Bol</Link>.</li>
          <li><strong>What happens with UPI?</strong> Showing a QR for the bill amount is useful. No app at the counter can promise the money arrived, so you still confirm each payment yourself.</li>
          <li><strong>Do you need GST bills?</strong> If your shop is registered, check that the app supports your registration and product tax details. <Link href="/guides/gst-billing-for-small-shops">See what to set up for GST billing</Link>.</li>
          <li><strong>Who else will use it?</strong> A helper should be able to sell without being able to change prices or see the shop’s plan. Samaan Bol has owner, manager and helper roles.</li>
          <li><strong>What is free and what is paid?</strong> Read the plan before you move your records in. <Link href="/pricing">Samaan Bol’s Free and Premium plans are listed here</Link>.</li>
        </ol>
      </section>
      <section className="subscription-section">
        <h2>Where Samaan Bol fits, and where it does not</h2>
        <p>Samaan Bol fits a small shop that wants the bill, the stock and customer dues in one place. It has eight shop types: general, food, fashion, electronics, stationery, medical, hardware and services (repair and service shops). It runs on iPhone and Android, and the same shop opens in a browser on a laptop.</p>
        <p>It is the wrong choice in three cases. Voice billing will not work without an internet connection. It does not file GST returns; its exports are records for you or your accountant to review. Restaurants and eateries can bill at the counter. Table orders and kitchen tickets are not supported.</p>
      </section>
    </GuideArticle>
  );
}
