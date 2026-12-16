// Lesson 5: ตัวเลขและเวลา (numbers 0-100, telling time the way Thais say it)
(function(){
const PH=[
 {th:'หนึ่ง สอง สาม สี่ ห้า',ro:'nʉ̀ng sɔ̌ɔng sǎam sìi hâa',en:'1 2 3 4 5',t:'gen'},
 {th:'หก เจ็ด แปด เก้า สิบ',ro:'hòk jèt bpɛ̀t gâo sìp',en:'6 7 8 9 10',t:'gen'},
 {th:'ยี่สิบ#',ro:'yîi-sìp',en:'20',t:'gen'},
 {th:'ห้าสิบ#',ro:'hâa-sìp',en:'50',t:'gen'},
 {th:'หนึ่งร้อย#',ro:'nʉ̀ng-rɔ́ɔi',en:'100',t:'gen'},
 {th:'กี่โมง#',ro:'gìi-moong #',en:'What time is it?',t:'gen'},
 {th:'บ่ายสามโมง#',ro:'bàai sǎam moong',en:'3pm',t:'gen'},
 {th:'หนึ่งทุ่ม#',ro:'nʉ̀ng tûm',en:'7pm',t:'gen'},
 {th:'เก้าโมงเช้า#',ro:'gâo moong cháao',en:'9am',t:'gen'},
 {th:'เที่ยงวัน#',ro:'tîang-wan',en:'noon',t:'gen'},
 {th:'เที่ยงคืน#',ro:'tîang-kʉʉn',en:'midnight',t:'gen'},
 {th:'กินข้าวเที่ยงด้วยกันไหม#',ro:'gin kâao tîang dûai-gan mǎi #',en:'Want to have lunch together?',t:'gen'},
 {th:'สามสิบ#',ro:'sǎam-sìp',en:'30',t:'gen'},
 {th:'เจ็ดสิบห้า#',ro:'jèt-sìp-hâa',en:'75',t:'gen'},
 {th:'หนึ่งพัน#',ro:'nʉ̀ng-pan',en:'1,000',t:'gen'},
 {th:'ครึ่งชั่วโมง#',ro:'krʉ̂ng chûa-moong',en:'half an hour',t:'gen'},
 {th:'อีกห้านาที#',ro:'ìik hâa naa-tii',en:'five more minutes',t:'gen'},
 {th:'ตอนนี้กี่โมงแล้ว#',ro:'dtɔɔn-níi gìi-moong lɛ́ɛo #',en:'What time is it now?',t:'gen'}];
const cfg={
 t:['บท 5 ตัวเลขและเวลา','Lesson 5: Numbers and time'],
 s:['ยูนิต 2 ชีวิตประจำวัน · ประมาณ 20 นาที · 18 วลี','Unit 2 Daily life · about 20 min · 18 phrases'],
 PH,
 RP:[
  {v:'ไปกินข้าวเที่ยงกันไหม',vr:'bpai gin kâao tîang gan mǎi',ve:'Want to go for lunch?',me:'Sure, what time?',
   o:[['กี่โมง#','gìi-moong #',1,'ถูกต้อง ถามเวลากลับ','Right — ask what time back.'],
      ['เที่ยงคืน#','tîang-kʉʉn',0,'นี่คือคำตอบ ไม่ใช่คำถาม','This is an answer, not a question.']]},
  {v:'เที่ยงวันโอเคไหม',vr:'tîang-wan oo-kee mǎi',ve:'Is noon okay?',me:'Noon works.',
   o:[['เที่ยงวัน#','tîang-wan',1,'ตอบรับด้วยการพูดเวลาซ้ำ','Confirm by repeating the time.'],
      ['บ่ายสามโมง#','bàai sǎam moong',0,'เวลาต่างจากที่เขาเสนอ','A different time than what was offered.']]},
  {v:'นัดกี่โมงดี ตอนเย็นว่างไหม',vr:'nát gìi-moong dii dtɔɔn-yen wâang mǎi',ve:'What time works? Are you free in the evening?',me:'7pm.',
   o:[['หนึ่งทุ่ม#','nʉ̀ng tûm',1,'ถูกต้อง เวลาแบบไทยตอนกลางคืน','Correct — Thai-style evening time.'],
      ['เก้าโมงเช้า#','gâo moong cháao',0,'เป็นตอนเช้า ไม่ใช่ตอนเย็น','That is morning, not evening.']]},
  {v:'มากี่คนคะ',vr:'maa gìi kon ká',ve:'How many people?',me:'(count out loud) 1 2 3.',
   o:[['หนึ่ง สอง สาม สี่ ห้า','nʉ̀ng sɔ̌ɔng sǎam sìi hâa',1,'นับได้ ตอบจำนวนคนได้','Counting works as an answer for group size.'],
      ['ร้อย#','rɔ́ɔi',0,'มากเกินจริงสำหรับกลุ่มเพื่อน','Too large a number for a group of friends.']]},
  {v:'เจอกันตอนเที่ยงนะ',vr:'jəə gan dtɔɔn tîang ná',ve:'See you at noon then.',me:'Let\'s have lunch together.',
   o:[['กินข้าวเที่ยงด้วยกันไหม#','gin kâao tîang dûai-gan mǎi #',1,'เป็นการตอบรับแบบเป็นมิตร','A friendly way to confirm.'],
      ['เที่ยงคืน#','tîang-kʉʉn',0,'คนละเวลากับที่คุยกันอยู่','A different time than the one just discussed.']]},
  {v:'ขอโทษนะ ตอนนี้กี่โมงแล้ว',vr:'kɔ̌ɔ-tôot ná, dtɔɔn-níi gìi-moong lɛ́ɛo',ve:'Sorry, what time is it now?',me:'It is 3pm.',
   o:[['บ่ายสามโมง#','bàai sǎam moong',1,'ถูกต้อง บอกเวลาปัจจุบัน','Right — state the current time.'],
      ['ครึ่งชั่วโมง#','krʉ̂ng chûa-moong',0,'นี่คือระยะเวลา ไม่ใช่เวลาปัจจุบัน','That is a duration, not the current time.']]},
  {v:'งั้นรอได้อีกนานแค่ไหน',vr:'ngán rɔɔ dâi ìik naan kɛ̂ɛ-nǎi',ve:'How much longer can you wait?',me:'Five more minutes.',
   o:[['อีกห้านาที#','ìik hâa naa-tii',1,'ถูกต้อง','Correct.'],
      ['พัน#','pan',0,'เป็นตัวเลขแต่ไม่ใช่เรื่องเวลาที่ถามอยู่','A number, but not the time duration asked for.']]},
  {v:'ตั๋วรถไฟราคาเจ็ดสิบห้าบาท จะซื้อกี่ใบคะ',vr:'dtǔa rót-fai raa-kaa jèt-sìp-hâa bàat, jà sʉ́ʉ gìi bai ká',ve:'The train ticket is 75 baht. How many will you buy?',me:'Three.',
   o:[['สาม#','sǎam',1,'ถูกต้อง ตอบจำนวนตั๋ว','Correct — the number of tickets.'],
      ['สามสิบ#','sǎam-sìp',0,'เยอะเกินไปสำหรับจำนวนตั๋ว','Too many tickets — thirty is too much.']]}],
 otherTh:'เพื่อนร่วมงาน', otherEn:'Coworker',
 soundPair:{a:{th:'สาม',ro:'sǎam',en:'three — rising tone'},b:{th:'ส้ม',ro:'sôm',en:'orange — falling tone'},more:[{a:{th:'ห้า',ro:'hâa',en:'five — falling tone'},b:{th:'หา',ro:'hǎa',en:'to look for — rising tone'}},{a:{th:'สี่',ro:'sìi',en:'four — low tone'},b:{th:'สี',ro:'sǐi',en:'colour — rising tone'}}],
  titleTh:'สาม หรือ ส้ม?',titleEn:'sǎam or sôm?',shortEn:'sǎam / sôm',
  introTh:'ตัวเลขใช้ทุกวัน คุ้มที่จะแยกวรรณยุกต์ให้แม่น',introEn:'Numbers come up constantly — worth nailing the tones.'},
 speakIdx:[0,1,5],
 real:[
  {th:'บ่ายสามโมงเย็น',ro:'bàai sǎam moong yen',en:'many people just say "bàai-sǎam" for 3pm, dropping "moong"',t:'gen'},
  {th:'ติ๊กต๊อกๆ',ro:'dtík-dtɔ́k-dtík-dtɔ́k',en:'"tick-tock" — borrowed, used jokingly for "hurry up, time\'s passing"',t:'cas'}],
 spoken:[null,null,null,null,["ร้อยนึง#","rɔ́ɔi nʉng #"],null,["บ่ายสาม#","bàai sǎam #"],["ทุ่มนึง#","tûm nʉng #"],["เก้าโมง#","gâo moong #"],["เที่ยง#","tîang #"],null,["ไปกินข้าวกันไหม#","bpai gin kâao gan mǎi #"],null,["เจ็ดห้า#","jèt hâa #"],["พันนึง#","pan nʉng #"],null,["อีกแป๊บ#","ìik bpɛ́p #"],["กี่โมงละ#","gìi moong lá #"]],
 casual:[{"v":"ไปกินข้าวกันป่ะ","vr":"bpai gin kâao gan bpà","ve":"Wanna grab food?","m":"ไป กี่โมง#","mr":"bpai, gìi moong #","me":"Sure, what time?","n":["ตอบรับด้วยการพูดกริยาซ้ำ \"ไป\" แทนคำว่า \"ใช่\"","Say yes by repeating the verb: \"bpai\" (go), not \"yes\"."]},{"v":"เที่ยงโอป่ะ","vr":"tîang oo bpà","ve":"Noon ok?","m":"โอ เที่ยง#","mr":"oo, tîang #","me":"Ok, noon.","n":["\"โอเค\" หดเหลือ \"โอ\" และ \"เที่ยงวัน\" เหลือ \"เที่ยง\"","\"oo-kee\" shrinks to \"oo\"; \"tîang-wan\" to \"tîang\"."]},{"v":"เย็นนี้ว่างกี่โมง","vr":"yen-níi wâang gìi moong","ve":"What time are you free tonight?","m":"ทุ่มนึง#","mr":"tûm nʉng #","me":"Seven.","n":["\"หนึ่งทุ่ม\" พูดว่า \"ทุ่มนึง\"","\"nʉ̀ng tûm\" is said \"tûm nʉng\"."]},{"v":"ไปกี่คน","vr":"bpai gìi kon","ve":"How many going?","m":"สามคน#","mr":"sǎam kon #","me":"Three."},{"v":"โอเค เที่ยงนะ","vr":"oo-kee tîang ná","ve":"Okay, noon then.","m":"เจอกัน#","mr":"jəə gan #","me":"See ya."},{"v":"กี่โมงละ","vr":"gìi moong lá","ve":"What time is it now?","m":"บ่ายสาม#","mr":"bàai sǎam #","me":"Three.","n":["\"ตอนนี้กี่โมงแล้ว\" หดเหลือ \"กี่โมงละ\" และ \"บ่ายสามโมง\" เหลือ \"บ่ายสาม\"","\"dtɔɔn-níi gìi moong lɛ́ɛo\" shrinks to \"gìi moong lá\"; \"bàai sǎam moong\" to \"bàai sǎam\"."]},{"v":"รอได้อีกแป๊บป่ะ","vr":"rɔɔ dâi ìik bpɛ́p bpà","ve":"Can you wait a sec more?","m":"ได้ ห้านาทีนะ#","mr":"dâi, hâa naa-tii ná #","me":"Sure, five minutes.","n":["\"แป๊บ\" แปลว่า \"สักครู่\" ใช้บ่อยมาก","\"bpɛ́p\" means \"a moment\" — used constantly."]},{"v":"ตั๋วเจ็ดสิบห้า เอากี่ใบ","vr":"dtǔa jèt-sìp-hâa, ao gìi bai","ve":"Ticket's 75 — how many?","m":"สามใบ#","mr":"sǎam bai #","me":"Three.","n":["คนไทยมักตัดคำว่า \"บาท\" เมื่อรู้กันว่าพูดถึงราคา","\"bàat\" is often dropped when it is clear you're talking prices."]}],
 doneTh:'นับเวลาได้แล้ว!',doneEn:'You can tell the time now!',
 nextTh:'บทหน้า: วัน นัดหมาย และกิจวัตร',nextEn:'Next: days, plans, and daily routines.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[5]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
