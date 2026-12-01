import {notFound} from 'next/navigation';
import {storeMetadata,storeMissing} from "../../../lib/store-metadata";
import {Storefront} from '../../../components/store/storefront';
type Props={params:Promise<{storeId:string}>};
export default async function Page({params}:Props){const {storeId}=await params;if(await storeMissing(storeId))notFound();return <Storefront/>}

export async function generateMetadata({params}:Props){const {storeId}=await params;return storeMetadata(storeId);}
