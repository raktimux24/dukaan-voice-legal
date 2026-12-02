import type { Locale } from '../i18n';
import { metaDescription as clip } from './localeSeo';
import { getLocalizedHtml } from './localized';
import { getSubscriptionStrings } from './subscriptionStrings';
import { getPricingMetadataCopy } from './pricingPage';

/**
 * Legal pages open with a greeting ("Welcome to …"). When that is all that fits, describe the page
 * with the sentence after it instead, provided that one fits whole.
 */
function legalDescription(paragraph: string) {
  const first = clip(paragraph);
  if ([...first].length >= 80) return first;
  const next = clip(paragraph.slice(paragraph.indexOf(first) + first.length));
  return /[।.!?|]$/.test(next) && next.length > first.length ? next : first;
}

/** Legal pages are described by hand: what the page covers, in under 160 characters. */
const writtenDescriptions: Partial<Record<Locale, Partial<Record<'privacy' | 'terms', string>>>> = {
  hi: {
    privacy: 'Samaan Bol कौन-सी जानकारी लेता है, उसका इस्तेमाल कैसे होता है, किसके साथ साझा होती है और खाता कैसे हटाएँ, यह गोपनीयता नीति बताती है।',
    terms: 'Samaan Bol इस्तेमाल करने की शर्तें: खाता, आवाज़ से इनपुट, भूमिकाएँ, स्वीकार्य उपयोग, भुगतान और आपका डेटा।',
  },
  bn: {
    privacy: 'Samaan Bol কোন তথ্য নেয়, কীভাবে ব্যবহার করে, কার সঙ্গে ভাগ করে এবং অ্যাকাউন্ট কীভাবে মুছবেন, এই গোপনীয়তা নীতিতে তা বলা আছে।',
    terms: 'Samaan Bol ব্যবহারের শর্ত: অ্যাকাউন্ট, ভয়েস ইনপুট, ভূমিকা, গ্রহণযোগ্য ব্যবহার, পেমেন্ট এবং আপনার তথ্য।',
  },
  ta: {
    privacy: 'Samaan Bol எந்தத் தகவலைச் சேகரிக்கிறது, எப்படிப் பயன்படுத்துகிறது, யாருடன் பகிர்கிறது, கணக்கை எப்படி நீக்குவது என்பதை இந்தக் கொள்கை விளக்குகிறது.',
    terms: 'Samaan Bol பயன்பாட்டு விதிமுறைகள்: கணக்கு, குரல் உள்ளீடு, பொறுப்புகள், ஏற்கத்தக்க பயன்பாடு, கட்டணம், உங்கள் தரவு.',
  },
  te: {
    privacy: 'Samaan Bol ఏ సమాచారం సేకరిస్తుంది, ఎలా వాడుతుంది, ఎవరితో పంచుకుంటుంది, ఖాతాను ఎలా తొలగించాలి అనేది ఈ గోప్యతా విధానం వివరిస్తుంది.',
    terms: 'Samaan Bol వాడకం నిబంధనలు: ఖాతా, వాయిస్ ఇన్‌పుట్, పాత్రలు, ఆమోదయోగ్య వినియోగం, చెల్లింపులు, మీ డేటా.',
  },
  mr: {
    privacy: 'Samaan Bol कोणती माहिती घेते, ती कशी वापरते, कोणाशी शेअर करते आणि खाते कसे हटवायचे, हे या गोपनीयता धोरणात सांगितले आहे.',
    terms: 'Samaan Bol वापरण्याच्या अटी: खाते, आवाजाने इनपुट, भूमिका, स्वीकारार्ह वापर, पेमेंट आणि तुमचा डेटा.',
  },
  kn: {
    privacy: 'Samaan Bol ಯಾವ ಮಾಹಿತಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ, ಹೇಗೆ ಬಳಸುತ್ತದೆ, ಯಾರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ, ಖಾತೆಯನ್ನು ಹೇಗೆ ಅಳಿಸುವುದು ಎಂಬುದನ್ನು ಈ ಗೌಪ್ಯತಾ ನೀತಿ ವಿವರಿಸುತ್ತದೆ.',
    terms: 'Samaan Bol ಬಳಕೆಯ ನಿಯಮಗಳು: ಖಾತೆ, ಧ್ವನಿ ಇನ್‌ಪುಟ್, ಪಾತ್ರಗಳು, ಸ್ವೀಕಾರಾರ್ಹ ಬಳಕೆ, ಪಾವತಿಗಳು ಮತ್ತು ನಿಮ್ಮ ಡೇಟಾ.',
  },
  gu: {
    privacy: 'Samaan Bol કઈ માહિતી લે છે, કેવી રીતે વાપરે છે, કોની સાથે શેર કરે છે અને ખાતું કેવી રીતે કાઢી નાખવું, તે આ ગોપનીયતા નીતિ સમજાવે છે.',
    terms: 'Samaan Bol વાપરવાની શરતો: ખાતું, વૉઇસ ઇનપુટ, ભૂમિકાઓ, સ્વીકાર્ય ઉપયોગ, ચુકવણી અને તમારો ડેટા.',
  },
  ml: {
    privacy: 'Samaan Bol എന്ത് വിവരങ്ങൾ ശേഖരിക്കുന്നു, അവ എങ്ങനെ ഉപയോഗിക്കുന്നു, ആരുമായി പങ്കിടുന്നു, നിങ്ങളുടെ അവകാശങ്ങൾ എന്തെല്ലാം എന്ന് ഈ സ്വകാര്യതാ നയം വിശദീകരിക്കുന്നു.',
    terms: 'Samaan Bol ഉപയോഗ നിബന്ധനകൾ: അക്കൗണ്ട്, വോയ്‌സ് ഇൻപുട്ട്, റോളുകൾ, അനുവദനീയമായ ഉപയോഗം, പേയ്‌മെന്റ്, നിങ്ങളുടെ ഡാറ്റ.',
  },
  pa: {
    privacy: 'Samaan Bol ਕਿਹੜੀ ਜਾਣਕਾਰੀ ਲੈਂਦਾ ਹੈ, ਕਿਵੇਂ ਵਰਤਦਾ ਹੈ, ਕਿਸ ਨਾਲ ਸਾਂਝੀ ਕਰਦਾ ਹੈ ਅਤੇ ਖਾਤਾ ਕਿਵੇਂ ਹਟਾਉਣਾ ਹੈ, ਇਹ ਪਰਦੇਦਾਰੀ ਨੀਤੀ ਦੱਸਦੀ ਹੈ।',
    terms: 'Samaan Bol ਵਰਤਣ ਦੀਆਂ ਸ਼ਰਤਾਂ: ਖਾਤਾ, ਆਵਾਜ਼ ਨਾਲ ਇਨਪੁਟ, ਭੂਮਿਕਾਵਾਂ, ਮੰਨਣਯੋਗ ਵਰਤੋਂ, ਭੁਗਤਾਨ ਅਤੇ ਤੁਹਾਡਾ ਡਾਟਾ।',
  },
  or: {
    privacy: 'Samaan Bol କେଉଁ ତଥ୍ୟ ନିଏ, କିପରି ବ୍ୟବହାର କରେ, କାହା ସହ ବାଣ୍ଟେ ଏବଂ ଆକାଉଣ୍ଟ କିପରି ହଟାଇବେ, ଏହି ଗୋପନୀୟତା ନୀତି ତାହା କହେ।',
    terms: 'Samaan Bol ବ୍ୟବହାରର ସର୍ତ୍ତ: ଆକାଉଣ୍ଟ, ଭଏସ୍ ଇନପୁଟ୍, ଭୂମିକା, ଗ୍ରହଣୀୟ ବ୍ୟବହାର, ପେମେଣ୍ଟ ଏବଂ ଆପଣଙ୍କ ତଥ୍ୟ।',
  },
};

export function localizedPageCopy(locale: Locale, page: 'pricing' | 'contact' | 'privacy' | 'terms') {
  if (page === 'pricing') {
    return getPricingMetadataCopy(locale);
  }

  if (page === 'contact') {
    const contact = getSubscriptionStrings(locale).contact;
    return {
      title: `${contact.heading} — Samaan Bol`,
      description: clip(contact.lead),
    };
  }

  const html = getLocalizedHtml(page, locale);
  const heading = html.match(/<h1>([^<]+)<\/h1>/)?.[1]?.trim();
  const paragraph = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)]
    .map((match) => match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
    .find((text) => text.length > 80);

  return {
    title: `${heading ?? (page === 'privacy' ? 'Privacy Policy' : 'Terms of Service')} — Samaan Bol`,
    description: writtenDescriptions[locale]?.[page] ?? legalDescription(paragraph ?? ''),
  };
}
