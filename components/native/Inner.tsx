import type {ReactNode} from 'react';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import type {NativeRouteProps} from './registry';
import {Section} from '@/components/Layout';
import {inner} from '@/lib/ui-strings';
import {rich} from './Notes';
export function Inner({page,children}:{page:NativeRouteProps,children:ReactNode}){
 const {config,content,route}=page;
 return <><SiteHeader config={config} route={route}/><main id="main" className="notes inner"><Section title={content.h1} level={1} band><p>{rich(content.heroText)}</p></Section>{children}</main><SiteFooter config={config}/></>
}
export function Articles({page,index=false}:{page:NativeRouteProps,index?:boolean}){
 const {sections,ctas}=page.content;
 return <>{index&&<Section><nav aria-label={inner.index} className="article-index">{sections.map(s=><a key={s.id} href={'#'+s.id}>{s.title}</a>)}</nav></Section>}
 {sections.map((s,i)=><Section key={s.id} title={s.title} id={s.id} band={i%2===1}><p>{rich(s.body)}</p>{s.items?.map(item=><p key={item.title}><strong>{item.title}</strong><br/>{rich(item.body)}</p>)}{s.steps?.length?<ol>{s.steps.map((a,j)=><li key={j}>{rich(String(a))}</li>)}</ol>:null}{i===sections.length-1&&ctas.length>0?<p className="article-links">{ctas.map(c=><a key={c.href} href={c.href} className={c.href === '/about-cover-letter-generator/' ? 'ss-secondary' : undefined}>{c.label}</a>)}</p>:null}</Section>)}</>
}
