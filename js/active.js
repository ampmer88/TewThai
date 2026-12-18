// Active mode ("พูดเอง"), after the Assimil "second wave": a lesson you finished comes back a bit later,
// and this time you only see the English and say the Thai yourself, then check the answer.
// A lesson becomes ready once 3 more lessons are finished after it (time alone never unlocks it:
// you have to keep learning). Each answer is self-graded (Got it / Almost / Missed)
// and that grade goes into the review deck (review.js), so it sets when the phrase comes back.
// Finishing a lesson's Active round gives that lesson its second star on the path.
// Kept on this device (localStorage).
(function(){
const KEY='tewthai-active',AFTER_LESSONS=3,MAX_CARDS=8;
const today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)};
const load=()=>{try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');return {fin:j.fin||{},seq:j.seq||0,act:j.act||{},sess:j.sess||null}}catch(e){return {fin:{},seq:0,act:{},sess:null}}};
let DB=load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};
const LS=()=>window.TEWTHAI_LESSONS||{};
const RV=()=>window.TEWTHAI_REVIEW;

// lesson finished: remember when, and in what order (for the "3 more lessons" rule)
const noteDone=k=>{if(DB.fin[k])return;DB.seq++;DB.fin[k]={d:today(),n:DB.seq};save()};

// phrases used: whole sentences first (they carry the # particle), never recognise-only ("warn") words
const cardIdx=k=>{const l=LS()[k];if(!l||!l.PH||+k===0)return [];
 const ok=l.PH.map((p,i)=>({p,i})).filter(o=>o.p.en&&o.p.t!=='warn');
 const sent=ok.filter(o=>o.p.th.includes('#')),rest=ok.filter(o=>!o.p.th.includes('#'));
 const pick=sent.length>MAX_CARDS?Array.from({length:MAX_CARDS},(_,j)=>sent[Math.floor(j*sent.length/MAX_CARDS)]):sent.concat(rest).slice(0,MAX_CARDS);
 return pick.slice(0,MAX_CARDS).map(o=>o.i).sort((a,b)=>a-b)};

// how far a finished lesson is from being ready: {ready}, {done}, or {lessons} still to go
const status=(k,done)=>{if(!done.has(+k)||!cardIdx(k).length)return null;
 if(DB.act[k])return {done:true};
 const f=DB.fin[k];
 const later=f?Object.values(DB.fin).filter(o=>o.n>f.n).length:[...done].filter(x=>x>+k).length;
 if(later>=AFTER_LESSONS)return {ready:true};
 return {lessons:AFTER_LESSONS-later}};
const readyKeys=done=>[...done].sort((a,b)=>a-b).filter(k=>{const s=status(k,done);return s&&s.ready});
const isDone=k=>!!DB.act[k];
const waitText=(s,T)=>T(`พร้อมหลังเรียนอีก ${s.lessons} บท`,`Ready after ${s.lessons} more lesson${s.lessons===1?'':'s'}`);

// session
const A={k:null,q:[],shown:false,n:0,got:0,total:0,retry:new Set()};
// a round you leave half-way is kept (DB.sess), and picks up at the same phrase next time
const keep=()=>{DB.sess={k:A.k,q:A.q,total:A.total,n:A.n,got:A.got,retry:[...A.retry]};save()};
const start=k=>{k=+k;const o=DB.sess;A.shown=false;A.end=false;
 if(o&&o.k===k&&o.q&&o.q.length){A.k=k;A.q=o.q;A.total=o.total;A.n=o.n;A.got=o.got;A.retry=new Set(o.retry||[])}
 else{A.k=k;A.q=cardIdx(k);A.total=A.q.length;A.n=0;A.got=0;A.retry=new Set();keep()}
 RV()&&RV().addLesson&&RV().addLesson(A.k)};

const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const STAR=on=>`<svg class="act-star${on?' on':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/></svg>`;

const html=App=>{const {T,fill,fillr,pb}=App;if(A.end||!A.q.length)return endHTML(App);
 const l=LS()[A.k],i=A.q[0],p=l.PH[i],sp=(l.spoken||[])[i];
 const th=fill(p.th),ro=fillr(p.ro.includes('#')||!p.th.includes('#')?p.ro:p.ro+' #');
 const pct=A.total?Math.round(A.n/A.total*100):0;
 const alt=sp&&sp[0]?(()=>{const t2=fill(sp[0]),r2=fillr(sp[1]);return `<div class="act-alt"><span class="act-altl">${T('คนไทยพูดแบบนี้ก็ได้','Thais also say')}</span><div class="act-altr">${pb(t2).replace('class="play"','class="play mini"')}<span><span class="th">${t2}</span> <span class="ro">${r2}</span></span></div></div>`})():'';
 const R=RV(),c=R&&R.card?R.card(A.k+':'+i):null,pl=c&&R.plan?R.plan(c):null;
 const g=(key,th_,en,cls)=>`<button class="rv-g ${cls}" data-actg="${key}"><b>${T(th_,en)}</b>${pl?`<span>${pl[key]===0?T('ทวนวันนี้','today'):R.dayLabel(pl[key],T)}</span>`:''}</button>`;
 return `<section class="card rv act">
  <div class="rv-top"><button class="lb-x" id="act-x" aria-label="${T('ปิด','Close')}">✕</button><div class="lb-prog"><span style="width:${Math.max(pct,4)}%"></span></div><div class="rv-n">${A.n}/${A.total}</div></div>
  <div class="act-pill">${MIC}${T('พูดเอง','Active')} · ${T('บท','Lesson')} ${A.k}</div>
  <div class="rv-card"><div class="rv-mode">${T('พูดเป็นภาษาไทย','Say it in Thai')}</div><div class="rv-en">“${p.en}”</div>
  ${A.shown?`<div class="rv-ans"><div class="rv-th">${pb(th).replace('class="play"','class="play mini"')} <span class="th">${th}</span></div><div class="ro">${ro}</div>${alt}</div>`
   :`<div class="act-hint">${T('พูดออกเสียงก่อน แล้วค่อยดูคำตอบ','Say it out loud first, then check')}</div>`}</div>
  ${A.shown
   ?`<p class="rv-ask">${T('พูดได้แค่ไหน','How did you do?')}</p><div class="rv-grades act-grades">${g('good','ได้','Got it','g2')}${g('hard','เกือบ','Almost','g1')}${g('again','ไม่ได้','Missed','g0')}</div>`
   :`<button class="btn rv-show act-show" id="act-show">${MIC}${T('พูดแล้ว ดูคำตอบ','I said it — show answer')}</button>`}
 </section>`};

const endHTML=App=>{const {T,S}=App;const nx=readyKeys(S.completedLessons).find(k=>k!==A.k);const L=LS()[nx];
 return `<section class="card rv rv-end act-end"><div class="act-stars">${STAR(true)}${STAR(true)}</div>
  <h2>${T(`บท ${A.k} ได้ดาวดวงที่สองแล้ว`,`Lesson ${A.k}: second star!`)}</h2>
  <p class="lead">${T(`พูดเองได้ ${A.got} จาก ${A.total} ประโยค`,`You said ${A.got} of ${A.total} from memory`)}</p>
  <p class="lead act-note">${T('ประโยคที่ยังไม่ได้ จะกลับมาในทบทวนวันนี้','Phrases you missed come back in Today\'s review')}</p>
  <div class="end-acts">${L?`<button class="btn" data-act-start="${nx}">${T(`พูดเอง บทต่อไป: บท ${nx}`,`Next Active: Lesson ${nx}`)} →</button>`:''}<button class="btn sec" id="act-x">${T('กลับหน้าแรก','Back to Home')}</button></div></section>`};

// home card: the oldest lesson that is ready
const homeHTML=App=>{const {T,S}=App;const rk=readyKeys(S.completedLessons),o=DB.sess,mid=o&&rk.includes(o.k)&&o.n>0;const k=mid?o.k:rk[0];if(k===undefined)return '';const l=LS()[k],n=cardIdx(k).length;
 const name=T(l.t[0].replace(/^บท ?\d+:? ?/,''),l.t[1].replace(/^Lesson \d+:? ?/,''));
 return `<div class="act-home"><span class="act-new">${T('ใหม่ · พูดเอง','NEW · Active mode')}</span>
  <div class="act-hrow"><span class="act-hic">${(window.TEWTHAI_AIC&&window.TEWTHAI_AIC('speak')||MIC)}</span><div><div class="act-ht">${T(`บท ${k} กลับมาแล้ว รอบนี้พูดเอง`,`Lesson ${k} is back. Now you say it`)}</div><div class="act-hs">${name} · ${T(`ดูภาษาอังกฤษ แล้วพูดไทยเอง ${n} ประโยค`,`See the English, say ${n} phrases in Thai`)}</div></div></div>
  <button class="act-go" data-act-start="${k}">${mid?T(`ทำต่อ · บท ${k} (${o.n}/${o.total})`,`Continue Active · Lesson ${k} (${o.n}/${o.total})`):T(`เริ่มพูดเอง · บท ${k}`,`Start Active · Lesson ${k}`)}</button></div>`};

// path: stars under a finished tile and a mic badge when Active is ready
const tileExtra=(k,done,x,y,popped)=>{const s=status(k,done);if(!s)return '';
 return `${popped?'':`<span class="act-tstars" style="left:${x}px;top:${y+50}px">${STAR(true)}${STAR(!!s.done)}</span>`}${s.ready?`<span class="act-badge" style="left:${x+30}px;top:${y-34}px" aria-hidden="true">${MIC}</span>`:''}`};
const popExtra=(k,done,T)=>{const s=status(k,done);if(!s)return '';
 if(s.ready)return `<button class="btn mp-go act-mp" data-act-start="${k}">${MIC}${T('พูดเอง · ดาวดวงที่ 2','Active · 2nd star')}</button>`;
 if(s.done)return `<button class="btn sec mp-go act-mp" data-act-start="${k}">${T('พูดเองอีกรอบ','Active again')}</button>`;
 return `<div class="act-wait">${MIC}${T('พูดเอง','Active')}: ${waitText(s,T)}</div>`};

const click=(b,App)=>{const {S,render}=App;
 if(b.dataset.actStart!==undefined){start(b.dataset.actStart);S.pop=undefined;S.view='active';render();window.scrollTo({top:0});return true}
 if(b.id==='act-x'){S.view='home';render();window.scrollTo({top:0});return true}
 if(b.id==='act-show'){A.shown=true;render();const l=LS()[A.k],p=l.PH[A.q[0]];App.say(App.fill(p.th));return true}
 if(b.dataset.actg){const i=A.q.shift(),g=b.dataset.actg,R=RV();
  if(R&&R.grade)R.grade(A.k+':'+i,g);
  if(g==='again'&&!A.retry.has(i)){A.retry.add(i);A.q.push(i)}else{A.n++;if(g==='good'&&!A.retry.has(i))A.got++}
  S.xp+=1;A.shown=false;if(A.q.length)keep();
  if(!A.q.length){A.end=true;DB.act[A.k]={d:today(),got:A.got,of:A.total};DB.sess=null;save();S.xp+=10;App.saveProgress&&App.saveProgress();if(App.confetti)setTimeout(App.confetti,150)}
  render();return true}
 return false};

document.addEventListener('keydown',e=>{if(!document.querySelector('.act')||e.target.closest('input,textarea'))return;
 const b=e.key===' '||e.key==='Enter'?document.getElementById('act-show'):'123'.includes(e.key)&&e.key?document.querySelectorAll('[data-actg]')[+e.key-1]:null;
 if(b){e.preventDefault();b.click()}});

window.TEWTHAI_ACTIVE={html,homeHTML,tileExtra,popExtra,click,noteDone,readyKeys,isDone,status};
})();
