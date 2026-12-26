import type {NativeRouteProps} from './registry';
import {Section} from '@/components/Layout';
import {inner} from '@/lib/ui-strings';
import {Inner,Articles} from './Inner';
import Message from './Message';
export default function ContactPage(page:NativeRouteProps){
 return <Inner page={page}><Section><Message d={inner}/></Section><Articles page={page}/></Inner>
}
