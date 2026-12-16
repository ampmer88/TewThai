// Lesson 11: เช็คบิลและชมอาหาร (checking the bill, splitting, table manners) — Unit 3 closer
(function(){
const PH=[
 {th:'เช็คบิลด้วย#',ro:'chék-bin dûai #',en:'Check, please.',t:'pol'},
 {th:'เก็บเงินด้วย#',ro:'gèp-ngən dûai #',en:'Could I pay, please?',t:'pol'},
 {th:'แยกจ่ายได้ไหม#',ro:'yɛ̂ɛk jàai dâi-mǎi #',en:'Can we split the bill?',t:'gen'},
 {th:'@เลี้ยงเอง#',ro:'@ líang eeng #',en:"It's my treat. (male)",t:'gen'},
 {th:'รับบัตรไหม#',ro:'ráp bàt mǎi #',en:'Do you take card?',t:'gen'},
 {th:'จ่ายเงินสด#',ro:'jàai ngən-sòt',en:'Pay by cash.',t:'gen'},
 {th:'อร่อยมาก#',ro:'a-rɔ̀i mâak',en:'Very delicious.',t:'gen'},
 {th:'อิ่มแล้ว#',ro:'ìm lɛ́ɛo',en:"I'm full.",t:'gen'},
 {th:'ขอกล่องใส่กลับบ้าน#',ro:'kɔ̌ɔ glɔ̀ng sài glàp-bâan #',en:'Could I get a box to take it home?',t:'pol'},
 {th:'ไว้มาอีกนะ#',ro:'wái maa ìik ná #',en:"I'll come back again.",t:'gen'},
 {th:'ให้ทิปไหม#',ro:'hâi típ mǎi #',en:'Should I give a tip?',t:'gen'},
 {th:'ไม่ต้องทอน#',ro:'mâi dtɔ̂ng tɔɔn #',en:'Keep the change.',t:'gen'},
 {th:'ขอใบเสร็จด้วย#',ro:'kɔ̌ɔ bai-sèt dûai #',en:'Could I get a receipt, please?',t:'pol'},
 {th:'จานนี้ชื่ออะไร#',ro:'jaan-níi chʉ̂ʉ a-rai #',en:'What is this dish called?',t:'gen'},
 {th:'จะแนะนำเพื่อนให้มาลอง#',ro:'jà nɛ́-nam pʉ̂an hâi maa lɔɔng',en:"I'll recommend my friends try this.",t:'gen'}];
const cfg={
 t:['บท 11 เช็คบิลและชมอาหาร','Lesson 11: The bill and complimenting the food'],
 s:['ยูนิต 3 อาหาร · บทปิดยูนิต · ประมาณ 20 นาที · 15 วลี','Unit 3 Food · unit closer · about 20 min · 15 phrases'],
 PH,
 RP:[
  {v:'ทานเสร็จแล้วใช่ไหมคะ',vr:'taan sèt lɛ́ɛo châi-mǎi ká',ve:'All finished eating?',me:'Check, please.',
   o:[['เช็คบิลด้วย#','chék-bin dûai #',1,'ถูกต้อง','Correct.'],
      ['อิ่มแล้ว#','ìm lɛ́ɛo',1,'ก็ได้ บอกว่าอิ่มก่อนขอบิลได้เหมือนกัน','Also fine as a lead-in before asking for the check.']]},
  {v:'วันนี้เป็นไงบ้างคะ อร่อยไหม',vr:'wan-níi bpen ngai bâang ká, a-rɔ̀i mǎi',ve:'How was it today? Was it good?',me:'Very delicious!',
   o:[['อร่อยมาก#','a-rɔ̀i mâak',1,'ถูกต้อง คำชมที่ร้านชอบฟัง','Correct — a compliment the staff loves to hear.'],
      ['รับบัตรไหม#','ráp bàt mǎi #',0,'ไม่เกี่ยวกับคำถาม','Unrelated to the question.']]},
  {v:'ทั้งหมด 450 บาทค่ะ จะแยกจ่ายไหมคะ',vr:'táng-mòt sìi-rɔ́ɔi-hâa-sìp bàat kâ, jà yɛ̂ɛk jàai mǎi ká',ve:'That\'s 450 baht total. Want to split it?',me:"It's my treat.",
   o:[['@เลี้ยงเอง#','@ líang eeng #',1,'ถูกต้อง เสนอตัวเลี้ยง','Right — offering to treat.'],
      ['จ่ายเงินสด#','jàai ngən-sòt',0,'ยังไม่ได้ตอบว่าใครจ่าย','Doesn\'t answer who is paying yet.']]},
  {v:'ขอบคุณมากค่ะ รับบัตรหรือเงินสดดีคะ',vr:'kɔ̀ɔp-kun mâak kâ, ráp bàt rʉ̌ʉ ngən-sòt dii ká',ve:'Thank you! Card or cash?',me:'Cash.',
   o:[['จ่ายเงินสด#','jàai ngən-sòt',1,'ถูกต้อง','Correct.'],
      ['แยกจ่ายได้ไหม#','yɛ̂ɛk jàai dâi-mǎi #',0,'เพิ่งตกลงกันไปแล้วว่าคุณเลี้ยง','You just agreed that you are treating.']]},
  {v:'ขอบคุณค่ะ แล้วมาอุดหนุนใหม่นะคะ',vr:'kɔ̀ɔp-kun kâ, lɛ́ɛo maa ùt-nǔn mài ná ká',ve:'Thank you, please come again!',me:"I'll come back again.",
   o:[['ไว้มาอีกนะ#','wái maa ìik ná #',1,'จบมื้อแบบเป็นมิตร','A warm way to close the meal.'],
      ['ขอกล่องใส่กลับบ้าน#','kɔ̌ɔ glɔ̀ng sài glàp-bâan #',0,'เหมาะไว้ใช้ตอนยังไม่ได้จ่ายเงิน ไม่ใช่ตอนนี้','Better said before paying, not at this point.']]},
  {v:'เดี๋ยวหยิบเงินทอนให้นะคะ',vr:'dǐao yìp ngən-tɔɔn hâi ná ká',ve:"I'll get your change for you.",me:'Keep the change.',
   o:[['ไม่ต้องทอน#','mâi dtɔ̂ng tɔɔn #',1,'ถูกต้อง เป็นการให้ทิปแบบสุภาพ','Right — a polite way to leave a tip.'],
      ['ให้ทิปไหม#','hâi típ mǎi #',0,'นี่เป็นคำถาม ไม่ใช่สิ่งที่จะพูดตอนนี้','This is a question, not what to say here.']]},
  {v:'ขอบคุณมากค่ะ ต้องการใบเสร็จไหมคะ',vr:'kɔ̀ɔp-kun mâak kâ, dtɔ̂ng-gaan bai-sèt mǎi ká',ve:'Thank you so much! Would you like a receipt?',me:'Yes, could I get a receipt, please.',
   o:[['ขอใบเสร็จด้วย#','kɔ̌ɔ bai-sèt dûai #',1,'ถูกต้อง','Correct.'],
      ['จานนี้ชื่ออะไร#','jaan-níi chʉ̂ʉ a-rai #',0,'ไม่เกี่ยวกับคำถามเรื่องใบเสร็จ','Unrelated to the receipt question.']]},
  {v:'ยินดีค่ะ หวังว่าจะชอบนะคะ',vr:'yin-dii kâ, wǎng-wâa jà chɔ̂ɔp ná ká',ve:'My pleasure — hope you enjoyed it!',me:"I'll recommend my friends try this.",
   o:[['จะแนะนำเพื่อนให้มาลอง#','jà nɛ́-nam pʉ̂an hâi maa lɔɔng',1,'เป็นคำชมที่ร้านชอบฟังมากที่สุด','A compliment restaurants love most of all.'],
      ['แยกจ่ายได้ไหม#','yɛ̂ɛk jàai dâi-mǎi #',0,'จ่ายเงินเสร็จไปแล้ว','You already finished paying.']]}],
 otherTh:'พนักงานเสิร์ฟ', otherEn:'Server',
 soundPair:{a:{th:'อร่อย',ro:'a-rɔ̀i',en:'delicious — low tone'},b:{th:'อร่าม',ro:'a-ràam',en:'radiant/gleaming — low tone, different vowel'},more:[{a:{th:'ชิม',ro:'chim',en:'to taste — short i'},b:{th:'ชาม',ro:'chaam',en:'bowl — long aa'}},{a:{th:'หมู',ro:'mǔu',en:'pork — uu'},b:{th:'หมา',ro:'mǎa',en:'dog — aa'}}],
  titleTh:'ฟังความยาวสระ: อร่อย',titleEn:'Listen for vowel length: a-rɔ̀i',shortEn:'a-rɔ̀i vowel',
  introTh:'คำคู่นี้ต่างกันที่เสียงสระ ฟังให้ดี',introEn:'Each pair differs in the vowel sound.'},
 speakIdx:[0,3,6],
 real:[
  {th:'เก็บตังค์ด้วย',ro:'gèp-dtang dûai',en:'"dtang" is the casual word for money, instead of ngən',t:'cas'},
  {th:'อร่อยสุดๆ',ro:'a-rɔ̀i sùt-sùt',en:'so so good (casual emphasis)',t:'cas'}],
 spoken:[["เก็บตังค์ด้วย#","gèp dtang dûai #"],["คิดเงินด้วย#","kít ngən dûai #"],["แยกจ่ายได้มั้ย#","yɛ̂ɛk jàai dâi mái #"],["เลี้ยงเอง#","líang eeng #"],["สแกนได้มั้ย#","sà-gɛɛn dâi mái #"],["จ่ายสด#","jàai sòt #"],["อร่อยสุดๆ#","a-rɔ̀i sùt-sùt #"],["อิ่มละ#","ìm lá #"],["ห่อกลับบ้านให้หน่อย#","hɔ̀ɔ glàp bâan hâi nɔ̀i #"],["เดี๋ยวมาอีก#","dǐao maa ìik #"],["ต้องทิปมั้ย#","dtɔ̂ng típ mái #"],null,["เอาใบเสร็จด้วย#","ao bai-sèt dûai #"],["อันนี้ชื่อไร#","an-níi chʉ̂ʉ rai #"],["จะชวนเพื่อนมา#","jà chuan pʉ̂an maa #"]],
 casual:[{"v":"เรียบร้อยมั้ยคะ","vr":"rîap-rɔ́ɔi mái ká","ve":"All done?","m":"เก็บตังค์ด้วย#","mr":"gèp dtang dûai #","me":"Bill, please.","n":["ร้านตามสั่งพูด \"เก็บตังค์\" ส่วน \"เช็คบิล\" ใช้ในร้านอาหารหรือห้าง","At street stalls say \"gèp dtang\"; \"chék-bin\" is for sit-down restaurants and malls."]},{"v":"อร่อยมั้ยคะ","vr":"a-rɔ̀i mái ká","ve":"Was it good?","m":"อร่อยมาก#","mr":"a-rɔ̀i mâak #","me":"Really good."},{"v":"สี่ร้อยห้าสิบค่ะ แยกมั้ยคะ","vr":"sìi-rɔ́ɔi-hâa-sìp kâ, yɛ̂ɛk mái ká","ve":"450. Separate?","m":"ไม่แยก# เลี้ยงเอง","mr":"mâi yɛ̂ɛk # líang eeng","me":"Together, it's on me.","n":["ตัด \"ผม/ฉัน\" ออก \"เลี้ยงเอง\" ก็เข้าใจ","Drop the \"I\" — \"líang eeng\" says it all."]},{"v":"โอนหรือเงินสดคะ","vr":"oon rʉ̌ʉ ngən-sòt ká","ve":"Transfer or cash?","m":"เงินสด#","mr":"ngən-sòt #","me":"Cash.","n":["ร้านไทยถาม \"โอน\" (สแกน QR พร้อมเพย์) มากกว่าถามเรื่องบัตร","Thai shops ask \"oon\" (QR / PromptPay transfer) far more than about cards."]},{"v":"ขอบคุณค่ะ มาใหม่นะคะ","vr":"kɔ̀ɔp-kun kâ, maa mài ná ká","ve":"Thanks, come again!","m":"มาแน่นอน#","mr":"maa nɛ̂ɛ-nɔɔn #","me":"Definitely."},{"v":"แป๊บนะคะ หาเงินทอน","vr":"bpɛ́p ná ká, hǎa ngən-tɔɔn","ve":"One sec, getting change.","m":"ไม่ต้องทอน#","mr":"mâi dtɔ̂ng tɔɔn #","me":"Keep the change.","n":["การทิปในไทยไม่บังคับ ปัดเศษหรือ \"ไม่ต้องทอน\" ก็พอ","Tipping isn't required in Thailand — rounding up or \"keep the change\" is plenty."]},{"v":"เอาใบเสร็จมั้ยคะ","vr":"ao bai-sèt mái ká","ve":"Want the receipt?","m":"เอา#","mr":"ao #","me":"Yes please.","n":["ตอบรับด้วยกริยาเดียวกับที่เขาถาม \"เอา\"","Say yes with the same verb they used: \"ao\"."]},{"v":"แล้วแวะมาอีกนะคะ","vr":"lɛ́ɛo wɛ́ maa ìik ná ká","ve":"Drop by again!","m":"จะชวนเพื่อนมาด้วย#","mr":"jà chuan pʉ̂an maa dûai #","me":"I'll bring friends next time.","n":["\"ชวน...มาด้วย\" เป็นคำชมที่ร้านชอบฟังที่สุด","\"chuan ... maa dûai\" (bring others along) is the compliment shops love most."]}],
 doneTh:'จบยูนิต 3!',doneEn:'Unit 3 complete!',
 doneSubTh:'คุณสั่งอาหาร คุยเรื่องแพ้อาหาร สั่งเครื่องดื่ม และจ่ายบิลได้ครบวงจรแล้ว',doneSubEn:'You can now order food, handle allergies, order drinks, and pay the bill — the full food loop.',
 nextTh:'ยูนิตหน้า: การเดินทาง',nextEn:'Next unit: getting around'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[11]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
