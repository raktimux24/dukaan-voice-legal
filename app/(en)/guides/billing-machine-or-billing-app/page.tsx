import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '../../../components/GuideArticle';
import { guideFor, guideLanguageAlternates } from '../../../content/guides';
import { pageMetadata } from '../../../seo';

const guide = guideFor('/guides/billing-machine-or-billing-app');
const description = 'A plain comparison of a hardware billing machine and a billing app on your phone: printed slips, stock, udhaar, cost and internet, and when each one fits.';
const faq = [
  { q: 'Do I need a billing machine to make bills in a small shop?', a: 'Not to make a bill. A billing app on your phone totals the bill and sends it on WhatsApp. A machine earns its place when every customer must leave with a printed slip in hand.' },
  { q: 'Which costs less, a billing machine or a billing app?', a: 'A machine is paid for once, and then needs paper rolls and the occasional repair. Machine prices vary by model, so none are quoted here. Samaan Bol is free to download, and everyday billing and stock are free. Premium costs ₹499 a month or ₹3,999 a year per shop.' },
  { q: 'Can a billing app print a bill?', a: 'In Samaan Bol, the browser version prints a bill or saves it as a PDF through your computer’s print window. The phone app shares the bill as a WhatsApp message, an image or a PDF. The app does not come with a printer.' },
  { q: 'Does a billing app work without internet?', a: 'Partly. In Samaan Bol, voice billing and new udhaar sales need internet. If the connection drops, the phone app can keep billing from the shop details it has saved and send the completed sales later. A billing machine needs no internet at all.' },
  { q: 'Can I use both a machine and an app?', a: 'You can, but every sale then has to be entered twice, once in each. Most shops stop doing that within weeks, and the app’s stock goes wrong. It is better to pick one as the place where every sale is recorded.' },
];

export const metadata: Metadata = pageMetadata({ title: `${guide.title} — Samaan Bol`, description, path: guide.path, languages: guideLanguageAlternates(guide.path) });

export default function BillingMachineOrAppGuide() {
  return (
    <GuideArticle
      guide={guide}
      description={description}
      faq={faq}
      faqHeading="Questions about machines and apps"
      lead="Buy a billing machine if every customer must walk away with a printed slip and you sell a short, fixed list of items. Use a billing app on your phone if you want the bill, the stock and customer dues kept in one place and your customers are happy with a bill on WhatsApp. This guide compares the two plainly, including where the machine is the better tool. The app in the comparison is Samaan Bol, where everyday billing and stock are free, and voice billing is a Premium feature with a trial that needs internet."
    >
      <section className="subscription-section">
        <h2>What each one is</h2>
        <p><strong>A billing machine</strong> is a separate device for the counter. It usually has a keypad, a small display and a built-in printer that prints the bill on a paper roll. You save your items in it, each under a code or a key, and press them to make a bill.</p>
        <p><strong>A billing app</strong> runs on the phone you already own. You save your products in it, add them to a bill by speaking, searching or scanning, and send the bill to the customer’s phone. The same shop can open in a browser on a laptop.</p>
        <p>Machines differ a great deal from one model to the next. Treat the machine column below as what is typical, and check the specification of any model before you buy.</p>
      </section>
      <section className="subscription-section">
        <h2>Side by side</h2>
        <div className="guide-table"><table><caption>A hardware billing machine and a phone billing app compared</caption><thead><tr><th scope="col">Question</th><th scope="col">Billing machine</th><th scope="col">Billing app on a phone</th></tr></thead><tbody>
          <tr><th scope="row">What do I buy?</th><td>A separate device, paid for once.</td><td>Nothing new. The app runs on your phone.</td></tr>
          <tr><th scope="row">What does the customer get?</th><td>A printed slip, at once.</td><td>The bill on WhatsApp as a message, an image or a PDF. Printing is from the browser version, through your computer’s printer.</td></tr>
          <tr><th scope="row">How do I enter items?</th><td>Item codes or keys on a keypad.</td><td>Speak them, search by name, or scan the barcode with the phone’s camera.</td></tr>
          <tr><th scope="row">Where is my product list?</th><td>Inside the machine. How many items it holds and how you load them depend on the model.</td><td>In your shop account. You can import it from Excel or CSV, and it is the same list on the phone and in the browser.</td></tr>
          <tr><th scope="row">Does it track stock?</th><td>Depends on the model. Simple machines only make bills.</td><td>Yes. Stock goes down with each completed sale.</td></tr>
          <tr><th scope="row">Does it track udhaar?</th><td>Depends on the model. Check before buying.</td><td>Yes, on the bill and against the customer’s name. Udhaar is a Premium feature.</td></tr>
          <tr><th scope="row">Does it need internet?</th><td>No.</td><td>For voice billing and udhaar, yes.</td></tr>
          <tr><th scope="row">What does it cost to run?</th><td>Paper rolls, and repairs when they come.</td><td>Everyday billing and stock are free. Premium is ₹499 a month or ₹3,999 a year per shop.</td></tr>
          <tr><th scope="row">What if it breaks?</th><td>Billing stops until it is repaired or replaced.</td><td>Sign in on another phone or in a browser. The shop is the same.</td></tr>
        </tbody></table></div>
      </section>
      <section className="subscription-section">
        <h2>Choose a billing machine if</h2>
        <ul className="guide-points">
          <li>Your customers expect a paper slip with every purchase, and a WhatsApp bill will not do.</li>
          <li>You sell a short list of items at fixed prices and the list rarely changes.</li>
          <li>The internet at your shop is unreliable through the day.</li>
          <li>The person at the counter is quicker on a keypad than on a touch screen.</li>
          <li>You only want bills and a day’s total, and you keep stock and udhaar some other way.</li>
        </ul>
      </section>
      <section className="subscription-section">
        <h2>Choose a billing app if</h2>
        <ul className="guide-points">
          <li>You want stock to go down by itself when a sale is made.</li>
          <li>You sell on udhaar and want each amount kept against a name.</li>
          <li>Your product list is long, changes often, or includes loose goods sold by weight or length.</li>
          <li>You want to see today’s sales from home, or bill from a laptop as well as the phone.</li>
          <li>You would rather say the items than type codes. <Link href="/voice-billing">See how voice billing works</Link>.</li>
        </ul>
      </section>
      <section className="subscription-section">
        <h2>What the app will not do</h2>
        <p>Samaan Bol does not come with a printer, and this guide makes no claim about which receipt printers work with it. If a paper slip for every sale is essential, try printing from the browser with your own printer before you rely on it, or keep the machine.</p>
        <p>Voice billing works in the phone app, with Premium access and an internet connection. It can mishear in a noisy shop, so the bill must be read before it is completed. Restaurants and eateries can bill at the counter. Table orders and kitchen tickets are not supported.</p>
      </section>
      <section className="subscription-section">
        <h2>Try the app before you buy anything</h2>
        <ol className="step-list">
          <li><strong>Download the app and create your shop.</strong> It is free, and no card is needed.</li>
          <li><strong>Save your twenty best-selling products.</strong> Name, price, unit and today’s stock.</li>
          <li><strong>Bill one full day on the phone.</strong> Keep your present method running beside it.</li>
          <li><strong>Compare at closing time.</strong> Check the day’s total, the stock of five items and how long a bill took. Then decide.</li>
        </ol>
        <p>Next: <Link href="/guides/how-to-make-a-bill-on-your-phone">how to make a bill on your phone</Link>, <Link href="/guides/how-to-choose-a-billing-app-for-your-shop">how to choose a billing app</Link>, and <Link href="/billing-app-for">how billing fits your kind of shop</Link>.</p>
      </section>
    </GuideArticle>
  );
}
