import type { HubCopy, ShopCommonCopy, ShopTypeCopy, VoiceCopy } from './types';
import type { ShopLocale, ShopSlug } from './slugs';
import enCommon from './en/common.json';
import enHub from './en/hub.json';
import enVoice from './en/voice.json';
import enKirana from './en/kirana-and-general-stores.json';
import enMedical from './en/medical-stores.json';
import enHardware from './en/hardware-shops.json';
import enClothing from './en/clothing-shops.json';
import enElectronics from './en/mobile-and-electronics-shops.json';
import enStationery from './en/stationery-and-book-shops.json';
import enFood from './en/bakeries-sweet-shops-and-eateries.json';
import enServices from './en/repair-and-service-shops.json';
import hiCommon from './hi/common.json';
import hiHub from './hi/hub.json';
import hiVoice from './hi/voice.json';
import hiKirana from './hi/kirana-and-general-stores.json';
import hiMedical from './hi/medical-stores.json';
import hiHardware from './hi/hardware-shops.json';
import hiClothing from './hi/clothing-shops.json';
import hiElectronics from './hi/mobile-and-electronics-shops.json';
import hiStationery from './hi/stationery-and-book-shops.json';
import hiFood from './hi/bakeries-sweet-shops-and-eateries.json';
import hiServices from './hi/repair-and-service-shops.json';
import bnCommon from './bn/common.json';
import bnHub from './bn/hub.json';
import bnVoice from './bn/voice.json';
import bnKirana from './bn/kirana-and-general-stores.json';
import bnMedical from './bn/medical-stores.json';
import bnHardware from './bn/hardware-shops.json';
import bnClothing from './bn/clothing-shops.json';
import bnElectronics from './bn/mobile-and-electronics-shops.json';
import bnStationery from './bn/stationery-and-book-shops.json';
import bnFood from './bn/bakeries-sweet-shops-and-eateries.json';
import bnServices from './bn/repair-and-service-shops.json';
import taCommon from './ta/common.json';
import taHub from './ta/hub.json';
import taVoice from './ta/voice.json';
import taKirana from './ta/kirana-and-general-stores.json';
import taMedical from './ta/medical-stores.json';
import taHardware from './ta/hardware-shops.json';
import taClothing from './ta/clothing-shops.json';
import taElectronics from './ta/mobile-and-electronics-shops.json';
import taStationery from './ta/stationery-and-book-shops.json';
import taFood from './ta/bakeries-sweet-shops-and-eateries.json';
import taServices from './ta/repair-and-service-shops.json';
import teCommon from './te/common.json';
import teHub from './te/hub.json';
import teVoice from './te/voice.json';
import teKirana from './te/kirana-and-general-stores.json';
import teMedical from './te/medical-stores.json';
import teHardware from './te/hardware-shops.json';
import teClothing from './te/clothing-shops.json';
import teElectronics from './te/mobile-and-electronics-shops.json';
import teStationery from './te/stationery-and-book-shops.json';
import teFood from './te/bakeries-sweet-shops-and-eateries.json';
import teServices from './te/repair-and-service-shops.json';
import mrCommon from './mr/common.json';
import mrHub from './mr/hub.json';
import mrVoice from './mr/voice.json';
import mrKirana from './mr/kirana-and-general-stores.json';
import mrMedical from './mr/medical-stores.json';
import mrHardware from './mr/hardware-shops.json';
import mrClothing from './mr/clothing-shops.json';
import mrElectronics from './mr/mobile-and-electronics-shops.json';
import mrStationery from './mr/stationery-and-book-shops.json';
import mrFood from './mr/bakeries-sweet-shops-and-eateries.json';
import mrServices from './mr/repair-and-service-shops.json';
import knCommon from './kn/common.json';
import knHub from './kn/hub.json';
import knVoice from './kn/voice.json';
import knKirana from './kn/kirana-and-general-stores.json';
import knMedical from './kn/medical-stores.json';
import knHardware from './kn/hardware-shops.json';
import knClothing from './kn/clothing-shops.json';
import knElectronics from './kn/mobile-and-electronics-shops.json';
import knStationery from './kn/stationery-and-book-shops.json';
import knFood from './kn/bakeries-sweet-shops-and-eateries.json';
import knServices from './kn/repair-and-service-shops.json';
import guCommon from './gu/common.json';
import guHub from './gu/hub.json';
import guVoice from './gu/voice.json';
import guKirana from './gu/kirana-and-general-stores.json';
import guMedical from './gu/medical-stores.json';
import guHardware from './gu/hardware-shops.json';
import guClothing from './gu/clothing-shops.json';
import guElectronics from './gu/mobile-and-electronics-shops.json';
import guStationery from './gu/stationery-and-book-shops.json';
import guFood from './gu/bakeries-sweet-shops-and-eateries.json';
import guServices from './gu/repair-and-service-shops.json';
import mlCommon from './ml/common.json';
import mlHub from './ml/hub.json';
import mlVoice from './ml/voice.json';
import mlKirana from './ml/kirana-and-general-stores.json';
import mlMedical from './ml/medical-stores.json';
import mlHardware from './ml/hardware-shops.json';
import mlClothing from './ml/clothing-shops.json';
import mlElectronics from './ml/mobile-and-electronics-shops.json';
import mlStationery from './ml/stationery-and-book-shops.json';
import mlFood from './ml/bakeries-sweet-shops-and-eateries.json';
import mlServices from './ml/repair-and-service-shops.json';
import paCommon from './pa/common.json';
import paHub from './pa/hub.json';
import paVoice from './pa/voice.json';
import paKirana from './pa/kirana-and-general-stores.json';
import paMedical from './pa/medical-stores.json';
import paHardware from './pa/hardware-shops.json';
import paClothing from './pa/clothing-shops.json';
import paElectronics from './pa/mobile-and-electronics-shops.json';
import paStationery from './pa/stationery-and-book-shops.json';
import paFood from './pa/bakeries-sweet-shops-and-eateries.json';
import paServices from './pa/repair-and-service-shops.json';
import orCommon from './or/common.json';
import orHub from './or/hub.json';
import orVoice from './or/voice.json';
import orKirana from './or/kirana-and-general-stores.json';
import orMedical from './or/medical-stores.json';
import orHardware from './or/hardware-shops.json';
import orClothing from './or/clothing-shops.json';
import orElectronics from './or/mobile-and-electronics-shops.json';
import orStationery from './or/stationery-and-book-shops.json';
import orFood from './or/bakeries-sweet-shops-and-eateries.json';
import orServices from './or/repair-and-service-shops.json';

export * from './slugs';
export * from './types';

type LocaleCopy = { common: ShopCommonCopy; hub: HubCopy; voice: VoiceCopy; shops: Record<ShopSlug, ShopTypeCopy> };

/** Copy for the voice page, the hub and the eight shop-type pages, one JSON file per page and language. */
export const shopPages: Record<ShopLocale, LocaleCopy> = {
  en: {
    common: enCommon,
    hub: enHub as HubCopy,
    voice: enVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': enKirana,
      'medical-stores': enMedical,
      'hardware-shops': enHardware,
      'clothing-shops': enClothing,
      'mobile-and-electronics-shops': enElectronics,
      'stationery-and-book-shops': enStationery,
      'bakeries-sweet-shops-and-eateries': enFood,
      'repair-and-service-shops': enServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  hi: {
    common: hiCommon,
    hub: hiHub as HubCopy,
    voice: hiVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': hiKirana,
      'medical-stores': hiMedical,
      'hardware-shops': hiHardware,
      'clothing-shops': hiClothing,
      'mobile-and-electronics-shops': hiElectronics,
      'stationery-and-book-shops': hiStationery,
      'bakeries-sweet-shops-and-eateries': hiFood,
      'repair-and-service-shops': hiServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  bn: {
    common: bnCommon,
    hub: bnHub as HubCopy,
    voice: bnVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': bnKirana,
      'medical-stores': bnMedical,
      'hardware-shops': bnHardware,
      'clothing-shops': bnClothing,
      'mobile-and-electronics-shops': bnElectronics,
      'stationery-and-book-shops': bnStationery,
      'bakeries-sweet-shops-and-eateries': bnFood,
      'repair-and-service-shops': bnServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  ta: {
    common: taCommon,
    hub: taHub as HubCopy,
    voice: taVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': taKirana,
      'medical-stores': taMedical,
      'hardware-shops': taHardware,
      'clothing-shops': taClothing,
      'mobile-and-electronics-shops': taElectronics,
      'stationery-and-book-shops': taStationery,
      'bakeries-sweet-shops-and-eateries': taFood,
      'repair-and-service-shops': taServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  te: {
    common: teCommon,
    hub: teHub as HubCopy,
    voice: teVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': teKirana,
      'medical-stores': teMedical,
      'hardware-shops': teHardware,
      'clothing-shops': teClothing,
      'mobile-and-electronics-shops': teElectronics,
      'stationery-and-book-shops': teStationery,
      'bakeries-sweet-shops-and-eateries': teFood,
      'repair-and-service-shops': teServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  mr: {
    common: mrCommon,
    hub: mrHub as HubCopy,
    voice: mrVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': mrKirana,
      'medical-stores': mrMedical,
      'hardware-shops': mrHardware,
      'clothing-shops': mrClothing,
      'mobile-and-electronics-shops': mrElectronics,
      'stationery-and-book-shops': mrStationery,
      'bakeries-sweet-shops-and-eateries': mrFood,
      'repair-and-service-shops': mrServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  kn: {
    common: knCommon,
    hub: knHub as HubCopy,
    voice: knVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': knKirana,
      'medical-stores': knMedical,
      'hardware-shops': knHardware,
      'clothing-shops': knClothing,
      'mobile-and-electronics-shops': knElectronics,
      'stationery-and-book-shops': knStationery,
      'bakeries-sweet-shops-and-eateries': knFood,
      'repair-and-service-shops': knServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  gu: {
    common: guCommon,
    hub: guHub as HubCopy,
    voice: guVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': guKirana,
      'medical-stores': guMedical,
      'hardware-shops': guHardware,
      'clothing-shops': guClothing,
      'mobile-and-electronics-shops': guElectronics,
      'stationery-and-book-shops': guStationery,
      'bakeries-sweet-shops-and-eateries': guFood,
      'repair-and-service-shops': guServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  ml: {
    common: mlCommon,
    hub: mlHub as HubCopy,
    voice: mlVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': mlKirana,
      'medical-stores': mlMedical,
      'hardware-shops': mlHardware,
      'clothing-shops': mlClothing,
      'mobile-and-electronics-shops': mlElectronics,
      'stationery-and-book-shops': mlStationery,
      'bakeries-sweet-shops-and-eateries': mlFood,
      'repair-and-service-shops': mlServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  pa: {
    common: paCommon,
    hub: paHub as HubCopy,
    voice: paVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': paKirana,
      'medical-stores': paMedical,
      'hardware-shops': paHardware,
      'clothing-shops': paClothing,
      'mobile-and-electronics-shops': paElectronics,
      'stationery-and-book-shops': paStationery,
      'bakeries-sweet-shops-and-eateries': paFood,
      'repair-and-service-shops': paServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
  or: {
    common: orCommon,
    hub: orHub as HubCopy,
    voice: orVoice as VoiceCopy,
    shops: {
      'kirana-and-general-stores': orKirana,
      'medical-stores': orMedical,
      'hardware-shops': orHardware,
      'clothing-shops': orClothing,
      'mobile-and-electronics-shops': orElectronics,
      'stationery-and-book-shops': orStationery,
      'bakeries-sweet-shops-and-eateries': orFood,
      'repair-and-service-shops': orServices,
    } as Record<ShopSlug, ShopTypeCopy>,
  },
};
