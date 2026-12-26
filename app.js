(function(){
'use strict';
var IC={
back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',fwd:'<path d="M9 6l6 6-6 6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',list:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
bell:'<path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
check:'<path d="M5 12l5 5 9-10"/>',send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M8 5v14M16 5v14"/>',
phone:'<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/>',
alert:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/>',
wifioff:'<path d="M2 2l20 20M8.5 16.4a5 5 0 017 0M2 8.8a15 15 0 014.2-2.7M10.7 5.1A15 15 0 0122 8.8M5 12.6a10 10 0 015.2-2.6M16.9 11.2a10 10 0 012.1 1.4M12 20h.01"/>',
refresh:'<path d="M21 12a9 9 0 11-3-6.7L21 8"/><path d="M21 3v5h-5"/>',inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.5-6.9A2 2 0 0016.8 4H7.2a2 2 0 00-1.7 1.1z"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',store:'<path d="M3 9l1-5h16l1 5"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/>'};
function ic(n,c){return '<svg class="icon '+(c||'')+'" viewBox="0 0 24 24">'+IC[n]+'</svg>';}

var TX={
en:{
 f1:'Understands voice',f1d:'Jordanian Arabic voice notes',f2:'Investigates',f2d:'Finds the problem by itself',f3:'Calls you',f3d:'When it really matters',tag:'Run your business without spreadsheets',pick:'Who is signing in?',mgr:'Manager',mgrd:'See the dashboard, ask the AI, get a briefing',emp:'Employee',empd:'Send updates by voice or text',
 demo:'Demo app. Transcription, AI, WhatsApp, SMS codes and calls are simulated. No real data is collected.',
 signin:'Sign in',phone:'Your phone number',phoneHint:'Demo: enter any number',send:'Send code',simcode:'Simulated code. Type any 6 digits.',
 verify:'Verify code',verifyD:'We "sent" a code to your phone (simulated)',vbtn:'Verify and continue',resend:'Resend in 0:30',
 gm:'Good morning',branches:'3 branches',today:'Today',week:'This week',month:'This month',salesFor:['Sales today','Sales this week','Sales this month'],vs:['vs JD 2,210 yesterday','vs JD 15,010 last week','vs JD 59,800 last month'],
 brief:'Daily voice briefing',briefS:'1 min 20 s · simulated voice',latest:'Latest updates',seeall:'See all',
 home:'Home',activity:'Activity',ask:'Ask AI',reports:'Reports',profile:'Profile',myupd:'My updates',
 all:'All',sales:'Sales',stock:'Stock',repairs:'Repairs',confirmed:'Confirmed',pending:'Pending',
 askTitle:'Ask the AI',askPh:'Ask about your business…',simai:'AI · simulated',
 askHello:'Ask me about sales, stock or repairs. This is a simulated demo of the AI.',
 reportsT:'Reports',week2:'Week',month2:'Month',year:'Year',swe:'Sales vs expenses',expenses:'Expenses',byBranch:'By branch',
 days:['S','M','T','W','T','F','S'],
 brTitle:'Daily voice briefing',hear:"What you'll hear",simvoice:'Simulated voice',callme:'Call me instead (simulated)',calling:'Calling Khaled…',callSim:'Simulated call. No real call is made.',endcall:'End call',
 pts:['Sales are up 12% on yesterday','Milk is low at Weibdeh','3 updates confirmed, 1 pending'],
 lang:'Language',langv:'English',bt:'Briefing time',btv:'8:00 AM',pc:'Phone call briefing',sim:'Simulated',notif:'Notifications',on:'On',emps:'Employees',states:'UI states',signout:'Sign out',
 mrole:'Manager · 3 branches',erole:'Cashier · Abdoun',emgr:'Manager: Khaled',onlyown:'You only see your own updates. Reports are for managers.',wa:'Send by WhatsApp',rem:'End-of-day reminder',remv:'6:00 PM',
 eg:'Good morning, Rana',egs:'Abdoun branch · Cashier',whatHappened:'What happened at the shop today?',whatD:'Say it or type it in your own words. The AI will organize it for your manager.',rec:'Record an update',orwa:'Or send it on WhatsApp (simulated)',
 yourtoday:'Your updates today',aiNote:'The AI organized your updates: 3 sales, 1 stock issue',
 newUpd:'New update',recording:'Recording your voice…',simtr:'Simulated transcription',heard:'What we heard',
 tr:'I sold 14 coffee boxes today and the cash is JD 222. Also the milk is almost out, only 6 boxes left.',stopr:'Stop and review',cancel:'Cancel',
 review:'Review before sending',aiOrg:'The AI organized your words like this',type:'Type',typev:'Sales + low stock',product:'Product',productv:'Coffee (14 boxes)',cash:'Cash',cashv:'JD 222',stockL:'Stock',stockv:'Milk: 6 boxes left',branch:'Branch',branchv:'Abdoun',
 revNote:'If something is wrong, record again. Your manager sees it after you confirm.',confirm:'Confirm and send to manager',again:'Record again',sentToast:'Sent to your manager (demo)',
 morning:'Morning sales',lowstock:'Low stock',repair:'Repair request',evening:'Evening sales',yesterday:'Yesterday',
 loading:'Loading',loadingD:'Skeleton lines while data loads',empty:'No updates yet',emptyD:'Updates from your team will show here',err:"Couldn't load",errD:'Check your connection and try again',retry:'Try again',offline:'Offline',offD:'Your updates are saved and will send later',
 branchesN:['Abdoun','Weibdeh','Sweifieh'],jd:'JD ',
 ans:{sales:'Today sales are JD 2,480, up 12% on yesterday. Abdoun leads with JD 1,120.',stock:'Milk is low at Weibdeh (6 boxes). Coffee at Abdoun is fine.',repair:'One repair request: the small fridge at Sweifieh is noisy and needs a technician.',def:'In the real app, I answer from your team\'s updates. Try: sales, stock or repairs.'},
 sug:['How were sales today?','What is low in stock?','Any repairs?']
},
ar:{
 f1:'بيفهم صوتك',f1d:'ملاحظات صوتية باللهجة الأردنية',f2:'بيحقّق لحاله',f2d:'بيلاقي المشكلة قبلك',f3:'بيتصل فيك',f3d:'بس لما يكون الموضوع مهم',tag:'شغّل شغلك بدون جداول إكسل',pick:'مين عم يسجّل دخول؟',mgr:'مدير',mgrd:'شوف اللوحة، اسأل الذكاء الاصطناعي، واسمع الملخص',emp:'موظف',empd:'ابعت تحديثاتك بصوتك أو بالكتابة',
 demo:'نسخة تجريبية. التفريغ والذكاء الاصطناعي والواتساب ورمز الدخول والمكالمات كلها محاكاة. ما بنجمع أي بيانات حقيقية.',
 signin:'تسجيل الدخول',phone:'رقم تلفونك',phoneHint:'تجريبي: اكتب أي رقم',send:'ابعت الرمز',simcode:'رمز تجريبي. اكتب أي 6 أرقام.',
 verify:'تأكيد الرمز',verifyD:'"بعتنا" رمز لتلفونك (محاكاة)',vbtn:'تأكيد وكمّل',resend:'إعادة الإرسال بعد 0:30',
 gm:'صباح الخير',branches:'3 فروع',today:'اليوم',week:'هالأسبوع',month:'هالشهر',salesFor:['مبيعات اليوم','مبيعات الأسبوع','مبيعات الشهر'],vs:['مقارنة بـ 2,210 دينار أمس','مقارنة بـ 15,010 دينار الأسبوع الماضي','مقارنة بـ 59,800 دينار الشهر الماضي'],
 brief:'الملخص الصوتي اليومي',briefS:'دقيقة و20 ثانية · صوت تجريبي',latest:'آخر التحديثات',seeall:'شوف الكل',
 home:'الرئيسية',activity:'النشاط',ask:'اسأل',reports:'التقارير',profile:'حسابي',myupd:'تحديثاتي',
 all:'الكل',sales:'مبيعات',stock:'مخزون',repairs:'صيانة',confirmed:'مؤكّد',pending:'قيد المراجعة',
 askTitle:'اسأل الذكاء الاصطناعي',askPh:'اسأل عن شغلك…',simai:'ذكاء اصطناعي · تجريبي',
 askHello:'اسألني عن المبيعات أو المخزون أو الصيانة. هاد عرض تجريبي للذكاء الاصطناعي.',
 reportsT:'التقارير',week2:'أسبوع',month2:'شهر',year:'سنة',swe:'المبيعات والمصاريف',expenses:'مصاريف',byBranch:'حسب الفرع',
 days:['ح','ن','ث','ر','خ','ج','س'],
 brTitle:'الملخص الصوتي اليومي',hear:'شو رح تسمع',simvoice:'صوت تجريبي',callme:'كلّمني بمكالمة (تجريبي)',calling:'عم نتصل بخالد…',callSim:'مكالمة تجريبية. ما في اتصال حقيقي.',endcall:'إنهاء المكالمة',
 pts:['المبيعات أعلى 12% من أمس','الحليب قليل بالويبدة','3 تحديثات مؤكدة وواحد قيد المراجعة'],
 lang:'اللغة',langv:'العربية',bt:'وقت الملخص',btv:'8:00 صباحاً',pc:'ملخص بمكالمة',sim:'تجريبي',notif:'الإشعارات',on:'مفعّلة',emps:'الموظفين',states:'حالات الواجهة',signout:'تسجيل الخروج',
 mrole:'مدير · 3 فروع',erole:'كاشير · عبدون',emgr:'المدير: خالد',onlyown:'بتشوفي تحديثاتك إنتِ بس. التقارير للمدير فقط.',wa:'الإرسال بالواتساب',rem:'تذكير آخر اليوم',remv:'6:00 مساءً',
 eg:'صباح الخير، رنا',egs:'فرع عبدون · كاشير',whatHappened:'شو صار بالمحل اليوم؟',whatD:'احكي أو اكتبي بكلامك العادي، والذكاء الاصطناعي بيرتبه للمدير.',rec:'سجّلي تحديث',orwa:'أو ابعتيه عالواتساب (تجريبي)',
 yourtoday:'تحديثاتك اليوم',aiNote:'الذكاء الاصطناعي رتّب تحديثاتك: 3 مبيعات ونقص مخزون',
 newUpd:'تحديث جديد',recording:'عم بسجّل صوتك…',simtr:'تفريغ تجريبي (محاكاة)',heard:'اللي انكتب من صوتك',
 tr:'بعت اليوم 14 علبة قهوة والكاش 222 دينار، وكمان الحليب قرّب يخلص، ضل 6 علب بس.',stopr:'وقّفي وراجعي',cancel:'إلغاء',
 review:'راجعي قبل الإرسال',aiOrg:'الذكاء الاصطناعي رتّب كلامك هيك',type:'النوع',typev:'مبيعات + نقص مخزون',product:'المنتج',productv:'قهوة (14 علبة)',cash:'الكاش',cashv:'222 دينار',stockL:'المخزون',stockv:'الحليب: ضل 6 علب',branch:'الفرع',branchv:'عبدون',
 revNote:'إذا في شي غلط، سجّلي من جديد. المدير بيشوفه بعد ما تأكّدي.',confirm:'أكّدي وابعتي للمدير',again:'سجّلي من جديد',sentToast:'انبعت للمدير (تجريبي)',
 morning:'مبيعات الصباح',lowstock:'نقص مخزون',repair:'طلب صيانة',evening:'مبيعات المسا',yesterday:'أمس',
 loading:'عم يحمّل',loadingD:'خطوط مؤقتة لحد ما تنزل البيانات',empty:'ما في تحديثات لسا',emptyD:'تحديثات فريقك رح تظهر هون',err:'ما قدرنا نحمّل',errD:'تأكد من الإنترنت وجرّب مرة ثانية',retry:'جرّب مرة ثانية',offline:'ما في إنترنت',offD:'تحديثاتك محفوظة وبتنبعت بعدين',
 branchesN:['عبدون','الويبدة','الصويفية'],jd:'',
 ans:{sales:'مبيعات اليوم 2,480 دينار، أعلى 12% من أمس. عبدون الأولى بـ 1,120 دينار.',stock:'الحليب قليل بالويبدة (6 علب). القهوة بعبدون تمام.',repair:'في طلب صيانة واحد: الثلاجة الصغيرة بالصويفية صوتها عالي ومحتاجة فنّي.',def:'بالتطبيق الحقيقي بجاوب من تحديثات فريقك. جرّب: مبيعات، مخزون أو صيانة.'},
 sug:['كيف كانت المبيعات اليوم؟','شو الناقص بالمخزون؟','في طلبات صيانة؟']
}};
function money(n){var s=n.toLocaleString('en-US');return S.lang==='ar'?s+' دينار':'JD '+s;}

var S={lang:'en',role:null,screen:'welcome',stack:[],pendingRole:null,period:0,filter:'all',chat:[],rec:0,recT:null,playT:null,playing:false,prog:0,updates:[],call:false,toast:''};
try{var sv=JSON.parse(localStorage.getItem('unsheet')||'{}');if(sv.lang)S.lang=sv.lang;if(sv.updates)S.updates=sv.updates;}catch(e){}
function save(){try{localStorage.setItem('unsheet',JSON.stringify({lang:S.lang,updates:S.updates}));}catch(e){}}
function t(k){return TX[S.lang][k];}
var app=document.getElementById('app');

function baseUpdates(){var L=S.lang==='ar';return [
 {k:'morning',c:'sales',d:L?'رنا: بعت 14 علبة قهوة، الكاش 212 دينار':'Rana: sold 14 coffee boxes, cash JD 212',s:'confirmed',day:0,b:0},
 {k:'lowstock',c:'stock',d:L?'عمر: الحليب قارب على الخلاص بالويبدة، ضل 6 علب':'Omar: milk is almost out at Weibdeh, 6 boxes left',s:'pending',day:0,b:1},
 {k:'repair',c:'repairs',d:L?'لينا: الثلاجة الصغيرة صوتها عالي، لازم فنّي':'Lina: the small fridge is noisy, needs a technician',s:'confirmed',day:1,b:2},
 {k:'evening',c:'sales',d:L?'رنا: إجمالي المسا 340 دينار، 29 فاتورة':'Rana: evening total JD 340, 29 invoices',s:'confirmed',day:1,b:0}];}
function allUpdates(){var mine=S.updates.map(function(u){return {k:'newsales',c:'sales',d:u.d[S.lang],ti:u.ti[S.lang],s:'pending',day:0,b:0,mine:1};});return mine.concat(baseUpdates());}
function updCard(u){var title=u.ti||t(u.k)+(u.b!=null&&!u.mine?' · '+t('branchesN')[u.b]:'');return '<div class="card sm upd"><div class="top"><span>'+title+'</span><span class="tag '+(u.s==='confirmed'?'mint':'amber')+'">'+t(u.s)+'</span></div><div class="muted">'+u.d+'</div></div>';}

function tabs(items,cur){return '<nav class="tabbar">'+items.map(function(i){return '<button data-go="'+i[0]+'" class="'+(i[0]===cur?'on':'')+'">'+ic(i[1])+'<span>'+t(i[2])+'</span></button>';}).join('')+'</nav>';}
var MT=[['m_home','home','home'],['m_act','list','activity'],['m_ask','spark','ask'],['m_rep','chart','reports'],['m_pro','user','profile']];
var ET=[['e_home','home','home'],['e_upd','list','myupd'],['e_pro','user','profile']];
function backHdr(title,to){return '<div class="back"><button class="circle" data-go="'+to+'" aria-label="back">'+ic('back','flip')+'</button><h1 style="font-size:22px">'+title+'</h1></div>';}
function langBtn(){return '<button class="lang" data-act="lang">'+(S.lang==='en'?'العربية':'English')+'</button>';}

var V={
welcome:function(){function f(n,a,b){return '<div class="wcard"><span class="wic">'+ic(n)+'</span><span><b>'+t(a)+'</b><span class="small">'+t(b)+'</span></span></div>';}
return '<div class="scroll wl fade"><div class="hero"><div class="row between"><div class="logo">Un<em>sheet</em></div>'+langBtn()+'</div><h2 class="wh">'+t('tag')+'</h2></div><div class="wbody">'+f('mic','f1','f1d')+f('spark','f2','f2d')+f('phone','f3','f3d')+'<div class="spacer"></div><div class="wq">'+t('pick')+'</div>'+
 '<button class="btn primary" data-act="role" data-r="manager">'+t('mgr')+'</button><button class="btn wsec" data-act="role" data-r="employee">'+t('emp')+'</button><div class="wnote">'+t('demo')+'</div></div></div>';},
signin:function(){return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('signin')+' · '+t(S.pendingRole==='manager'?'mgr':'emp'),'welcome')+'<div class="spacer" style="flex:.3"></div><label class="muted">'+t('phone')+'</label><div class="field-in"><span>+962</span><input type="tel" inputmode="numeric" placeholder="7X XXX XXXX" id="ph"></div><div class="muted small">'+t('phoneHint')+'</div><div class="note">'+t('simcode')+'</div><div class="spacer"></div><button class="btn primary" data-go="verify">'+t('send')+'</button></div>';},
verify:function(){var b='';for(var i=0;i<6;i++)b+='<input maxlength="1" inputmode="numeric" class="cd">';return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('verify'),'signin')+'<div class="muted">'+t('verifyD')+'</div><div class="spacer" style="flex:.3"></div><div class="codes">'+b+'</div><div class="muted small" style="text-align:center">'+t('resend')+'</div><div class="note">'+t('simcode')+'</div><div class="spacer"></div><button class="btn primary" data-act="login">'+t('vbtn')+'</button></div>';},

m_home:function(){var sales=[2480,16380,64900][S.period],bars=[60,78,52,90,70,58,100];
 var pills=[0,1,2].map(function(i){return '<button class="pill '+(S.period===i?'on':'')+'" data-act="period" data-i="'+i+'">'+t(['today','week','month'][i])+'</button>';}).join('');
 var up=allUpdates().slice(0,2).map(updCard).join('');
 return '<div class="hero"><div class="row"><div class="avatar">'+(S.lang==='ar'?'خ':'K')+'</div><div class="grow"><div class="h-greet">'+t('gm')+(S.lang==='ar'?'، خالد':', Khaled')+'</div><div class="muted small">'+t('branches')+' · '+t('today')+'</div></div><button class="circle" aria-label="notifications">'+ic('bell')+'</button></div><div class="pills">'+pills+'</div></div>'+
 '<div class="scroll fade"><div class="card dk"><div class="row between"><span class="muted">'+t('salesFor')[S.period]+'</span><span class="tag" style="background:var(--lime)">+12%</span></div><div class="big">'+money(sales)+'</div><div class="muted small">'+t('vs')[S.period]+'</div><div class="bars">'+bars.map(function(h,i){return '<i style="height:'+h+'%" class="'+(i===6?'cur':'')+'"></i>';}).join('')+'</div></div>'+
 '<button class="card ai" data-go="m_brief" style="background:var(--surface);color:#fff;text-align:start"><span class="circle" style="background:var(--lav);border:0;color:var(--forest)">'+ic('play')+'</span><span class="grow"><b>'+t('brief')+'</b><br><span class="muted small" style="color:var(--muted-d)">'+t('briefS')+'</span></span>'+ic('fwd','flip')+'</button>'+
 '<div class="sec"><h2>'+t('latest')+'</h2><button class="link" data-go="m_act">'+t('seeall')+'</button></div>'+up+'</div>'+tabs(MT,'m_home');},
m_act:function(){var f=S.filter,list=allUpdates().filter(function(u){return f==='all'||u.c===f;});
 var ch=['all','sales','stock','repairs'].map(function(k){return '<button class="pill '+(f===k?'on':'')+'" data-act="filter" data-f="'+k+'">'+t(k)+'</button>';}).join('');
 return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('activity')+'</h1><div class="chips">'+ch+'</div>'+list.map(updCard).join('')+'</div>'+tabs(MT,'m_act');},
m_ask:function(){if(!S.chat.length)S.chat=[{ai:1,x:'hello'}];
 var msgs=S.chat.map(function(m){return m.ai?'<div class="bub ai"><small>'+t('simai')+'</small>'+(m.x==='hello'?t('askHello'):m.x)+'</div>':'<div class="bub me">'+m.x+'</div>';}).join('');
 var sug=t('sug').map(function(s,i){return '<button class="pill" data-act="sug" data-i="'+i+'">'+s+'</button>';}).join('');
 return '<div class="scroll fade" id="chat" style="padding-top:56px"><h1 style="font-size:22px">'+t('askTitle')+'</h1>'+msgs+'<div class="chips wrap">'+sug+'</div></div><div class="inputbar"><input id="q" placeholder="'+t('askPh')+'"><button class="send" data-act="sendq" aria-label="send">'+ic('send','flip')+'</button><button class="mic" aria-label="mic" data-act="sug" data-i="0">'+ic('mic')+'</button></div>'+tabs(MT,'m_ask');},
m_rep:function(){var s=[70,88,60,100,84,64,92],e=[40,52,38,56,50,36,48],d=t('days');
 var g=s.map(function(h,i){return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="display:flex;align-items:flex-end;gap:3px;height:100px"><i style="width:12px;height:'+h+'%;background:var(--lime);border-radius:5px"></i><i style="width:12px;height:'+e[i]+'%;background:var(--mint);border-radius:5px"></i></div><span class="muted small">'+d[i]+'</span></div>';}).join('');
 var br=[[6940,230],[5420,180],[4020,132]].map(function(b,i){return '<div><div class="row between small" style="font-weight:500"><span>'+t('branchesN')[i]+'</span><span class="muted">'+money(b[0])+'</span></div><div class="track" style="margin-top:6px"><i style="width:'+(b[1]/2.4)+'%"></i></div></div>';}).join('');
 return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('reportsT')+'</h1><div class="pills light"><button class="pill on" style="background:var(--lime);border:0">'+t('week2')+'</button><button class="pill">'+t('month2')+'</button><button class="pill">'+t('year')+'</button></div>'+
 '<div class="card dk"><b>'+t('swe')+'</b><div class="legend"><span><b style="background:var(--lime)"></b>'+t('sales')+'</span><span><b style="background:var(--mint)"></b>'+t('expenses')+'</span></div><div class="row" style="align-items:flex-end">'+g+'</div></div>'+
 '<div class="grid2"><div class="card sm tile"><span class="muted small">'+t('sales')+'</span><b>'+money(16380)+'</b></div><div class="card sm tile"><span class="muted small">'+t('expenses')+'</span><b>'+money(9210)+'</b></div></div>'+
 '<div class="card"><b>'+t('byBranch')+'</b>'+br+'</div></div>'+tabs(MT,'m_rep');},
m_brief:function(){var hs=[14,26,40,22,52,34,16,44,28,48,20,36,12,30,18,42,24,38,14,28],pts=['chart','alert','check'];
 return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('brTitle'),'m_home')+'<div class="card dk" style="align-items:center;gap:16px"><div class="wave lav '+(S.playing?'live':'')+'">'+hs.map(function(h,i){return '<i class="'+(i<8?'p':'')+'" style="--h:'+h+'px;--d:'+i+'"></i>';}).join('')+'</div><div class="prog" style="width:100%"><i id="pg" style="width:'+S.prog+'%"></i></div><button class="playbtn" data-act="play" aria-label="play">'+ic(S.playing?'pause':'play')+'</button><span class="muted small">'+t('simvoice')+'</span></div>'+
 '<h2>'+t('hear')+'</h2>'+t('pts').map(function(p,i){return '<div class="card sm row" style="flex-direction:row;align-items:center"><span class="circle" style="background:var(--soft);color:var(--surface)">'+ic(pts[i])+'</span><span>'+p+'</span></div>';}).join('')+'<div class="spacer"></div><button class="btn secondary" data-act="call">'+ic('phone')+t('callme')+'</button></div>';},
m_pro:function(){return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('profile')+'</h1><div class="card row" style="flex-direction:row"><div class="avatar" style="width:64px;height:64px">'+(S.lang==='ar'?'خ':'K')+'</div><div><b style="font-size:20px">'+(S.lang==='ar'?'خالد الحداد':'Khaled Haddad')+'</b><div class="muted">'+t('mrole')+'</div></div></div>'+
 '<div class="list">'+set(t('lang'),t('langv'),'lang')+set(t('bt'),t('btv'))+set(t('pc'),t('sim'))+set(t('notif'),t('on'))+set(t('emps'),'3')+set(t('states'),'','m_states')+'</div><div class="spacer"></div><button class="btn secondary" data-act="logout">'+t('signout')+'</button></div>'+tabs(MT,'m_pro');},
m_states:function(){function st(i,bg,c,ti,d,x){return '<div class="card sm"><div class="state"><span class="circle" style="background:'+bg+';color:'+c+'">'+ic(i)+'</span><div><b>'+ti+'</b><div class="muted small">'+d+'</div></div></div>'+(x||'')+'</div>';}
 return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('states'),'m_pro')+st('refresh','var(--soft)','var(--muted)',t('loading'),t('loadingD'),'<div class="skel" style="width:80%"></div><div class="skel" style="width:60%"></div>')+st('inbox','var(--soft)','var(--muted)',t('empty'),t('emptyD'))+st('alert','var(--red)','#fff',t('err'),t('errD'),'<button class="btn secondary" style="padding:12px">'+ic('refresh')+t('retry')+'</button>')+st('wifioff','var(--amber)','var(--forest)',t('offline'),t('offD'))+'</div>'+tabs(MT,'m_pro');},

e_home:function(){var up=allUpdates().filter(function(u){return u.day===0&&(u.mine||u.b===0||u.b===1);}).slice(0,3).map(updCard).join('');
 return '<div class="hero"><div class="row"><div class="avatar">'+(S.lang==='ar'?'ر':'R')+'</div><div class="grow"><div class="h-greet">'+t('eg')+'</div><div class="muted small">'+t('egs')+'</div></div><button class="circle" aria-label="notifications">'+ic('bell')+'</button></div></div>'+
 '<div class="scroll fade"><div class="card dk" style="padding:22px;gap:14px"><h2 style="font-size:20px;line-height:1.4">'+t('whatHappened')+'</h2><span class="muted">'+t('whatD')+'</span><button class="btn primary" data-go="e_rec">'+ic('mic')+t('rec')+'</button><span class="tag soft" style="align-self:flex-start;font-weight:500">'+t('orwa')+'</span></div>'+
 '<div class="sec"><h2>'+t('yourtoday')+'</h2><button class="link" data-go="e_upd">'+t('seeall')+'</button></div>'+up+'<div class="card ai">'+ic('spark')+'<span>'+t('aiNote')+'</span></div></div>'+tabs(ET,'e_home');},
e_rec:function(){var hs=[14,28,44,22,56,36,18,48,30,52,24,40,16,34,12];var m=('0'+Math.floor(S.rec/60)).slice(-2)+':'+('0'+(S.rec%60)).slice(-2);
 return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('newUpd'),'e_home')+'<div class="card dk" style="align-items:center;padding:24px;gap:16px"><span class="muted">'+t('recording')+'</span><div class="timer" id="tm">'+m+'</div><div class="wave live">'+hs.map(function(h,i){return '<i style="--h:'+h+'px;--d:'+i+'"></i>';}).join('')+'</div></div>'+
 '<div class="card sm"><div class="row between"><b class="small">'+t('heard')+'</b><span class="tag" style="background:var(--soft)">'+t('simtr')+'</span></div><div style="font-size:16px;line-height:1.7">'+t('tr')+'</div></div><div class="spacer"></div><button class="btn primary" data-go="e_rev">'+ic('stop')+t('stopr')+'</button><button class="link" style="padding:8px;color:var(--muted)" data-go="e_home">'+t('cancel')+'</button></div>';},
e_rev:function(){var f=[['type','typev'],['product','productv'],['cash','cashv'],['stockL','stockv'],['branch','branchv']];
 return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('review'),'e_rec')+'<div class="row small" style="color:#7a4fa0;font-weight:600">'+ic('spark')+t('aiOrg')+'</div><div class="list">'+f.map(function(r){return '<div class="field"><span>'+t(r[0])+'</span><span>'+t(r[1])+'</span></div>';}).join('')+'</div><div class="note">'+t('revNote')+'</div><div class="spacer"></div><button class="btn primary" data-act="confirm">'+ic('check')+t('confirm')+'</button><button class="btn secondary" data-go="e_rec">'+t('again')+'</button></div>';},
e_upd:function(){var f=S.filter,list=allUpdates().filter(function(u){return u.mine||u.b===0||u.b===1||u.b===2;}).filter(function(u){return f==='all'||u.c===f;});
 var ch=['all','sales','stock','repairs'].map(function(k){return '<button class="pill '+(f===k?'on':'')+'" data-act="filter" data-f="'+k+'">'+t(k)+'</button>';}).join('');
 var td=list.filter(function(u){return u.day===0;}),yd=list.filter(function(u){return u.day===1;});
 return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('myupd')+'</h1><div class="chips">'+ch+'</div><span class="muted small">'+t('today')+'</span>'+td.map(updCard).join('')+'<span class="muted small">'+t('yesterday')+'</span>'+yd.map(updCard).join('')+'</div>'+tabs(ET,'e_upd');},
e_pro:function(){return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('profile')+'</h1><div class="card row" style="flex-direction:row"><div class="avatar" style="width:64px;height:64px">'+(S.lang==='ar'?'ر':'R')+'</div><div><b style="font-size:20px">'+(S.lang==='ar'?'رنا الحداد':'Rana Haddad')+'</b><div class="muted">'+t('erole')+'</div><div class="muted small">'+t('emgr')+'</div></div></div>'+
 '<div class="list">'+set(t('lang'),t('langv'),'lang')+set(t('notif'),t('on'))+set(t('wa'),t('sim'))+set(t('rem'),t('remv'))+'</div><div class="note">'+t('onlyown')+'</div><div class="spacer"></div><button class="btn secondary" data-act="logout">'+t('signout')+'</button></div>'+tabs(ET,'e_pro');}
};
function set(a,b,act){return '<button class="set" '+(act?(act==='lang'?'data-act="lang"':'data-go="'+act+'"'):'')+'><b>'+a+'</b><span class="muted">'+b+'</span>'+ic('fwd','flip')+'</button>';}

function render(){
 document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';
 var h=V[S.screen]();
 if(S.call)h+='<div class="overlay"><div class="avatar">'+(S.lang==='ar'?'خ':'K')+'</div><h2>'+t('calling')+'</h2><div class="muted" style="color:var(--muted-d)">'+t('callSim')+'</div><button class="end" data-act="endcall" aria-label="'+t('endcall')+'">'+ic('phone')+'</button></div>';
 if(S.toast)h+='<div class="toast">'+S.toast+'</div>';
 app.innerHTML=h;
 if(S.screen==='m_ask'){var c=document.getElementById('chat');if(c)c.scrollTop=c.scrollHeight;}
 if(S.screen==='verify'){var cd=app.querySelectorAll('.cd');cd.forEach(function(el,i){el.addEventListener('input',function(){if(el.value&&cd[i+1])cd[i+1].focus();});});}
 if(S.screen==='m_ask'){var q=document.getElementById('q');if(q)q.addEventListener('keydown',function(e){if(e.key==='Enter')ask(q.value);});}
}
function go(s){clearInterval(S.recT);if(s!=='m_brief'){clearInterval(S.playT);S.playing=false;}
 if(s==='e_rec'){S.rec=0;S.recT=setInterval(function(){S.rec++;var tm=document.getElementById('tm');if(tm)tm.textContent=('0'+Math.floor(S.rec/60)).slice(-2)+':'+('0'+(S.rec%60)).slice(-2);},1000);}
 if(s==='m_brief'){S.prog=0;S.playing=false;}
 S.filter=(s==='m_act'||s==='e_upd')?S.filter:'all';S.screen=s;S.toast='';render();}
function ask(x){x=(x||'').trim();if(!x)return;var l=x.toLowerCase(),a=TX[S.lang].ans,r=a.def;
 if(/sale|مبيع|كيف/.test(l))r=a.sales;else if(/stock|low|مخزون|ناقص|شو/.test(l))r=a.stock;else if(/repair|fix|صيانة/.test(l))r=a.repair;
 S.chat.push({x:x});S.chat.push({ai:1,x:r});render();}
app.addEventListener('click',function(e){
 var el=e.target.closest('[data-go],[data-act]');if(!el)return;
 if(el.dataset.go){go(el.dataset.go);return;}
 var a=el.dataset.act;
 if(a==='lang'){S.lang=S.lang==='en'?'ar':'en';S.chat=[];save();render();}
 else if(a==='role'){S.pendingRole=el.dataset.r;go('signin');}
 else if(a==='login'){S.role=S.pendingRole;go(S.role==='manager'?'m_home':'e_home');}
 else if(a==='logout'){S.role=null;if(S.live){S.token=null;S.user=null;S.data={updates:[],stats:null};S.transcript='';try{localStorage.removeItem('unsheet');}catch(x){}}go('welcome');}
 else if(a==='period'){S.period=+el.dataset.i;render();}
 else if(a==='filter'){S.filter=el.dataset.f;render();}
 else if(a==='sug'){ask(t('sug')[+el.dataset.i]);}
 else if(a==='sendq'){var q=document.getElementById('q');ask(q&&q.value);}
 else if(a==='play'){S.playing=!S.playing;clearInterval(S.playT);if(S.playing){S.playT=setInterval(function(){S.prog=Math.min(100,S.prog+2.5);var p=document.getElementById('pg');if(p)p.style.width=S.prog+'%';if(S.prog>=100){S.playing=false;clearInterval(S.playT);render();}},500);}render();}
 else if(a==='call'){S.call=true;render();}
 else if(a==='endcall'){S.call=false;render();}
 else if(a==='confirm'){S.updates.unshift({ti:{en:'Sales + low stock · Abdoun',ar:'مبيعات + نقص مخزون · عبدون'},d:{en:'Rana: sold 14 coffee boxes, cash JD 222. Milk: 6 boxes left',ar:'رنا: بعت 14 علبة قهوة، الكاش 222 دينار. الحليب: ضل 6 علب'}});save();S.screen='e_home';S.toast=t('sentToast');render();setTimeout(function(){S.toast='';var x=app.querySelector('.toast');if(x)x.remove();},3000);}
});
render();
/* ===== LIVE MODE (real backend). Falls back to demo mode when /api is unreachable. ===== */
S.token=null;S.user=null;S.data={updates:[],stats:null};S.live=false;S.err='';S.busy=false;S.recording=false;S.transcript='';S.brief='';S.speaking=false;
try{var sv2=JSON.parse(localStorage.getItem('unsheet')||'{}');if(sv2.token){S.token=sv2.token;S.user=sv2.user;}}catch(e){}
var _save=save;save=function(){try{localStorage.setItem('unsheet',JSON.stringify({lang:S.lang,updates:S.updates,token:S.token,user:S.user}));}catch(e){}};
function api(path,o){o=o||{};var h={'content-type':'application/json'};if(S.token)h.authorization='Bearer '+S.token;
 return fetch('/api/'+path,{method:o.method||'GET',headers:h,body:o.body?JSON.stringify(o.body):undefined}).then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});}
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var LTX_en=({lteam:'Team code',lteamPh:'Team code from your manager',lteamM:'Team code (leave empty to create a new team)',lname:'Your name',lnameM:'Your name',enter:'Enter',errBad:'Please enter your name and a valid phone number.',errTeam:'Team code not found. Ask your manager.',errNet:'Could not reach the server. Try again.',
 demo:'Sign in with your name and phone number. This version sends no SMS code. Your updates are saved for your team.',simai:'AI',askHello:'Ask me about sales, stock or repairs. I answer only from the updates your team sent.',simvoice:'Spoken by your browser',
 empty2:'No updates yet',empty2d:'Updates your team sends will appear here.',shareTeam:'Share this team code with your employees',sendUpd:'Send update',typeOrSpeak:'Speak or type your update',start:'Start recording',stop:'Stop recording',recLive:'Listening…',recOff:'Voice input is not supported in this browser. Type your update instead.',recDenied:'Microphone permission was denied. Allow it in your browser or type your update.',tapToTalk:'Tap to talk',
 review2:'Check your update',revNote2:'You can edit the text. The AI organizes it after you send.',sending:'Sending…',sent:'Sent to your manager',confirmU:'Confirm',via:'via',phoneL:'Phone',listen:'Listen',stopL:'Stop',noBrief:'Loading briefing…',errSend:'Could not send. Try again.',total:'Sales',weekS:'This week',monthS:'This month',src:{text:'text',voice:'voice',whatsapp:'WhatsApp'},updCount:' updates today',salesByDay:'Sales by day (JD)'});
var LTX_ar=({lteam:'رمز الفريق',lteamPh:'رمز الفريق من مديرك',lteamM:'رمز الفريق (اتركه فاضي لتنشئ فريق جديد)',lname:'اسمك',lnameM:'اسمك',enter:'دخول',errBad:'اكتب اسمك ورقم تلفون صحيح.',errTeam:'رمز الفريق مش موجود. اسأل مديرك.',errNet:'ما قدرنا نوصل للسيرفر. جرّب مرة ثانية.',
 demo:'سجّل دخول باسمك ورقم تلفونك. هالنسخة ما بتبعت رمز SMS. تحديثاتك بتنحفظ لفريقك.',simai:'ذكاء اصطناعي',askHello:'اسألني عن المبيعات أو المخزون أو الصيانة. بجاوب بس من تحديثات فريقك.',simvoice:'الصوت من المتصفح',
 empty2:'ما في تحديثات لسا',empty2d:'تحديثات فريقك رح تظهر هون.',shareTeam:'شارك رمز الفريق هاد مع موظفينك',sendUpd:'ابعت التحديث',typeOrSpeak:'احكي تحديثك أو اكتبه',start:'ابدأ التسجيل',stop:'وقّف التسجيل',recLive:'عم بسمعك…',recOff:'الإدخال الصوتي مش مدعوم بهالمتصفح. اكتب تحديثك.',recDenied:'ما انسمح للمايك. اسمح له من المتصفح أو اكتب تحديثك.',tapToTalk:'اكبس واحكي',
 review2:'راجع تحديثك',revNote2:'بتقدر تعدّل النص. الذكاء الاصطناعي بيرتبه بعد ما تبعته.',sending:'عم يبعت…',sent:'انبعت للمدير',confirmU:'تأكيد',via:'عبر',phoneL:'التلفون',listen:'اسمع',stopL:'وقّف',noBrief:'عم نحمّل الملخص…',errSend:'ما قدرنا نبعت. جرّب مرة ثانية.',total:'المبيعات',weekS:'هالأسبوع',monthS:'هالشهر',src:{text:'كتابة',voice:'صوت',whatsapp:'واتساب'},updCount:' تحديثات اليوم',salesByDay:'المبيعات حسب اليوم (دينار)'});

function refresh(quiet){return api('updates').then(function(d){S.data=d;if(!quiet||/^(m_home|m_act|m_rep|e_home|e_upd)$/.test(S.screen))render();}).catch(function(e){if(e&&e.error==='unauthorized'){S.token=null;S.user=null;save();go('welcome');}});}
function lupd(u){var title=esc((S.lang==='ar'?u.title_ar:u.title_en)||u.category)+' · '+esc(u.by);var d=esc(u.summary)+(u.cash?' · '+money(u.cash):'');
 var conf=(S.user&&S.user.role==='manager'&&u.status==='pending')?'<button class="pill on" style="align-self:flex-start;padding:6px 14px;font-size:13px" data-act="lconf" data-id="'+u.id+'">'+t('confirmU')+'</button>':'';
 return '<div class="card sm upd"><div class="top"><span>'+title+'</span><span class="tag '+(u.status==='confirmed'?'mint':'amber')+'">'+t(u.status)+'</span></div><div class="muted">'+d+'</div><div class="muted small">'+t('via')+' '+t('src')[u.source||'text']+'</div>'+conf+'</div>';}
function empty2(){return '<div class="card sm" style="align-items:center;text-align:center;padding:24px"><span class="circle" style="background:var(--soft);border:0;color:var(--muted)">'+ic('inbox')+'</span><b>'+t('empty2')+'</b><span class="muted small">'+t('empty2d')+'</span></div>';}
function teamCard(){return S.user&&S.user.team?'<div class="card dk sm"><span class="muted small">'+t('shareTeam')+'</span><div class="big" style="letter-spacing:4px;font-size:30px">'+esc(S.user.team.toUpperCase())+'</div></div>':'';}
function dayBars(){var ups=S.data.updates||[],out=[];for(var i=6;i>=0;i--){var d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);var a=d.getTime(),b=a+864e5;out.push({d:d,v:ups.filter(function(u){return u.at>=a&&u.at<b&&u.cash;}).reduce(function(s,u){return s+u.cash;},0)});}return out;}
var _V={};['signin','m_home','m_act','m_rep','m_brief','m_pro','e_home','e_rec','e_rev','e_upd','e_pro'].forEach(function(k){_V[k]=V[k];});
var LV={
signin:function(){var mg=S.pendingRole==='manager';return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('signin')+' · '+t(mg?'mgr':'emp'),'welcome')+'<div class="note">'+t('demo')+'</div>'+
 '<label class="muted">'+t('lname')+'</label><div class="field-in" style="direction:inherit"><input id="ln" placeholder="'+t('lname')+'" autocomplete="name" style="letter-spacing:0"></div>'+
 '<label class="muted">'+t('phone')+'</label><div class="field-in"><span>+962</span><input id="ph" type="tel" inputmode="numeric" placeholder="7X XXX XXXX" autocomplete="tel"></div>'+
 '<label class="muted">'+(mg?t('lteamM'):t('lteamE'))+'</label><div class="field-in" style="direction:inherit"><input id="lt" placeholder="'+(mg?'':t('lteamEPh'))+'" autocapitalize="none" style="letter-spacing:2px"></div>'+
 (S.err?'<div style="color:var(--red);font-size:14px;font-weight:600">'+S.err+'</div>':'')+'<div class="spacer"></div><button class="btn primary '+(S.busy?'disabled':'')+'" data-act="lsignin">'+t('enter')+'</button></div>';},
m_home:function(){var st=S.data.stats||{today:0,week:0,month:0,count:0},v=[st.today,st.week,st.month][S.period],bars=dayBars(),mx=Math.max.apply(null,bars.map(function(b){return b.v;}).concat([1]));
 var pills=[0,1,2].map(function(i){return '<button class="pill '+(S.period===i?'on':'')+'" data-act="period" data-i="'+i+'">'+t(['today','week','month'][i])+'</button>';}).join('');
 var up=(S.data.updates||[]).slice(0,3).map(lupd).join('')||empty2();
 return '<div class="hero"><div class="row"><div class="avatar">'+esc((S.user.name||'?').charAt(0).toUpperCase())+'</div><div class="grow"><div class="h-greet">'+t('gm')+', '+esc(S.user.name)+'</div><div class="muted small">'+st.count+t('updCount')+'</div></div></div><div class="pills">'+pills+'</div></div>'+
 '<div class="scroll fade"><div class="card dk"><span class="muted">'+t('salesFor')[S.period]+'</span><div class="big">'+money(v)+'</div><div class="bars">'+bars.map(function(b,i){return '<i style="height:'+Math.max(6,Math.round(b.v/mx*100))+'%" class="'+(i===6?'cur':'')+'"></i>';}).join('')+'</div></div>'+
 ((S.data.updates||[]).length?'':teamCard())+
 '<button class="card ai" data-go="m_brief" style="background:var(--surface);color:#fff;text-align:start"><span class="circle" style="background:var(--lav);border:0;color:var(--forest)">'+ic('play')+'</span><span class="grow"><b>'+t('brief')+'</b></span>'+ic('fwd','flip')+'</button>'+
 '<div class="sec"><h2>'+t('latest')+'</h2><button class="link" data-go="m_act">'+t('seeall')+'</button></div>'+up+'</div>'+tabs(MT,'m_home');},
m_act:function(){var f=S.filter,list=(S.data.updates||[]).filter(function(u){return f==='all'||u.category===f;});
 var ch=['all','sales','stock','repairs'].map(function(k){return '<button class="pill '+(f===k?'on':'')+'" data-act="filter" data-f="'+k+'">'+t(k)+'</button>';}).join('');
 return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('activity')+'</h1><div class="chips">'+ch+'</div>'+(list.map(lupd).join('')||empty2())+'</div>'+tabs(MT,'m_act');},
m_rep:function(){var st=S.data.stats||{week:0,month:0},bars=dayBars(),mx=Math.max.apply(null,bars.map(function(b){return b.v;}).concat([1])),dn=S.lang==='ar'?['ح','ن','ث','ر','خ','ج','س']:['S','M','T','W','T','F','S'];
 var g=bars.map(function(b){return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="display:flex;align-items:flex-end;height:100px"><i style="width:18px;height:'+Math.max(4,Math.round(b.v/mx*100))+'%;background:var(--lime);border-radius:6px"></i></div><span class="muted small">'+dn[b.d.getDay()]+'</span></div>';}).join('');
 return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('reportsT')+'</h1><div class="card dk"><b>'+t('salesByDay')+'</b><div class="row" style="align-items:flex-end">'+g+'</div></div><div class="grid2"><div class="card sm tile"><span class="muted small">'+t('weekS')+'</span><b>'+money(st.week)+'</b></div><div class="card sm tile"><span class="muted small">'+t('monthS')+'</span><b>'+money(st.month)+'</b></div></div></div>'+tabs(MT,'m_rep');},
m_brief:function(){return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('brTitle'),'m_home')+'<div class="card dk" style="gap:16px"><div style="font-size:17px;line-height:1.8">'+esc(S.brief||t('noBrief'))+'</div><button class="btn primary" data-act="speak" style="width:auto;align-self:flex-start;padding:12px 22px">'+ic(S.speaking?'pause':'play')+(S.speaking?t('stopL'):t('listen'))+'</button><span class="muted small">'+t('simvoice')+'</span></div></div>';},
m_pro:function(){return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('profile')+'</h1><div class="card row" style="flex-direction:row"><div class="avatar" style="width:64px;height:64px">'+esc(S.user.name.charAt(0).toUpperCase())+'</div><div><b style="font-size:20px">'+esc(S.user.name)+'</b><div class="muted">'+t('mgr')+'</div></div></div>'+teamCard()+'<div class="list">'+set(t('lang'),t('langv'),'lang')+set(t('phoneL'),'+'+esc(S.user.phone))+'</div><div class="spacer"></div><button class="btn secondary" data-act="logout">'+t('signout')+'</button></div>'+tabs(MT,'m_pro');},
e_home:function(){var ups=S.data.updates||[];
 return '<div class="hero"><div class="row"><div class="avatar">'+esc(S.user.name.charAt(0).toUpperCase())+'</div><div class="grow"><div class="h-greet">'+t('gm')+', '+esc(S.user.name)+'</div><div class="muted small">'+t('lteam')+': '+esc(S.user.team.toUpperCase())+'</div></div></div></div>'+
 '<div class="scroll fade"><div class="card dk" style="padding:22px;gap:14px"><h2 style="font-size:20px;line-height:1.4">'+t('whatHappened')+'</h2><span class="muted">'+t('whatD')+'</span><button class="btn primary" data-go="e_rec">'+ic('mic')+t('rec')+'</button></div>'+
 '<div class="sec"><h2>'+t('yourtoday')+'</h2><button class="link" data-go="e_upd">'+t('seeall')+'</button></div>'+(ups.slice(0,3).map(lupd).join('')||empty2())+'</div>'+tabs(ET,'e_home');},
e_rec:function(){var m=('0'+Math.floor(S.rec/60)).slice(-2)+':'+('0'+(S.rec%60)).slice(-2);var hs=[14,28,44,22,56,36,18,48,30,52,24,40,16,34,12];
 return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('newUpd'),'e_home')+'<div class="card dk" style="align-items:center;padding:24px;gap:14px"><span class="muted">'+(S.recording?t('recLive'):t('tapToTalk'))+'</span><div class="timer" id="tm">'+m+'</div>'+(S.recording?'<div class="wave live">'+hs.map(function(h,i){return '<i style="--h:'+h+'px;--d:'+i+'"></i>';}).join('')+'</div>':'')+
 '<button class="playbtn" data-act="togrec" aria-label="mic" style="'+(S.recording?'background:var(--red);color:#fff':'')+'">'+ic(S.recording?'stop':'mic')+'</button></div>'+
 (S.recErr?'<div class="note" style="color:var(--red)">'+S.recErr+'</div>':'')+
 '<label class="muted">'+t('typeOrSpeak')+'</label><textarea id="tr" rows="5" style="width:100%;border:1px solid var(--line);border-radius:18px;padding:14px 16px;font:inherit;font-size:16px;line-height:1.6;resize:vertical;outline:0;background:#fff">'+esc(S.transcript)+'</textarea>'+
 '<div class="spacer"></div><button class="btn primary '+(S.transcript.trim()?'':'disabled')+'" data-act="torev">'+t('stopr')+'</button></div>';},
e_rev:function(){return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('review2'),'e_rec')+'<textarea id="tr2" rows="6" style="width:100%;border:1px solid var(--line);border-radius:18px;padding:14px 16px;font:inherit;font-size:17px;line-height:1.7;resize:vertical;outline:0;background:#fff">'+esc(S.transcript)+'</textarea><div class="note">'+t('revNote2')+'</div>'+(S.err?'<div style="color:var(--red);font-weight:600">'+S.err+'</div>':'')+'<div class="spacer"></div><button class="btn primary '+(S.busy?'disabled':'')+'" data-act="lsend">'+ic('check')+(S.busy?t('sending'):t('sendUpd'))+'</button><button class="btn secondary" data-go="e_rec">'+t('again')+'</button></div>';},
e_upd:function(){var f=S.filter,list=(S.data.updates||[]).filter(function(u){return f==='all'||u.category===f;});
 var ch=['all','sales','stock','repairs'].map(function(k){return '<button class="pill '+(f===k?'on':'')+'" data-act="filter" data-f="'+k+'">'+t(k)+'</button>';}).join('');
 return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('myupd')+'</h1><div class="chips">'+ch+'</div>'+(list.map(lupd).join('')||empty2())+'</div>'+tabs(ET,'e_upd');},
e_pro:function(){return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('profile')+'</h1><div class="card row" style="flex-direction:row"><div class="avatar" style="width:64px;height:64px">'+esc(S.user.name.charAt(0).toUpperCase())+'</div><div><b style="font-size:20px">'+esc(S.user.name)+'</b><div class="muted">'+t('emp')+'</div></div></div><div class="list">'+set(t('lang'),t('langv'),'lang')+set(t('phoneL'),'+'+esc(S.user.phone))+set(t('lteam'),esc(S.user.team.toUpperCase()))+'</div><div class="spacer"></div><button class="btn secondary" data-act="logout">'+t('signout')+'</button></div>'+tabs(ET,'e_pro');}
};
Object.keys(LV).forEach(function(k){V[k]=function(){return (S.live&&(k==='signin'||S.user))?LV[k]():_V[k]();};});

var _go=go;go=function(s){
 if(S.live){if(s==='m_ask'&&!S.chat.length)S.chat=[{ai:1,x:'hello'}];
  if(s==='m_brief'){S.brief='';api('briefing?lang='+S.lang).then(function(r){S.brief=r.text;if(S.screen==='m_brief')render();}).catch(function(){});}
  if(s==='e_rec'){S.transcript=S.transcript||'';S.recErr='';}
  if(s==='e_home'||s==='m_home'||s==='m_act'||s==='e_upd'||s==='m_rep'){S.err='';refresh(true);}
  if(s!=='m_brief'&&S.speaking){try{speechSynthesis.cancel();}catch(e){}S.speaking=false;}
  if(s!=='e_rec'&&s!=='e_rev'&&S.recording)stopRec();
  if(s==='welcome'||s==='signin')S.err='';
 }
 if(S.live&&s==='e_rec'){clearInterval(S.recT);S.rec=0;S.screen=s;S.toast='';render();return;}
 _go(s);};
function startRec(){var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){S.recErr=t('recOff');render();return;}
 var r=new SR();r.lang=S.lang==='ar'?'ar-JO':'en-US';r.interimResults=true;r.continuous=true;var base=S.transcript.trim();
 r.onresult=function(e){var s='';for(var i=0;i<e.results.length;i++)s+=e.results[i][0].transcript;S.transcript=(base?base+' ':'')+s;var ta=document.getElementById('tr');if(ta)ta.value=S.transcript;var b=app.querySelector('[data-act=torev]');if(b&&S.transcript.trim())b.classList.remove('disabled');};
 r.onerror=function(e){if(e.error==='not-allowed'||e.error==='service-not-allowed'){S.recErr=t('recDenied');}S.recording=false;clearInterval(S.recT);render();};
 r.onend=function(){if(S.recording){try{r.start();}catch(x){}}};
 try{r.start();}catch(x){return;}
 S.sr=r;S.recording=true;S.recErr='';S.rec=0;clearInterval(S.recT);S.recT=setInterval(function(){S.rec++;var tm=document.getElementById('tm');if(tm)tm.textContent=('0'+Math.floor(S.rec/60)).slice(-2)+':'+('0'+(S.rec%60)).slice(-2);},1000);render();}
function stopRec(){S.recording=false;clearInterval(S.recT);try{S.sr&&S.sr.stop();}catch(e){}S.sr=null;}
app.addEventListener('input',function(e){if(e.target.id==='tr'||e.target.id==='tr2'){S.transcript=e.target.value;var b=app.querySelector('[data-act=torev]');if(b)b.classList.toggle('disabled',!S.transcript.trim());}});
app.addEventListener('click',function(e){if(!S.live)return;var el=e.target.closest('[data-act]');if(!el)return;var a=el.dataset.act;
 if(a==='lsignin'){if(S.busy)return;var role=S.pendingRole,b={name:(document.getElementById('ln').value||'').trim(),phone:document.getElementById('ph').value,team:(document.getElementById('lt').value||'').trim(),role:role};
  S.busy=true;S.err='';render();
  api('login',{method:'POST',body:b}).then(function(r){S.token=r.token;S.user=r.user;S.role=r.user.role;S.busy=false;save();return refresh(true).then(function(){go(S.role==='manager'?'m_home':'e_home');});}).catch(function(x){S.busy=false;S.err=x&&x.error==='not_invited'?t('errNotInv'):x&&x.error==='team_not_found'?t('errTeam'):(x&&x.error==='bad_input'?t('errBad'):t('errNet'));render();});}
 else if(a==='togrec'){if(S.recording){stopRec();render();}else startRec();}
 else if(a==='torev'){if(!S.transcript.trim())return;stopRec();go('e_rev');}
 else if(a==='lsend'){var ta=document.getElementById('tr2');var txt=(ta?ta.value:S.transcript).trim();if(!txt||S.busy)return;S.busy=true;S.err='';render();
  api('updates',{method:'POST',body:{text:txt,source:'voice'}}).then(function(){S.busy=false;S.transcript='';return refresh(true).then(function(){S.screen='e_home';S.toast=t('sent');render();setTimeout(function(){S.toast='';var x=app.querySelector('.toast');if(x)x.remove();},3000);});}).catch(function(){S.busy=false;S.err=t('errSend');render();});}
 else if(a==='lconf'){api('updates/'+el.dataset.id+'/confirm',{method:'POST',body:{}}).then(function(){return refresh();});}
 else if(a==='speak'){if(S.speaking){speechSynthesis.cancel();S.speaking=false;render();return;}if(!S.brief||!window.speechSynthesis)return;var u=new SpeechSynthesisUtterance(S.brief);u.lang=S.lang==='ar'?'ar-SA':'en-US';u.onend=function(){S.speaking=false;if(S.screen==='m_brief')render();};S.speaking=true;speechSynthesis.speak(u);render();}
},true);
var _ask=ask;ask=function(x){x=(x||'').trim();if(!x)return;if(!S.live)return _ask(x);S.chat.push({x:esc(x)});S.chat.push({ai:1,x:'…'});render();var idx=S.chat.length-1;
 api('ask',{method:'POST',body:{q:x,lang:S.lang}}).then(function(r){S.chat[idx].x=esc(r.answer);render();}).catch(function(){S.chat[idx].x=t('errNet');render();});};
setInterval(function(){if(S.live&&S.token&&S.user&&!document.hidden)refresh(true);},15000);
fetch('/api/health').then(function(r){return r.ok?r.json():Promise.reject();}).then(function(h){S.live=!!h&&h.ok===true;if(S.live){Object.assign(TX.en,LTX_en);Object.assign(TX.ar,LTX_ar);}if(S.live&&S.token&&S.user){S.role=S.user.role;return refresh(true).then(function(){S.screen=S.user.role==='manager'?'m_home':'e_home';render();});}render();}).catch(function(){});


/* ---- team management + messages ---- */
IC.users='<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.2c2.2.7 3.5 2.6 3.5 5.8"/>';
IC.msg='<path d="M21 12a8 8 0 01-11.6 7.1L3 20.5l1.5-5.2A8 8 0 1121 12z"/>';
var X_en={tTeam:'Team',tInbox:'Inbox',lteamE:'Team code (optional)',lteamEPh:'Only if your manager gave you one',errNotInv:'This number is not registered yet. Ask your manager to add you, or enter the team code.',
 addEmp:'Add an employee',empName:'Employee name',empPhone:'Employee phone',addBtn:'Add',noEmp:'No employees yet',noEmpD:'Add your employees by name and phone number. They sign in with just their name and number, no code needed.',
 joined:'Signed in',invited:'Added, not signed in yet',msgBtn:'Message',msgAll:'Message everyone',msgTitle:'New message',msgTo:'To',allTeam:'Everyone in the team',msgPh:'Write your message…',sendMsg:'Send',msgSent:'Message sent',
 waNote:'The message shows in the employee\u2019s Inbox in Unsheet. Use the WhatsApp button to also send it from your own WhatsApp.',waOpen:'Send on WhatsApp',removeE:'Remove',sentMsgs:'Sent messages',noMsg:'No messages yet',noMsgD:'Messages from your manager will show here.',from:'From',toL:'To',addedOk:'Employee added ✓',errAdd:'Enter a name and a valid phone number.',errMsg:'Could not send. Try again.',confirmRm:'Remove this employee? They will be signed out.'};
var X_ar={tTeam:'الفريق',tInbox:'الرسائل',lteamE:'رمز الفريق (اختياري)',lteamEPh:'بس إذا مديرك أعطاك رمز',errNotInv:'هاد الرقم مش مسجّل لسا. اطلب من مديرك يضيفك، أو اكتب رمز الفريق.',
 addEmp:'أضف موظف',empName:'اسم الموظف',empPhone:'رقم الموظف',addBtn:'أضف',noEmp:'ما في موظفين لسا',noEmpD:'أضف موظفينك بالاسم ورقم التلفون. بيدخلوا بالاسم والرقم بس، بدون رمز.',
 joined:'دخل التطبيق',invited:'مضاف، ما دخل لسا',msgBtn:'ابعتله رسالة',msgAll:'رسالة للكل',msgTitle:'رسالة جديدة',msgTo:'إلى',allTeam:'كل الفريق',msgPh:'اكتب رسالتك…',sendMsg:'ابعت',msgSent:'انبعتت الرسالة',
 waNote:'الرسالة بتظهر عند الموظف بصندوق الرسائل داخل Unsheet. استخدم زر واتساب عشان تبعتها كمان من واتساب تبعك.',waOpen:'ابعت عالواتساب',removeE:'شيل',sentMsgs:'الرسائل المرسلة',noMsg:'ما في رسائل لسا',noMsgD:'رسائل مديرك رح تظهر هون.',from:'من',toL:'إلى',addedOk:'انضاف الموظف ✓',errAdd:'اكتب الاسم ورقم تلفون صحيح.',errMsg:'ما انبعتت. جرّب مرة ثانية.',confirmRm:'تشيل هالموظف؟ رح يتسجّل خروجه.'};
Object.assign(LTX_en,X_en);Object.assign(LTX_ar,X_ar);
var LMT=[['m_home','home','home'],['m_act','list','activity'],['m_ask','spark','ask'],['m_team','users','tTeam'],['m_pro','user','profile']];
var LET=[['e_home','home','home'],['e_msg','msg','tInbox'],['e_upd','list','myupd'],['e_pro','user','profile']];
var _tabs=tabs;tabs=function(items,cur){if(S.live){if(items===MT)items=LMT;else if(items===ET)items=LET;}return _tabs(items,cur);};
S.emps=[];S.msgs=[];S.msgTo='all';S.msgDraft='';
function tm(at){try{return new Date(at).toLocaleString(S.lang==='ar'?'ar-JO':'en-GB',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'short'});}catch(e){return '';}}
function loadTeam(){return Promise.all([api('employees'),api('messages')]).then(function(r){S.emps=r[0].employees||[];S.msgs=r[1].messages||[];if(S.screen==='m_team')render();}).catch(function(){});}
function loadMsgs(){return api('messages').then(function(r){S.msgs=r.messages||[];if(S.screen==='e_msg'||S.screen==='e_home'||(S.screen==='e_chat'&&!S.pend&&!(document.getElementById('cq')||{}).value))render();}).catch(function(){});}
function msgCard(m,mgr){var who=mgr?(t('toL')+': '+esc(m.to==='all'?t('allTeam'):m.toName||m.to)):(t('from')+': '+esc(m.from));
 return '<div class="card sm"><div class="muted small" style="display:flex;justify-content:space-between"><span>'+who+'</span><span>'+esc(tm(m.at))+'</span></div><div style="font-size:16px;line-height:1.7">'+esc(m.text)+'</div></div>';}
V.m_team=function(){
 var list=(S.emps||[]).map(function(e){return '<div class="card sm" style="gap:10px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>'+esc(e.name)+'</b><span class="tag '+(e.joined?'mint':'amber')+'">'+t(e.joined?'joined':'invited')+'</span></div><div class="muted small" dir="ltr" style="text-align:start">+'+esc(e.phone)+'</div>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="pill on" data-act="msgto" data-p="'+esc(e.phone)+'">'+t('msgBtn')+'</button><a class="pill" style="text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/'+esc(e.phone)+'">WhatsApp</a><button class="pill" data-act="rmemp" data-p="'+esc(e.phone)+'">'+t('removeE')+'</button></div></div>';}).join('')||
  '<div class="card sm" style="align-items:center;text-align:center;padding:24px"><b>'+t('noEmp')+'</b><span class="muted small">'+t('noEmpD')+'</span></div>';
 var sent=(S.msgs||[]).slice(0,5).map(function(m){return msgCard(m,true);}).join('');
 return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('tTeam')+'</h1>'+
  '<div class="card sm" style="gap:10px"><b>'+t('addEmp')+'</b><div class="field-in" style="direction:inherit"><input id="en" placeholder="'+t('empName')+'" style="letter-spacing:0"></div><div class="field-in"><span>+962</span><input id="ep" type="tel" inputmode="numeric" placeholder="7X XXX XXXX"></div>'+
  (S.err?'<div style="color:var(--red);font-size:14px;font-weight:600">'+S.err+'</div>':'')+'<button class="btn primary" data-act="addemp">'+t('addBtn')+'</button></div>'+
  ((S.emps||[]).length?'<button class="btn secondary" data-act="msgto" data-p="all">'+ic('msg')+t('msgAll')+'</button>':'')+list+
  (sent?'<div class="sec"><h2>'+t('sentMsgs')+'</h2></div>'+sent:'')+'</div>'+tabs(MT,'m_team');};
V.m_msg=function(){var e=(S.emps||[]).filter(function(x){return x.phone===S.msgTo;})[0],to=S.msgTo==='all'?t('allTeam'):(e?e.name:S.msgTo);
 return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('msgTitle'),'m_team')+'<div class="muted">'+t('msgTo')+': <b style="color:var(--text,inherit)">'+esc(to)+'</b></div>'+
  '<textarea id="mt" rows="6" placeholder="'+t('msgPh')+'" style="width:100%;border:1px solid var(--line);border-radius:18px;padding:14px 16px;font:inherit;font-size:17px;line-height:1.7;resize:vertical;outline:0;background:#fff">'+esc(S.msgDraft)+'</textarea>'+
  '<div class="note">'+t('waNote')+'</div>'+(S.err?'<div style="color:var(--red);font-weight:600">'+S.err+'</div>':'')+'<div class="spacer"></div>'+
  '<button class="btn primary '+(S.busy?'disabled':'')+'" data-act="sendmsg">'+ic('send')+t('sendMsg')+'</button>'+(S.msgTo!=='all'?'<button class="btn secondary" data-act="msgwa">'+t('waOpen')+'</button>':'')+'</div>';};
V.e_msg=function(){var l=(S.msgs||[]).map(function(m){return msgCard(m,false);}).join('')||'<div class="card sm" style="align-items:center;text-align:center;padding:24px"><span class="circle" style="background:var(--soft);border:0;color:var(--muted)">'+ic('inbox')+'</span><b>'+t('noMsg')+'</b><span class="muted small">'+t('noMsgD')+'</span></div>';
 return '<div class="scroll fade" style="padding-top:56px"><h1>'+t('tInbox')+'</h1>'+enableCard()+l+'</div>'+tabs(ET,'e_msg');};
var _go2=go;go=function(s){if(S.live){S.err=(s==='m_team'||s==='m_msg')?'':S.err;if(s==='m_team')loadTeam();if(s==='e_msg'||s==='e_home')loadMsgs();}_go2(s);};
function flash(m){S.toast=m;render();setTimeout(function(){S.toast='';var x=app.querySelector('.toast');if(x)x.remove();},3000);}
app.addEventListener('click',function(e){if(!S.live)return;var el=e.target.closest('[data-act]');if(!el)return;var a=el.dataset.act;
 if(a==='addemp'){var n=(document.getElementById('en').value||'').trim(),p=document.getElementById('ep').value;S.err='';
  api('employees',{method:'POST',body:{name:n,phone:p}}).then(function(r){S.emps=r.employees||[];flash(t('addedOk'));}).catch(function(x){S.err=x&&x.error==='bad_input'?t('errAdd'):t('errNet');render();});}
 else if(a==='msgto'){S.msgTo=el.dataset.p;S.msgDraft='';S.err='';go('m_msg');}
 else if(a==='rmemp'){if(!confirm(t('confirmRm')))return;api('employees/remove',{method:'POST',body:{phone:el.dataset.p}}).then(function(){return loadTeam();});}
 else if(a==='sendmsg'){if(S.busy)return;var ta=document.getElementById('mt'),tx=(ta?ta.value:'').trim();S.msgDraft=tx;if(!tx)return;S.busy=true;S.err='';render();
  api('messages',{method:'POST',body:{to:S.msgTo,text:tx}}).then(function(){S.busy=false;S.msgDraft='';return loadTeam().then(function(){S.screen='m_team';flash(t('msgSent'));});}).catch(function(){S.busy=false;S.err=t('errMsg');render();});}
 else if(a==='msgwa'){var ta2=document.getElementById('mt'),tx2=(ta2?ta2.value:'').trim();window.open('https://wa.me/'+S.msgTo+(tx2?'?text='+encodeURIComponent(tx2):''),'_blank','noopener');}
},true);
setInterval(function(){if(S.live&&S.user&&!document.hidden){if(S.screen==='e_msg')loadMsgs();if(S.screen==='m_team')loadTeam();}},15000);


/* ---- investigator on the dashboard ---- */
Object.assign(LTX_en,{invT:'Investigator',invD:'Checked automatically from your team\u2019s updates',invOk:'All clear. Nothing unusual found.',silentT:'Haven\u2019t sent anything today',remind:'Remind',reminded:'Reminder sent',remindTxt:'Reminder: please send today\u2019s update.',byEmpT:'Sales by employee (7 days)',byCatT:'Updates this week',sevH:'Important',sevM:'Check',cat:{sales:'Sales',stock:'Stock',repairs:'Repairs',other:'Other'}});
Object.assign(LTX_ar,{invT:'المحقق',invD:'بيفحص تحديثات فريقك لحاله',invOk:'كل شي تمام. ما لقيت شي غريب.',silentT:'ما بعتوا شي اليوم',remind:'ذكّره',reminded:'انبعت التذكير',remindTxt:'تذكير: لا تنسى تبعت تحديث اليوم.',byEmpT:'المبيعات حسب الموظف (7 أيام)',byCatT:'تحديثات هالأسبوع',sevH:'مهم',sevM:'تحقق',cat:{sales:'مبيعات',stock:'مخزون',repairs:'صيانة',other:'أخرى'}});
S.ins=null;
var _refresh=refresh;refresh=function(q){return _refresh(q).then(function(){if(S.user&&S.user.role==='manager'){return api('insights').then(function(r){S.ins=r;if(S.screen==='m_home')render();notifyCheck();}).catch(function(){});}});};
function insBlock(){var I=S.ins;if(!I)return '';var ar=S.lang==='ar';
 var cards=(I.insights||[]).map(function(i){var hi=i.sev==='high';return '<div class="card sm" style="gap:6px;border-inline-start:5px solid '+(hi?'var(--red)':'var(--amber)')+'"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>'+esc(ar?i.title_ar:i.title_en)+'</b><span class="tag '+(hi?'':'amber')+'" style="'+(hi?'background:var(--red);color:#fff':'')+'">'+t(hi?'sevH':'sevM')+'</span></div><div class="muted small" style="line-height:1.6">'+esc(ar?i.why_ar:i.why_en)+'</div></div>';}).join('')||'<div class="card sm" style="flex-direction:row;align-items:center;gap:10px"><span class="circle" style="background:var(--lime);border:0;color:var(--forest)">'+ic('check')+'</span><span>'+t('invOk')+'</span></div>';
 var silent=(I.silent||[]).length?'<div class="card sm" style="gap:10px"><b>'+t('silentT')+'</b>'+I.silent.map(function(e){return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>'+esc(e.name)+'</span><button class="pill on" style="padding:6px 14px;font-size:13px" data-act="remind" data-p="'+esc(e.phone)+'">'+t('remind')+'</button></div>';}).join('')+'</div>':'';
 var mx=Math.max.apply(null,(I.byEmp||[]).map(function(e){return e.total;}).concat([1]));
 var emp=(I.byEmp||[]).length?'<div class="card"><b>'+t('byEmpT')+'</b>'+I.byEmp.map(function(e){return '<div><div class="row between small" style="font-weight:500"><span>'+esc(e.name)+'</span><span class="muted">'+money(Math.round(e.total))+'</span></div><div class="track" style="margin-top:6px"><i style="width:'+Math.round(e.total/mx*100)+'%"></i></div></div>';}).join('')+'</div>':'';
 var cats=Object.keys(I.byCat||{}).length?'<div class="card sm"><b>'+t('byCatT')+'</b><div class="chips wrap">'+Object.keys(I.byCat).map(function(k){return '<span class="pill">'+esc((t('cat')||{})[k]||k)+' · '+I.byCat[k]+'</span>';}).join('')+'</div></div>':'';
 return '<div class="sec"><h2>'+t('invT')+'</h2></div><div class="muted small" style="margin-top:-8px">'+t('invD')+'</div>'+cards+silent+emp+cats;}
var _mh=LV.m_home;LV.m_home=function(){var h=_mh();return h.replace('<button class="card ai" data-go="m_brief"',insBlock()+'<button class="card ai" data-go="m_brief"');};
function chartHtml(ser){if(!ser||!ser.length)return '';var mx=Math.max.apply(null,ser.map(function(d){return d.v;}).concat([1])),dn=S.lang==='ar'?['ح','ن','ث','ر','خ','ج','س']:['S','M','T','W','T','F','S'];
 return '<div style="display:flex;align-items:flex-end;gap:6px;height:84px;margin-top:12px">'+ser.map(function(d,i){return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:100%"><div style="width:100%;border-radius:5px;background:'+(i===ser.length-1?'var(--surface)':'#9fb8aa')+';height:'+Math.max(4,Math.round(d.v/mx*60))+'px"></div><span style="font-size:10px;opacity:.7">'+dn[new Date(d.at).getDay()]+'</span></div>';}).join('')+'</div>';}
var _ask2=ask;ask=function(x){x=(x||'').trim();if(!x)return;if(!S.live)return _ask2(x);S.chat.push({x:esc(x)});S.chat.push({ai:1,x:'…'});render();var idx=S.chat.length-1;
 api('ask',{method:'POST',body:{q:x,lang:S.lang}}).then(function(r){S.chat[idx].x=esc(r.answer)+chartHtml(r.chart);render();}).catch(function(){S.chat[idx].x=t('errNet');render();});};
app.addEventListener('click',function(e){if(!S.live)return;var el=e.target.closest('[data-act=remind]');if(!el)return;
 api('messages',{method:'POST',body:{to:el.dataset.p,text:t('remindTxt')}}).then(function(){el.textContent='✓ '+t('reminded');el.disabled=true;}).catch(function(){});},true);


/* ---- v3: bell + notifications, employee home, WhatsApp-style chat, simulated call ---- */
IC.bell='<path d="M6 9a6 6 0 0112 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 004 0"/>';
Object.assign(LTX_en,{tChat:'Chat',notifT:'Notifications',notifEnable:'Turn on browser notifications',notifOn:'Browser notifications are on ✓',notifNo:'This browser does not support notifications',notifDenied:'Notifications are blocked in your browser settings',notifNone:'Nothing new right now',newNotif:'New notification',
 sentToday:'You sent today\u2019s update ✓',notSent:'You haven\u2019t sent anything today',lateRem:'Reminder: don\u2019t forget today\u2019s update',eUpdN:'updates today',tasksT:'Today\u2019s tasks',tkSales:'Send today\u2019s sales',tkStock:'Report stock status',fromMgr:'Message from your manager',
 sendInChat:'Send an update in chat',voiceNote:'Record a voice update',weekT:'Your sales, last 7 days',waSub:'online · WhatsApp-style demo',waPh:'Type a message',waOk:'Recorded',waEmpty:'Send your first update, for example: \u201csold 40 pieces today\u201d.',waRec:'Listening…',
 callCardT:'Unsheet calls you',callCardD:'Demo: hear the morning report as a phone call',calling2:'Unsheet is calling…',callSim:'Simulated call for the demo',accept:'Answer',decline:'Decline',endC:'End call',urgent:'Urgent alert. ',askCall:'Call',
 sugL0:'Why are sales down?',sugL1:'What is low on stock?',sugL2:'Who has not sent anything today?',sugL3:'What matters most today?',askGreet:'Ask me anything about your numbers. I also message you on my own when I spot something.',you:'You',mgrName:'Manager'});
Object.assign(LTX_ar,{tChat:'المحادثة',notifT:'الإشعارات',notifEnable:'فعّل إشعارات المتصفح',notifOn:'إشعارات المتصفح شغّالة ✓',notifNo:'هالمتصفح ما بيدعم الإشعارات',notifDenied:'الإشعارات مقفلة من إعدادات المتصفح',notifNone:'ما في شي جديد هلأ',newNotif:'إشعار جديد',
 sentToday:'بعتّ تحديث اليوم ✓',notSent:'لسا ما بعتّ شي اليوم',lateRem:'تذكير: لا تنسى تبعت تحديث اليوم',eUpdN:'تحديثات اليوم',tasksT:'مهام اليوم',tkSales:'ابعت مبيعات اليوم',tkStock:'بلّغ عن حالة المخزون',fromMgr:'رسالة من مديرك',
 sendInChat:'ابعت تحديث بالمحادثة',voiceNote:'سجّل تحديث صوتي',weekT:'مبيعاتك آخر 7 أيام',waSub:'متصل · نسخة تجريبية بشكل واتساب',waPh:'اكتب رسالة',waOk:'انسجلت',waEmpty:'ابعت أول تحديث، مثلاً: «بعنا اليوم ٤٠ قطعة».',waRec:'عم بسمعك…',
 callCardT:'Unsheet بيتصل فيك',callCardD:'ديمو: اسمع ملخص الصبح كمكالمة',calling2:'Unsheet عم بتصل فيك…',callSim:'مكالمة تمثيلية للديمو',accept:'رد',decline:'رفض',endC:'إنهاء',urgent:'تنبيه عاجل. ',askCall:'اتصال',
 sugL0:'ليش المبيعات نازلة؟',sugL1:'شو الناقص بالمخزون؟',sugL2:'مين ما بعت اليوم؟',sugL3:'شو أهم شي اليوم؟',askGreet:'اسألني عن أرقامك. وكمان برسلك لحالي لما ألاحظ شي.',you:'أنت',mgrName:'المدير'});
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function dkey(id){return id+':'+new Date().toDateString();}
function unread(){if(!S.user)return 0;
 if(S.user.role==='manager'){var seen=lsGet('unsheet_seen_ins',[]);return ((S.ins&&S.ins.insights)||[]).filter(function(i){return seen.indexOf(dkey(i.id))<0;}).length;}
 var ts=lsGet('unsheet_seen_msg',0);return (S.msgs||[]).filter(function(m){return m.at>ts;}).length;}
function markSeen(){if(!S.user)return;if(S.user.role==='manager'){lsSet('unsheet_seen_ins',((S.ins&&S.ins.insights)||[]).map(function(i){return dkey(i.id);}));}else lsSet('unsheet_seen_msg',Date.now());S.lastUn=0;}
function bell(){var n=unread();return '<button class="bellb" data-act="bell" aria-label="'+t('notifT')+'">'+ic('bell')+(n?'<b class="bdg">'+n+'</b>':'')+'</button>';}
function withBell(h){return h.replace('<div class="hero">','<div class="hero hb">'+bell());}
function notifBody(){if(S.user.role==='manager'){var i=((S.ins&&S.ins.insights)||[])[0];return i?(S.lang==='ar'?i.title_ar:i.title_en):'';}var m=(S.msgs||[])[0];return m?(m.from+': '+m.text):'';}
function toast(m){var x=document.createElement('div');x.className='toast';x.textContent=m;app.appendChild(x);setTimeout(function(){if(x.parentNode)x.remove();},3000);}
function notifyCheck(){if(!S.user)return;var n=unread();
 if(S.lastUn!==undefined&&n>S.lastUn){toast(t('newNotif')+': '+notifBody());try{if(navigator.vibrate)navigator.vibrate(200);}catch(e){}
  try{if(window.Notification&&Notification.permission==='granted')new Notification('Unsheet',{body:notifBody(),tag:'unsheet'});}catch(e){}}
 S.lastUn=n;}
function notifState(){if(!window.Notification)return t('notifNo');if(Notification.permission==='granted')return t('notifOn');if(Notification.permission==='denied')return t('notifDenied');return '';}
function enableCard(){var st=notifState();return st?'<div class="card sm" style="font-size:14px">'+st+'</div>':'<button class="btn secondary" data-act="enablenotif">'+ic('bell')+t('notifEnable')+'</button>';}
function dstart(){var d=new Date();d.setHours(0,0,0,0);return d.getTime();}
function hm(at){try{return new Date(at).toLocaleTimeString(S.lang==='ar'?'ar-JO':'en-GB',{hour:'2-digit',minute:'2-digit'});}catch(e){return '';}}

/* employee home */
LV.e_home=V.e_home=function(){if(!S.user)return _V.e_home();
 var ups=S.data.updates||[],t0=dstart(),td=ups.filter(function(u){return u.at>=t0;}),sum=td.reduce(function(s,u){return s+(u.cash||0);},0),sent=td.length>0,late=!sent&&new Date().getHours()>=14;
 var has=function(c){return td.some(function(u){return u.category===c;});};
 var tk=[['sales','tkSales'],['stock','tkStock']].map(function(x){var d=has(x[0]);return '<div style="display:flex;align-items:center;gap:10px"><span class="circle" style="width:28px;height:28px;border:0;background:'+(d?'var(--lime)':'var(--soft)')+';color:var(--forest)">'+(d?ic('check'):'')+'</span><span style="'+(d?'text-decoration:line-through;color:var(--muted)':'')+'">'+t(x[1])+'</span></div>';}).join('');
 var bars=dayBars(),mx=Math.max.apply(null,bars.map(function(b){return b.v;}).concat([1])),dn=S.lang==='ar'?['ح','ن','ث','ر','خ','ج','س']:['S','M','T','W','T','F','S'];
 var chart=bars.map(function(b,i){return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px"><div style="display:flex;align-items:flex-end;height:70px"><i style="width:16px;height:'+Math.max(4,Math.round(b.v/mx*100))+'%;background:'+(i===6?'var(--surface)':'#9fb8aa')+';border-radius:5px"></i></div><span class="muted small">'+dn[b.d.getDay()]+'</span></div>';}).join('');
 var m=(S.msgs||[])[0];
 var h='<div class="hero"><div class="row"><div class="avatar">'+esc(S.user.name.charAt(0).toUpperCase())+'</div><div class="grow"><div class="h-greet">'+t('gm')+', '+esc(S.user.name)+'</div><div class="muted small">'+(sent?t('sentToday'):t('notSent'))+'</div></div></div></div>'+
 '<div class="scroll fade"><div class="card dk"><span class="muted">'+t('today')+'</span><div class="big">'+money(sum)+'</div><span class="muted small">'+td.length+' '+t('eUpdN')+'</span></div>'+
 (late?'<div class="card sm" style="border-inline-start:5px solid var(--amber)"><b>'+t('lateRem')+'</b></div>':'')+
 (m?'<button class="card sm" data-go="e_msg" style="text-align:start;gap:4px"><span class="muted small">'+t('fromMgr')+' · '+esc(m.from)+' · '+esc(tm(m.at))+'</span><span style="font-size:16px;line-height:1.6">'+esc(m.text)+'</span></button>':'')+
 '<button class="btn primary" data-go="e_chat">'+ic('msg')+t('sendInChat')+'</button><button class="btn secondary" data-go="e_rec">'+ic('mic')+t('voiceNote')+'</button>'+
 '<div class="card sm" style="gap:12px"><b>'+t('tasksT')+'</b>'+tk+'</div>'+
 '<div class="card sm"><b>'+t('weekT')+'</b><div class="row" style="align-items:flex-end;gap:4px">'+chart+'</div></div>'+
 '<div class="sec"><h2>'+t('yourtoday')+'</h2><button class="link" data-go="e_upd">'+t('seeall')+'</button></div>'+(ups.slice(0,3).map(lupd).join('')||empty2())+'</div>'+tabs(ET,'e_home');
 return withBell(h);};

/* manager home: bell + call card */
(function(){var _mh2=LV.m_home;LV.m_home=V.m_home=function(){if(!S.user)return _V.m_home();var h=_mh2();
 var card='<button class="card ai" data-act="startcall" style="background:#fff;border:1px solid var(--line);text-align:start"><span class="circle" style="background:var(--lime);border:0;color:var(--forest)">'+ic('phone')+'</span><span class="grow"><b>'+t('callCardT')+'</b><div class="muted small">'+t('callCardD')+'</div></span></button>';
 h=h.replace('<div class="sec"><h2>'+t('latest')+'</h2>',card+'<div class="sec"><h2>'+t('latest')+'</h2>');return withBell(h);};})();

/* notifications (manager) */
V.m_notif=function(){var I=S.ins||{insights:[],silent:[]},ar=S.lang==='ar';
 var cards=(I.insights||[]).map(function(i){var hi=i.sev==='high';return '<div class="card sm" style="gap:6px;border-inline-start:5px solid '+(hi?'var(--red)':'var(--amber)')+'"><b>'+esc(ar?i.title_ar:i.title_en)+'</b><div class="muted small" style="line-height:1.6">'+esc(ar?i.why_ar:i.why_en)+'</div></div>';}).join('');
 var si=(I.silent||[]).map(function(e){return '<div class="card sm"><b>'+esc(e.name)+'</b><span class="muted small">'+t('silentT')+'</span></div>';}).join('');
 return '<div class="scroll fade" style="padding-top:56px">'+backHdr(t('notifT'),'m_home')+enableCard()+(cards+si||'<div class="card sm" style="text-align:center;padding:24px">'+t('notifNone')+'</div>')+'</div>'+tabs(MT,'m_home');};

/* manager ask: WhatsApp-style, proactive alerts, call button */
(function(){var _va=V.m_ask;V.m_ask=function(){if(!(S.live&&S.user))return _va();
 if(!S.chat.length||S.chat[0].x==='hello'){S.chat=[{ai:1,x:esc(t('askGreet'))}];((S.ins&&S.ins.insights)||[]).slice(0,2).forEach(function(i){S.chat.push({ai:1,al:1,x:'⚠ <b>'+esc(S.lang==='ar'?i.title_ar:i.title_en)+'</b><br>'+esc(S.lang==='ar'?i.why_ar:i.why_en)});});}
 var msgs=S.chat.map(function(m){return m.ai?'<div class="wb in'+(m.al?' al':'')+'"><span class="nm">Unsheet</span>'+m.x+'</div>':'<div class="wb out">'+m.x+'</div>';}).join('');
 var sug=[0,1,2,3].map(function(i){return '<button class="pill" data-act="lsug" data-i="'+i+'">'+t('sugL'+i)+'</button>';}).join('');
 return '<div class="wahdr"><div class="avatar">U</div><div class="grow"><b>Unsheet</b><div class="s">'+t('waSub')+'</div></div><button class="circle" data-act="startcall" aria-label="'+t('askCall')+'" style="background:var(--elev);border:0;color:#fff">'+ic('phone')+'</button></div>'+
 '<div class="scroll wa" id="chat">'+msgs+'<div class="chips wrap">'+sug+'</div></div><div class="inputbar"><input id="q" placeholder="'+t('askPh')+'"><button class="send" data-act="sendq" aria-label="send">'+ic('send','flip')+'</button><button class="mic" aria-label="mic" data-act="qmic">'+ic('mic')+'</button></div>'+tabs(MT,'m_ask');};})();

/* employee chat (WhatsApp-style) */
S.pend=null;
function wv(n){var o='',i,h=[8,16,10,22,14,24,9,18,12,20,8,15];for(i=0;i<12;i++)o+='<i style="height:'+h[(i+n)%12]+'px"></i>';return '<div class="wv">'+o+'</div>';}
function outBubble(txt,src,at){var secs=Math.max(3,Math.min(59,Math.round(txt.length/6)));
 return '<div class="wb out">'+(src==='voice'?'<div class="vn"><span class="ic">'+ic('play')+'</span>'+wv(txt.length)+'<span>0:'+('0'+secs).slice(-2)+'</span></div>':'')+esc(txt)+'<span class="tm">'+hm(at)+' ✓✓</span></div>';}
V.e_chat=function(){var items=[];
 (S.data.updates||[]).forEach(function(u){items.push({at:u.at,k:'o',u:u});items.push({at:u.at+1,k:'r',u:u});});
 (S.msgs||[]).forEach(function(m){items.push({at:m.at,k:'i',m:m});});
 items.sort(function(a,b){return a.at-b.at;});
 var ar=S.lang==='ar',html=items.map(function(x){
  if(x.k==='o')return outBubble(x.u.raw||x.u.summary,x.u.source,x.at);
  if(x.k==='r')return '<div class="wb in"><span class="nm">Unsheet</span>✓ '+t('waOk')+': '+esc((ar?x.u.title_ar:x.u.title_en)||x.u.summary)+(x.u.cash?' · '+money(x.u.cash):'')+'<span class="tm">'+hm(x.at)+'</span></div>';
  return '<div class="wb in"><span class="nm">'+esc(x.m.from)+'</span>'+esc(x.m.text)+'<span class="tm">'+hm(x.m.at)+'</span></div>';}).join('');
 if(S.pend)html+=outBubble(S.pend.txt,S.pend.src,S.pend.at)+'<div class="wb in"><span class="nm">Unsheet</span><span class="dots"><i></i><i></i><i></i></span></div>';
 if(!html)html='<div class="wb in">'+t('waEmpty')+'</div>';
 return '<div class="wahdr"><div class="avatar">U</div><div class="grow"><b>Unsheet</b><div class="s">'+t('waSub')+'</div></div></div><div class="scroll wa" id="wachat">'+html+'</div>'+
  '<div class="inputbar"><input id="cq" placeholder="'+(S.crec?t('waRec'):t('waPh'))+'" autocomplete="off"><button class="send" data-act="csend" aria-label="send">'+ic('send','flip')+'</button><button class="mic'+(S.crec?' rec':'')+'" data-act="cmic" aria-label="mic">'+ic('mic')+'</button></div>'+tabs(ET,'e_chat');};
function listenOnce(cb,done){var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){flash(t('recOff'));return null;}
 var r=new SR();r.lang=S.lang==='ar'?'ar-JO':'en-US';r.interimResults=false;r.continuous=false;
 r.onresult=function(e){var s='';for(var i=0;i<e.results.length;i++)s+=e.results[i][0].transcript;cb(s);};
 r.onerror=function(e){if(e.error==='not-allowed'||e.error==='service-not-allowed')flash(t('recDenied'));done();};r.onend=done;
 try{r.start();}catch(x){done();return null;}return r;}
function chatSend(){var inp=document.getElementById('cq'),txt=inp?(inp.value||'').trim():'';if(!txt||S.pend)return;var src=S.cvoice?'voice':'text';S.cvoice=false;S.pend={txt:txt,src:src,at:Date.now()};render();
 api('updates',{method:'POST',body:{text:txt,source:src}}).then(function(){return new Promise(function(ok){setTimeout(ok,900);});}).then(function(){return refresh(true);}).then(function(){S.pend=null;render();}).catch(function(){S.pend=null;flash(t('errNet'));});}

/* simulated phone call from Unsheet to the manager */
var ringT=null,actx=null;
function ringStart(){try{actx=new (window.AudioContext||window.webkitAudioContext)();var beep=function(){if(!actx)return;var o=actx.createOscillator(),g=actx.createGain();o.frequency.value=480;g.gain.value=.08;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+.4);};beep();ringT=setInterval(beep,1400);}catch(e){}try{if(navigator.vibrate)navigator.vibrate([400,300,400,300,400]);}catch(e){}}
function ringStop(){clearInterval(ringT);ringT=null;try{if(actx)actx.close();}catch(e){}actx=null;try{if(navigator.vibrate)navigator.vibrate(0);}catch(e){}}
function callText(){var top=((S.ins&&S.ins.insights)||[])[0],ar=S.lang==='ar',pre='';if(top&&top.sev==='high')pre=t('urgent')+(ar?top.title_ar+'. '+top.why_ar:top.title_en+'. '+top.why_en)+' ';return pre+(S.cbrief||'');}
function callOverlay(){if(!S.lcall)return '';var ar=S.lang==='ar';
 if(S.lcall==='ring')return '<div class="callov"><div class="avatar ringav">U</div><h2>Unsheet</h2><div class="muted" style="color:var(--muted-d)">'+t('calling2')+'</div><div class="muted small" style="color:var(--muted-d)">'+t('callSim')+'</div><div class="btns"><button class="cbtn r" data-act="endc" aria-label="'+t('decline')+'">'+ic('phone')+'</button><button class="cbtn g" data-act="ansc" aria-label="'+t('accept')+'">'+ic('phone')+'</button></div></div>';
 return '<div class="callov"><div class="avatar">U</div><h2>Unsheet</h2><div class="muted" id="ct" style="color:var(--muted-d)">0:00</div><div class="cap">'+esc(callText())+'</div><div class="btns"><button class="cbtn r" data-act="endc" aria-label="'+t('endC')+'">'+ic('phone')+'</button></div></div>';}
var _render3=render;render=function(){_render3();
 if(S.screen==='e_chat'){var c=document.getElementById('wachat');if(c)c.scrollTop=c.scrollHeight;var q=document.getElementById('cq');if(q)q.addEventListener('keydown',function(e){if(e.key==='Enter')chatSend();});}
 if(S.lcall)app.insertAdjacentHTML('beforeend',callOverlay());};
function endCall(){ringStop();clearInterval(S.ctT);try{speechSynthesis.cancel();}catch(e){}S.lcall=null;render();}

/* wiring */
LET=[['e_home','home','home'],['e_chat','msg','tChat'],['e_upd','list','myupd'],['e_pro','user','profile']];
var _go3=go;go=function(s){if(S.live&&S.user){if(s==='e_msg'||s==='m_notif'){markSeen();}if(s==='e_chat')loadMsgs();if(s==='e_msg'||s==='e_chat'||s==='e_home')loadMsgs();}_go3(s);};
app.addEventListener('click',function(e){if(!S.live)return;var el=e.target.closest('[data-act]');if(!el)return;var a=el.dataset.act;
 if(a==='bell'){try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission();}catch(x){}go(S.user.role==='manager'?'m_notif':'e_msg');}
 else if(a==='enablenotif'){try{Notification.requestPermission().then(function(){render();});}catch(x){}}
 else if(a==='csend')chatSend();
 else if(a==='cmic'){if(S.crec)return;S.crec=listenOnce(function(txt){var q=document.getElementById('cq');if(q)q.value=txt;S.cvoice=true;},function(){S.crec=null;var v=(document.getElementById('cq')||{}).value;render();var q=document.getElementById('cq');if(q&&v)q.value=v;});render();}
 else if(a==='lsug'){ask(t('sugL'+el.dataset.i));}
 else if(a==='qmic'){listenOnce(function(txt){ask(txt);},function(){});}
 else if(a==='startcall'){S.lcall='ring';S.cbrief='';api('briefing?lang='+S.lang).then(function(r){S.cbrief=r.text;}).catch(function(){});ringStart();render();}
 else if(a==='ansc'){ringStop();S.lcall='talk';var t0=Date.now();render();clearInterval(S.ctT);S.ctT=setInterval(function(){var s=Math.floor((Date.now()-t0)/1000),x=document.getElementById('ct');if(x)x.textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2);},1000);
  try{var u=new SpeechSynthesisUtterance(callText());u.lang=S.lang==='ar'?'ar-SA':'en-US';u.onend=function(){};speechSynthesis.cancel();speechSynthesis.speak(u);}catch(x){}}
 else if(a==='endc')endCall();
},true);
setInterval(function(){if(!(S.live&&S.token&&S.user&&!document.hidden))return;
 if(S.user.role==='employee')api('messages').then(function(r){var n=(r.messages||[]).length;var ch=n!==(S.msgs||[]).length;S.msgs=r.messages||[];notifyCheck();if(ch&&(S.screen==='e_home'||S.screen==='e_msg'||(S.screen==='e_chat'&&!S.pend&&!(document.getElementById('cq')||{}).value)))render();}).catch(function(){});
 else notifyCheck();},12000);
setTimeout(function(){if(S.live&&S.user&&S.user.role==='employee')loadMsgs().then(function(){S.lastUn=unread();});else if(S.live&&S.user)S.lastUn=unread();},2500);


/* ===== manager dashboard v4: date range, hero chart, top employees ===== */
(function(){
Object.assign(TX.en,{demoT:'Dashboard looks empty?',demoD:'Load sample data (Rana, Omar, Lina) to see it full. You can remove it anytime.',demoB:'Load demo data',demoOn:'Showing demo data',demoClr:'Remove demo data',dr7:'7 days',dr30:'30 days',drY:'Year',drC:'From – To',salesR:'Sales',vsPrev:'vs previous period',tUpd:'Updates',tOpen:'Stock & repairs',attn:'Needs your attention',topEmp:'Top employees',noSalesR:'No sales in this period yet',pickD:'Choose dates',dFrom:'From',dTo:'To',dApply:'Apply',dPick:'Pick a date'});
Object.assign(TX.ar,{demoT:'اللوحة فاضية؟',demoD:'حمّل بيانات تجريبية (رنا، عمر، لينا) لتشوفها معبّاية. بتقدر تشيلها بأي وقت.',demoB:'حمّل بيانات تجريبية',demoOn:'عم نعرض بيانات تجريبية',demoClr:'شيل البيانات التجريبية',dr7:'7 أيام',dr30:'30 يوم',drY:'سنة',drC:'من – إلى',salesR:'المبيعات',vsPrev:'مقارنة بالفترة السابقة',tUpd:'التحديثات',tOpen:'مخزون وصيانة',attn:'بدها انتباهك',topEmp:'أفضل الموظفين',noSalesR:'ما في مبيعات بهالفترة لسا',pickD:'حدد التواريخ',dFrom:'من',dTo:'إلى',dApply:'تطبيق',dPick:'اختر تاريخ'});
var DAY=864e5;
function d0(ts){var d=new Date(ts);d.setHours(0,0,0,0);return d.getTime();}
function fmt(ts,y){try{return new Intl.DateTimeFormat(S.lang==='ar'?'ar-u-nu-latn':'en-GB',y?{day:'numeric',month:'short',year:'numeric'}:{day:'numeric',month:'short'}).format(new Date(ts));}catch(e){return new Date(ts).toDateString();}}
function rng(){var t0=d0(Date.now());if(S.rng==='c'&&S.rf){return {a:S.rf,b:(S.rt||S.rf)+DAY};}var n=S.rng===30?30:S.rng===365?365:7;return {a:t0-(n-1)*DAY,b:t0+DAY};}
function inR(list,a,b){return list.filter(function(u){return u.at>=a&&u.at<b;});}
function sum(list){return list.reduce(function(s,u){return s+(u.cash||0);},0);}
function series(list,a,b){var days=Math.round((b-a)/DAY),nb=days<=31?days:12,w=(b-a)/nb,out=[],i;for(i=0;i<nb;i++){var x=a+i*w,y=x+w;out.push({at:x,v:sum(list.filter(function(u){return u.at>=x&&u.at<y&&u.cash;}))});}return {days:days,pts:out};}
function dayL(ts){var dn=S.lang==='ar'?['ح','ن','ث','ر','خ','ج','س']:['S','M','T','W','T','F','S'];return dn[new Date(ts).getDay()];}
function calHtml(){var C=S.cal;if(!C)return '';var y=C.y,m=C.m,first=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate(),cells='',i;
 for(i=0;i<first;i++)cells+='<div></div>';
 for(i=1;i<=dim;i++){var ts=new Date(y,m,i).getTime(),inr=C.a&&ts>=C.a&&ts<=(C.b||C.a),edge=(C.a&&ts===C.a)||(C.b&&ts===C.b);
  cells+='<button data-act="cday" data-t="'+ts+'" style="height:40px;border:0;font:inherit;font-size:15px;cursor:pointer;'+(edge?'background:var(--forest);color:#fff;font-weight:700;border-radius:20px;':inr?'background:var(--lime);color:var(--forest);font-weight:600;':'background:transparent;color:var(--text);')+'">'+i+'</button>';}
 var mn=new Intl.DateTimeFormat(S.lang==='ar'?'ar-u-nu-latn':'en-GB',{month:'long',year:'numeric'}).format(new Date(y,m,1));
 var dn=S.lang==='ar'?['ح','ن','ث','ر','خ','ج','س']:['S','M','T','W','T','F','S'];
 return '<div data-act="ccal" style="position:absolute;inset:0;background:rgba(16,42,35,.5);z-index:30"></div><div style="position:absolute;left:0;right:0;bottom:0;z-index:31;background:#fff;border-radius:28px 28px 0 0;padding:18px 20px calc(env(safe-area-inset-bottom) + 20px);color:var(--text)">'+
 '<div style="width:40px;height:4px;background:var(--line);border-radius:2px;margin:0 auto 12px"></div><div class="row between"><h2 style="margin:0">'+t('pickD')+'</h2><button data-act="ccal" class="link" aria-label="close" style="font-size:22px">✕</button></div>'+
 '<div style="display:flex;gap:10px;margin:14px 0"><div class="card sm" style="flex:1;padding:10px 12px"><span class="muted small">'+t('dFrom')+'</span><b>'+(C.a?fmt(C.a,1):'—')+'</b></div><div class="card sm" style="flex:1;padding:10px 12px"><span class="muted small">'+t('dTo')+'</span><b>'+(C.b?fmt(C.b,1):(C.a?fmt(C.a,1):'—'))+'</b></div></div>'+
 '<div style="direction:ltr"><div class="row between" style="margin-bottom:8px"><button data-act="cmv" data-d="-1" class="link" style="font-size:24px;padding:0 12px">‹</button><b>'+mn+'</b><button data-act="cmv" data-d="1" class="link" style="font-size:24px;padding:0 12px">›</button></div>'+
 '<div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:12px;color:var(--muted);margin-bottom:4px">'+dn.map(function(x){return '<span>'+x+'</span>';}).join('')+'</div><div style="display:grid;grid-template-columns:repeat(7,1fr);row-gap:4px">'+cells+'</div></div>'+
 '<button class="btn primary'+(C.a?'':' disabled')+'" data-act="capply" style="margin-top:16px;background:var(--forest);color:#fff">'+t('dApply')+'</button></div>';}
function dash(){
 var R=rng(),all=S.data.updates||[],cur=inR(all,R.a,R.b),len=R.b-R.a,prev=inR(all,R.a-len,R.a),sc=sum(cur),sp=sum(prev),pct=sp?Math.round((sc-sp)/sp*100):null,se=series(cur,R.a,R.b),mx=Math.max.apply(null,se.pts.map(function(p){return p.v;}).concat([1]));
 var bars=se.pts.map(function(p,i){var hgt=Math.max(5,Math.round(p.v/mx*80));return '<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;height:100%"><i style="display:block;width:100%;height:'+hgt+'px;border-radius:6px;background:'+(i===se.pts.length-1?'var(--lime)':'rgba(191,232,209,.28)')+'"></i>'+(se.days<=7?'<span class="muted" style="font-size:11px">'+dayL(p.at)+'</span>':'')+'</div>';}).join('');
 var lbl=se.days>7?'<div class="row between muted" style="font-size:11px;margin-top:-6px"><span>'+fmt(R.a)+'</span><span>'+fmt(R.b-DAY)+'</span></div>':'';
 var pc=function(i,k,n){return '<button class="pill'+(S.rng===i?' on':'')+'" data-act="setr" data-n="'+i+'">'+t(k)+'</button>';};
 var chips='<div class="chips" style="flex-wrap:wrap;overflow:visible">'+pc(7,'dr7')+pc(30,'dr30')+pc(365,'drY')+'<button class="pill'+(S.rng==='c'?' on':'')+'" data-act="opencal">📅 '+(S.rng==='c'&&S.rf?fmt(S.rf)+' – '+fmt(S.rt||S.rf):t('drC'))+'</button></div>';
 var openN=cur.filter(function(u){return u.category==='stock'||u.category==='repairs';}).length;
 var tiles='<div class="grid2"><div class="card tile"><span class="muted small">'+t('tUpd')+'</span><b>'+cur.length+'</b></div><div class="card tile"><span class="muted small">'+t('tOpen')+'</span><b>'+openN+'</b></div></div>';
 var I=S.ins||{insights:[],silent:[]},ar=S.lang==='ar';
 var nI=(I.insights||[]).length,nS=(I.silent||[]).length;
 var op=!!S.attnOpen,ch='<span style="display:inline-block;transition:transform .2s;transform:rotate('+(op?'-90':(ar?'180':'90'))+'deg)">'+ic('fwd')+'</span>';
 var dot=function(hi){return '<span style="width:8px;height:8px;border-radius:50%;flex:none;margin-top:6px;background:'+(hi?'var(--red)':'var(--amber)')+'"></span>';};
 var brief=(I.insights||[]).slice(0,2).map(function(i){return '<div style="display:flex;gap:8px;align-items:center;font-size:14px;font-weight:600;padding-top:6px">'+dot(i.sev==='high').replace('margin-top:6px;','')+'<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(ar?i.title_ar:i.title_en)+'</span></div>';}).join('');
 var more=(nI+nS)>2?'<span class="muted small">+'+(nI+nS-2)+'</span>':'';
 var silentB=nS&&nI<2?'<div style="font-size:14px;font-weight:600;padding-top:6px">'+esc(I.silent[0].name)+' \u00b7 '+t('silentT')+'</div>':'';
 var full=(I.insights||[]).map(function(i){return '<div style="display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--line)">'+dot(i.sev==='high')+'<div style="min-width:0"><div style="font-size:14px;font-weight:700">'+esc(ar?i.title_ar:i.title_en)+'</div><div class="muted" style="font-size:13px;line-height:1.55;margin-top:3px">'+esc(ar?i.why_ar:i.why_en)+'</div></div></div>';}).join('')+(I.silent||[]).map(function(x){return '<div style="display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)"><div style="font-size:14px;font-weight:700">'+esc(x.name)+' \u00b7 '+t('silentT')+'</div><button class="pill on" style="padding:6px 14px;font-size:13px;flex:none" data-act="remind" data-p="'+esc(x.phone)+'">'+t('remind')+'</button></div>';}).join('');
 var attn=(nI+nS)?'<div class="card" style="padding:12px 14px;gap:0;border-color:var(--red)"><button data-act="attnt" style="all:unset;cursor:pointer;display:block;width:100%;box-sizing:border-box"><div class="row between"><b style="color:var(--red);font-size:14px">'+t('attn')+' \u00b7 '+(nI+nS)+'</b><span class="row" style="gap:8px;align-items:center">'+(op?'':more)+ch+'</span></div>'+(op?'':brief+silentB)+'</button>'+(op?'<div style="margin-top:6px">'+full+'</div>':'')+'</div>':'<div class="card sm" style="flex-direction:row;align-items:center;gap:10px;padding:10px 14px"><span class="circle" style="background:var(--lime);border:0;color:var(--forest);width:30px;height:30px">'+ic('check')+'</span><span style="font-size:14px">'+t('invOk')+'</span></div>';
 var by={};cur.forEach(function(u){if(u.cash)by[u.by]=(by[u.by]||0)+u.cash;});var top=Object.keys(by).map(function(k){return {n:k,v:by[k]};}).sort(function(a,b){return b.v-a.v;}).slice(0,3),tm=Math.max.apply(null,top.map(function(x){return x.v;}).concat([1]));
 var emp='<div class="card"><b>'+t('topEmp')+'</b>'+(top.length?top.map(function(x){return '<div style="display:flex;align-items:center;gap:12px;padding-top:10px"><div class="avatar" style="width:36px;height:36px;font-size:15px;background:var(--forest)">'+esc(x.n.charAt(0).toUpperCase())+'</div><div style="flex:1"><div class="row between" style="font-weight:600"><span>'+esc(x.n)+'</span><span>'+money(Math.round(x.v))+'</span></div><div class="track" style="margin-top:6px"><i style="width:'+Math.round(x.v/tm*100)+'%;background:var(--forest)"></i></div></div></div>';}).join(''):'<div class="muted small" style="padding-top:8px">'+t('noSalesR')+'</div>')+'</div>';
 var call='<button class="card ai" data-act="startcall" style="background:#fff;border:1px solid var(--line);text-align:start"><span class="circle" style="background:var(--lime);border:0;color:var(--forest)">'+ic('phone')+'</span><span class="grow"><b>'+t('callCardT')+'</b><div class="muted small">'+t('callCardD')+'</div></span></button>';
 var brief='<button class="card ai" data-go="m_brief" style="background:var(--surface);color:#fff;text-align:start"><span class="circle" style="background:var(--lav);border:0;color:var(--forest)">'+ic('play')+'</span><span class="grow"><b>'+t('brief')+'</b></span>'+ic('fwd','flip')+'</button>';
 var up=all.slice(0,3).map(lupd).join('')||empty2();
 var hero='<div class="hero hb">'+bell()+'<div class="row"><div class="avatar">'+esc((S.user.name||'?').charAt(0).toUpperCase())+'</div><div class="grow"><div class="h-greet">'+t('gm')+', '+esc(S.user.name)+'</div><div class="muted small">'+inR(all,d0(Date.now()),d0(Date.now())+DAY).length+t('updCount')+'</div></div></div>'+
  '<div><div class="muted small">'+t('salesR')+' · '+fmt(R.a)+' – '+fmt(R.b-DAY)+'</div><div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap"><span class="big">'+money(Math.round(sc))+'</span>'+(pct!==null?'<span style="font-size:14px;font-weight:700;color:'+(pct>=0?'var(--lime)':'#ff9d96')+'">'+(pct>=0?'▲ ':'▼ ')+Math.abs(pct)+'%</span>':'')+'</div>'+(pct!==null?'<div class="muted" style="font-size:12px">'+t('vsPrev')+'</div>':'')+'</div>'+
  '<div style="display:flex;gap:'+(se.days>14?3:6)+'px;align-items:flex-end;height:'+(se.days<=7?'104':'90')+'px">'+bars+'</div>'+lbl+'</div>';
 var hasDemo=all.some(function(u){return u.demo;});
 var demoCard=all.length?'':'<div class="card" style="gap:10px"><b>'+t('demoT')+'</b><span class="muted small" style="line-height:1.6">'+t('demoD')+'</span><button class="btn primary" data-act="demoload" style="padding:13px">'+t('demoB')+'</button></div>';
 var demoNote=hasDemo?'<div class="row between muted small"><span>'+t('demoOn')+'</span><button class="link" data-act="democlear" style="font-size:13px;text-decoration:underline">'+t('demoClr')+'</button></div>':'';
 return hero+'<div class="scroll fade">'+demoCard+chips+demoNote+tiles+attn+emp+((all).length?'':teamCard())+call+brief+'<div class="sec"><h2>'+t('latest')+'</h2><button class="link" data-go="m_act">'+t('seeall')+'</button></div>'+up+'</div>'+tabs(LMT,'m_home')+calHtml();}
LV.m_home=V.m_home=function(){if(!S.user)return _V.m_home();return dash();};
S.rng=S.rng||7;
app.addEventListener('click',function(e){var el=e.target.closest('[data-act]');if(!el)return;var a=el.dataset.act,C=S.cal;
 if(a==='attnt'){S.attnOpen=!S.attnOpen;render();}
 else if(a==='setr'){S.rng=+el.dataset.n;render();}
 else if(a==='opencal'){var R=rng(),n=new Date(S.rf||R.a);S.cal={y:n.getFullYear(),m:n.getMonth(),a:S.rng==='c'?S.rf:null,b:S.rng==='c'?S.rt:null};render();}
 else if(a==='ccal'){S.cal=null;render();}
 else if(a==='cmv'&&C){var m=C.m+(+el.dataset.d);C.y+=Math.floor(m/12);C.m=((m%12)+12)%12;render();}
 else if(a==='cday'&&C){var ts=+el.dataset.t;if(!C.a||C.b){C.a=ts;C.b=null;}else if(ts<C.a){C.b=C.a;C.a=ts;}else C.b=ts;render();}
 else if(a==='demoload'||a==='democlear'){var bt=el;bt.classList.add('disabled');api('demo',{method:'POST',body:a==='democlear'?{clear:true}:{}}).then(function(){return refresh(false);}).catch(function(){bt.classList.remove('disabled');});}
 else if(a==='capply'&&C&&C.a){S.rng='c';S.rf=C.a;S.rt=C.b||C.a;S.cal=null;render();}
},true);
})();

})();
