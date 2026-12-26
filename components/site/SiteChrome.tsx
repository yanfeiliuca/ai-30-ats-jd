import type { SiteConfig, Route } from '@/lib/site-config';
import { Header, Footer } from '@/components/Layout';
import { AccountArea } from '@/components/AccountArea';
import {chrome as t} from '@/lib/ui-strings';
export function SiteHeader({config,route}:{config:SiteConfig;route:Route}){
 const links=config.nav.map(link=><a key={link.href} href={link.href} aria-current={route.path===link.href?'page':undefined}>{link.label}</a>);
 return <><a className="skip" href="#main">{t.skip}</a><Header brand={<a href="/" className="brand" aria-current={route.path==='/'?'page':undefined}>{config.brandLogo&&<img width="36" height="36" src={config.brandLogo} alt=""/>}{config.brandName}</a>} links={links} menuLabel={t.menu} actions={<AccountArea labels={t.account}/>}/></>
}
export function SiteFooter({config}:{config:SiteConfig}){
 return <Footer smallprint={<><span>© {new Date().getFullYear()} {config.brandName}　{config.footerNote}</span><a href="https://shipsite.ai">{t.credit}</a></>}>{config.footerGroups?.map(g=><div key={g.title}><strong>{g.title}</strong>{g.links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</div>)}</Footer>
}
