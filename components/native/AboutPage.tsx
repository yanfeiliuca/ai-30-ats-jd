import {Section} from '@/components/Layout';
import {SiteHeader, SiteFooter} from '@/components/site/SiteChrome';
import type {NativeRouteProps} from './registry';
import {rich} from './Notes';

function paragraphs(copy: string) {
  return copy.split(/\n\n|(?<=。)\s+/).map((text, i) => <p key={i}>{rich(text)}</p>);
}

export default function AboutPage({content, config, route}: NativeRouteProps) {
  return <>
    <SiteHeader config={config} route={route}/>
    <main id="main" className="inner [&_.ss-head]:self-center [&_small]:text-center [&_figcaption]:text-center">
      <Section title={content.h1} level={1} band className="[&_h1]:text-5">
        <small>最后更新：<time dateTime={route.lastModified}>{route.lastModified}</time></small>
        {paragraphs(content.heroText)}
      </Section>
      {content.sections.map((section, i) => (
        <Section key={section.id} id={section.id} title={section.title} band={i % 2 === 1}>
          <div className="ss-flow">{paragraphs(section.body)}</div>
          {section.items?.map(item => (
            <figure key={item.title} className="sheet">
              <figcaption><strong>{item.title}</strong></figcaption>
              {paragraphs(item.body)}
            </figure>
          ))}
        </Section>
      ))}
    </main>
    <SiteFooter config={config}/>
  </>;
}
