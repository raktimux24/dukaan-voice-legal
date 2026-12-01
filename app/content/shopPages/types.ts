import type { GuideSlug } from '../guidesLocales/types';

/** Text may hold **bold** and [link](/path) only. Links are written as English paths; the renderer adds the language prefix. */
export type ShopBlock =
  | { p: string }
  | { ol: string[] }
  | { ul: string[] }
  /** Something said at the counter, shown as a quotation. */
  | { said: string; note?: string }
  /** `foot` is a closing row, such as a bill total. */
  | { table: { caption: string; head: string[]; rows: string[][]; foot?: string[] } };

export type ShopSection = { h: string; blocks: ShopBlock[] };
export type ShopFaq = Array<{ q: string; a: string }>;

type PageCopy = {
  /** The whole <title>. */
  title: string;
  /** At most 160 characters. */
  description: string;
  h1: string;
  /** Opening paragraphs. The first answers the page's question; the second says what is free. */
  lead: string[];
  sections: ShopSection[];
  faqHeading: string;
  faq: ShopFaq;
};

export type ShopTypeCopy = PageCopy & {
  /** Name and one line for the hub card and the links between shop types. */
  card: { name: string; summary: string };
  /** The two existing guides that help this shop most. */
  guides: [GuideSlug, GuideSlug];
};
export type VoiceCopy = PageCopy;
export type HubCopy = PageCopy & { cardsHeading: string };

export type ShopCommonCopy = {
  /** The label over each title and the breadcrumb name of the hub. */
  hub: string;
  voiceLabel: string;
  /** Holds {date}. */
  byline: string;
  priceHeading: string;
  /** The one paragraph shared by every page: what is free, what Premium costs, the trial. */
  priceText: string;
  guidesHeading: string;
  othersHeading: string;
  voiceLink: string;
  voiceLinkSummary: string;
  hubLink: string;
  authorLine: string;
  about: string;
};
