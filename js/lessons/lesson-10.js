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
 {th:'รหัสไวไฟอะไร#',ro:'rá-hàt wai-fai a-rai #',en:"What's the wifi password?",t:'gen'},
 {th:'ขอชาเย็นหนึ่งแก้ว#',ro:'kɔ̌ɔ chaa-yen nʉ̀ng gɛ̂ɛo #',en:'One Thai iced tea, please.',t:'pol'},
 {th:'ใส่นมได้ไหม#',ro:'sài nom dâi-mǎi #',en:'Can you add milk?',t:'gen'},
 {th:'ไม่ใส่ครีมเทียม#',ro:'mâi sài kriim-tiam',en:'No creamer.',t:'gen'},
 {th:'มีปลั๊กไฟไหม#',ro:'mii bplák-fai mǎi #',en:'Is there a power outlet?',t:'gen'},
 {th:'นั่งตรงนี้ได้ไหม#',ro:'nâng dtrong-níi dâi-mǎi #',en:'Can I sit here?',t:'pol'}];
const cfg={
 t:['บท 10 เครื่องดื่มและคาเฟ่','Lesson 10: Drinks and cafés'],
 s:['ยูนิต 3 อาหาร · ประมาณ 20 นาที · 16 วลี','Unit 3 Food · about 20 min · 16 phrases'],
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
      ['ไม่ใส่น้ำตาล#','mâi sài nám-dtaan',0,'สั่งเครื่องดื่มจบไปแล้ว','The drink order is already finished.']]},
  {v:'รหัสคือ cafe1234 ค่ะ มีปลั๊กไฟตรงมุมนั้นด้วยนะคะ',vr:'rá-hàt kʉʉ cafe1234 kâ, mii bplák-fai dtrong mum nán dûai ná ká',ve:'The password is cafe1234. There\'s also an outlet in that corner.',me:'Can I sit there then?',
   o:[['นั่งตรงนี้ได้ไหม#','nâng dtrong-níi dâi-mǎi #',1,'ถูกต้อง ถามก่อนย้ายที่นั่ง','Right — ask before moving seats.'],
      ['ใส่นมได้ไหม#','sài nom dâi-mǎi #',0,'ไม่เกี่ยวกับที่นั่ง','Unrelated to the seating question.']]},
  {v:'สักครู่นะคะ เดี๋ยวแวะมาถามอีกรอบว่าอยากสั่งเพิ่มไหม',vr:'sàk-krúu ná ká, dǐao wɛ́ maa tǎam ìik rɔ̂p wâa yàak sàng pə̂əm-mǎi',ve:"I'll check back in a bit to see if you'd like to order more.",me:'One Thai iced tea, please — no creamer.',
   o:[['ขอชาเย็นหนึ่งแก้ว ไม่ใส่ครีมเทียม#','kɔ̌ɔ chaa-yen nʉ̀ng gɛ̂ɛo, mâi sài kriim-tiam',1,'ถูกต้อง สั่งเพิ่มพร้อมระบุความต้องการ','Right — order more and specify your preference.'],
      ['รหัสไวไฟอะไร#','rá-hàt wai-fai a-rai #',0,'ถามไปแล้วก่อนหน้านี้','You already asked this earlier.']]}],
 otherTh:'บาริสต้า', otherEn:'Barista',
 soundPair:{a:{th:'เย็น',ro:'yen',en:'cold / evening — mid tone'},b:{th:'เย็บ',ro:'yép',en:'to sew — high tone'},more:[{a:{th:'บ้าน',ro:'bâan',en:'house — ends in n'},b:{th:'บ้าง',ro:'bâang',en:'some — ends in ng'}},{a:{th:'ขาย',ro:'kǎai',en:'to sell — ends in i'},b:{th:'ขาว',ro:'kǎao',en:'white — ends in o'}}],
  titleTh:'เย็น หรือ เย็บ?',titleEn:'yen or yép?',shortEn:'yen / yép',
  introTh:'เสียงสั้นๆ ที่คล้ายกันมาก ฟังวรรณยุกต์และตัวสะกดให้ดี',introEn:'Very similar sounding — listen for both tone and ending.'},
 speakIdx:[0,1,7],
 real:[
  {th:'เอาแก้วเดิม',ro:'ao gɛ̂ɛo dəəm',en:'the usual (literally "same cup", said by regulars)',t:'cas'},
  {th:'หวานน้อยสุดได้มั้ย',ro:'wǎan nɔ́ɔi sùt dâi mái',en:'can it be as not-sweet as possible (casual)',t:'cas'}],
 spoken:[["กาแฟเย็นแก้วนึง#","gaa-fɛɛ yen gɛ̂ɛo nʉng #"],null,null,["ไม่หวาน#","mâi wǎan #"],["ไม่เอาน้ำแข็ง#","mâi ao nám-kɛ̌ng #"],null,["เย็น#","yen #"],["ทานนี่หรือกลับบ้าน#","taan nîi rʉ̌ʉ glàp bâan #"],["ใส่แก้วกลับบ้าน#","sài gɛ̂ɛo glàp bâan #"],["มีไวไฟมั้ย#","mii wai-fai mái #"],["ไวไฟรหัสไร#","wai-fai rá-hàt rai #"],["ชาเย็นแก้วนึง#","chaa-yen gɛ̂ɛo nʉng #"],["ใส่นมได้มั้ย#","sài nom dâi mái #"],["ไม่ใส่ครีม#","mâi sài kriim #"],["มีปลั๊กมั้ย#","mii bplák mái #"],["นั่งตรงนี้ได้มั้ย#","nâng dtrong-níi dâi mái #"]],
 casual:[{"v":"รับอะไรดีคะ","vr":"ráp a-rai dii ká","ve":"What can I get you?","m":"อเมริกาโน่เย็นแก้วนึง#","mr":"a-mee-ri-gaa-nôo yen gɛ̂ɛo nʉng #","me":"One iced americano.","n":["ไม่ต้องขึ้นต้นด้วย \"ขอ\" ก็ได้ และ \"หนึ่งแก้ว\" พูดว่า \"แก้วนึง\"","You can skip \"kɔ̌ɔ\", and \"nʉ̀ng gɛ̂ɛo\" is said \"gɛ̂ɛo nʉng\"."]},{"v":"หวานปกติมั้ยคะ","vr":"wǎan bpòk-gà-dtì mái ká","ve":"Regular sweet?","m":"หวานน้อย#","mr":"wǎan nɔ́ɔi #","me":"Less sweet.","n":["เครื่องดื่มไทยหวานมากโดยปกติ คนไทยเองก็สั่ง \"หวานน้อย\" กันเยอะ","Thai drinks are very sweet by default — plenty of Thais order \"wǎan nɔ́ɔi\" too."]},{"v":"เย็นใช่มั้ยคะ","vr":"yen châi mái ká","ve":"Iced, right?","m":"เย็น#","mr":"yen #","me":"Iced."},{"v":"ทานนี่หรือกลับบ้านคะ","vr":"taan nîi rʉ̌ʉ glàp bâan ká","ve":"Here or to go?","m":"ใส่แก้วกลับบ้าน#","mr":"sài gɛ̂ɛo glàp bâan #","me":"Takeaway cup.","n":["\"ที่นี่\" มักเหลือแค่ \"นี่\"","\"tîi-nîi\" often shrinks to just \"nîi\"."]},{"v":"นั่งก่อนเลยค่ะ เดี๋ยวไปเสิร์ฟ","vr":"nâng gɔ̀n ləəi kâ, dǐao bpai sə̀ət","ve":"Have a seat, I'll bring it.","m":"ไวไฟรหัสไร#","mr":"wai-fai rá-hàt rai #","me":"What's the wifi password?","n":["ถามรวบเป็นประโยคเดียวได้ ไม่ต้องถามก่อนว่ามีไหม","Ask it in one go — no need to first ask if there is wifi."]},{"v":"อยู่บนโต๊ะค่ะ ปลั๊กอยู่ตรงมุม","vr":"yùu bon dtó kâ, bplák yùu dtrong mum","ve":"It's on the table. Plugs are in the corner.","m":"นั่งตรงนั้นได้มั้ย#","mr":"nâng dtrong nán dâi mái #","me":"Can I sit over there?","n":["คาเฟ่ไทยหลายร้านแปะรหัสไวไฟไว้บนโต๊ะหรือที่เคาน์เตอร์","Many Thai cafés stick the wifi password on the table or counter."]},{"v":"รับอะไรเพิ่มมั้ยคะ","vr":"ráp a-rai pə̂əm mái ká","ve":"Anything else?","m":"ชาเย็นอีกแก้ว# ไม่ใส่ครีม","mr":"chaa-yen ìik gɛ̂ɛo # mâi sài kriim","me":"Another Thai iced tea, no creamer.","n":["\"ครีมเทียม\" มักเหลือแค่ \"ครีม\"","\"kriim-tiam\" usually just becomes \"kriim\"."]}],
 doneTh:'สั่งเครื่องดื่มสำเร็จ!',doneEn:'Drink order complete!',
 nextTh:'บทหน้า: เช็คบิลและชมอาหาร',nextEn:'Next: paying the bill and complimenting the food.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[10]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
