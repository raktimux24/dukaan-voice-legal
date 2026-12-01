import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { shopPageMetadata, ShopTypePage } from '../../../components/ShopPages';
import { shopHubPath, shopSlugs, type ShopSlug } from '../../../content/shopPages/slugs';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return shopSlugs.map((slug) => ({ slug }));
}

function resolve(slug: string) {
  if (!(shopSlugs as readonly string[]).includes(slug)) notFound();
  return slug as ShopSlug;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return shopPageMetadata('en', `${shopHubPath}/${resolve((await params).slug)}`);
}

export default async function ShopType({ params }: Props) {
  return <ShopTypePage locale="en" slug={resolve((await params).slug)} />;
}
