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
};
