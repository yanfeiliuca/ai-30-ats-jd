import {HeroTool} from '@/components/Layout';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import type {NativeRouteProps} from './registry';
import Desk from './Desk';
import {desk} from '@/lib/ui-strings';
import {Notes} from './Notes';
export default function KeywordMatchPage({config,content,route}:NativeRouteProps){
 return <><SiteHeader config={config} route={route}/><main id="main" className="match-page"><HeroTool title={content.h1}><Desk id="match" d={desk}/></HeroTool><Notes updated={route.lastModified} content={content}/></main><SiteFooter config={config}/></>
}
