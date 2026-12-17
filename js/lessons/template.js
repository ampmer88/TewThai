// Shared view-builder for "standard shape" lessons: Listen, Phrases, Sounds, Speak, Role-play, Real talk, Review.
// A lesson module can use this instead of writing its own 7 view functions by hand.
(function(){
window.TEWTHAI_STANDARD_STEPS=[['วลีหลัก','Phrases'],['พูดจริง','Real talk'],['แบบสุภาพ','Polite version'],['เสียงประจำบท','Sounds'],['พูดตาม','Speak'],['เรียงประโยค','Build it'],['บทสนทนา','Role-play'],['สรุป','Review']];
// Slang lessons: no Polite version step (slang is already spoken language).
window.TEWTHAI_SLANG_STEPS=window.TEWTHAI_STANDARD_STEPS.filter(s=>s[1]!=='Polite version');

// Generic "one card at a time" deck. key = which deck (per step); state lives in S.dk[key] = {i, all}.
window.TEWTHAI_DECK=function(App,key,items,o){
 const {T,S}=App;o=o||{};S.dk=S.dk||{};const st=S.dk[key]=S.dk[key]||{i:0,all:false};const n=items.length;if(!n)return '';
 const i=Math.min(st.i,n-1),unit=o.unit||[ 'การ์ด','card'];
 if(st.all)return `<div class="deckwrap" data-dk="${key}"><div class="deck-tools"><span class="deck-n">${n} ${T(unit[0],unit[1]+'s')}</span><button class="vall" data-dkall>${T('ดูทีละอัน','One at a time')}</button></div>${items.join('')}</div>`;
 return `<div class="deckwrap" data-dk="${key}"><div class="deck-tools"><span class="deck-n">${i+1} / ${n}</span><button class="vall" data-dkall>${T('ดูทั้งหมด','Show all')}</button></div>
  <div class="deck-bar"><span style="width:${Math.round((i+1)/n*100)}%"></span></div>
  <div class="deck" aria-live="polite">${items[i]}</div>
  <div class="deck-nav"><button class="btn sec" data-dkdir="-1" ${i===0?'disabled':''} aria-label="${T('ก่อนหน้า','Previous')}">‹</button><span class="sm">${i===n-1?T('อันสุดท้ายแล้ว กด Continue ด้านล่างเพื่อไปต่อ','Last one: tap Continue below to move on'):T('ปัดหรือกดลูกศรเพื่อดูอันถัดไป','Swipe or tap the arrows')}</span><button class="btn sec" data-dkdir="1" ${i===n-1?'disabled':''} aria-label="${T('ถัดไป','Next')}">›</button></div></div>`;
};
// A conversation as a deck: one exchange (them + you, plus an optional note) per card.
window.TEWTHAI_CHAT_DECK=function(App,key,ex,otherTh,otherEn){
 const {T,fill,fillr,pb}=App;const mini=t=>pb(t).replace('class="play"','class="play mini"');
 const items=ex.map((c,j)=>`<div class="xcard"><div class="x-n">${T('ช่วงที่','Exchange')} ${j+1}</div><div class="chat">
  <div class="msg"><div class="who">${T(otherTh,otherEn)} ${mini(c.v)}</div><div class="th">${c.v}</div><div class="ro">${c.vr}</div><div class="en sm">${c.ve}</div></div>
  <div class="msg me"><div class="who">${T('คุณ','You')} ${mini(fill(c.m))}</div><div class="th">${fill(c.m)}</div><div class="ro">${fillr(c.mr)}</div><div class="en sm">${c.me}</div></div></div>
  ${c.n?`<div class="cnote">💬 ${T(c.n[0],c.n[1])}</div>`:''}</div>`);
 return window.TEWTHAI_DECK(App,key,items,{unit:['ช่วง','exchange']});
};
window.TEWTHAI_RP_EX=(RP)=>RP.map(r=>({v:r.v,vr:r.vr,ve:r.ve,m:r.o[0][0],mr:r.o[0][1],me:r.me}));
window.TEWTHAI_CASUAL_CHAT=function(App,casual,otherTh,otherEn){
 const {T}=App;
 if(!casual||!casual.length)return '';
 return `<div class="row"><button class="btn" id="playreal">${T('▶ เล่นทั้งบทสนทนา','▶ Play the whole conversation')}</button></div>
  ${window.TEWTHAI_CHAT_DECK(App,'rt',casual,otherTh,otherEn)}`;
};

window.TEWTHAI_PHRASE_CMP=function(App,p,sp,slang){
 const {T,fill,fillr,tag,pb,S}=App;
 const ro=p.th.includes('#')&&!p.ro.includes('#')?p.ro+' #':p.ro;
 const tr=`<div class="cmp-tr">${p.en}</div>`;
 if(slang)return `<div class="cmp">
  <div class="cmp-row one"><div class="side spk"><div class="lbl">${p.t==='warn'?T('ฟังให้ออก ไม่ต้องพูด','Recognise only'):T('สแลง','Slang')}</div><div class="sline">${pb(fill(p.th))}<div><div class="th">${fill(p.th)}</div><div class="ro">${fillr(ro)}</div>${tr}${tag(p.t)}</div></div></div></div></div>`;
 return `<div class="cmp">
  <div class="cmp-row"><div class="side"><div class="lbl">${T('แบบตำรา','Textbook')}</div><div class="sline">${pb(fill(p.th))}<div><div class="th">${fill(p.th)}</div><div class="ro">${fillr(ro)}</div>${tr}${tag(p.t)}</div></div></div>
  <div class="side spk"><div class="lbl">${T('แบบคนไทยพูดจริง','Real talk')}</div>${sp?`<div class="sline">${pb(fill(sp[0]))}<div><div class="th">${fill(sp[0])}</div><div class="ro">${fillr(sp[1])}</div>${tr}</div></div>`:`<div class="same">${T('คนไทยก็พูดแบบนี้','Thais say it this way too')}</div>${tr}`}</div></div></div>`;
};
window.TEWTHAI_PHRASE_DECK=function(App,PH,spoken,slang){return window.TEWTHAI_DECK(App,'ph',PH.map((p,j)=>window.TEWTHAI_PHRASE_CMP(App,p,(spoken||[])[j],slang)),{unit:['วลี','phrase']})};
// Sounds drill: a fixed set of 5 listen-and-pick questions.
window.TEWTHAI_PAIR_N=5;
window.TEWTHAI_SPEAK_STEP=function(App,PH,SPEAK){const {T,S,pb,fill,fillr}=App;const n=SPEAK.length,k=Math.min(S.spk||0,n-1),i=SPEAK[k],p=PH[i];
   return `<div class="lb-sub">${T(`ข้อ ${k+1} จาก ${n}`,`${k+1} of ${n}`)}</div><h2>${T('พูดตาม','Say it yourself')}</h2><p class="lead">${T('ฟังก่อน แล้วกดไมค์พูดตาม','Listen first, then tap the mic and say it.')}</p>
   <div class="spk-card">${pb(fill(p.th))}<div><div class="th">${fill(p.th)}</div><div class="ro">${fillr(p.ro)}</div><div class="en">${p.en}</div></div></div>
   <div class="spk-stage"><button class="spk-mic mic" data-mic="${i}" aria-label="${T('พูด','Speak')}"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><div class="plab">${T('แตะแล้วพูด','Tap and speak')}</div></div>
   <div class="heard spk-res" id="h${i}" aria-live="polite"></div>
   <div class="pdots">${SPEAK.map((_,j)=>`<button class="pd pdot ${j<k?'ok':j===k?'cur':''}" data-spk="${j}" aria-label="${T('ข้อ','Phrase')} ${j+1}"></button>`).join('')}</div>
   ${k<n-1?`<button class="btn sec spk-next" data-spk="${k+1}">${T('ประโยคต่อไป','Next phrase')} ›</button>`:''}`};
window.TEWTHAI_PAIR_STATUS=function(App){const {T,S}=App;const p=S.pair,N=window.TEWTHAI_PAIR_N;
 const dots=Array.from({length:N},(_,i)=>`<span class="pd ${i<p.n?(p.res&&p.res[i]?'ok':'no'):i===p.n&&p.cur?'cur':''}"></span>`).join('');
 if(p.n>=N)return `<div class="pdots">${dots}</div><div class="pdone"><div class="score">${p.ok}/${N}</div><div>${p.ok===N?T('เยี่ยมมาก! แยกเสียงได้ครบทุกข้อ','Perfect! You heard every one right.'):p.ok>=3?T('ดีมาก ลองอีกรอบให้ได้เต็ม','Nice! Try again for a perfect score.'):T('ฟังอีกรอบนะ ค่อยๆ ฟังความต่าง','Have another go and listen for the difference.')}</div><button class="btn sec" id="pair-reset">${T('ฝึกอีกรอบ','Practise again')}</button></div>`;
 const lab=p.cur?T('แตะเพื่อฟังอีกครั้ง','Tap to hear it again'):p.n?T(`แตะเพื่อฟังข้อ ${p.n+1}/${N}`,`Tap for question ${p.n+1} of ${N}`):T(`แตะเพื่อเริ่ม · ${N} ข้อ`,`Tap to start · ${N} questions`);
 return `<div class="pstage"><button class="pbig${p.cur?'':' pulse'}" id="pairplay" aria-label="${lab}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg></button><div class="plab">${lab}</div></div><div class="pdots">${dots}</div>`};
window.TEWTHAI_PHRASE_LEAD=T=>T('Textbook: แบบตำรา ถูกต้องเต็มรูป · Real talk: แบบที่คนไทยพูดกันจริง ทั้งสองแบบสุภาพ กดฟังได้ทั้งคู่','Textbook: the full, correct form. Real talk: how Thais really say it. Both are polite. Tap either one to hear it.');

// "Build it": see an English sentence, tap karaoke (romanized Thai) word tiles into the right order.
// Tiles come from the phrase's romanization split on spaces; "#" stays a tile and shows as kráp/kâ.
const bTok=(ro,th)=>{ro=th.includes('#')&&!ro.includes('#')?ro+' #':ro;return ro.replace(/#\?/g,'\u0001').replace(/[,?!.]/g,' ').replace(/\u0001/g,'#?').trim().split(/\s+/).filter(Boolean)};
const bSeed=n=>()=>{n=(n*9301+49297)%233280;return n/233280};
const bShuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
window.TEWTHAI_BUILD_ITEMS=function(PH,les){
 const r=bSeed(les*7919+13);
 const ok=PH.map((p,i)=>({p,i,w:bTok(p.ro,p.th)})).filter(x=>x.p.t!=='warn'&&!/\.\.\./.test(x.p.ro+x.p.th)&&x.w.length>=2&&x.w.length<=8);
 const pick=bShuf(ok,r).slice(0,5);
 const pool=[...new Set(PH.flatMap(p=>p.t==='warn'||/\.\.\./.test(p.ro)?[]:bTok(p.ro,p.th)))].filter(w=>w[0]!=='#'&&w!=='@');
 return pick.map(x=>{const have=new Set(x.w);
  const dis=bShuf(pool.filter(w=>!have.has(w)),r).slice(0,x.w.length<=3?3:4);
  return {i:x.i,ans:x.w,bank:bShuf([...x.w,...dis],r)}});
};
window.TEWTHAI_BUILD_VIEW=function(App,PH,les){
 const {T,fill,fillr,pb,S}=App;
 let tw=w=>w;
 if(!S.bld||S.bld.les!==les)S.bld={les,items:window.TEWTHAI_BUILD_ITEMS(PH,les),i:0,pick:[],ok:0,res:null};
 const B=S.bld,N=B.items.length;
 if(!N)return `<h2>${T('เรียงประโยค','Build it')}</h2><p class="lead">${T('บทนี้ยังไม่มีแบบฝึก','No exercises in this lesson yet.')}</p>`;
 if(B.i>=N)return `<h2>${T('เรียงประโยคเสร็จแล้ว!','Sentence building done!')}</h2>
  <div class="row" style="gap:24px;margin:12px 0"><div><div class="score">${B.ok}/${N}</div><div>${T('ถูกตั้งแต่ครั้งแรก','right first time')}</div></div></div>
  <button class="btn sec" id="bld-reset">${T('ทำอีกครั้ง','Try again')}</button>`;
 const it=B.items[B.i],p=PH[it.i],th=fill(p.th);
 const hi=it.ans.findIndex(w=>w[0]==='#'),part=hi<0?'':fillr(it.ans.slice(0,hi+1).join(' ')).split(' ').pop();
 tw=w=>w[0]==='#'?part:w==='@'?(S.male?'pǒm':'chǎn'):w;
 const used=new Set(B.pick);
 return `<div class="bld-top"><div class="bld-bar"><span style="width:${Math.round(B.i/N*100)}%"></span></div><span class="sm">${B.i+1}/${N}</span></div>
  <h2>${T('พูดเป็นภาษาไทย','Say it in Thai')}</h2>
  <p class="lead sm">${T('แตะคำอ่านภาษาไทยเรียงให้ตรงกับประโยคนี้ แตะคำในบรรทัดคำตอบเพื่อเอาออก ติดแล้วกดฟังเป็นตัวช่วยได้','Tap the Thai words (karaoke) in the right order to say this. Tap a word in your answer to take it back. Stuck? Tap play to hear it.')}</p>
  <div class="bld-q">${pb(th)}<div class="bld-en">${p.en}</div></div>
  <div class="bld-ans" aria-label="${T('คำตอบของคุณ','Your answer')}">${B.pick.map((k,j)=>`<button class="tile ro-t" data-bun="${j}" ${B.res?'disabled':''}>${tw(it.bank[k])}</button>`).join('')||`<span class="bld-ph">${T('แตะคำด้านล่าง','Tap the words below')}</span>`}</div>
  <div class="bld-bank">${it.bank.map((w,k)=>used.has(k)?`<span class="tile ro-t ghost" aria-hidden="true">${tw(w)}</span>`:`<button class="tile ro-t" data-bw="${k}" ${B.res?'disabled':''}>${tw(w)}</button>`).join('')}</div>
  ${B.res?`<div class="bld-fb ${B.res==='ok'?'good':'bad'}"><b>${B.res==='ok'?T('ถูกต้อง!','Correct!'):T('ยังไม่ใช่ คำตอบคือ:','Not quite. Answer:')}</b><div class="ro">${it.ans.map(tw).join(' ')}</div><div class="th">${th}</div></div>
   <button class="btn bld-go" id="bld-next">${T('ต่อไป','Continue')}</button>`
  :`<button class="btn bld-go" id="bld-check" ${B.pick.length?'':'disabled'}>${T('ตรวจคำตอบ','Check')}</button>`}`;
};
window.TEWTHAI_BUILD_CHECK=function(S){const B=S.bld,it=B.items[B.i];
 B.res=B.pick.map(k=>it.bank[k]).join(' ')===it.ans.join(' ')?'ok':'no';if(B.res==='ok')B.ok++;return B.res};


// Role-play mood meter (every lesson): the other person's mood goes up with good answers and down with
// wrong or rude ones. Shopping lessons (cfg.bargain) also show a live price tag and a deal summary.
// RP entries may carry .price; an option's 6th field is its mood change (default +5 right, -20 wrong).
window.TEWTHAI_MOOD_START=70;
const moodFace=m=>{const c=m>=60?'#2f9e44':m>=30?'#e8590c':'#c92a2a',mouth=m>=60?'M11 21 Q18 27 25 21':m>=30?'M11 23 L25 23':'M11 25 Q18 19 25 25';
 return `<svg viewBox="0 0 36 36" width="40" height="40" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="${c}"/><circle cx="12.5" cy="14" r="2.2" fill="#fff"/><circle cx="23.5" cy="14" r="2.2" fill="#fff"/><path d="${mouth}" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`};
const baht=n=>'฿'+n.toLocaleString('en-US');
const whoTh=c=>(c.otherTh||'คู่สนทนา').replace(/\s*\(.*?\)/g,''),whoEn=c=>(c.otherEn||'They').replace(/\s*\(.*?\)/g,'');
window.TEWTHAI_MOOD_LEAD=(App,c)=>c.bargain?App.T('ต่อราคาให้ได้ถูกที่สุด แต่อย่าให้แม่ค้าโกรธ!','Get the best price — but keep the seller happy!'):App.T(`เลือกสิ่งที่จะพูด พูดดีแล้ว${whoTh(c)}จะอารมณ์ดี`,`Choose what to say. Say the right thing and keep the ${whoEn(c).toLowerCase()} happy.`);
window.TEWTHAI_MOOD_BAR=function(App,c,r){const {T,S}=App;const m=Math.max(0,Math.min(100,S.mood==null?window.TEWTHAI_MOOD_START:S.mood));
 const col=m>=60?'#2f9e44':m>=30?'#e8590c':'#c92a2a',BG=c.bargain,pr=r&&r.price;
 return `<div class="bgbar"><div class="bg-mood">${moodFace(m)}<div class="bg-m"><div class="bg-lbl">${T('อารมณ์ของ'+whoTh(c),whoEn(c)+'\'s mood')}</div><div class="bg-track"><div class="bg-fill" style="width:${m}%;background:${col}"></div></div></div></div>
  ${BG&&pr?`<div class="bg-price"><div class="bg-lbl">${T('ราคาตอนนี้','Price now')}</div><div class="bg-now">${pr<BG.start?`<s>${baht(BG.start)}</s> `:''}${baht(pr)}</div></div>`:''}</div>`};
const starsHTML=n=>`<div class="bg-stars">${[0,1,2].map(i=>`<span class="wstar ${i<n?'on':''}">★</span>`).join('')}</div>`;
window.TEWTHAI_MOOD_END=function(App,c,RP){const {T,S}=App;const m=S.mood==null?window.TEWTHAI_MOOD_START:S.mood,stars=m>=85?3:m>=60?2:1,BG=c.bargain;
 const line=BG?(m>=85?T('คนขายยิ้มแก้มปริ ได้ราคาดีแบบไม่เสียน้ำใจ','The seller loved you — a great deal, no hard feelings.'):m>=60?T('คนขายพอใจ ตกลงกันได้ดี','The seller is happy. A fair deal.'):T('ได้ของ แต่คนขายไม่ค่อยปลื้ม ลองสุภาพขึ้นอีกนิด','You got it, but the seller wasn\'t thrilled. Try being a bit more polite.'))
  :(m>=85?T(`${whoTh(c)}ประทับใจมาก คุยกันลื่นไหล`,`The ${whoEn(c).toLowerCase()} was impressed — smooth conversation!`):m>=60?T(`${whoTh(c)}เข้าใจคุณดี คุยกันรู้เรื่อง`,`The ${whoEn(c).toLowerCase()} understood you well.`):T(`คุยจบได้ แต่${whoTh(c)}งงๆ อยู่บ้าง ลองเล่นอีกรอบ`,`You got through it, but the ${whoEn(c).toLowerCase()} was a bit confused. Try again.`));
 let sum='';if(BG){const per=RP[RP.length-1].price,tot=per*(BG.qty||1),full=BG.start*(BG.qty||1),save=Math.round((1-tot/full)*100);
  sum=`<div class="bg-sum"><div><div class="bg-lbl">${T('ราคาเต็ม','Full price')}</div><div><s>${baht(full)}</s></div></div><div><div class="bg-lbl">${T('คุณจ่าย','You paid')}</div><div class="bg-big">${baht(tot)}</div></div><div><div class="bg-lbl">${T('ประหยัด','Saved')}</div><div class="bg-big">${save}%</div></div></div>`}
 return `<div class="bgend"><h2>${BG?T('ต่อราคาสำเร็จ!','Deal done!'):T(c.doneTh||'สำเร็จ!',c.doneEn||'Done!')}</h2>${starsHTML(stars)}
  ${BG?'':`<p class="lead">${T(c.doneSubTh||'จบบทสนทนาแล้ว',c.doneSubEn||'You made it through the conversation.')}</p>`}${sum}
  <div class="bg-mood" style="justify-content:center">${moodFace(m)}<span>${line}</span></div>
  <button class="btn sec" id="rpreset">${T('เล่นอีกครั้ง','Play again')}</button></div>`};
window.TEWTHAI_MOOD_FAIL=function(App,c){const {T}=App;const BG=c.bargain;
 return `<div class="bgend"><h2>${BG?T('แม่ค้าไม่ขายแล้ว!','The seller won\'t sell to you!'):T(`${whoTh(c)}ไม่อยากคุยต่อแล้ว`,`The ${whoEn(c).toLowerCase()} has had enough!`)}</h2><div class="bg-mood" style="justify-content:center">${moodFace(0)}<span>${BG?T('พูดห้วนหรือกดราคามากไป ต่อราคาแบบไทยต้องยิ้ม สุภาพ และใช้ "ได้ไหม"','Too blunt or too pushy. Thai bargaining means smiling, being polite and asking "dâi mǎi".'):T('ตอบไม่ตรงคำถามหลายครั้งเกินไป ฟังคำถามให้ดีแล้วลองใหม่','Too many answers missed the point. Listen carefully and try again.')}</span></div>
  <button class="btn" id="rpreset">${T('ลองใหม่','Try again')}</button></div>`};
window.TEWTHAI_MAKE_STANDARD_LESSON=function(App,cfg){
 const {T,fill,fillr,tag,pb,S}=App;
 const PH=cfg.PH, RP=cfg.RP, SP=cfg.soundPair, REAL=cfg.real||[], RQ=cfg.realQuiz, SPEAK=cfg.speakIdx||[0,1,2];
 const other=()=>T(cfg.otherTh||'คู่สนทนา',cfg.otherEn||'They');
 const V=[
  ()=>`<h2>${T('แบบสุภาพ: ใช้ได้กับทุกคน','Polite version: safe with anyone')}</h2>
   <p class="lead">${T('บทสนทนาเดียวกัน แต่พูดเต็มประโยคแบบสุภาพ ใช้กับคนแปลกหน้า ผู้ใหญ่ หรือพนักงานร้าน ถ้าไม่แน่ใจว่าจะพูดแบบไหน ใช้แบบนี้ไว้ก่อน','The same conversation in full, polite sentences. Use this with strangers, older people and staff. When in doubt, use this one.')}</p>
   <div class="row"><button class="btn" id="playall">${T('▶ เล่นทั้งบทสนทนา','▶ Play the whole conversation')}</button></div>
   ${window.TEWTHAI_CHAT_DECK(App,'pol',window.TEWTHAI_RP_EX(RP),cfg.otherTh||'คู่สนทนา',cfg.otherEn||'They')}`,
  ()=>`<h2>${T(`วลีหลัก ${PH.length} วลี`,`${PH.length} key phrases`)}</h2><p class="lead">${cfg.slang?T('สแลงเป็นภาษาพูดอยู่แล้ว ไม่มีแบบสุภาพ ใช้กับเพื่อนสนิทเท่านั้น คำที่ติดป้าย "ระวัง" ให้ฟังออกอย่างเดียว ไม่ต้องพูดเอง','Slang is already spoken Thai, so there is no polite form. Use it with close friends only. Words tagged "Careful" are for recognising, not saying.'):window.TEWTHAI_PHRASE_LEAD(T)}</p>
   ${window.TEWTHAI_PHRASE_DECK(App,PH,cfg.spoken,cfg.slang)}
   <p class="note">${T('ป้าย: สุภาพ = ใช้กับทุกคน · ทั่วไป = ใช้ได้ทั่วไป · กันเอง = เพื่อนหรือคนคุ้นเคย · ระวัง = อย่าใช้กับคนไม่สนิท','Tags: Polite = anyone · Everyday = fine generally · Casual = friends · Careful = not with strangers')}</p>`,
  ()=>{if(!SP)return `<h2>${T('ทบทวนเสียง','Sound review')}</h2><p class="lead">${T('บทนี้ไม่มีคู่เสียงใหม่ ลองกลับไปฟังวลีหลักอีกรอบแทน','No new sound pair this lesson — go back and re-listen to the phrases instead.')}</p>`;
   const p=S.pair,D=(p.cur&&p.cur.pair)||p.last||SP;return `<h2>${SP.more?T('ฟังแล้วเลือกคำที่ได้ยิน','Which word did you hear?'):T(SP.titleTh||`${SP.a.th} หรือ ${SP.b.th}?`,SP.titleEn||`${SP.a.en} or ${SP.b.en}?`)}</h2>
   <p class="lead">${T(SP.introTh||'ฟังแล้วเลือกคำที่ได้ยิน',SP.introEn||'Listen and pick which one you heard.')}</p>
   ${window.TEWTHAI_PAIR_STATUS(App)}
   ${S.pair.n>=window.TEWTHAI_PAIR_N?'':`<div class="big popts"><button class="opt" data-pair="${D.a.th}"><div class="th">${D.a.th}</div><div class="ro">${D.a.ro}</div><div class="en">${D.a.en}</div></button><button class="opt" data-pair="${D.b.th}"><div class="th">${D.b.th}</div><div class="ro">${D.b.ro}</div><div class="en">${D.b.en}</div></button></div>`}
   <div class="fb" id="pairfb"></div>`},
  ()=>window.TEWTHAI_SPEAK_STEP(App,PH,SPEAK),
  ()=>{const r=RP[Math.min(S.rp,RP.length-1)],BG=cfg.bargain;
   if(S.rpFail)return window.TEWTHAI_MOOD_FAIL(App,cfg);
   if(S.rp>=RP.length)return window.TEWTHAI_MOOD_END(App,cfg,RP);
   if(S.rp>=RP.length)return `<h2>${T(cfg.doneTh||'สำเร็จ!',cfg.doneEn||'Done!')}</h2><p class="lead">${T(cfg.doneSubTh||'จบบทสนทนาแล้ว',cfg.doneSubEn||'You made it through the conversation.')}</p><button class="btn sec" id="rpreset">${T('เล่นอีกครั้ง','Play again')}</button>`;
   return `<h2>${T('บทสนทนาจำลอง','Role-play')} ${S.rp+1}/${RP.length}</h2><p class="lead">${window.TEWTHAI_MOOD_LEAD(App,cfg)}</p>${window.TEWTHAI_MOOD_BAR(App,cfg,r)}
   <div class="chat"><div class="msg"><div class="who">${other()} ${pb(r.v).replace('class="play"','class="play" style="width:36px;height:36px;display:inline-grid;vertical-align:middle"')}</div><div class="th">${r.v}</div><div class="ro">${r.vr}</div><div class="en sm">${r.ve}</div></div></div>
   <div class="big">${r.o.map((o,i)=>`<button class="opt" data-rp="${i}"><div class="th">${fill(o[0])}</div><div class="ro">${fillr(o[1])}</div></button>`).join('')}</div><div class="fb" id="rpfb"></div>`},
  ()=>`<h2>${T('คนไทยพูดจริงๆ ว่า','What Thais actually say')}</h2><p class="lead">${T('เริ่มจากแบบที่คนไทยพูดกันจริงในชีวิตประจำวัน สั้น เร็ว ตัดคำเยอะ ฟังให้คุ้นหูก่อน ยังไม่ต้องเข้าใจทุกคำ','Start with how Thais really talk day to day: short, fast, lots of words dropped. Just let your ear get used to it — no need to catch every word.')}</p>
   <p class="note">${cfg.slang?T('ใช้กับเพื่อนสนิทเท่านั้น','Use this with close friends only.'):T('ใช้กับเพื่อน คนคุ้นเคย หรือคนวัยใกล้กัน ขั้นถัดไปจะเป็นแบบสุภาพที่ใช้ได้กับทุกคน','Use this with friends, people you know, or people around your age. Next step: the polite version that works with anyone.')}</p>
   ${window.TEWTHAI_CASUAL_CHAT(App,cfg.casual,cfg.otherTh||'คู่สนทนา',cfg.otherEn||'They')}
   ${REAL.length?`<div class="rt-box"><h3>💬 ${T('คำที่จะได้ยินบ่อย','Words you will hear')}</h3><div class="rt-words">${REAL.map(r=>`<div class="rt-w">${pb(fill(r.th)).replace('class="play"','class="play mini"')}<div><div class="th">${fill(r.th)}</div><div class="ro">${fillr(r.ro)}</div><div class="en sm">${T(r.noteTh||r.en||'',r.noteEn||r.en||'')}</div></div></div>`).join('')}</div></div>`:''}
   ${RQ?`<div class="rt-box rt-quiz"><h3>✅ ${T('เช็คความเข้าใจ','Quick check')}</h3><p class="rt-q">${T(RQ.qTh,RQ.qEn)}</p><div class="rt-opts">${RQ.opts.map((o,i)=>{const th=fill(o[0].replace('ครับ/ค่ะ','#'));return `<button class="opt rt-o" data-pol="${i}"><span class="th">${th}</span><span class="ro">${fillr(o[1])}</span></button>`}).join('')}</div><div class="fb" id="polfb"></div></div>`:''}`,
  ()=>App.endHTML({titleTh:`จบ${cfg.t?cfg.t[0].replace(/^บท ?\d+ ?/,''):'บทนี้'}!`,titleEn:`${cfg.t?cfg.t[1].replace(/^Lesson \d+:? ?/,''):'Lesson'} — done!`,
   extra:`<p class="end-line">📚 ${T(`${PH.length} วลีเข้าคลังทบทวนแล้ว`,`${PH.length} phrases added to your review`)}${SP&&S.pair.n?` · 👂 ${T('แยกเสียง',SP.shortEn||'sound pair')} ${Math.round(S.pair.ok/S.pair.n*100)}%`:''}</p>`,
   nextTh:cfg.nextTh||'ไปต่อบทถัดไปได้เลย',nextEn:cfg.nextEn||'On to the next lesson.'})
,
  ()=>window.TEWTHAI_BUILD_VIEW(App,PH,S.les)
 ];
 return cfg.slang?[V[1],V[5],V[2],V[3],V[7],V[4],V[6]]:[V[1],V[5],V[0],V[2],V[3],V[7],V[4],V[6]];
};
})();
