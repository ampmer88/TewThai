// Collect every Thai line the app can speak, per lesson and per voice (m = ครับ, f = ค่ะ).
//   python3 -m http.server 8765   (in the project folder, in another terminal)
//   node tools/collect-lines.cjs  -> tools/lines.json  { m: {lesson: [text...]}, f: {...} }
// Needs Playwright (npm i -D playwright).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const URL=process.env.URL||'http://localhost:8765/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:900}});
await p.addInitScript(()=>{Object.defineProperty(window,'speechSynthesis',{value:undefined})});
const out={m:{},f:{}};const th=s=>/[฀-๿]/.test(s);
const Q=/(ไหม|มั้ย|ป่ะ|ป่าว|มะ|ไร|ไหน|ไง|เท่าไหร่|ยัง|ล่ะ|หรือ|ทำไม|นะ|เหรอ|\?)\s*$/;
for(const g of ['m','f']){const seen=new Set();
for(let k=0;k<=22;k++){await p.goto(URL);
 await p.evaluate(g=>{document.querySelector('[data-tab="me"]').click();document.getElementById(g==='m'?'tg-m':'tg-f').click()},g);
 await p.evaluate(()=>document.querySelector('[data-tab="study"]').click());
 await p.evaluate(k=>{const b=document.createElement('button');b.dataset.openLesson=k;document.body.appendChild(b);b.click()},k);
 const set=new Set();const n=await p.locator('#steps button').count();
 for(let i=0;i<n;i++){await p.evaluate(i=>document.querySelectorAll('#steps button')[i].click(),i);
  for(let j=0;j<3;j++){if(!await p.locator('[data-dkall]').count())break;await p.locator('[data-dkall]').first().click().catch(()=>{})}
  (await p.$$eval('[data-say]',bs=>bs.map(b=>b.dataset.say))).forEach(s=>set.add(s));}
 const extra=await p.evaluate(k=>{const d=window.TEWTHAI_LESSONS[k];const S=[];(d.RP||[]).forEach(r=>{S.push(r.v);(r.o||[]).forEach(o=>S.push(o[0]))});(d.casual||[]).forEach(c=>{S.push(c.v);S.push(c.m)});(d.PH||[]).forEach(x=>S.push(x.th));(d.spoken||[]).forEach(x=>x&&S.push(x[0]));return S.filter(Boolean)},k);
 extra.forEach(s=>set.add(s.replace('#',(m,i)=>g==='m'?'ครับ':Q.test(s.slice(0,i))?'คะ':'ค่ะ')));
 out[g][k]=[...set].map(s=>s.replace(/\s+/g,' ').trim()).filter(s=>th(s)&&!seen.has(s)&&seen.add(s));}}
fs.writeFileSync(path.join(__dirname,'lines.json'),JSON.stringify(out,null,1));
for(const g of ['m','f']){const a=Object.values(out[g]).flat();console.log(g,a.length,'lines',a.join('').length,'chars')}
await b.close()})();
