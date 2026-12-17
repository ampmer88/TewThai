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

// Graded mini-stories: only the consonants and vowels taught above, no tone marks, no final consonants.
// Words are syllables separated by "-"; words separated by spaces. Karaoke is generated from the same rules.
const STORIES=[
 {t:'ตา มี ปู',en:'Grandpa has a crab',l:[['ตา มี ปู','Grandpa has a crab.'],['ปู ไป รู','The crab goes into a hole.'],['ตา ไป ดู รู','Grandpa goes to look at the hole.'],['ปู ไว','The crab is fast!'],['ตา ดู ปู','Grandpa watches the crab.']]},
 {t:'กา ดู งู',en:'The crow watches a snake',l:[['กา ดู งู','The crow watches a snake.'],['งู ดุ','The snake is fierce.'],['งู ไป รู','The snake goes into a hole.'],['กา ไป นา','The crow goes to the rice field.'],['นา มี ปู','The field has crabs.'],['กา ดู ปู','The crow watches the crabs.']]},
 {t:'โม ไป นา',en:'Mo goes to the field',l:[['โม ไป นา','Mo goes to the rice field.'],['ตา ไป นา','Grandpa goes to the field.'],['นา มี งู','There is a snake in the field.'],['ตา ดู งู','Grandpa looks at the snake.'],['งู โต','The snake is big.'],['โม ไป ไว ไว','Mo goes, quick quick!']]},
 {t:'ลา',en:'The donkey',l:[['ลา มา','A donkey comes.'],['ลา โต','The donkey is big.'],['โม ดู ลา','Mo looks at the donkey.'],['ลา ดู โม','The donkey looks at Mo.'],['ลา ไป นา','The donkey goes to the field.'],['ลา ดี','The donkey is good.']]},
 {t:'บิ-ดา โม',en:'Mo\'s father',l:[['บิ-ดา โม ไป นา','Mo\'s father goes to the field.'],['โม ไป ดู','Mo goes to look.'],['นา มี กา มี งู มี ปู','The field has crows, snakes and crabs.'],['บิ-ดา ดู ปู','Father looks at the crabs.'],['ปู ไป รู','A crab goes into a hole.'],['มือ บิ-ดา โต','Father\'s hands are big.']]}
];
const SYL={};C.forEach(c=>V.forEach(v=>{SYL[syl(c,v)]=rom(c,v)}));
const wordTh=w=>w.replace(/-/g,''),wordRo=w=>w.split('-').map(x=>{if(!(x in SYL))throw new Error('untaught syllable '+x);return SYL[x]}).join('-');
const lineTh=l=>l.split(' ').map(wordTh).join(' ');
const storyHTML=App=>{const {T,pb}=App,st=STORIES[R.si];
 return `<div class="rd-stlist">${STORIES.map((x,i)=>`<button class="rd-sch" data-rs="${i}" aria-pressed="${i===R.si}">${i+1}. ${wordTh(x.t)}</button>`).join('')}</div>
  <div class="rd-story"><div class="rd-sthead"><div><div class="rd-stn">${T(`เรื่องที่ ${R.si+1} · ${st.l.length} บรรทัด`,`Story ${R.si+1} · ${st.l.length} lines`)}</div><h3>${st.en}</h3></div><button class="rd-stall" id="rd-stplay">▶ ${T('ฟังทั้งเรื่อง','Read it all')}</button></div>
   <div class="rd-sttog"><button class="rd-tg" data-rk aria-pressed="${R.kara}">${T('คาราโอเกะ','Karaoke')}</button><button class="rd-tg" data-ren aria-pressed="${R.ten}">${T('คำแปล','English')}</button></div>
   ${st.l.map((ln,i)=>`<div class="rd-line">${pb(lineTh(ln[0])).replace('class="play"','class="play mini"')}
    <div><div class="rd-words">${ln[0].split(' ').map(w=>`<button class="rd-w" data-rw="${wordTh(w)}"><span class="th">${wordTh(w)}</span>${R.kara?`<span class="ro">${wordRo(w)}</span>`:''}</button>`).join('')}</div>
    ${R.ten?`<div class="rd-en">${ln[1]}</div>`:''}</div></div>`).join('')}
  </div>
  <p class="rd-note">${T('กดที่คำเพื่อฟังทีละคำ ลองปิดคาราโอเกะแล้วอ่านจากตัวไทยอย่างเดียว','Tap a word to hear it. Try turning karaoke off and reading the Thai only.')}</p>
  ${R.si<STORIES.length-1?`<button class="btn sec" data-rs="${R.si+1}" style="width:100%">${T('เรื่องต่อไป','Next story')} ›</button>`:''}`};
const R={si:0,kara:true,ten:true,v:0,mode:'learn',ci:0,q:null,n:0,ok:0,seen:{}};
// remembered on this device, so leaving the tab (or the app) keeps your place
const RKEY='tewthai-read-state';try{Object.assign(R,JSON.parse(localStorage.getItem(RKEY)||'{}'))}catch(e){}
const saveR=()=>{try{localStorage.setItem(RKEY,JSON.stringify(R))}catch(e){}};

const vowelChips=T=>`<div class="rd-vowels">${V.map((v,i)=>`<button class="rd-v ${i===R.v?'on':''}" data-rv="${i}" aria-label="${v[5]}">${v[1]}</button>`).join('')}</div>`;

const learnHTML=App=>{const {T,esc}=App,v=V[R.v],c=C[R.ci],s=syl(c,v),w=WORDS[s];
 return `<div class="rd-hero">
  <div class="rd-eq"><span>${c[0]}</span><em>+</em><span>${v[1]}</span><em>=</em></div>
  <div class="rd-word ${w?'isword':''}">${s}</div>
  <div class="rd-wro">${rom(c,v)}</div>
  <div class="rd-wen">${w?w:T('เสียงฝึก (ไม่ใช่คำ)','practice sound (not a word)')}</div>
  <div class="rd-spell">${spellTh(c,v).map((t,i)=>`<span><b>${t}</b><i class="ro">${spellRo(c,v)[i]}</i></span>`).join('<em>–</em>')}</div>
  <div class="rd-acts"><button class="rd-hear play" data-say="${s}">${T('ฟังทั้งคำ','Hear the word')}</button><button class="rd-sp" id="rd-spell">${T('สะกดออกเสียง','Spell it out')}</button></div>
 </div>
 <div class="rd-lab">${T('พยัญชนะ','Consonant')} · ${c[3]}</div>
 <div class="rd-cons">${C.map((x,i)=>{const t=syl(x,v);return `<button class="rd-c ${i===R.ci?'on':''} ${WORDS[t]?'word':''}" data-rc="${i}" aria-label="${t}">${t}</button>`}).join('')}</div>
 <div class="rd-lab">${T('สระ','Vowel')} · ${v[5]}</div>
 ${vowelChips(T)}
 <p class="rd-note">${T('กรอบสีเขียว = เป็นคำที่ใช้จริง','Green outline = a real word')} · ${T('เสียงสระ','Vowel sound')}: ${v[6]}${v[3]==='pre'?' · '+T('สระนี้เขียนหน้าพยัญชนะ แต่อ่านหลัง','this vowel is written before the consonant but said after it'):''}</p>`};

const newQ=()=>{const v=V[R.v],pool=C.map(c=>({c,v}));const ans=pool[Math.floor(Math.random()*pool.length)];
 const dis=new Set([rom(ans.c,ans.v)]);const opts=[rom(ans.c,ans.v)];
 const cands=[...C.map(c=>rom(c,ans.v)),...V.map(v=>rom(ans.c,v))].sort(()=>Math.random()-.5);
 for(const o of cands){if(opts.length>=4)break;if(!dis.has(o)){dis.add(o);opts.push(o)}}
 R.q={s:syl(ans.c,ans.v),eq:ans.c[0]+' + '+ans.v[1],a:rom(ans.c,ans.v),opts:opts.sort(()=>Math.random()-.5),pick:null}};

const quizHTML=App=>{const {T}=App;if(!R.q)newQ();const q=R.q;
 return `<div class="rd-quiz"><div class="rd-qtop"><span>${T('อ่านว่าอะไร?','How do you read this?')}</span><span class="rd-score">${T('ถูก','Correct')} ${R.ok}/${R.n}</span></div>
  <div class="rd-qcard"><div class="rd-q">${q.s}</div><div class="rd-qeq">${q.eq}</div></div>
  <div class="rd-opts">${q.opts.map(o=>`<button class="opt rd-o ${q.pick!=null?(o===q.a?'ok':o===q.pick?'no':''):''}" data-ro="${o}" ${q.pick!=null?'disabled':''}><span class="ro">${o}</span></button>`).join('')}</div>
  <div class="fb ${q.pick!=null?(q.pick===q.a?'good':'bad'):''}" id="rdfb">${q.pick!=null?(q.pick===q.a?T('ถูก!','Right!'):T(`ยังไม่ใช่ อ่านว่า ${q.a}`,`Not quite — it's ${q.a}`))+(WORDS[q.s]?` · ${q.s} = ${WORDS[q.s]}`:''):''}</div>
  ${q.pick!=null?`<button class="btn rd-next" id="rd-next">${T('ข้อต่อไป','Next')}</button>`:''}</div>`};

const html=App=>{const {T}=App;
 return `<div class="rd">
    <div class="rd-tabs" role="group"><button class="rd-tab" data-rm="learn" aria-pressed="${R.mode==='learn'}">${T('ผสมคำ','Blend')}</button><button class="rd-tab" data-rm="quiz" aria-pressed="${R.mode==='quiz'}">${T('ทดสอบอ่าน','Read quiz')}</button><button class="rd-tab" data-rm="story" aria-pressed="${R.mode==='story'}">${T('เรื่องสั้น','Stories')}</button></div>
  ${R.mode==='learn'?learnHTML(App):R.mode==='quiz'?quizHTML(App)+`<div class="rd-lab">${T('เลือกสระที่จะฝึก','Practise a vowel')}</div>`+vowelChips(T):storyHTML(App)}
  <p class="rd-note">${T('ตอนนี้ใช้อักษรกลางและอักษรต่ำ เสียงวรรณยุกต์จะเปลี่ยนตามความยาวสระ: สระสั้นกับอักษรกลาง = เสียงเอก (กิ gì) สระสั้นกับอักษรต่ำ = เสียงตรี (มิ mí)','Mid and low class letters only for now. Short vowels change the tone: mid class + short = low tone (กิ gì), low class + short = high tone (มิ mí).')}</p>
 </div>`};

const click=(b,App)=>{const r=click1(b,App);if(r)saveR();return r};
const click1=(b,App)=>{
 if(b.dataset.rv!==undefined){R.v=+b.dataset.rv;R.q=null;App.rerender();if(R.mode==='learn')spell(App,C[R.ci],V[R.v]);return true}
 if(b.dataset.rc!==undefined){R.ci=+b.dataset.rc;App.rerender();spell(App,C[R.ci],V[R.v]);return true}
 if(b.id==='rd-spell'){spell(App,C[R.ci],V[R.v],b);return true}
 if(b.dataset.rm){R.mode=b.dataset.rm;R.q=null;App.rerender();return true}
 if(b.dataset.ro!==undefined){const q=R.q;if(!q||q.pick!=null)return true;q.pick=b.dataset.ro;R.n++;if(q.pick===q.a){R.ok++;App.win(2)}else App.miss();App.rerender();App.say(q.s);return true}
 if(b.dataset.rs!==undefined){R.si=+b.dataset.rs;App.rerender();window.scrollTo({top:0});return true}
 if(b.dataset.rk!==undefined){R.kara=!R.kara;App.rerender();return true}
 if(b.dataset.ren!==undefined){R.ten=!R.ten;App.rerender();return true}
 if(b.dataset.rw){App.say(b.dataset.rw,b);return true}
 if(b.dataset.rl!==undefined){App.say(lineTh(STORIES[R.si].l[+b.dataset.rl][0]),b);return true}
 if(b.id==='rd-stplay'){const id=++spelling;(async()=>{for(const ln of STORIES[R.si].l){if(id!==spelling)return;await App.say(lineTh(ln[0]),b);await wait(400)}})();return true}
 if(b.id==='rd-next'){newQ();App.rerender();return true}
 return false};

window.TEWTHAI_READ={html,click,syl,rom,spellTh,spellRo,V,C,state:R,STORIES,wordRo};
})();
