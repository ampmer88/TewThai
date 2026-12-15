// TewThai — "Write" tab in Study: trace Thai consonants with a finger or mouse.
// Modes: Trace (faint letter to draw over) and Write (blank grid, letter hidden, then compared).
// Scoring compares the learner's ink with the letter's pixels: coverage (how much of the letter
// was drawn over) and precision (how much ink stayed near the letter).
(function(){
const FONT='"Noto Sans Thai Looped","Noto Sans Thai",Thonburi,"Leelawadee UI",sans-serif';
// [letter, Paiboon name, Thai name, English meaning, class]
const L=[
 ['ก','gɔɔ gài','ไก่','chicken','m'],['ข','kɔ̌ɔ kài','ไข่','egg','h'],['ฃ','kɔ̌ɔ kùat','ขวด','bottle (no longer used)','h'],
 ['ค','kɔɔ kwaai','ควาย','buffalo','l'],['ฅ','kɔɔ kon','คน','person (no longer used)','l'],['ฆ','kɔɔ rá-kang','ระฆัง','bell','l'],
 ['ง','ngɔɔ nguu','งู','snake','l'],['จ','jɔɔ jaan','จาน','plate','m'],['ฉ','chɔ̌ɔ chìng','ฉิ่ง','cymbals','h'],
 ['ช','chɔɔ cháang','ช้าง','elephant','l'],['ซ','sɔɔ sôo','โซ่','chain','l'],['ฌ','chɔɔ chəə','เฌอ','tree','l'],
 ['ญ','yɔɔ yǐng','หญิง','woman','l'],['ฎ','dɔɔ chá-daa','ชฎา','headdress','m'],['ฏ','dtɔɔ bpà-dtàk','ปฏัก','goad','m'],
 ['ฐ','tɔ̌ɔ tǎan','ฐาน','pedestal','h'],['ฑ','tɔɔ mon-too','มณโฑ','Montho (a character)','l'],['ฒ','tɔɔ pûu-tâo','ผู้เฒ่า','old man','l'],
 ['ณ','nɔɔ neen','เณร','novice monk','l'],['ด','dɔɔ dèk','เด็ก','child','m'],['ต','dtɔɔ dtào','เต่า','turtle','m'],
 ['ถ','tɔ̌ɔ tǔng','ถุง','bag','h'],['ท','tɔɔ tá-hǎan','ทหาร','soldier','l'],['ธ','tɔɔ tong','ธง','flag','l'],
 ['น','nɔɔ nǔu','หนู','mouse','l'],['บ','bɔɔ bai-mái','ใบไม้','leaf','m'],['ป','bpɔɔ bplaa','ปลา','fish','m'],
 ['ผ','pɔ̌ɔ pʉ̂ng','ผึ้ง','bee','h'],['ฝ','fɔ̌ɔ fǎa','ฝา','lid','h'],['พ','pɔɔ paan','พาน','tray','l'],
 ['ฟ','fɔɔ fan','ฟัน','teeth','l'],['ภ','pɔɔ sǎm-pao','สำเภา','junk (ship)','l'],['ม','mɔɔ máa','ม้า','horse','l'],
 ['ย','yɔɔ yák','ยักษ์','giant','l'],['ร','rɔɔ rʉa','เรือ','boat','l'],['ล','lɔɔ ling','ลิง','monkey','l'],
 ['ว','wɔɔ wɛ̌ɛn','แหวน','ring','l'],['ศ','sɔ̌ɔ sǎa-laa','ศาลา','pavilion','h'],['ษ','sɔ̌ɔ rʉʉ-sǐi','ฤๅษี','hermit','h'],
 ['ส','sɔ̌ɔ sʉ̌a','เสือ','tiger','h'],['ห','hɔ̌ɔ hìip','หีบ','chest','h'],['ฬ','lɔɔ jù-laa','จุฬา','kite','l'],
 ['อ','ɔɔ àang','อ่าง','basin','m'],['ฮ','hɔɔ nók-hûuk','นกฮูก','owl','l']
];
const GROUPS=[['m','กลาง','Mid',9],['h','สูง','High',11],['l','ต่ำ','Low',24]];
const SZ=300; // canvas logical size
const W={g:'m',i:0,mode:'trace',strokes:[],cur:null,res:null,best:{}};
let cv=null,ctx=null,glyphMask=null,nearMask=null,maskFor='';
const masks=()=>{if(maskFor!==cur()[0]){glyphMask=mkMask(0);nearMask=mkMask(26);maskFor=cur()[0]}};
// Fit the letter so its ink box is ~62% of the canvas height (or 70% wide), centred.
const fit=(x,ch)=>{x.font=`100px ${FONT}`;x.textAlign='left';x.textBaseline='alphabetic';let m=x.measureText(ch);
 const h=(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)||70,w=(m.actualBoundingBoxRight+m.actualBoundingBoxLeft)||60;
 const k=Math.min(SZ*0.62/h,SZ*0.7/w);x.font=`${100*k}px ${FONT}`;
 return [SZ/2-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)*k/2,SZ/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*k/2]};

const lettersOf=g=>L.filter(x=>x[4]===g);
const cur=()=>lettersOf(W.g)[W.i];

const html=App=>{const {T}=App,list=lettersOf(W.g),c=cur(),r=W.res;
 const stars=n=>[0,1,2].map(i=>`<span class="wstar ${i<n?'on':''}">★</span>`).join('');
 return `<div class="wr">
 <div class="vchips" role="group" aria-label="${T('กลุ่มอักษร','Letter group')}">${GROUPS.map(([k,th,en,n])=>`<button class="vchip" data-wg="${k}" aria-pressed="${W.g===k}">${T('อักษร'+th,en)} · ${n}</button>`).join('')}</div>
 <div class="wletters">${list.map((x,i)=>`<button class="wl ${i===W.i?'on':''} ${W.best[x[0]]?'done':''}" data-wi="${i}" aria-label="${x[1]}">${x[0]}</button>`).join('')}</div>
 <div class="wcard">
  <div class="whd"><div><div class="wname"><span class="wbig">${c[0]}</span> <span class="ro">${c[1]}</span></div><div class="wmean">${c[2]} · ${c[3]}</div></div>
   ${App.pb(c[0]+' '+c[2])}</div>
  <div class="wmodes" role="group">
   <button class="wmode" data-wm="trace" aria-pressed="${W.mode==='trace'}">${T('ลากตามเส้น','Trace')}</button>
   <button class="wmode" data-wm="write" aria-pressed="${W.mode==='write'}">${T('เขียนเอง','Write')}</button>
  </div>
  <div class="wstage"><canvas id="wcv" width="${SZ}" height="${SZ}" aria-label="${T('พื้นที่เขียน','Writing area')}"></canvas></div>
  <div class="fb ${r?(r.pass?'good':'bad'):''}" id="wfb">${r?`${stars(r.stars)} ${r.pass?T('เยี่ยม!','Nice!'):T('ลองอีกครั้ง','Try again')} · ${T('ครอบคลุม','covered')} ${r.cov}% · ${T('แม่นยำ','accuracy')} ${r.pre}%`
   :W.mode==='trace'?T('ลากนิ้วตามตัวอักษรสีจาง เริ่มที่หัว (วงกลมเล็ก) ก่อน','Trace over the faint letter. Thai letters usually start at the little loop (the "head").')
   :T('เขียนตัวอักษรจากความจำ แล้วกดตรวจ','Write the letter from memory, then tap Check.')}</div>
  <div class="wbtns"><button class="btn sec" id="wclear">${T('ล้าง','Clear')}</button><button class="btn" id="wcheck">${T('ตรวจ','Check')}</button><button class="btn sec" id="wnext">${T('ตัวถัดไป','Next letter')} ›</button></div>
 </div>
 <p class="lead wnote">${T('อักษรกลาง/สูง/ต่ำ มีผลต่อเสียงวรรณยุกต์ ยังไม่ต้องจำตอนนี้','The class (mid/high/low) affects tones when reading — you don\'t need to memorise it yet.')}</p>
 </div>`};

const mkMask=(lw)=>{const c=document.createElement('canvas');c.width=c.height=SZ;const x=c.getContext('2d');
 x.fillStyle='#000';x.strokeStyle='#000';const [px,py]=fit(x,cur()[0]);
 x.lineJoin='round';x.lineWidth=lw;x.fillText(cur()[0],px,py);if(lw)x.strokeText(cur()[0],px,py);
 return x.getImageData(0,0,SZ,SZ).data};

const drawGrid=()=>{ctx.clearRect(0,0,SZ,SZ);ctx.fillStyle='#fff';ctx.fillRect(0,0,SZ,SZ);
 for(let i=1;i<12;i++){const p=i*SZ/12;ctx.strokeStyle=i%3?'#e6f0fa':'#b9d6f2';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p,SZ);ctx.stroke();ctx.beginPath();ctx.moveTo(0,p);ctx.lineTo(SZ,p);ctx.stroke()}};
const drawGlyph=(col)=>{ctx.fillStyle=col;const [px,py]=fit(ctx,cur()[0]);ctx.fillText(cur()[0],px,py)};
const drawInk=(col)=>{ctx.strokeStyle=col;ctx.lineWidth=14;ctx.lineCap='round';ctx.lineJoin='round';
 [...W.strokes,W.cur].filter(Boolean).forEach(s=>{ctx.beginPath();s.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(s.length===1)ctx.lineTo(s[0][0]+.1,s[0][1]);ctx.stroke()})};
const paint=()=>{if(!ctx)return;drawGrid();
 if(W.mode==='trace'||W.res)drawGlyph(W.res&&W.mode==='write'?'rgba(47,158,68,.28)':'#dfe7ef');
 drawInk(W.res?(W.res.pass?'#2f9e44':'#e8590c'):'#1c7ed6')};

const score=()=>{masks();const ink=document.createElement('canvas');ink.width=ink.height=SZ;const x=ink.getContext('2d');
 x.strokeStyle='#000';x.lineWidth=16;x.lineCap='round';x.lineJoin='round';
 W.strokes.forEach(s=>{x.beginPath();s.forEach((p,j)=>j?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(s.length===1)x.lineTo(s[0][0]+.1,s[0][1]);x.stroke()});
 const id=x.getImageData(0,0,SZ,SZ).data;let g=0,gc=0,k=0,kn=0;
 for(let i=3;i<id.length;i+=4*2){const isG=glyphMask[i]>128,isK=id[i]>128;if(isG){g++;if(isK)gc++}if(isK){k++;if(nearMask[i]>128)kn++}}
 const cov=g?gc/g:0,pre=k?kn/k:0,s=Math.min(cov/0.85,1)*0.6+Math.min(pre/0.9,1)*0.4;
 const pass=cov>=0.6&&pre>=0.7;const stars=!pass?0:s>0.92?3:s>0.8?2:1;
 return {cov:Math.round(cov*100),pre:Math.round(pre*100),pass,stars}};

const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*SZ/r.width,(e.clientY-r.top)*SZ/r.height]};
const mount=App=>{cv=document.getElementById('wcv');if(!cv){ctx=null;return}ctx=cv.getContext('2d');
 const ready=()=>{maskFor='';masks();paint()};
 paint();(document.fonts&&document.fonts.load?document.fonts.load(`80px ${FONT}`,cur()[0]).catch(()=>{}):Promise.resolve()).then(ready);
 cv.addEventListener('pointerdown',e=>{if(W.res){W.res=null;W.strokes=[];const f=document.getElementById('wfb');if(f){f.className='fb';f.textContent=''}}cv.setPointerCapture(e.pointerId);W.cur=[pos(e)];paint();e.preventDefault()});
 cv.addEventListener('pointermove',e=>{if(!W.cur)return;W.cur.push(pos(e));paint();e.preventDefault()});
 const up=()=>{if(W.cur){W.strokes.push(W.cur);W.cur=null;paint()}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',up)};

const reset=()=>{W.strokes=[];W.cur=null;W.res=null};
// returns true if handled
const click=(b,App)=>{
 if(b.dataset.wg){W.g=b.dataset.wg;W.i=0;reset();App.rerender();return true}
 if(b.dataset.wi!==undefined){W.i=+b.dataset.wi;reset();App.rerender();return true}
 if(b.dataset.wm){W.mode=b.dataset.wm;reset();App.rerender();return true}
 if(b.id==='wsay'){const c=cur();App.say(c[0]+' '+c[2],b);return true}
 if(b.id==='wclear'){reset();App.rerender();return true}
 if(b.id==='wnext'){const n=lettersOf(W.g).length;if(W.i<n-1)W.i++;else{const gi=GROUPS.findIndex(g=>g[0]===W.g);W.g=GROUPS[(gi+1)%GROUPS.length][0];W.i=0}reset();App.rerender();return true}
 if(b.id==='wcheck'){if(!W.strokes.length){const f=document.getElementById('wfb');f.className='fb bad';f.textContent=App.T('ลองเขียนก่อนนะ','Draw the letter first');return true}
  masks();
  W.res=score();const c=cur()[0];
  if(W.res.pass){const first=!W.best[c];W.best[c]=Math.max(W.best[c]||0,W.res.stars);App.win(first?(W.mode==='write'?5:3):1)}else App.miss();
  App.rerender();return true}
 return false};

window.TEWTHAI_WRITE={html,mount,click,letters:L,state:W,fit,SZ};
})();
