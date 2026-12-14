// Lesson 5: ตัวเลขและเวลา (numbers 0-100, telling time the way Thais say it)
(function(){
const PH=[
 {th:'หนึ่ง สอง สาม สี่ ห้า',ro:'nʉ̀ng sɔ̌ɔng sǎam sìi hâa',en:'1 2 3 4 5',t:'gen'},
 {th:'หก เจ็ด แปด เก้า สิบ',ro:'hòk jèt bpɛ̀t gâo sìp',en:'6 7 8 9 10',t:'gen'},
 {th:'ยี่สิบ#',ro:'yîi-sìp',en:'20',t:'gen'},
 {th:'ห้าสิบ#',ro:'hâa-sìp',en:'50',t:'gen'},
 {th:'ร้อย#',ro:'rɔ́ɔi',en:'100',t:'gen'},
 {th:'กี่โมง#',ro:'gìi-moong #',en:'What time is it?',t:'gen'},
 {th:'บ่ายสามโมง#',ro:'bàai sǎam moong',en:'3pm',t:'gen'},
 {th:'หนึ่งทุ่ม#',ro:'nʉ̀ng tûm',en:'7pm',t:'gen'},
 {th:'เก้าโมงเช้า#',ro:'gâo moong cháao',en:'9am',t:'gen'},
 {th:'เที่ยงวัน#',ro:'tîang-wan',en:'noon',t:'gen'},
 {th:'เที่ยงคืน#',ro:'tîang-kʉʉn',en:'midnight',t:'gen'},
 {th:'กินข้าวเที่ยงด้วยกันไหม#',ro:'gin kâao tîang dûai-gan mǎi #',en:'Want to have lunch together?',t:'gen'}];
const cfg={
 t:['บท 5 ตัวเลขและเวลา','Lesson 5: Numbers and time'],
 s:['ยูนิต 2 ชีวิตประจำวัน · ประมาณ 15 นาที · 12 วลี','Unit 2 Daily life · about 15 min · 12 phrases'],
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
      ['เที่ยงคืน#','tîang-kʉʉn',0,'คนละเวลากับที่คุยกันอยู่','A different time than the one just discussed.']]}],
 otherTh:'เพื่อนร่วมงาน', otherEn:'Coworker',
 soundPair:{a:{th:'สาม',ro:'sǎam',en:'three — rising tone'},b:{th:'ส้ม',ro:'sôm',en:'orange — falling tone'},
  titleTh:'สาม หรือ ส้ม?',titleEn:'sǎam or sôm?',shortEn:'sǎam / sôm',
  introTh:'ตัวเลขใช้ทุกวัน คุ้มที่จะแยกวรรณยุกต์ให้แม่น',introEn:'Numbers come up constantly — worth nailing the tones.'},
 speakIdx:[0,1,5],
 real:[
  {th:'บ่ายสามโมงเย็น',ro:'bàai sǎam moong yen',en:'many people just say "bàai-sǎam" for 3pm, dropping "moong"',t:'gen'},
  {th:'ติ๊กต๊อกๆ',ro:'dtík-dtɔ́k-dtík-dtɔ́k',en:'"tick-tock" — borrowed, used jokingly for "hurry up, time\'s passing"',t:'cas'}],
 doneTh:'นับเวลาได้แล้ว!',doneEn:'You can tell the time now!',
 nextTh:'บทหน้า: วัน นัดหมาย และกิจวัตร',nextEn:'Next: days, plans, and daily routines.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[5]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
