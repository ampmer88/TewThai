// Lesson 9: เผ็ดไหม แพ้อะไร (spice level, allergies, dietary needs)
(function(){
const PH=[
 {th:'เผ็ดไหม#',ro:'pèt mǎi #',en:'Is it spicy?',t:'gen'},
 {th:'เผ็ดมาก#',ro:'pèt mâak',en:'Very spicy.',t:'gen'},
 {th:'ไม่เผ็ดเลย#',ro:'mâi pèt ləəi',en:'Not spicy at all.',t:'gen'},
 {th:'ไม่ใส่ถั่ว#',ro:'mâi sài tùa',en:"Don't put in peanuts.",t:'gen'},
 {th:'แพ้กุ้ง#',ro:'pɛ́ɛ gûng',en:"I'm allergic to shrimp.",t:'gen'},
 {th:'แพ้อาหารทะเล#',ro:'pɛ́ɛ aa-hǎan tá-lee',en:"I'm allergic to seafood.",t:'gen'},
 {th:'กินเจ#',ro:'gin jee',en:"I eat vegan (Thai 'jay' style).",t:'gen'},
 {th:'กินมังสวิรัติ#',ro:'gin mang-sà-wí-rát',en:'I eat vegetarian.',t:'gen'},
 {th:'ไม่กินหมู#',ro:'mâi gin mǔu',en:"I don't eat pork.",t:'gen'},
 {th:'ใส่เท่านี้พอไหม#',ro:'sài tâo-níi pɔɔ-mǎi #',en:'Is this much okay?',t:'gen'},
 {th:'ขอแยกจาน#',ro:'kɔ̌ɔ yɛ̂ɛk jaan #',en:'Could I get a separate plate?',t:'pol'},
 {th:'แพ้นม#',ro:'pɛ́ɛ nom',en:"I'm allergic to dairy.",t:'gen'},
 {th:'แพ้ถั่ว#',ro:'pɛ́ɛ tùa',en:"I'm allergic to peanuts.",t:'gen'},
 {th:'ไม่ใส่ผงชูรส#',ro:'mâi sài pǒng-chuu-rót',en:'No MSG, please.',t:'gen'},
 {th:'เผ็ดกลางๆ#',ro:'pèt glaang-glaang',en:'Medium spicy.',t:'gen'},
 {th:'กินได้ทุกอย่าง#',ro:'gin dâi túk-yàang',en:'I can eat anything.',t:'gen'}];
const cfg={
 t:['บท 9 เผ็ดไหม แพ้อะไร','Lesson 9: Spicy? Any allergies?'],
 s:['ยูนิต 3 อาหาร · ประมาณ 20 นาที · 16 วลี','Unit 3 Food · about 20 min · 16 phrases'],
 PH,
 RP:[
  {v:'จะสั่งส้มตำใช่ไหมคะ',vr:'jà sàng sôm-dtam châi-mǎi ká',ve:"You'll order papaya salad, right?",me:'Is it spicy?',
   o:[['เผ็ดไหม#','pèt mǎi #',1,'ถูกต้อง ถามก่อนสั่งเสมอ','Right — always ask before you order.'],
      ['แพ้กุ้ง#','pɛ́ɛ gûng',0,'ยังไม่เกี่ยวกับเมนูนี้','Not relevant to this dish yet.']]},
  {v:'เผ็ดมากเลยค่ะ ปรับได้นะคะ',vr:'pèt mâak ləəi kâ, bpràp dâi ná ká',ve:"It's very spicy, but we can adjust it.",me:'Not spicy at all, please.',
   o:[['ไม่เผ็ดเลย#','mâi pèt ləəi',1,'ถูกต้อง บอกระดับที่ต้องการชัดเจน','Right — be clear about the level you want.'],
      ['เผ็ดมาก#','pèt mâak',0,'ตรงข้ามกับสิ่งที่ต้องการ','The opposite of what you want.']]},
  {v:'มีถั่วลิสงโรยหน้าด้วยนะคะ โอเคไหม',vr:'mii tùa-lí-sǒng rooi-nâa dûai ná ká, oo-kee mǎi',ve:'It comes with crushed peanuts on top, is that okay?',me:"Please don't put in peanuts, I'm allergic.",
   o:[['ไม่ใส่ถั่ว#','mâi sài tùa',1,'ถูกต้อง บอกก่อนจะได้ปลอดภัย','Right — say it before it is made, for safety.'],
      ['กินเจ#','gin jee',0,'ไม่เกี่ยวกับถั่ว','Unrelated to the peanut issue.']]},
  {v:'ได้ค่ะ ไม่ใส่ถั่วให้เลย มีแพ้อะไรอีกไหมคะ',vr:'dâi kâ, mâi sài tùa hâi ləəi, mii pɛ́ɛ a-rai ìik mǎi ká',ve:"Sure, no peanuts at all. Any other allergies?",me:"I'm also allergic to shrimp.",
   o:[['แพ้กุ้ง#','pɛ́ɛ gûng',1,'ถูกต้อง บอกต่อให้ครบ','Correct — mention every allergy.'],
      ['ขอแยกจาน#','kɔ̌ɔ yɛ̂ɛk jaan #',0,'คนละเรื่องกับคำถาม','A different request than what was asked.']]},
  {v:'มีแพ้นมหรือแพ้ผงชูรสไหมคะ เผื่อเมนูอื่น',vr:'mii pɛ́ɛ nom rʉ̌ʉ pɛ́ɛ pǒng-chuu-rót mǎi ká, pʉ̀a mee-nuu ʉ̀ʉn',ve:'Any dairy or MSG allergies, in case you order other dishes?',me:"No MSG please, but I can eat dairy fine.",
   o:[['ไม่ใส่ผงชูรส#','mâi sài pǒng-chuu-rót',1,'ถูกต้อง ระบุให้ชัด','Right — be specific about it.'],
      ['แพ้นม#','pɛ́ɛ nom',0,'ขัดกับสิ่งที่ตั้งใจจะบอก','Contradicts what you meant to say.']]},
  {v:'รับทราบค่ะ เดี๋ยวจัดให้ปลอดภัยแน่นอน',vr:'ráp-sâap kâ, dǐao jàt hâi bplɔ̀ɔt-pai nɛ̂ɛ-nɔɔn',ve:"Got it, I'll make sure it's safe for you.",me:'Thank you.',
   o:[['ขอบคุณ#','kɔ̀ɔp-kun #',1,'ปิดบทสนทนาแบบสุภาพ','A polite close.'],
      ['ใส่เท่านี้พอไหม#','sài tâo-níi pɔɔ-mǎi #',0,'บทสนทนาจบแล้ว ไม่ต้องถามต่อ','The exchange is already finished.']]},
  {v:'เดี๋ยวสั่งให้เพื่อนคุณด้วยนะคะ เขาแพ้อะไรไหม',vr:'dǐao sàng hâi pʉ̂an kun dûai ná ká, kǎo pɛ́ɛ a-rai mǎi',ve:"I'll order for your friend too — does he have any allergies?",me:'He can eat anything.',
   o:[['กินได้ทุกอย่าง#','gin dâi túk-yàang',1,'ถูกต้อง','Correct.'],
      ['ขอแยกจาน#','kɔ̌ɔ yɛ̂ɛk jaan #',0,'คนละเรื่องกับคำถามเรื่องแพ้อาหาร','A different request than the allergy question.']]}],
 otherTh:'พนักงานเสิร์ฟ', otherEn:'Server',
 soundPair:{a:{th:'เผ็ด',ro:'pèt',en:'spicy — low tone, quiet final stop'},b:{th:'เพชร',ro:'pét',en:'diamond — high tone'},more:[{a:{th:'ผัด',ro:'pàt',en:'stir-fry — low tone'},b:{th:'พัด',ro:'pát',en:'fan — high tone'}},{a:{th:'ปิด',ro:'bpìt',en:'to close — no puff of air'},b:{th:'ผิด',ro:'pìt',en:'wrong — puff of air'}}],
  titleTh:'เผ็ด หรือ เพชร?',titleEn:'pèt or pét?',shortEn:'pèt / pét',
  introTh:'ฟังวรรณยุกต์ ลมตอนต้นคำ และตัวสะกดเงียบให้ดี',introEn:'Listen for the tone, the puff of air at the start, and the quiet final stop.'},
 speakIdx:[0,4,6],
 real:[
  {th:'เผ็ดสุดๆ',ro:'pèt sùt-sùt',en:'super spicy (casual emphasis, "sùt-sùt" = to the max)',t:'cas'},
  {th:'กินเผ็ดได้',ro:'gin pèt dâi',en:'I can handle spicy food (common thing to say about yourself)',t:'gen'}],
 spoken:[["เผ็ดมั้ย#","pèt mái #"],["เผ็ดจัด#","pèt jàt #"],["ไม่เผ็ดเลยนะ#","mâi pèt ləəi ná #"],["ไม่เอาถั่ว#","mâi ao tùa #"],["แพ้กุ้งอ่ะ#","pɛ́ɛ gûng à #"],["แพ้ซีฟู้ด#","pɛ́ɛ sii-fúut #"],null,["กินแต่ผัก#","gin dtɛ̀ɛ pàk #"],null,["เท่านี้พอมั้ย#","tâo-níi pɔɔ mái #"],["แยกจานให้หน่อย#","yɛ̂ɛk jaan hâi nɔ̀i #"],null,null,["ไม่ใส่ผงชู#","mâi sài pǒng-chuu #"],null,["กินได้หมด#","gin dâi mòt #"]],
 casual:[{"v":"ส้มตำใช่มั้ยคะ","vr":"sôm-dtam châi mái ká","ve":"Som tam, right?","m":"เผ็ดมากมั้ย#","mr":"pèt mâak mái #","me":"Is it very spicy?","n":["\"ไหม\" มักออกเสียงเป็น \"มั้ย\" (เสียงตรี) ในการพูดจริง","\"mǎi\" is usually pronounced \"mái\" (high tone) in real speech."]},{"v":"เผ็ดค่ะ เอาพริกกี่เม็ดดี","vr":"pèt kâ, ao prík gìi mét dii","ve":"It's spicy — how many chilis?","m":"ไม่เอาพริกเลย#","mr":"mâi ao prík ləəi #","me":"No chili at all.","n":["ที่ร้านส้มตำ คนไทยสั่งความเผ็ดเป็น \"จำนวนเม็ดพริก\" เช่น \"พริกเม็ดเดียว\"","At som tam stalls, spice is ordered by number of chilis, e.g. \"prík mét diao\" (one chili)."]},{"v":"ใส่ถั่วนะคะ","vr":"sài tùa ná ká","ve":"It comes with peanuts.","m":"ไม่ใส่ถั่ว# แพ้","mr":"mâi sài tùa # pɛ́ɛ","me":"No peanuts — allergic.","n":["พูดแค่ \"แพ้\" ท้ายประโยคก็เข้าใจ","Just \"pɛ́ɛ\" (allergic) at the end gets the point across."]},{"v":"แพ้อะไรอีกมั้ยคะ","vr":"pɛ́ɛ a-rai ìik mái ká","ve":"Allergic to anything else?","m":"กุ้งด้วย#","mr":"gûng dûai #","me":"Shrimp too.","n":["\"ด้วย\" แปลว่า \"ด้วยเหมือนกัน\" ไม่ต้องพูด \"แพ้\" ซ้ำ","\"dûai\" = \"too\" — no need to repeat \"pɛ́ɛ\"."]},{"v":"นมกับผงชูรสโอเคมั้ยคะ","vr":"nom gàp pǒng-chuu-rót oo-kee mái ká","ve":"Dairy and MSG okay?","m":"นมได้ ไม่เอาผงชูรส#","mr":"nom dâi, mâi ao pǒng-chuu-rót #","me":"Dairy's fine, no MSG.","n":["หลายร้านใส่ผงชูรสเป็นปกติ ถ้าไม่เอาต้องบอกเอง","Many stalls add MSG by default — say so if you don't want it."]},{"v":"ได้ค่ะ จัดให้","vr":"dâi kâ, jàt hâi","ve":"Sure, coming up.","m":"ขอบคุณ#","mr":"kɔ̀ɔp-kun #","me":"Thanks.","n":["\"จัดให้\" แปลว่า \"เดี๋ยวทำให้\" เป็นสำนวนพูดของร้าน","\"jàt hâi\" = \"I'll sort it\" — classic stall-speak."]},{"v":"ของเพื่อนแพ้อะไรมั้ยคะ","vr":"kɔ̌ɔng pʉ̂an pɛ́ɛ a-rai mái ká","ve":"Your friend allergic to anything?","m":"กินได้หมด#","mr":"gin dâi mòt #","me":"He eats everything.","n":["\"ได้หมด\" คือ \"ได้ทุกอย่าง\" แบบพูด","\"dâi mòt\" is the spoken form of \"dâi túk-yàang\"."]}],
 doneTh:'สั่งอาหารแบบปลอดภัยสำเร็จ!',doneEn:'Ordering safely, done!',
 nextTh:'บทหน้า: เครื่องดื่มและร้านกาแฟ',nextEn:'Next: drinks and cafés.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[9]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
