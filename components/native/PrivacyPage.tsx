import type {NativeRouteProps} from './registry';
import {Inner,Articles} from './Inner';
export default function PrivacyPage(page:NativeRouteProps){
 return <Inner page={page}><Articles page={page} index/></Inner>
}
