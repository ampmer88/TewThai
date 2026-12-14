// Lesson 10: เครื่องดื่มและคาเฟ่ (drinks, cafés: sweetness, ice, dine-in/takeaway)
(function(){
const PH=[
 {th:'ขอกาแฟเย็นหนึ่งแก้ว#',ro:'kɔ̌ɔ gaa-fɛɛ yen nʉ̀ng gɛ̂ɛo #',en:'One iced coffee, please.',t:'pol'},
 {th:'หวานน้อย#',ro:'wǎan nɔ́ɔi',en:'Less sweet.',t:'gen'},
 {th:'หวานปกติ#',ro:'wǎan bpòk-gà-dtì',en:'Normal sweetness.',t:'gen'},
 {th:'ไม่ใส่น้ำตาล#',ro:'mâi sài nám-dtaan',en:'No sugar.',t:'gen'},
 {th:'ไม่ใส่น้ำแข็ง#',ro:'mâi sài nám-kɛ̌ng',en:'No ice.',t:'gen'},
 {th:'ร้อนหรือเย็น#',ro:'rɔ́ɔn rʉ̌ʉ yen #',en:'Hot or cold?',t:'gen'},
 {th:'เอาเย็น#',ro:'ao yen',en:"I'll have it iced.",t:'gen'},
 {th:'กินที่นี่หรือกลับบ้าน#',ro:'gin tîi-nîi rʉ̌ʉ glàp-bâan #',en:'For here or to go?',t:'gen'},
 {th:'กลับบ้าน#',ro:'glàp-bâan',en:'To go.',t:'gen'},
 {th:'มีไวไฟไหม#',ro:'mii wai-fai mǎi #',en:'Is there wifi?',t:'gen'},
 {th:'รหัสไวไฟอะไร#',ro:'rá-hàt wai-fai a-rai #',en:"What's the wifi password?",t:'gen'}];
const cfg={
 t:['บท 10 เครื่องดื่มและคาเฟ่','Lesson 10: Drinks and cafés'],
 s:['ยูนิต 3 อาหาร · ประมาณ 15 นาที · 11 วลี','Unit 3 Food · about 15 min · 11 phrases'],
 PH,
 RP:[
  {v:'รับเครื่องดื่มอะไรดีคะ',vr:'ráp krʉ̂ang-dʉ̀ʉm a-rai dii ká',ve:'What would you like to drink?',me:'One iced coffee, please.',
   o:[['ขอกาแฟเย็นหนึ่งแก้ว#','kɔ̌ɔ gaa-fɛɛ yen nʉ̀ng gɛ̂ɛo #',1,'ถูกต้อง สั่งชัดเจน','Right — a clear order.'],
      ['มีไวไฟไหม#','mii wai-fai mǎi #',0,'คนละเรื่องกับเครื่องดื่ม','Unrelated to the drink order.']]},
  {v:'หวานปกติไหมคะ',vr:'wǎan bpòk-gà-dtì mǎi ká',ve:'Normal sweetness?',me:'Less sweet, please.',
   o:[['หวานน้อย#','wǎan nɔ́ɔi',1,'ถูกต้อง','Correct.'],
      ['ไม่ใส่น้ำแข็ง#','mâi sài nám-kɛ̌ng',0,'ตอบเรื่องน้ำแข็ง ไม่ใช่ความหวาน','Answers about ice, not sweetness.']]},
  {v:'ร้อนหรือเย็นคะ',vr:'rɔ́ɔn rʉ̌ʉ yen ká',ve:'Hot or cold?',me:"I'll have it iced.",
   o:[['เอาเย็น#','ao yen',1,'ถูกต้อง','Correct.'],
      ['กลับบ้าน#','glàp-bâan',0,'ตอบคำถามอื่น','Answers a different question.']]},
  {v:'ทานที่นี่หรือกลับบ้านคะ',vr:'taan tîi-nîi rʉ̌ʉ glàp-bâan ká',ve:'For here or to go?',me:'To go.',
   o:[['กลับบ้าน#','glàp-bâan',1,'ถูกต้อง','Correct.'],
      ['หวานปกติ#','wǎan bpòk-gà-dtì',0,'ตอบไปแล้วตอนสั่งเครื่องดื่ม','Already answered earlier in the order.']]},
  {v:'เชิญนั่งได้เลยค่ะ เดี๋ยวเสิร์ฟให้',vr:'chəən nâng dâi ləəi kâ, dǐao sə̀ət hâi',ve:'Please take a seat, I\'ll bring it over.',me:"Is there wifi? What's the password?",
   o:[['มีไวไฟไหม#','mii wai-fai mǎi #',1,'ถามได้เลยเมื่อจะนั่งทำงาน','A fine thing to ask once you are settling in.'],
      ['ไม่ใส่น้ำตาล#','mâi sài nám-dtaan',0,'สั่งเครื่องดื่มจบไปแล้ว','The drink order is already finished.']]}],
 otherTh:'บาริสต้า', otherEn:'Barista',
 soundPair:{a:{th:'เย็น',ro:'yen',en:'cold / evening — mid tone'},b:{th:'เย็บ',ro:'yép',en:'to sew — high tone'},
  titleTh:'เย็น หรือ เย็บ?',titleEn:'yen or yép?',shortEn:'yen / yép',
  introTh:'เสียงสั้นๆ ที่คล้ายกันมาก ฟังวรรณยุกต์และตัวสะกดให้ดี',introEn:'Very similar sounding — listen for both tone and ending.'},
 speakIdx:[0,1,7],
 real:[
  {th:'เอาแก้วเดิม',ro:'ao gɛ̂ɛo dəəm',en:'the usual (literally "same cup", said by regulars)',t:'cas'},
  {th:'หวานน้อยสุดได้มะ',ro:'wǎan nɔ́ɔi sùt dâi má',en:'can it be as not-sweet as possible (casual)',t:'cas'}],
 doneTh:'สั่งเครื่องดื่มสำเร็จ!',doneEn:'Drink order complete!',
 nextTh:'บทหน้า: เช็คบิลและชมอาหาร',nextEn:'Next: paying the bill and complimenting the food.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[10]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
