import {HeroTool} from '@/components/Layout';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import type {NativeRouteProps} from './registry';
import Desk from './Desk';
import {desk} from '@/lib/ui-strings';
import {Notes} from './Notes';
export default function HomePage({config,content,route}:NativeRouteProps){
 return <><SiteHeader config={config} route={route}/><main id="main" className="letter-page"><HeroTool title={content.h1}><Desk id="letter" d={desk}/></HeroTool><Notes updated={route.lastModified} home content={content}/></main><SiteFooter config={config}/></>
}
