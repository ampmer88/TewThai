// Lesson 7: ชอบ อยาก ไม่เอา (likes, wants, polite refusals) — Unit 2 closer
(function(){
const PH=[
 {th:'ชอบ#',ro:'chɔ̂ɔp',en:'I like it.',t:'gen'},
 {th:'ไม่ชอบ#',ro:'mâi chɔ̂ɔp',en:"I don't like it.",t:'gen'},
 {th:'อยากไป#',ro:'yàak bpai',en:'I want to go.',t:'gen'},
 {th:'อยากกิน#',ro:'yàak gin',en:'I want to eat.',t:'gen'},
 {th:'ไม่เอา ขอบคุณ#',ro:'mâi ao, kɔ̀ɔp-kun #',en:'No thanks.',t:'pol'},
 {th:'เอา#',ro:'ao',en:"I'll take it. / Yes please.",t:'gen'},
 {th:'สนใจ#',ro:'sǒn-jai',en:"I'm interested.",t:'gen'},
 {th:'ไม่สนใจเท่าไหร่#',ro:'mâi sǒn-jai tâo-rài #',en:"I'm not that interested.",t:'gen'},
 {th:'แล้วแต่คุณ#',ro:'lɛ́ɛo-dtɛ̀ɛ kun #',en:"It's up to you.",t:'gen'},
 {th:'ไปเที่ยวด้วยกันไหม#',ro:'bpai tîao dûai-gan mǎi #',en:'Want to go hang out together?',t:'gen'},
 {th:'ชอบมากกว่า#',ro:'chɔ̂ɔp mâak-gwàa',en:'I like this one more.',t:'gen'},
 {th:'อยากลอง#',ro:'yàak lɔɔng',en:'I want to try it.',t:'gen'},
 {th:'ไม่อยากทำ#',ro:'mâi yàak tam',en:"I don't want to do it.",t:'gen'},
 {th:'คิดว่าไง#',ro:'kít wâa ngai #',en:'What do you think?',t:'gen'}];
const cfg={
 t:['บท 7 ชอบ อยาก ไม่เอา','Lesson 7: Likes, wants, no thanks'],
 s:['ยูนิต 2 ชีวิตประจำวัน · บทปิดยูนิต · ประมาณ 20 นาที · 14 วลี','Unit 2 Daily life · unit closer · about 20 min · 14 phrases'],
 PH,
 RP:[
  {v:'เสาร์นี้ว่างไหม อยากชวนไปเที่ยวทะเล',vr:'sǎo-níi wâang-mǎi, yàak chuan bpai tîao tá-lee',ve:'Free this Saturday? Want to invite you to the beach.',me:'I want to go!',
   o:[['อยากไป#','yàak bpai',1,'ถูกต้อง ตอบรับด้วยความอยาก','Right — confirm with "want to".'],
      ['ไม่สนใจเท่าไหร่#','mâi sǒn-jai tâo-rài #',0,'นี่คือการปฏิเสธ ไม่ตรงกับสิ่งที่จะตอบ','This is a decline, not what we want here.']]},
  {v:'ชอบทะเลไหม',vr:'chɔ̂ɔp tá-lee mǎi',ve:'Do you like the beach?',me:'I like it.',
   o:[['ชอบ#','chɔ̂ɔp',1,'ถูกต้อง สั้นและตรงไปตรงมา','Correct — short and direct.'],
      ['ไม่ชอบ#','mâi chɔ̂ɔp',0,'ตรงข้ามกับความรู้สึกจริง','The opposite of how you feel.']]},
  {v:'ระหว่างทางแวะกินส้มตำกันไหม',vr:'rá-wàang taang wɛ́ dûai gin sôm-dtam gan mǎi',ve:'Want to stop for papaya salad on the way?',me:'I want to eat it.',
   o:[['อยากกิน#','yàak gin',1,'ถูกต้อง','Correct.'],
      ['แล้วแต่คุณ#','lɛ́ɛo-dtɛ̀ɛ kun #',1,'ก็ได้ ถ้าไม่ได้มีความเห็นชัดเจน','Also fine, if you genuinely don\'t mind.']]},
  {v:'เผ็ดได้ไหม จะได้ใส่พริกเยอะๆ',vr:'pèt dâi-mǎi, jà-dâi sài prík yə́-yə́',ve:'Can you handle spicy? So I can add lots of chili.',me:'No thanks — not too spicy for me.',
   o:[['ไม่เอา ขอบคุณ#','mâi ao, kɔ̀ɔp-kun #',1,'ปฏิเสธแบบสุภาพ','A polite way to decline.'],
      ['สนใจ#','sǒn-jai',0,'ไม่เกี่ยวกับคำถามเรื่องความเผ็ด','Does not answer the spice question.']]},
  {v:'งั้นสั่งแบบไม่เผ็ดให้ แล้วเจอกันเสาร์นี้นะ',vr:'ngán sàng bɛ̀ɛp mâi pèt hâi, lɛ́ɛo jəə gan sǎo-níi ná',ve:'Okay, I\'ll order it mild then. See you Saturday!',me:'Want to hang out together then.',
   o:[['ไปเที่ยวด้วยกันไหม#','bpai tîao dûai-gan mǎi #',1,'เป็นการตอบรับนัดแบบอบอุ่น','A warm way to confirm the plan.'],
      ['ไม่สนใจเท่าไหร่#','mâi sǒn-jai tâo-rài #',0,'ขัดกับสิ่งที่คุยกันมาทั้งบท','Contradicts the whole conversation so far.']]},
  {v:'อ้อ มีร้านใหม่เปิดแถวทะเลด้วยนะ อยากลองไหม',vr:'ɔ̂ɔ mii ráan-mài bpə̀ət tɛ̌ɛo tá-lee dûai ná, yàak lɔɔng mǎi',ve:'Oh, there\'s a new restaurant near the beach too — want to try it?',me:'I want to try it!',
   o:[['อยากลอง#','yàak lɔɔng',1,'ถูกต้อง','Correct.'],
      ['เกลียด#','glìat',0,'แรงเกินไปและไม่เกี่ยวกับคำถาม','Too strong a word, and unrelated to the question.']]},
  {v:'มีร้านส้มตำกับร้านซีฟู้ด ชอบแบบไหนมากกว่า',vr:'mii ráan sôm-dtam gàp ráan sii-fúut, chɔ̂ɔp bɛ̀ɛp-nǎi mâak-gwàa',ve:'There\'s a papaya salad place and a seafood place — which do you like more?',me:'I like papaya salad more.',
   o:[['ชอบมากกว่า#','chɔ̂ɔp mâak-gwàa',1,'ถูกต้อง เลือกแบบที่ชอบมากกว่า','Right — pick the one you prefer more.'],
      ['ไม่เอา ขอบคุณ#','mâi ao, kɔ̀ɔp-kun #',0,'นี่คือปฏิเสธทั้งคู่ ไม่ใช่การเลือก','This declines both, not a choice between them.']]},
  {v:'ถ้างั้นไปร้านส้มตำก่อน คิดว่าไง',vr:'tâa-ngán bpai ráan sôm-dtam gɔ̀n, kít wâa ngai',ve:'Let\'s go to the papaya salad place first then — what do you think?',me:'Sounds good, it\'s up to you.',
   o:[['แล้วแต่คุณ#','lɛ́ɛo-dtɛ̀ɛ kun #',1,'ถูกต้อง ตอบแบบผ่อนปรนและเป็นมิตร','Right — an easy-going, friendly answer.'],
      ['ไม่อยากทำ#','mâi yàak tam',0,'ขัดกับสิ่งที่เพิ่งตกลงกันไป','Contradicts what you just agreed to.']]}],
 otherTh:'เพื่อน', otherEn:'Friend',
 soundPair:{a:{th:'ชอบ',ro:'chɔ̂ɔp',en:'to like — falling tone'},b:{th:'ชอป',ro:'chɔ́ɔp',en:'(borrowed "shop") — high tone'},more:[{a:{th:'เสื้อ',ro:'sʉ̂a',en:'shirt — falling tone'},b:{th:'เสือ',ro:'sʉ̌a',en:'tiger — rising tone'}},{a:{th:'ซื้อ',ro:'sʉ́ʉ',en:'to buy — high tone'},b:{th:'ซื่อ',ro:'sʉ̂ʉ',en:'honest — falling tone'}}],
  titleTh:'ฟังวรรณยุกต์: ชอบ',titleEn:'Listen for the tone: chɔ̂ɔp',shortEn:'chɔ̂ɔp tones',
  introTh:'คำคู่นี้ต่างกันแค่วรรณยุกต์ ฟังให้ดี',introEn:'Each pair differs only by tone.'},
 speakIdx:[0,2,4],
 real:[
  {th:'เอาด้วย',ro:'ao dûai',en:"I'm in! (casual way to say yes to a plan)",t:'cas'},
  {th:'งั้นไม่เอาดีกว่า',ro:'ngán mâi ao dii-gwàa',en:"I'll pass then (softer casual decline)",t:'cas'}],
 spoken:[null,["ไม่ค่อยชอบ#","mâi kɔ̂i chɔ̂ɔp #"],["ไปด้วย#","bpai dûai #"],["อยากกินอ่ะ#","yàak gin à #"],["ไม่เอาดีกว่า#","mâi ao dii-gwàa #"],null,["น่าสนใจ#","nâa sǒn-jai #"],["เฉยๆ#","chə̌əi-chə̌əi #"],["แล้วแต่#","lɛ́ɛo-dtɛ̀ɛ #"],["ไปเที่ยวกันป่ะ#","bpai tîao gan bpà #"],["...ดีกว่า#","... dii-gwàa #"],["ลองดิ#","lɔɔng dì #"],["ไม่อยากอ่ะ#","mâi yàak à #"],["ว่าไง#","wâa ngai #"]],
 casual:[{"v":"เสาร์นี้ไปทะเลกันป่ะ","vr":"sǎo-níi bpai tá-lee gan bpà","ve":"Beach this Saturday?","m":"ไปๆ#","mr":"bpai-bpai #","me":"Yes, let's go!","n":["พูดซ้ำ \"ไปๆ\" แสดงว่าอยากไปมาก","Doubling \"bpai-bpai\" shows you're keen."]},{"v":"ชอบทะเลป่ะ","vr":"chɔ̂ɔp tá-lee bpà","ve":"Like the beach?","m":"ชอบมาก#","mr":"chɔ̂ɔp mâak #","me":"Love it."},{"v":"แวะกินส้มตำกันป่ะ","vr":"wɛ́ gin sôm-dtam gan bpà","ve":"Stop for som tam?","m":"เอาด้วย#","mr":"ao dûai #","me":"I'm in.","n":["\"เอาด้วย\" แปลว่า \"ขอร่วมด้วย\" ใช้ตอบรับคำชวนบ่อยมาก","\"ao dûai\" = \"count me in\" — the go-to yes to an invite."]},{"v":"กินเผ็ดได้ป่ะ","vr":"gin pèt dâi bpà","ve":"Can you take spicy?","m":"ไม่ไหวอ่ะ ไม่เผ็ดนะ#","mr":"mâi wǎi à, mâi pèt ná #","me":"Can't handle it, mild please.","n":["\"ไม่ไหว\" แปลว่า \"ทนไม่ไหว\" เป็นการปฏิเสธที่นุ่มกว่า \"ไม่เอา\"","\"mâi wǎi\" = \"can't handle it\" — a softer no than \"mâi ao\"."]},{"v":"โอเค ไม่เผ็ด เจอกันเสาร์","vr":"oo-kee mâi pèt, jəə gan sǎo","ve":"Okay, mild. See you Saturday.","m":"เจอกัน#","mr":"jəə gan #","me":"See ya."},{"v":"มีร้านเปิดใหม่ ลองป่ะ","vr":"mii ráan bpə̀ət mài, lɔɔng bpà","ve":"New place opened — try it?","m":"ลองดิ#","mr":"lɔɔng dì #","me":"Sure, let's try.","n":["\"ดิ\" (มาจาก \"สิ\") ทำให้ฟังกระตือรือร้น \"ลองดิ\" = \"ลองเลย!\"","\"dì\" (from \"sì\") adds eagerness: \"lɔɔng dì\" = \"sure, let's!\""]},{"v":"ส้มตำหรือซีฟู้ดดี","vr":"sôm-dtam rʉ̌ʉ sii-fúut dii","ve":"Som tam or seafood?","m":"ส้มตำดีกว่า#","mr":"sôm-dtam dii-gwàa #","me":"Som tam's better.","n":["\"...ดีกว่า\" ใช้บอกว่าเลือกอันไหน บ่อยกว่า \"ชอบมากกว่า\"","\"... dii-gwàa\" (... is better) is how people pick, more than \"chɔ̂ɔp mâak-gwàa\"."]},{"v":"ไปส้มตำก่อนละกัน ว่าไง","vr":"bpai sôm-dtam gɔ̀n lá-gan, wâa ngai","ve":"Som tam first then — what say?","m":"ได้หมด#","mr":"dâi mòt #","me":"Anything works.","n":["\"ได้หมด\" แปลว่า \"อะไรก็ได้\" ฟังสบายๆ กว่า \"แล้วแต่คุณ\"","\"dâi mòt\" = \"anything works\" — more laid-back than \"lɛ́ɛo-dtɛ̀ɛ kun\"."]}],
 doneTh:'จบยูนิต 2!',doneEn:'Unit 2 complete!',
 doneSubTh:'คุณบอกความชอบ ความต้องการ และปฏิเสธอย่างสุภาพได้แล้ว',doneSubEn:'You can now say what you like, want, and politely say no.',
 nextTh:'ยูนิตหน้า: สั่งอาหารและร้านกาแฟ',nextEn:'Next unit: ordering food and cafés.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[7]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
