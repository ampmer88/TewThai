// Lesson 8: ordering at a food stall (ร้านตามสั่ง)
(function(){
const PH=[
 {th:'ขอดูเมนูหน่อย#',ro:'kɔ̌ɔ duu mee-nuu nɔ̀i #',en:'Could I see the menu, please?',thx:'ขอดูเมนูหน่อย',t:'pol'},
 {th:'เอาผัดกะเพราหมูหนึ่งจาน#',ro:'ao pàt-gà-prao mǔu nʉ̀ng jaan #',en:'One plate of pork basil stir-fry.',thx:'สั่งอาหาร 1 จาน',t:'gen'},
 {th:'ไก่',ro:'gài',en:'chicken',thx:'ไก่ (ไม่มีลมพ่น)',t:'gen'},
 {th:'ไข่ดาว',ro:'kài-daao',en:'fried egg',thx:'ไข่ (มีลมพ่น)',t:'gen'},
 {th:'ใส่ไข่ดาวด้วย#',ro:'sài kài-daao dûai #',en:'With a fried egg too.',thx:'ขอเพิ่มไข่ดาว',t:'gen'},
 {th:'ไม่เผ็ด#',ro:'mâi pèt #',en:'Not spicy.',thx:'ไม่เอาเผ็ด',t:'gen'},
 {th:'เผ็ดนิดหน่อย#',ro:'pèt nít-nɔ̀i #',en:'A little spicy.',thx:'เผ็ดนิดเดียว',t:'gen'},
 {th:'กินที่นี่#',ro:'gin tîi-nîi #',en:'To eat here.',thx:'ทานที่ร้าน',t:'gen'},
 {th:'ใส่กล่อง#',ro:'sài glɔ̀ng #',en:'To take away (in a box).',thx:'กลับบ้าน',t:'gen'},
 {th:'น้ำเปล่าหนึ่งขวด#',ro:'náam-bplào nʉ̀ng kùat #',en:'One bottle of water.',thx:'น้ำเปล่า 1 ขวด',t:'gen'},
 {th:'ทั้งหมดเท่าไหร่#',ro:'táng-mòt tâo-rài #',en:'How much altogether?',thx:'ถามราคารวม',t:'gen'},
 {th:'ขอบคุณ#',ro:'kɔ̀ɔp-kun #',en:'Thank you.',thx:'ขอบคุณ',t:'pol'},
 {th:'ไม่ใส่ผัก#',ro:'mâi sài pàk #',en:"No vegetables, please.",thx:'ไม่เอาผัก',t:'gen'},
 {th:'ขอน้ำแข็งเพิ่ม#',ro:'kɔ̌ɔ nám-kɛ̌ng pə̂əm #',en:'More ice, please.',thx:'ขอน้ำแข็งเพิ่ม',t:'pol'},
 {th:'เดี๋ยวมารับ#',ro:'dǐao maa ráp #',en:"I'll come back to pick it up.",thx:'เดี๋ยวมารับ',t:'gen'},
 {th:'รอนานไหม#',ro:'rɔɔ naan mǎi #',en:'Will it take long?',thx:'รอนานไหม',t:'gen'},
 {th:'อร่อยมาก#',ro:'a-rɔ̀i mâak',en:'Very delicious.',thx:'อร่อยมาก',t:'gen'}];
const MENU=[
 ['ส้มตำ','sôm-dtam','papaya salad','จาน','jaan','plate'],
 ['ต้มยำกุ้ง','dtôm-yam-gûng','spicy shrimp soup','ชาม','chaam','bowl'],
 ['ข้าวไข่เจียว','kâao-kài-jiao','rice with Thai omelette','จาน','jaan','plate'],
 ['ข้าวมันไก่','kâao-man-gài','chicken rice','จาน','jaan','plate'],
 ['ก๋วยเตี๋ยว','gǔai-dtǐao','noodle soup','ชาม','chaam','bowl'],
 ['ผัดไทย','pàt-tai','pad thai','จาน','jaan','plate'],
 ['ข้าวผัด','kâao-pàt','fried rice','จาน','jaan','plate'],
 ['แกงเขียวหวาน','gɛɛng-kǐao-wǎan','green curry','ถ้วย','tûai','small bowl'],
 ['หมูปิ้ง','mǔu-bpîng','grilled pork skewer','ไม้','máai','stick'],
 ['ข้าวเหนียวมะม่วง','kâao-nǐao-má-mûang','mango sticky rice','จาน','jaan','plate']];
const RP=[
 {v:'รับอะไรดีคะ',vr:'ráp a-rai dii ká',ve:'What would you like?',me:'One plate of pork basil stir-fry, please.',
  o:[['เอาผัดกะเพราหมูหนึ่งจาน#','ao pàt-gà-prao mǔu nʉ̀ng jaan #',1,'ถูกต้อง สั่งชัดเจนและสุภาพ','Right: clear and polite.'],
     ['ไม่เผ็ด#','mâi pèt #',0,'ยังไม่ได้บอกว่าจะกินอะไรเลย','You have not ordered a dish yet.']]},
 {v:'ใส่ไข่ดาวไหมคะ',vr:'sài kài-daao mǎi ká',ve:'Do you want a fried egg on it?',me:'Yes, add it.',
  o:[['ใส่#','sài #',1,'ใช่ ตอบด้วยคำกริยาซ้ำ แบบคนไทยตอบ','Yes: Thai answers by repeating the verb.'],
     ['ใส่ไก่#','sài gài #',0,'ระวัง ไก่ gài = chicken ส่วนไข่ kài = egg','Careful: gài is chicken, kài is egg.']]},
 {v:'เผ็ดไหมคะ',vr:'pèt mǎi ká',ve:'Spicy?',me:'A little spicy.',
  o:[['เผ็ดนิดหน่อย#','pèt nít-nɔ̀i #',1,'ดี ร้านจะใส่พริกน้อยลง','Good: they will go easy on the chili.'],
     ['เผ็ดไหม#','pèt mǎi #',0,'นี่คือคำถาม ไม่ใช่คำตอบ','That is the question, not an answer.']]},
 {v:'กินที่นี่หรือใส่กล่องคะ',vr:'gin tîi-nîi rʉ̌ʉ sài glɔ̀ng ká',ve:'Eat here or take away?',me:'To eat here.',
  o:[['กินที่นี่#','gin tîi-nîi #',1,'ถูกต้อง','Correct.'],['ใส่กล่อง#','sài glɔ̀ng #',1,'ถูกต้องเหมือนกัน ได้กลับบ้าน','Also fine: take-away.']]},
 {v:'รอสักสองสามนาทีนะคะ รอนานไหม',vr:'rɔɔ sàk sɔ̌ɔng-sǎam naa-tii ná ká, rɔɔ naan mǎi',ve:'Give me a couple of minutes — will that be too long?',me:'Not long at all, no worries.',
  o:[['ไม่เป็นไร#','mâi-bpen-rai #',1,'ถูกต้อง ตอบแบบสบายๆ','Right — an easygoing reply.'],['เดี๋ยวมารับ#','dǐao maa ráp #',1,'ก็ได้ ถ้าอยากไปทำธุระระหว่างรอ','Also fine, if you want to run an errand while you wait.']]},
 {v:'เสร็จแล้วค่ะ อร่อยไหมคะวันนี้',vr:'sèt lɛ́ɛo kâ, a-rɔ̀i mǎi ká wan-níi',ve:"It's ready! How is it today?",me:'Very delicious!',
  o:[['อร่อยมาก#','a-rɔ̀i mâak',1,'ถูกต้อง คำชมที่แม่ค้าชอบฟัง','Right — a compliment every vendor loves.'],['รอนานไหม#','rɔɔ naan mǎi #',0,'นี่เป็นคำถาม ไม่ใช่คำตอบ','That is a question, not an answer.']]},
 {v:'หกสิบบาทค่ะ',vr:'hòk-sìp bàat kâ',ve:'Sixty baht.',me:'Thank you.',
  o:[['ขอบคุณ#','kɔ̀ɔp-kun #',1,'จบมื้อแบบสุภาพ ได้ XP เต็ม','Polite finish. Full XP.'],['เท่าไหร่#','tâo-rài #',0,'แม่ค้าเพิ่งบอกราคาไปแล้ว 60 บาท','She just told you: 60 baht.']]}];
const SPOKEN=[["มีเมนูมั้ย#","mii mee-nuu mái #"],["กะเพราหมูจานนึง#","gà-prao mǔu jaan nʉng #"],null,null,["ไข่ดาวด้วย#","kài-daao dûai #"],["ไม่เอาเผ็ด#","mâi ao pèt #"],["เผ็ดน้อย#","pèt nɔ́ɔi #"],["กินนี่#","gin nîi #"],["ใส่ถุง#","sài tǔng #"],["น้ำเปล่าขวดนึง#","náam-bplào kùat nʉng #"],["เท่าไหร่#","tâo-rài #"],null,["ไม่เอาผัก#","mâi ao pàk #"],["น้ำแข็งเพิ่ม#","nám-kɛ̌ng pə̂əm #"],["เดี๋ยวมาเอา#","dǐao maa ao #"],["นานมั้ย#","naan mái #"],["อร่อยอ่ะ#","a-rɔ̀i à #"]];
const CASUAL=[{"v":"เอาไรคะ","vr":"ao rai ká","ve":"What'll it be?","m":"กะเพราหมูจานนึง#","mr":"gà-prao mǔu jaan nʉng #","me":"One pork basil.","n":["แม่ค้าพูด \"เอาไร\" แทน \"รับอะไรดี\" ส่วนลูกค้าตัด \"ผัด\" และ \"เอา\" ทิ้ง","Vendors say \"ao rai\" instead of \"ráp a-rai dii\"; customers drop \"pàt\" and \"ao\"."]},{"v":"ไข่ดาวมั้ย","vr":"kài-daao mái","ve":"Fried egg?","m":"ใส่#","mr":"sài #","me":"Yes."},{"v":"เผ็ดมั้ย","vr":"pèt mái","ve":"Spicy?","m":"เผ็ดน้อย#","mr":"pèt nɔ́ɔi #","me":"Mild.","n":["\"เผ็ดน้อย\" ใช้บ่อยกว่า \"เผ็ดนิดหน่อย\"","\"pèt nɔ́ɔi\" is used more than \"pèt nít-nɔ̀i\"."]},{"v":"กินนี่หรือใส่ถุง","vr":"gin nîi rʉ̌ʉ sài tǔng","ve":"Eat here or bag it?","m":"ใส่ถุง#","mr":"sài tǔng #","me":"To go.","n":["ร้านข้างทางพูด \"ใส่ถุง\" (ถุงพลาสติก) บ่อยกว่า \"ใส่กล่อง\"","Street stalls say \"sài tǔng\" (in a bag) more than \"sài glɔ̀ng\"."]},{"v":"รอแป๊บนะ","vr":"rɔɔ bpɛ́p ná","ve":"Wait a sec.","m":"ได้#","mr":"dâi #","me":"Sure."},{"v":"ได้แล้วจ้า","vr":"dâi lɛ́ɛo jâa","ve":"Here you go!","m":"ขอบคุณ#","mr":"kɔ̀ɔp-kun #","me":"Thanks.","n":["\"จ้า\" คือหางเสียงที่แม่ค้าใช้บ่อย ฟังเป็นกันเองและอบอุ่น","\"jâa\" is a warm, friendly particle vendors use a lot."]},{"v":"หกสิบจ้า","vr":"hòk-sìp jâa","ve":"Sixty.","m":"โอนได้มั้ย#","mr":"oon dâi mái #","me":"Can I transfer?","n":["ร้านข้างทางเกือบทุกร้านมี QR ให้สแกนโอน","Almost every street stall has a QR code for transfers."]}];
const STEPS=window.TEWTHAI_STANDARD_STEPS;

function views(App){
 const {T,P,PR,fill,fillr,tag,pb,w,S,$}=App;
 const V=[
 ()=>`<h2>${T('แบบสุภาพ: ใช้ได้กับทุกคน','Polite version: safe with anyone')}</h2>
  <p class="lead">${T('บทสนทนาเดียวกัน แต่พูดเต็มประโยคแบบสุภาพ ใช้ได้ทุกร้าน ทุกคน ถ้าไม่แน่ใจว่าจะพูดแบบไหน ใช้แบบนี้ไว้ก่อน','The same order in full, polite sentences. Works at any shop, with anyone. When in doubt, use this one.')}</p>
  <div class="row"><button class="btn" id="playall">${T('▶ เล่นบทสนทนา','▶ Play conversation')}</button></div>
  ${window.TEWTHAI_CHAT_DECK(App,'pol',window.TEWTHAI_RP_EX(RP),'แม่ค้า','Vendor')}`,
 ()=>`<h2>${T(`วลีหลัก ${PH.length} วลี`,`${PH.length} key phrases + bonus dishes`)}</h2><p class="lead">${window.TEWTHAI_PHRASE_LEAD(T)}</p>
  ${window.TEWTHAI_PHRASE_DECK(App,PH,SPOKEN)}
  <h3 style="margin-top:22px">${T('โบนัส: เมนูยอดฮิต','Bonus: popular dishes')}</h3>
  <p class="lead">${T('ใช้รูปเดียวกันสั่งได้ทุกเมนู: เอา + ชื่ออาหาร + หนึ่ง + ลักษณนาม กดเพื่อฟังทั้งประโยค','Same pattern for any dish: ao + dish + nʉ̀ng + counter word. Tap to hear the full order.')}</p>
  <p class="lead sm">${T('สังเกตลักษณนาม: จาน = plate, ชาม = bowl, ไม้ = stick ส่วนนี้ไว้ฟังให้คุ้นหู ไม่บังคับเข้าคลังทบทวน','Note the counter word: jaan = plate, chaam = bowl, máai = stick. Listen-only: these do not go into your daily review.')}</p>
  ${MENU.map(m=>{const o=`เอา${m[0]}หนึ่ง${m[3]}${P()}`;return `<div class="ph">${pb(o)}<div class="th">${m[0]} <span class="en">· ${m[2]}</span></div><div class="ro">${m[1]}</div><div class="en">${T('สั่ง','Order')}: ${o} · ao ${m[1]} nʉ̀ng ${m[4]} ${PR()} <span class="sm">(1 ${m[5]})</span></div></div>`}).join('')}
  <p class="note">${T('ป้าย: สุภาพ = ใช้กับทุกคน · ทั่วไป = ใช้ได้ในร้านทั่วไป · กันเอง = เพื่อนหรือคนคุ้นเคย · ระวัง = อย่าใช้กับคนไม่สนิท','Tags: Polite = anyone · Everyday = fine in shops · Casual = friends · Careful = not with strangers')}</p>`,
 ()=>{const p=S.pair,SP=window.TEWTHAI_LESSONS[8].soundPair,D=(p.cur&&p.cur.pair)||p.last||SP;return `<h2>${T('มีลม หรือ ไม่มีลม?','Puff of air or not?')}</h2>
  <p class="lead">${T('สองคำนี้ต่างกันแค่ "ลมที่พ่นออกจากปาก" ตอนเริ่มพูด','The only difference is a puff of air at the start.')}</p>
  <ul class="how"><li><b>ไข่ kài</b> ${T('มีลมพ่นออกมาชัดๆ เหมือน k ในคำว่า <i>key</i>','strong puff of air, like the k in <i>key</i>')}</li>
  <li><b>ไก่ gài</b> ${T('ไม่มีลมพ่นออกมา เหมือน k ในคำว่า <i>sky</i> (แม้คาราโอเกะเขียน g แต่ไม่ใช่ g ในภาษาอังกฤษ)','no puff, like the k in <i>sky</i> (written g, but not an English g)')}</li></ul>
  <p class="lead">${T('ลองเอามือไว้หน้าปาก พูด ไข่ แล้วจะรู้สึกลมโดนมือ พูด ไก่ แล้วแทบไม่รู้สึก จากนั้นกดฟังแล้วเลือกคำที่ได้ยิน','Hold your hand in front of your mouth: you feel air on kài, almost none on gài. Then listen and pick what you hear.')}</p>
  ${window.TEWTHAI_PAIR_STATUS(App)}
  ${S.pair.n>=window.TEWTHAI_PAIR_N?'':`<div class="big popts">${[D.a,D.b].map(x=>`<button class="opt" data-pair="${x.th}"><div class="th">${x.th}</div><div class="ro">${x.ro}</div><div class="en">${x.en}</div></button>`).join('')}</div>`}
  <div class="fb" id="pairfb"></div>
  `},
 ()=>`<h2>${T('พูดตาม','Say it yourself')}</h2><p class="lead">${T('ฟังต้นฉบับ แล้วกดไมค์พูดตาม','Listen, then tap the mic and say it.')}</p>
  ${[1,4,5].map(i=>{const p=PH[i];return `<div class="ph">${pb(fill(p.th))}<div class="th">${fill(p.th)}</div><div class="ro">${fillr(p.ro)}</div><div class="row"><button class="btn mic" data-mic="${i}">${T('● พูด','● Speak')}</button><span class="heard" id="h${i}"></span></div></div>`}).join('')}
  <p class="note">${T('ในแอปจริงจะอัดเสียงแล้วเปิดเทียบกับเสียงเจ้าของภาษา หน้านี้ใช้การแปลงเสียงเป็นข้อความ และใช้ได้เฉพาะบางเบราว์เซอร์','The real app records you and plays it beside a native speaker. This uses speech-to-text instead, which only works in some browsers.')}</p>`,
 ()=>{const r=RP[Math.min(S.rp,RP.length-1)],MC=window.TEWTHAI_LESSONS[8];if(S.rpFail)return window.TEWTHAI_MOOD_FAIL(App,MC);if(S.rp>=RP.length)return window.TEWTHAI_MOOD_END(App,MC,RP);if(S.rp>=RP.length)return `<h2>${T('สั่งสำเร็จ!','Order complete!')}</h2><p class="lead">${T('คุณสั่งกะเพราหมูไข่ดาว ได้อาหารแล้ว','You got your basil pork with a fried egg.')}</p><button class="btn sec" id="rpreset">${T('เล่นอีกครั้ง','Play again')}</button>`;
  return `<h2>${T('บทสนทนาจำลอง','Role-play')} ${S.rp+1}/${RP.length}</h2><p class="lead">${T('คุณคือลูกค้า เลือกสิ่งที่จะพูด','You are the customer. Choose what to say.')}</p>${window.TEWTHAI_MOOD_BAR(App,MC,r)}
  <div class="chat"><div class="msg"><div class="who">${T('แม่ค้า','Vendor')} ${pb(r.v).replace('class="play"','class="play" style="width:36px;height:36px;display:inline-grid;vertical-align:middle"')}</div><div class="th">${r.v}</div><div class="ro">${r.vr}</div><div class="en sm">${r.ve}</div></div></div>
  <div class="big">${r.o.map((o,i)=>`<button class="opt" data-rp="${i}"><div class="th">${fill(o[0])}</div><div class="ro">${fillr(o[1])}</div></button>`).join('')}</div><div class="fb" id="rpfb"></div>`},
 ()=>`<h2>${T('คนไทยพูดจริงๆ ว่า','What Thais actually say')}</h2><p class="lead">${T('เริ่มจากเสียงที่ได้ยินจริงที่ร้านตามสั่ง แม่ค้าพูดเร็วและสั้นกว่าในตำรามาก ฟังให้คุ้นหูก่อน ยังไม่ต้องเข้าใจทุกคำ ลองจับว่าลูกค้าสั่งอะไร','Start with what you actually hear at a food stall: much faster and shorter than the textbook. Just get used to it — what did the customer order?')}</p>
  <p class="note">${T('ภาษาแบบนี้ใช้ได้ที่ร้านข้างทางทั่วไป ขั้นถัดไปจะเป็นแบบสุภาพที่ใช้ได้กับทุกคน','This style is normal at street stalls. Next step: the polite version that works with anyone.')}</p>
  ${window.TEWTHAI_CASUAL_CHAT(App,CASUAL,'แม่ค้า','Vendor')}
  <h3 style="margin-top:22px">${T('คำพูดจริงที่ควรรู้','Real-talk words to know')}</h3>
  <div class="real"><div class="th">กะเพราหมูไข่ดาวจานนึง${P()}</div><div class="ro">gà-prao mǔu kài-daao jaan-nʉng ${PR()}</div><div class="en">${T('"จานนึง" คือ "หนึ่งจาน" แบบพูดเร็ว และตัดคำว่า "ผัด" กับ "เอา" ทิ้ง','"jaan-nʉng" is a fast "one plate"; "pàt" and "ao" get dropped.')}</div>${tag('gen')}</div>
  <div class="real"><div class="th">ป้า เอากะเพราไก่ไม่เผ็ด</div><div class="ro">bpâa, ao gà-prao gài mâi pèt</div><div class="en">${T('เรียกแม่ค้าวัยแม่ว่า "ป้า" เรียกคนวัยใกล้กันว่า "พี่"','Call an older vendor "bpâa" (auntie); someone near your age "pîi".')}</div>${tag('cas')}</div>
  <h3 style="margin-top:18px">${T('ทดสอบ: คนขายอายุราวแม่คุณ ควรเรียกว่าอะไร','Quick check: the vendor is your mum\'s age. What do you call her?')}</h3>
  <div class="big"><button class="opt" data-pol="0"><div class="th">ป้า</div><div class="ro">bpâa</div></button><button class="opt" data-pol="1"><div class="th">พี่</div><div class="ro">pîi</div></button><button class="opt" data-pol="2"><div class="th">แก</div><div class="ro">gɛɛ</div>${tag('warn')}</button></div><div class="fb" id="polfb"></div>`,
 ()=>App.endHTML({titleTh:'จบบท 8!',titleEn:'Ordering at a food stall — done!',
  extra:`<p class="end-line">📚 ${T(`${PH.length} วลีเข้าคลังทบทวนแล้ว`,`${PH.length} phrases added to your review`)}${S.pair.n?` · 👂 ${T('แยก ไก่/ไข่','gài / kài')} ${Math.round(S.pair.ok/S.pair.n*100)}%`:''}</p>`,
  nextTh:'พรุ่งนี้แอปจะเรียกวลีที่ยังไม่แม่นมาทบทวนก่อน แล้วไปต่อบท 9 "เผ็ดไหม แพ้อะไร"',nextEn:'Tomorrow, review comes first, then Lesson 9: "Spicy? Any allergies?"'}),
 ()=>window.TEWTHAI_BUILD_VIEW(App,PH,8)];
 return [V[1],V[5],V[0],V[2],V[3],V[7],V[4],V[6]];
}

window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[8]={
 t:['บท 8 สั่งที่ร้านตามสั่ง','Lesson 8: Ordering at a food stall'],
 s:['ยูนิต 3 อาหาร · ประมาณ 20 นาที · 17 วลี','Unit 3 Food · about 20 min · 17 phrases'],
 steps:STEPS, makeViews:views, PH, RP, otherTh:'แม่ค้า', otherEn:'Vendor', doneTh:'สั่งสำเร็จ!', doneEn:'Order complete!', doneSubTh:'คุณสั่งกะเพราหมูไข่ดาว ได้อาหารแล้ว', doneSubEn:'You got your basil pork with a fried egg.', MENU, casual:CASUAL, spoken:SPOKEN,
 soundPair:{a:{th:'ไก่',ro:'gài',en:'chicken — no puff of air'},b:{th:'ไข่',ro:'kài',en:'egg — puff of air'},more:[{a:{th:'ป่า',ro:'bpàa',en:'forest — no puff of air'},b:{th:'ผ้า',ro:'pâa',en:'cloth — puff of air'}},{a:{th:'ตา',ro:'dtaa',en:'eye — no puff of air'},b:{th:'ทา',ro:'taa',en:'to paint on — puff of air'}}]},
 realQuiz:{opts:[
  ['ป้า','bpâa',1,'ถูก "ป้า" เหมาะกับคนวัยแม่','Right: "bpâa" fits someone your mum\'s age'],
  ['พี่','pîi',1,'ได้ "พี่" ฟังดูเป็นมิตรและไม่ทำให้รู้สึกแก่ หลายคนชอบ','Also fine: "pîi" is friendly and flattering'],
  ['แก','gɛɛ',0,'ระวัง "แก" ใช้กับเพื่อนสนิท ถ้าพูดกับคนแปลกหน้าจะฟังหยาบ','Careful: "gɛɛ" is for close friends; rude to a stranger']]}
};
})();
