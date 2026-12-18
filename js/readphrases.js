// TewThai — Read track: Home, plus "phrases to say" packs.
// The Read track keeps its own lessons (letters, blending, stories). Each speaking unit adds one
// small pack of key spoken phrases: listen, see them in Thai script (letters already taught are
// highlighted), then a short check where you hear a phrase and pick its Thai spelling.
// A pack opens when the one before it is done and the learner has read enough in the Read quiz.
(function(){
const KEY='tewthai-readphrases',XP_PACK=10,OK_PER_PACK=5;
// [lesson key, phrase index] picked from the speaking lessons, one pack per speaking unit
const PACKS=[
 {t:['ทักทาย','Greetings'],e:'👋',ic:'chat',p:[[1,0],[1,4],[1,6],[2,2]]},
 {t:['ตัวเลข วัน และสิ่งที่ชอบ','Numbers, days & likes'],e:'🔢',ic:'numbers',p:[[5,0],[6,4],[7,0],[7,3]]},
 {t:['กินข้าว','Eating out'],e:'🍜',ic:'food',p:[[8,16],[9,0],[11,7],[11,13]]},
 {t:['ไปไหนมาไหน','Getting around'],e:'🧭',ic:'place',p:[[13,2],[13,3],[12,6],[12,7]]},
 {t:['ซื้อของ','Shopping'],e:'🛍️',ic:'shop',p:[[15,0],[15,9],[17,6],[17,15]]},
 {t:['ไม่สบาย','Feeling unwell'],e:'🤒',ic:'health',p:[[19,0],[19,1],[19,2],[19,4]]},
 {t:['คุยกันเล่นๆ','Casual chat'],e:'💬',ic:'speak',p:[[21,0],[21,6],[21,9],[21,15]]},
];
let DB={done:{}};try{Object.assign(DB,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};
const RD=()=>window.TEWTHAI_READ,LS=()=>window.TEWTHAI_LESSONS||{};
const readOk=()=>RD()?RD().state.ok||0:0;
const doneN=()=>PACKS.filter((_,i)=>DB.done[i]).length;
const needOk=i=>i*OK_PER_PACK;
const isOpen=i=>i===0||(!!DB.done[i-1]&&readOk()>=needOk(i));
const curPack=()=>{const i=PACKS.findIndex((_,k)=>!DB.done[k]);return i<0?PACKS.length-1:i};
const phrases=(i,App)=>PACKS[i].p.map(([k,j])=>{const p=(LS()[k]||{}).PH?.[j];return p?{th:App.fill(p.th),ro:App.fillr(p.ro),en:p.en}:null}).filter(Boolean);
// highlight consonants the learner has met in Read
const known=()=>new Set(RD()?RD().C.map(c=>c[0]):[]);
const mark=th=>{const k=known();return [...th].map(ch=>k.has(ch)?`<b class="rp-k">${ch}</b>`:ch).join('')};
const knownCount=th=>{const k=known(),cs=[...th].filter(ch=>/[ก-ฮ]/.test(ch));return [cs.filter(c=>k.has(c)).length,cs.length]};
const mix=(a,seed)=>a.map((x,j)=>[x,(Math.sin(seed*12.9898+j*78.233)*43758.5453)%1]).sort((p,q)=>p[1]-q[1]).map(p=>p[0]);
let A=null; // open pack: {i,ph,q:null|{k,order,pick,ok}}

const EI=p=>window.TEWTHAI_AIC&&window.TEWTHAI_AIC(p.ic)||p.e;
const homeHTML=App=>{const {T,S}=App;const R=RD()?RD().state:{ok:0,n:0},nC=RD()?RD().C.length:0,nS=RD()?RD().STORIES.length:0;
 const ci=curPack(),cp=PACKS[ci],open=isOpen(ci),all=doneN()===PACKS.length,ph=phrases(ci,App);
 const IC=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
 const left=Math.max(0,needOk(ci)-readOk());
 return `<div class="ph-top"><div class="ph-row"><div><div class="ph-hi">${T('สวัสดี!','Hi there!')}</div><div class="ph-sub">${T('สายอ่าน · อ่านไทยออก','Reading Thai · letters & words')}</div></div>
  <span class="ph-xp">${IC('M13 2L4 14h7l-1 8 9-12h-7z')}${S.xp} XP</span></div>
  <div class="ph-btns"><button class="ph-go" data-rp-read="learn">${IC('M4 5h7v14H4zM13 5h7v14h-7z')}${T('ฝึกอ่านต่อ','Keep reading')}</button><button class="ph-rv" data-rp-read="story">${T('อ่านนิทาน','Stories')}</button></div></div>
 <div class="ph-card"><div class="ph-k">${T('สายอ่าน','Reading')}</div><div class="ph-t">${T('ความคืบหน้า','Your progress')}</div>
  <div class="ph-stats"><div class="ph-s"><span class="ph-ic i1">${(window.TEWTHAI_AIC&&window.TEWTHAI_AIC('read')||IC('M4 5h7v14H4zM13 5h7v14h-7z'))}</span><div><div class="ph-l">${T('อ่านถูก','Read right')}</div><div class="ph-v v1">${R.ok}</div></div></div>
  <div class="ph-s"><span class="ph-ic i2">${(window.TEWTHAI_AIC&&window.TEWTHAI_AIC('chat')||IC('M8 10h8M8 14h5M21 12a8 8 0 0 1-12 7l-5 1 1-4A8 8 0 1 1 21 12z'))}</span><div><div class="ph-l">${T('ชุดประโยคพูด','Phrase packs')}</div><div class="ph-v v2">${doneN()} / ${PACKS.length}</div></div></div></div></div>
 ${window.TEWTHAI_CHALLENGE?window.TEWTHAI_CHALLENGE.homeHTML(App):''}
 <section class="rp-card${open&&!all?'':' lock'}"><div class="rp-tag">${T('ประโยคพูดเสริม','Phrases to say')} · ${T('ชุด','pack')} ${ci+1}/${PACKS.length}</div>
  <div class="rp-hd"><span class="rp-e" aria-hidden="true">${EI(cp)}</span><div><div class="rp-t">${T(cp.t[0],cp.t[1])}</div><div class="rp-s">${all?T('ครบทุกชุดแล้ว เก่งมาก! เปิดฟังซ้ำได้','All packs done. Great job! Open any to listen again.'):open?T('ฟัง 4 ประโยคที่ใช้จริง แล้วลองหาให้เจอจากตัวหนังสือ','Hear 4 real phrases, then find them in Thai script'):T(`อ่านให้ถูกอีก ${left} ข้อในแบบทดสอบอ่าน เพื่อเปิดชุดนี้`,`Get ${left} more right in the Read quiz to open this pack`)}</div></div></div>
  <ul class="rp-pv">${ph.map(p=>`<li>${p.th}</li>`).join('')}</ul>
  ${open&&!all?`<button class="btn rp-go" data-rp-open="${ci}">${T('เปิดชุดนี้','Open this pack')}</button>`:all?'':`<button class="btn sec rp-go" data-rp-read="quiz">${T('ไปแบบทดสอบอ่าน','Go to the Read quiz')}</button>`}
 </section>
 <h2 class="ph-units">${T('ประโยคพูดทุกชุด','All phrase packs')}</h2>
 <div class="rp-list">${PACKS.map((p,i)=>{const d=!!DB.done[i],o=isOpen(i);return `<button class="rp-row ${d?'done':o?'open':'lock'}" ${o||d?`data-rp-open="${i}"`:'disabled'}><span class="rp-e" aria-hidden="true">${EI(p)}</span><span class="rp-rt">${i+1}. ${T(p.t[0],p.t[1])}</span><span class="rp-st">${d?'✓':o?T('เปิดแล้ว','Open'):'🔒'}</span></button>`}).join('')}</div>
 <p class="lead rp-note">${T(`ตัวสีแดงในประโยค คือพยัญชนะที่เรียนแล้วในสายอ่าน (${nC} ตัว) · นิทาน ${nS} เรื่อง`,`Red letters are consonants you have learned in Read (${nC}) · ${nS} stories`)}</p>`};

const html=App=>{const {T,S}=App;if(!A)return '';const p=PACKS[A.i],ph=A.ph;
 const pct=!A.q?4:Math.round(Math.min(A.q.k,ph.length)/ph.length*100);
 const top=`<div class="rv-top"><button class="lb-x" id="rp-x" aria-label="${T('ปิด','Close')}">✕</button><div class="lb-prog"><span style="width:${Math.max(pct,4)}%"></span></div><div class="rv-n">${A.i+1}/${PACKS.length}</div></div><div class="rp-tag rp-tag2">${p.e} ${T('ชุด','Pack')} ${A.i+1} · ${T(p.t[0],p.t[1])}</div>`;
 if(!A.q)return `<section class="card rv rp">${top}
  <p class="lead">${T('ฟังแล้วพูดตาม ตัวสีแดงคือตัวที่คุณอ่านได้แล้ว','Listen and say it. Red letters are ones you can already read.')}</p>
  <div class="rp-lines">${ph.map(x=>{const [a,b]=knownCount(x.th);return `<div class="ur-line"><div class="ur-lr">${App.pb(x.th)}<div><div class="th">${mark(x.th)}</div>${S.ro?`<div class="ro">${x.ro}</div>`:''}<div class="ur-en">${x.en}</div><div class="rp-kn">${T(`รู้จักแล้ว ${a}/${b} ตัว`,`You know ${a} of ${b} letters`)}</div></div></div></div>`}).join('')}</div>
  <button class="btn" id="rp-check" style="width:100%;margin-top:14px">${T('ลองหาให้เจอ','Find them by reading')} →</button>
  <button class="ur-leave" id="rp-x2">${T('ปิดก่อน','Close for now')}</button></section>`;
 const q=A.q;
 if(q.k>=ph.length){const r=q.right;return `<section class="card rv rv-end rp">${top}<div class="big-emoji">${EI(p)}</div><h2>${T('จบชุดนี้แล้ว!','Pack done!')}</h2>
  <p class="lead">${T(`หาถูกครั้งแรก ${r}/${ph.length} ประโยค`,`Right first time: ${r}/${ph.length}`)}${q.xp?` · <b>+${q.xp} XP</b>`:''}</p>
  ${A.i+1<PACKS.length?`<p class="lead">${isOpen(A.i+1)?T('ชุดต่อไปเปิดแล้ว','The next pack is open.'):T(`ชุดต่อไปจะเปิดเมื่ออ่านถูกในแบบทดสอบอ่านครบ ${needOk(A.i+1)} ข้อ`,`The next pack opens when you have ${needOk(A.i+1)} right in the Read quiz.`)}</p>`:''}
  <div class="end-acts"><button class="btn" id="rp-x3">${T('กลับหน้าแรก','Back to Home')}</button><button class="btn sec" data-rp-open="${A.i}">${T('ทำชุดนี้อีกรอบ','Do this pack again')}</button></div></section>`}
 const cur=ph[q.order[q.k]],opts=mix(ph.map((_,j)=>j),A.i*11+q.k);
 return `<section class="card rv rp">${top}
  <p class="lead">${T('ฟังแล้วเลือกตัวหนังสือที่ตรงกับเสียง','Listen, then pick the Thai that matches')}</p>
  <div class="rp-hear"><button class="btn sec" data-say="${cur.th.replace(/"/g,'&quot;')}">🔊 ${T('ฟังอีกครั้ง','Play again')}</button></div>
  <div class="ur-opts">${opts.map(j=>{const st=j!==q.pick?'':j===q.order[q.k]?' ok':' no';return `<button class="ur-opt${st}" data-rp-o="${j}" ${q.pick!=null&&q.pick===q.order[q.k]?'disabled':''}><span class="th">${ph[j].th}</span></button>`}).join('')}</div>
  ${q.pick!=null&&q.pick===q.order[q.k]?`<div class="ur-tip">${cur.en}${S.ro?` · ${cur.ro}`:''}</div><button class="btn" id="rp-next" style="width:100%;margin-top:12px">${T('ต่อไป','Next')} →</button>`:''}
 </section>`};

const close=App=>{A=null;App.S.view='home';App.render();window.scrollTo({top:0})};
const click=(b,App)=>{const {S}=App;
 if(b.dataset.rpRead){S.view='study';S.studySub='read';if(RD()){RD().state.mode=b.dataset.rpRead}App.render();window.scrollTo({top:0});return true}
 if(b.dataset.rpOpen!==undefined){const i=+b.dataset.rpOpen;if(!isOpen(i)&&!DB.done[i])return true;A={i,ph:phrases(i,App),q:null};S.view='rphrases';App.render();window.scrollTo({top:0});return true}
 if(!A)return false;
 if(b.id==='rp-x'||b.id==='rp-x2'||b.id==='rp-x3'){close(App);return true}
 if(b.id==='rp-check'){const n=A.ph.length;A.q={k:0,order:mix([...Array(n).keys()],A.i*7+3),pick:null,miss:false,right:0,xp:0};App.render();window.scrollTo({top:0});{const q=A.q,t=A.ph[q.order[0]].th;setTimeout(()=>{if(A&&A.q===q)App.say(t)},250)}return true}
 if(b.dataset.rpO!==undefined&&A.q){const q=A.q,j=+b.dataset.rpO,ans=q.order[q.k];q.pick=j;if(j===ans){if(!q.miss){q.right++;App.win&&App.win(1)}App.say(A.ph[ans].th)}else{q.miss=true;App.miss&&App.miss()}App.render();return true}
 if(b.id==='rp-next'&&A.q){const q=A.q;q.k++;q.pick=null;q.miss=false;
  if(q.k>=A.ph.length){if(!DB.done[A.i]){DB.done[A.i]={d:new Date().toISOString().slice(0,10),right:q.right};q.xp=XP_PACK;S.xp+=XP_PACK;App.saveProgress&&App.saveProgress();App.confetti&&App.confetti()}save()}
  else{const t=A.ph[q.order[q.k]].th;setTimeout(()=>{if(A&&A.q===q)App.say(t)},250)}
  App.render();window.scrollTo({top:0});return true}
 return false};

window.TEWTHAI_READPHRASES={homeHTML,html,click,doneN,count:PACKS.length,isOpen};
})();
