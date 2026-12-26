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
function briefing(list, lang, name = '', roster = []) {
  const s = stats(list);
  const top = insights(list, roster).insights[0];
  const extra = top ? (lang === 'ar' ? ' تنبيه مهم: ' + top.title_ar + '.' : ' Heads up: ' + top.title_en + '.') : '';
  if (!list.length) return lang === 'ar' ? 'ما في تحديثات لسا اليوم. لما فريقك يبعت تحديثات رح تسمع الملخص هون.' : 'No updates yet today. Once your team sends updates, your briefing will appear here.';
  if (lang === 'ar') return `صباح الخير${name ? ' يا ' + name : ''}. اليوم وصلك ${s.count} تحديثات، ومبيعات مسجّلة ${s.today} دينار. ${s.low.length ? 'نقص بالمخزون: ' + s.low.slice(0, 2).join('، ') + '. ' : 'ما في نقص بالمخزون. '}${s.repairs.length ? 'صيانة مفتوحة: ' + s.repairs[0] + '. ' : ''}${s.pending ? s.pending + ' تحديثات بانتظار مراجعتك.' : 'كل التحديثات مؤكدة.'}${extra}`;
  return `Good morning${name ? ' ' + name : ''}. You received ${s.count} updates today with JD ${s.today} in recorded sales. ${s.low.length ? 'Low stock: ' + s.low.slice(0, 2).join('; ') + '. ' : 'No stock issues. '}${s.repairs.length ? 'Open repair: ' + s.repairs[0] + '. ' : ''}${s.pending ? s.pending + ' updates waiting for your review.' : 'Everything is confirmed.'}${extra}`;
}

// ---------- investigator: finds odd things in the numbers without being asked ----------
function series7(list) {
  const t0 = dayStart(), out = [];
  for (let i = 6; i >= 0; i--) {
    const a = t0 - i * 864e5, b = a + 864e5;
    out.push({ at: a, v: list.filter(u => u.at >= a && u.at < b && u.cash).reduce((x, u) => x + u.cash, 0) });
  }
  return out;
}
function insights(list, roster = []) {
  const t0 = dayStart(), out = [];
  const add = (o) => out.push(o);
  const sales = list.filter(u => u.cash > 0);
  const todays = sales.filter(u => u.at >= t0);
  // 1) sales today far below the usual daily total
  const days = series7(list).slice(0, 6).map(d => d.v).filter(v => v > 0);
  const today = todays.reduce((x, u) => x + u.cash, 0);
  const hrNow = new Date(Date.now() + 3 * 3600e3).getUTCHours(); // Amman time; too early in the day a low total means nothing
  if (days.length >= 2 && hrNow >= 14) {
    const avg = days.reduce((a, b) => a + b, 0) / days.length;
    if (today < avg * 0.7) {
      const pct = Math.round((1 - today / avg) * 100);
      add({ id: 'drop', kind: 'sales_drop', sev: 'high',
        title_en: `Sales are ${pct}% below your usual day`, title_ar: `المبيعات أقل ${pct}% من يومك المعتاد`,
        why_en: `Today JD ${Math.round(today)} vs a usual JD ${Math.round(avg)} (average of the last ${days.length} days with sales). ${todays.length ? 'Updates received today: ' + todays.length + '.' : 'No sales update has arrived today yet.'}`,
        why_ar: `اليوم ${Math.round(today)} دينار مقابل ${Math.round(avg)} دينار بالمعتاد (متوسط آخر ${days.length} أيام فيها مبيعات). ${todays.length ? 'التحديثات اللي وصلت اليوم: ' + todays.length + '.' : 'لسا ما وصل أي تحديث مبيعات اليوم.'}` });
    }
  }
  // 2) possible duplicate invoice: same person, same amount, within 24h
  const seen = new Map();
  for (const u of sales) {
    const k = u.by + '|' + u.cash, prev = seen.get(k);
    if (prev && Math.abs(prev.at - u.at) < 864e5 && !out.some(o => o.id === 'dup' + k)) {
      add({ id: 'dup' + k, kind: 'duplicate', sev: 'medium',
        title_en: `Possible duplicate: ${u.by} reported JD ${u.cash} twice`, title_ar: `احتمال تكرار: ${u.by} بلّغ عن ${u.cash} دينار مرتين`,
        why_en: `Two updates from ${u.by} with the same amount within 24 hours. If it is not a repeat sale, one of them may be double counted.`,
        why_ar: `تحديثين من ${u.by} بنفس المبلغ خلال 24 ساعة. إذا مش عملية بيع مكررة، ممكن واحد منهم انحسب مرتين.` });
    }
    seen.set(k, u);
  }
  // 3) an employee whose amounts today differ a lot from their usual
  const byEmp = {};
  for (const u of sales) (byEmp[u.by] ||= []).push(u);
  for (const [name, arr] of Object.entries(byEmp)) {
    const hist = arr.filter(u => u.at < t0), tod = arr.filter(u => u.at >= t0);
    if (hist.length >= 3 && tod.length) {
      const h = hist.reduce((a, u) => a + u.cash, 0) / hist.length, t = tod.reduce((a, u) => a + u.cash, 0) / tod.length;
      if (t > h * 1.8 || t < h * 0.4) add({ id: 'emp' + name, kind: 'employee_diff', sev: 'medium',
        title_en: `${name}'s numbers look different from usual`, title_ar: `أرقام ${name} مختلفة عن العادة`,
        why_en: `Average entry today JD ${Math.round(t)} vs usual JD ${Math.round(h)} (${hist.length} earlier entries).`,
        why_ar: `متوسط التحديث اليوم ${Math.round(t)} دينار مقابل ${Math.round(h)} دينار بالمعتاد (${hist.length} تحديثات سابقة).` });
    }
  }
  // 4) the same stock problem keeps coming back
  const stock = list.filter(u => u.category === 'stock' && u.at >= t0 - 2 * 864e5);
  if (stock.length >= 2) add({ id: 'stock', kind: 'stock_repeat', sev: 'medium',
    title_en: `${stock.length} stock warnings in 3 days`, title_ar: `${stock.length} تنبيهات مخزون بآخر 3 أيام`,
    why_en: 'Latest: ' + stock.slice(0, 2).map(u => u.summary).join(' | '), why_ar: 'آخرها: ' + stock.slice(0, 2).map(u => u.summary).join(' | ') });
  // 5) repair requests nobody handled for a day
  const rep = list.filter(u => u.category === 'repairs' && u.status === 'pending' && u.at < Date.now() - 864e5);
  if (rep.length) add({ id: 'repair', kind: 'repair_open', sev: 'medium',
    title_en: `${rep.length} repair request${rep.length > 1 ? 's' : ''} open for over a day`, title_ar: `${rep.length} طلب صيانة مفتوح من أكتر من يوم`,
    why_en: rep[0].summary, why_ar: rep[0].summary });
  const order = { high: 0, medium: 1, low: 2 };
  out.sort((a, b) => order[a.sev] - order[b.sev]);
  const silent = roster.filter(e => !list.some(u => u.at >= t0 && u.by === e.name));
  const byE = Object.entries(byEmp).map(([name, a]) => ({ name, total: a.filter(u => u.at >= t0 - 6 * 864e5).reduce((x, u) => x + u.cash, 0) })).filter(e => e.total > 0).sort((a, b) => b.total - a.total);
  const byCat = {};
  for (const u of list.filter(u => u.at >= t0 - 6 * 864e5)) byCat[u.category] = (byCat[u.category] || 0) + 1;
  return { insights: out.slice(0, 6), silent, series: series7(list), byEmp: byE.slice(0, 5), byCat };
}

async function ask(list, q, lang, roster = []) {
  const ins = insights(list, roster);
  const wantsChart = /sale|مبيع|كاش|ليش|why|نازل|trend|اسبوع|أسبوع|week/i.test(q);
  const chart = wantsChart ? ins.series : undefined;
  const ctx = JSON.stringify(list.slice(0, 60).map(u => ({ at: new Date(u.at).toISOString(), by: u.by, category: u.category, cash: u.cash, text: u.summary, status: u.status })));
  const ai = await claude(`You are the assistant of a shop manager. Answer ONLY from the updates JSON provided. If the answer is not there, say you do not have that information. Be short (2 sentences max). Reply in ${lang === 'ar' ? 'Jordanian Arabic' : 'English'}. Currency is JD (dinar).`, `Updates:\n${ctx}\n\nAutomatic findings (the investigator):\n${JSON.stringify(ins.insights.map(i => ({ title: i.title_en, why: i.why_en })))}\n\nQuestion: ${q}`, 300);
  if (ai) return { answer: ai, ai: true, chart };
  const s = stats(list), l = q.toLowerCase();
  let a;
  if (!list.length) a = lang === 'ar' ? 'ما في تحديثات مسجّلة لسا.' : 'There are no updates recorded yet.';
  else if (/why|ليش|لماذا|نازل|انخفض/.test(l) && ins.insights.length) a = (lang === 'ar' ? ins.insights[0].title_ar + '. ' + ins.insights[0].why_ar : ins.insights[0].title_en + '. ' + ins.insights[0].why_en);
  else if (/sale|مبيع|كاش|كيف/.test(l)) a = lang === 'ar' ? `مبيعات اليوم ${s.today} دينار، والأسبوع ${s.week} دينار.` : `Sales today JD ${s.today}, this week JD ${s.week}.`;
  else if (/stock|low|مخزون|ناقص|نقص|شو/.test(l)) a = s.low.length ? s.low.slice(0, 3).join(' | ') : (lang === 'ar' ? 'ما في نقص مسجّل.' : 'No low stock reported.');
  else if (/repair|صيانة|fix|خربان/.test(l)) a = s.repairs.length ? s.repairs.join(' | ') : (lang === 'ar' ? 'ما في طلبات صيانة.' : 'No repair requests.');
  else a = briefing(list, lang);
  return { answer: a, ai: false, chart };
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


// ---------- demo data (manager can load / clear sample updates) ----------
function demoData() {
  const base0 = dayStart(), now = Date.now(), out = [];
  const people = [['Rana', 230], ['Omar', 150], ['Lina', 85]];
  const mk = (d, h, by, over) => ({ id: rid(8), at: Math.min(base0 - d * 864e5 + h * 36e5, now - (out.length + 1) * 6e4), by, byRole: 'employee', source: out.length % 3 === 0 ? 'voice' : 'text', status: 'confirmed', demo: true, ...over });
  for (let d = 13; d >= 0; d--) {
    people.forEach(([by, avg], i) => {
      const wobble = 0.8 + (((d * 7 + i * 3) % 9) / 20);
      const cash = Math.round(avg * wobble * (d === 0 ? 0.55 : 1) / 5) * 5;
      const ar = (d + i) % 2 === 1;
      out.push(mk(d, 11 + i * 3, by, { category: 'sales', cash, title_en: 'Sales', title_ar: 'مبيعات', summary: ar ? 'بعت قهوة وحليب' : 'Sold coffee and milk' }));
    });
  }
  out.push(mk(0, 15, 'Omar', { category: 'stock', cash: null, title_en: 'Low stock', title_ar: 'نقص مخزون', summary: 'الحليب قرّب يخلص، ضل 6 علب بس' }));
  out.push(mk(1, 17, 'Lina', { category: 'repairs', cash: null, status: 'pending', title_en: 'Repair request', title_ar: 'طلب صيانة', summary: 'The small fridge is noisy and needs a technician' }));
  return out.sort((a, b) => b.at - a.at);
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
    if (path === 'demo' && req.method === 'POST' && user.role === 'manager') {
      const b = await req.json().catch(() => ({}));
      const keep = list.filter(u => !u.demo);
      const next = b.clear ? keep : [...demoData(), ...keep].sort((x, y) => y.at - x.at).slice(0, 500);
      await s.setJSON('upd:' + user.team, next);
      return json({ ok: true, count: next.length });
    }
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
      return json(await ask(list, String(b.q || '').slice(0, 300), b.lang === 'ar' ? 'ar' : 'en', (await s.get('roster:' + user.team, { type: 'json' })) || []));
    }
    if (path === 'briefing' && user.role === 'manager') return json({ text: briefing(list, url.searchParams.get('lang') === 'ar' ? 'ar' : 'en', user.name, (await s.get('roster:' + user.team, { type: 'json' })) || []) });
    if (path === 'insights' && user.role === 'manager') return json(insights(list, (await s.get('roster:' + user.team, { type: 'json' })) || []));
    return json({ error: 'not_found' }, 404);
  } catch (e) {
    return json({ error: 'server', message: String(e && e.message || e) }, 500);
  }
}
