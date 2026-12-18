// Spaced-repetition review ("ทบทวนวันนี้"): every phrase of a finished lesson becomes a card.
// A card is first a LISTEN card (hear the Thai, recall the meaning); once it has been remembered
// twice it becomes a SAY card (see the meaning, say the Thai aloud, then check). After each card
// the learner rates it: Again / Hard / Good / Easy, which sets when it comes back (SM-2 style:
// 1 day, 3 days, then the last gap × the card's ease). Kept on this device (localStorage).
(function(){
const KEY='tewthai-srs',DAILY_MAX=20,MIN_EASE=1.3;
const today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)};
const load=()=>{try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');return {cards:j.cards||{},log:j.log||{},sess:j.sess||null}}catch(e){return {cards:{},log:{}}}};
let DB=load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};

// card id "lesson:index" -> phrase {th,ro,en,...} from the lesson data
const phrase=id=>{const [k,i]=id.split(':');const l=(window.TEWTHAI_LESSONS||{})[k];return l&&l.PH&&l.PH[+i]||null};
const lessonIds=k=>{const l=(window.TEWTHAI_LESSONS||{})[k];return l&&l.PH?l.PH.map((p,i)=>k+':'+i):[]};
const addLesson=k=>{let n=0;const d=today();lessonIds(k).forEach(id=>{if(!DB.cards[id]){DB.cards[id]={d,i:0,e:2.5,r:0,l:0};n++}});if(n)save();return n};
const inDeck=k=>lessonIds(k).some(id=>DB.cards[id]);
const doneToday=()=>DB.log[today()]||0;
const dueIds=()=>{const d=today();return Object.keys(DB.cards).filter(id=>DB.cards[id].d<=d&&phrase(id)).sort((a,b)=>DB.cards[a].d-DB.cards[b].d||DB.cards[a].r-DB.cards[b].r)};
// at most DAILY_MAX cards per sitting, so a big backlog never turns into one endless session
const doneInSitting=()=>DB.sess&&DB.sess.day===today()?DB.sess.n:0;
const dueCount=()=>Math.min(dueIds().length,Math.max(0,DAILY_MAX-doneInSitting()));
const tomorrowCount=()=>{const d=today()+1;return Object.values(DB.cards).filter(c=>c.d<=d).length};

// next interval in days for each rating, without changing the card
const plan=c=>{const i=c.i,e=c.e;
 return {again:0,hard:i===0?0:Math.max(1,Math.round(i*1.2)),good:i===0?1:i===1?3:Math.max(i+1,Math.round(i*e)),easy:i===0?4:Math.max(i+2,Math.round(i*e*1.3))}};
const grade=(id,g)=>{const c=DB.cards[id],p=plan(c);
 if(g==='again'){c.l++;c.e=Math.max(MIN_EASE,c.e-0.2);c.i=0;c.d=today()}
 else if(p[g]===0){c.d=today()}   // "hard" on a brand-new card: see it again in this session
 else{c.i=p[g];c.d=today()+c.i;c.r++;if(g==='hard')c.e=Math.max(MIN_EASE,c.e-0.15);if(g==='easy')c.e+=0.15}
 if(c.d>today())DB.log[today()]=doneToday()+1;save();return c.d>today()};
const dayLabel=(n,T)=>n===0?T('<10 นาที','<10 min'):n<30?n+T(' วัน',n===1?' day':' days'):n<365?Math.round(n/30)+T(' เดือน',' mo'):(n/365).toFixed(1)+T(' ปี',' yr');

// session state: a queue of ids; a card not yet passed ("again", or "hard" when new) goes back three places later
const R={q:[],shown:false,n:0,ok:0};
// every rating is saved as it happens; the day's count is kept too, so leaving half-way and coming
// back today carries on at "5/12" instead of starting a new count
const start=()=>{R.q=dueIds().slice(0,dueCount());R.shown=false;R.n=0;R.ok=0;
 const p=DB.sess;if(p&&p.day===today()&&R.q.length){R.n=p.n;R.ok=p.ok}else if(!R.q.length)DB.sess=null;R.total=R.n+R.q.length};
const keep=()=>{DB.sess=R.q.length?{day:today(),n:R.n,ok:R.ok}:null;save()};

const html=App=>{const {T,S,fill,fillr,pb}=App;
 if(!R.q.length)return endHTML(App);
 const id=R.q[0],p=phrase(id),c=DB.cards[id],say=c.r<2?'listen':'say';
 const th=fill(p.th),ro=fillr(p.ro.includes('#')||!p.th.includes('#')?p.ro:p.ro+' #');
 const pct=R.total?Math.round(R.n/R.total*100):0;const lk=id.split(':')[0],L=window.TEWTHAI_LESSONS[lk];
 const front=say==='listen'
  ?`<div class="rv-mode">🎧 ${T('ฟังแล้วนึกความหมาย','Listen — what does it mean?')}</div><div class="rv-big">${pb(th).replace('class="play"','class="play rv-play" id="rv-play"')}</div>`
  :`<div class="rv-mode">🗣️ ${T('พูดเป็นภาษาไทย','Say it in Thai')}</div><div class="rv-en">${p.en}</div>`;
 const back=`<div class="rv-ans"><div class="rv-th">${pb(th).replace('class="play"','class="play mini"')} <span class="th">${th}</span></div><div class="ro">${ro}</div><div class="rv-en2">${p.en}</div></div>`;
 const pl=plan(c),btn=(g,th_,en,cls)=>`<button class="rv-g ${cls}" data-rvg="${g}"><b>${T(th_,en)}</b><span>${dayLabel(pl[g],T)}</span></button>`;
 return `<section class="card rv">
  <div class="rv-top"><button class="lb-x" id="rv-x" aria-label="${T('ปิด','Close')}">✕</button><div class="lb-prog"><span style="width:${Math.max(pct,4)}%"></span></div><div class="rv-n">${R.n}/${R.total}</div></div>
  <div class="rv-from">${T('จาก','From')} ${T(L.t[0],L.t[1])}</div>
  <div class="rv-card">${front}${R.shown?back:''}</div>
  ${R.shown
   ?`<p class="rv-ask">${T('จำได้แค่ไหน','How well did you remember it?')}</p><div class="rv-grades">${btn('again','ลืม','Forgot','g0')}${btn('hard','ยาก','Hard','g1')}${btn('good','จำได้','Good','g2')}${btn('easy','ง่าย','Easy','g3')}</div>`
   :`<button class="btn rv-show" id="rv-show">${say==='listen'?T('ดูคำตอบ','Show answer'):T('พูดแล้ว ดูคำตอบ','I said it — show answer')}</button>`}
 </section>`};

const endHTML=App=>{const {T}=App;const t=tomorrowCount(),did=R.total>0;
 return `<section class="card rv rv-end"><div class="end-badge" aria-hidden="true">${did?'🎉':'📭'}</div>
  <h2>${did?T('ทบทวนครบแล้ววันนี้','Review done for today'):T('ยังไม่มีอะไรต้องทบทวน','Nothing to review right now')}</h2>
  ${did?`<p class="lead">${T(`ทบทวน ${R.total} ประโยค จำได้ ${R.ok}`,`${R.total} phrases reviewed, ${R.ok} remembered`)}</p>`:''}
  <p class="lead">${Object.keys(DB.cards).length?T(`พรุ่งนี้มี ${t} ประโยคให้ทบทวน`,`${t} phrase${t===1?'':'s'} due tomorrow`):T('เรียนจบบทไหน ประโยคในบทนั้นจะเข้ามาให้ทบทวนเอง หรือเพิ่มบทที่เคยเรียนแล้วด้านล่าง','Phrases from each lesson you finish come here automatically. Or add lessons you have already studied below.')}</p>
  ${addHTML(App)}
  <div class="end-acts"><button class="btn sec" id="rv-x">${T('กลับหน้าแรก','Back to Home')}</button></div></section>`};

// pick earlier lessons to add to the review deck
const addHTML=App=>{const {T}=App;const ks=Object.keys(window.TEWTHAI_LESSONS||{}).map(Number).sort((a,b)=>a-b).filter(k=>lessonIds(k).length);
 return `<details class="rv-add"${Object.keys(DB.cards).length?'':' open'}><summary>${T('เพิ่มบทที่เคยเรียนแล้ว','Add lessons you have studied')}</summary><div class="rv-chips">${ks.map(k=>{const on=inDeck(k),L=window.TEWTHAI_LESSONS[k];
  return `<button class="vchip" data-rvadd="${k}" aria-pressed="${on}"${on?' disabled':''}>${on?'✓ ':'+ '}${T('บท','Lesson')} ${k} · ${T(L.t[0].replace(/^บท ?\d+:? ?/,''),L.t[1].replace(/^Lesson \d+:? ?/,''))}</button>`}).join('')}</div></details>`};

// the home-screen entry card
const homeHTML=App=>{const {T}=App;const n=dueCount(),has=Object.keys(DB.cards).length;
 return `<button class="rv-home ${n?'due':''}" id="rv-open"><span class="rv-hi" aria-hidden="true">${window.TEWTHAI_AIC&&window.TEWTHAI_AIC('review')||'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.3M4 4v4h4"/></svg>'}</span><span class="rv-ht"><b>${T('ทบทวนวันนี้','Today\'s review')}</b><span>${n?T(`${n} ประโยครอทบทวน`,`${n} phrase${n===1?'':'s'} to review`):has?T('ทบทวนครบแล้ว เก่งมาก','All done for today'):T('เรียนจบบทแรกแล้วเริ่มทบทวนได้','Finish a lesson to start reviewing')}</span></span>${n?`<span class="rv-badge">${n}</span>`:''}</button>`};

// returns true when the click was handled
const click=(b,App)=>{const {S,say,render}=App;
 if(b.id==='rv-open'){start();S.view='review';render();window.scrollTo({top:0});if(R.q.length)autoPlay(App);return true}
 if(b.id==='rv-x'){S.view='home';render();window.scrollTo({top:0});return true}
 if(b.id==='rv-show'){R.shown=true;render();const p=phrase(R.q[0]);if(p&&DB.cards[R.q[0]].r>=2)say(App.fill(p.th));return true}
 if(b.dataset.rvg){const id=R.q.shift(),g=b.dataset.rvg,done=grade(id,g);R.shown=false;
  if(!done)R.q.splice(Math.min(3,R.q.length),0,id);else{R.n++;if(g!=='hard')R.ok++;S.xp+=1}
  keep();render();if(R.q.length)autoPlay(App);return true}
 if(b.dataset.rvadd!==undefined){addLesson(+b.dataset.rvadd);start();render();if(R.q.length)autoPlay(App);return true}
 return false};
const autoPlay=App=>{const id=R.q[0],p=phrase(id);if(p&&DB.cards[id].r<2)setTimeout(()=>App.say(App.fill(p.th),document.getElementById('rv-play')),250)};

// keyboard: space/enter shows the answer, 1–4 rate it
document.addEventListener('keydown',e=>{if(!document.querySelector('.rv')||e.target.closest('input,textarea'))return;
 const b=e.key===' '||e.key==='Enter'?document.getElementById('rv-show'):'1234'.includes(e.key)&&e.key?document.querySelectorAll('[data-rvg]')[+e.key-1]:null;
 if(b){e.preventDefault();b.click()}});

const savedCount=()=>Object.keys(DB.cards).length;
const card=id=>DB.cards[id]||null;
window.TEWTHAI_REVIEW={html,homeHTML,click,addLesson,dueCount,savedCount,card,plan,grade,dayLabel};
})();
