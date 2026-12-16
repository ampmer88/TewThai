// Lesson 2: ฉันชื่อ... มาจาก... (name, country, asking back)
(function(){
const PH=[
 {th:'ผมชื่อ...ครับ',ro:'pǒm chʉ̂ʉ ... kráp',en:'My name is... (male speaker)',t:'gen'},
 {th:'ฉันชื่อ...ค่ะ',ro:'chǎn chʉ̂ʉ ... kâ',en:'My name is... (female speaker)',t:'gen'},
 {th:'คุณชื่ออะไร#',ro:'kun chʉ̂ʉ a-rai #',en:"What's your name?",t:'gen'},
 {th:'@มาจากอเมริกา#',ro:'@ maa jàak a-mee-rí-gaa #',en:'I am from America.',t:'gen'},
 {th:'@มาจากอังกฤษ#',ro:'@ maa jàak ang-grìt #',en:'I am from England.',t:'gen'},
 {th:'คุณมาจากไหน#',ro:'kun maa jàak nǎi #',en:'Where are you from?',t:'gen'},
 {th:'@อยู่ไทยหนึ่งปีแล้ว#',ro:'@ yùu tai nʉ̀ng bpii lɛ́ɛo #',en:'I have lived in Thailand one year.',t:'gen'},
 {th:'ยินดีที่ได้รู้จัก#',ro:'yin-dii tîi dâi rúu-jàk #',en:'Nice to meet you.',t:'pol'},
 {th:'คุณล่ะ#',ro:'kun lâ #',en:'And you? (asking back)',t:'gen'},
 {th:'เหมือนกัน#',ro:'mʉ̌an-gan #',en:'Same here. / Likewise.',t:'gen'},
 {th:'พูดไทยได้นิดหน่อย#',ro:'pûut tai dâi nít-nɔ̀i #',en:'I can speak a little Thai.',t:'gen'},
 {th:'กำลังเรียนภาษาไทย#',ro:'gam-lang rian paa-sǎa tai #',en:'I am learning Thai.',t:'gen'},
 {th:'อายุเท่าไหร่#',ro:'aa-yú tâo-rài #',en:'How old are you?',t:'gen'},
 {th:'อายุสามสิบปี#',ro:'aa-yú sǎam-sìp bpii',en:'I am thirty years old.',t:'gen'},
 {th:'แต่งงานหรือยัง#',ro:'dtɛ̀ng-ngaan rʉ̌ʉ yang #',en:'Are you married?',t:'gen'},
 {th:'ยังไม่แต่งงาน#',ro:'yang mâi dtɛ̀ng-ngaan',en:"Not married yet.",t:'gen'},
 {th:'มาทำอะไรที่ไทย#?',ro:'maa tam à-rai tîi tai #?',en:'What brings you to Thailand?',t:'gen'},
 {th:'มาเที่ยว#',ro:'maa tîao',en:"I'm here on holiday.",t:'gen'},
 {th:'มาทำงาน#',ro:'maa tam-ngaan',en:"I'm here for work.",t:'gen'}];
const RP=[
 {v:'สวัสดีครับ คุณชื่ออะไร',vr:'sà-wàt-dii kráp, kun chʉ̂ʉ a-rai',ve:"Hi, what's your name?",me:'My name is... .',
  o:[['@ชื่อ...#','@ chʉ̂ʉ ... #',1,'ถูกต้อง บอกชื่อตัวเอง','Right — give your name.'],
     ['คุณล่ะ#','kun lâ #',0,'ยังไม่ได้ตอบคำถามเลย','You have not answered yet.']]},
 {v:'มาจากไหนคะ',vr:'maa jàak nǎi ká',ve:'Where are you from?',me:'I am from England.',
  o:[['@มาจากอังกฤษ#','@ maa jàak ang-grìt #',1,'ถูกต้อง','Correct.'],
     ['@อยู่ไทยหนึ่งปีแล้ว#','@ yùu tai nʉ̀ng bpii lɛ́ɛo #',0,'นี่ตอบคำถามอื่น ไม่ใช่เรื่องประเทศ','Answers a different question.']]},
 {v:'มาไทยนานหรือยังคะ',vr:'maa tai naan rʉ̌ʉ yang ká',ve:'Have you been in Thailand long?',me:'I have been here one year.',
  o:[['@อยู่ไทยหนึ่งปีแล้ว#','@ yùu tai nʉ̀ng bpii lɛ́ɛo #',1,'ถูกต้อง','Correct.'],
     ['เหมือนกัน#','mʉ̌an-gan #',0,'ไม่ใช่คำตอบของคำถามนี้','Does not answer this question.']]},
 {v:'พูดไทยเก่งจังเลยค่ะ',vr:'pûut tai gèng jang ləəi kâ',ve:'Your Thai is so good!',me:'I can speak a little.',
  o:[['พูดไทยได้นิดหน่อย#','pûut tai dâi nít-nɔ̀i #',1,'ถูกต้อง ถ่อมตัวแบบคนไทยชอบ','Right — modest, the way Thais like.'],
     ['คุณล่ะ#','kun lâ #',0,'นี่คือคำชม ไม่ใช่คำถามที่ต้องถามกลับ','This is a compliment, not a question to turn around.']]},
 {v:'ยินดีที่ได้รู้จักเช่นกันค่ะ',vr:'yin-dii tîi dâi rúu-jàk chên-gan kâ',ve:'Nice to meet you too.',me:'Likewise.',
  o:[['เหมือนกัน#','mʉ̌an-gan #',1,'จบบทสนทนาแบบเป็นมิตร','Friendly way to close the exchange.'],
     ['@มาจากอเมริกา#','@ maa jàak a-mee-rí-gaa #',0,'พูดไปแล้วก่อนหน้านี้ ไม่ต้องซ้ำ','Already said earlier — no need to repeat.']]},
 {v:'มาทำอะไรที่ไทยคะ มาเที่ยวหรือมาทำงาน',vr:'maa tam à-rai tîi tai ká, maa tîao rʉ̌ʉ maa tam-ngaan',ve:'Why did you come to Thailand — holiday or work?',me:"I'm here for work.",
  o:[['มาทำงาน#','maa tam-ngaan',1,'ถูกต้อง ตอบตรงคำถาม','Right — directly answers the question.'],
     ['อายุสามสิบปี#','aa-yú sǎam-sìp bpii',0,'ไม่เกี่ยวกับคำถามเรื่องจุดประสงค์','Unrelated to the reason for coming.']]},
 {v:'เข้าใจแล้วค่ะ แล้วแต่งงานหรือยังคะ',vr:'kâo-jai lɛ́ɛo kâ, lɛ́ɛo dtɛ̀ng-ngaan rʉ̌ʉ yang ká',ve:'I see. And are you married?',me:'Not married yet.',
  o:[['ยังไม่แต่งงาน#','yang mâi dtɛ̀ng-ngaan',1,'ถูกต้อง','Correct.'],
     ['มาเที่ยว#','maa tîao',0,'ตอบคำถามก่อนหน้าไปแล้ว','Already answered the previous question.']]},
 {v:'ขอถามหน่อยได้ไหมคะ อายุเท่าไหร่',vr:'kɔ̌ɔ tǎam nɔ̀i dâi-mǎi ká, aa-yú tâo-rài',ve:'Can I ask — how old are you?',me:'Thirty years old.',
  o:[['อายุสามสิบปี#','aa-yú sǎam-sìp bpii',1,'ถูกต้อง','Correct.'],
     ['กำลังเรียนภาษาไทย#','gam-lang rian paa-sǎa tai #',0,'ไม่เกี่ยวกับคำถามเรื่องอายุ','Unrelated to the age question.']]}];
const cfg={
 t:['บท 2 ฉันชื่อ... มาจาก...','Lesson 2: My name is... I am from...'],
 s:['ยูนิต 1 ทักทาย · ประมาณ 20 นาที · 15 วลี','Unit 1 Greetings · about 20 min · 15 phrases'],
 PH, RP, otherTh:'คนขับแท็กซี่', otherEn:'Taxi driver',
 soundPair:{a:{th:'มา',ro:'maa',en:'to come — mid tone'},b:{th:'ม้า',ro:'máa',en:'horse — high tone'},more:[{a:{th:'นา',ro:'naa',en:'rice field — mid tone'},b:{th:'น้า',ro:'náa',en:'aunt (younger) — high tone'}},{a:{th:'ขาว',ro:'kǎao',en:'white — rising tone'},b:{th:'ข้าว',ro:'kâao',en:'rice — falling tone'}}],
  titleTh:'มา หรือ ม้า?',titleEn:'maa or máa?',shortEn:'maa / máa',
  introTh:'วรรณยุกต์เปลี่ยนความหมายได้แม้คำสั้นๆ',introEn:'Tone alone changes the meaning, even in a short word.'},
 speakIdx:[0,1,7],
 real:[
  {th:'มาจากไหนอ่ะ',ro:'maa jàak nǎi à',en:'where are you from (very casual, "à" instead of a particle)',t:'cas'},
  {th:'เก่งมากเลย',ro:'gèng mâak ləəi',en:"you're so good at it! (common casual praise)",t:'gen'}],
 spoken:[["ชื่อ...ครับ","chʉ̂ʉ ... kráp"],["ชื่อ...ค่ะ","chʉ̂ʉ ... kâ"],["ชื่อไร#","chʉ̂ʉ rai #"],["มาจากอเมริกา#","maa jàak a-mee-rí-gaa #"],["มาจากอังกฤษ#","maa jàak ang-grìt #"],["มาจากไหนอ่ะ#","maa jàak nǎi à #"],["อยู่ไทยปีนึงละ#","yùu tai bpii nʉng lá #"],["ยินดีที่รู้จัก#","yin-dii tîi rúu-jàk #"],["แล้วเธอล่ะ","lɛ́ɛo təə lâ"],null,["พูดได้นิดหน่อย#","pûut dâi nít-nɔ̀i #"],["เรียนไทยอยู่#","rian tai yùu #"],["อายุเท่าไหร่อ่ะ#","aa-yú tâo-rài à #"],["สามสิบ#","sǎam-sìp #"],["มีแฟนยัง#","mii fɛɛn yang #"],["ยังโสด#","yang sòot #"],["มาทำอะไรที่ไทยอะ#?","maa tam à-rai tîi tai à #?"],["มาเที่ยวเฉยๆ#","maa tîao chə̌əi-chə̌əi #"],null],
 casual:[{"v":"ชื่อไรครับ","vr":"chʉ̂ʉ rai kráp","ve":"Name?","m":"ชื่อ...#","mr":"chʉ̂ʉ ... #","me":"I'm ... .","n":["\"อะไร\" หดเหลือ \"ไร\" และไม่ต้องพูด \"ผม/ฉัน\" ก็ได้","\"a-rai\" shrinks to \"rai\", and you can drop \"pǒm/chǎn\" entirely."]},{"v":"มาจากไหนครับเนี่ย","vr":"maa jàak nǎi kráp nîa","ve":"So where are you from?","m":"อังกฤษ#","mr":"ang-grìt #","me":"England.","n":["ตอบแค่ชื่อประเทศก็พอ \"เนี่ย\" ทำให้คำถามฟังเป็นกันเอง","Just the country name is enough. \"nîa\" makes the question sound chatty."]},{"v":"มาอยู่นานยัง","vr":"maa yùu naan yang","ve":"Been here long?","m":"ปีนึงแล้ว#","mr":"bpii nʉng lɛ́ɛo #","me":"A year now.","n":["\"หรือยัง\" เหลือ \"ยัง\" และ \"หนึ่งปี\" พูดว่า \"ปีนึง\"","\"rʉ̌ʉ yang\" becomes just \"yang\", and \"nʉ̀ng bpii\" is said \"bpii nʉng\"."]},{"v":"โห พูดไทยชัดนะเนี่ย","vr":"hǒo, pûut tai chát ná nîa","ve":"Wow, your Thai is so clear!","m":"นิดหน่อย# ยังไม่เก่ง","mr":"nít-nɔ̀i # yang mâi gèng","me":"Just a little, not good yet.","n":["\"โห\" คือคำอุทานแปลกใจ คนไทยชอบให้ถ่อมตัวตอบ","\"hǒo\" is a \"wow\". Thais appreciate a modest reply."]},{"v":"ยินดีที่รู้จักครับ","vr":"yin-dii tîi rúu-jàk kráp","ve":"Nice meeting you.","m":"เหมือนกัน#","mr":"mʉ̌an-gan #","me":"Same."},{"v":"มาเที่ยวหรือมาทำงานครับ","vr":"maa tîao rʉ̌ʉ maa tam-ngaan kráp","ve":"Here for fun or work?","m":"ทำงาน#","mr":"tam-ngaan #","me":"Work.","n":["ตอบคำเดียวก็ได้ ไม่ต้องพูด \"มา\" ซ้ำ","A one-word answer is fine — no need to repeat \"maa\"."]},{"v":"มีแฟนยังครับ","vr":"mii fɛɛn yang kráp","ve":"Got a partner yet?","m":"ยังเลย#","mr":"yang ləəi #","me":"Not yet.","n":["คนไทยมักถาม \"มีแฟนยัง\" มากกว่า \"แต่งงานหรือยัง\" ถือเป็นคำถามปกติ ไม่ได้เสียมารยาท","Thais more often ask \"mii fɛɛn yang\" (got a partner?) than about marriage. It is normal small talk, not rude."]},{"v":"อายุเท่าไหร่ครับ","vr":"aa-yú tâo-rài kráp","ve":"How old are you?","m":"สามสิบ#","mr":"sǎam-sìp #","me":"Thirty.","n":["คนไทยถามอายุเพื่อรู้ว่าจะเรียกกันว่าพี่หรือน้อง ตอบแค่ตัวเลขก็พอ","Thais ask your age to know whether to call you pîi or nɔ́ɔng. Just the number is fine."]}],
 doneTh:'แนะนำตัวสำเร็จ!',doneEn:'Introduction complete!',
 doneSubTh:'ตอนนี้คุณแนะนำชื่อและประเทศของตัวเองได้แล้ว',doneSubEn:'You can now introduce your name and country.',
 nextTh:'บทหน้า: บอกอาชีพและที่พัก',nextEn:'Next: talk about your job and where you live.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[2]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
