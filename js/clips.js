// TewThai — recorded voice clips (ElevenLabs: Mali = female, Tonce = male) for the Read tab.
// File audio/read/<f|m>/NNN.mp3 holds KEYS[NNN]. A phrase made only of these syllables
// (e.g. "ตา มี ปู", or "บิดา" = บิ + ดา) is played clip by clip; anything else falls back to TTS.
(function(){
const KEYS=["กอ", "ดอ", "ตอ", "บอ", "ปอ", "ออ", "มอ", "นอ", "ลอ", "รอ", "ยอ", "วอ", "งอ", "คอ", "กา", "กิ", "กี", "กุ", "กู", "กือ", "เก", "โก", "ไก", "ดา", "ดิ", "ดี", "ดุ", "ดู", "ดือ", "เด", "โด", "ได", "ตา", "ติ", "ตี", "ตุ", "ตู", "ตือ", "เต", "โต", "ไต", "บา", "บิ", "บี", "บุ", "บู", "บือ", "เบ", "โบ", "ไบ", "ปา", "ปิ", "ปี", "ปุ", "ปู", "ปือ", "เป", "โป", "ไป", "อา", "อิ", "อี", "อุ", "อู", "อือ", "เอ", "โอ", "ไอ", "มา", "มิ", "มี", "มุ", "มู", "มือ", "เม", "โม", "ไม", "นา", "นิ", "นี", "นุ", "นู", "นือ", "เน", "โน", "ไน", "ลา", "ลิ", "ลี", "ลุ", "ลู", "ลือ", "เล", "โล", "ไล", "รา", "ริ", "รี", "รุ", "รู", "รือ", "เร", "โร", "ไร", "ยา", "ยิ", "ยี", "ยุ", "ยู", "ยือ", "เย", "โย", "ไย", "วา", "วิ", "วี", "วุ", "วู", "วือ", "เว", "โว", "ไว", "งา", "งิ", "งี", "งุ", "งู", "งือ", "เง", "โง", "ไง", "คา", "คิ", "คี", "คุ", "คู", "คือ", "เค", "โค", "ไค"];
const IDX={};KEYS.forEach((k,i)=>IDX[k]=i);
// split a word into known syllables (longest match first); null if it can't be done
const parts=w=>{if(!w)return [];for(let n=Math.min(3,w.length);n>0;n--){const h=w.slice(0,n);if(IDX[h]!=null){const r=parts(w.slice(n));if(r)return [IDX[h],...r]}}return null};
// returns [[idx,...] per word] or null
const plan=text=>{const ws=String(text).trim().split(/\s+/);const out=[];for(const w of ws){const p=parts(w.replace(/[-–,.!?]/g,''));if(!p||!p.length)return null;out.push(p)}return out.length?out:null};
const url=(i,male)=>`audio/read/${male?'m':'f'}/${String(i).padStart(3,'0')}.mp3`;
let cur=null,run=0;
// playback speed (1 = as recorded); the app's "Slow voice" setting sets it, pitch stays natural
const rate=()=>window.TEWTHAI_CLIPS&&window.TEWTHAI_CLIPS.rate||1;
const setRate=a=>{a.preservesPitch=a.mozPreservesPitch=a.webkitPreservesPitch=true;a.playbackRate=rate()};
const playOne=src=>new Promise(r=>{const a=new Audio(src);setRate(a);cur=a;a.onended=a.onerror=()=>r();a.play().catch(()=>r())});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// play text with clips; resolves true if handled, false if TTS should be used
// whole recorded lines (tools/make-audio.mjs + tools/build-sprite.py, which joins the clips' MP3 frames so offsets are exact): one audio/lines/<m|f>.mp3
// per voice holding every line back to back, with a timed index audio/lines/<m|f>.sprite.json
// mapping Thai text -> [startSeconds, durationSeconds].
const norm=t=>String(t||'').replace(/\s+/g,' ').trim();
const SPRITE={m:{},f:{}};const SPRITE_EL={m:null,f:null};
['m','f'].forEach(v=>fetch(`audio/lines/${v}.sprite.json`,{cache:'no-store'}).then(r=>r.ok?r.json():{}).then(j=>{SPRITE[v]=j||{}}).catch(()=>{}));
const SPRITE_LISTENER={m:null,f:null};
// The whole mp3 is downloaded into memory first (blob URL): a streamed file can only be sought within
// what has arrived, or not at all where the server ignores range requests, and then every line would
// play from the start of the file. ?v= is the audio's hash from the index, so a cached old mp3 is
// never played against a new index.
const SPRITE_LOAD={m:null,f:null};
const spriteEl=v=>SPRITE_LOAD[v]||(SPRITE_LOAD[v]=(async()=>{
 for(let i=0;i<50&&!SPRITE[v].__v;i++)await wait(100);
 const r=await fetch(`audio/lines/${v}.mp3?v=${SPRITE[v].__v||''}`);if(!r.ok)throw new Error('sprite '+r.status);
 const a=new Audio(URL.createObjectURL(await r.blob()));a.preload='auto';SPRITE_EL[v]=a;return a})().catch(e=>{SPRITE_LOAD[v]=null;throw e}));
const lineSpan=(text,male)=>{const v=male?'m':'f',k=norm(text);return k!=='__v'&&SPRITE[v][k]||null};
const playSprite=(male,start,dur)=>spriteEl(male?'m':'f').then(a=>new Promise(r=>{const v=male?'m':'f';
 if(SPRITE_LISTENER[v])a.removeEventListener('timeupdate',SPRITE_LISTENER[v]);
 let done=false,tmo=null;const stop=()=>{if(done)return;done=true;a.removeEventListener('timeupdate',onTime);clearTimeout(tmo);a.pause();r()};
 const onTime=()=>{if(a.currentTime>=start+dur-0.02)stop()};
 SPRITE_LISTENER[v]=onTime;a.addEventListener('timeupdate',onTime);
 a.currentTime=start;setRate(a);
 // timeupdate fires only ~4x a second, so also stop on a timer started once playback really begins
 a.play().then(()=>{if(!done)tmo=setTimeout(stop,dur*1000/rate()+80)}).catch(stop);}));
// a short piece made only of trained syllables (e.g. a single vocab word like "ดุ" or "มา") plays
// from the per-syllable Read-tab clips, not the whole-app recording: those syllables were each
// recorded and checked on their own, while the whole-app recording spoke many such short words out
// of any sentence context and some came out wrong or hard to hear. Full sentences (no complete
// syllable plan) still use the whole-app recording.
const play=async(text,male)=>{const p=plan(text);
 if(p){const id=++run;if(cur){try{cur.pause()}catch(e){}}
  for(let w=0;w<p.length;w++){for(const i of p[w]){if(id!==run)return true;await playOne(url(i,male))}if(w<p.length-1)await wait(180)}return true}
 const span=lineSpan(text,male);
 if(span){const id=++run;if(cur){try{cur.pause()}catch(e){}}try{await playSprite(male,span[0],span[1]);return true}catch(e){return false}}
 return false};
// start downloading a voice's audio ahead of the first tap (the app calls this for the chosen voice)
const preload=male=>{spriteEl(male?'m':'f').catch(()=>{})};
window.TEWTHAI_CLIPS={KEYS,plan,url,play,lineSpan,SPRITE,rate:1,preload};
})();
