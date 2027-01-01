'use client';
import {useRef,useState} from 'react';
import {ToolFrame,Fields,Field,PrimaryAction} from '@/components/Layout';
import {analyse,draft} from '@/lib/draft';
import type {desk} from '@/lib/ui-strings';
type Labels=typeof desk;
type Result={terms:ReturnType<typeof analyse>;text:string;jd:string;cv:string};
function compute(jd:string,cv:string,letter:boolean){const terms=analyse(jd,cv);return {terms,text:letter?draft(jd,cv,terms):'',jd,cv}}
function Gaps({terms,d,shown}:{shown?:string;terms:Result['terms'];d:Labels}){
 const missing=terms.filter(t=>!t.found),matched=terms.filter(t=>t.found);
 const groups=new Map<string,typeof missing>();
 for(const term of missing){
   const group=groups.get(term.source);
   if(group) group.push(term); else groups.set(term.source,[term]);
 }
 return <div className="gaps"><h2>{d.missing}</h2>{!!matched.length&&<p>{d.matched}：{matched.map(t=>t.word).join('、')}</p>}
 {!missing.length?<p>{terms.length?d.none:d.noTerms}</p>:<>
 <p>{d.why}</p>
 <ol>{Array.from(groups,([source,items])=><li key={source}>
   <h3>{items.map(t=><span key={t.word}><mark>{t.word}</mark>（{t.count} {d.repeat}）</span>)}</h3>
   {!shown?.includes(source)&&<p>{d.source}：{source}</p>}
 </li>)}</ol>
 <p><strong>{d.suggest}</strong>{d.before}{missing.map(t=>t.word).join('／')}{d.after}</p>
 </>}</div>
}
export default function Desk({id,d}:{id:'match'|'letter';d:Labels}){
 const letter=id==='letter';const verb=d[id];
 const [jd,setJd]=useState(''),[cv,setCv]=useState('');
 const [result,setResult]=useState<Result|null>(null),[stored,store]=useState<{jd:string;cv:string;result:Result|null}|null>(null);
 const [state,change]=useState<'idle'|'working'|'success'|'error'>('idle');
 const [invalid,validate]=useState(''),[notice,notify]=useState('');
 const first=useRef<HTMLTextAreaElement>(null),second=useRef<HTMLTextAreaElement>(null),out=useRef<HTMLDivElement>(null);
 const busy=state==='working',ready=!!(jd.trim()&&cv.trim());
 const missing=!jd.trim()?(!cv.trim()?d.both:d.needJd):d.needCv;
 const sample=compute(d.demoJd,d.demoCv,letter);
 function reveal(){requestAnimationFrame(()=>out.current?.scrollIntoView({block:'nearest'}))}
 function run(){
  if(busy)return;
  if(!ready){validate(!jd.trim()?'jd':'cv');(!jd.trim()?first:second).current?.focus();return}
  notify('');validate('');change('working');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   try{const next=compute(jd,cv,letter);setResult(next);change('success');reveal()}catch{change('error')}
  }));
 }
 function restore(){
  if(busy)return;
  if(stored){setJd(stored.jd);setCv(stored.cv);setResult(stored.result);store(null)}
  else{store({jd,cv,result});setJd(sample.jd);setCv(sample.cv);setResult(sample)}
  notify('');validate('');change('idle');requestAnimationFrame(()=>document.getElementById('tool')?.scrollIntoView({block:'start'}))
 }
 async function copy(){try{await navigator.clipboard.writeText(result!.text);notify(d.copied)}catch{notify(d.failed)}}
 function save(){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([result!.text],{type:'text/plain;charset=utf-8'}));a.download=d.file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);notify('')}catch{notify(d.saveFailed)}}
 function field(key:'jd'|'cv'){
 const job=key==='jd',value=job?jd:cv;
 return <Field htmlFor={key} key={key} label={<span className="labelrow"><b>{d[key]}</b><small>{value.length} {d.count}</small></span>}>
 <textarea id={key} ref={job?first:second} name={key} data-tool-input={key} readOnly={busy} rows={8} placeholder={job?d.jdHint:d.cvHint} value={value} aria-invalid={invalid===key} onChange={e=>{(job?setJd:setCv)(e.target.value);validate('');notify('');change('idle')}}/>
 {invalid===key&&<span role="alert">{d.check}</span>}</Field>
 }
 return <><div data-tool={id} data-capability={id} data-operation="tool-spec" data-state={stored?'idle':state} data-error={state==='error'?'processing':undefined} data-shipsite-sample={stored?'true':undefined} className={result?'answered':''}>
 <ToolFrame id="tool" label={verb} state={stored?'idle':state} error="processing" className="desk">
 <Fields columns={2}>{field('jd')}{field('cv')}</Fields>
 <PrimaryAction data-jtbd-action={id} data-tool-run={id} aria-disabled={!ready||busy} aria-busy={busy} onClick={run}>{busy?d.wait:ready?verb:missing}</PrimaryAction>
 {state==='error'&&<p role="alert">{d.error}</p>}
 {!result&&<small className="hint">{d.privacy}</small>}
 {result&&<div className="answer" ref={out} data-tool-output={id} data-state="result">
 {stored&&<button type="button" className="quiet" onClick={restore}>{d.undo}</button>}
 {(result.jd!==jd||result.cv!==cv)&&<p>{d.stale}</p>}
 {letter?<><div className="actions"><strong id="letterLabel">{d.edit}</strong><button type="button" disabled={!result.text.trim()} className="ss-secondary" onClick={copy}>{d.copy}</button><button type="button" disabled={!result.text.trim()} className="ss-secondary" data-tool-download="txt" onClick={save}>{d.save}</button></div>
 <div id="letterText" role="textbox" aria-labelledby="letterLabel" aria-multiline="true" contentEditable="plaintext-only"
 ref={node=>{if(node && node.innerText!==result.text) node.textContent=result.text}}
 onInput={e=>{setResult({...result,text:e.currentTarget.innerText});notify('')}}/><span role="status">{notice}</span></>:<Gaps terms={result.terms} d={d}/>}
 {!stored&&<div className="extras"><button type="button" className="quiet" onClick={()=>{setJd('');setCv('');notify('');validate('');setResult(null);change('idle');first.current?.focus()}}>{d.reset}</button><a href="/contact/">{d.feedback}</a></div>}
 </div>}
 </ToolFrame></div>
 {!stored&&<section className="demo" data-shipsite-sample="true"><div><h2>{d.sample}</h2><p>{d.demoJd}</p>{!letter&&<p>{d.demoCv}</p>}<button type="button" disabled={busy} className="quiet" onClick={restore}>{d.try}</button></div><div className="sheet"><h3>{letter?d.demoLetter:d.matchSample}</h3>{letter?sample.text.split('\n\n').map((paragraph,index)=><p key={index}>{paragraph}</p>):<Gaps shown={d.demoJd} terms={sample.terms} d={d}/>}</div></section>}
 </>
}
