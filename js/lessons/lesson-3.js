// Lesson 3: ทำงานอะไร อยู่ที่ไหน (job, where you live, how long)
(function(){
const PH=[
 {th:'คุณทำงานอะไร#',ro:'kun tam-ngaan a-rai #',en:'What do you do (for work)?',t:'gen'},
 {th:'ผมเป็นครู#',ro:'pǒm bpen kruu #',en:'I am a teacher. (male)',t:'gen'},
 {th:'ฉันทำงานออนไลน์#',ro:'chǎn tam-ngaan ɔɔn-lai #',en:'I work online. (female)',t:'gen'},
 {th:'คุณอยู่ที่ไหน#',ro:'kun yùu tîi nǎi #',en:'Where do you live?',t:'gen'},
 {th:'ผมอยู่คอนโดแถวนี้#',ro:'pǒm yùu kɔɔn-doo tɛ̌ɛo níi #',en:'I live in a condo around here. (male)',t:'gen'},
 {th:'อยู่ไทยมานานหรือยัง#',ro:'yùu tai maa naan rʉ̌ʉ yang #',en:'Have you lived in Thailand long?',t:'gen'},
 {th:'อยู่มาสองปีแล้ว#',ro:'yùu maa sɔ̌ɔng bpii lɛ́ɛo #',en:'I have lived here two years.',t:'gen'},
 {th:'เพิ่งมาได้ไม่นาน#',ro:'pə̂ng maa dâi mâi naan #',en:'I just arrived recently.',t:'gen'},
 {th:'ชอบเมืองไทยไหม#',ro:'chɔ̂ɔp mʉang-tai mǎi #',en:'Do you like Thailand?',t:'gen'},
 {th:'ชอบมาก อากาศดี อาหารอร่อย#',ro:'chɔ̂ɔp mâak aa-gàat dii aa-hǎan a-rɔ̀i #',en:'I like it a lot — good weather, good food.',t:'gen'},
 {th:'ทำงานที่ออฟฟิศในเมือง#',ro:'tam-ngaan tîi ɔ́ɔp-fít nai mʉang #',en:'I work at an office in the city.',t:'gen'},
 {th:'เช่าบ้านหรือซื้อ#',ro:'châo bâan rʉ̌ʉ sʉ́ʉ #',en:'Do you rent or own?',t:'gen'},
 {th:'เช่าอยู่#',ro:'châo yùu',en:"I'm renting.",t:'gen'},
 {th:'ค่าเช่าเดือนละเท่าไหร่#',ro:'kâa-châo dʉan-lá tâo-rài #',en:'How much is the rent per month?',t:'gen'},
 {th:'ห้องมีเฟอร์นิเจอร์ครบ#',ro:'hɔ̂ng mii fəə-ní-jəə króp',en:'The room is fully furnished.',t:'gen'},
 {th:'ใกล้รถไฟฟ้า#',ro:'glâi rót-fai-fáa',en:"It's near the BTS/sky train.",t:'gen'},
 {th:'ทำงานกี่โมงถึงกี่โมง#',ro:'tam-ngaan gìi-moong tʉ̌ng gìi-moong #',en:'What hours do you work?',t:'gen'}];
const cfg={
 t:['บท 3 ทำงานอะไร อยู่ที่ไหน','Lesson 3: What you do, where you live'],
 s:['ยูนิต 1 ทักทาย · ประมาณ 20 นาที · 17 วลี','Unit 1 Greetings · about 20 min · 17 phrases'],
 PH,
 RP:[
  {v:'ทำงานอะไรคะ',vr:'tam-ngaan a-rai ká',ve:'What do you do?',me:'I am a teacher.',
   o:[['ผมเป็นครู#','pǒm bpen kruu #',1,'ถูกต้อง','Correct.'],
      ['ชอบมาก อากาศดี อาหารอร่อย#','chɔ̂ɔp mâak aa-gàat dii aa-hǎan a-rɔ̀i #',0,'นี่ตอบคำถามอื่น','Answers a different question.']]},
  {v:'อยู่ที่ไหนคะ',vr:'yùu tîi nǎi ká',ve:'Where do you live?',me:'I live in a condo around here.',
   o:[['ผมอยู่คอนโดแถวนี้#','pǒm yùu kɔɔn-doo tɛ̌ɛo níi #',1,'ถูกต้อง','Correct.'],
      ['เพิ่งมาได้ไม่นาน#','pə̂ng maa dâi mâi naan #',0,'นี่ตอบเรื่องเวลา ไม่ใช่สถานที่','Answers about time, not place.']]},
  {v:'อยู่ไทยมานานหรือยังคะ',vr:'yùu tai maa naan rʉ̌ʉ yang ká',ve:'Have you lived in Thailand long?',me:'Two years already.',
   o:[['อยู่มาสองปีแล้ว#','yùu maa sɔ̌ɔng bpii lɛ́ɛo #',1,'ถูกต้อง','Correct.'],
      ['คุณอยู่ที่ไหน#','kun yùu tîi nǎi #',0,'นี่เป็นคำถาม ไม่ใช่คำตอบ','This is a question, not an answer.']]},
  {v:'ชอบเมืองไทยไหมคะ',vr:'chɔ̂ɔp mʉang-tai mǎi ká',ve:'Do you like Thailand?',me:'Yes, a lot — good weather, good food.',
   o:[['ชอบมาก อากาศดี อาหารอร่อย#','chɔ̂ɔp mâak aa-gàat dii aa-hǎan a-rɔ̀i #',1,'ถูกต้อง คนไทยชอบฟังแบบนี้','Right, and Thais love hearing this.'],
      ['ทำงานที่ออฟฟิศในเมือง#','tam-ngaan tîi ɔ́ɔp-fít nai mʉang #',0,'ไม่เกี่ยวกับคำถาม','Unrelated to the question.']]},
  {v:'ทำงานที่ไหนคะ',vr:'tam-ngaan tîi nǎi ká',ve:'Where do you work?',me:'I work at an office in the city.',
   o:[['ทำงานที่ออฟฟิศในเมือง#','tam-ngaan tîi ɔ́ɔp-fít nai mʉang #',1,'ถูกต้อง','Correct.'],
      ['อยู่มาสองปีแล้ว#','yùu maa sɔ̌ɔng bpii lɛ́ɛo #',0,'ตอบคำถามก่อนหน้าไปแล้ว','Already answered an earlier question.']]},
  {v:'คอนโดเช่าอยู่หรือซื้อเองคะ',vr:'kɔɔn-doo châo yùu rʉ̌ʉ sʉ́ʉ eeng ká',ve:'Are you renting the condo or did you buy it?',me:"I'm renting.",
   o:[['เช่าอยู่#','châo yùu',1,'ถูกต้อง','Correct.'],
      ['ใกล้รถไฟฟ้า#','glâi rót-fai-fáa',0,'นี่ตอบเรื่องทำเลไม่ใช่เรื่องเช่าหรือซื้อ','Answers about location, not rent vs own.']]},
  {v:'ค่าเช่าแพงไหมคะ',vr:'kâa-châo pɛɛng-mǎi ká',ve:'Is the rent expensive?',me:'The room is fully furnished and near the BTS.',
   o:[['ห้องมีเฟอร์นิเจอร์ครบ ใกล้รถไฟฟ้า#','hɔ̂ng mii fəə-ní-jəə króp glâi rót-fai-fáa',1,'ถูกต้อง อธิบายว่าคุ้มค่าทำไม','Right — explains why it is worth the price.'],
      ['ทำงานกี่โมงถึงกี่โมง#','tam-ngaan gìi-moong tʉ̌ng gìi-moong #',0,'ไม่เกี่ยวกับค่าเช่า','Unrelated to the rent question.']]},
  {v:'ทำงานกี่โมงถึงกี่โมงคะ เห็นว่างานเยอะ',vr:'tam-ngaan gìi-moong tʉ̌ng gìi-moong ká, hěn wâa ngaan yə́',ve:'What hours do you work? Sounds like a lot.',me:'I work at an office in the city, nine to six.',
   o:[['ทำงานที่ออฟฟิศในเมือง#','tam-ngaan tîi ɔ́ɔp-fít nai mʉang #',1,'ได้ ตอบด้วยที่ทำงานก่อนแล้วขยายเวลาต่อได้','Fine — answer with the workplace, you can add hours after.'],
      ['ค่าเช่าเดือนละเท่าไหร่#','kâa-châo tâo-rài #',0,'นี่เป็นคำถาม ไม่ใช่คำตอบ','This is a question, not an answer.']]}],
 otherTh:'เพื่อนร่วมงาน', otherEn:'Coworker',
 soundPair:{a:{th:'ครู',ro:'kruu',en:'teacher — unaspirated start'},b:{th:'คู่',ro:'kûu',en:'pair — different tone & vowel length'},
  titleTh:'ฟังดีๆ: ครู กับ คู่',titleEn:'Listen closely: kruu vs kûu',shortEn:'kruu / kûu',
  introTh:'ฟังความยาวสระและวรรณยุกต์ให้ดี',introEn:'Listen for the vowel length and the tone.'},
 speakIdx:[1,3,6],
 real:[
  {th:'ทำงานอะไรอ่ะ',ro:'tam-ngaan a-rai à',en:'what do you do (casual)',t:'cas'},
  {th:'อยู่มาตั้งนานแล้ว',ro:'yùu maa dtâng naan lɛ́ɛo #',en:'been here ages (adds emphasis with "dtâng")',t:'gen'}],
 doneTh:'คุยเรื่องงานและที่อยู่สำเร็จ!',doneEn:'Job & living talk complete!',
 nextTh:'บทหน้า: วลีเอาตัวรอดเมื่อฟังไม่ทัน',nextEn:'Next: survival phrases for when you miss what they said.'
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[3]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
