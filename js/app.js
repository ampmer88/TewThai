// TewThai lesson engine — drives whichever lessons are registered in window.TEWTHAI_LESSONS
(function(){
const S={view:'home',studySub:'conversations',vOpenU:new Set(),cOpenU:null,vOpenL:new Set(),les:0,q:{i:0,ok:0,cur:null,ans:null},step:0,male:true,slow:(()=>{try{return localStorage.getItem('tewthai-slow')!=='0'}catch(e){return true}})(),ro:true,en:true,xp:0,pair:{n:0,ok:0,cur:null},rp:0,done:new Set(),completedLessons:new Set(),sfx:true,dk:{},ans:{ok:0,n:0},xp0:0,t0:0,tEnd:0,confetti:false};
// remember the learner's settings (voice ครับ/ค่ะ, explanation language, karaoke, sound) between visits
const PREF_KEY='tewthai-prefs';try{const p=JSON.parse(localStorage.getItem(PREF_KEY)||'{}');for(const k of ['male','ro','en','sfx'])if(typeof p[k]==='boolean')S[k]=p[k];if(['auto','light','dark'].includes(p.theme))S.theme=p.theme}catch(e){}
// Light / dark: 'auto' follows the phone; the page always gets data-theme so every dark rule applies the same way
const DARKQ=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
const applyTheme=()=>{const t=S.theme&&S.theme!=='auto'?S.theme:(DARKQ&&DARKQ.matches?'dark':'light');document.documentElement.style.colorScheme=t;document.documentElement.dataset.theme=t;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#1c1512':'#d42a1f'};
if(!S.theme)S.theme='auto';applyTheme();
// The page that hosts the app can set its own light/dark on <html>; when the learner picked Light or Dark, put their choice back
new MutationObserver(()=>{if(S.theme&&S.theme!=='auto'&&document.documentElement.dataset.theme!==S.theme)applyTheme()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class','style']});DARKQ&&DARKQ.addEventListener&&DARKQ.addEventListener('change',()=>{if(S.theme==='auto')applyTheme()});
let prefSaved='';const savePrefs=()=>{const v=JSON.stringify({male:S.male,ro:S.ro,en:S.en,sfx:S.sfx,theme:S.theme});if(v===prefSaved)return;prefSaved=v;try{localStorage.setItem(PREF_KEY,v)}catch(e){}};
// XP and finished lessons are kept on this device
const PROG_KEY='tewthai-progress';
try{S.track=localStorage.getItem('tewthai-track')}catch(e){S.track=null}
if(!S.track){try{if(localStorage.getItem(PROG_KEY))S.track='speak'}catch(e){}}
if(!S.track){S.view='welcome';S.pick='speak'}
const setTrack=t=>{S.track=t;try{localStorage.setItem('tewthai-track',t)}catch(e){}};
try{const j=JSON.parse(localStorage.getItem(PROG_KEY)||'null');if(j){S.xp=+j.xp||0;S.completedLessons=new Set(j.done||[])}}catch(e){}
let progSaved='';
// the lesson you are in the middle of: step and everything inside it, so leaving (or closing the app) never loses your place
const SESS_KEY='tewthai-lesson-session';
const SESS_F=['step','q','pair','rp','spk','mood','rpFail','bld','dk','ans'];
const loadSess=()=>{try{return JSON.parse(localStorage.getItem(SESS_KEY)||'null')}catch(e){return null}};
const saveSess=()=>{try{if(S.view!=='lesson')return;if(S.step===LES[S.les].st.length-1){localStorage.removeItem(SESS_KEY);return}
 const o={les:S.les,done:[...S.done],earned:S.xp-S.xp0,el:Date.now()-S.t0};SESS_F.forEach(k=>o[k]=S[k]);localStorage.setItem(SESS_KEY,JSON.stringify(o))}catch(e){}};
const restoreSess=k=>{const o=loadSess();if(!o||o.les!==k||!LES[k]||!(o.step>0)||o.step>=LES[k].st.length-1)return false;
 SESS_F.forEach(f=>{if(o[f]!==undefined)S[f]=o[f]});S.done=new Set(o.done||[]);S.xp0=S.xp-(o.earned||0);S.t0=Date.now()-(o.el||0);return true};
const saveProgress=()=>{const v=JSON.stringify({xp:S.xp,done:[...S.completedLessons]});if(v===progSaved)return;progSaved=v;try{localStorage.setItem(PROG_KEY,v)}catch(e){}};
const RV=()=>window.TEWTHAI_REVIEW,ACT=()=>window.TEWTHAI_ACTIVE,CH=()=>window.TEWTHAI_CHALLENGE,UR=()=>window.TEWTHAI_UNITREVIEW,RP=()=>window.TEWTHAI_READPHRASES;
const UNITS=[
 {title:['ยูนิต 1 ทักทายและแนะนำตัว','Unit 1 Greetings & intros'],keys:[0,1,2,3,4],color:'#d42a1f'},
 {title:['ยูนิต 2 ชีวิตประจำวัน','Unit 2 Daily life'],keys:[5,6,7],color:'#6b3f2a'},
 {title:['ยูนิต 3 อาหารและการสั่ง','Unit 3 Food & ordering'],keys:[8,9,10,11],color:'#b7791f'},
 {title:['ยูนิต 4 การเดินทาง','Unit 4 Getting around'],keys:[12,13,14],color:'#d42a1f'},
 {title:['ยูนิต 5 ซื้อของและต่อราคา','Unit 5 Shopping & bargaining'],keys:[15,16,17],color:'#6b3f2a'},
 {title:['ยูนิต 6 ธุระประจำวัน','Unit 6 Everyday errands'],keys:[18,19,20],color:'#b7791f'},
 {title:['ยูนิต 7 ภาษาพูดจริงและสแลง','Unit 7 Real spoken Thai & slang'],keys:[21,22],color:'#d42a1f'}];
if(window.TEWTHAI_UNITREVIEW)window.TEWTHAI_UNITREVIEW.init(UNITS);
const LESSON_ICON={0:'🔊',1:'👋',2:'🙋',3:'💼',4:'❓',5:'🔢',6:'📅',7:'😊',8:'🍜',9:'🌶️',10:'☕',11:'🧾',12:'🚕',13:'🧭',14:'🚝',15:'🏷️',16:'🤝',17:'👕',18:'🔧',19:'💊',20:'🏪',21:'💬',22:'🎉'};
const P=()=>S.male?'ครับ':'ค่ะ', PR=()=>S.male?'kráp':'kâ';
const TAGS={pol:['t1','สุภาพ','Polite'],gen:['t2','ทั่วไป','Everyday'],cas:['t3','กันเอง','Casual'],warn:['t4','ระวัง','Careful']};
const tag=k=>`<span class="tag ${TAGS[k][0]}">${S.en?TAGS[k][2]:TAGS[k][1]}</span>`;
// Women say ค่ะ (kâ) after statements but คะ (ká) after questions and นะ.
// A question word may be followed by the casual อ่ะ/อะ (ทำงานไรอ่ะคะ), which keeps it a question.
const Q_TH=/(ไหม|มั้ย|ป่ะ|ป่าว|มะ|ไร|ไหน|ไง|เท่าไหร่|ยัง|ล่ะ|หรือ|ทำไม|นะ|เหรอ|\?)(\s*(อ่ะ|อะ))?\s*$/, Q_RO=/(mǎi|mái|bpà|bpàao|má|rai|nǎi|ngai|tâo-rài|yang|lâ|rʉ̌ʉ|tham-mai|ná|rə̌ə|\?)(,?\s*à)?\s*$/;
// Placeholders in lesson text: "#" = the speaker's particle (ครับ for men, ค่ะ/คะ for women),
// "#?" = same but always a question (women: คะ), "@" = the speaker's "I" (ผม for men, ฉัน for women).
const fill=s=>s.replace(/@/g,()=>S.male?'ผม':'ฉัน').replace(/#(\?)?/,(m,q,i,t)=>S.male?'ครับ':(q||Q_TH.test(t.slice(0,i)))?'คะ':'ค่ะ'),
 fillr=s=>s.replace(/@/g,()=>S.male?'pǒm':'chǎn').replace(/#(\?)?/,(m,q,i,t)=>S.male?'kráp':(q||Q_RO.test(t.slice(0,i)))?'ká':'kâ').trim();
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICON='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
let tts=null, dict=null;
// "Slow voice": every recording plays at 80% speed (pitch unchanged); on by default
const VOICE_RATE=()=>S.slow?0.8:1;
// Lesson 0 (sounds, tones, letters) always uses the female voice: the male voice squeaks on
// some isolated practice syllables (e.g. ก๊า), and one voice for the whole lesson avoids switching.
// A line that ends a phrase with ค่ะ/คะ is a woman speaking, so it always gets the female voice;
// one with ครับ always gets the male voice. Anything else follows the voice setting.
const F_PART=/(ค่ะ|คะ)(?=$|[\s,.!?…])/, M_PART=/ครับ(?=$|[\s,.!?…])/;
const voiceMale=text=>{if(S.view==='lesson'&&S.les===0)return false;if(text&&F_PART.test(text))return false;if(text&&M_PART.test(text))return true;return S.male};
const say=async(text,btn)=>{btn&&btn.classList.add('on');if(window.TEWTHAI_CLIPS)window.TEWTHAI_CLIPS.rate=VOICE_RATE();
 try{ if(window.TEWTHAI_CLIPS&&await window.TEWTHAI_CLIPS.play(text,voiceMale(text))){}
  else if(tts){await tts.speak(text,{language:'th'});}
  else if('speechSynthesis' in window){await new Promise(r=>{const u=new SpeechSynthesisUtterance(text);u.lang='th-TH';u.rate=VOICE_RATE();const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('th'));if(v)u.voice=v;u.onend=u.onerror=r;speechSynthesis.cancel();speechSynthesis.speak(u);});}
 }catch(e){} btn&&btn.classList.remove('on');};
const pb=(text)=>`<button class="play" data-say="${esc(text)}" aria-label="ฟัง ${esc(text)}">${ICON}</button>`;
const T=(th,en)=>S.en?en:th;
const w=(th,ro,en)=>{const say=th.replace(/-+$/,'');return `<span class="wd"><button class="play mini" data-say="${esc(say)}" aria-label="${esc(say)}">${ICON}</button><span class="th">${th}</span> <span class="ro">${ro}</span> <span class="en">${en}</span></span>`};

const App={T,P,PR,fill,fillr,tag,pb,w,S,$,endHTML:o=>endHTML(o)};

// Build each registered lesson's view functions once its data module has loaded.
const LES={};
Object.keys(window.TEWTHAI_LESSONS||{}).forEach(key=>{
 const raw=window.TEWTHAI_LESSONS[key];
 LES[key]={t:raw.t,s:raw.s,st:raw.steps,v:raw.makeViews(App),data:raw};
});
const lessonKeys=Object.keys(LES).map(Number).sort((a,b)=>a-b);
{const o=loadSess();if(o&&LES[o.les]){S.lastLes=o.les;S.lastStep=o.step}}
const L=()=>LES[S.les];

const welcomeHTML=()=>{const BUB='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v10H9l-5 4z"/></svg>',BOOK='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h7z"/></svg>';
 const tr=(k,ic,t,d)=>`<button class="wl-tr" data-pick="${k}" role="radio" aria-checked="${S.pick===k}"><span class="wl-ic">${ic}</span><span class="wl-tx"><b>${t}</b><span>${d}</span></span><span class="wl-rd" aria-hidden="true"></span></button>`;
 return `<section class="welcome"><div class="wl-logo">${BUB.replace(/28/g,'44')}</div><h1>${T('ยินดีต้อนรับสู่ TewThai','Welcome to TewThai')}</h1><p class="wl-q">${T('อยากเริ่มจากอะไร?','What do you want to do first?')}</p>
 <div class="wl-list" role="radiogroup" aria-label="${T('เลือกเส้นทาง','Choose a path')}">${tr('speak',BUB,T('พูดไทย','Speak Thai'),T('สำหรับเที่ยว ทำงาน หรืออยู่ในไทย ประโยคใช้จริง มีคำอ่านแบบคาราโอเกะ ไม่ต้องอ่านตัวไทยก็เรียนได้','For travel, work or life in Thailand. Real phrases, karaoke spelling, no Thai script needed.'))}
 ${tr('read',BOOK,T('อ่านไทย','Read Thai'),T('เรียนตัวอักษรแล้วผสมเป็นคำ เหมาะกับเด็กไทยในต่างประเทศ','Learn the letters and blend them into words. Great for kids learning Thai abroad.'))}</div>
 <p class="wl-note">${T('เปลี่ยนได้ตลอดในหน้า Me','You can switch any time in Me.')}</p>
 <button class="btn wl-go" id="wl-start">${T('เริ่มเลย','Start')}</button></section>`};
const settingsHTML=()=>{const seg=(on,id,lab)=>`<button class="sg" id="${id}" aria-pressed="${on}">${lab}</button>`,
 sw=(id,on,lab)=>`<div class="srow"><span>${lab}</span><button class="sw" id="${id}" role="switch" aria-checked="${on}" aria-pressed="${on}" aria-label="${lab}"><i></i></button></div>`;
 return `<div class="settings" role="group" aria-label="settings"><div class="st-h">${T('ตั้งค่า','Settings')}</div>
 <div class="srow"><span>${T('เส้นทาง','My path')}</span><div class="seg">${seg(S.track!=='read','tg-trs',T('พูด','Speak'))}${seg(S.track==='read','tg-trr',T('อ่าน','Read'))}</div></div>
 ${CH()?CH().settingsRow(App):''}
 <div class="srow"><span>${T('ฉันพูดเป็น','I speak as')}</span><div class="seg">${seg(S.male,'tg-m',T('ผู้ชาย · ครับ','Male · ครับ'))}${seg(!S.male,'tg-f',T('ผู้หญิง · ค่ะ','Female · ค่ะ'))}</div></div>
 <div class="srow"><span>${T('คำอธิบายเป็น','Explanations in')}</span><div class="seg"><button class="sg" id="tg-lang" aria-pressed="${!S.en}">Thai</button><button class="sg" id="tg-lang2" aria-pressed="${S.en}">English</button></div></div>
 <div class="srow"><span>${T('สีหน้าจอ','Screen')}</span><div class="seg">${seg(S.theme==='auto','tg-th-auto',T('ตามเครื่อง','Auto'))}${seg(S.theme==='light','tg-th-light',T('สว่าง','Light'))}${seg(S.theme==='dark','tg-th-dark',T('มืด','Dark'))}</div></div>
 ${sw('tg-slow',S.slow,T('เสียงพูดช้า','Slow voice'))}${sw('tg-ro',S.ro,T('คำอ่านแบบคาราโอเกะ','Karaoke (romanization)'))}${sw('tg-sfx',S.sfx,T('เสียงเอฟเฟกต์','Sound effects'))}
</div>`};

// Feedback: chime / soft buzz, floating +XP, confetti. Sounds are synthesised (no files), off via Me → Sound effects.
let actx=null;
const sfx=ok=>{if(!S.sfx)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;
 (ok?[[660,0],[880,.09]]:[[220,0],[180,.1]]).forEach(([f,d])=>{const o=actx.createOscillator(),g=actx.createGain();o.type=ok?'sine':'triangle';o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(ok?.18:.12,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.22);o.connect(g).connect(actx.destination);o.start(t+d);o.stop(t+d+.25)})}catch(e){}};
const reduced=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const floatXP=n=>{const d=document.createElement('div');d.className='xpfloat';d.textContent=`+${n} XP`;document.body.appendChild(d);setTimeout(()=>d.remove(),1100)};
const win=n=>{S.xp+=n;S.ans.ok++;S.ans.n++;sfx(true);floatXP(n);const x=document.querySelector('.lb-xp');if(x)x.textContent='⭐ '+S.xp};
const miss=()=>{S.ans.n++;sfx(false)};
App.win=win;App.miss=miss;App.say=(t,b)=>say(t,b);App.rerender=()=>render();App.render=()=>render();
App.confetti=()=>confetti();if(window.TEWTHAI_CHALLENGE)window.TEWTHAI_CHALLENGE._render=()=>render();App.saveProgress=()=>saveProgress();
const confetti=()=>{if(reduced())return;const box=document.createElement('div');box.className='confetti';const C=['#d42a1f','#ffc531','#6b3f2a','#f08a7e','#fbe3e0','#c48f00'];
 box.innerHTML=Array.from({length:70},(_,i)=>`<i style="left:${Math.random()*100}%;background:${C[i%C.length]};animation-delay:${(Math.random()*.5).toFixed(2)}s;animation-duration:${(1.6+Math.random()*1.2).toFixed(2)}s;transform:rotate(${Math.random()*360|0}deg)"></i>`).join('');
 document.body.appendChild(box);setTimeout(()=>box.remove(),3400);if(S.sfx){sfx(true);setTimeout(()=>sfx(true),180)}};
const fmtTime=ms=>{const s=Math.max(1,Math.round(ms/1000));return s<60?s+'s':Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// Shared end-of-lesson screen (standard lessons + lesson 8).
const endHTML=o=>{if(!S.tEnd)S.tEnd=Date.now();const xp=S.xp-S.xp0,acc=S.ans.n?Math.round(S.ans.ok/S.ans.n*100)+'%':'—';
 const i=lessonKeys.indexOf(S.les),nx=lessonKeys[i+1];
 return `<div class="endscr"><div class="end-badge" aria-hidden="true">🎉</div>
  <h2>${T(o.titleTh,o.titleEn)}</h2>
  <div class="end-stats"><div class="es es-xp"><div class="es-h">${T('XP ที่ได้','XP earned')}</div><div class="es-v">+${xp}</div></div>
   <div class="es es-acc"><div class="es-h">${T('ความแม่นยำ','Accuracy')}</div><div class="es-v">${acc}</div></div>
   <div class="es es-time"><div class="es-h">${T('เวลา','Time')}</div><div class="es-v">${fmtTime(S.tEnd-S.t0)}</div></div></div>
  ${o.extra||''}
  <p class="lead">${T(o.nextTh,o.nextEn)}</p>
  <div class="end-acts">${nx!==undefined?`<button class="btn end-next" data-open-lesson="${nx}">${T('บทต่อไป','Next lesson')}: ${T(LES[nx].t[0].replace(/^บท ?\d+ ?/,''),LES[nx].t[1].replace(/^Lesson \d+:? ?/,''))} →</button>`:''}
   <button class="btn sec" data-tab="home">${T('กลับหน้าแรก','Back to Home')}</button></div></div>`};

const nextLessonKey=()=>lessonKeys.find(k=>!S.completedLessons.has(k));

// Home path: one block per unit, a banner with a % ring, then square tiles snaking
// centre → right → centre → left, joined by rounded right-angle lines. Lessons stay open in any order.
// Simple flat glyphs for path tiles (no emoji): check = done, play = next, chat/bolt/sound = not yet done.
const GLYPH={
 check:'<svg class="gl" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 checkSm:'<svg viewBox="0 0 24 24" width="26" height="26" aria-label="done"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="var(--uc)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 play:'<svg class="gl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>',
 chat:'<svg class="gl" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.4A.5.5 0 0 1 6 19v-3h.5A2.5 2.5 0 0 1 4 13.5z" fill="currentColor"/></svg>',
 bolt:'<svg class="gl" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2.5L5 13.2a.6.6 0 0 0 .47.98H11l-1.5 7.3a.3.3 0 0 0 .54.24L18.6 11a.6.6 0 0 0-.47-.98H12.6l1.42-7.2a.3.3 0 0 0-.53-.32z" fill="currentColor"/></svg>',
 sound:'<svg class="gl" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'};
const PATH_W=320,TILE=80,ROW=108,COLS=[160,236,160,84];
const ringSVG=(pct,color)=>{const r=26,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--line)" stroke-width="6"/>${pct?`<circle cx="32" cy="32" r="${r}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c*pct/100} ${c}" transform="rotate(-90 32 32)"/>`:""}</svg>`};
const linkPath=(a,b)=>{const h=TILE/2,rr=18;
 if(a.x===b.x)return `M ${a.x} ${a.y+h} V ${b.y-h}`;
 const d=b.x>a.x?1:-1;
 return `M ${a.x+d*h} ${a.y} H ${b.x-d*rr} Q ${b.x} ${a.y} ${b.x} ${a.y+rr} V ${b.y-h}`};
const unitPathHTML=(u,ui,nk)=>{const ks=u.keys.filter(k=>LES[k]);
 const dn=ks.filter(k=>S.completedLessons.has(k)).length,pct=ks.length?Math.round(dn/ks.length*100):0;
 const pi=ks.indexOf(S.pop),pts=ks.map((k,i)=>({k,x:COLS[i%COLS.length],y:i*ROW+(ks[0]===nk?84:50)+(pi>=0&&i>pi?(ks.indexOf(nk)>pi?240:200)+(ACT()&&ACT().status(S.pop,S.completedLessons)?54:0):0)}));
 const shift=pi>=0?(ks.indexOf(nk)>pi?240:200)+(ACT()&&ACT().status(S.pop,S.completedLessons)?54:0):0;
 // the unit review sits on the path as a round node after the unit's last lesson
 const urp=UR()&&UR().hasReview(ui,App)&&pts.length?{x:COLS[ks.length%COLS.length],y:ks.length*ROW+(ks[0]===nk?84:50)+shift}:null,urNext=urp&&UR().pending(S)===ui;
 const H=urp?urp.y+TILE/2+44:pts.length?pts[pts.length-1].y+TILE/2+30+(pi>=0&&pi===ks.length-1?210+(ACT()&&ACT().status(S.pop,S.completedLessons)?54:0):0):0;
 const links=pts.slice(1).map((p,i)=>{const done=S.completedLessons.has(pts[i].k);return `<path d="${linkPath(pts[i],p)}" fill="none" stroke="${done?u.color:'var(--line)'}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" ${done?'opacity=".55"':''}/>`}).join('');
 const urBlock=UR()&&UR().pending(S),tiles=pts.map(p=>{const done=S.completedLessons.has(p.k),isNext=p.k===nk&&!(urBlock>=0&&urBlock<ui),l=LES[p.k];
  const cls=done?'done':isNext?'next':'todo';
  const last=p===pts[pts.length-1];
  const li=window.TEWTHAI_LICON&&window.TEWTHAI_LICON(p.k),icon=li?li+(done?`<span class="li-ok">${GLYPH.check}</span>`:''):done?GLYPH.check:isNext?GLYPH.play:p.k===0?GLYPH.sound:last?GLYPH.bolt:GLYPH.chat;
  const name=T(l.t[0].replace(/^บท ?\d+ ?/,''),l.t[1].replace(/^Lesson \d+:? ?/,''));
  const pop=S.pop===p.k?`<div class="mpop" style="top:${p.y+TILE/2+18}px;left:${Math.min(Math.max(p.x-130,0),PATH_W-260)}px"><i style="left:${p.x-Math.min(Math.max(p.x-130,0),PATH_W-260)}px"></i><div class="mp-n">${T('บท','Lesson')} ${p.k}${done?' · '+T('เรียนจบแล้ว','done'):''}</div><div class="mp-t">${name}</div><div class="mp-s">${T(l.s[0],l.s[1])}</div><button class="btn mp-go" data-open-lesson="${p.k}">${done?T('เรียนอีกครั้ง','Practise again'):T('เริ่มเรียน','Start')}</button>${ACT()?ACT().popExtra(p.k,S.completedLessons,T):''}</div>`:'';
  return `${isNext?`<div class="mstart" style="left:${p.x}px;top:${p.y-TILE/2-44}px">${T('เริ่ม','START')}</div>`:''}<button class="mtile ${cls}" style="left:${p.x}px;top:${p.y}px" data-pop="${p.k}" aria-expanded="${S.pop===p.k}" aria-label="${T('บท','Lesson')} ${p.k}: ${name}${done?' ✓':''}">${icon}</button>${ACT()?ACT().tileExtra(p.k,S.completedLessons,p.x,p.y,S.pop===p.k):''}${pop}`}).join('');
 return `<div class="munit" style="--uc:${u.color}">
  <div class="mbanner"><div class="mb-t"><div class="mb-n">${T('ยูนิต','Unit')} ${ui+1} · ${T('บท','Lessons')} ${ks[0]}–${ks[ks.length-1]}</div><div class="mb-h">${T(u.title[0].replace(/^ยูนิต \d+ /,''),u.title[1].replace(/^Unit \d+ /,''))}</div></div>
   <div class="mb-r" style="--p:${pct}%"><span>${pct}%</span></div></div>
  <div class="mpath" style="height:${H}px">${tiles}${urp?UR().node(ui,App,urp.x,urp.y,urNext):''}</div>
 </div>`};
const pathHTML=()=>{const nk=nextLessonKey();return UNITS.map((u,ui)=>unitPathHTML(u,ui,nk)).join('')};

const IC=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const progressHTML=()=>{const nk=nextLessonKey(),ui=Math.max(0,UNITS.findIndex(u=>u.keys.includes(nk===undefined?lessonKeys[lessonKeys.length-1]:nk))),u=UNITS[ui],uk=u.keys.filter(k=>LES[k]),ud=uk.filter(k=>S.completedLessons.has(k)).length;
 const due=RV()?RV().dueCount():0,saved=RV()&&RV().savedCount?RV().savedCount():0,nl=nk!==undefined?LES[nk]:null;
 const nSt=nl?nl.st.length:0,at=nl&&String(S.lastLes)===String(nk)?Math.min(S.lastStep||0,nSt-1):0,pct=nSt?Math.round(at/nSt*100):0;
 const stName=i=>nl&&nl.st[i]?T(nl.st[i][0],nl.st[i][1]):'';
 return `<div class="ph-top"><div class="ph-row"><div><div class="ph-hi">${T('สวัสดี!','Hi there!')}</div><div class="ph-sub">${S.track==='read'?T('สายอ่าน · อ่านไทยออก','Reading Thai · letters & words'):T('สายพูด · นักท่องเที่ยวและคนทำงานในไทย','Speaking Thai · tourists & expats')}</div></div>
  <span class="ph-xp">${IC('M13 2L4 14h7l-1 8 9-12h-7z')}${S.xp} XP</span></div>
  <div class="ph-btns">${UR()&&UR().pending(S)>=0?UR().goBtn(App):nl?`<button class="ph-go" data-open-lesson="${nk}"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>${S.completedLessons.size?T(`เรียนต่อ บทที่ ${nk}`,`Continue Lesson ${nk}`):T(`เริ่ม บทที่ ${nk}`,`Start Lesson ${nk}`)}</button>`:''}${RV()?`<button class="ph-rv" id="rv-open">${T('ทบทวนวันนี้','Today\'s review')}${due?` <b>${due}</b>`:''}</button>`:''}</div></div>
 <div class="ph-card"><div class="ph-k">${T('ยูนิต','Unit')} ${ui+1} · ${T(u.title[0],u.title[1]).replace(/^(ยูนิต|Unit)\s*\d+\s*[:·.]?\s*/,'')}</div><div class="ph-t">${T('ความคืบหน้า','Your progress')}</div>
  <div class="ph-stats"><div class="ph-s"><span class="ph-ic i1">${(window.TEWTHAI_AIC&&window.TEWTHAI_AIC('study')||IC('M4 5h7v14H4zM13 5h7v14h-7z'))}</span><div><div class="ph-l">${T('จบในยูนิตนี้','Lessons done')}</div><div class="ph-v v1">${ud} / ${uk.length}</div></div></div>
  <div class="ph-s"><span class="ph-ic i2">${(window.TEWTHAI_AIC&&window.TEWTHAI_AIC('review')||IC('M4 12a8 8 0 1 0 3-6.3M4 4v4h4'))}</span><div><div class="ph-l">${T('ประโยคที่เก็บไว้','Phrases saved')}</div><div class="ph-v v2">${saved}</div></div></div></div></div>
 ${UR()?UR().homeHTML(App):''}${CH()?CH().homeHTML(App):''}${ACT()?ACT().homeHTML(App):''}${nl?`<button class="ph-next" data-open-lesson="${nk}"><span class="ph-blob" aria-hidden="true"></span><span class="ph-in"><span class="ph-k2">${T('บทต่อไป','Next lesson')}</span><span class="ph-nt">${T(nl.t[0],nl.t[1]).replace(/^(บท(ที่)?|Lesson)\s*\d+\s*[:·.]?\s*/,'')}</span>
  <span class="ph-row2"><span class="ph-ring" style="--p:${pct}"><span><b>${at}/${nSt}</b><small>${T('ขั้น','steps')}</small></span></span>
  <span class="ph-steps">${[0,1,2].filter(i=>nl.st[at+i]).map((i,j)=>`<span><i class="${j?'':'on'}"></i>${j?T('ต่อด้วย','Then')+': ':T('เริ่มที่','Start')+': '}${stName(at+i)}</span>`).join('')}</span></span></span></button>`:''}
 <div class="ph-blocks"><div class="ph-b b1"><b>${S.completedLessons.size}</b><span>${T('บทเรียน','Lessons')}</span></div><div class="ph-b b2"><b>${S.xp}</b><span>XP</span></div><div class="ph-b b3"><b>${due}</b><span>${T('รอทบทวน','To review')}</span></div></div>`};
const homeTabHTML=()=>S.track==='read'&&RP()?`<section class="home mhome rhome">${RP().homeHTML(App)}</section>`:`<section class="home mhome">
 ${progressHTML()}
 <h2 class="ph-units">${T('ยูนิตทั้งหมด','Your units')}</h2>
 <div class="mfield">${pathHTML()}</div>
 ${nextLessonKey()===undefined?`<p class="lead" style="text-align:center">${T('🎉 เรียนครบทุกบทที่มีอยู่แล้ว เก่งมาก!','🎉 You have finished every lesson so far. Great job!')}</p>`:''}
</section>`;
const convOpen=()=>{if(!S.cOpenU){const nk=nextLessonKey();const i=UNITS.findIndex(u=>u.keys.includes(nk));S.cOpenU=new Set([i<0?0:i])}return S.cOpenU};
const conversationsHTML=()=>{const nk=nextLessonKey(),op=convOpen();
 const chev='<svg class="cu-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
 return `<p class="lead">${T('เลือกบทไหนก่อนก็ได้ ไม่ต้องเรียงลำดับ','Pick any lesson — no fixed order.')}</p>
 ${UNITS.map((u,ui)=>{const ks=u.keys.filter(k=>LES[k]),dn=ks.filter(k=>S.completedLessons.has(k)).length,open=op.has(ui),pct=ks.length?Math.round(dn/ks.length*100):0;
  return `<div class="cunit ${open?'open':''}" style="--uc:${u.color}">
   <button class="cu-h" data-cunit="${ui}" aria-expanded="${open}"><span class="cu-t"><span class="cu-n">${T('ยูนิต','Unit')} ${ui+1} · ${dn}/${ks.length} ${T('เรียนจบ','done')}</span><span class="cu-h2">${T(u.title[0].replace(/^ยูนิต \d+ /,''),u.title[1].replace(/^Unit \d+ /,''))}</span></span>${open?`<span class="mb-r" style="--p:${pct}%"><span>${pct}%</span></span>`:chev}</button>
   ${open?`<div class="cu-list">${ks.map(k=>{const l=LES[k],done=S.completedLessons.has(k),isNext=k===nk,name=T(l.t[0].replace(/^บท ?\d+ ?/,''),l.t[1].replace(/^Lesson \d+:? ?/,''));
    return `<button class="cl ${done?'done':''} ${isNext?'next':''}" data-open-lesson="${k}"><span class="cl-i">${done?'✓':k}</span><span class="cl-t">${done?k+' · ':''}${name}</span>${isNext?`<span class="cl-go">${T('เรียนต่อ','Continue')}</span>`:''}</button>`}).join('')}</div>`:''}
  </div>`}).join('')}`};

// Vocabulary: search box + unit chips + one flat list per lesson (no nested accordions).
const vUnit=()=>{if(S.vU===undefined){const nk=nextLessonKey();const i=UNITS.findIndex(u=>u.keys.includes(nk));S.vU=i<0?0:i}return S.vU};
const vNorm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-\s]/g,'');
const vocabList=()=>{const q=vNorm((S.vq||'').trim()),ui=vUnit();
 const units=q||ui==='all'?UNITS:[UNITS[ui]];let total=0;
 const html=units.map(u=>u.keys.filter(k=>LES[k]&&LES[k].data.PH).map(k=>{const l=LES[k],sp=l.data.spoken||[];
  const rows=l.data.PH.map((p,j)=>({p,sp:sp[j]})).filter(({p,sp})=>!q||vNorm(fill(p.th)+' '+p.ro+' '+p.en+' '+(sp?sp[0]+' '+sp[1]:'')).includes(q));
  total+=rows.length;if(!rows.length)return '';
  const open=!!q||S.vOpen===k;
  return `<div class="vsec ${open?'open':''}" style="--uc:${u.color}"><button class="vsec-h" data-vopen="${k}" aria-expanded="${open}"><span class="vsec-t"><span class="vu-n">${T('บทที่','Lesson')} ${k} · ${rows.length} ${T('วลี','phrases')}</span><span class="vsec-name">${T(l.t[0],l.t[1]).replace(/^(บทที่|Lesson)\s*\d+\s*[:·.]\s*/,'')}</span></span><svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${open?'M18 15l-6-6-6 6':'M6 9l6 6 6-6'}"/></svg></button>
   ${open?`<div class="vrows">${rows.map(({p,sp})=>{const ro=p.ro.includes('#')||!p.th.includes('#')?p.ro:p.ro+' #';
    return `<div class="vr">${pb(fill(p.th)).replace('class="play"','class="play mini"')}<div class="vr-b"><div><span class="th">${fill(p.th)}</span> <span class="ro">${fillr(ro)}</span></div><div class="vr-en">${p.en}${sp?` <span class="vr-sp">${T('พูดจริง','Real talk')}: ${fill(sp[0])}</span>`:''}</div></div></div>`}).join('')}</div>`:''}</div>`}).join('')).join('');
 return total?html:`<p class="lead" style="text-align:center;margin-top:24px">${T('ไม่พบคำที่ค้นหา','No phrases match your search.')}</p>`};
const vocabHTML=()=>{const ui=vUnit();
 return `<div class="vsearch"><input id="vsearch" type="search" value="${esc(S.vq||'')}" placeholder="${T('ค้นหา: ไทย, คำอ่าน หรืออังกฤษ','Search Thai, karaoke or English')}" aria-label="${T('ค้นหาวลี','Search phrases')}"></div>
 <div class="vchips" role="group" aria-label="${T('เลือกยูนิต','Choose a unit')}">${UNITS.map((u,i)=>`<button class="vchip" style="--uc:${u.color}" data-vu="${i}" aria-pressed="${ui===i}">${T('ยูนิต','Unit')} ${i+1}</button>`).join('')}<button class="vchip" data-vu="all" aria-pressed="${ui==='all'}">${T('ทั้งหมด','All')}</button></div>
 ${ui!=='all'&&!S.vq?`<div class="vtitle" style="--uc:${UNITS[ui].color}">${T(UNITS[ui].title[0],UNITS[ui].title[1])}</div>`:''}
 <div id="vlist">${vocabList()}</div>`};

const studyTabHTML=()=>`<section class="card home">
 <h1 class="ptitle">${T('เรียน','Study')}</h1>
 <div class="subtabs" role="group" aria-label="study sections">
  <button class="subtab" data-sub="conversations" aria-pressed="${S.studySub==='conversations'}">${T('บทสนทนา','Talk')}</button>
  <button class="subtab" data-sub="vocabulary" aria-pressed="${S.studySub==='vocabulary'}">${T('คำศัพท์','Words')}</button>
  <button class="subtab" data-sub="read" aria-pressed="${S.studySub==='read'}">${T('อ่าน','Read')}</button>
  <button class="subtab" data-sub="write" aria-pressed="${S.studySub==='write'}">${T('เขียน','Write')}</button>
 </div>
 ${S.studySub==='vocabulary'?vocabHTML():S.studySub==='read'&&window.TEWTHAI_READ?window.TEWTHAI_READ.html(App):S.studySub==='write'&&window.TEWTHAI_WRITE?window.TEWTHAI_WRITE.html(App):conversationsHTML()}
</section>`;

const meTabHTML=()=>{const due=RV()?RV().dueCount():0,rd=S.track==='read'&&RP(),pct=rd?Math.round(RP().doneN()/RP().count*100):Math.round(S.completedLessons.size/lessonKeys.length*100);return `<section class="card home">
 <div class="me-blocks">
  <div class="me-b b1"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h7v14H4zM13 5h7v14h-7z"/></svg></div><div class="v">${rd?`${RP().doneN()}/${RP().count}`:`${S.completedLessons.size}/${lessonKeys.length}`}</div><div class="l">${rd?T('ชุดประโยคพูด','Phrase packs'):T('บทเรียนจบ','Lessons done')}</div></div>
  <div class="me-b b2"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></div><div class="v">${S.xp}</div><div class="l">XP</div></div>
  <div class="me-b b3"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.3M4 4v4h4"/></svg></div><div class="v">${due}</div><div class="l">${T('รอทบทวน','To review')}</div></div>
 </div>
 ${RV()?`<button class="me-rv" id="rv-open"><span class="rg" style="background:conic-gradient(var(--gold) 0 ${pct}%,rgba(255,255,255,.18) ${pct}% 100%)"><b>${pct}%</b></span><span><span class="t">${T('ความคืบหน้าทั้งคอร์ส','Course progress')}</span><br><span class="s">${due?T(`วันนี้ต้องทวน ${due} ประโยค`,`${due} phrase${due===1?'':'s'} to review today`):T('ไม่มีอะไรต้องทวนตอนนี้','Nothing to review right now')}</span></span></button>`:''}
 ${settingsHTML()}
</section>`};

const render=()=>{saveProgress();savePrefs();
 if(S.view==='lesson'){S.lastLes=S.les;S.lastStep=S.step}
 document.body.className=(S.en?'lang-en':'lang-th')+(S.ro?'':' hide-ro')+(S.view==='lesson'?' inles':'')+' v-'+S.view;
 const inLesson=S.view==='lesson';
 $('tabbar').classList.toggle('hide',inLesson||S.view==='review'||S.view==='active'||S.view==='welcome'||S.view==='chal'||S.view==='chwhere'||S.view==='unitreview'||S.view==='rphrases');
 $('steps').classList.toggle('show',inLesson);
 $('lessonnav').classList.toggle('show',inLesson);
 document.querySelectorAll('#tabbar .tab').forEach(b=>b.setAttribute('aria-pressed',!inLesson&&b.dataset.tab===S.view));

 if(!inLesson){
  $('lesson-switch').innerHTML='';
  if(S.view==='welcome'){$('ttl').textContent='TewThai';$('sub').textContent='';$('main').innerHTML=welcomeHTML();}
  else if(S.view==='home'){$('ttl').textContent='TewThai';$('sub').textContent=T('เรียนพูดไทยสำหรับนักท่องเที่ยวและคนต่างชาติ','Learn Thai — for tourists & expats');$('main').innerHTML=homeTabHTML();}
  else if(S.view==='study'){$('ttl').textContent='TewThai';$('sub').textContent=T('บทเรียนทั้งหมด','All lessons');$('main').innerHTML=studyTabHTML();if(S.studySub==='write'&&window.TEWTHAI_WRITE)window.TEWTHAI_WRITE.mount(App);}
  else if(S.view==='rphrases'&&RP()){$('ttl').textContent=T('ประโยคพูดเสริม','Phrases to say');$('sub').textContent=T('ประโยคจริงจากสายพูด','Real phrases from the Speak track');$('main').innerHTML=RP().html(App);}
  else if(S.view==='unitreview'&&UR()){$('ttl').textContent=T('ทวนท้ายยูนิต','Unit review');$('sub').textContent=T('รวมทุกบทในยูนิตเป็นเรื่องเดียว','Every lesson in the unit, as one story');$('main').innerHTML=UR().html(App);}
  else if(S.view==='chwhere'&&CH()){$('ttl').textContent='TewThai';$('sub').textContent='';$('main').innerHTML=CH().whereHTML(App);}
  else if(S.view==='chal'&&CH()){$('ttl').textContent=T('ภารกิจในชีวิตจริง','Real-life challenge');$('sub').textContent=T('เอาที่เรียนไปใช้กับคนจริง','Use what you learned with real people');$('main').innerHTML=CH().html(App);CH().mount(App);}
  else if(S.view==='active'&&ACT()){$('ttl').textContent=T('พูดเอง','Active mode');$('sub').textContent=T('ดูภาษาอังกฤษ แล้วพูดไทยเอง','See the English, say the Thai yourself');$('main').innerHTML=ACT().html(App);}
  else if(S.view==='review'&&RV()){$('ttl').textContent=T('ทบทวนวันนี้','Today\'s review');$('sub').textContent=T('ทวนประโยคที่เรียนแล้ว ก่อนจะลืม','Go over phrases you have learned, just before you forget them');$('main').innerHTML=RV().html(App);}
  else {$('ttl').textContent=T('โปรไฟล์ของคุณ','Your profile');$('sub').textContent=S.track==='read'?T('ผู้เรียน TewThai · สายอ่าน','TewThai learner · Reading'):T('ผู้เรียน TewThai · สายพูด','TewThai learner · Speaking');$('main').innerHTML=meTabHTML();}
  return;
 }
 $('ttl').textContent=T(L().t[0],L().t[1]);$('sub').textContent=T(L().s[0],L().s[1]);
 $('lesson-switch').innerHTML='';
 const nSt=L().st.length,pct=Math.round(S.step/(nSt-1)*100);
 $('lbar').innerHTML=`<div class="in"><button class="lb-x" id="go-home" aria-label="${T('ออกจากบทเรียน','Leave lesson')}">✕</button>
  <div class="lb-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${nSt}" aria-valuenow="${S.step+1}"><span style="width:${Math.max(pct,4)}%"></span></div>
  <div class="lb-xp">${S.step+1}/${nSt}</div></div>
  <div class="lb-step">${T("บท","Lesson")} ${S.les} · ${T(L().st[S.step][0],L().st[S.step][1])}</div>`;
 $('steps').innerHTML=L().st.map((s,i)=>`<button data-step="${i}" class="${i===S.step?'on':S.done.has(i)?'done':''}">${i+1}. ${S.en?s[1]:s[0]}</button>`).join('');
 $('main').innerHTML=`<section class="card">${L().v[S.step]()}</section>`;
 saveSess();
 if(S.step===L().st.length-1){S.completedLessons.add(S.les);RV()&&RV().addLesson(S.les);ACT()&&ACT().noteDone(S.les);saveProgress();if(!S.confetti){S.confetti=true;setTimeout(confetti,150)}}
 $('back').disabled=S.step===0;$('back').setAttribute('aria-label',T('ย้อน','Back'));
 const last=S.step===L().st.length-1,bldOpen=L().st[S.step][1]==='Build it'&&S.bld&&S.bld.i<S.bld.items.length;
 $('next').textContent=last?T('เสร็จสิ้น','Finish'):bldOpen?T('ข้าม','Skip'):T('ต่อไป','Continue');
 $('next').classList.toggle('skip',!!bldOpen);
 if(!dict)document.querySelectorAll('[data-mic],[data-mic0]').forEach(b=>{b.disabled=true;b.title='ไมค์ใช้ไม่ได้ในหน้านี้';b.style.opacity=.5});
};
const go=i=>{S.done.add(S.step);S.step=(i+L().st.length)%L().st.length;render();window.scrollTo({top:0})};
const norm=s=>s.replace(/\s|ครับ|ค่ะ|คะ/g,'');

const openLeave=()=>{closeLeave();const m=document.createElement('div');m.className='modal-bg';m.id='leave-modal';
 m.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="leave-h"><h3 id="leave-h">${T('ออกจากบทเรียนนี้?','Leave this lesson?')}</h3>
  <p>${T('ความคืบหน้าในบทนี้จะหายไป ถ้ากลับมาจะต้องเริ่มบทนี้ใหม่ตั้งแต่ต้น','Your progress in this lesson will be lost. If you come back, it starts again from the beginning.')}</p>
  <div class="modal-acts"><button class="btn sec" id="leave-stay">${T('เรียนต่อ','Keep learning')}</button><button class="btn" id="leave-go">${T('ออกจากบทเรียน','Leave lesson')}</button></div></div>`;
 m.addEventListener('click',e=>{if(e.target===m)closeLeave()});document.body.appendChild(m);$('leave-stay').focus()};
const closeLeave=()=>{const m=$('leave-modal');if(m){m.remove();const g=$('go-home');g&&g.focus()}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('leave-modal'))closeLeave()});

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const data=()=>L().data;

 if(b.id==='go-home'){S.view='study';render();window.scrollTo({top:0});return}
 if(b.id==='leave-stay')return closeLeave();
 if(RV()&&RV().click(b,App))return;
 if(ACT()&&ACT().click(b,App))return;
 if(CH()&&CH().click(b,App))return;
 if(UR()&&UR().click(b,App))return;
 if(RP()&&RP().click(b,App))return;
 if(b.id==='leave-go'){closeLeave();S.view='study';render();window.scrollTo({top:0});return}
 if(b.dataset.tab){S.view=b.dataset.tab;render();window.scrollTo({top:0});return}
 if(b.dataset.cunit!==undefined){const o=convOpen(),i=+b.dataset.cunit;o.has(i)?o.delete(i):o.add(i);return render()}
 if(b.dataset.call){const o=convOpen();if(b.dataset.call==='open')UNITS.forEach((u,i)=>o.add(i));else o.clear();return render()}
 if(b.dataset.vopen!==undefined){const k=+b.dataset.vopen;S.vOpen=S.vOpen===k?null:k;return render()}
 if(b.dataset.vu!==undefined){S.vU=b.dataset.vu==='all'?'all':+b.dataset.vu;return render()}
 if(S.view==='study'&&S.studySub==='write'&&window.TEWTHAI_WRITE&&window.TEWTHAI_WRITE.click(b,App))return;
 if(S.view==='study'&&S.studySub==='read'&&window.TEWTHAI_READ&&window.TEWTHAI_READ.click(b,App))return;
 if(b.dataset.sub){S.studySub=b.dataset.sub;return render()}
 if(b.dataset.pop!==undefined){const k=+b.dataset.pop;S.pop=S.pop===k?undefined:k;render();return}
 if(b.dataset.openLesson!==undefined){S.pop=undefined;S.les=+b.dataset.openLesson;S.view='lesson';S.step=0;S.done=new Set();S.q={i:0,ok:0,cur:null,ans:null};S.pair={n:0,ok:0,cur:null};S.rp=0;S.spk=0;S.mood=null;S.rpFail=false;S.bld=null;S.dk={};S.ans={ok:0,n:0};S.xp0=S.xp;S.t0=Date.now();S.tEnd=0;S.confetti=false;restoreSess(S.les);render();window.scrollTo({top:0});return}
 if(b.id==='qplay'){const Q0=data().Q0;const it=Q0[S.q.i];S.q.cur=Math.floor(Math.random()*it.o.length);return say(it.o[S.q.cur][0],b)}
 if(b.dataset.q){const Q0=data().Q0;const it=Q0[S.q.i],i=+b.dataset.q,fb=$('qfb');let ans=it.r!==undefined?S.q.cur:it.a;
  if(ans===null||ans===undefined){fb.className='fb bad';fb.textContent=T('กดฟังก่อน','Tap Play first');return}
  const ok=i===ans;b.classList.add(ok?'ok':'no');if(!ok)document.querySelector(`[data-q="${ans}"]`).classList.add('ok');
  fb.className='fb '+(ok?'good':'bad');fb.textContent=ok?T('ถูก!','Right!'):T('ยังไม่ใช่','Not quite');if(ok){S.q.ok++;win(2)}else miss()
  document.querySelectorAll('[data-q]').forEach(x=>x.disabled=true);setTimeout(()=>{S.q.i++;S.q.cur=null;render()},1100);return}
 if(b.id==='qnext'){S.q.i++;return render()}
 if(b.id==='qreset'){S.q={i:0,ok:0,cur:null};return render()}
 if(b.dataset.mic0&&dict){const h=$('h0');let txt='';h.textContent=T('กำลังฟัง...','Listening...');dict.start().catch(()=>{h.textContent=T('เปิดไมค์ไม่ได้','Mic unavailable')});
  const off=dict.onFinal(({text})=>{txt+=text});const st=dict.onState(({state})=>{if(state==='idle'){const ok=norm(txt).includes('สวัสดี');h.innerHTML=ok?`<b>${T('เยี่ยม ตรงเลย!','Great, that matches!')}</b><span>${T('ได้ยินว่า','We heard')}: ${esc(txt)}</span>`:`<b>${T('ลองอีกครั้ง','Try again')}</b><span>${T('ได้ยินว่า','We heard')}: ${esc(txt||'—')}</span>`;h.className='heard spk-res '+(ok?'good':'bad');if(ok)S.q.ok++;try{off&&off();st&&st()}catch(e){}setTimeout(()=>{S.q.i++;render()},1500)}});setTimeout(()=>{dict.stop().catch(()=>{})},4000);return}
 if(b.id==='next'){if(S.step===L().st.length-1){S.view='study';render();window.scrollTo({top:0});return}return go(S.step+1)}
 if(b.id==='back')return go(S.step-1);
 if(b.dataset.step)return go(+b.dataset.step);
 if(b.id==='tg-m'){S.male=true;window.TEWTHAI_CLIPS&&window.TEWTHAI_CLIPS.preload(true);return render()} if(b.id==='tg-f'){S.male=false;window.TEWTHAI_CLIPS&&window.TEWTHAI_CLIPS.preload(false);return render()}
 if(b.id==='tg-slow'){S.slow=!S.slow;try{localStorage.setItem('tewthai-slow',S.slow?'1':'0')}catch(e){}if(window.TEWTHAI_CLIPS)window.TEWTHAI_CLIPS.rate=VOICE_RATE();return render()} if(b.id==='tg-ro'){S.ro=!S.ro;return render()} if(b.id==='tg-sfx'){S.sfx=!S.sfx;return render()}
 if(b.dataset.dkdir||b.dataset.dkall!==undefined){const w=b.closest('.deckwrap');if(!w)return;const st=S.dk[w.dataset.dk];if(!st)return;
  if(b.dataset.dkdir)st.i=Math.max(0,st.i+ +b.dataset.dkdir);else st.all=!st.all;render();return} if(b.id==='tg-lang'||b.id==='tg-lang2'){S.en=b.id==='tg-lang2';return render()} if(b.id&&b.id.startsWith('tg-th-')){S.theme=b.id.slice(6);applyTheme();return render()}
 if(b.dataset.say)return say(b.dataset.say,b);
 if(b.id==='playreal'){const C=data().casual||[];(async()=>{for(const c of C){await say(c.v);await say(fill(c.m));}})();return}
 if(b.id==='playall'){const RP=data().RP;(async()=>{for(const r of RP){await say(r.v);await say(fill(r.o[0][0]));}})();return}
 if(b.id==='pair-reset'){S.pair={n:0,ok:0,cur:null};return render()}
 if(b.id==='pairplay'){const SP=data().soundPair;if(!SP)return;const p=S.pair;if(p.n>=window.TEWTHAI_PAIR_N)return;
  if(!p.seq){const N=window.TEWTHAI_PAIR_N,rnd=()=>Math.random()-.5,P=[{a:SP.a,b:SP.b}].concat(SP.more||[]);
   if(SP.words){const a=Math.random()<.5,keys=[SP.a.th,SP.a.th,SP.b.th,SP.b.th,a?SP.a.th:SP.b.th].sort(rnd),ws=SP.words.slice().sort(rnd);
    p.seq=keys.map((k,i)=>({k,say:ws[i%ws.length]+k,pair:P[0]}))}
   // Several pairs: every pair is used, and a pair asked twice is asked once each way.
   else{const ord=P.map((_,i)=>i).sort(rnd),ix=Array.from({length:N},(_,i)=>ord[i%ord.length]).sort(rnd),seen={};
    p.seq=ix.map(j=>{const c=seen[j]===undefined?Math.random()<.5:!seen[j];seen[j]=c;const w=c?P[j].a:P[j].b;return {k:w.th,say:w.th,pair:P[j]}})}}
  if(p.cur)return say(p.cur.say,b);p.cur=p.seq[p.n];render();$('pairfb').textContent='';return say(S.pair.cur.say,$('pairplay'))}
 if(b.dataset.pair){const p=S.pair;if(!p.cur){$('pairfb').textContent=T('กด "เริ่มฟัง" ก่อน','Tap Start first');return}
  const ok=b.dataset.pair===p.cur.k;p.res=p.res||[];p.res[p.n]=ok;p.n++;if(ok){p.ok++;win(2)}else miss();const was=p.cur;p.cur=null;p.last=was.pair;render();
  const fb=$('pairfb');fb.className='fb '+(ok?'good':'bad');fb.textContent=ok?T('ถูก! ','Right! ')+was.say:T('ยังไม่ใช่ เสียงนั้นคือ ','Not quite, it was ')+was.say;
  const ob=document.querySelector(`[data-pair="${was.k}"]`);ob&&ob.classList.add(ok?'ok':'no');return}
 if(b.dataset.rp){const RP=data().RP;const r=RP[S.rp],o=r.o[+b.dataset.rp];const fb=$('rpfb');
  document.querySelectorAll('[data-rp]').forEach(x=>x.className='opt');b.classList.add(o[2]?'ok':'no');
  fb.className='fb '+(o[2]?'good':'bad');fb.textContent=S.en?o[4]:o[3];
  {const d=o[5]!=null?o[5]:(o[2]?5:-20);S.mood=Math.max(0,Math.min(100,(S.mood==null?window.TEWTHAI_MOOD_START:S.mood)+d));
   if(S.mood<=0){miss();S.rpFail=true;setTimeout(render,900);return}
   const bar=document.querySelector('.bgbar');if(bar)bar.outerHTML=window.TEWTHAI_MOOD_BAR(App,data(),r)}
  if(!o[2])miss();if(o[2]){win(5);b.disabled=true;say(fill(o[0])).then(()=>{setTimeout(()=>{S.rp++;render()},500)})}return}
 if(b.dataset.pick){S.pick=b.dataset.pick;return render()}
 if(b.id==='wl-start'){setTrack(S.pick||'speak');if(S.track==='read'){S.view='study';S.studySub='read'}else S.view=CH()&&CH().needWhere()?'chwhere':'home';return render()}
 if(b.id==='tg-trs'||b.id==='tg-trr'){setTrack(b.id==='tg-trr'?'read':'speak');return render()}
 if(b.dataset.cs){S.cs=b.dataset.cs;return render()}
 if(b.dataset.spk!==undefined){S.spk=+b.dataset.spk;return render()}
 if(b.id==='rpreset'){S.rp=0;S.mood=null;S.rpFail=false;return render()}
 if(b.dataset.bw!==undefined){const B=S.bld;if(!B||B.res)return;B.pick.push(+b.dataset.bw);return render()}
 if(b.dataset.bun!==undefined){const B=S.bld;if(!B||B.res)return;B.pick.splice(+b.dataset.bun,1);return render()}
 if(b.id==='bld-check'){const r=window.TEWTHAI_BUILD_CHECK(S);render();if(r==='ok')win(3);else miss();const B=S.bld;say(fill(data().PH[B.items[B.i].i].th));return}
 if(b.id==='bld-next'){const B=S.bld;B.i++;B.pick=[];B.res=null;render();window.scrollTo({top:0});return}
 if(b.id==='bld-reset'){S.bld=null;return render()}
 if(b.dataset.pol!==undefined){const RQ=data().realQuiz;if(!RQ)return;const o=RQ.opts[+b.dataset.pol];const fb=$('polfb');document.querySelectorAll('[data-pol]').forEach(x=>x.className='opt');b.classList.add(o[2]?'ok':'no');fb.className='fb '+(o[2]?'good':'bad');fb.textContent=S.en?o[4]:o[3];if(o[2])win(3);else miss();return}
 if(b.dataset.mic&&dict){const PH=data().PH;const i=+b.dataset.mic,h=$('h'+i),target=fill(PH[i].th);let txt='';h.textContent=T('กำลังฟัง...','Listening...');
  dict.start().catch(()=>{h.textContent=T('เปิดไมค์ไม่ได้','Mic unavailable')});
  const off=dict.onFinal(({text})=>{txt+=text;});
  const st=dict.onState(({state})=>{if(state==='idle'){const ok=norm(txt)&&norm(target).includes(norm(txt))||norm(txt).includes(norm(target));h.textContent=(txt||'—')+(ok?' ✓':'');h.className='heard '+(ok?'good':'bad');if(ok)S.xp+=4;try{off&&off();st&&st()}catch(e){}}});
  setTimeout(()=>{dict.stop().catch(()=>{})},4000);return}
});

document.addEventListener('input',e=>{if(e.target.id!=='vsearch')return;S.vq=e.target.value;const l=$('vlist');if(l)l.innerHTML=vocabList();const t=document.querySelector('.vtitle');if(t)t.style.display=S.vq?'none':''});

render();
(async()=>{try{const c=window.claude;if(c&&c.use){tts=await c.use('tts');dict=await c.use('dictation');render();}}catch(e){}})();
setTimeout(()=>{window.TEWTHAI_CLIPS&&window.TEWTHAI_CLIPS.preload(S.male)},1500);
})();

// Swipe left/right on the phrase deck.
let swX=null,swW=null;
document.addEventListener('touchstart',e=>{swW=e.target.closest('.deckwrap');swX=e.target.closest('.deck')?e.touches[0].clientX:null},{passive:true});
document.addEventListener('touchend',e=>{if(swX===null)return;const dx=e.changedTouches[0].clientX-swX;swX=null;if(Math.abs(dx)<50)return;const w=swW;const b=w&&w.querySelector(`[data-dkdir="${dx<0?1:-1}"]`);if(b&&!b.disabled)b.click()},{passive:true});
