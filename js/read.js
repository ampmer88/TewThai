// TewThai — "Read" tab in Study: blend a consonant + a vowel into a syllable (ก + า = กา).
// Starts with easy vowels and a small set of consonants. Tones follow the basic rules for
// unmarked syllables: mid class + long vowel = mid, mid + short = low; low class + long = mid,
// low + short = high. (High-class consonants are left out for now to keep tones simple.)
(function(){
// vowel: [key, display with dash, Paiboon, position: 'after' | 'pre' | 'mark', long?, thai name, English hint]
const V=[
 ['aa','◌า','aa','after',1,'สระอา','"a" in father, long'],
 ['i','◌ิ','i','mark',0,'สระอิ','"i" in sit, short'],
 ['ii','◌ี','ii','mark',1,'สระอี','"ee" in see, long'],
 ['u','◌ุ','u','mark',0,'สระอุ','"oo" in book, short'],
 ['uu','◌ู','uu','mark',1,'สระอู','"oo" in moon, long'],
 ['ʉʉ','◌ือ','ʉʉ','mark',1,'สระอือ','like "oo" with lips spread (no English match)'],
 ['ee','เ◌','ee','pre',1,'สระเอ','"ay" in say, without the y'],
 ['oo','โ◌','oo','pre',1,'สระโอ','"o" in go, without the w'],
 ['ai','ไ◌','ai','pre',1,'สระไอ','"i" in hi']
];
const MARK={i:'ิ',ii:'ี',u:'ุ',uu:'ู',ʉʉ:'ือ'},PRE={ee:'เ',oo:'โ',ai:'ไ'};
// consonant: [letter, Paiboon initial, class m/l, name]
const C=[['ก','g','m','gɔɔ gài'],['ด','d','m','dɔɔ dèk'],['ต','dt','m','dtɔɔ dtào'],['บ','b','m','bɔɔ bai-mái'],['ป','bp','m','bpɔɔ bplaa'],['อ','','m','ɔɔ àang'],
 ['ม','m','l','mɔɔ máa'],['น','n','l','nɔɔ nǔu'],['ล','l','l','lɔɔ ling'],['ร','r','l','rɔɔ rʉa'],['ย','y','l','yɔɔ yák'],['ว','w','l','wɔɔ wɛ̌ɛn'],['ง','ng','l','ngɔɔ nguu'],['ค','k','l','kɔɔ kwaai']];
// Real everyday words among these syllables
const WORDS={'กา':'crow','ตา':'eye; grandpa','มา':'come','ยา':'medicine','นา':'rice field','งา':'sesame','ปา':'throw','ดี':'good','ปี':'year','มี':'have','ตี':'hit','ดู':'look','ปู':'crab','งู':'snake','รู':'hole','มือ':'hand','ไป':'go','ไต':'kidney','ไว':'fast','โต':'big, grow up','ดุ':'fierce','คู':'ditch','คือ':'is, namely','ลา':'donkey; to leave'};
const ACC={g:'̀',l:'́'}; // grave = low tone, acute = high tone
const tone=(c,v)=>{const long=v[4];if(c[2]==='m')return long?'':'̀';return long?'':'́'};
const put=(s,acc)=>{if(!acc)return s;const i=s.search(/[aeiouɔɛəʉ]/);return i<0?s:s.slice(0,i+1)+acc+s.slice(i+1)};
const syl=(c,v)=>{const k=v[0];return PRE[k]?PRE[k]+c[0]:MARK[k]?c[0]+MARK[k]:c[0]+'า'};
const rom=(c,v)=>c[1]+put(v[2],tone(c,v));
// Spelling aloud the Thai way: consonant + ɔɔ, vowel said on อ, then the syllable. e.g. กอ – อา – กา
const conName=c=>c[0]==='อ'?'ออ':c[0]+'อ',conRo=c=>(c[1]||'')+'ɔɔ';
const vowName=v=>syl(['อ'],v),vowRo=v=>put(v[2],v[4]?'':'\u0300');
const spellTh=(c,v)=>[conName(c),vowName(v),syl(c,v)],spellRo=(c,v)=>[conRo(c),vowRo(v),rom(c,v)];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let spelling=0;
const spell=async(App,c,v,btn)=>{const id=++spelling;for(const t of spellTh(c,v)){if(id!==spelling)return;await App.say(t,btn);await wait(250)}};
const R={v:0,mode:'learn',ci:0,q:null,n:0,ok:0,seen:{}};

const vowelChips=T=>`<div class="rd-vowels">${V.map((v,i)=>`<button class="rd-v ${i===R.v?'on':''}" data-rv="${i}" aria-label="${v[5]}">${v[1]}</button>`).join('')}</div>`;

const learnHTML=App=>{const {T,pb}=App,v=V[R.v],c=C[R.ci],s=syl(c,v),w=WORDS[s];
 return `<div class="rd-blend">
   <div class="rd-part"><div class="rd-big">${c[0]}</div><div class="ro">${c[1]||T('(ไม่มีเสียง)','(silent)')}</div><div class="rd-sm">${c[3]}</div></div>
   <div class="rd-op">+</div>
   <div class="rd-part"><div class="rd-big">${v[1]}</div><div class="ro">${v[2]}</div><div class="rd-sm">${v[5]}</div></div>
   <div class="rd-op">=</div>
   <div class="rd-part rd-res"><div class="rd-big">${s}</div><div class="ro">${rom(c,v)}</div><div class="rd-sm">${w?w:T('ฝึกเสียง','practice sound')}</div></div>
  </div>
  <div class="rd-spell">${spellTh(c,v).map((t,i)=>`<span><b>${t}</b><i class="ro">${spellRo(c,v)[i]}</i></span>`).join('<em>–</em>')}</div>
  <div class="row" style="justify-content:center"><button class="btn" id="rd-spell">▶ ${T('สะกดออกเสียง','Spell it out')}</button>${pb(s).replace('class="play"','class="play" title="'+T('ฟังทั้งคำ','Hear the word')+'"')}</div>
  <p class="rd-hint">${T('เสียงสระ','Vowel sound')}: ${v[6]}${v[3]==='pre'?' · '+T('สระนี้เขียนหน้าพยัญชนะ แต่อ่านหลัง','this vowel is written before the consonant but said after it'):''}</p>
  <div class="rd-cons">${C.map((x,i)=>{const t=syl(x,v);return `<button class="rd-c ${i===R.ci?'on':''} ${WORDS[t]?'word':''}" data-rc="${i}">${t}</button>`}).join('')}</div>
  <p class="rd-note">${T('กรอบสีเขียว = เป็นคำที่ใช้จริง','Green outline = a real word')}</p>`};

const newQ=()=>{const v=V[R.v],pool=C.map(c=>({c,v}));const ans=pool[Math.floor(Math.random()*pool.length)];
 const dis=new Set([rom(ans.c,ans.v)]);const opts=[rom(ans.c,ans.v)];
 const cands=[...C.map(c=>rom(c,ans.v)),...V.map(v=>rom(ans.c,v))].sort(()=>Math.random()-.5);
 for(const o of cands){if(opts.length>=4)break;if(!dis.has(o)){dis.add(o);opts.push(o)}}
 R.q={s:syl(ans.c,ans.v),a:rom(ans.c,ans.v),opts:opts.sort(()=>Math.random()-.5),pick:null}};

const quizHTML=App=>{const {T}=App;if(!R.q)newQ();const q=R.q;
 return `<div class="rd-quiz"><div class="rd-lbl">${T('อ่านว่าอะไร?','How do you read this?')}</div><div class="rd-q">${q.s}</div>
  <div class="rd-opts">${q.opts.map(o=>`<button class="opt rd-o ${q.pick!=null?(o===q.a?'ok':o===q.pick?'no':''):''}" data-ro="${o}" ${q.pick!=null?'disabled':''}><span class="ro">${o}</span></button>`).join('')}</div>
  <div class="fb ${q.pick!=null?(q.pick===q.a?'good':'bad'):''}" id="rdfb">${q.pick!=null?(q.pick===q.a?T('ถูก!','Right!'):T(`ยังไม่ใช่ อ่านว่า ${q.a}`,`Not quite — it's ${q.a}`))+(WORDS[q.s]?` · ${q.s} = ${WORDS[q.s]}`:''):''}</div>
  <div class="rd-score">${T('ถูก','Correct')} ${R.ok}/${R.n}</div>
  ${q.pick!=null?`<button class="btn" id="rd-next">${T('ข้อต่อไป','Next')}</button>`:''}</div>`};

const html=App=>{const {T}=App;
 return `<div class="rd">
  <p class="lead">${T('ผสมพยัญชนะกับสระ แล้วอ่านออกเสียง เริ่มจากสระง่ายๆ ก่อน','Put a consonant and a vowel together and read it out. Start with the easy vowels.')}</p>
  ${vowelChips(T)}
  <div class="wmodes" role="group"><button class="wmode" data-rm="learn" aria-pressed="${R.mode==='learn'}">${T('ผสมคำ','Blend')}</button><button class="wmode" data-rm="quiz" aria-pressed="${R.mode==='quiz'}">${T('ทดสอบอ่าน','Read quiz')}</button></div>
  <div class="wcard">${R.mode==='learn'?learnHTML(App):quizHTML(App)}</div>
  <p class="rd-note">${T('ตอนนี้ใช้อักษรกลางและอักษรต่ำ เสียงวรรณยุกต์จะเปลี่ยนตามความยาวสระ: สระสั้นกับอักษรกลาง = เสียงเอก (กิ gì) สระสั้นกับอักษรต่ำ = เสียงตรี (มิ mí)','Mid and low class letters only for now. Short vowels change the tone: mid class + short = low tone (กิ gì), low class + short = high tone (มิ mí).')}</p>
 </div>`};

const click=(b,App)=>{
 if(b.dataset.rv!==undefined){R.v=+b.dataset.rv;R.q=null;App.rerender();if(R.mode==='learn')spell(App,C[R.ci],V[R.v]);return true}
 if(b.dataset.rc!==undefined){R.ci=+b.dataset.rc;App.rerender();spell(App,C[R.ci],V[R.v]);return true}
 if(b.id==='rd-spell'){spell(App,C[R.ci],V[R.v],b);return true}
 if(b.dataset.rm){R.mode=b.dataset.rm;R.q=null;App.rerender();return true}
 if(b.dataset.ro!==undefined){const q=R.q;if(!q||q.pick!=null)return true;q.pick=b.dataset.ro;R.n++;if(q.pick===q.a){R.ok++;App.win(2)}else App.miss();App.rerender();App.say(q.s);return true}
 if(b.id==='rd-next'){newQ();App.rerender();return true}
 return false};

window.TEWTHAI_READ={html,click,syl,rom,spellTh,spellRo,V,C,state:R};
})();
