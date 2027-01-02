import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Section} from '@/components/Layout';
import {desk} from '@/lib/ui-strings';
import type {NativeRouteProps} from './registry';
import {rich} from './Notes';
import LetterEditor from './LetterEditor';
import template from '../../content/new-page.json';

// Use the source line breaks for the editable documents; prose rendering folds whitespace.
function letter(section:{id?:string;body:string}) {
  return template.sections.find(s=>s.id===section.id)?.body ?? section.body;
}

export default function TemplatePage({content,route,config}:NativeRouteProps){
  const [blank,sources,example,verify,omit,generate]=content.sections;
  return <>
    <SiteHeader config={config} route={route}/>
    <main id="main" className="notes inner">
      <Section level={1} title={content.h1} lead={content.heroText} band>
        <div className="ss-flow" id={blank.id}>
          <h2>{blank.title}</h2>
          <LetterEditor label={blank.title} initial={letter(blank)}/>
        </div>
      </Section>
      <Section title={sources.title} id={sources.id}>
        <p>{sources.body}</p>
        <div className="message">
          <div><strong>招聘原句</strong><p>{desk.demoJd}</p></div>
          <div><strong>个人经历</strong><p>{desk.demoCv}</p></div>
        </div>
        {sources.items?.map(item=><p key={item.title}><strong>{item.title}</strong><br/>{item.body}</p>)}
      </Section>
      <Section title={example.title} id={example.id} band>
        <LetterEditor label={example.title} initial={letter(example)} example/>
      </Section>
      <Section title={verify.title} id={verify.id}>
        <p>{verify.body}</p>
        {verify.items?.map(item=><p key={item.title}><label><input type="checkbox"/> <strong>{item.title}：</strong>{item.body}</label></p>)}
      </Section>
      {[omit,generate].map(section=><Section key={section.id} title={section.title} id={section.id} band={section===omit}>
        <p>{rich(section.body)}</p>
        {section.items?.map(item=><p key={item.title}><strong>{item.title}</strong><br/>{item.body}</p>)}
        {section===generate&&<p className="article-links">{content.ctas.map(c=><a key={c.href} href={c.href} className={c.href==='/'?'ss-primary':'ss-secondary'}>{c.label}</a>)}</p>}
      </Section>)}
    </main>
    <SiteFooter config={config}/>
  </>
}
