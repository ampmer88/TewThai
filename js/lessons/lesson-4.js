// Lesson 4: ไม่เข้าใจ พูดช้าๆ ได้ไหม (survival phrases when you miss what they said) — Unit 1 closer
(function(){
const PH=[
 {th:'ไม่เข้าใจ#',ro:'mâi kâo-jai #',en:"I don't understand.",t:'gen'},
 {th:'พูดช้าๆ ได้ไหม#',ro:'pûut cháa-cháa dâi-mǎi #',en:'Can you speak slowly?',t:'pol'},
 {th:'พูดอีกครั้งได้ไหม#',ro:'pûut ìik kráng dâi-mǎi #',en:'Can you say that again?',t:'pol'},
 {th:'พูดภาษาอังกฤษได้ไหม#',ro:'pûut paa-sǎa ang-grìt dâi-mǎi #',en:'Can you speak English?',t:'pol'},
 {th:'ขอโทษ ฟังไม่ทัน#',ro:'kɔ̌ɔ-tôot fang mâi tan #',en:"Sorry, I couldn't keep up.",t:'pol'},
 {th:'...ภาษาไทยเรียกว่าอะไร#',ro:'... paa-sǎa tai rîak wâa a-rai #',en:'What do you call ... in Thai?',t:'gen'},
 {th:'เขียนให้ดูได้ไหม#',ro:'kǐan hâi duu dâi-mǎi #',en:'Can you write it down for me?',t:'pol'},
 {th:'เข้าใจแล้ว#',ro:'kâo-jai lɛ́ɛo #',en:'Now I understand.',t:'gen'},
 {th:'รู้คำนี้#',ro:'rúu kam níi #',en:'I know this word.',t:'gen'},
 {th:'ไม่รู้คำนี้#',ro:'mâi rúu kam níi #',en:"I don't know this word.",t:'gen'},
 {th:'หมายความว่าอะไร#',ro:'mǎai-kwaam wâa a-rai #',en:'What does it mean?',t:'gen'},
 {th:'พูดช้าลงอีกนิดได้ไหม#',ro:'pûut cháa long ìik nít dâi-mǎi #',en:'Can you slow down a little more?',t:'pol'},
 {th:'ขอคิดก่อน#',ro:'kɔ̌ɔ kít gɔ̀n #',en:'Let me think for a moment.',t:'pol'},
 {th:'พูดภาษาไทยได้นิดเดียว#',ro:'pûut paa-sǎa tai dâi nít-diao #',en:'I can only speak a tiny bit of Thai.',t:'gen'}];
const cfg={
 t:['บท 4 ไม่เข้าใจ พูดช้าๆ ได้ไหม','Lesson 4: I don\'t understand, can you repeat?'],
 s:['ยูนิต 1 ทักทาย · บทปิดยูนิต · ประมาณ 20 นาที · 14 วลี','Unit 1 Greetings · unit closer · about 20 min · 14 phrases'],
 PH,
 RP:[
  {v:'เอ่อ... แล้วก็... จานนี้ใส่พริกเยอะหน่อยนะคะ อ้อ แล้วก็...',vr:'ə̀ə... lɛ́ɛo-gɔ̂ ... jaan-níi sài prík yə́ mâak ná ká',ve:'(speaks fast, half to herself)',me:"Sorry, I didn't catch that.",
   o:[['ขอโทษ ฟังไม่ทัน#','kɔ̌ɔ-tôot fang mâi tan #',1,'ถูกต้อง เริ่มจากขอโทษก่อน','Right — open with a polite apology.'],
      ['รู้คำนี้#','rúu kam níi #',0,'ยังไม่ได้บอกว่าฟังไม่ทัน','Does not say you missed it yet.']]},
  {v:'อ๋อ ได้ค่ะ พูดช้าๆ นะคะ',vr:'ɔ̌ɔ dâi kâ, pûut cháa-cháa ná ká',ve:"Oh okay, I'll speak slowly.",me:'Can you say that again, please?',
   o:[['พูดอีกครั้งได้ไหม#','pûut ìik kráng dâi-mǎi #',1,'ถูกต้อง','Correct.'],
      ['เขียนให้ดูได้ไหม#','kǐan hâi duu dâi-mǎi #',1,'ก็ได้ ถ้าอยากเห็นตัวหนังสือแทน','Also fine, if you'+"'"+'d rather see it written.']]},
  {v:'แม่บ้านพูดชื่ออาหารไทยคำหนึ่งที่คุณไม่รู้จัก',vr:'(she says a Thai food word you don\'t know)',ve:'(she says a Thai food word you don\'t know)',me:'What do you call this in Thai?',
   o:[['...ภาษาไทยเรียกว่าอะไร#','... paa-sǎa tai rîak wâa a-rai #',1,'ถูกต้อง ใช้ถามชื่อสิ่งของได้ทุกอย่าง','Right — use this to ask the name of anything.'],
      ['ไม่รู้คำนี้#','mâi rúu kam níi #',1,'ก็บอกได้เหมือนกัน ก่อนจะถามต่อ','Also fine, as an opener before you ask.']]},
  {v:'(อธิบายซ้ำช้าๆ อีกครั้ง)',vr:'(explains again, slowly)',ve:'(explains again, slowly)',me:'Ah, now I understand.',
   o:[['เข้าใจแล้ว#','kâo-jai lɛ́ɛo #',1,'ถูกต้อง ปิดจบได้ดี','Correct — nice way to close the loop.'],
      ['ไม่เข้าใจ#','mâi kâo-jai #',0,'ตรงข้ามกับสิ่งที่เกิดขึ้นจริง','The opposite of what just happened.']]},
  {v:'เข้าใจละเนอะ เก่งนะคะ',vr:'kâo-jai lá nə́ gèng ná ká',ve:'You got it — well done!',me:'Thank you.',
   o:[['ขอบคุณ#','kɔ̀ɔp-kun #',1,'ปิดบทสนทนาแบบสุภาพ','A polite close.'],
      ['ไม่รู้คำนี้#','mâi rúu kam níi #',0,'ไม่เกี่ยวกับสิ่งที่เพิ่งพูด','Unrelated to what was just said.']]},
  {v:'คำว่า "เผ็ด" รู้ไหมคะ หมายความว่าอะไร',vr:'kam wâa pèt rúu-mǎi ká, mǎai-kwaam wâa a-rai',ve:'Do you know the word "pèt"? What does it mean?',me:'I know this word — it means spicy.',
   o:[['รู้คำนี้#','rúu kam níi #',1,'ถูกต้อง ตอบว่ารู้คำนี้ก่อน','Right — confirm you know it first.'],
      ['พูดภาษาไทยได้นิดเดียว#','pûut paa-sǎa tai dâi nít-diao #',0,'ยังไม่ตอบคำถามเรื่องความหมาย','Does not answer what the word means yet.']]},
  {v:'แล้วคำว่า "อร่อยสุดๆ" ล่ะคะ รู้ไหม',vr:'lɛ́ɛo kam wâa a-rɔ̀i sùt-sùt lâ ká, rúu-mǎi',ve:'And "a-rɔ̀i sùt-sùt"? Do you know that one?',me:"I don't know this word. What does it mean?",
   o:[['ไม่รู้คำนี้#','mâi rúu kam níi #',1,'ถูกต้อง บอกตามตรงว่าไม่รู้ก่อน','Right — be upfront that you don\'t know it.'],
      ['เข้าใจแล้ว#','kâo-jai lɛ́ɛo #',0,'ยังไม่ได้ยินคำอธิบายเลย','You haven\'t heard the explanation yet.']]},
  {v:'แปลว่า "อร่อยมากๆ" ค่ะ เป็นสำนวนพูดกันเฉยๆ',vr:'bplɛɛ wâa a-rɔ̀i mâak-mâak kâ, bpen sǎm-nuan pûut gan chěei-chěei',ve:'It means "really delicious" — just a casual expression.',me:'Can you slow down a little more?',
   o:[['พูดช้าลงอีกนิดได้ไหม#','pûut cháa long ìik nít dâi-mǎi #',1,'ถูกต้อง ขอให้พูดช้าลงอีก','Right — ask for a bit more slowness.'],
      ['หมายความว่าอะไร#','mǎai-kwaam wâa a-rai #',0,'เธออธิบายความหมายไปแล้ว','She already explained the meaning.']]}],
 otherTh:'แม่บ้าน', otherEn:'Housekeeper',
 soundPair:{a:{th:'ช้า',ro:'cháa',en:'slow — high tone'},b:{th:'ชา',ro:'chaa',en:'tea — mid tone'},more:[{a:{th:'ไม่',ro:'mâi',en:'not — falling tone'},b:{th:'ไหม',ro:'mǎi',en:'question word — rising tone'}},{a:{th:'ใหม่',ro:'mài',en:'new — low tone'},b:{th:'ไม้',ro:'máai',en:'wood — high tone'}}],
  titleTh:'ช้า หรือ ชา?',titleEn:'cháa or chaa?',shortEn:'cháa / chaa',
  introTh:'คำเดียวกันเกือบหมด ต่างแค่วรรณยุกต์',introEn:'Almost the same word — only the tone differs.'},
 speakIdx:[0,1,2],
 real:[
  {th:'พูดไรอ่ะ ไม่ทันเลย',ro:'pûut rai à mâi tan ləəi',en:'what did you say, I totally missed it (very casual)',t:'cas'},
  {th:'เดี๋ยวๆ พูดอีกทีสิ',ro:'dǐao-dǐao pûut ìik tii sì',en:'wait wait, say it again (casual, to friends)',t:'cas'}],
 spoken:[["ไม่เข้าใจอ่ะ#","mâi kâo-jai à #"],["ช้าๆ หน่อย#","cháa-cháa nɔ̀i #"],["อีกทีได้มั้ย#","ìik tii dâi mái #"],["พูดอังกฤษได้มั้ย#","pûut ang-grìt dâi mái #"],["ห๊ะ? อะไรนะ#","há? a-rai ná #"],["...ภาษาไทยเรียกไร#","... paa-sǎa tai rîak rai #"],["เขียนให้ดูหน่อย#","kǐan hâi duu nɔ̀i #"],["อ๋อ เข้าใจละ#","ɔ̌ɔ kâo-jai lá #"],["รู้#","rúu #"],["ไม่รู้อ่ะ#","mâi rúu à #"],["แปลว่าไร#","bplɛɛ wâa rai #"],["ช้าอีกนิด#","cháa ìik nít #"],["แป๊บนึง คิดก่อน#","bpɛ́p nʉng kít gɔ̀n #"],["ได้นิดเดียว#","dâi nít-diao #"]],
 casual:[{"v":"(พูดเร็วๆ ปนกัน)","vr":"(talks fast)","ve":"(talks fast)","m":"ห๊ะ? อะไรนะ#","mr":"há? a-rai ná #","me":"Huh? What was that?","n":["\"ห๊ะ?\" หรือ \"อะไรนะ\" คือสิ่งที่คนไทยพูดจริงเวลาฟังไม่ทัน สั้นกว่า \"ขอโทษ ฟังไม่ทัน\" มาก","\"há?\" or \"a-rai ná\" is what Thais really say when they miss something — much shorter than the textbook line."]},{"v":"อ๋อ ได้ๆ พูดช้าๆ เนอะ","vr":"ɔ̌ɔ dâi-dâi, pûut cháa-cháa nə́","ve":"Oh sure, I'll go slow.","m":"อีกทีได้มั้ย#","mr":"ìik tii dâi mái #","me":"Once more?","n":["\"อีกที\" คือ \"อีกครั้ง\" แบบพูด และ \"ไหม\" มักออกเสียงเป็น \"มั้ย\"","\"ìik tii\" is the spoken \"ìik kráng\" (again), and \"mǎi\" is usually said \"mái\"."]},{"v":"(พูดชื่ออาหารที่คุณไม่รู้จัก)","vr":"(says a food word you don't know)","ve":"(says a food word you don't know)","m":"อันนี้เรียกว่าไร#","mr":"an-níi rîak wâa rai #","me":"What's this called?","n":["ชี้แล้วพูด \"อันนี้\" ง่ายกว่าพูดชื่อของ","Point and say \"an-níi\" (this one) — easier than naming the thing."]},{"v":"(อธิบายอีกรอบ ช้าๆ)","vr":"(explains again slowly)","ve":"(explains again slowly)","m":"อ๋อ เก็ทละ#","mr":"ɔ̌ɔ gét lá #","me":"Oh, got it.","n":["\"เก็ท\" ยืมมาจาก \"get\" ใช้กันเยอะในหมู่คนรุ่นใหม่ ส่วน \"อ๋อ\" คือ \"อ๋อ เข้าใจแล้ว\"","\"gét\" (from English \"get\") is common among younger people. \"ɔ̌ɔ\" = \"ah, I see\"."]},{"v":"เก่งนี่","vr":"gèng nîi","ve":"Smart, aren't you!","m":"ขอบคุณ#","mr":"kɔ̀ɔp-kun #","me":"Thanks."},{"v":"คำว่า เผ็ด รู้ป่ะ","vr":"kam wâa pèt rúu bpà","ve":"Know the word \"pèt\"?","m":"รู้ แปลว่าเผ็ด#","mr":"rúu, bplɛɛ wâa pèt #","me":"Yes, it means spicy.","n":["ตอบสั้นๆ ว่า \"รู้\" แล้วบอกความหมายต่อได้เลย","Just say \"rúu\" (I know) and give the meaning."]},{"v":"แล้ว อร่อยสุดๆ ล่ะ","vr":"lɛ́ɛo a-rɔ̀i sùt-sùt lâ","ve":"And \"a-rɔ̀i sùt-sùt\"?","m":"ไม่รู้อ่ะ แปลว่าไร#","mr":"mâi rúu à, bplɛɛ wâa rai #","me":"No idea, what's it mean?","n":["\"แปลว่าไร\" ใช้บ่อยกว่า \"หมายความว่าอะไร\"","\"bplɛɛ wâa rai\" (what does it translate to) is more common than \"mǎai-kwaam wâa a-rai\"."]},{"v":"อร่อยมากๆ ไง","vr":"a-rɔ̀i mâak-mâak ngai","ve":"It means really tasty!","m":"อ๋อ โอเค#","mr":"ɔ̌ɔ oo-kee #","me":"Ah, okay.","n":["\"ไง\" ท้ายประโยคแปลประมาณ \"ก็...นั่นแหละ\" ฟังเป็นกันเอง","\"ngai\" at the end means roughly \"that's what it is!\" — friendly."]}],
 doneTh:'จบยูนิต 1!',doneEn:'Unit 1 complete!',
 doneSubTh:'คุณรับมือกับตอนฟังไม่ทันได้แล้ว นี่คือทักษะที่ใช้ได้ทุกบทต่อจากนี้',doneSubEn:'You can now handle not catching what someone said — useful in every lesson from here on.',
 nextTh:'ยูนิตหน้า: ตัวเลข เวลา และนัดหมาย',nextEn:'Next unit: numbers, time, and making plans.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[4]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
