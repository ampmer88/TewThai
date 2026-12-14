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
 {th:'ลาก่อน#',ro:'laa-gɔ̀n #',en:'Goodbye.',t:'gen'}];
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
 {v:'ลาก่อนค่ะ',vr:'laa-gɔ̀n kâ',ve:'Goodbye.',me:'Goodbye.',
  o:[['ลาก่อน#','laa-gɔ̀n #',1,'จบบทสนทนาแบบสุภาพ ได้ XP เต็ม','Polite finish. Full XP.'],
     ['ขอบคุณมาก#','kɔ̀ɔp-kun mâak #',0,'ยังไม่ได้ร่ำลา','You have not said goodbye yet.']]}];
const cfg={
 t:['บท 1 สวัสดี ขอบคุณ ขอโทษ','Lesson 1: Hello, thanks, sorry'],
 s:['ยูนิต 1 ทักทาย · ประมาณ 15 นาที · 10 วลี','Unit 1 Greetings · about 15 min · 10 phrases'],
 PH, RP, otherTh:'เพื่อนบ้าน', otherEn:'Neighbor',
 soundPair:{a:{th:'ค่ะ',ro:'kâ',en:'statement — falling tone'},b:{th:'คะ',ro:'ká',en:'question — high tone'},
  titleTh:'ค่ะ หรือ คะ?',titleEn:'kâ or ká?',shortEn:'kâ / ká',
  introTh:'สองเสียงนี้สำคัญมาก คนละวรรณยุกต์ ความหมายต่างกัน',introEn:'These two matter a lot — different tone, different job.'},
 speakIdx:[0,4,6],
 real:[
  {th:'หวัดดี',ro:'wàt-dii',en:'hi (casual — drops the "sà-")',t:'cas'},
  {th:'ขอบใจ',ro:'kɔ̀ɔp-jai',en:'thanks (casual, to friends or juniors)',t:'cas'}],
 realQuiz:{qTh:'เพื่อนสนิททักว่า "หวัดดี" คุณควรตอบแบบไหน',qEn:'A close friend says "wàt-dii". How do you reply?',
  opts:[['หวัดดี','wàt-dii',1,'ได้เลย เพื่อนสนิทพูดกันแบบนี้','Fine — friends talk this way.'],
        ['สวัสดีครับ/ค่ะ','sà-wàt-dii #',1,'ก็ได้ ฟังดูสุภาพขึ้นนิดหน่อย','Also fine, just a bit more formal.'],
        ['ขอโทษ','kɔ̌ɔ-tôot',0,'ไม่เกี่ยวกับสิ่งที่เพื่อนพูด','Not related to what your friend said.']]},
 doneTh:'สนทนาสำเร็จ!',doneEn:'Conversation complete!',
 doneSubTh:'คุณทักทาย ขอบคุณ และร่ำลาเป็นแล้ว',doneSubEn:'You can now greet, thank, and say goodbye.',
 nextTh:'บทหน้า: แนะนำชื่อและประเทศของคุณ',nextEn:'Next: introduce your name and country.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[1]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
