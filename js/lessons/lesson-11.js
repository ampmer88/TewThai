// Lesson 11: เช็คบิลและชมอาหาร (checking the bill, splitting, table manners) — Unit 3 closer
(function(){
const PH=[
 {th:'เช็คบิลด้วย#',ro:'chék-bin dûai #',en:'Check, please.',t:'pol'},
 {th:'เก็บเงินด้วย#',ro:'gèp-ngən dûai #',en:'Could I pay, please?',t:'pol'},
 {th:'แยกจ่ายได้ไหม#',ro:'yɛ̂ɛk jàai dâi-mǎi #',en:'Can we split the bill?',t:'gen'},
 {th:'ผมเลี้ยงเอง#',ro:'pǒm líang eeng #',en:"It's my treat. (male)",t:'gen'},
 {th:'รับบัตรไหม#',ro:'ráp bàt mǎi #',en:'Do you take card?',t:'gen'},
 {th:'จ่ายเงินสด#',ro:'jàai ngən-sòt',en:'Pay by cash.',t:'gen'},
 {th:'อร่อยมาก#',ro:'a-rɔ̀i mâak',en:'Very delicious.',t:'gen'},
 {th:'อิ่มแล้ว#',ro:'ìm lɛ́ɛo',en:"I'm full.",t:'gen'},
 {th:'ขอกล่องใส่กลับบ้าน#',ro:'kɔ̌ɔ glɔ̀ng sài glàp-bâan #',en:'Could I get a box to take it home?',t:'pol'},
 {th:'ไว้มาอีกนะ#',ro:'wái maa ìik ná #',en:"I'll come back again.",t:'gen'}];
const cfg={
 t:['บท 11 เช็คบิลและชมอาหาร','Lesson 11: The bill and complimenting the food'],
 s:['ยูนิต 3 อาหาร · บทปิดยูนิต · ประมาณ 15 นาที · 10 วลี','Unit 3 Food · unit closer · about 15 min · 10 phrases'],
 PH,
 RP:[
  {v:'ทานเสร็จแล้วใช่ไหมคะ',vr:'taan sèt lɛ́ɛo châi-mǎi ká',ve:'All finished eating?',me:'Check, please.',
   o:[['เช็คบิลด้วย#','chék-bin dûai #',1,'ถูกต้อง','Correct.'],
      ['อิ่มแล้ว#','ìm lɛ́ɛo',1,'ก็ได้ บอกว่าอิ่มก่อนขอบิลได้เหมือนกัน','Also fine as a lead-in before asking for the check.']]},
  {v:'วันนี้เป็นไงบ้างคะ อร่อยไหม',vr:'wan-níi bpen ngai bâang ká, a-rɔ̀i mǎi',ve:'How was it today? Was it good?',me:'Very delicious!',
   o:[['อร่อยมาก#','a-rɔ̀i mâak',1,'ถูกต้อง คำชมที่ร้านชอบฟัง','Correct — a compliment the staff loves to hear.'],
      ['รับบัตรไหม#','ráp bàt mǎi #',0,'ไม่เกี่ยวกับคำถาม','Unrelated to the question.']]},
  {v:'ทั้งหมด 450 บาทค่ะ จะแยกจ่ายไหมคะ',vr:'táng-mòt sìi-rɔ́ɔi-hâa-sìp bàat kâ, jà yɛ̂ɛk jàai mǎi ká',ve:'That\'s 450 baht total. Want to split it?',me:"It's my treat.",
   o:[['ผมเลี้ยงเอง#','pǒm líang eeng #',1,'ถูกต้อง เสนอตัวเลี้ยง','Right — offering to treat.'],
      ['จ่ายเงินสด#','jàai ngən-sòt',0,'ยังไม่ได้ตอบว่าใครจ่าย','Doesn\'t answer who is paying yet.']]},
  {v:'ขอบคุณมากค่ะ รับบัตรหรือเงินสดดีคะ',vr:'kɔ̀ɔp-kun mâak kâ, ráp bàt rʉ̌ʉ ngən-sòt dii ká',ve:'Thank you! Card or cash?',me:'Cash.',
   o:[['จ่ายเงินสด#','jàai ngən-sòt',1,'ถูกต้อง','Correct.'],
      ['แยกจ่ายได้ไหม#','yɛ̂ɛk jàai dâi-mǎi #',0,'เพิ่งตกลงกันไปแล้วว่าคุณเลี้ยง','You just agreed that you are treating.']]},
  {v:'ขอบคุณค่ะ แล้วมาอุดหนุนใหม่นะคะ',vr:'kɔ̀ɔp-kun kâ, lɛ́ɛo maa ùt-nǔn mài ná ká',ve:'Thank you, please come again!',me:"I'll come back again.",
   o:[['ไว้มาอีกนะ#','wái maa ìik ná #',1,'จบมื้อแบบเป็นมิตร','A warm way to close the meal.'],
      ['ขอกล่องใส่กลับบ้าน#','kɔ̌ɔ glɔ̀ng sài glàp-bâan #',0,'เหมาะไว้ใช้ตอนยังไม่ได้จ่ายเงิน ไม่ใช่ตอนนี้','Better said before paying, not at this point.']]}],
 otherTh:'พนักงานเสิร์ฟ', otherEn:'Server',
 soundPair:{a:{th:'อร่อย',ro:'a-rɔ̀i',en:'delicious — low tone'},b:{th:'อร่าม',ro:'a-ràam',en:'radiant/gleaming — low tone, different vowel'},
  titleTh:'ฟังความยาวสระ: อร่อย',titleEn:'Listen for vowel length: a-rɔ̀i',shortEn:'a-rɔ̀i vowel',
  introTh:'คำชมที่ใช้บ่อยที่สุดคำหนึ่ง ควรออกเสียงให้คล่อง',introEn:'One of the most common compliments — worth making fluent.'},
 speakIdx:[0,3,6],
 real:[
  {th:'เก็บตังค์ด้วย',ro:'gèp-dtang dûai',en:'"dtang" is the casual word for money, instead of ngən',t:'cas'},
  {th:'อร่อยสุดๆ',ro:'a-rɔ̀i sùt-sùt',en:'so so good (casual emphasis)',t:'cas'}],
 doneTh:'จบยูนิต 3!',doneEn:'Unit 3 complete!',
 doneSubTh:'คุณสั่งอาหาร คุยเรื่องแพ้อาหาร สั่งเครื่องดื่ม และจ่ายบิลได้ครบวงจรแล้ว',doneSubEn:'You can now order food, handle allergies, order drinks, and pay the bill — the full food loop.',
 nextTh:'จบ 12 บทแรกแล้ว! ยูนิต 4 การเดินทาง กำลังจะตามมา',nextEn:'All 12 first lessons done! Unit 4 — getting around — is coming next.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[11]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
