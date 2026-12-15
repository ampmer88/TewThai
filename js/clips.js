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
const playOne=src=>new Promise(r=>{const a=new Audio(src);cur=a;a.onended=a.onerror=()=>r();a.play().catch(()=>r())});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// play text with clips; resolves true if handled, false if TTS should be used
// whole recorded lines (tools/make-audio.mjs): audio/lines/<m|f>/<id>.mp3, index in audio/lines/<m|f>.json
const norm=t=>String(t||'').replace(/\s+/g,' ').trim();
const LINES={m:{},f:{}};
['m','f'].forEach(v=>fetch(`audio/lines/${v}.json`).then(r=>r.ok?r.json():{}).then(j=>{LINES[v]=j||{}}).catch(()=>{}));
const lineUrl=(text,male)=>{const v=male?'m':'f',id=LINES[v][norm(text)];return id?`audio/lines/${v}/${id}.mp3`:null};
const play=async(text,male)=>{const lu=lineUrl(text,male);if(lu){const id=++run;if(cur){try{cur.pause()}catch(e){}}await playOne(lu);return true}
 const p=plan(text);if(!p)return false;const id=++run;if(cur){try{cur.pause()}catch(e){}}
 for(let w=0;w<p.length;w++){for(const i of p[w]){if(id!==run)return true;await playOne(url(i,male))}if(w<p.length-1)await wait(180)}return true};
window.TEWTHAI_CLIPS={KEYS,plan,url,play,lineUrl,LINES};
})();
