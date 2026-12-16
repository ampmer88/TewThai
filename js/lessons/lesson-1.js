// Lesson 1: สวัสดี ขอบคุณ ขอโทษ (greetings, thanks, apologies)
(function(){
const PH=[
 {th:'สวัสดี#',ro:'sà-wàt-dii #',en:'Hello.',t:'pol'},
 {th:'สบายดีไหม#',ro:'sà-baai-dii-mǎi #',en:'How are you?',t:'gen'},
 {th:'สบายดี ขอบคุณ#',ro:'sà-baai-dii kɔ̀ɔp-kun #',en:"I'm fine, thank you.",t:'gen'},
 {th:'ยินดีที่ได้รู้จัก#',ro:'yin-dii tîi dâi rúu-jàk #',en:'Nice to meet you.',t:'pol'},
 {th:'ขอบคุณ#',ro:'kɔ̀ɔp-kun #',en:'Thank you.',t:'pol'},
 {th:'ขอบคุณมาก#',ro:'kɔ̀ɔp-kun mâak #',en:'Thank you very much.',t:'pol'},
 {th:'ขอโทษ#',ro:'kɔ̌ɔ-tôot #',en:'Sorry. / Excuse me.',t:'pol'},
 {th:'ไม่เป็นไร#',ro:'mâi-bpen-rai #',en:"It's okay. No worries.",t:'gen'},
 {th:'แล้วเจอกัน#',ro:'lɛ́ɛo jəə gan #',en:'See you later.',t:'gen'},
 {th:'ลาก่อน#',ro:'laa-gɔ̀n #',en:'Goodbye.',t:'gen'},
 {th:'อรุณสวัสดิ์#',ro:'a-run-sà-wàt #',en:'Good morning.',t:'pol'},
 {th:'ราตรีสวัสดิ์#',ro:'raa-dtrii-sà-wàt #',en:'Good night.',t:'pol'},
 {th:'ขอโทษที่มาสาย#',ro:'kɔ̌ɔ-tôot tîi maa sǎai #',en:"Sorry I'm late.",t:'pol'},
 {th:'ไม่ต้องขอโทษ#',ro:'mâi dtɔ̂ng kɔ̌ɔ-tôot #',en:"No need to apologize.",t:'gen'},
 {th:'ฝากตัวด้วย#',ro:'fàak-dtua dûai #',en:"Please look out for me. (said when joining a new group)",t:'pol'},
 {th:'ด้วยความยินดี#',ro:'dûai kwaam yin-dii #',en:"You're welcome. / My pleasure.",t:'pol'}];
const RP=[
 {v:'สวัสดีค่ะ',vr:'sà-wàt-dii kâ',ve:'Hello.',me:'Hello.',
  o:[['สวัสดี#','sà-wàt-dii #',1,'ถูกต้อง ทักทายกลับแบบเดียวกัน','Right: greet back the same way.'],
     ['ขอบคุณ#','kɔ̀ɔp-kun #',0,'นี่คือการทักทาย ไม่ใช่จังหวะขอบคุณ','This is a greeting, not a thank-you moment.']]},
 {v:'สบายดีไหมคะ',vr:'sà-baai-dii-mǎi ká',ve:'How are you?',me:"I'm fine, thanks.",
  o:[['สบายดี ขอบคุณ#','sà-baai-dii kɔ̀ɔp-kun #',1,'ถูกต้อง ตอบแล้วขอบคุณ','Right: answer, then thank them.'],
     ['ขอโทษ#','kɔ̌ɔ-tôot #',0,'นี่ไม่ใช่คำตอบของคำถามนี้','Not an answer to this question.']]},
 {v:'ยินดีที่ได้รู้จักค่ะ',vr:'yin-dii tîi dâi rúu-jàk kâ',ve:'Nice to meet you.',me:'Nice to meet you too.',
  o:[['ยินดีที่ได้รู้จัก#','yin-dii tîi dâi rúu-jàk #',1,'ถูกต้อง พูดกลับแบบเดียวกันได้เลย','Right: say it right back.'],
     ['ไม่เป็นไร#','mâi-bpen-rai #',0,'ไม่เกี่ยวกับสิ่งที่เขาพูด','Not related to what they said.']]},
 {v:'เดี๋ยวเจอกันใหม่นะคะ',vr:'dǐao jəə gan mài ná ká',ve:'See you again soon.',me:'See you later.',
  o:[['แล้วเจอกัน#','lɛ́ɛo jəə gan #',1,'ถูกต้อง','Correct.'],
     ['สวัสดี#','sà-wàt-dii #',0,'ทักทายไปแล้วตอนแรก ไม่ต้องพูดซ้ำ','You already greeted them earlier.']]},
 {v:'ขอโทษนะคะ มาสายไปหน่อย',vr:'kɔ̌ɔ-tôot ná ká, maa sǎai bpai nɔ̀i',ve:"Sorry, I'm a bit late.",me:'No need to apologize.',
  o:[['ไม่ต้องขอโทษ#','mâi dtɔ̂ng kɔ̌ɔ-tôot #',1,'ถูกต้อง ให้กำลังใจแบบสุภาพ','Right — a kind, polite reply.'],
     ['อรุณสวัสดิ์#','a-run-sà-wàt #',0,'ไม่ใช่ช่วงเวลาที่เหมาะจะพูด','Not the right moment to say this.']]},
 {v:'นี่เป็นเพื่อนใหม่ของฉันค่ะ ฝากเนื้อฝากตัวด้วยนะ',vr:'nîi bpen pʉ̂an-mài kɔ̌ɔng chǎn kâ, fàak-nʉ́a-fàak-dtua dûai ná',ve:'This is my new friend. Please look out for her.',me:'Please look out for me too.',
  o:[['ฝากตัวด้วย#','fàak-dtua dûai #',1,'ถูกต้อง ใช้ตอนเข้ากลุ่มใหม่','Right — said when joining a new group.'],
     ['สบายดีไหม#','sà-baai-dii-mǎi #',0,'ยังไม่ใช่จังหวะถามสารทุกข์สุขดิบ','Not the moment to ask how someone is.']]},
 {v:'ขอบคุณมากนะคะที่ช่วยวันนี้',vr:'kɔ̀ɔp-kun mâak ná ká tîi chûai wan-níi',ve:'Thank you so much for helping today.',me:"You're welcome.",
  o:[['ด้วยความยินดี#','dûai kwaam yin-dii #',1,'ถูกต้อง ตอบรับคำขอบคุณแบบสุภาพ','Right — a polite reply to thanks.'],
     ['ราตรีสวัสดิ์#','raa-dtrii-sà-wàt #',0,'ยังไม่ใช่เวลานอน ไม่เข้ากับบริบท','Not bedtime — out of context.']]},
 {v:'ดึกแล้วนะคะ ฉันจะนอนก่อนล่ะ',vr:'dʉ̀k lɛ́ɛo ná ká, chǎn jà nɔɔn gɔ̀n lâ',ve:"It's late, I'm going to sleep now.",me:'Good night.',
  o:[['ราตรีสวัสดิ์#','raa-dtrii-sà-wàt #',1,'ถูกต้อง ใช้ก่อนนอน','Right — said before going to bed.'],
     ['อรุณสวัสดิ์#','a-run-sà-wàt #',0,'นี่คือตอนเช้า ไม่ใช่ตอนกลางคืน','That is for morning, not night.']]},
 {v:'ลาก่อนค่ะ',vr:'laa-gɔ̀n kâ',ve:'Goodbye.',me:'Goodbye.',
  o:[['ลาก่อน#','laa-gɔ̀n #',1,'จบบทสนทนาแบบสุภาพ ได้ XP เต็ม','Polite finish. Full XP.'],
     ['ขอบคุณมาก#','kɔ̀ɔp-kun mâak #',0,'ยังไม่ได้ร่ำลา','You have not said goodbye yet.']]}];
const cfg={
 t:['บท 1 สวัสดี ขอบคุณ ขอโทษ','Lesson 1: Hello, thanks, sorry'],
 s:['ยูนิต 1 ทักทาย · ประมาณ 20 นาที · 16 วลี','Unit 1 Greetings · about 20 min · 16 phrases'],
 PH, RP, otherTh:'เพื่อนบ้าน', otherEn:'Neighbor',
 soundPair:{a:{th:'ค่ะ',ro:'kâ',en:'statement — falling tone'},b:{th:'คะ',ro:'ká',en:'question — high tone'},
  // Each round says a different word + ค่ะ or คะ, so learners hear the particle on real words.
  words:['ได้','ดี','ใช่','จริง','สวย','อร่อย','ไป','มา','สบายดี','เหนื่อย'],
  titleTh:'ค่ะ หรือ คะ?',titleEn:'kâ or ká?',shortEn:'kâ / ká',
  introTh:'สองเสียงนี้สำคัญมาก คนละวรรณยุกต์ ความหมายต่างกัน',introEn:'These two matter a lot — different tone, different job.'},
 speakIdx:[0,4,6],
 real:[
  {th:'หวัดดี',ro:'wàt-dii',en:'hi (casual — drops the "sà-")',t:'cas'},
  {th:'ขอบใจ',ro:'kɔ̀ɔp-jai',en:'thanks (casual, to friends or juniors)',t:'cas'}],
 realQuiz:{qTh:'เพื่อนสนิททักว่า "หวัดดี" คุณควรตอบแบบไหน',qEn:'A close friend says "wàt-dii". How do you reply?',
  opts:[['หวัดดี#','wàt-dii #',1,'ได้เลย เพื่อนสนิทพูดกันแบบนี้','Fine — friends talk this way.'],
        ['สวัสดีครับ/ค่ะ','sà-wàt-dii #',1,'ก็ได้ ฟังดูสุภาพขึ้นนิดหน่อย','Also fine, just a bit more formal.'],
        ['ขอโทษ','kɔ̌ɔ-tôot',0,'ไม่เกี่ยวกับสิ่งที่เพื่อนพูด','Not related to what your friend said.']]},
 spoken:[["หวัดดี#","wàt-dii #"],["สบายดีป่าว#","sà-baai-dii bpàao #"],["สบายดี#","sà-baai-dii #"],["ยินดีที่รู้จัก#","yin-dii tîi rúu-jàk #"],["ขอบใจ","kɔ̀ɔp-jai"],["ขอบใจมาก","kɔ̀ɔp-jai mâak"],["โทษที#","tôot-tii #"],null,["เจอกัน#","jəə gan #"],["บาย#","baai #"],["มอนิ่ง#","mɔɔ-nîng #"],["ฝันดี#","fǎn-dii #"],["โทษที มาช้า#","tôot-tii maa cháa #"],["ไม่ต้องขอโทษหรอก#","mâi dtɔ̂ng kɔ̌ɔ-tôot rɔ̀ɔk #"],["ฝากด้วยนะ#","fàak dûai ná #"],["ไม่เป็นไร#","mâi-bpen-rai #"]],
 casual:[{"v":"หวัดดีค่ะ","vr":"wàt-dii kâ","ve":"Hi.","m":"หวัดดี#","mr":"wàt-dii #","me":"Hi.","n":["\"สวัสดี\" มักหดเหลือ \"หวัดดี\" ในการพูดจริง","\"sà-wàt-dii\" usually shrinks to \"wàt-dii\" in real speech."]},{"v":"สบายดีป่าว","vr":"sà-baai-dii bpàao","ve":"Doing well?","m":"สบายดี# แล้วพี่ล่ะ","mr":"sà-baai-dii # lɛ́ɛo pîi lâ","me":"Good. And you?","n":["\"ไหม\" มักกลายเป็น \"ป่าว\" (มาจาก \"หรือเปล่า\") คนไทยถามกลับด้วย \"แล้ว...ล่ะ\" และเรียกคนที่แก่กว่าว่า \"พี่\"","\"mǎi\" often becomes \"bpàao\" (from \"rʉ̌ʉ-bplàao\"). Thais ask back with \"lɛ́ɛo ... lâ\", and call someone older \"pîi\"."]},{"v":"ยินดีที่รู้จักนะ","vr":"yin-dii tîi rúu-jàk ná","ve":"Nice to meet you.","m":"ยินดีเหมือนกัน#","mr":"yin-dii mʉ̌an-gan #","me":"Same here.","n":["ตัด \"ได้\" ออก แล้วตอบสั้นๆ ว่า \"ยินดีเหมือนกัน\"","\"dâi\" gets dropped, and the reply is a short \"yin-dii mʉ̌an-gan\"."]},{"v":"เดี๋ยวเจอกันนะ","vr":"dǐao jəə gan ná","ve":"See you soon.","m":"เจอกัน#","mr":"jəə gan #","me":"See you.","n":["\"แล้วเจอกัน\" มักเหลือแค่ \"เจอกัน\"","\"lɛ́ɛo jəə gan\" often shrinks to just \"jəə gan\"."]},{"v":"โทษทีนะ มาช้าไปหน่อย","vr":"tôot-tii ná, maa cháa bpai nɔ̀i","ve":"Sorry, I'm a bit late.","m":"ไม่เป็นไร# ไม่เป็นไร","mr":"mâi-bpen-rai # mâi-bpen-rai","me":"No worries, no worries.","n":["\"โทษที\" คือ \"ขอโทษ\" แบบกันเอง และคนไทยชอบพูด \"ไม่เป็นไร\" ซ้ำสองครั้งให้ฟังนุ่มขึ้น","\"tôot-tii\" is a casual \"sorry\". Thais often say \"mâi-bpen-rai\" twice to sound warmer."]},{"v":"นี่น้องใหม่นะ ฝากด้วยน้า","vr":"nîi nɔ́ɔng mài ná, fàak dûai náa","ve":"This is the new one, look out for them, okay?","m":"ฝากตัวด้วย#","mr":"fàak-dtua dûai #","me":"Please look out for me.","n":["คนใหม่หรือคนที่อายุน้อยกว่าเรียกว่า \"น้อง\" และ \"ฝากเนื้อฝากตัว\" มักเหลือแค่ \"ฝากด้วย\"","Someone new or younger is \"nɔ́ɔng\". \"fàak-nʉ́a-fàak-dtua\" often shrinks to \"fàak dûai\"."]},{"v":"ขอบคุณมากเลยนะที่ช่วย","vr":"kɔ̀ɔp-kun mâak ləəi ná tîi chûai","ve":"Thanks so much for helping.","m":"ไม่เป็นไร# สบายมาก","mr":"mâi-bpen-rai # sà-baai mâak","me":"No problem, easy.","n":["ในชีวิตจริง คนไทยตอบคำขอบคุณด้วย \"ไม่เป็นไร\" บ่อยกว่า \"ด้วยความยินดี\" ซึ่งฟังเป็นทางการ","In real life Thais answer thanks with \"mâi-bpen-rai\" far more than \"dûai kwaam yin-dii\", which sounds formal."]},{"v":"ง่วงแล้ว ไปนอนก่อนนะ","vr":"ngûang lɛ́ɛo, bpai nɔɔn gɔ̀n ná","ve":"I'm sleepy, off to bed.","m":"ฝันดี#","mr":"fǎn-dii #","me":"Sweet dreams.","n":["\"ราตรีสวัสดิ์\" ใช้ในข้อความหรือที่ทางการ คนไทยพูดกันจริงว่า \"ฝันดี\"","\"raa-dtrii-sà-wàt\" is for writing or formal moments. People actually say \"fǎn-dii\"."]},{"v":"ไปละนะ บาย","vr":"bpai lá ná, baai","ve":"I'm off, bye.","m":"บาย# ไว้เจอกัน","mr":"baai # wái jəə gan","me":"Bye, see you.","n":["คนไทยแทบไม่พูด \"ลาก่อน\" ในชีวิตจริง เพราะฟังเหมือนจากกันนาน ใช้ \"บาย\" หรือ \"ไปละนะ\" แทน","Thais rarely say \"laa-gɔ̀n\" — it sounds like a long farewell. \"baai\" or \"bpai lá ná\" is normal."]}],
 doneTh:'สนทนาสำเร็จ!',doneEn:'Conversation complete!',
 doneSubTh:'คุณทักทาย ขอบคุณ และร่ำลาเป็นแล้ว',doneSubEn:'You can now greet, thank, and say goodbye.',
 nextTh:'บทหน้า: แนะนำชื่อและประเทศของคุณ',nextEn:'Next: introduce your name and country.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[1]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
