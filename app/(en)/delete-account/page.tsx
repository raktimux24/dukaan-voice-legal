import type {Metadata} from 'next';
import {AccountDeletionPage} from './screen';
import {pageMetadata} from '../../seo';
export const metadata: Metadata=pageMetadata({title:'Delete account — Samaan Bol',description:'Request account deletion and review retained business records in Samaan Bol.',path:'/delete-account',languageAlternates:false});
export default function Page(){return <AccountDeletionPage/>;}
