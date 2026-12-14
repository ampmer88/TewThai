// TewThai lesson engine — drives whichever lessons are registered in window.TEWTHAI_LESSONS
(function(){
const S={les:0,q:{i:0,ok:0,cur:null,ans:null},step:0,male:true,ro:true,en:true,xp:0,pair:{n:0,ok:0,cur:null},rp:0,done:new Set()};
const P=()=>S.male?'ครับ':'ค่ะ', PR=()=>S.male?'kráp':'kâ';
const TAGS={pol:['t1','สุภาพ','Polite'],gen:['t2','ทั่วไป','Everyday'],cas:['t3','กันเอง','Casual'],warn:['t4','ระวัง','Careful']};
const tag=k=>`<span class="tag ${TAGS[k][0]}">${S.en?TAGS[k][2]:TAGS[k][1]}</span>`;
const fill=s=>s.replace('#',P()), fillr=s=>s.replace('#',PR()).trim();
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICON='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
let tts=null, dict=null;
const say=async(text,btn)=>{btn&&btn.classList.add('on');
 try{ if(tts){await tts.speak(text,{language:'th'});}
  else if('speechSynthesis' in window){await new Promise(r=>{const u=new SpeechSynthesisUtterance(text);u.lang='th-TH';const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('th'));if(v)u.voice=v;u.onend=u.onerror=r;speechSynthesis.cancel();speechSynthesis.speak(u);});}
 }catch(e){} btn&&btn.classList.remove('on');};
const pb=(text)=>`<button class="play" data-say="${esc(text)}" aria-label="ฟัง ${esc(text)}">${ICON}</button>`;
const T=(th,en)=>S.en?en:th;
const w=(th,ro,en)=>`<span class="wd"><button class="play mini" data-say="${esc(th)}" aria-label="${esc(th)}">${ICON}</button><span class="th">${th}</span> <span class="ro">${ro}</span> <span class="en">${en}</span></span>`;

const App={T,P,PR,fill,fillr,tag,pb,w,S,$};

// Build each registered lesson's view functions once its data module has loaded.
const LES={};
Object.keys(window.TEWTHAI_LESSONS||{}).forEach(key=>{
 const raw=window.TEWTHAI_LESSONS[key];
 LES[key]={t:raw.t,s:raw.s,st:raw.steps,v:raw.makeViews(App),data:raw};
});
const lessonKeys=Object.keys(LES).map(Number).sort((a,b)=>a-b);
const L=()=>LES[S.les];

const render=()=>{
 document.body.className=(S.en?'lang-en':'lang-th')+(S.ro?'':' hide-ro');
 $('ttl').textContent=T(L().t[0],L().t[1]);$('sub').textContent=T(L().s[0],L().s[1]);
 $('lesson-switch').innerHTML=lessonKeys.map(k=>`<button class="tog" data-les="${k}" aria-pressed="${S.les===k}">${T(LES[k].t[0],LES[k].t[1])}</button>`).join('');
 $('steps').innerHTML=L().st.map((s,i)=>`<button data-step="${i}" class="${i===S.step?'on':S.done.has(i)?'done':''}">${i+1}. ${S.en?s[1]:s[0]}</button>`).join('');
 $('main').innerHTML=`<section class="card">${L().v[S.step]()}</section>`;
 $('back').disabled=S.step===0;$('back').textContent=T('ย้อน','Back');
 $('next').textContent=S.step===L().st.length-1?T('เริ่มใหม่','Restart'):T('ต่อไป','Next');
 $('tg-m').setAttribute('aria-pressed',S.male);$('tg-f').setAttribute('aria-pressed',!S.male);
 $('tg-ro').setAttribute('aria-pressed',S.ro);$('tg-lang').setAttribute('aria-pressed',S.en);
 $('tg-lang').textContent=S.en?'Explain: English':'อธิบาย: ไทย';
 if(!dict)document.querySelectorAll('[data-mic],[data-mic0]').forEach(b=>{b.disabled=true;b.title='ไมค์ใช้ไม่ได้ในหน้านี้';b.style.opacity=.5});
};
const go=i=>{S.done.add(S.step);S.step=(i+L().st.length)%L().st.length;render();window.scrollTo({top:0})};
const norm=s=>s.replace(/\s|ครับ|ค่ะ|คะ/g,'');

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const data=()=>L().data;

 if(b.dataset.les!==undefined){S.les=+b.dataset.les;S.step=0;S.done=new Set();S.q={i:0,ok:0,cur:null,ans:null};S.pair={n:0,ok:0,cur:null};S.rp=0;render();window.scrollTo({top:0});return}
 if(b.id==='qplay'){const Q0=data().Q0;const it=Q0[S.q.i];S.q.cur=Math.floor(Math.random()*it.o.length);return say(it.o[S.q.cur][0],b)}
 if(b.dataset.q){const Q0=data().Q0;const it=Q0[S.q.i],i=+b.dataset.q,fb=$('qfb');let ans=it.r!==undefined?S.q.cur:it.a;
  if(ans===null||ans===undefined){fb.className='fb bad';fb.textContent=T('กดฟังก่อน','Tap Play first');return}
  const ok=i===ans;b.classList.add(ok?'ok':'no');if(!ok)document.querySelector(`[data-q="${ans}"]`).classList.add('ok');
  fb.className='fb '+(ok?'good':'bad');fb.textContent=ok?T('ถูก!','Right!'):T('ยังไม่ใช่','Not quite');if(ok){S.q.ok++;S.xp+=2}
  document.querySelectorAll('[data-q]').forEach(x=>x.disabled=true);setTimeout(()=>{S.q.i++;S.q.cur=null;render()},1100);return}
 if(b.id==='qnext'){S.q.i++;return render()}
 if(b.id==='qreset'){S.q={i:0,ok:0,cur:null};return render()}
 if(b.dataset.mic0&&dict){const h=$('h0');let txt='';h.textContent=T('กำลังฟัง...','Listening...');dict.start().catch(()=>{h.textContent=T('เปิดไมค์ไม่ได้','Mic unavailable')});
  const off=dict.onFinal(({text})=>{txt+=text});const st=dict.onState(({state})=>{if(state==='idle'){const ok=norm(txt).includes('สวัสดี');h.textContent=(txt||'—')+(ok?' ✓':'');h.className='heard '+(ok?'good':'bad');if(ok)S.q.ok++;try{off&&off();st&&st()}catch(e){}setTimeout(()=>{S.q.i++;render()},1500)}});setTimeout(()=>{dict.stop().catch(()=>{})},4000);return}
 if(b.id==='next')return go(S.step+1);
 if(b.id==='back')return go(S.step-1);
 if(b.dataset.step)return go(+b.dataset.step);
 if(b.id==='tg-m'){S.male=true;return render()} if(b.id==='tg-f'){S.male=false;return render()}
 if(b.id==='tg-ro'){S.ro=!S.ro;return render()} if(b.id==='tg-lang'){S.en=!S.en;return render()}
 if(b.dataset.say)return say(b.dataset.say,b);
 if(b.id==='playall'){const RP=data().RP;(async()=>{for(const r of RP){await say(r.v);await say(fill(r.o[0][0]));}})();return}
 if(b.id==='pairplay'){S.pair.cur=Math.random()<.5?'ไก่':'ไข่';$('pairfb').textContent='';document.querySelectorAll('[data-pair]').forEach(x=>x.className='opt');return say(S.pair.cur,b)}
 if(b.dataset.pair){const p=S.pair;if(!p.cur){$('pairfb').textContent=T('กด "เริ่มฟัง" ก่อน','Tap Start first');return}
  const ok=b.dataset.pair===p.cur;p.n++;if(ok){p.ok++;S.xp+=2}const was=p.cur;p.cur=null;render();
  const fb=$('pairfb');fb.className='fb '+(ok?'good':'bad');fb.textContent=ok?T('ถูก! ','Right! ')+was:T('ยังไม่ใช่ เสียงนั้นคือ ','Not quite, it was ')+was;
  document.querySelector(`[data-pair="${was}"]`).classList.add(ok?'ok':'no');return}
 if(b.dataset.rp){const RP=data().RP;const r=RP[S.rp],o=r.o[+b.dataset.rp];const fb=$('rpfb');
  document.querySelectorAll('[data-rp]').forEach(x=>x.className='opt');b.classList.add(o[2]?'ok':'no');
  fb.className='fb '+(o[2]?'good':'bad');fb.textContent=S.en?o[4]:o[3];
  if(o[2]){S.xp+=5;b.disabled=true;say(fill(o[0])).then(()=>{setTimeout(()=>{S.rp++;render()},500)})}return}
 if(b.id==='rpreset'){S.rp=0;return render()}
 if(b.dataset.pol){const fb=$('polfb');document.querySelectorAll('[data-pol]').forEach(x=>x.className='opt');const ok=b.dataset.pol!=='no';b.classList.add(ok?'ok':'no');fb.className='fb '+(ok?'good':'bad');
  fb.textContent=b.dataset.pol==='ok'?T('ถูก "ป้า" เหมาะกับคนวัยแม่','Right: "bpâa" fits someone your mum\'s age'):b.dataset.pol==='ok2'?T('ได้ "พี่" ฟังดูเป็นมิตรและไม่ทำให้รู้สึกแก่ หลายคนชอบ','Also fine: "pîi" is friendly and flattering'):T('ระวัง "แก" ใช้กับเพื่อนสนิท ถ้าพูดกับคนแปลกหน้าจะฟังหยาบ','Careful: "gɛɛ" is for close friends; rude to a stranger');if(ok)S.xp+=3;return}
 if(b.dataset.mic&&dict){const PH=data().PH;const i=+b.dataset.mic,h=$('h'+i),target=fill(PH[i].th);let txt='';h.textContent=T('กำลังฟัง...','Listening...');
  dict.start().catch(()=>{h.textContent=T('เปิดไมค์ไม่ได้','Mic unavailable')});
  const off=dict.onFinal(({text})=>{txt+=text;});
  const st=dict.onState(({state})=>{if(state==='idle'){const ok=norm(txt)&&norm(target).includes(norm(txt))||norm(txt).includes(norm(target));h.textContent=(txt||'—')+(ok?' ✓':'');h.className='heard '+(ok?'good':'bad');if(ok)S.xp+=4;try{off&&off();st&&st()}catch(e){}}});
  setTimeout(()=>{dict.stop().catch(()=>{})},4000);return}
});

render();
(async()=>{try{const c=window.claude;if(c&&c.use){tts=await c.use('tts');dict=await c.use('dictation');render();}}catch(e){}})();
})();
