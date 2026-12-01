import { productAnswers } from './productAnswers';
import type { Locale } from '../i18n';

export type LocaleSeo = {
  title: string;
  description: string;
  featureList: string[];
};

const localeSeo: Partial<Record<Locale, LocaleSeo>> = {
  hi: {
    title: "समान बोल — दुकानों के लिए वॉइस बिलिंग | कैश, UPI, उधार",
    description: "ग्राहक अभी खड़ा है तब जो लिया वो बोलो। ऐप बिल पर डालता है। कैश, UPI QR, या उधार। स्टॉक दूसरी कॉपी नहीं। App Store और Google Play पर। नई दुकान को ऐप में 7 दिन वॉइस, कार्ड नहीं।",
    featureList: ["जो लिया वो बोलो", "कैश / UPI QR / उधार", "WhatsApp बिल", "आज का कैश और UPI टोटल", "बिल के साथ स्टॉक अपडेट", "नई दुकान को ऐप में 7 दिन वॉइस (कार्ड नहीं)"],
  },
  bn: {
    title: "সমান বোল — দোকানের ভয়েস বিলিং | ক্যাশ, UPI, উধার",
    description: "গ্রাহক এখনও দাঁড়িয়ে থাকতে যা নিয়েছেন বলুন। অ্যাপ বিলে তোলে। ক্যাশ, UPI QR, বা উধার। স্টক দ্বিতীয় খাতা নয়। App Store ও Google Play-এ। নতুন দোকানে অ্যাপে ৭ দিন ভয়েস, কার্ড লাগে না।",
    featureList: ["যা নিয়েছেন বলুন", "ক্যাশ / UPI QR / উধার", "WhatsApp বিল", "আজকের ক্যাশ ও UPI টোটাল", "বিলের সাথে স্টক আপডেট", "নতুন দোকানে অ্যাপে ৭ দিন ভয়েস (কার্ড লাগে না)"],
  },
  ta: {
    title: "சமான் போல் — கடைகளுக்கான வாய்ஸ் பில்லிங் | கேஷ், UPI, உதார்",
    description: "வாடிக்கையாளர் இன்னும் நிற்கும்போது எடுத்ததை சொல்லுங்கள். ஆப் பிலில் போடும். கேஷ், UPI QR, அல்லது உதார். ஸ்டாக் இரண்டாவது நோட்புக் அல்ல. App Store மற்றும் Google Play-ல். புதிய கடைக்கு ஆப்பில் 7 நாள் வாய்ஸ், கார்டு வேண்டாம்.",
    featureList: ["எடுத்ததை சொல்லுங்கள்", "கேஷ் / UPI QR / உதார்", "WhatsApp பில்", "இன்றைய கேஷ் மற்றும் UPI மொத்தம்", "பில்லுடன் ஸ்டாக் அப்டேட்", "புதிய கடைக்கு ஆப்பில் 7 நாள் வாய்ஸ் (கார்டு வேண்டாம்)"],
  },
  pa: {
    title: "ਸਮਾਨ ਬੋਲ — ਦੁਕਾਨਾਂ ਲਈ ਵੌਇਸ ਬਿਲਿੰਗ | ਕੈਸ਼, UPI, ਉਧਾਰ",
    description: "ਗਾਹਕ ਅਜੇ ਖੜ੍ਹਾ ਹੋਵੇ ਤਾਂ ਜੋ ਲਿਆ ਉਹ ਬੋਲੋ। ਐਪ ਬਿੱਲ ’ਤੇ ਪਾਉਂਦੀ ਹੈ। ਕੈਸ਼, UPI QR, ਜਾਂ ਉਧਾਰ। ਸਟਾਕ ਦੂਜੀ ਕਾਪੀ ਨਹੀਂ। App Store ਅਤੇ Google Play ’ਤੇ। ਨਵੀਂ ਦੁਕਾਨ ਨੂੰ ਐਪ ਵਿੱਚ 7 ਦਿਨ ਵੌਇਸ, ਕਾਰਡ ਨਹੀਂ।",
    featureList: ["ਜੋ ਲਿਆ ਉਹ ਬੋਲੋ", "ਕੈਸ਼ / UPI QR / ਉਧਾਰ", "WhatsApp ਬਿੱਲ", "ਅੱਜ ਦਾ ਕੈਸ਼ ਅਤੇ UPI ਟੋਟਲ", "ਬਿੱਲ ਨਾਲ ਸਟਾਕ ਅਪਡੇਟ", "ਨਵੀਂ ਦੁਕਾਨ ਨੂੰ ਐਪ ਵਿੱਚ 7 ਦਿਨ ਵੌਇਸ (ਕਾਰਡ ਨਹੀਂ)"],
  },
  te: {
    title: "సమాన్ బోల్ — షాపుల కోసం వాయిస్ బిల్లింగ్ | క్యాష్, UPI, ఉధార్",
    description: "కస్టమర్ ఇంకా ఉన్నప్పుడే తీసుకున్నది చెప్పండి. యాప్ బిల్ మీద పెడుతుంది. క్యాష్, UPI QR, లేదా ఉధార్. స్టాక్ రెండో నోట్‌బుక్ కాదు. App Store మరియు Google Play పై. కొత్త దుకాణాలకు యాప్‌లో 7 రోజులు వాయిస్, కార్డు లేదు.",
    featureList: ["తీసుకున్నది చెప్పండి", "క్యాష్ / UPI QR / ఉధార్", "WhatsApp బిల్", "నేటి క్యాష్ మరియు UPI టోటల్", "బిల్‌తో స్టాక్ అప్‌డేట్", "కొత్త దుకాణాలకు యాప్‌లో 7 రోజులు వాయిస్ (కార్డు లేదు)"],
  },
  mr: {
    title: "समान बोल — दुकानांसाठी व्हॉइस बिलिंग | कॅश, UPI, उधार",
    description: "ग्राहक अजून तिथे असताना जे घेतले ते सांगा. अॅप बिलवर टाकतो. कॅश, UPI QR, किंवा उधार. स्टॉक दुसरी नोटबुक नाही. App Store आणि Google Play वर. नवीन दुकानांना अॅपमध्ये 7 दिवस व्हॉइस, कार्ड नाही.",
    featureList: ["जे घेतले ते सांगा", "कॅश / UPI QR / उधार", "WhatsApp बिल", "आजचे कॅश आणि UPI टोटल", "बिलसोबत स्टॉक अपडेट", "नवीन दुकानांना अॅपमध्ये 7 दिवस व्हॉइस (कार्ड नाही)"],
  },
  kn: {
    title: "ಸಮಾನ್ ಬೋಲ್ — ಅಂಗಡಿಗಳಿಗೆ ವಾಯ್ಸ್ ಬಿಲ್ಲಿಂಗ್ | ಕ್ಯಾಶ್, UPI, ಉಧಾರ್",
    description: "ಗ್ರಾಹಕ ಇನ್ನೂ ನಿಂತಿರುವಾಗ ತೆಗೆದುಕೊಂಡದ್ದು ಹೇಳಿ. ಆ್ಯಪ್ ಬಿಲ್‌ಗೆ ಹಾಕುತ್ತದೆ. ಕ್ಯಾಶ್, UPI QR, ಅಥವಾ ಉಧಾರ್. ಸ್ಟಾಕ್ ಎರಡನೇ ನೋಟ್‌ಬುಕ್ ಅಲ್ಲ. App Store ಮತ್ತು Google Play ನಲ್ಲಿ. ಹೊಸ ಅಂಗಡಿಗೆ ಆ್ಯಪ್‌ನಲ್ಲಿ 7 ದಿನ ವಾಯ್ಸ್, ಕಾರ್ಡ್ ಬೇಡ.",
    featureList: ["ತೆಗೆದುಕೊಂಡದ್ದು ಹೇಳಿ", "ಕ್ಯಾಶ್ / UPI QR / ಉಧಾರ್", "WhatsApp ಬಿಲ್", "ಇಂದಿನ ಕ್ಯಾಶ್ ಮತ್ತು UPI ಟೋಟಲ್", "ಬಿಲ್ ಜೊತೆ ಸ್ಟಾಕ್ ಅಪ್‌ಡೇಟ್", "ಹೊಸ ಅಂಗಡಿಗೆ ಆ್ಯಪ್‌ನಲ್ಲಿ 7 ದಿನ ವಾಯ್ಸ್ (ಕಾರ್ಡ್ ಬೇಡ)"],
  },
  gu: {
    title: "સમાન બોલ — દુકાનો માટે વૉઇસ બિલિંગ | કેશ, UPI, ઉધાર",
    description: "ગ્રાહક હજુ ઊભો હોય ત્યારે જે લીધું તે બોલો. એપ બિલ પર મૂકે છે. કેશ, UPI QR, અથવા ઉધાર. સ્ટોક બીજી કોપી નથી. App Store અને Google Play પર. નવી દુકાનને એપમાં 7 દિવસ વૉઇસ, કાર્ડ નહીં.",
    featureList: ["જે લીધું તે બોલો", "કેશ / UPI QR / ઉધાર", "WhatsApp બિલ", "આજનું કેશ અને UPI ટોટલ", "બિલ સાથે સ્ટોક અપડેટ", "નવી દુકાનને એપમાં 7 દિવસ વૉઇસ (કાર્ડ નહીં)"],
  },
  ml: {
    title: "സമാൻ ബോൾ — കടകൾക്കുള്ള വോയ്‌സ് ബില്ലിങ് | ക്യാഷ്, UPI, ഉധാർ",
    description: "കസ്റ്റമർ ഇപ്പോഴും നിൽക്കുമ്പോൾ എടുത്തത് പറയൂ. ആപ്പ് ബില്ലിൽ ഇടും. ക്യാഷ്, UPI QR, അല്ലെങ്കിൽ ഉധാർ. സ്റ്റോക്ക് രണ്ടാമത്തെ നോട്ട്ബുക്ക് അല്ല. App Store-ലും Google Play-ലും. പുതിയ കടയ്ക്ക് ആപ്പിൽ 7 ദിവസം വോയ്‌സ്, കാർഡ് വേണ്ട.",
    featureList: ["എടുത്തത് പറയൂ", "ക്യാഷ് / UPI QR / ഉധാർ", "WhatsApp ബിൽ", "ഇന്നത്തെ ക്യാഷും UPI ടോട്ടലും", "ബില്ലിനൊപ്പം സ്റ്റോക്ക് അപ്‌ഡേറ്റ്", "പുതിയ കടയ്ക്ക് ആപ്പിൽ 7 ദിവസം വോയ്‌സ് (കാർഡ് വേണ്ട)"],
  },
  or: {
    title: "ସମାନ୍ ବୋଲ୍ — ଦୋକାନ ପାଇଁ ଭଏସ୍ ବିଲିଂ | କ୍ୟାଶ୍, UPI, ଉଧାର",
    description: "ଗ୍ରାହକ ଏବେ ବି ଠିଆ ଥିବାବେଳେ ଯାହା ନେଲେ ତାହା କୁହନ୍ତୁ। ଆପ୍ ବିଲ୍‌ରେ ପକାଏ। କ୍ୟାଶ୍, UPI QR, କିମ୍ବା ଉଧାର। ଷ୍ଟକ୍ ଦ୍ୱିତୀୟ ଖାତା ନୁହେଁ। App Store ଓ Google Playରେ। ନୂଆ ଦୋକାନକୁ ଆପ୍‌ରେ 7 ଦିନ ଭଏସ୍, କାର୍ଡ ନାହିଁ।",
    featureList: ["ଯାହା ନେଲେ ତାହା କୁହନ୍ତୁ", "କ୍ୟାଶ୍ / UPI QR / ଉଧାର", "WhatsApp ବିଲ୍", "ଆଜିର କ୍ୟାଶ୍ ଓ UPI ଟୋଟାଲ୍", "ବିଲ୍ ସାଙ୍ଗେ ଷ୍ଟକ୍ ଅପଡେଟ୍", "ନୂଆ ଦୋକାନକୁ ଆପ୍‌ରେ 7 ଦିନ ଭଏସ୍ (କାର୍ଡ ନାହିଁ)"],
  },
};

const browserFeature: Partial<Record<Locale, string>> = {
  hi: 'ब्राउज़र में वही दुकान: बिक्री, स्टॉक, बिल',
  bn: 'ব্রাউজারে একই দোকান: বিক্রি, স্টক, বিল',
  ta: 'உலாவியில் அதே கடை: விற்பனை, ஸ்டாக், பில்',
  pa: 'ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਉਹੀ ਦੁਕਾਨ: ਵਿਕਰੀ, ਸਟਾਕ, ਬਿੱਲ',
  te: 'బ్రౌజర్‌లో అదే దుకాణం: అమ్మకం, స్టాక్, బిల్లులు',
  mr: 'ब्राउझरमध्ये तीच दुकान: विक्री, स्टॉक, बिल',
  kn: 'ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಅದೇ ಅಂಗಡಿ: ಮಾರಾಟ, ಸ್ಟಾಕ್, ಬಿಲ್',
  gu: 'બ્રાઉઝરમાં એ જ દુકાન: વેચાણ, સ્ટોક, બિલ',
  ml: 'ബ്രൗസറിൽ അതേ കട: വിൽപ്പന, സ്റ്റോക്ക്, ബില്ലുകൾ',
  or: 'ବ୍ରାଉଜରରେ ସେହି ଦୋକାନ: ବିକ୍ରି, ଷ୍ଟକ୍, ବିଲ୍',
};

/**
 * Whole sentences only, so a search result never ends mid-thought. The limit counts characters
 * as a reader sees them (code points). A first sentence longer than the limit is cut at a word.
 */
export function metaDescription(text: string, limit = 160) {
  const clean = text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const size = (value: string) => [...value].length;
  if (size(clean) <= limit) return clean;
  let out = '';
  // A sentence ends at a full stop or danda (some Odia text types the danda as a bar) before a space.
  for (const match of clean.matchAll(/[।.!?|]+(?=\s|$)/g)) {
    const candidate = clean.slice(0, match.index + match[0].length);
    if (size(candidate) > limit) break;
    out = candidate;
  }
  if (out) return out;
  const cut = [...clean].slice(0, limit).join('');
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim();
}

export function getLocaleSeo(locale: Locale): (LocaleSeo & { websiteDescription: string; metaDescription: string }) | undefined {
  const seo = localeSeo[locale];
  if (!seo) return undefined;
  const description = productAnswers(locale)[0].a;
  const feature = browserFeature[locale];
  return {
    ...seo,
    description,
    featureList: [...seo.featureList.slice(0, -1), ...(feature ? [feature] : []), productAnswers(locale)[1].a, productAnswers(locale)[3].a, productAnswers(locale)[6].a],
    websiteDescription: description,
    metaDescription: metaDescription(description),
  };
}
