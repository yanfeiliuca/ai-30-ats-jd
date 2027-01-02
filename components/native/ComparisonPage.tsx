import {Closing, Faq, Section} from '@/components/Layout';
import {SiteHeader, SiteFooter} from '@/components/site/SiteChrome';
import {chrome} from '@/lib/ui-strings';
import type {NativeRouteProps} from './registry';
import {rich} from './Notes';

function paragraphs(copy: string) {
  return copy.split('\n\n').map((text, i) => (
    <p key={i}>{text.split(/(\*\*.+?\*\*|\n)/).map((part, j) =>
      part === '\n' ? <br key={j}/> : part.startsWith('**') ? <strong key={j}>{part.slice(2,-2)}</strong> : part
    )}</p>
  ));
}

export default function ComparisonPage({content, config, route}: NativeRouteProps) {
  const [inputs, gaps, refinement, letter, closing] = content.sections;
  const keyword = config.routes.find(r => r.path === '/keyword-match/');
  return <>
    <SiteHeader config={config} route={route}/>
    <main id="main" className="notes inner">
      <Section title={content.h1} level={1} band>{paragraphs(content.heroText)}
        <small>最后更新：<time dateTime={route.lastModified}>{route.lastModified}</time></small></Section>
      <Section id={inputs.id} title={inputs.title}>
        {paragraphs(inputs.body)}
        <dl className="ss-flow">{inputs.items?.map(item => (
          <div key={item.title}><dt><strong>{item.title}</strong></dt><dd>{rich(item.body)}</dd></div>
        ))}</dl>
      </Section>
      <Section id={gaps.id} title={gaps.title} band>
        <p>{gaps.body}</p>
        {gaps.items?.map(item => (
          <p key={item.title}><strong>{item.title}</strong><br/>{item.body}</p>
        ))}
        {keyword && <a className="ss-secondary" href={keyword.path}>{keyword.navLabel}</a>}
      </Section>
      <Section id={refinement.id} title={refinement.title} aside={<div>{refinement.items?.map(item => (
        <div key={item.title}><h3>{item.title}</h3>{paragraphs(item.body)}</div>
      ))}</div>}>
        <p>{refinement.body}</p>
      </Section>
      <Section id={letter.id} title={letter.title} band>{paragraphs(letter.body)}<a href="/new-page/">复制可填写的中文求职信模板</a></Section>
      <Section title={chrome.faq}><Faq items={content.faq ?? []}/></Section>
      <Closing id={closing.id} title={closing.title} action={rich(closing.body, 'ss-primary')}/>
    </main>
    <SiteFooter config={config}/>
  </>;
}
