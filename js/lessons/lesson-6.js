// Lesson 6: วัน นัดหมาย กิจวัตร (days of the week, yesterday/tomorrow, routines)
(function(){
const PH=[
 {th:'วันนี้วันอะไร#',ro:'wan-níi wan a-rai #',en:'What day is today?',t:'gen'},
 {th:'วันจันทร์#',ro:'wan-jan',en:'Monday',t:'gen'},
 {th:'วันศุกร์#',ro:'wan-sùk',en:'Friday',t:'gen'},
 {th:'เมื่อวาน#',ro:'mʉ̂a-waan',en:'yesterday',t:'gen'},
 {th:'พรุ่งนี้#',ro:'prûng-níi',en:'tomorrow',t:'gen'},
 {th:'ว่างไหม#',ro:'wâang-mǎi #',en:'Are you free?',t:'gen'},
 {th:'ว่าง#',ro:'wâang',en:"I'm free.",t:'gen'},
 {th:'ไม่ว่าง ติดงาน#',ro:'mâi wâang dtìt-ngaan #',en:"I'm not free, I have work.",t:'gen'},
 {th:'ขอเลื่อนนัดได้ไหม#',ro:'kɔ̌ɔ lʉ̂an nát dâi-mǎi #',en:'Can we reschedule?',t:'pol'},
 {th:'ช่างมาเมื่อไหร่ได้#',ro:'châang maa mʉ̂a-rài dâi #',en:'When can the technician come?',t:'gen'},
 {th:'ตื่นนอนตอนหกโมง#',ro:'dtʉ̀ʉn-nɔɔn dtɔɔn hòk-moong',en:'I wake up at 6am.',t:'gen'},
 {th:'เข้านอนดึก#',ro:'kâo-nɔɔn dʉ̀k',en:'I go to bed late.',t:'gen'},
 {th:'วันหยุดสุดสัปดาห์#',ro:'wan-yùt sùt-sàp-daa',en:'the weekend',t:'gen'},
 {th:'สัปดาห์หน้า#',ro:'sàp-daa nâa',en:'next week',t:'gen'},
 {th:'สัปดาห์ที่แล้ว#',ro:'sàp-daa tîi lɛ́ɛo',en:'last week',t:'gen'},
 {th:'ทุกวัน#',ro:'túk wan',en:'every day',t:'gen'},
 {th:'นานๆ ครั้ง#',ro:'naan-naan kráng',en:'once in a while',t:'gen'},
 {th:'ไม่ว่างทั้งอาทิตย์เลย#',ro:'mâi wâang táng aa-tít ləəi',en:"I'm busy the whole week.",t:'gen'}];
const cfg={
 t:['บท 6 วัน นัดหมาย กิจวัตร','Lesson 6: Days, plans, routines'],
 s:['ยูนิต 2 ชีวิตประจำวัน · ประมาณ 20 นาที · 18 วลี','Unit 2 Daily life · about 20 min · 18 phrases'],
 PH,
 RP:[
  {v:'สวัสดีครับ อยากนัดช่างมาดูแอร์หน่อย ว่างวันไหนครับ',vr:'sà-wàt-dii kráp, yàak nát châang maa duu ɛɛ nɔ̀i, wâang wan-nǎi kráp',ve:'Hi, I\'d like to book a technician for the aircon. What day works?',me:'Friday.',
   o:[['วันศุกร์#','wan-sùk',1,'ถูกต้อง บอกวันไปตรงๆ','Right — just give the day.'],
      ['เมื่อวาน#','mʉ̂a-waan',0,'เมื่อวานผ่านไปแล้ว นัดล่วงหน้าไม่ได้','Yesterday already happened — can\'t book for it.']]},
  {v:'ช่วงเช้าสะดวกไหมครับ',vr:'chûang-cháao sà-dùak-mǎi kráp',ve:'Does the morning work?',me:'I am free.',
   o:[['ว่าง#','wâang',1,'ถูกต้อง สั้นและชัดเจน','Correct — short and clear.'],
      ['ไม่ว่าง ติดงาน#','mâi wâang dtìt-ngaan #',0,'ตรงข้ามกับสิ่งที่ต้องการตอบ','The opposite of what you want to say.']]},
  {v:'โอเคครับ เดี๋ยวช่างไปเก้าโมงเช้า',vr:'oo-kee kráp, dǐao châang bpai gâo-moong-cháao',ve:'Great, the technician will come at 9am.',me:"Actually, can we reschedule? I'm not free then.",
   o:[['ขอเลื่อนนัดได้ไหม#','kɔ̌ɔ lʉ̂an nát dâi-mǎi #',1,'ถูกต้อง สุภาพและตรงประเด็น','Correct — polite and to the point.'],
      ['ตื่นนอนตอนหกโมง#','dtʉ̀ʉn-nɔɔn dtɔɔn hòk-moong',0,'ไม่เกี่ยวกับการนัดหมาย','Unrelated to the scheduling.']]},
  {v:'พรุ่งนี้บ่ายได้ไหมครับ',vr:'prûng-níi bàai dâi-mǎi kráp',ve:'How about tomorrow afternoon?',me:'Tomorrow works.',
   o:[['ว่าง#','wâang',1,'ตอบรับแบบง่ายๆ','Simple confirmation works.'],
      ['วันจันทร์#','wan-jan',0,'เขาเสนอ "พรุ่งนี้" ไม่ใช่วันจันทร์','They offered "tomorrow", not Monday.']]},
  {v:'เรียบร้อยครับ แล้วเจอกันพรุ่งนี้บ่าย',vr:'rîap-rɔ́ɔi kráp, lɛ́ɛo jəə gan prûng-níi bàai',ve:'All set, see you tomorrow afternoon.',me:'Thank you.',
   o:[['ขอบคุณ#','kɔ̀ɔp-kun #',1,'ปิดบทสนทนาแบบสุภาพ','A polite close.'],
      ['ช่างมาเมื่อไหร่ได้#','châang maa mʉ̂a-rài dâi #',0,'เพิ่งตกลงเวลากันไปแล้ว','You just agreed on a time.']]},
  {v:'เอ่อ ขอถามอีกนิด ปกติคุณว่างช่วงไหนของวันครับ',vr:'ə̀ə kɔ̌ɔ tǎam ìik nít, bpòk-gà-dtì kun wâang chûang-nǎi kɔ̌ɔng wan kráp',ve:"Oh, one more thing — what time of day are you usually free?",me:'I wake up at 6am and go to bed late, so mornings are best.',
   o:[['ตื่นนอนตอนหกโมง#','dtʉ̀ʉn-nɔɔn dtɔɔn hòk-moong',1,'ได้ อธิบายกิจวัตรประกอบคำตอบ','Fine — explain your routine as context for the answer.'],
      ['สัปดาห์ที่แล้ว#','sàp-daa tîi lɛ́ɛo',0,'ไม่เกี่ยวกับคำถามเรื่องช่วงเวลาในแต่ละวัน','Unrelated to the time-of-day question.']]},
  {v:'ถ้าสัปดาห์หน้าไม่สะดวก ว่างบ้างไหมช่วงนี้',vr:'tâa sàp-daa nâa mâi sà-dùak, wâang bâang-mǎi chûang-níi',ve:"If next week doesn't work, are you free at all around now?",me:"I'm busy the whole week, sorry.",
   o:[['ไม่ว่างทั้งอาทิตย์เลย#','mâi wâang táng aa-tít ləəi',1,'ถูกต้อง บอกตรงๆ ว่าไม่ว่าง','Right — be upfront that you are busy.'],
      ['ทุกวัน#','túk wan',0,'ไม่ตอบคำถามเรื่องว่างหรือไม่ว่าง','Doesn\'t answer whether you are free.']]},
  {v:'งั้นนัดกันสัปดาห์หน้าแทนนะครับ',vr:'ngán nát gan sàp-daa nâa tɛɛn ná kráp',ve:"Let's schedule for next week instead then.",me:'Okay, next week.',
   o:[['สัปดาห์หน้า#','sàp-daa nâa',1,'ตอบรับด้วยการพูดช่วงเวลาซ้ำ','Confirm by repeating back the time frame.'],
      ['นานๆ ครั้ง#','naan-naan kráng',0,'ไม่ตอบคำถามเรื่องนัดหมาย','Doesn\'t answer the scheduling question.']]}],
 otherTh:'ช่างซ่อม', otherEn:'Technician (on the phone)',
 soundPair:{a:{th:'วัน',ro:'wan',en:'day — mid tone'},b:{th:'ว่าน',ro:'wâan',en:'(an herb) — falling tone'},
  titleTh:'ฟังวรรณยุกต์: วัน',titleEn:'Listen for the tone: wan',shortEn:'wan tones',
  introTh:'ลองแยกวรรณยุกต์สั้นๆ ของคำว่า วัน',introEn:'Practice telling apart short tone differences on "wan".'},
 speakIdx:[0,5,8],
 real:[
  {th:'ว่างป่ะ',ro:'wâang bpà',en:'free? (very casual, "bpà" instead of "mǎi")',t:'cas'},
  {th:'เลื่อนได้มะ',ro:'lʉ̂an dâi má',en:'can we move it? (casual, to friends)',t:'cas'}],
 doneTh:'นัดหมายสำเร็จ!',doneEn:'Scheduling done!',
 nextTh:'บทหน้า: บอกความชอบและปฏิเสธอย่างสุภาพ',nextEn:'Next: likes, wants, and polite refusals.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[6]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
