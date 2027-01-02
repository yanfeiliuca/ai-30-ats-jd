'use client';
import {useState,useRef} from 'react';
import {desk} from '@/lib/ui-strings';

export default function LetterEditor({initial,label,example=false}:{initial:string,label:string,example?:boolean}) {
  const field=useRef<HTMLTextAreaElement>(null);
  const [text,setText]=useState(initial);
  const [notice,setNotice]=useState('');
  async function copy(){
    try {await navigator.clipboard.writeText(text); setNotice(desk.copied)}
    catch {field.current?.focus();field.current?.select();setNotice(desk.failed)}
  }
  return <div className="desk ss-flow">
    <div className="actions">
      <button type="button" className={example?'ss-secondary':'ss-primary'} disabled={!text.trim()} onClick={copy}>{desk.copy}</button>
      <span role="status">{notice}</span>
    </div>
    <textarea ref={field} aria-label={label} rows={13} value={text} onChange={e=>{setText(e.target.value);setNotice('')}}/>
  </div>
}
