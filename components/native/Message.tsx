'use client';
import {useState} from 'react';
import type {inner} from '@/lib/ui-strings';
export default function Message({d}:{d:typeof inner}){
 const [pending,set]=useState(false),[status,say]=useState('');
 return <form data-shipsite-contact="" className="message" onSubmit={async event=>{
   event.preventDefault();if(pending)return;
   const form=event.currentTarget,fields=new FormData(form);
   if(!String(fields.get('message')).trim()){say(d.invalid);return}
   set(true);say(d.pending);
   try{const response=await fetch('/api/_site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(fields),path:location.pathname})});
   if(response.ok&&(await response.json()).ok){say(d.done);form.reset()}else say(response.status===400?d.invalid:d.failed)
   }catch{say(d.failed)}finally{set(false)}
 }}>
 <label>{d.email}<input type="email" autoComplete="email" name="email" required maxLength={254} readOnly={pending}/></label>
 <label>{d.message}<textarea name="message" required maxLength={5000} placeholder={d.hint} rows={5} readOnly={pending}/></label>
 <button type="submit" className="ss-primary" aria-busy={pending} disabled={pending}>{pending?d.pending:d.send}</button>
 <p data-shipsite-status="" role="status" aria-live="polite">{status}</p></form>
}
