import {Section} from '@/components/Layout';
import {SiteHeader, SiteFooter} from '@/components/site/SiteChrome';
import type {NativeRouteProps} from './registry';
import {rich} from './Notes';

function paragraphs(copy: string) {
  return copy.split('\n\n').map((text, i) => <p key={i}>{rich(text)}</p>);
}

export default function AboutPage({content, config, route}: NativeRouteProps) {
  return <>
    <SiteHeader config={config} route={route}/>
    <main id="main" className="notes inner">
      <Section title={content.h1} level={1} band>
        {paragraphs(content.heroText)}
        <small>最后更新：<time dateTime={route.lastModified}>{route.lastModified}</time></small>
      </Section>
      {content.sections.map((section, i) => (
        <Section key={section.id} id={section.id} title={section.title} band={i % 2 === 1}>
          {paragraphs(section.body)}
          {section.items?.map(item => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              {paragraphs(item.body)}
            </div>
          ))}
        </Section>
      ))}
    </main>
    <SiteFooter config={config}/>
  </>;
}
