import type {NativeRouteProps} from './registry';
import {Section,Faq} from '@/components/Layout';
import {inner} from '@/lib/ui-strings';
import {Inner} from './Inner';
import {rich} from './Notes';
export default function PricingPage(page:NativeRouteProps){
 const {sections,faq,ctas}=page.content;
 return <Inner page={page}>{sections.map((s,i)=><Section key={s.id} id={s.id} title={s.title} band={i%2===1} lead={s.id==='plans'?`${s.body}${inner.soon}。`:s.body}>
 {s.items&&<div className="ss-plans plans-view">{s.items.map((item,j)=>{const [name,subtitle]=item.title.split(' · ');const [price,...details]=item.body.split('。');return <article className="ss-plan" key={name}><h3 className="ss-plan-name">{name}</h3><p>{subtitle}</p><div className="ss-plan-price"><strong className="ss-plan-amount">{price.split('/')[0]}</strong>{j?inner.per:null}</div><ul className="ss-plan-features">{details.filter(Boolean).map(t=><li key={t}>{t}</li>)}</ul>{!j&&<div className="ss-plan-action"><a href={ctas[0].href} className="ss-primary">{ctas[0].label}</a></div>}</article>})}</div>}
 {s.table&&<div className="ss-scroll"><table><caption>{s.table.caption}</caption><thead><tr>{s.table.columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{s.table.rows.map(r=><tr key={r.cells[0]}>{r.cells.map((c,k)=>k?<td key={k}>{c}</td>:<th key={k} scope="row">{c}</th>)}</tr>)}</tbody></table>{inner.checked}<time dateTime={s.table.lastCheckedAt}>{s.table.lastCheckedAt}</time></div>}
 {s.id==='faq'&&faq&&<Faq items={faq.map(f=>({...f,answer:rich(f.answer)}))}/>}
 </Section>)}</Inner>
}
