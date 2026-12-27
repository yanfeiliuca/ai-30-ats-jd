const windows = new Map();
function allowed(request, kind, limit) {
  const now = Date.now();
  const key = kind + (request.headers.get('x-shipsite-qa-visit') || request.headers.get('CF-Connecting-IP') || 'local');
  if (windows.size > 3000) for (const [id,entry] of windows) if (entry.end < now) windows.delete(id);
  if (!windows.has(key) || windows.get(key).end < now) windows.set(key, {end:now+60000,count:0});
  return ++windows.get(key).count <= limit;
}
const reply = (status=200) => Response.json({ok:status===200},{status,headers:{'Cache-Control':'no-store'}});
const id = prefix => prefix + crypto.randomUUID().replaceAll('-','').slice(0,16);
export async function siteApi(request, env) {
  const url = new URL(request.url);
  const kind = url.pathname === '/api/_site/contact' ? 'contact' : url.pathname === '/api/_site/events' ? 'event' : '';
  if (!kind) return null;
  if (request.method !== 'POST') return reply(405);
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return reply(403);
  if (!allowed(request,kind,kind==='contact'?6:180)) return reply(429);
  if (Number(request.headers.get('content-length'))>24000) return reply(413);
  const data = await request.json().catch(()=>null);
  if (!data || typeof data!=='object') return reply(400);
  const time = new Date().toISOString();
  const path = /^\/[a-z0-9/-]{0,128}$/.test(data.path) ? data.path : kind==='contact'?'/contact/':'/';
  try {
    if (kind==='contact') {
      const email = String(data.email||'').trim(), message=String(data.message||'').trim();
      if (!/^\S+@[^@\s]+\.\S+$/.test(email) || email.length>254 || !message || message.length>5000) return reply(400);
      await env.DB.prepare('INSERT INTO shipsite_contact_messages (id,path,payload,created_at) VALUES (?,?,?,?)').bind(id('msg_'),path,JSON.stringify({name:String(data.name||'').slice(0,100),email,message}),time).run();
    } else {
      const name=data.name;
      if (typeof name!=='string'||!/^[a-z][a-z0-9_]{1,39}$/.test(name)||/^(trial_task|paid_task|purchase|refund|checkout_started|checkout_completed|checkout_expired|payment_failed)$/.test(name)) return reply(400);
      if (request.headers.get('DNT')==='1'||request.headers.get('Sec-GPC')==='1') return reply();
      const props={};
      if (name==='page_view' && data.props?.entrance===true) props.entrance=true;
      for (const [k,v] of Object.entries(data.props||{})) {
        if (!/^(tool|tool_id|capability|operation|retry|reason|error|format|duration|probe|site_version_id|plan|offer|moment|variant|experiment|product|where|source|referrer|ref|action|utm_source|utm_campaign|utm_medium|utm_content)$/.test(k)) continue;
        if (typeof v==='boolean'||typeof v==='number'||(typeof v==='string' && /^[\w.: /-]{1,100}$/.test(v))) props[k]=v;
      }
      if (request.headers.has('x-shipsite-qa-visit')||request.headers.get('x-shipsite-probe')==='1') props.probe=1;
      await env.DB.prepare('INSERT INTO shipsite_events (id,name,path,props,occurred_at,sid) VALUES (?,?,?,?,?,?)').bind(id('evt_'),name,path,JSON.stringify(props),time,'').run();
    }
    return reply();
  } catch { return reply(503); }
}
