// Unit review ("ทวนท้ายยูนิต"), after Assimil: once every lesson in a unit is finished, the unit's
// role-play conversations come back as one story with no new words, in four steps:
//   1 Listen first   — the whole story, sound only, no text
//   2 Listen & shadow — line by line with text; repeat each line out loud
//   3 Your turn       — the other person speaks, you pick your reply
//   4 Active check    — see the English of your lines, say the Thai from memory, self-grade
// Finishing it gives XP and opens that unit's real-life challenge (challenge.js).
// A review you leave half-way is kept (localStorage), like lessons.
(function(){
const KEY='tewthai-unitreview',PER_LESSON=4,MAX_TURNS=12,ACTIVE_N=6,XP_END=30;
const today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)};
const load=()=>{try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');return {res:j.res||{},sess:j.sess||null}}catch(e){return {res:{},sess:null}}};
let DB=load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};
const LS=()=>window.TEWTHAI_LESSONS||{};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let UNITS=[];

// answer order: a fixed shuffle per turn, so the right reply is not always first
const mix=(a,seed)=>a.map((x,j)=>({x,r:Math.sin(seed*12.9898+j*78.233)*43758.5453%1})).sort((p,q)=>p.r-q.r).map(o=>o.x);
// the story: up to 4 role-play turns from each lesson of the unit (12 at most), in lesson order
const turns=(ui,App)=>{const u=UNITS[ui];if(!u)return [];const ks=u.keys.filter(k=>+k>0&&LS()[k]&&(LS()[k].RP||[]).length);
 const per=Math.max(2,Math.min(PER_LESSON,Math.floor(MAX_TURNS/Math.max(ks.length,1))));
 const out=[];ks.forEach(k=>LS()[k].RP.slice(0,per).forEach((t,i)=>{const ok=t.o.find(o=>o[2]);if(!ok)return;
  out.push({k,i,v:t.v,vr:t.vr,ve:t.ve,me:App.fill(ok[0]),mr:App.fillr(ok[1]),men:t.me,o:mix(t.o.map(o=>({th:App.fill(o[0]),ro:App.fillr(o[1]),ok:!!o[2],tip:[o[3],o[4]]})),k*7+i)})}));
 return out.slice(0,MAX_TURNS)};
const lines=ts=>ts.flatMap(t=>[{who:'them',th:t.v,ro:t.vr,en:t.ve},{who:'me',th:t.me,ro:t.mr,en:t.men}]).filter(l=>l.th&&!/^\(.*\)$/.test(l.th.trim()));
const unitDone=(ui,S)=>{const u=UNITS[ui];return !!u&&u.keys.filter(k=>LS()[k]).every(k=>S.completedLessons.has(k))};
const isDone=ui=>!!DB.res[ui];
const readyUnits=S=>UNITS.map((u,i)=>i).filter(i=>unitDone(i,S)&&!isDone(i)&&turns(i,{fill:s=>s,fillr:s=>s}).length);

// session
const STEPS=[['ฟังก่อน','Listen first'],['ฟังแล้วพูดตาม','Listen & shadow'],['ตาคุณพูด','Your turn'],['พูดเอง','Active check']];
let A=null,playing=0;
const keep=()=>{DB.sess=A?{u:A.u,st:A.st,i:A.i,got:A.got,act:A.act,rp:A.rp,g:A.g,xp:A.xp}:null;save()};
const start=(ui,App)=>{ui=+ui;const o=DB.sess;const ts=turns(ui,App);
 A={u:ui,ts,ls:lines(ts),st:0,i:0,got:0,act:null,shown:false,pick:null,end:false,heard:false,rp:0,miss:false,g:{good:0,hard:0,again:0},xp:0};
 if(o&&o.u===ui){A.st=o.st;A.i=o.i;A.got=o.got||0;A.act=o.act||null;A.rp=o.rp||0;A.g=o.g||A.g;A.xp=o.xp||0}
 if(!A.act){const mine=ts.map((t,j)=>j);A.act=Array.from({length:Math.min(ACTIVE_N,mine.length)},(_,j)=>mine[Math.floor(j*mine.length/Math.min(ACTIVE_N,mine.length))])}
 keep()};
const stepMax=()=>[1,A.ls.length,A.ts.length,A.act.length][A.st];

// ---- screens ----------------------------------------------------------------------------
const name=(ui,T)=>{const u=UNITS[ui];return T(u.title[0].replace(/^ยูนิต \d+ /,''),u.title[1].replace(/^Unit \d+ /,''))};
const head=App=>{const {T}=App,n=stepMax(),pct=A.st===0?(A.heard?100:4):Math.round(A.i/n*100);
 return `<div class="rv-top"><button class="lb-x" id="ur-x" aria-label="${T('ปิด','Close')}">✕</button><div class="lb-prog"><span style="width:${Math.max(pct,4)}%"></span></div><div class="rv-n">${A.st+1}/4</div></div>
 <div class="ur-steps">${STEPS.map((s,i)=>`<span class="${i<A.st?'done':i===A.st?'on':''}">${i+1}. ${T(s[0],s[1])}</span>`).join('')}</div>`};
const lineHTML=(App,l,big)=>{const {T,pb}=App;return `<div class="ur-line ${l.who}${big?' big':''}"><span class="ur-who">${l.who==='me'?T('คุณ','You'):T('อีกฝ่าย','Them')}</span><div class="ur-lr">${pb(l.th).replace('class="play"','class="play mini"')}<div><div class="th">${esc(l.th)}</div><div class="ro">${esc(l.ro||'')}</div><div class="ur-en">${esc(l.en||'')}</div></div></div></div>`};
const html=App=>{const {T}=App;if(!A)return '';if(A.end)return endHTML(App);
 let body='';
 if(A.st===0){body=`<div class="ur-hero"><div class="ur-k">${T(`ยูนิต ${A.u+1} · ทวนท้ายยูนิต`,`Unit ${A.u+1} review`)}</div><h2>${name(A.u,T)}</h2>
  <p>${T(`บทสนทนาจากบท ${UNITS[A.u].keys.filter(k=>+k>0)[0]}–${UNITS[A.u].keys[UNITS[A.u].keys.length-1]} รวมเป็นเรื่องเดียว ไม่มีคำใหม่ ฟังทั้งเรื่องก่อน ยังไม่ต้องดูตัวหนังสือ`,`The conversations from Lessons ${UNITS[A.u].keys.filter(k=>+k>0)[0]}–${UNITS[A.u].keys[UNITS[A.u].keys.length-1]} as one story. No new words. Listen to the whole thing first, no text yet.`)}</p></div>
  <button class="ur-big" id="ur-playall" aria-label="${T('ฟังทั้งเรื่อง','Play the whole story')}">${playing?'■':'▶'}</button>
  <div class="ur-cnt" id="ur-cnt">${playing?T(`กำลังเล่น ${A.pl||1}/${A.ls.length}`,`Playing ${A.pl||1}/${A.ls.length}`):T(`${A.ls.length} ประโยค`,`${A.ls.length} lines`)}</div>
  <button class="btn ur-main" id="ur-next0">${A.heard?T('ต่อไป: ฟังแล้วพูดตาม','Next: listen & shadow'):T('ข้าม ไปฟังทีละประโยค','Skip to line by line')} →</button>`}
 else if(A.st===1){const l=A.ls[A.i];body=`<p class="ur-ask">${T('ฟัง แล้วพูดตามออกเสียง','Listen, then say it out loud')}</p>${lineHTML(App,l,true)}
  <div class="ur-row"><button class="btn sec" id="ur-again">${T('ฟังอีกครั้ง','Play again')}</button><button class="btn" id="ur-next1">${T('ต่อไป','Next')} →</button></div>`}
 else if(A.st===2){const t=A.ts[A.i],pk=A.pick,sel=pk!=null?t.o[pk]:null;
  body=`<p class="ur-ask">${T('อีกฝ่ายพูดว่า…','They say…')}</p>${lineHTML(App,{who:'them',th:t.v,ro:t.vr,en:t.ve},true)}
  <p class="ur-ask">${T('คุณจะตอบว่า:','You want to say:')} <b>${esc(t.men)}</b></p>
  <div class="ur-opts">${t.o.map((o,j)=>`<button class="ur-opt${pk===j?(o.ok?' ok':' no'):''}" data-ur-o="${j}" ${sel&&sel.ok?'disabled':''}><span class="th">${esc(o.th)}</span><span class="ro">${esc(o.ro)}</span></button>`).join('')}</div>
  ${sel?`<p class="ur-tip ${sel.ok?'ok':'no'}">${esc(T(sel.tip[0]||'',sel.tip[1]||''))}</p>`:''}
  ${sel&&sel.ok?`<button class="btn ur-main" id="ur-next2">${T('ต่อไป','Continue')} →</button>`:''}`}
 else{const t=A.ts[A.act[A.i]];const R=window.TEWTHAI_REVIEW;
  body=`<div class="rv-card"><div class="rv-mode">${T('พูดเป็นภาษาไทย','Say it in Thai')}</div><div class="ur-ctx">${T('อีกฝ่าย:','They:')} <span class="th">${esc(t.v)}</span></div><div class="rv-en">“${esc(t.men)}”</div>
  ${A.shown?`<div class="rv-ans"><div class="rv-th">${App.pb(t.me).replace('class="play"','class="play mini"')} <span class="th">${esc(t.me)}</span></div><div class="ro">${esc(t.mr)}</div></div>`:`<div class="act-hint">${T('พูดออกเสียงก่อน แล้วค่อยดูคำตอบ','Say it out loud first, then check')}</div>`}</div>
  ${A.shown?`<p class="rv-ask">${T('พูดได้แค่ไหน','How did you do?')}</p><div class="rv-grades act-grades"><button class="rv-g g2" data-ur-g="good"><b>${T('ได้','Got it')}</b></button><button class="rv-g g1" data-ur-g="hard"><b>${T('เกือบ','Almost')}</b></button><button class="rv-g g0" data-ur-g="again"><b>${T('ไม่ได้','Missed')}</b></button></div>`
   :`<button class="btn rv-show" id="ur-show">${T('พูดแล้ว ดูคำตอบ','I said it — show answer')}</button>`}`}
 return `<section class="card rv ur">${head(App)}${body}<button class="ur-leave" id="ur-x">${T('ออกก่อน · เก็บที่ทำไว้ กลับมาทำต่อได้','Leave for now · your place is saved')}</button></section>`};
// overall %: right-first-try replies + Active 'Got it', with 'Almost' counting half
const scoreOf=r=>{const tot=(r.rpOf||0)+(r.of||0),g=r.g||{};return tot?Math.round(((r.rp||0)+(g.good||0)+0.5*(g.hard||0))/tot*100):0};
const endHTML=App=>{const {T}=App;const r=DB.res[A.u]||{},g=r.g||{};
 const score=scoreOf(r);
 const msg=score>=85?T('เยี่ยมมาก! ยูนิตนี้แน่นแล้ว','Excellent! You have this unit down.'):score>=60?T('ดีมาก ทวนประโยคที่พลาดอีกนิดก็ครบ','Good work. A little more on the ones you missed.'):T('ไม่เป็นไร ประโยคที่พลาดจะกลับมาในทบทวน ลองทวนยูนิตนี้อีกรอบได้','That\'s okay. Try this review again any time.');
 const row=(lab,val,sub)=>`<div class="ur-rrow"><span>${lab}</span><b>${val}</b>${sub?`<small>${sub}</small>`:''}</div>`;
 return `<section class="card rv rv-end ur-end"><h2>${T(`ทวนยูนิต ${A.u+1} จบแล้ว!`,`Unit ${A.u+1} review done!`)}</h2>
 <div class="ur-ring" style="--p:${score}"><span><b>${score}%</b><small>${T('คะแนนรวม','overall')}</small></span></div>
 <p class="lead">${msg}</p>
 <div class="ur-res">${row(T('ตาคุณพูด (ตอบถูกครั้งแรก)','Your turn (right first try)'),`${r.rp||0}/${r.rpOf||0}`)}
 ${row(T('พูดเอง','Active check'),`${r.got||0}/${r.of||0}`,T(`ได้ ${g.good||0} · เกือบ ${g.hard||0} · ไม่ได้ ${g.again||0}`,`Got it ${g.good||0} · Almost ${g.hard||0} · Missed ${g.again||0}`))}
 ${row(T('XP ที่ได้','XP earned'),`+${r.xp||XP_END}`)}</div>
 <p class="lead ur-unl">${T('ภารกิจในชีวิตจริงของยูนิตนี้เปิดแล้ว ดูได้ที่หน้าแรก','This unit\'s real-life challenge is now open. Find it on Home.')}</p>
 <div class="end-acts"><button class="btn" id="ur-x">${T('กลับหน้าแรก','Back to Home')}</button><button class="btn sec" data-ur-start="${A.u}">${T('ทวนอีกรอบ','Review again')}</button></div></section>`};

// ---- Home card and path tile --------------------------------------------------------------
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.3M4 4v4h4"/></svg>';
const homeHTML=App=>{const {T,S}=App;if(S.track==='read')return '';const o=DB.sess,rs=readyUnits(S);const ui=o&&rs.includes(o.u)?o.u:rs[0];if(ui===undefined)return '';
 const mid=o&&o.u===ui&&(o.st>0||o.i>0);
 return `<div class="ur-home"><span class="ur-new">${T('ทวนท้ายยูนิต','Unit review')}</span><div class="ur-hrow"><span class="ur-hic">${(window.TEWTHAI_AIC&&window.TEWTHAI_AIC('trophy')||ICON)}</span><div><div class="ur-ht">${T(`ยูนิต ${ui+1} จบแล้ว ทวนเป็นเรื่องเดียว`,`Unit ${ui+1} done. Put it together`)}</div><div class="ur-hs">${name(ui,T)} · ${T('ไม่มีคำใหม่ · ฟัง พูดตาม เล่นบทบาท พูดเอง','No new words · listen, shadow, role-play, say it')}</div></div></div>
 <button class="ur-go" data-ur-start="${ui}">${mid?T(`ทำต่อ · ขั้นที่ ${o.st+1}/4`,`Continue · step ${o.st+1} of 4`):T('เริ่มทวน','Start the review')}</button></div>`};
const hasReview=(ui,App)=>turns(ui,App).length>0;
// the first finished unit whose review is not done yet: the path and Home point there before new lessons
const pending=S=>{for(let i=0;i<UNITS.length;i++){if(unitDone(i,S)&&!isDone(i)&&turns(i,{fill:s=>s,fillr:s=>s}).length)return i}return -1};
const node=(ui,App,x,y,next)=>{const {T,S}=App;const done=isDone(ui),ready=unitDone(ui,S),r=DB.res[ui];
 const cls=done?'done':ready?'next':'todo';
 return `${next?`<div class="mstart ur-start" style="left:${x}px;top:${y-100}px">${T('ทวนก่อนไปต่อ','Review first')}</div>`:''}<button class="mtile ur-node ${cls}" style="left:${x}px;top:${y}px" ${ready?`data-ur-start="${ui}"`:''} aria-label="${T(`ทวนท้ายยูนิต ${ui+1}`,`Unit ${ui+1} review`)}${done?' ✓':''}">${done?'<span class="ur-nd">✓</span>':ICON}</button>
 <div class="ur-nl" style="left:${x}px;top:${y+48}px">${T('ทวนท้ายยูนิต','Unit review')}${done&&r&&r.rpOf?` · ${scoreOf(r)}%`:''}</div>`};
const goBtn=App=>{const {T,S}=App;const ui=pending(S);return `<button class="ph-go" data-ur-start="${ui}">${ICON}${DB.sess&&DB.sess.u===ui?T(`ทวนยูนิต ${ui+1} ต่อ (ขั้น ${DB.sess.st+1}/4)`,`Continue Unit ${ui+1} review (${DB.sess.st+1}/4)`):T(`ทวนท้ายยูนิต ${ui+1}`,`Unit ${ui+1} review`)}</button>`};

// ---- clicks -------------------------------------------------------------------------------
const go=(App,fn)=>{fn();keep();App.render();window.scrollTo({top:0})};
const playAll=async App=>{const id=++playing;A.pl=1;App.render();
 for(let j=0;j<A.ls.length;j++){if(id!==playing)return;A.pl=j+1;const c=document.getElementById('ur-cnt');if(c)c.textContent=App.T(`กำลังเล่น ${j+1}/${A.ls.length}`,`Playing ${j+1}/${A.ls.length}`);await App.say(A.ls[j].th);await new Promise(r=>setTimeout(r,350))}
 if(id===playing){playing=0;A.heard=true;App.render()}};
const click=(b,App)=>{const {S,T}=App;
 if(b.dataset.urStart!==undefined){start(b.dataset.urStart,App);S.pop=undefined;S.view='unitreview';App.render();window.scrollTo({top:0});return true}
 if(!A)return false;
 if(b.id==='ur-x'){playing=0;if(A.end){A=null;DB.sess=null;save()}S.view='home';App.render();window.scrollTo({top:0});return true}
 if(b.id==='ur-playall'){if(playing){playing=0;App.render()}else playAll(App);return true}
 if(b.id==='ur-next0'){playing=0;go(App,()=>{A.st=1;A.i=0});App.say(A.ls[0].th);return true}
 if(b.id==='ur-again'){App.say(A.ls[A.i].th,b);return true}
 if(b.id==='ur-next1'){go(App,()=>{if(A.i<A.ls.length-1)A.i++;else{A.st=2;A.i=0;A.pick=null}});if(A.st===1)App.say(A.ls[A.i].th);else App.say(A.ts[0].v);return true}
 if(b.dataset.urO!==undefined){const j=+b.dataset.urO,o=A.ts[A.i].o[j];A.pick=j;if(o.ok){if(!A.miss){A.rp++;A.xp+=2;App.win&&App.win(2)}App.say(o.th)}else{A.miss=true;App.miss&&App.miss()}App.render();return true}
 if(b.id==='ur-next2'){go(App,()=>{A.pick=null;A.miss=false;if(A.i<A.ts.length-1)A.i++;else{A.st=3;A.i=0;A.shown=false}});if(A.st===2)App.say(A.ts[A.i].v);return true}
 if(b.id==='ur-show'){A.shown=true;App.render();App.say(A.ts[A.act[A.i]].me);return true}
 if(b.dataset.urG){const gr=b.dataset.urG;if(gr==='good')A.got++;A.g[gr]=(A.g[gr]||0)+1;A.shown=false;
  if(A.i<A.act.length-1){go(App,()=>{A.i++});return true}
  A.end=true;A.xp+=XP_END;DB.res[A.u]={d:today(),got:A.got,of:A.act.length,rp:A.rp,rpOf:A.ts.length,g:A.g,xp:A.xp};DB.sess=null;save();S.xp+=XP_END;App.saveProgress&&App.saveProgress();if(App.confetti)setTimeout(App.confetti,150);App.render();window.scrollTo({top:0});return true}
 return false};

const init=units=>{UNITS=units};
window.TEWTHAI_UNITREVIEW={init,html,homeHTML,node,goBtn,pending,hasReview,click,isDone,unitDone,readyUnits};
})();
