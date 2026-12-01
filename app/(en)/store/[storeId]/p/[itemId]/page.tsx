import {notFound} from 'next/navigation';
import {storeMetadata,storeMissing} from "../../../../../lib/store-metadata";
import {Storefront} from '../../../../../components/store/storefront';
type Props={params:Promise<{storeId:string;itemId:string}>};
export default async function Page({params}:Props){const {storeId,itemId}=await params;if(await storeMissing(storeId,itemId))notFound();return <Storefront/>}

export async function generateMetadata({params}:Props){const {storeId,itemId}=await params;return storeMetadata(storeId,itemId);}
