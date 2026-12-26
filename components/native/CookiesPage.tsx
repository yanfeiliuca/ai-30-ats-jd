import type {NativeRouteProps} from './registry';
import {Inner,Articles} from './Inner';
export default function CookiesPage(page:NativeRouteProps){
 return <Inner page={page}><Articles page={page} /></Inner>
}
