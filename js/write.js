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
// Vowels: written around a consonant, shown here on a dotted circle ◌ (the usual placeholder).
// [form, Paiboon, Thai name, English hint, 'v']. Only the vowel's own strokes are scored, not the ◌.
const VW=[
 ['◌ะ','a','สระอะ','short "a"','v'],['◌า','aa','สระอา','long "aa"','v'],['◌ิ','i','สระอิ','short "i"','v'],['◌ี','ii','สระอี','long "ee"','v'],
 ['◌ึ','ʉ','สระอึ','short "ue"','v'],['◌ื','ʉʉ','สระอือ','long "ue" (with อ after)','v'],['◌ุ','u','สระอุ','short "u"','v'],['◌ู','uu','สระอู','long "oo"','v'],
 ['เ◌','ee','สระเอ','"ay", written before','v'],['แ◌','ɛɛ','สระแอ','"a" in cat, written before','v'],['โ◌','oo','สระโอ','"o", written before','v'],
 ['ใ◌','ai','ไม้ม้วน','"ai" (only 20 words)','v'],['ไ◌','ai','ไม้มลาย','"ai", written before','v'],['◌ำ','am','สระอำ','"am"','v'],['◌ั','a','ไม้หันอากาศ','short "a" before a final','v']
];
L.push(...VW);
const CARRIER='◌',isV=c=>c[4]==='v';
// where the ◌ sits inside a vowel form (after เ แ โ ใ ไ, at the start otherwise), with the font already set by fit()
const carrierX=(x,ch,px)=>px+x.measureText(ch.slice(0,ch.indexOf(CARRIER))).width;
const GROUPS=[['m','อักษรกลาง','Mid',9],['h','อักษรสูง','High',11],['l','อักษรต่ำ','Low',24],['v','สระ','Vowels',VW.length]];
const SZ=300; // canvas logical size
const W={g:'m',i:0,mode:'trace',strokes:[],cur:null,res:null,best:{}};
// remembered on this device: which letter you were on, the mode and your best scores
const WKEY='tewthai-write-state';try{const j=JSON.parse(localStorage.getItem(WKEY)||'{}');['g','i','mode','best'].forEach(k=>{if(j[k]!==undefined)W[k]=j[k]})}catch(e){}
const saveW=()=>{try{localStorage.setItem(WKEY,JSON.stringify({g:W.g,i:W.i,mode:W.mode,best:W.best}))}catch(e){}};
let cv=null,ctx=null,glyphMask=null,nearMask=null,maskFor='';
const masks=()=>{if(maskFor!==cur()[0]){glyphMask=mkMask(0);nearMask=mkMask(isV(cur())?NEAR_V:NEAR);maskFor=cur()[0]}};
// Fit the letter so its ink box is ~62% of the canvas height (or 70% wide), centred.
const fit=(x,ch)=>{x.font=`100px ${FONT}`;x.textAlign='left';x.textBaseline='alphabetic';let m=x.measureText(ch);
 const h=(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)||70,w=(m.actualBoundingBoxRight+m.actualBoundingBoxLeft)||60;
 const k=Math.min(SZ*0.62/h,SZ*0.7/w);x.font=`${100*k}px ${FONT}`;
 return [SZ/2-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)*k/2,SZ/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*k/2]};

const lettersOf=g=>L.filter(x=>x[4]===g);
const cur=()=>lettersOf(W.g)[W.i];

// Printable A4 practice sheet: 1 row of solid letters, 4 rows to trace (faint), 3 empty rows.
const sheetPage=c=>{const cells=(cls,n=8)=>Array.from({length:n},()=>`<div class="a4c ${cls}">${cls==='blank'?'':c[0]}</div>`).join('');
 return `<div class="a4"><div class="a4hd"><div class="a4big">${c[0]}</div><div><div class="a4name">${c[0]} ${c[2]} <span>${c[1]}</span></div><div class="a4mean">${c[3]} · ${({m:'Mid class',h:'High class',l:'Low class',v:'Vowel'})[c[4]]}</div></div><div class="a4brand">TewThai</div></div>
  <div class="a4grid">${cells('solid')}${cells('trace')}${cells('trace')}${cells('trace')}${cells('trace')}${cells('blank')}${cells('blank')}${cells('blank')}</div>
  <div class="a4ft">Name: ______________________ &nbsp; Date: ____________</div></div>`};
window.TEWTHAI_SHEET=sheetPage;
const sheetHTML=App=>{const {T}=App,c=cur(),all=W.sheetAll;
 return `<div class="wr"><div class="a4bar noprint"><button class="btn sec" id="wsheet-close">‹ ${T('กลับ','Back')}</button>
  <div class="wmodes" role="group" style="margin:0;flex:1"><button class="wmode" data-wsa="0" aria-pressed="${!all}">${T('ตัวนี้','This letter')}</button><button class="wmode" data-wsa="1" aria-pressed="${!!all}">${T('ทั้งกลุ่ม','Whole group')} (${lettersOf(W.g).length})</button></div>
  <button class="btn" id="wsheet-print">${T('พิมพ์','Print')}</button></div>
  ${all?'':`<div class="a4tools noprint"><span>${T('เขียนบนกระดาษได้เลย ใช้นิ้วหรือปากกา','Write right on the sheet with your finger or a stylus')}</span><button class="btn sec" id="wsheet-clear">${T('ล้าง','Clear')}</button></div>`}
  <p class="lead noprint" style="font-size:13px">${T('แถวแรกดูตัวอย่าง 4 แถวลากตามเส้นจาง 3 แถวเขียนเอง พิมพ์บนกระดาษ A4 หรือบันทึกเป็น PDF จากหน้าพิมพ์','Row 1: example. Rows 2–5: trace the faint letters. Rows 6–8: write on your own. Print on A4, or save as PDF from the print dialog.')}</p>
  <div class="a4wrap ${all?'':'drawable'}">${(all?lettersOf(W.g):[c]).map(sheetPage).join('')}</div></div>`};
// Free drawing layer over the single-letter sheet
const mountSheet=()=>{const page=document.querySelector('.a4wrap.drawable .a4');if(!page)return;page.style.position='relative';
 const c=document.createElement('canvas');c.className='a4ink';page.appendChild(c);const r=page.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
 c.width=r.width*dpr;c.height=r.height*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);x.lineCap='round';x.lineJoin='round';x.strokeStyle='#d42a1f';x.lineWidth=Math.max(2.5,r.width/170);
 const P=e=>{const b=c.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
 const redraw=()=>{x.clearRect(0,0,c.width,c.height);(W.ink[W.ink.key]||[]).forEach(s=>{x.beginPath();s.forEach((p,j)=>j?x.lineTo(p[0]*r.width,p[1]*r.height):x.moveTo(p[0]*r.width,p[1]*r.height));if(s.length===1)x.lineTo(s[0][0]*r.width+.1,s[0][1]*r.height);x.stroke()})};
 W.ink=W.ink||{};W.ink.key=cur()[0];W.ink[W.ink.key]=W.ink[W.ink.key]||[];redraw();
 let curS=null;
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);const p=P(e);curS=[[p[0]/r.width,p[1]/r.height]];W.ink[W.ink.key].push(curS);redraw();e.preventDefault()});
 c.addEventListener('pointermove',e=>{if(!curS)return;const p=P(e);curS.push([p[0]/r.width,p[1]/r.height]);redraw();e.preventDefault()});
 const up=()=>{curS=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)};
const html=App=>{if(W.sheet)return sheetHTML(App);const {T}=App,list=lettersOf(W.g),c=cur(),r=W.res;
 const stars=n=>[0,1,2].map(i=>`<span class="wstar ${i<n?'on':''}">★</span>`).join('');
 return `<div class="wr">
 <div class="vchips" role="group" aria-label="${T('กลุ่มอักษร','Letter group')}">${GROUPS.map(([k,th,en,n])=>`<button class="vchip" data-wg="${k}" aria-pressed="${W.g===k}">${T(th,en)} · ${n}</button>`).join('')}</div>
 <div class="wletters">${list.map((x,i)=>`<button class="wl ${i===W.i?'on':''} ${W.best[x[0]]?'done':''}" data-wi="${i}" aria-label="${x[1]}">${x[0]}</button>`).join('')}</div>
 <div class="wcard">
  <div class="whd"><div><div class="wname"><span class="wbig">${c[0]}</span> <span class="ro">${c[1]}</span></div><div class="wmean">${c[2]} · ${c[3]}</div></div>
   ${App.pb(isV(c)?c[2]:c[0]+' '+c[2])}</div>
  <div class="wmodes" role="group">
   <button class="wmode" data-wm="trace" aria-pressed="${W.mode==='trace'}">${T('ลากตามเส้น','Trace')}</button>
   <button class="wmode" data-wm="write" aria-pressed="${W.mode==='write'}">${T('เขียนเอง','Write')}</button>
  </div>
  <div class="wstage"><canvas id="wcv" width="${SZ}" height="${SZ}" aria-label="${T('พื้นที่เขียน','Writing area')}"></canvas></div>
  <div class="fb ${r?(r.pass?'good':'bad'):''}" id="wfb">${r?`${stars(r.stars)} ${r.pass?T('เยี่ยม!','Nice!'):T('ลองอีกครั้ง','Try again')} · ${T('ครอบคลุม','covered')} ${r.cov}% · ${T('แม่นยำ','accuracy')} ${r.pre}%`
   :W.mode==='trace'&&isV(c)?T('ลากนิ้วตามสระสีจาง ไม่ต้องลากวงกลมจุด','Trace over the faint vowel. Skip the dotted circle.'):W.mode==='write'&&isV(c)?T('เขียนสระจากความจำ ข้างวงกลมจุด แล้วกดตรวจ','Write the vowel from memory next to the dotted circle, then tap Check.'):W.mode==='trace'?T('ลากนิ้วตามตัวอักษรสีจาง เริ่มที่หัว (วงกลมเล็ก) ก่อน','Trace over the faint letter. Thai letters usually start at the little loop (the "head").')
   :T('เขียนตัวอักษรจากความจำ แล้วกดตรวจ','Write the letter from memory, then tap Check.')}</div>
  <div class="wbtns"><button class="btn sec" id="wclear">${T('ล้าง','Clear')}</button><button class="btn" id="wcheck">${T('ตรวจ','Check')}</button><button class="btn sec" id="wnext">${T('ตัวถัดไป','Next letter')} ›</button></div>
 </div>
 <button class="btn sec wsheet-btn" id="wsheet">${T('แผ่นฝึกเขียน A4 (พิมพ์ได้)','Printable A4 practice sheet')}</button>
 <p class="lead wnote">${isV(c)?T('วงกลมจุด ◌ คือที่ของพยัญชนะ เขียนเฉพาะสระ ไม่ต้องลากวงกลม','The dotted circle ◌ marks where a consonant goes. Write only the vowel, not the circle.'):T('อักษรกลาง/สูง/ต่ำ มีผลต่อเสียงวรรณยุกต์ ยังไม่ต้องจำตอนนี้','The class (mid/high/low) affects tones when reading — you don\'t need to memorise it yet.')}</p>
 </div>`};

const mkMask=(lw)=>{const c=document.createElement('canvas');c.width=c.height=SZ;const x=c.getContext('2d');
 x.fillStyle='#000';x.strokeStyle='#000';const ch=cur()[0],[px,py]=fit(x,ch);
 if(isV(cur())){ // the vowel's strokes only: draw the whole form, wipe out the ◌, then widen for the "near" mask
  x.fillText(ch,px,py);x.globalCompositeOperation='destination-out';x.lineWidth=5;x.fillText(CARRIER,carrierX(x,ch,px),py);x.strokeText(CARRIER,carrierX(x,ch,px),py);x.globalCompositeOperation='source-over';
  if(lw){const d=document.createElement('canvas');d.width=d.height=SZ;const y=d.getContext('2d');for(let a=0;a<360;a+=15)for(const r of [lw/2,lw]){y.drawImage(c,r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180))}y.drawImage(c,0,0);return y.getImageData(0,0,SZ,SZ).data}
  return x.getImageData(0,0,SZ,SZ).data}
 x.lineJoin='round';x.lineWidth=lw;x.fillText(ch,px,py);if(lw)x.strokeText(ch,px,py);
 return x.getImageData(0,0,SZ,SZ).data};

const drawGrid=()=>{ctx.clearRect(0,0,SZ,SZ);ctx.fillStyle='#fffaf2';ctx.fillRect(0,0,SZ,SZ);
 for(let i=1;i<12;i++){const p=i*SZ/12;ctx.strokeStyle=i%3?'#f6ead9':'#ead2bf';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p,SZ);ctx.stroke();ctx.beginPath();ctx.moveTo(0,p);ctx.lineTo(SZ,p);ctx.stroke()}};
const drawGlyph=(col)=>{const ch=cur()[0];const [px,py]=fit(ctx,ch);
 if(isV(cur())){const c=document.createElement('canvas');c.width=c.height=SZ;const x=c.getContext('2d');x.font=ctx.font;x.fillStyle=col;x.fillText(ch,px,py);
  x.globalCompositeOperation='destination-out';x.lineWidth=5;x.fillText(CARRIER,carrierX(x,ch,px),py);x.strokeText(CARRIER,carrierX(x,ch,px),py);
  ctx.fillStyle='#d9d2c8';ctx.fillText(CARRIER,carrierX(ctx,ch,px),py);ctx.drawImage(c,0,0);return}
 ctx.fillStyle=col;ctx.fillText(ch,px,py)};
const drawInk=(col)=>{ctx.strokeStyle=col;ctx.lineWidth=14;ctx.lineCap='round';ctx.lineJoin='round';
 [...W.strokes,W.cur].filter(Boolean).forEach(s=>{ctx.beginPath();s.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(s.length===1)ctx.lineTo(s[0][0]+.1,s[0][1]);ctx.stroke()})};
const paint=()=>{if(!ctx)return;drawGrid();
 if(W.mode==='trace'||W.res)drawGlyph(W.res&&W.mode==='write'?'rgba(47,158,68,.28)':'#eadcc6');
 drawInk(W.res?(W.res.pass?'#2f9e44':'#e8590c'):'#d42a1f')};

// Lenient scoring: "can you tell which letter it is?" rather than neat handwriting.
// 1) Ink is also tried after scaling/moving it onto the letter's box (size/position don't matter).
// 2) A letter pixel counts as covered if the ink passes within ~20px of it.
// 3) Ink counts as accurate if it stays within ~20px of the letter.
// vowels are small and differ by a short stroke (ิ/ี, ุ/ู, เ/แ), so they are checked more tightly
const NEAR=20,THICK=30,NEAR_V=10,THICK_V=16;
const bbox=(m)=>{let x0=SZ,y0=SZ,x1=0,y1=0;for(let y=0;y<SZ;y+=2)for(let x=0;x<SZ;x+=2)if(m[(y*SZ+x)*4+3]>128){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return [x0,y0,x1,y1]};
const inkMask=(strokes,lw)=>{const c=document.createElement('canvas');c.width=c.height=SZ;const x=c.getContext('2d');
 x.strokeStyle='#000';x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';
 strokes.forEach(s=>{x.beginPath();s.forEach((p,j)=>j?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(s.length===1)x.lineTo(s[0][0]+.1,s[0][1]);x.stroke()});
 return x.getImageData(0,0,SZ,SZ).data};
const rawScore=strokes=>{const wide=inkMask(strokes,isV(cur())?THICK_V:THICK),thin=inkMask(strokes,8);let g=0,gc=0,k=0,kn=0;
 for(let i=3;i<wide.length;i+=8){if(glyphMask[i]>128){g++;if(wide[i]>128)gc++}if(thin[i]>128){k++;if(nearMask[i]>128)kn++}}
 return {cov:g?gc/g:0,pre:k?kn/k:0}};
const aligned=strokes=>{const pts=strokes.flat();if(!pts.length)return strokes;
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),ix0=Math.min(...xs),ix1=Math.max(...xs),iy0=Math.min(...ys),iy1=Math.max(...ys);
 const [gx0,gy0,gx1,gy1]=bbox(glyphMask);const iw=Math.max(ix1-ix0,20),ih=Math.max(iy1-iy0,20);
 let sx=(gx1-gx0)/iw,sy=(gy1-gy0)/ih;const r=sx/sy;if(r>1.5)sx=sy*1.5;if(r<1/1.5)sy=sx*1.5; // keep the shape roughly
 const cx=(gx0+gx1)/2,cy=(gy0+gy1)/2,icx=(ix0+ix1)/2,icy=(iy0+iy1)/2;
 return strokes.map(s=>s.map(p=>[cx+(p[0]-icx)*sx,cy+(p[1]-icy)*sy]))};
// vowels: where the mark sits next to the ◌ is part of the answer, so no resizing/moving of the ink
const score=()=>{masks();const a=rawScore(W.strokes),b=isV(cur())?a:rawScore(aligned(W.strokes));
 const f=o=>Math.min(o.cov,o.pre),best=f(b)>f(a)?b:a,sc=f(best);
 const pass=isV(cur())?best.cov>=0.85&&best.pre>=0.7:best.cov>=0.65&&best.pre>=0.65;const stars=!pass?0:sc>=0.9?3:sc>=0.78?2:1;
 return {cov:Math.round(best.cov*100),pre:Math.round(best.pre*100),pass,stars}};

const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*SZ/r.width,(e.clientY-r.top)*SZ/r.height]};
const mount=App=>{if(W.sheet){mountSheet();return}cv=document.getElementById('wcv');if(!cv){ctx=null;return}ctx=cv.getContext('2d');
 const ready=()=>{maskFor='';masks();paint()};
 paint();(document.fonts&&document.fonts.load?document.fonts.load(`80px ${FONT}`,cur()[0]).catch(()=>{}):Promise.resolve()).then(ready);
 cv.addEventListener('pointerdown',e=>{if(W.res){W.res=null;W.strokes=[];const f=document.getElementById('wfb');if(f){f.className='fb';f.textContent=''}}cv.setPointerCapture(e.pointerId);W.cur=[pos(e)];paint();e.preventDefault()});
 cv.addEventListener('pointermove',e=>{if(!W.cur)return;W.cur.push(pos(e));paint();e.preventDefault()});
 const up=()=>{if(W.cur){W.strokes.push(W.cur);W.cur=null;paint()}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',up)};

const reset=()=>{W.strokes=[];W.cur=null;W.res=null};
// returns true if handled
const click=(b,App)=>{const r=click1(b,App);if(r)saveW();return r};
const click1=(b,App)=>{
 if(b.id==='wsheet'){W.sheet=true;W.sheetAll=false;App.rerender();window.scrollTo({top:0});return true}
 if(b.id==='wsheet-clear'){if(W.ink)W.ink[cur()[0]]=[];App.rerender();return true}
 if(b.id==='wsheet-close'){W.sheet=false;App.rerender();return true}
 if(b.dataset.wsa!==undefined){W.sheetAll=b.dataset.wsa==='1';App.rerender();return true}
 if(b.id==='wsheet-print'){try{window.print()}catch(e){}return true}
 if(b.dataset.wg){W.g=b.dataset.wg;W.i=0;reset();App.rerender();return true}
 if(b.dataset.wi!==undefined){W.i=+b.dataset.wi;reset();App.rerender();return true}
 if(b.dataset.wm){W.mode=b.dataset.wm;reset();App.rerender();return true}
 if(b.id==='wsay'){const c=cur();App.say(c[0]+'อ '+c[2],b);return true} // letter name, e.g. กอ ไก่ (recorded)
 if(b.id==='wclear'){reset();App.rerender();return true}
 if(b.id==='wnext'){const n=lettersOf(W.g).length;if(W.i<n-1)W.i++;else{const gi=GROUPS.findIndex(g=>g[0]===W.g);W.g=GROUPS[(gi+1)%GROUPS.length][0];W.i=0}reset();App.rerender();return true}
 if(b.id==='wcheck'){if(!W.strokes.length){const f=document.getElementById('wfb');f.className='fb bad';f.textContent=App.T('ลองเขียนก่อนนะ','Draw the letter first');return true}
  masks();
  W.res=score();const c=cur()[0];
  if(W.res.pass){const first=!W.best[c];W.best[c]=Math.max(W.best[c]||0,W.res.stars);App.win(first?(W.mode==='write'?5:3):1)}else App.miss();
  App.rerender();return true}
 return false};

window.TEWTHAI_WRITE={html,mount,click,letters:L,state:W,fit,SZ,score};
})();
