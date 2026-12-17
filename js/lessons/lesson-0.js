// Lesson 0: Thai sounds & our spelling (tones, vowel length, aspiration, special letters, cheat sheet)
(function(){
const STEPS=[['วรรณยุกต์','Tones'],['สั้น-ยาว','Long & short'],['ลมพ่น g↔k','Puff: g↔k'],['ลมพ่น dt↔t','Puff: dt↔t'],['ลมพ่น bp↔p','Puff: bp↔p'],['อักษรพิเศษ','Special letters'],['ฝึก','Practice'],['ตารางเทียบ','Cheat sheet']];
const Q0=[
 {q:['ฟังแล้วเลือกคำที่ได้ยิน','Listen. Which one did you hear?'],o:[['ไก่','gài'],['ไข่','kài']],r:1},
 {q:['ฟังแล้วเลือกคำที่ได้ยิน','Listen. Which one did you hear?'],o:[['ข้าว','kâao'],['เข้า','kâo']],r:1},
 {q:['ฟังแล้วเลือกเสียงวรรณยุกต์','Listen. Which tone?'],o:[['กา','gaa'],['ก่า','gàa'],['ก้า','gâa'],['ก๊า','gáa'],['ก๋า','gǎa']],r:1},
 {q:['เครื่องหมายไหนคือเสียงตก (falling)','Which mark means a falling tone?'],o:[['','à'],['','â'],['','á'],['','ǎ']],a:1},
 {q:['คำไหนสระยาว','Which word has a long vowel?'],o:[['แกะ','gɛ̀'],['แก่','gɛ̀ɛ']],a:1},
 {q:['คำไหนมีลมพ่น','Which one has a puff of air?'],o:[['ตา','dtaa'],['ทา','taa']],a:1},
 {q:['มือ mʉʉ: ออกเสียง ʉ อย่างไร','มือ mʉʉ (hand): how do you make ʉ?'],o:[['','round your lips and say oo'],['','smile and say oo']],a:1},
 {q:['พูดตาม: สวัสดี','Say it: hello'],o:[['สวัสดี','sà-wàt-dii']],a:0,say:1}];
// Lesson 0 visuals: a face with a paper strip in front of the mouth (still = no air, blown = puff of air),
// and a tap-to-hear grid of the three puff-of-air pairs.
const puffSVG=(air,T,x)=>`<figure class="puff ${air?'air':''}"><svg viewBox="0 0 160 120" role="img" aria-label="${air?T('มีลมพ่น กระดาษสะบัด','puff of air: the paper flutters'):T('ไม่มีลม กระดาษนิ่ง','no air: the paper stays still')}">
 <path d="M18 112 C14 80 12 40 40 22 C62 8 92 14 96 40 L100 52 L108 58 L100 62 L102 70 C104 78 100 84 92 86 L90 112 Z" fill="var(--tag3)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
 <circle cx="80" cy="40" r="3.2" fill="var(--ink)"/>
 <path d="M96 72 L104 72" stroke="var(--redd)" stroke-width="3.5" stroke-linecap="round"/>
 <line x1="128" y1="30" x2="150" y2="30" stroke="var(--mute)" stroke-width="3" stroke-linecap="round"/>
 ${air?`<path d="M139 30 C152 46 156 66 150 92" fill="none" stroke="var(--yolk)" stroke-width="9" stroke-linecap="round"/>
  <path d="M110 66 H124 M110 74 H130 M110 82 H122" stroke="var(--tag1i)" stroke-width="3" stroke-linecap="round" class="gust"/>`
  :`<path d="M139 30 V94" stroke="var(--yolk)" stroke-width="9" stroke-linecap="round"/>`}
</svg><figcaption>${air?T('k t p: กระดาษสะบัด','k t p: paper flutters'):T('g dt bp: กระดาษนิ่ง','g dt bp: paper stays still')}</figcaption>${x||''}</figure>`;
const puffW=(th,ro,en)=>`<button class="pw" data-say="${th}" aria-label="${th}"><span class="pw-p" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fbf3e6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg></span><span class="pw-t"><span class="th">${th}</span><span class="ro">${ro}</span></span></button><div class="pw-en">${en}</div>`;
const puffPics=(T,p)=>`<div class="puffs">${puffSVG(false,T,p&&puffW(p[0],p[1],p[2]))}${puffSVG(true,T,p&&puffW(p[3],p[4],p[5]))}</div>`;
const TPATH=r=>{const n=r.normalize('NFD');return /\u0300/.test(n)?'M2 18 L46 30':/\u0302/.test(n)?'M2 22 Q16 4 46 32':/\u0301/.test(n)?'M2 16 Q30 14 46 4':/\u030c/.test(n)?'M2 22 Q20 34 46 6':'M2 20 L46 20'};
const PAIRS=[['ไก่','gài','chicken','ไข่','kài','egg'],['ตา','dtaa','eye','ทา','taa','apply'],['ป่า','bpàa','forest','ผ้า','pâa','cloth']];
const pairGrid=T=>`<h3 style="margin-top:20px">${T('ทบทวน: แตะเพื่อฟังทั้ง 3 คู่','Recap: tap to hear all 3 pairs')}</h3>
 <div class="pgrid"><div class="pg-h">${T('ไม่มีลม','No air')}</div><div class="pg-h">${T('มีลมพ่น','Puff of air')}</div>
 ${PAIRS.map(p=>`<button class="pg" data-say="${p[0]}"><span class="th">${p[0]}</span><span class="ro">${p[1]}</span><span class="en sm">${p[2]}</span></button><button class="pg air" data-say="${p[3]}"><span class="th">${p[3]}</span><span class="ro">${p[4]}</span><span class="en sm">${p[5]}</span></button>`).join('')}</div>`;
const CONS=[['g','ก','','ไก่ gài'],['k (puff)','ข ค ฆ','ก ข ค ฆ → k','ไข่ kài · ปาก bpàak'],['ng','ง','ง','งาน ngaan'],['j','จ','','จาน jaan'],['ch','ฉ ช ฌ','','ช้าง cháang'],['s','ซ ศ ษ ส','','ซื้อ sʉ́ʉ'],['d','ด ฎ','','ดี dii'],['dt','ต ฏ','','ตา dtaa'],['t (puff)','ถ ท ธ ฐ ฑ ฒ','ด ต ถ ท ธ จ ช ซ ศ ษ ส → t','ทา taa · รถ rót'],['n','น ณ','น ณ ญ ร ล ฬ → n','คน kon'],['b','บ','','บ้าน bâan'],['bp','ป','','ไป bpai'],['p (puff)','ผ พ ภ','บ ป พ ฟ ภ → p','พ่อ pɔ̂ɔ · สิบ sìp'],['f','ฝ ฟ','','ฟ้า fáa'],['m','ม','ม','มา maa'],['y','ย ญ','ย → i','ยา yaa · น้อย nɔ́ɔi'],['r','ร','','รถ rót'],['l','ล ฬ','','ลูก lûuk'],['w','ว','ว → o / u','วัน wan · ข้าว kâao'],['h','ห ฮ','','หิว hǐu'],['(silent)','อ','','อาหาร aa-hǎan']];
const VOW=[['-ะ -ั','-า','a / aa','วัน wan · จาน jaan'],['-ิ','-ี','i / ii','กิน gin · ดี dii'],['-ึ','-ือ','ʉ / ʉʉ','ขึ้น kʉ̂n · มือ mʉʉ'],['-ุ','-ู','u / uu','ทุก túk · ดู duu'],['เ-ะ เ-็','เ-','e / ee','เล็ก lék · เลข lêek'],['แ-ะ','แ-','ɛ / ɛɛ','แกะ gɛ̀ · แม่ mɛ̂ɛ'],['โ-ะ','โ-','o / oo','คน kon · โทร too'],['เ-าะ','-อ','ɔ / ɔɔ','เกาะ gɔ̀ · พ่อ pɔ̂ɔ'],['เ-อะ','เ-อ เ-ิ','ə / əə','เยอะ yə́ · เดิน dəən'],['','เ-ีย','ia','เรียน rian'],['','เ-ือ','ʉa','เรือ rʉa'],['','-ัว','ua','ตัว dtua'],['ไ- ใ-','','ai','ไป bpai'],['เ-า','','ao','เขา kǎo'],['-ำ','','am','ดำ dam']];

function views(App){
 const {T,w,S,$}=App;
 // each letter as a button: tap to hear its name (ก -> "กอ ไก่"); names come from the Write tab's letter list
 const NAMES=()=>{const m={};((window.TEWTHAI_WRITE||{}).letters||[]).forEach(l=>m[l[0]]=l);return m};
 const letterChips=str=>{const N=NAMES();return `<span class="lchips">${str.split(' ').map(ch=>{const l=N[ch];
  return l?`<button class="lchip" data-say="${ch}อ ${l[2]}" aria-label="${ch}อ ${l[2]}"><span class="th2">${ch}</span><span class="ro">${l[1]}</span></button>`:`<span class="th2">${ch}</span>`}).join('')}</span>`};
 // "ไข่ kài · ปาก bpàak" -> tappable word chips
 // Vowel chips: each written form is said on อ (e.g. -า = อา). A few marks are said by the vowel they spell.
 const VSAY={'เ-็':'เอะ','-ั':'อะ','เ-ิ':'เออ','ใ-':'ไอ'};
 const vowelChips=str=>str?`<span class="lchips">${str.split(' ').map(f=>{const s=VSAY[f]||f.replace('-','อ');
  return `<button class="lchip" data-say="${s}" aria-label="${s}"><span class="th2">${f}</span></button>`}).join('')}</span>`:'';
 const exWords=str=>str.split(' · ').map(x=>{const i=x.indexOf(' ');return w(x.slice(0,i),x.slice(i+1),'')}).join(' ');
 return [
 ()=>`<h2>${T('วรรณยุกต์ 5 เสียง','Tones: the 5 marks')}</h2><p class="lead">${T('ในภาษาไทย เสียงเดียวกันแปลต่างกันได้ ขึ้นกับวรรณยุกต์ (ระดับเสียง) ฟังดู:','In Thai, the same sound can mean different things, depending on the tone (the pitch of your voice). Listen:')}</p>
  <div class="words tex">${w('เก้า','gâo','nine')}${w('เก่า','gào','old')}</div>
  <p class="lead">${T('เครื่องหมายบนสระบอกวรรณยุกต์ หน้าตาคล้ายทิศทางของเสียง ตัวอย่างใช้ ก ตัวเดียวกันทั้งชุด จะได้ฟังแค่เสียงที่เปลี่ยน','The little mark above the vowel shows the tone. It looks like the shape of your voice. All five use the same letter ก (g), so only the tone changes.')}</p>
  <div class="tones">${[['','mid','flat, normal','กา','gaa','crow','M2 20 L46 20'],['à','low','flat, lower','ก่า','gàa','(practice sound)','M2 18 L46 30'],['â','falling','up, then down','ก้า','gâa','(practice sound)','M2 22 Q16 4 46 32'],['á','high','high, rising a little','ก๊า','gáa','(practice sound)','M2 16 Q30 14 46 4'],['ǎ','rising','dips, then up','ก๋า','gǎa','(practice sound)','M2 22 Q20 34 46 6']].map(t=>`<div class="tone"><svg viewBox="0 0 48 36"><path d="${t[6]}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg><div><b>${t[0]||'—'}</b> ${t[1]}<div class="en">${t[2]}</div></div>${w(t[3],t[4],t[5])}</div>`).join('')}</div>
  <p class="note">${T('เคล็ดลับ: พูด "Huh?" แบบถาม จะใกล้เคียงเสียงจัตวา','Tip: say "Huh?" as a question. That is close to the rising tone.')}</p>`,
 ()=>`<h2>${T('สระสั้น สระยาว','Long and short vowels')}</h2><p class="lead">${T('ตัวอักษรซ้ำ = ลากเสียงให้ยาวขึ้น ความหมายเปลี่ยนได้ เหมือนภาษาอังกฤษที่ "ship" กับ "sheep" ออกเสียงสระต่างกัน แต่ในภาษาไทยความยาวของสระเปลี่ยนความหมายได้เกือบทุกคำ','A double letter means: hold the vowel about twice as long. It can completely change the meaning — a bit like how English "ship" and "sheep" differ, except in Thai this happens with almost every vowel.')}</p>
  <p class="lead sm">${T('ลองฟังทีละคู่ สระยาวจะลากเสียงนานกว่าเห็นชัด','Listen to each pair. The long one clearly drags out longer.')}</p>
  <div class="pairs">${w('ข้าว','kâao','rice')}${w('เข้า','kâo','to enter')}${w('แก่','gɛ̀ɛ','old')}${w('แกะ','gɛ̀','sheep')}${w('มา','maa','come')}${w('มะ-','má','(fruit prefix)')}${w('ดู','duu','to look')}${w('ดุ','dù','fierce')}${w('ชาม','chaam','bowl')}${w('ไม้','máai','wood')}</div>
  <p class="note">${T('เคล็ดลับ: ถ้าไม่แน่ใจว่ายาวพอหรือยัง ให้นับในใจ 1 จังหวะสำหรับสระสั้น และ 2 จังหวะสำหรับสระยาว','Tip: if unsure, count one beat for a short vowel and two beats for a long one.')}</p>
  <h3 style="margin-top:18px">${T('อีก 2 เสียงที่ควรรู้ไว้ก่อน','Two more sounds to know')}</h3>
  <ul class="how"><li><b>ng ${T('ต้นคำ','at the start')}</b>: ${T('พูด singing แล้วตัด si ออก','say singing, then drop the si')} ${w('งาน','ngaan','work')}</li>
  <li><b>${T('ตัวสะกดเงียบ','Quiet endings')}</b>: ${T('k t p ท้ายคำ หยุดเสียงแต่ไม่ปล่อยลม','k, t, p at the end: stop the sound, but don\'t let the air out')} ${w('ปาก','bpàak','mouth')} ${w('รถ','rót','car')}</li></ul>`,
() =>`<h2>${T('ลมพ่น: g ↔ k','Puff of air: g ↔ k')}</h2><p class="lead">${T('ภาษาไทยมีพยัญชนะคู่ที่ออกเสียงคล้ายกันมาก ต่างกันแค่ "ลมที่พ่นออกจากปาก" ตอนเริ่มพูด ถ้าฟังไม่ออก ฟังดูเหมือนเดาสุ่มว่าใช้ตัวไหน แต่จริงๆ มีกฎชัดเจน','Thai has pairs of consonants that sound almost identical except for one thing: a small puff of air at the start. Miss it, and words can seem random — but the rule is simple once you feel it.')}</p>
  <p class="lead sm">${T('ลองวิธีนี้: เอากระดาษแผ่นบางๆ หรือมือ ไว้หน้าปากห่างสัก 5 ซม. แล้วพูดคำด้านล่าง','Try this: hold a thin piece of paper, or your hand, about 5cm from your mouth. Then say the words below.')}</p>
  <ul class="how"><li><b>k, t, p</b> ${T('= มีลมพ่นแรงออกมาชัดเจน กระดาษจะสะบัด เหมือน','= a strong puff of air — the paper should flutter. Like the')} <i>k, t, p</i> ${T('ในคำว่า','in')} <i>key, tea, pea</i></li><li><b>g, dt, bp</b> ${T('= แทบไม่มีลมออกมาเลย กระดาษแทบไม่ขยับ เหมือน','= almost no air — the paper barely moves. Like the')} <i>k, t, p</i> ${T('ในคำว่า','in')} <i>sky, stay, spy</i> (${T('ไม่ใช่ ก ด บ ของไทย ที่คนไทยได้ยินเป็นเสียง g, d, b ก็จริง แต่จุดสำคัญคือไม่มีลม ไม่ใช่ความ "นุ่ม" ของเสียง','not quite g, d, b — the key point is no air, not a "softer" sound')})</li></ul>
  ${puffPics(T,PAIRS[0])}
  <p class="note">${T('g ในที่นี้ไม่ใช่ g ใน go ถ้าคุณพูดแล้วเผลอมีลมพ่นออกมาตอนพูด ไก่ คนไทยมักจะได้ยินเป็น ไข่ แทน','g here is not the English g in go. If you accidentally add a puff of air when saying gài (chicken), Thai listeners will often hear kài (egg) instead.')}</p>`,
 ()=>`<h2>${T('ลมพ่น: dt ↔ t','Puff of air: dt ↔ t')}</h2><p class="lead">${T('ใช้วิธีเดียวกัน: กระดาษหน้าปาก ลมพ่นแรง = t สะกดด้วย t, ไม่มีลม = dt','Same test: paper in front of your mouth. A strong puff = spelled t; no puff = spelled dt.')}</p>
  ${puffPics(T,PAIRS[1])}
  <p class="note">${T('dt เป็นเสียงเดียว ไม่ใช่สองเสียงที่พูดต่อกัน','dt is one single sound, not two sounds said quickly together.')}</p>`,
 ()=>`<h2>${T('ลมพ่น: bp ↔ p','Puff of air: bp ↔ p')}</h2><p class="lead">${T('อีกคู่สุดท้าย: ลองกระดาษหน้าปากแบบเดิม','One last pair: try the same paper test.')}</p>
  ${puffPics(T,PAIRS[2])}
  <p class="note">${T('การแยกคู่เสียงนี้สำคัญกว่าการออกเสียงให้ตรงเป๊ะ','Getting this distinction right matters more than a perfect accent.')}</p>
  ${pairGrid(T)}`,
 ()=>`<h2>${T('อักษรพิเศษ 4 ตัว','Four special letters')}</h2>
  <div class="spec">${[['ɛ','a in cat','แม่','mɛ̂ɛ','mother'],['ɔ','aw in law (British)','พ่อ','pɔ̂ɔ','father'],['ə','u in fur, without the r','เดิน','dəən','to walk'],['ʉ','say oo, but smile instead of rounding your lips','มือ','mʉʉ','hand']].map(x=>`<div class="sp"><div class="big1">${x[0]}</div><div><div class="en">${x[1]}</div>${w(x[2],x[3],x[4])}</div></div>`).join('')}</div>`,
 ()=>{const q=S.q;if(q.i>=Q0.length)return `<h2>${T('พร้อมแล้ว!','You\'re ready!')}</h2><div class="score">${q.ok}/${Q0.length}</div><p class="lead">${T('คำแรกของคุณ: ','Your first word: ')}</p>${w('สวัสดี','sà-wàt-dii','hello')}<p class="lead">${T('บทหน้า: ทักทายด้วย kráp หรือ kâ','Next lesson: say hello with kráp or kâ.')}</p><button class="btn sec" id="qreset">${T('ทำอีกครั้ง','Try again')}</button>`;
  const it=Q0[q.i];const listen=it.r!==undefined;
  return `<div class="lb-sub">${T('ฝึก','Quick practice')} ${q.i+1} ${T('จาก','of')} ${Q0.length}</div><h2>${T(it.q[0],it.q[1])}</h2>
  ${listen?`<div class="pstage q0stage"><button class="pbig" id="qplay" aria-label="${T('ฟัง','Play')}"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fbf3e6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg></button></div>`:''}${it.say?`<div class="pairs">${w(it.o[0][0],it.o[0][1],'hello')}</div><button class="btn mic" data-mic0="1">● ${T('พูด','Speak')}</button> <button class="btn sec" id="qnext">${T('ข้าม','Skip')}</button><div class="heard" id="h0"></div>`:`<div class="${it.o.length>2?'q0list':'big'}">${it.o.map((o,i)=>{const tp=it.o.length>2&&TPATH(o[1]);return `<button class="opt" data-q="${i}">${tp?`<svg class="q0c" width="40" height="30" viewBox="0 0 48 36" aria-hidden="true"><path d="${tp}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`:''}<div class="th">${o[0]}</div><div class="ro">${o[1]}</div></button>`}).join('')}</div>`}<div class="fb" id="qfb"></div>`},
 ()=>{const tab=S.cs||'c';const sndCell=snd=>{const pf=/\(puff\)/.test(snd);return `<div class="cs-snd"><b>${snd.replace(/\s*\(puff\)/,'')}</b>${pf?`<span class="cs-puff">${T('ลมพ่น','puff')}</span>`:''}</div>`};
  return `<h2>${T('ตารางเสียงไทย','Sounds at a glance')}</h2><p class="lead">${T('เปิดดูได้ตลอด ไม่ต้องท่อง แตะตัวอักษรเพื่อฟังชื่อ แตะคำตัวอย่างเพื่อฟังคำ','Open it any time, no need to memorise. Tap a letter to hear its name. Tap an example to hear the word.')}</p>
  <div class="seg cs-tabs" role="group">${[['c',T('พยัญชนะ','Consonants')],['v',T('สระ','Vowels')]].map(([k,l])=>`<button class="sg" data-cs="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>
  <div class="cs-rows">${tab==='c'?CONS.map(c=>`<div class="cs-row">${sndCell(c[0])}<div class="cs-mid">${letterChips(c[1])}${c[2]?`<div class="cs-end">${T('ตัวสะกด','End of word')}: ${c[2]}</div>`:''}</div><div class="cs-ex">${exWords(c[3])}</div></div>`).join('')
   :VOW.map(v=>`<div class="cs-row">${sndCell(v[2].replace(' / ','/'))}<div class="cs-mid"><div class="cs-sl"><span class="cs-k">${T('สั้น','Short')}</span>${vowelChips(v[0])}</div><div class="cs-sl"><span class="cs-k">${T('ยาว','Long')}</span>${vowelChips(v[1])}</div></div><div class="cs-ex">${exWords(v[3])}</div></div>`).join('')}</div>
  <p class="note">${T('ห กับ อ ที่นำหน้าพยัญชนะอื่น (หมา, อยาก) ไม่ออกเสียง แค่เปลี่ยนวรรณยุกต์ บางคำเขียนสั้นแต่ออกเสียงยาว เช่น น้ำ náam','ห and อ in front of another consonant (หมา, อยาก) are silent; they only change the tone. Some words are written short but said long, e.g. น้ำ náam.')}</p>`}];
}

window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[0]={
 t:['บท 0 เสียงและตัวสะกด','Lesson 0: Thai sounds & our spelling'],
 s:['ก่อนเริ่ม · ประมาณ 10 นาที','Before you start · about 10 min'],
 steps:STEPS, makeViews:views, Q0, CONS, VOW
};
})();
