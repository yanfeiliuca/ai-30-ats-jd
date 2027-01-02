import {Section,Closing,Faq} from '@/components/Layout';
import type {PageContent} from '@/lib/content';
import {chrome} from '@/lib/ui-strings';
export function rich(s:string, linkClass?:string){return s.split(/(\[[^\]]+\]\([^)]+\))/g).map((part,i)=>{const m=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);return m?<a key={i} className={linkClass} href={m[2]}>{m[1]}</a>:part})}
export function Notes({content,updated,home=false}:{content:PageContent;home?:boolean;updated?:string}){
 const closing=content.sections[content.sections.length-1];
 const action=<a className="ss-primary" href="#tool">{home?'粘贴职位描述和个人经历':content.ctas[0].label}</a>;
 const sections=content.sections.slice(0,-1).map((s,i)=>{
    const entries=s.steps?.length?s.steps:s.items??[];
    const List=s.steps?.length?'ol':'ul';
    const points=entries.map(a=>({title:rich(a.title),text:rich(a.body)}));
    return (
     <Section key={s.id} id={s.id} title={s.title} band={i%2===1}>
      <p>{rich(s.body)}</p>
      {s.id===(home?'about':'how-it-works') && updated && <small>最后更新：<time dateTime={updated}>{updated}</time></small>}
      {home && s.id==='gap-list' && <a href={content.ctas[1].href}>{content.ctas[1].label}</a>}
      {home && s.id==='letter-shape' && <figure className="ss-figure">
       <img src="/images/paragraphs.png" width="480" height="110" alt="开头和结尾短，中间经历展开较长"/>
      </figure>}
      {(home && (s.steps?.length || s.id==='limits')) || (!home && s.id==='result-items') ? (
       <div className="ss-scroll"><table aria-label={s.title}><tbody>
        {points.map((point,j)=><tr key={j}>
         <th scope="row">{s.steps?.length ? `${j+1}. ` : null}{point.title}</th>
         <td>{point.text}</td>
        </tr>)}
       </tbody></table></div>
      ) : home ? (
       <Faq items={points.map(({title,text})=>({question:title,answer:text}))}/>
      ) : entries.length ? (
       <List>{points.map((a,j)=><li key={j}><strong>{a.title}</strong><p>{a.text}</p></li>)}</List>
      ) : null}
      {home && s.id==='letter-shape' && <a href="/new-page/">求职信模板：复制空白信稿</a>}
     </Section>
    );
   });
 return (
  <div className="notes">
   {home ? sections.map((section,i)=>i%2===0 ? (
    <div key={section.key} className="ss-switcher">{section}{sections[i+1]}</div>
   ) : null) : sections}
   {content.faq?.length ? (
    <Section title={chrome.faq}>
     <Faq items={content.faq.map(f=>({...f,answer:rich(f.answer)}))}/>
     <a className="ss-secondary" href="/vs-chatgpt/">与 ChatGPT 对比</a>
    </Section>
   ) : null}
   <Closing id={closing.id} title={closing.title} line={rich(closing.body)} action={action}/>
  </div>
 );
}
