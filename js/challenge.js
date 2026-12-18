// Real-life challenge: take what you learned out of the app and use it with a real person.
// Rules (agreed with the owner, 17 Dec 2026):
// - Unlocked by progress, never by the calendar: each unit's main challenge appears once the whole
//   unit is finished. Only one challenge is open at a time; "Later" folds it into a small line on
//   Home (no repeat nagging) and a challenge that is done or skipped never comes back.
// - Where the learner is (asked once after choosing the Speak path, changeable in Me):
//   trip  = on a trip in Thailand: up to 1 new challenge a day (extra challenges from single
//           lessons too); trip mode ends by itself 14 days after it was switched on.
//   live  = lives or works in Thailand: at most 2 new challenges a week, one per finished unit.
//   home  = not in Thailand: the same challenges, done at home (record yourself, a Thai friend on a call).
// - Reading path: reading challenges (words on a menu, a message from grandma, a story aloud),
//   unlocked by correct answers in the Read quiz.
// - XP (owner, 17 Dec): the learner reports Done (+20 XP) / Partly (+10 XP) / Not yet (nothing, kept for later). A finished challenge can make a
//   picture card to keep or share; a photo is optional, stays in this page only and is never uploaded.
// Kept on this device (localStorage).
(function(){
const KEY='tewthai-challenge',TRIP_DAYS=14,WEEK_MAX=2,XP={done:20,part:10};
const today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)};
const load=()=>{try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');return {where:j.where||null,trip:j.trip||null,cur:j.cur||null,off:j.off||[],res:j.res||{},later:!!j.later,step:j.step||'brief',opt:j.opt||{photo:true,th:true,ro:true}}}catch(e){return {where:null,trip:null,cur:null,off:[],res:{},later:false,step:'brief',opt:{photo:true,th:true,ro:true}}}};
let DB=load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};
const LS=()=>window.TEWTHAI_LESSONS||{};
const RD=()=>window.TEWTHAI_READ;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---- the challenges ------------------------------------------------------------------------
// u: unit (0-based), need: lessons that must be finished, main: the unit's own challenge
// (extras only come in trip mode), L: [lesson, phrase index] lines to say.
const SPEAK=[
 {id:'s1',u:0,main:1,need:[1,2,3,4],ic:'👋',t:['ทักทายและขอบคุณ','Greet and thank someone'],
  go:['ทักทายพนักงานร้านหรือโรงแรม ถามว่าสบายดีไหม แล้วขอบคุณตอนออกมา','Say hello to someone at a shop or your hotel, ask how they are, and thank them as you leave.'],
  home:['วิดีโอคอลกับเพื่อนคนไทย หรืออัดเสียงตัวเอง: ทักทาย ถามว่าสบายดีไหม แล้วขอบคุณ','Video-call a Thai friend, or record yourself: say hello, ask how they are, and say thank you.'],
  brag:['ฉันทักทายเป็นภาษาไทยแล้ว!','I said hello in Thai!'],L:[[1,0],[1,1],[1,4]]},
 {id:'s1b',u:0,need:[2],ic:'🙋',t:['บอกว่ากำลังเรียนภาษาไทย','Tell someone you are learning Thai'],
  go:['บอกคนไทยที่คุยด้วยว่ากำลังเรียนภาษาไทย แล้วถามว่าเขามาจากไหน','Tell a Thai person you are learning Thai, then ask where they are from.'],
  home:['อัดเสียงตัวเองแนะนำตัว หรือพูดกับเพื่อนคนไทยทางวิดีโอคอล','Record yourself introducing yourself, or say it to a Thai friend on a video call.'],
  brag:['ฉันบอกคนไทยว่ากำลังเรียนภาษาไทย!','I told someone I am learning Thai!'],L:[[2,11],[2,10],[2,5]]},
 {id:'s2',u:1,main:1,need:[5,6,7],ic:'📅',t:['ชวนเพื่อนไปกินข้าว','Make a plan with someone'],
  go:['ถามเพื่อนหรือเพื่อนร่วมงานคนไทยว่าว่างไหม แล้วชวนไปกินข้าวเที่ยง','Ask a Thai friend or co-worker if they are free, and invite them to lunch.'],
  home:['ส่งข้อความเสียงหาเพื่อนคนไทย ชวนไปกินข้าว หรืออัดเสียงตัวเองพูด','Send a Thai friend a voice message inviting them to lunch, or record yourself saying it.'],
  brag:['ฉันชวนเพื่อนไปกินข้าวเป็นภาษาไทย!','I made a plan in Thai!'],L:[[6,5],[5,11],[7,8]]},
 {id:'s2b',u:1,need:[7],ic:'🙅',t:['ปฏิเสธอย่างสุภาพ','Say no thanks politely'],
  go:['เวลามีคนขายของหรือคนขับตุ๊กตุ๊กชวน ลองปฏิเสธเป็นภาษาไทย','When a seller or tuk-tuk driver offers something, say no thanks in Thai.'],
  home:['อัดเสียงตัวเองตอบ "ไม่เอา ขอบคุณ" ให้เป็นธรรมชาติที่สุด','Record yourself saying "no thanks" as naturally as you can.'],
  brag:['ฉันปฏิเสธเป็นภาษาไทยอย่างสุภาพ!','I said no thanks in Thai!'],L:[[7,4],[7,7]]},
 {id:'s3',u:2,main:1,need:[8,9,10,11],ic:'🍜',t:['สั่งอาหารที่ร้านริมทาง','Order a meal at a food stall'],
  go:['สั่งอาหารหนึ่งจานที่ร้านริมทาง บอกระดับความเผ็ด แล้วถามราคา','Order one dish at a street stall, say how spicy, and ask how much.'],
  home:['เปิดเมนูร้านไทยในเน็ต แล้วอัดเสียงตัวเองสั่งอาหาร หรือสั่งจริงที่ร้านไทยใกล้บ้าน','Open a Thai menu online and record yourself ordering, or order for real at a Thai restaurant near you.'],
  brag:['ฉันสั่งอาหารเป็นภาษาไทย!','I ordered my food in Thai!'],L:[[8,1],[8,5],[8,10]]},
 {id:'s3b',u:2,need:[10],ic:'☕',t:['สั่งเครื่องดื่มที่คาเฟ่','Order a drink at a café'],
  go:['สั่งกาแฟหรือชาเย็นที่คาเฟ่ บอกความหวาน และบอกว่ากลับบ้าน','Order an iced coffee or tea at a café, say how sweet, and say it is to go.'],
  home:['อัดเสียงตัวเองสั่งเครื่องดื่มที่ชอบ แล้วฟังกลับ','Record yourself ordering your favourite drink, then listen back.'],
  brag:['ฉันสั่งเครื่องดื่มเป็นภาษาไทย!','I ordered my drink in Thai!'],L:[[10,0],[10,1],[10,8]]},
 {id:'s4',u:3,main:1,need:[12,13,14],ic:'🧭',t:['ถามทาง','Ask the way'],
  go:['ถามทางไปสถานีรถไฟฟ้าหรือห้องน้ำ กับคนที่เดินผ่านหรือ รปภ.','Ask a passer-by or a guard the way to the station or the toilet.'],
  home:['ให้เพื่อนคนไทยเล่นเป็นคนบอกทางในวิดีโอคอล หรืออัดเสียงตัวเองถามทาง','Ask a Thai friend on a video call to play the passer-by, or record yourself asking.'],
  brag:['ฉันถามทางเป็นภาษาไทย!','I asked the way in Thai!'],L:[[13,0],[13,1],[13,3]]},
 {id:'s4b',u:3,need:[12],ic:'🚕',t:['นั่งแท็กซี่','Take a taxi in Thai'],
  go:['บอกคนขับให้เปิดมิเตอร์ บอกให้จอด แล้วถามราคา','Ask the driver to turn on the meter, tell them where to stop, and ask how much.'],
  home:['อัดเสียงตัวเองเป็นผู้โดยสาร: เปิดมิเตอร์ จอดตรงนี้ เท่าไหร่','Record yourself as the passenger: meter on, stop here, how much.'],
  brag:['ฉันนั่งแท็กซี่โดยพูดภาษาไทย!','I took a taxi in Thai!'],L:[[12,2],[12,10],[12,12]]},
 {id:'s5',u:4,main:1,need:[15,16,17],ic:'🏷️',t:['ถามราคาและต่อราคาที่ตลาด','Ask a price and bargain at a market'],
  go:['ที่ตลาด ถามราคาของหนึ่งชิ้น ขอลดราคา แล้วตกลงซื้อ (หรือปฏิเสธอย่างสุภาพ)','At a market, ask the price of one thing, ask for a discount, then agree (or politely say no).'],
  home:['ให้เพื่อนคนไทยเล่นเป็นแม่ค้า หรืออัดเสียงตัวเองต่อราคา','Ask a Thai friend to play the seller, or record yourself bargaining.'],
  brag:['ฉันต่อราคาเป็นภาษาไทย!','I bargained in Thai!'],L:[[15,0],[16,1],[16,9]]},
 {id:'s5b',u:4,need:[17],ic:'👕',t:['ขอลองเสื้อ','Try something on'],
  go:['ขอลองเสื้อผ้า ถามไซซ์อื่น แล้วบอกว่าพอดีหรือไม่พอดี','Ask to try something on, ask for another size, and say if it fits.'],
  home:['อัดเสียงตัวเองขอลองเสื้อและถามไซซ์','Record yourself asking to try something on and asking for a size.'],
  brag:['ฉันซื้อเสื้อผ้าโดยพูดภาษาไทย!','I shopped for clothes in Thai!'],L:[[17,8],[17,0],[17,12]]},
 {id:'s6',u:5,main:1,need:[18,19,20],ic:'🏪',t:['ภารกิจร้านสะดวกซื้อ','Convenience store challenge'],
  go:['ซื้อขนมหรืออาหารที่ร้านสะดวกซื้อ ขอให้อุ่น ขอหลอด และบอกว่าไม่รับถุง','Buy a snack or a meal at a convenience store: ask them to heat it, ask for a straw, and say no bag.'],
  home:['อัดเสียงตัวเองเป็นลูกค้าที่เคาน์เตอร์ แล้วฟังกลับ','Record yourself as the customer at the counter, then listen back.'],
  brag:['ฉันซื้อขนมเป็นภาษาไทย!','I bought my snack in Thai!'],L:[[20,0],[20,3],[20,2]]},
 {id:'s6b',u:5,need:[19],ic:'💊',t:['ซื้อยาที่ร้านขายยา','Ask at a pharmacy'],
  go:['ที่ร้านขายยา บอกอาการ แล้วถามว่ากินยังไง กินวันละกี่ครั้ง','At a pharmacy, say how you feel and ask how and how often to take the medicine.'],
  home:['อัดเสียงตัวเองเล่าอาการและถามวิธีกินยา','Record yourself describing how you feel and asking how to take the medicine.'],
  brag:['ฉันซื้อยาโดยพูดภาษาไทย!','I asked at a pharmacy in Thai!'],L:[[19,0],[19,10],[19,11]]},
 {id:'s7',u:6,main:1,need:[21,22],ic:'💬',t:['คุยเล่นแบบคนไทย','Small talk like a local'],
  go:['ทักคนไทยที่รู้จักแบบที่คนไทยทักกัน: กินข้าวยัง ร้อนนะ แล้วชมอาหาร','Greet someone you know the Thai way: ask if they have eaten, say it is hot, and praise the food.'],
  home:['คุยกับเพื่อนคนไทยทางวิดีโอคอลโดยใช้ประโยคเหล่านี้','Use these lines with a Thai friend on a video call.'],
  brag:['ฉันคุยเล่นแบบคนไทยแล้ว!','I made small talk like a local!'],L:[[21,0],[21,2],[21,3]]},
 {id:'s7b',u:6,need:[22],ic:'🎉',t:['ใช้คำสแลงกับเพื่อน','Use slang with a friend'],
  go:['ใช้คำสแลงหนึ่งคำกับเพื่อนคนไทย แล้วดูว่าเขาขำไหม','Use one slang word with a Thai friend and see if they laugh.'],
  home:['ส่งข้อความเสียงหาเพื่อนคนไทยโดยใช้คำสแลงหนึ่งคำ','Send a Thai friend a voice message with one slang word.'],
  brag:['ฉันพูดสแลงไทยกับเพื่อนแล้ว!','I used Thai slang with a friend!'],L:[[22,3],[22,8],[22,1]]}
];
// reading path: unlocked by correct answers in the Read quiz (state.ok). W: words / lines (taught syllables only)
const READ=[
 {id:'r1',ok:8,ic:'📖',t:['อ่านเมนูไทย','Read a Thai menu'],
  go:['ที่ร้านอาหารไทย ร้านค้า หรือบนห่อขนมใกล้บ้าน หาคำที่อ่านออก 3 คำ แล้วอ่านออกเสียง','At a Thai restaurant, a shop or on a snack packet near you, find 3 words you can read and read them out loud.'],
  brag:['ฉันอ่านคำไทยได้เองแล้ว!','I read Thai words by myself!'],W:['มี','ดี','ปู','ตา','มา','ไป'],words:1},
 {id:'r2',ok:20,ic:'💌',t:['ข้อความจากคุณยาย','A message from grandma'],
  go:['ให้คุณยาย คุณตา หรือพ่อแม่ ส่งข้อความสั้นๆ ที่ใช้ตัวอักษรที่เรียนแล้ว (แบบตัวอย่าง) แล้วอ่านออกเสียงให้เขาฟัง','Ask grandma, grandpa or a parent to send a short message with letters you know (like the one below), then read it aloud to them.'],
  brag:['ฉันอ่านข้อความจากคุณยายได้!','I read a message from grandma!'],W:['ตา มา ดู โม'],msg:1},
 {id:'r3',ok:40,ic:'🏠',t:['อ่านนิทานให้ที่บ้านฟัง','Read a story to your family'],
  go:['อ่านนิทานเรื่องนี้ออกเสียงให้คนที่บ้านฟัง ลองปิดคาราโอเกะก่อนอ่าน','Read this story aloud to someone at home. Try it with karaoke off first.'],
  brag:['ฉันอ่านนิทานไทยให้ที่บ้านฟัง!','I read a Thai story to my family!'],W:['ตา มี ปู','ปู ไป รู','ตา ไป ดู รู','ปู ไว']}
];
const ALL=SPEAK.concat(READ);
const byId=id=>ALL.find(c=>c.id===id);
const isRead=c=>c&&c.id[0]==='r';

// ---- where am I / how often ----------------------------------------------------------------
// trip mode ends by itself: a tourist who has gone home gets at-home challenges from then on
const where=()=>{if(DB.where==='trip'&&DB.trip!=null&&today()-DB.trip>=TRIP_DAYS){DB.where='home';DB.trip=null;save()}return DB.where||'live'};
const tripDay=()=>DB.trip==null?1:today()-DB.trip+1;
const setWhere=w=>{if(w==='trip'){if(DB.where!=='trip')DB.trip=today()}else DB.trip=null;DB.where=w;save()};
const atHome=c=>!isRead(c)&&where()==='home';

const unlocked=(c,App)=>{if(isRead(c)){const R=RD();return !!R&&(R.state.ok||0)>=c.ok}
 // a unit's main challenge waits for that unit's review (unitreview.js), when there is one
 const UR=window.TEWTHAI_UNITREVIEW;if(c.main&&UR&&!UR.isDone(c.u))return false;
 return c.need.every(k=>App.S.completedLessons.has(k))};
const eligible=App=>{const read=App.S.track==='read',trip=where()==='trip';
 return (read?READ:SPEAK).filter(c=>!DB.res[c.id]&&(read||trip||c.main)&&unlocked(c,App))};
const canOffer=()=>{const d=today();if(where()==='trip')return !DB.off.includes(d);return DB.off.filter(x=>x>d-7).length<WEEK_MAX};
// one open challenge at a time; a new one only after it is done or skipped, and within the limits
// switching path (Speak <-> Read) drops the open challenge without marking it, so it can come back later
const offer=App=>{if(DB.cur){const c=byId(DB.cur);if(c&&isRead(c)===(App.S.track==='read'))return c;DB.cur=null;DB.later=false;DB.step='brief';save()}
 if(!canOffer())return null;const c=eligible(App)[0];if(!c)return null;
 DB.cur=c.id;DB.later=false;DB.step='brief';DB.off=DB.off.filter(x=>x>today()-14).concat(today());save();return c};

// ---- pieces -------------------------------------------------------------------------------
const lines=(c,App)=>{const {fill,fillr}=App;
 if(isRead(c)){const R=RD();return c.W.map(w=>({th:w,ro:R?w.split(' ').map(x=>R.wordRo(x)).join(' '):'',en:''}))}
 return c.L.map(([k,i])=>{const l=LS()[k],p=l&&l.PH[i];if(!p)return null;
  return {th:fill(p.th),ro:fillr(p.ro.includes('#')||!p.th.includes('#')?p.ro:p.ro+' #'),en:p.en}}).filter(Boolean)};
const kindLabel=(c,T)=>isRead(c)?T('ภารกิจการอ่าน','Reading challenge'):atHome(c)?T('ภารกิจที่บ้าน','At-home challenge'):where()==='trip'?T('ภารกิจวันนี้','Today\'s challenge'):T('ภารกิจชีวิตจริง','Real-life challenge');
const task=(c,T)=>{const t=atHome(c)?c.home:c.go;return T(t[0],t[1])};
const ICO=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const FLAG=ICO('M5 21V4M5 4h11l-2 4 2 4H5'),MIC=ICO('M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3'),
 BOOK=ICO('M4 5h7v14H4zM13 5h7v14h-7z'),CAM=ICO('M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z');
const AI=(k,f)=>window.TEWTHAI_AIC&&window.TEWTHAI_AIC(k)||f;
const icon=c=>isRead(c)?AI('read',BOOK):atHome(c)?AI('speak',MIC):AI('challenge',FLAG);
const tripNote=T=>{const n=tripDay();return T(`โหมดทริป · วันที่ ${n} จาก ${TRIP_DAYS}`,`Trip mode · day ${n} of ${TRIP_DAYS}`)};

// ---- Home ---------------------------------------------------------------------------------
const homeHTML=App=>{const {T,S}=App;const c=offer(App);const trip=S.track!=='read'&&where()==='trip';
 const sw=trip?`<div class="ch-trip"><div><b>${T('ตอนนี้ฉันอยู่ในไทย','I\'m in Thailand now')}</b><span>${T(`ภารกิจวันละ 1 อัน · ปิดเองในอีก ${TRIP_DAYS-tripDay()+1} วัน`,`1 challenge a day · turns off in ${TRIP_DAYS-tripDay()+1} day${TRIP_DAYS-tripDay()+1===1?'':'s'}`)}</span></div><button class="sw" id="ch-tripoff" role="switch" aria-checked="true" aria-label="${T('ปิดโหมดทริป','Turn off trip mode')}"><i></i></button></div>`:'';
 if(!c)return sw;
 if(DB.later)return `<button class="ch-mini" data-ch-open="1"><span class="ch-mic">${icon(c)}</span><span><b>${T('ภารกิจรออยู่','Challenge waiting')}</b> · ${T(c.t[0],c.t[1])}</span><span aria-hidden="true">›</span></button>${sw}`;
 const ls=lines(c,App),chips=ls.slice(0,2).map(l=>`<span class="ch-chip th">${esc(l.th)}</span>`).join('')+(ls.length>2?`<span class="ch-chip">+${ls.length-2} ${T('อีก','more')}</span>`:'');
 const tag2=trip?`<span class="ch-tag2">${tripNote(T)}</span>`:isRead(c)?'':`<span class="ch-tag2">${T(`ยูนิต ${c.u+1} จบแล้ว`,`Unit ${c.u+1} done`)}</span>`;
 return `<div class="ch-home${isRead(c)?' rd':atHome(c)?' hm':''}"><div class="ch-tags"><span class="ch-tag">${kindLabel(c,T)}</span>${tag2}</div>
  <div class="ch-hrow"><span class="ch-hic">${icon(c)}</span><div><div class="ch-ht">${T(c.t[0],c.t[1])}</div><div class="ch-hs">${task(c,T)}</div></div></div>
  <div class="ch-chips">${chips}</div>
  <div class="ch-btns"><button class="ch-go" data-ch-open="1">${atHome(c)?T('เริ่มเลย','Start'):T('ไปกันเลย','Let\'s go')}</button><button class="ch-later" id="ch-later">${T('ไว้ทีหลัง','Later')}</button></div></div>${sw}`};

// ---- first open: are you in Thailand? -------------------------------------------------------
let pickW='trip';
const whereHTML=App=>{const {T}=App;
 const PLANE=ICO('M2 16l20-8-9 13-2-6zM11 15l3-4'),PIN=ICO('M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'),HOUSE=ICO('M4 11l8-7 8 7v9H4zM10 20v-6h4v6');
 const o=(k,ic,t,d)=>`<button class="wl-tr" data-chw="${k}" role="radio" aria-checked="${pickW===k}"><span class="wl-ic">${ic}</span><span class="wl-tx"><b>${t}</b><span>${d}</span></span><span class="wl-rd" aria-hidden="true"></span></button>`;
 return `<section class="welcome ch-where"><div class="ch-dots" aria-hidden="true"><i></i><i class="on"></i></div><h1>${T('ตอนนี้อยู่ในไทยไหม?','Are you in Thailand right now?')}</h1><p class="wl-q">${T('ภารกิจในชีวิตจริงจะได้เหมาะกับที่ที่คุณอยู่','So your real-life challenges fit where you are.')}</p>
 <div class="wl-list" role="radiogroup" aria-label="${T('ตอนนี้อยู่ที่ไหน','Where are you now')}">
 ${o('trip',PLANE,T('ใช่ มาเที่ยว','Yes, on a trip'),T('ภารกิจขึ้นได้วันละ 1 อัน ระหว่างที่อยู่ไทย','Challenges can come once a day while you are here'))}
 ${o('live',PIN,T('ใช่ อยู่หรือทำงานที่นี่','Yes, I live or work here'),T('ประมาณสัปดาห์ละ 2 อัน หลังเรียนจบแต่ละยูนิต','About 2 challenges a week, after each unit'))}
 ${o('home',HOUSE,T('ยังไม่ได้มา','Not yet'),T('ได้ภารกิจแบบทำที่บ้านแทน','Practise-at-home challenges instead'))}</div>
 <p class="ch-wnote">${T(`โหมดทริปปิดเองหลัง ${TRIP_DAYS} วัน หรือเปลี่ยนได้ตลอดในหน้า Me`,`Trip mode turns itself off after ${TRIP_DAYS} days, or switch it any time in Me.`)}</p>
 <button class="btn wl-go" id="ch-wgo">${T('เริ่มเลย','Start')}</button></section>`};
// Me → settings row
const settingsRow=App=>{const {T,S}=App;if(S.track==='read')return '';const w=where();
 const seg=(k,lab)=>`<button class="sg" data-chset="${k}" aria-pressed="${w===k}">${lab}</button>`;
 return `<div class="srow ch-srow"><span>${T('ตอนนี้อยู่ที่ไหน','Where are you now')}</span><div class="seg">${seg('trip',T('มาเที่ยว','On a trip'))}${seg('live',T('อยู่ไทย','Live here'))}${seg('home',T('ไม่ได้อยู่ไทย','Not in Thailand'))}</div></div>`};

// ---- the challenge screens ------------------------------------------------------------------
let rec=null,recURL=null,recOn=false,recErr='',photo=null,cardURL=null;
const top=(App,c)=>{const {T}=App;return `<div class="rv-top"><button class="lb-x" id="ch-x" aria-label="${T('ปิด','Close')}">✕</button><div class="ch-pill">${icon(c)}${kindLabel(c,T)}</div></div>`};
const lineList=(c,App)=>{const {T,pb}=App;return `<div class="ch-lines">${lines(c,App).map(l=>`<div class="ch-line">${pb(l.th).replace('class="play"','class="play mini"')}<div><div class="th">${esc(l.th)}</div>${l.ro?`<div class="ro">${esc(l.ro)}</div>`:''}${l.en?`<div class="ch-en">${esc(l.en)}</div>`:''}</div></div>`).join('')}</div>`};
const briefHTML=(App,c)=>{const {T}=App;
 const read=isRead(c),home=atHome(c);
 const recBox=home?`<div class="ch-rec"><button class="btn ${recOn?'':'sec'} ch-recb" id="ch-rec">${MIC}${recOn?T('หยุดอัด','Stop recording'):recURL?T('อัดใหม่','Record again'):T('อัดเสียงตัวเอง','Record myself')}</button>
   ${recURL?`<audio controls src="${recURL}" class="ch-aud"></audio><p class="ch-small">${T('ฟังเสียงตัวเองเทียบกับเสียงตัวอย่างด้านบน เสียงนี้ไม่ได้บันทึกเก็บไว้','Listen back and compare with the voice above. This recording is not saved.')}</p>`:''}${recErr?`<p class="ch-small">${recErr}</p>`:''}</div>`:'';
 const msg=c.msg?`<div class="ch-msg"><div class="ch-bub th">${esc(c.W[0])}</div><button class="btn sec ch-copy" id="ch-copy">${T('คัดลอกข้อความนี้ส่งให้ที่บ้าน','Copy this message for family')}</button></div>`:'';
 const chips=c.words?`<div class="ch-words">${lines(c,App).map(l=>`<button class="ch-w" data-say="${esc(l.th)}"><span class="th">${esc(l.th)}</span><span class="ro">${esc(l.ro)}</span></button>`).join('')}</div><p class="ch-small">${T('ตัวอย่างคำที่คุณอ่านได้แล้ว กดเพื่อฟัง','Words you can already read. Tap to hear.')}</p>`:'';
 return `<section class="card ch">${top(App,c)}
  <div class="ch-hero"><span class="ch-emo" aria-hidden="true">${c.ic}</span><h2>${T(c.t[0],c.t[1])}</h2><p>${task(c,T)}</p></div>
  ${chips}${msg}
  ${c.words?'':`<div class="ch-lab">${read?T('อ่านออกเสียง','Read aloud'):T('ประโยคที่จะใช้','What to say')}</div>${lineList(c,App)}`}
  ${recBox}
  ${!read&&!home?`<p class="ch-tip">${T('เคล็ดลับ: เปิดหน้านี้ไว้ก่อนเข้าไป แอบดูได้ ไม่ผิดกติกา','Tip: open this screen before you go in. Peeking is allowed.')}</p>`:''}
  <button class="btn ch-main" id="ch-check">${read||home?T('ทำแล้ว · เช็กอิน','I did it · check in'):T('กลับมาแล้ว · เช็กอิน','I\'m back · check in')}</button>
  <div class="ch-row2"><button class="btn sec" id="ch-later2">${T('ไว้ทีหลัง','Later')}</button><button class="ch-skip" id="ch-skip">${T('ข้ามภารกิจนี้','Skip this one')}</button></div></section>`};
const checkHTML=(App,c)=>{const {T}=App;
 const o=(r,cls,t,d)=>`<button class="ch-res ${cls}" data-chres="${r}"><b>${t}</b><span>${d}</span></button>`;
 return `<section class="card ch">${top(App,c)}<div class="ch-hero"><span class="ch-emo" aria-hidden="true">${c.ic}</span><h2>${T('เป็นยังไงบ้าง?','How did it go?')}</h2><p>${T(c.t[0],c.t[1])}</p></div>
  <div class="ch-ress">${o('done','r2',T(`ทำได้หมด · +${XP.done} XP`,`Done · +${XP.done} XP`),T('พูดได้ทุกประโยค','I said all of it'))}${o('part','r1',T(`ได้บางส่วน · +${XP.part} XP`,`Partly · +${XP.part} XP`),T('พูดได้บางประโยค ก็นับว่าเก่งแล้ว','I said some of it, and that counts'))}${o('not','r0',T('ยังไม่ได้ทำ','Not yet'),T('เก็บไว้ทำวันอื่น','Keep it for another day'))}</div>
  <button class="btn sec ch-back" id="ch-brief">‹ ${T('ดูประโยคอีกครั้ง','See the lines again')}</button></section>`};
const photoHTML=(App,c)=>{const {T}=App;
 return `<section class="card ch">${top(App,c)}<div class="ch-hero"><span class="ch-emo" aria-hidden="true">🎉</span><h2>${T('ภารกิจสำเร็จ!','Mission complete!')}</h2><div class="ch-xp">+${(DB.res[DB.last]||{}).xp||0} XP</div><p>${T('อยากใส่รูปในการ์ดไหม? ไม่ใส่ก็ได้','Want a photo on your card? You can skip it.')}</p></div>
  <label class="ch-ph${photo?' has':''}">${photo?`<img src="${photo.src}" alt="">`:`<span class="ch-phic">${AI('camera',CAM)}</span><b>${T('เลือกรูป','Choose a photo')}</b><span>${T('เช่น ขนมที่ซื้อ หรือร้านที่ไป','e.g. your snack, or the place you went')}</span>`}<input type="file" accept="image/*" id="ch-file" hidden></label>
  <p class="ch-small">${T('รูปใช้ทำการ์ดเท่านั้น ไม่อัปโหลด ไม่เก็บไว้ในแอป และตัดข้อมูลตำแหน่งออก','The photo is only used for your card: it is not uploaded or kept in the app, and location data is removed.')}</p>
  <button class="btn ch-main" id="ch-make">${photo?T('ทำการ์ดของฉัน','Make my card'):T('ทำการ์ด (ไม่ใส่รูป)','Make my card without a photo')}</button>
  <div class="ch-row2">${photo?`<button class="btn sec" id="ch-nophoto">${T('เอารูปออก','Remove photo')}</button>`:''}<button class="ch-skip" id="ch-done">${T('ไม่ทำการ์ด','No card, thanks')}</button></div></section>`};
const cardHTML=(App,c)=>{const {T}=App;const O=DB.opt;
 const tg=(k,lab,dis)=>dis?'':`<div class="srow"><span>${lab}</span><button class="sw" data-chopt="${k}" role="switch" aria-checked="${!!O[k]}" aria-label="${lab}"><i></i></button></div>`;
 const can=!!(navigator.share&&navigator.canShare);
 return `<section class="card ch">${top(App,c)}
  <div class="ch-cardw"><img id="ch-cardimg" alt="${T('การ์ดภารกิจสำเร็จ','Mission complete card')}" src="${cardURL||''}"></div>
  <div class="ch-opts">${tg('photo',T('แสดงรูปของฉัน','Show my photo'),!photo)}${tg('th',T('แสดงประโยคไทยที่พูด','Show the Thai I said'))}${tg('ro',T('แสดงคำอ่าน (คาราโอเกะ)','Show how to say it (karaoke)'),!O.th)}</div>
  <div class="ch-row3">${can?`<button class="btn" id="ch-share">${T('แชร์','Share')}</button>`:''}<a class="btn ${can?'sec':''}" id="ch-save" download="tewthai-challenge.png" href="${cardURL||'#'}">${T('บันทึกรูป','Save image')}</a></div>
  <button class="btn sec ch-main" id="ch-done">${T('เสร็จ','Done')}</button></section>`};
const html=App=>{const c=byId(DB.cur)||byId(DB.last);if(!c){return ''}
 if(DB.step==='check')return checkHTML(App,c);if(DB.step==='photo')return photoHTML(App,c);if(DB.step==='card')return cardHTML(App,c);return briefHTML(App,c)};

// ---- the picture card (canvas, 1080 x 1350) -------------------------------------------------
const segWords=(s,lang)=>{try{if(window.Intl&&Intl.Segmenter)return [...new Intl.Segmenter(lang,{granularity:'word'}).segment(s)].map(x=>x.segment)}catch(e){}return s.split(/(\s+)/)};
const wrap=(ctx,s,maxW,lang)=>{const out=[];let cur='';for(const w of segWords(s,lang)){const t=cur+w;if(ctx.measureText(t).width>maxW&&cur.trim()){out.push(cur.trim());cur=w.trimStart()}else cur=t}if(cur.trim())out.push(cur.trim());return out};
const rr=(ctx,x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()};
const drawCard=(App,c)=>{const {T}=App,O=DB.opt,W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 const TH='Mitr,"Noto Sans Thai",sans-serif',LA='"Noto Sans",system-ui,sans-serif';
 x.fillStyle='#fbf3e6';x.fillRect(0,0,W,H);
 x.fillStyle='#d42a1f';x.fillRect(0,0,W,300);x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.arc(W-60,40,190,0,7);x.fill();
 x.fillStyle='#ffc531';x.font=`700 34px ${LA}`;x.fillText('MISSION COMPLETE',70,100);
 x.fillStyle='#fff';x.font=`600 56px ${TH}`;const bl=wrap(x,T(c.brag[0],c.brag[1]),940,App.S.en?'en':'th').slice(0,2);bl.forEach((l,i)=>x.fillText(l,70,(bl.length>1?175:200)+i*72));
 let y=350;const pw=W-140;
 if(photo&&O.photo){const ph=O.th?(O.ro?420:520):760,im=photo,s=Math.max(pw/im.width,ph/im.height),sw=pw/s,sh=ph/s;x.save();rr(x,70,y,pw,ph,36);x.clip();x.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,70,y,pw,ph);x.restore();y+=ph+50}
 else{x.font=`160px ${LA}`;x.textAlign='center';x.fillText(c.ic,W/2,y+170);x.textAlign='left';y+=240}
 x.fillStyle='#6b5040';x.font=`600 32px ${TH}`;x.fillText(T(c.t[0],c.t[1]),70,y);y+=30;
 if(O.th){const ls=lines(c,App).slice(0,photo&&O.photo?2:3);for(const l of ls){y+=24;x.fillStyle='#fff';rr(x,70,y,pw,O.ro&&l.ro?150:100,28);x.fill();
  x.fillStyle='#2b1a12';x.font=`500 52px ${TH}`;x.fillText(l.th,100,y+68);if(O.ro&&l.ro){x.fillStyle='#d42a1f';x.font=`italic 34px ${LA}`;x.fillText(l.ro,100,y+120)}y+=O.ro&&l.ro?150:100}}
 x.fillStyle='#2b1a12';x.fillRect(0,H-110,W,110);x.fillStyle='#fff';x.font=`600 40px ${TH}`;x.fillText('TewThai',70,H-42);x.fillStyle='#ffc531';x.font=`500 30px ${LA}`;x.textAlign='right';x.fillText(T('เรียนพูดไทยในชีวิตจริง','Learning Thai for real life'),W-70,H-46);x.textAlign='left';
 return cv};
const makeCard=App=>{const c=byId(DB.last);if(!c)return;const run=()=>{try{const cv=drawCard(App,c);cardURL=cv.toDataURL('image/png');const im=document.getElementById('ch-cardimg'),a=document.getElementById('ch-save');if(im)im.src=cardURL;if(a)a.href=cardURL}catch(e){}};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(run)};

// ---- recording yourself (at-home) -----------------------------------------------------------
const stopRec=()=>{try{rec&&rec.state!=='inactive'&&rec.stop()}catch(e){}};
const toggleRec=App=>{const {T}=App;recErr='';
 if(recOn){stopRec();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){recErr=T('อัดเสียงในหน้านี้ไม่ได้ ลองพูดออกเสียงแล้วเทียบกับเสียงตัวอย่างแทน','Recording isn\'t available here. Say it out loud and compare with the voice instead.');App.render();return}
 navigator.mediaDevices.getUserMedia({audio:true}).then(st=>{const ch=[];rec=new MediaRecorder(st);rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
  rec.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(recURL)URL.revokeObjectURL(recURL);recURL=URL.createObjectURL(new Blob(ch,{type:rec.mimeType||'audio/webm'}));recOn=false;App.render()};
  rec.start();recOn=true;App.render();setTimeout(()=>{if(recOn)stopRec()},60000)})
 .catch(()=>{recErr=T('เปิดไมค์ไม่ได้ ลองพูดออกเสียงแล้วเทียบกับเสียงตัวอย่างแทน','Couldn\'t open the mic. Say it out loud and compare with the voice instead.');App.render()})};
const clearMedia=()=>{stopRec();recOn=false;if(recURL){URL.revokeObjectURL(recURL);recURL=null}recErr='';photo=null;cardURL=null};

// ---- clicks ---------------------------------------------------------------------------------
const goHome=App=>{clearMedia();App.S.view='home';App.render();window.scrollTo({top:0})};
const show=(App,step)=>{DB.step=step;save();App.render();window.scrollTo({top:0})};
const click=(b,App)=>{const {S,T}=App;
 if(b.dataset.chw){pickW=b.dataset.chw;App.render();return true}
 if(b.id==='ch-wgo'){setWhere(pickW);S.view='home';App.render();window.scrollTo({top:0});return true}
 if(b.dataset.chset){setWhere(b.dataset.chset);App.render();return true}
 if(b.id==='ch-tripoff'){setWhere('live');App.render();return true}
 if(b.dataset.chOpen){const c=offer(App);if(!c)return true;DB.later=false;DB.last=c.id;S.view='chal';show(App,DB.step==='check'?'check':'brief');return true}
 if(b.id==='ch-later'||b.id==='ch-later2'){DB.later=true;DB.step='brief';save();goHome(App);return true}
 if(b.id==='ch-x'){if(DB.step==='photo'||DB.step==='card'){DB.step='brief';save()}goHome(App);return true}
 if(b.id==='ch-skip'){if(DB.cur){DB.res[DB.cur]={d:today(),r:'skip'};DB.cur=null;DB.later=false;DB.step='brief';save()}goHome(App);return true}
 if(b.id==='ch-check'){stopRec();show(App,'check');return true}
 if(b.id==='ch-brief'){show(App,'brief');return true}
 if(b.id==='ch-rec'){toggleRec(App);return true}
 if(b.id==='ch-copy'){const c=byId(DB.cur);try{navigator.clipboard.writeText(c.W[0]);b.textContent=T('คัดลอกแล้ว ✓','Copied ✓')}catch(e){}return true}
 if(b.dataset.chres){const r=b.dataset.chres;
  if(r==='not'){DB.later=true;DB.step='brief';save();goHome(App);return true}
  S.xp+=XP[r];App.saveProgress&&App.saveProgress();DB.res[DB.cur]={d:today(),r,xp:XP[r]};DB.last=DB.cur;DB.cur=null;DB.later=false;save();clearMedia();if(App.confetti)setTimeout(App.confetti,150);show(App,'photo');return true}
 if(b.id==='ch-nophoto'){photo=null;App.render();return true}
 if(b.id==='ch-make'){show(App,'card');makeCard(App);return true}
 if(b.dataset.chopt){DB.opt[b.dataset.chopt]=!DB.opt[b.dataset.chopt];save();App.render();makeCard(App);return true}
 if(b.id==='ch-share'){if(!cardURL)return true;fetch(cardURL).then(r=>r.blob()).then(bl=>{const f=new File([bl],'tewthai-challenge.png',{type:'image/png'});const c=byId(DB.last);
  const d={files:[f],title:'TewThai',text:c?T(c.brag[0],c.brag[1]):''};if(navigator.canShare&&navigator.canShare(d))return navigator.share(d)}).catch(()=>{});return true}
 if(b.id==='ch-done'){DB.step='brief';save();goHome(App);return true}
 return false};
// photo picked: draw it later on the canvas (which also drops EXIF/GPS); nothing is stored
document.addEventListener('change',e=>{if(e.target.id!=='ch-file'||!e.target.files||!e.target.files[0])return;const f=e.target.files[0],u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{photo=im;DB.opt.photo=true;save();window.TEWTHAI_CHALLENGE._render&&window.TEWTHAI_CHALLENGE._render()};im.src=u});
// a reload in the card step has lost the picture data: draw it again
const mount=App=>{if(DB.step==='card'&&!cardURL)makeCard(App)};

// after the Speak path is chosen on first open, ask where the learner is (once)
const needWhere=()=>!DB.where;
window.TEWTHAI_CHALLENGE={homeHTML,html,whereHTML,settingsRow,click,mount,needWhere,where,state:()=>DB,_render:null};
})();
