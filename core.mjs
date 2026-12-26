// Unsheet backend core. Platform-independent: handle(request, store, env) -> Response.
// store needs: get(key,{type:'json'}) and setJSON(key,value).
// Optional env vars:
//   ANTHROPIC_API_KEY  -> AI organizes updates and answers manager questions (otherwise a simple rule-based fallback is used)
//   ANTHROPIC_MODEL    -> default claude-haiku-5-5
//   OPENAI_API_KEY     -> transcribes WhatsApp voice notes (otherwise voice notes get a "please send text" reply)
//   TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN -> needed to download WhatsApp voice notes from Twilio
//   TWILIO_WHATSAPP_FROM -> (optional) sender like whatsapp:+14155238886; with the two vars above, manager messages are also sent on WhatsApp
//   WEBHOOK_SECRET     -> if set, the WhatsApp webhook URL must end with ?key=<secret>
let ENV = {};
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const rid = (n = 12) => Array.from(crypto.getRandomValues(new Uint8Array(n))).map(b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
const normPhone = (p) => {
  let d = String(p || '').replace(/[^\d]/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('0')) d = '962' + d.slice(1);
  if (d.length === 9 && d.startsWith('7')) d = '962' + d;
  return d;
};

// ---------- parsing ----------
const num = (s) => Number(String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/,/g, ''));
function ruleParse(text) {
  const t = String(text || '');
  const low = t.toLowerCase();
  let category = 'other';
  if (/صيانة|خربان|عطل|مكسور|مش شغال|ما بشتغل|فنّي|فني|repair|broken|fix/.test(low)) category = 'repairs';
  else if (/نقص|خلص|قرب|ضل|ناقص|قليل|مخزون|low|out of|left|running out|stock/.test(low)) category = 'stock';
  else if (/بعت|مبيع|كاش|فاتورة|sold|sales|cash|invoice|revenue/.test(low)) category = 'sales';
  let cash = null;
  const m = t.match(/(?:كاش|الكاش|cash|إجمالي|اجمالي|total|jd|jod)[^\d٠-٩]{0,12}([\d٠-٩][\d٠-٩,.]*)/i) || t.match(/([\d٠-٩][\d٠-٩,.]*)\s*(?:دينار|jd|jod)/i);
  if (m) { const v = num(m[1]); if (!Number.isNaN(v)) cash = v; }
  const title = { sales: ['Sales', 'مبيعات'], stock: ['Low stock', 'نقص مخزون'], repairs: ['Repair request', 'طلب صيانة'], other: ['Update', 'تحديث'] }[category];
  return { category, cash, title_en: title[0], title_ar: title[1], summary: t.trim().slice(0, 400) };
}

async function claude(system, user, max = 600) {
  const key = ENV.ANTHROPIC_API_KEY;
  if (!key) return null;
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: ENV.ANTHROPIC_MODEL || 'claude-haiku-5-5', max_tokens: max, system, messages: [{ role: 'user', content: user }] })
    });
    if (!r.ok) return null;
    const j = await r.json();
    return j.content?.map(c => c.text || '').join('').trim() || null;
  } catch { return null; }
}

async function aiParse(text) {
  const out = await claude(
    'You organize short shop updates written or spoken in Jordanian Arabic or English by an employee. Reply with ONLY a JSON object: {"category":"sales|stock|repairs|other","title_en":"...","title_ar":"...","cash":number|null,"summary":"one short sentence in the same language as the input"}. cash is money in JD if mentioned, else null. Never invent numbers.',
    text, 300);
  if (!out) return null;
  try {
    const j = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1));
    if (!['sales', 'stock', 'repairs', 'other'].includes(j.category)) return null;
    return { category: j.category, cash: typeof j.cash === 'number' ? j.cash : null, title_en: String(j.title_en || '').slice(0, 60), title_ar: String(j.title_ar || '').slice(0, 60), summary: String(j.summary || text).slice(0, 400) };
  } catch { return null; }
}

async function addUpdate(s, user, text, source) {
  const parsed = (await aiParse(text)) || ruleParse(text);
  const list = (await s.get('upd:' + user.team, { type: 'json' })) || [];
  const u = { id: rid(8), at: Date.now(), by: user.name, byRole: user.role, source, raw: String(text).slice(0, 1000), status: 'pending', ...parsed };
  list.unshift(u);
  await s.setJSON('upd:' + user.team, list.slice(0, 500));
  return u;
}

// ---------- briefing / ask ----------
const dayStart = () => { const d = new Date(Date.now() + 3 * 3600e3); d.setUTCHours(0, 0, 0, 0); return d.getTime() - 3 * 3600e3; };
function stats(list) {
  const t0 = dayStart();
  const sum = (from) => list.filter(u => u.at >= from && u.cash).reduce((a, u) => a + u.cash, 0);
  return { today: sum(t0), week: sum(t0 - 6 * 864e5), month: sum(t0 - 29 * 864e5), count: list.filter(u => u.at >= t0).length, pending: list.filter(u => u.status === 'pending').length, low: list.filter(u => u.category === 'stock' && u.at >= t0 - 864e5).map(u => u.summary), repairs: list.filter(u => u.category === 'repairs' && u.status !== 'done').slice(0, 3).map(u => u.summary) };
}
function briefing(list, lang, name = '') {
  const s = stats(list);
  if (!list.length) return lang === 'ar' ? 'ما في تحديثات لسا اليوم. لما فريقك يبعت تحديثات رح تسمع الملخص هون.' : 'No updates yet today. Once your team sends updates, your briefing will appear here.';
  if (lang === 'ar') return `صباح الخير${name ? ' يا ' + name : ''}. اليوم وصلك ${s.count} تحديثات، ومبيعات مسجّلة ${s.today} دينار. ${s.low.length ? 'نقص بالمخزون: ' + s.low.slice(0, 2).join('، ') + '. ' : 'ما في نقص بالمخزون. '}${s.repairs.length ? 'صيانة مفتوحة: ' + s.repairs[0] + '. ' : ''}${s.pending ? s.pending + ' تحديثات بانتظار مراجعتك.' : 'كل التحديثات مؤكدة.'}`;
  return `Good morning${name ? ' ' + name : ''}. You received ${s.count} updates today with JD ${s.today} in recorded sales. ${s.low.length ? 'Low stock: ' + s.low.slice(0, 2).join('; ') + '. ' : 'No stock issues. '}${s.repairs.length ? 'Open repair: ' + s.repairs[0] + '. ' : ''}${s.pending ? s.pending + ' updates waiting for your review.' : 'Everything is confirmed.'}`;
}
async function ask(list, q, lang) {
  const ctx = JSON.stringify(list.slice(0, 60).map(u => ({ at: new Date(u.at).toISOString(), by: u.by, category: u.category, cash: u.cash, text: u.summary, status: u.status })));
  const ai = await claude(`You are the assistant of a shop manager. Answer ONLY from the updates JSON provided. If the answer is not there, say you do not have that information. Be short (2 sentences max). Reply in ${lang === 'ar' ? 'Jordanian Arabic' : 'English'}. Currency is JD (dinar).`, `Updates:\n${ctx}\n\nQuestion: ${q}`, 300);
  if (ai) return { answer: ai, ai: true };
  const s = stats(list), l = q.toLowerCase();
  let a;
  if (!list.length) a = lang === 'ar' ? 'ما في تحديثات مسجّلة لسا.' : 'There are no updates recorded yet.';
  else if (/sale|مبيع|كاش|كيف/.test(l)) a = lang === 'ar' ? `مبيعات اليوم ${s.today} دينار، والأسبوع ${s.week} دينار.` : `Sales today JD ${s.today}, this week JD ${s.week}.`;
  else if (/stock|low|مخزون|ناقص|نقص|شو/.test(l)) a = s.low.length ? s.low.slice(0, 3).join(' | ') : (lang === 'ar' ? 'ما في نقص مسجّل.' : 'No low stock reported.');
  else if (/repair|صيانة|fix|خربان/.test(l)) a = s.repairs.length ? s.repairs.join(' | ') : (lang === 'ar' ? 'ما في طلبات صيانة.' : 'No repair requests.');
  else a = briefing(list, lang);
  return { answer: a, ai: false };
}

// ---------- WhatsApp (Twilio) ----------
const twiml = (msg) => new Response(`<?xml version="1.0" encoding="UTF-8"?><Response><Message>${String(msg).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]))}</Message></Response>`, { headers: { 'content-type': 'text/xml; charset=utf-8' } });
async function transcribe(url, type) {
  if (!ENV.OPENAI_API_KEY) return null;
  try {
    const sid = ENV.TWILIO_ACCOUNT_SID, tok = ENV.TWILIO_AUTH_TOKEN;
    const r = await fetch(url, { headers: sid && tok ? { authorization: 'Basic ' + btoa(sid + ':' + tok) } : {}, redirect: 'follow' });
    if (!r.ok) return null;
    const fd = new FormData();
    fd.append('file', new File([await r.arrayBuffer()], 'voice.' + (type?.includes('mpeg') ? 'mp3' : 'ogg'), { type: type || 'audio/ogg' }));
    fd.append('model', 'whisper-1');
    fd.append('language', 'ar');
    const t = await fetch('https://api.openai.com/v1/audio/transcriptions', { method: 'POST', headers: { authorization: 'Bearer ' + ENV.OPENAI_API_KEY }, body: fd });
    if (!t.ok) return null;
    return (await t.json()).text || null;
  } catch { return null; }
}
async function whatsapp(req, s, url) {
  if (ENV.WEBHOOK_SECRET && url.searchParams.get('key') !== ENV.WEBHOOK_SECRET) return new Response('forbidden', { status: 403 });
  const f = await req.formData();
  const from = normPhone(String(f.get('From') || '').replace('whatsapp:', ''));
  const tok = await s.get('phone:' + from, { type: 'json' });
  if (!tok) return twiml('هاد الرقم مش مسجّل بـ Unsheet. سجّل دخول من التطبيق بنفس الرقم أول.\nThis number is not registered in Unsheet. Sign in from the app with this number first.');
  const user = await s.get('user:' + tok, { type: 'json' });
  let text = String(f.get('Body') || '').trim();
  const media = Number(f.get('NumMedia') || 0);
  if (!text && media > 0 && String(f.get('MediaContentType0') || '').startsWith('audio')) {
    text = await transcribe(String(f.get('MediaUrl0')), String(f.get('MediaContentType0')));
    if (!text) return twiml('وصلتني رسالتك الصوتية بس ما قدرت أفرّغها حالياً. ابعتها كتابة من فضلك.\nI got your voice note but cannot transcribe it right now. Please send text.');
  }
  if (!text) return twiml('ابعت تحديثك كتابة أو برسالة صوتية.\nSend your update as text or a voice note.');
  if (user.role === 'manager') {
    const list = (await s.get('upd:' + user.team, { type: 'json' })) || [];
    const lang = /[\u0600-\u06FF]/.test(text) ? 'ar' : 'en';
    return twiml((await ask(list, text, lang)).answer);
  }
  const u = await addUpdate(s, user, text, 'whatsapp');
  return twiml(`تم ✅ وصل للمدير: ${u.title_ar}${u.cash ? ' · ' + u.cash + ' دينار' : ''}\nReceived ✅ ${u.title_en}`);
}

// ---------- team roster + messages ----------
async function upsertRoster(s, team, name, phone) {
  const r = (await s.get('roster:' + team, { type: 'json' })) || [];
  const i = r.findIndex(x => x.phone === phone);
  if (i >= 0) r[i].name = name || r[i].name; else r.push({ name, phone, at: Date.now() });
  await s.setJSON('roster:' + team, r);
}
async function sendWhatsApp(phone, text) {
  const { TWILIO_ACCOUNT_SID: sid, TWILIO_AUTH_TOKEN: tok, TWILIO_WHATSAPP_FROM: from } = ENV;
  if (!sid || !tok || !from) return false;
  try {
    const r = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: 'POST',
      headers: { authorization: 'Basic ' + btoa(sid + ':' + tok), 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ From: from.startsWith('whatsapp:') ? from : 'whatsapp:' + from, To: 'whatsapp:+' + phone, Body: text })
    });
    return r.ok;
  } catch { return false; }
}

// ---------- router ----------
export async function handle(req, s, env = {}) {
  ENV = env;
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/?/, '').replace(/\/$/, '');
  try {
    if (path === 'whatsapp' && req.method === 'POST') return await whatsapp(req, s, url);
    if (path === 'health') return json({ ok: true, ai: !!ENV.ANTHROPIC_API_KEY, voice: !!ENV.OPENAI_API_KEY });

    if (path === 'login' && req.method === 'POST') {
      const b = await req.json();
      const name = String(b.name || '').trim().slice(0, 60), phone = normPhone(b.phone), role = b.role === 'manager' ? 'manager' : 'employee';
      if (!name || phone.length < 10) return json({ error: 'bad_input' }, 400);
      let team = String(b.team || '').trim().toLowerCase();
      if (!team) {
        // no code typed: reuse the team this phone already belongs to, or the manager's invite
        const t0 = await s.get('phone:' + phone, { type: 'json' });
        const u0 = t0 && (await s.get('user:' + t0, { type: 'json' }));
        if (u0 && u0.role === role) team = u0.team;
        else if (role === 'employee') {
          const inv = await s.get('invite:' + phone, { type: 'json' });
          if (!inv) return json({ error: 'not_invited' }, 404);
          team = inv.team;
        }
      }
      if (role === 'manager' && !team) { team = rid(5); await s.setJSON('team:' + team, { code: team, owner: phone, at: Date.now() }); }
      else if (!(await s.get('team:' + team, { type: 'json' }))) return json({ error: 'team_not_found' }, 404);
      let token = await s.get('phone:' + phone, { type: 'json' });
      const existing = token && (await s.get('user:' + token, { type: 'json' }));
      if (existing && (existing.team !== team || existing.role !== role)) token = null;
      if (!token) token = rid(24);
      const user = { name, phone, role, team, at: Date.now() };
      await s.setJSON('user:' + token, user);
      await s.setJSON('phone:' + phone, token);
      if (role === 'employee') await upsertRoster(s, team, name, phone);
      return json({ token, user });
    }

    const auth = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
    const user = auth && (await s.get('user:' + auth, { type: 'json' }));
    if (!user) return json({ error: 'unauthorized' }, 401);
    const list = (await s.get('upd:' + user.team, { type: 'json' })) || [];

    if (path === 'employees' && user.role === 'manager') {
      const roster = (await s.get('roster:' + user.team, { type: 'json' })) || [];
      if (req.method === 'POST') {
        const b = await req.json();
        const name = String(b.name || '').trim().slice(0, 60), phone = normPhone(b.phone);
        if (!name || phone.length < 10) return json({ error: 'bad_input' }, 400);
        await upsertRoster(s, user.team, name, phone);
        await s.setJSON('invite:' + phone, { team: user.team, name });
      }
      const r2 = (await s.get('roster:' + user.team, { type: 'json' })) || roster;
      const out = [];
      for (const e of r2) {
        const tk = await s.get('phone:' + e.phone, { type: 'json' });
        const u = tk && (await s.get('user:' + tk, { type: 'json' }));
        out.push({ ...e, joined: !!(u && u.team === user.team && u.role === 'employee') });
      }
      return json({ employees: out });
    }
    if (path === 'employees/remove' && req.method === 'POST' && user.role === 'manager') {
      const phone = normPhone((await req.json()).phone);
      const roster = (await s.get('roster:' + user.team, { type: 'json' })) || [];
      await s.setJSON('roster:' + user.team, roster.filter(e => e.phone !== phone));
      const inv = await s.get('invite:' + phone, { type: 'json' });
      if (inv && inv.team === user.team) await s.setJSON('invite:' + phone, null);
      const tk = await s.get('phone:' + phone, { type: 'json' });
      const eu = tk && (await s.get('user:' + tk, { type: 'json' }));
      if (eu && eu.team === user.team && eu.role === 'employee') { await s.setJSON('user:' + tk, null); await s.setJSON('phone:' + phone, null); }
      return json({ ok: true });
    }
    if (path === 'messages') {
      const all = (await s.get('msg:' + user.team, { type: 'json' })) || [];
      if (req.method === 'POST' && user.role === 'manager') {
        const b = await req.json();
        const text = String(b.text || '').trim().slice(0, 500);
        if (!text) return json({ error: 'empty' }, 400);
        const roster = (await s.get('roster:' + user.team, { type: 'json' })) || [];
        const to = b.to === 'all' ? 'all' : normPhone(b.to);
        const targets = to === 'all' ? roster : roster.filter(e => e.phone === to);
        if (!targets.length) return json({ error: 'no_recipient' }, 400);
        const m = { id: rid(8), to, toName: to === 'all' ? null : targets[0].name, from: user.name, text, at: Date.now() };
        all.unshift(m);
        await s.setJSON('msg:' + user.team, all.slice(0, 200));
        let wa = 0;
        for (const e of targets) if (await sendWhatsApp(e.phone, `${user.name}: ${text}`)) wa++;
        return json({ message: m, whatsapp: wa });
      }
      const mine = user.role === 'manager' ? all : all.filter(m => m.to === 'all' || m.to === user.phone);
      return json({ messages: mine });
    }
    if (path === 'me') return json({ user });
    if (path === 'updates' && req.method === 'GET') {
      const mine = user.role === 'manager' ? list : list.filter(u => u.by === user.name);
      return json({ updates: mine, stats: user.role === 'manager' ? stats(list) : undefined });
    }
    if (path === 'updates' && req.method === 'POST') {
      const b = await req.json();
      const text = String(b.text || '').trim();
      if (!text) return json({ error: 'empty' }, 400);
      return json({ update: await addUpdate(s, user, text, b.source === 'voice' ? 'voice' : 'text') });
    }
    const conf = path.match(/^updates\/([a-z0-9]+)\/confirm$/);
    if (conf && req.method === 'POST' && user.role === 'manager') {
      const u = list.find(x => x.id === conf[1]); if (u) { u.status = 'confirmed'; await s.setJSON('upd:' + user.team, list); }
      return json({ ok: !!u });
    }
    if (path === 'ask' && req.method === 'POST' && user.role === 'manager') {
      const b = await req.json();
      return json(await ask(list, String(b.q || '').slice(0, 300), b.lang === 'ar' ? 'ar' : 'en'));
    }
    if (path === 'briefing' && user.role === 'manager') return json({ text: briefing(list, url.searchParams.get('lang') === 'ar' ? 'ar' : 'en', user.name) });
    return json({ error: 'not_found' }, 404);
  } catch (e) {
    return json({ error: 'server', message: String(e && e.message || e) }, 500);
  }
}
