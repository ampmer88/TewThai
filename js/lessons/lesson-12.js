// Lesson 12: เรียกแท็กซี่และรถจากแอป (taxi from the airport, meter, directions, paying the fare)
(function(){
const cfg={
 "t": [
  "บท 12 เรียกแท็กซี่และรถจากแอป",
  "Lesson 12: Taxis and ride apps"
 ],
 "s": [
  "ยูนิต 4 การเดินทาง · ประมาณ 20 นาที · 17 วลี",
  "Unit 4 Getting around · about 20 min · 17 phrases"
 ],
 "PH": [
  {
   "th": "ไป...#",
   "ro": "bpai ... #",
   "en": "To ..., please.",
   "t": "gen"
  },
  {
   "th": "ไปสุขุมวิทซอยสิบเอ็ด#",
   "ro": "bpai sù-kʉ̌m-wít sɔɔi sìp-èt #",
   "en": "To Sukhumvit Soi 11, please.",
   "t": "gen"
  },
  {
   "th": "เปิดมิเตอร์ด้วย#",
   "ro": "bpə̀ət mí-dtəə dûai #",
   "en": "Please turn on the meter.",
   "t": "pol"
  },
  {
   "th": "ไปทางด่วนได้ไหม#",
   "ro": "bpai taang-dùan dâi-mǎi #",
   "en": "Can we take the expressway?",
   "t": "gen"
  },
  {
   "th": "ค่าทางด่วนเท่าไหร่#",
   "ro": "kâa taang-dùan tâo-rài #",
   "en": "How much is the toll?",
   "t": "gen"
  },
  {
   "th": "ตรงไป#",
   "ro": "dtrong bpai #",
   "en": "Go straight.",
   "t": "gen"
  },
  {
   "th": "เลี้ยวซ้าย#",
   "ro": "líao sáai #",
   "en": "Turn left.",
   "t": "gen"
  },
  {
   "th": "เลี้ยวขวา#",
   "ro": "líao kwǎa #",
   "en": "Turn right.",
   "t": "gen"
  },
  {
   "th": "กลับรถ#",
   "ro": "glàp rót #",
   "en": "Make a U-turn.",
   "t": "gen"
  },
  {
   "th": "ช้าๆ หน่อย#",
   "ro": "cháa-cháa nɔ̀i #",
   "en": "Slow down a bit, please.",
   "t": "pol"
  },
  {
   "th": "จอดตรงนี้#",
   "ro": "jɔ̀ɔt dtrong-níi #",
   "en": "Stop here.",
   "t": "gen"
  },
  {
   "th": "จอดข้างหน้า#",
   "ro": "jɔ̀ɔt kâang-nâa #",
   "en": "Stop up ahead.",
   "t": "gen"
  },
  {
   "th": "เท่าไหร่#",
   "ro": "tâo-rài #",
   "en": "How much?",
   "t": "gen"
  },
  {
   "th": "มีเงินทอนไหม#",
   "ro": "mii ngən-tɔɔn mǎi #",
   "en": "Do you have change?",
   "t": "gen"
  },
  {
   "th": "รอตรงประตูสาม#",
   "ro": "rɔɔ dtrong bprà-dtuu sǎam #",
   "en": "I'm waiting at Gate 3. (for an app pickup)",
   "t": "gen"
  },
  {
   "th": "ถึงแล้ว#",
   "ro": "tʉ̌ng lɛ́ɛo #",
   "en": "We're here.",
   "t": "gen"
  },
  {
   "th": "รถติดมากไหม#",
   "ro": "rót dtìt mâak mǎi #",
   "en": "Is the traffic bad?",
   "t": "gen"
  }
 ],
 "spoken": [
  null,
  [
   "ไปสุขุมวิทสิบเอ็ด#",
   "bpai sù-kʉ̌m-wít sìp-èt #"
  ],
  [
   "กดมิเตอร์ด้วย#",
   "gòt mí-dtəə dûai #"
  ],
  [
   "ขึ้นด่วนได้มั้ย#",
   "kʉ̂n dùan dâi mái #"
  ],
  [
   "ด่วนเท่าไหร่#",
   "dùan tâo-rài #"
  ],
  [
   "ตรงไปเลย#",
   "dtrong bpai ləəi #"
  ],
  [
   "ซ้าย#",
   "sáai #"
  ],
  [
   "ขวา#",
   "kwǎa #"
  ],
  [
   "ยูเทิร์น#",
   "yuu-təən #"
  ],
  null,
  [
   "จอดนี่แหละ#",
   "jɔ̀ɔt nîi lɛ̀ #"
  ],
  [
   "จอดข้างหน้านี้เลย#",
   "jɔ̀ɔt kâang-nâa níi ləəi #"
  ],
  null,
  [
   "มีทอนป่ะ#",
   "mii tɔɔn bpà #"
  ],
  [
   "รอประตูสาม#",
   "rɔɔ bprà-dtuu sǎam #"
  ],
  [
   "ถึงละ#",
   "tʉ̌ng lá #"
  ],
  [
   "รถติดป่ะ#",
   "rót dtìt bpà #"
  ]
 ],
 "RP": [
  {
   "v": "ไปไหนครับ",
   "vr": "bpai nǎi kráp",
   "ve": "Where to?",
   "me": "Sukhumvit Soi 11, please.",
   "o": [
    [
     "ไปสุขุมวิทซอยสิบเอ็ด#",
     "bpai sù-kʉ̌m-wít sɔɔi sìp-èt #",
     1,
     "ถูกต้อง บอกที่หมายให้ชัด",
     "Right — a clear destination."
    ],
    [
     "จอดตรงนี้#",
     "jɔ̀ɔt dtrong-níi #",
     0,
     "ยังไม่ได้ออกรถเลย",
     "You haven't even set off yet."
    ]
   ]
  },
  {
   "v": "สุขุมวิทเหมาห้าร้อยนะครับ",
   "vr": "sù-kʉ̌m-wít mǎo hâa-rɔ́ɔi ná kráp",
   "ve": "Sukhumvit — flat 500 baht.",
   "me": "Please use the meter.",
   "o": [
    [
     "เปิดมิเตอร์ด้วย#",
     "bpə̀ət mí-dtəə dûai #",
     1,
     "ถูกต้อง แท็กซี่ในกรุงเทพควรใช้มิเตอร์ ขอได้เสมอ",
     "Right — Bangkok taxis should use the meter. You can always ask."
    ],
    [
     "มีเงินทอนไหม#",
     "mii ngən-tɔɔn mǎi #",
     0,
     "ยังไม่ถึงตอนจ่ายเงิน",
     "It is not time to pay yet."
    ]
   ]
  },
  {
   "v": "ได้ครับ ขึ้นทางด่วนไหมครับ จะได้เร็ว",
   "vr": "dâi kráp, kʉ̂n taang-dùan mǎi kráp, jà dâi reo",
   "ve": "Okay. Expressway? It's faster.",
   "me": "How much is the toll?",
   "o": [
    [
     "ค่าทางด่วนเท่าไหร่#",
     "kâa taang-dùan tâo-rài #",
     1,
     "ถามก่อนดี เพราะผู้โดยสารเป็นคนจ่ายค่าทางด่วน",
     "Good to ask — the passenger pays the toll."
    ],
    [
     "เลี้ยวซ้าย#",
     "líao sáai #",
     0,
     "ยังไม่ได้ตอบเรื่องทางด่วน",
     "That doesn't answer the expressway question."
    ]
   ]
  },
  {
   "v": "สองด่าน ประมาณร้อยนึงครับ",
   "vr": "sɔ̌ɔng dàan, bprà-maan rɔ́ɔi nʉng kráp",
   "ve": "Two toll gates, about 100.",
   "me": "Okay, take the expressway.",
   "o": [
    [
     "ได้# ขึ้นทางด่วนเลย",
     "dâi # kʉ̂n taang-dùan ləəi",
     1,
     "ตอบรับสั้นๆ ได้เลย",
     "A short yes works."
    ],
    [
     "ช้าๆ หน่อย#",
     "cháa-cháa nɔ̀i #",
     0,
     "ไม่ได้ตอบคำถาม",
     "That doesn't answer the question."
    ]
   ]
  },
  {
   "v": "ลงทางด่วนแล้วครับ ไปทางไหนต่อ",
   "vr": "long taang-dùan lɛ́ɛo kráp, bpai taang-nǎi dtɔ̀ɔ",
   "ve": "We're off the expressway. Which way now?",
   "me": "Go straight, then turn left.",
   "o": [
    [
     "ตรงไป แล้วเลี้ยวซ้าย#",
     "dtrong bpai, lɛ́ɛo líao sáai #",
     1,
     "ถูกต้อง บอกทางทีละขั้น",
     "Right — directions one step at a time."
    ],
    [
     "ถึงแล้ว#",
     "tʉ̌ng lɛ́ɛo #",
     0,
     "ยังไม่ถึง",
     "You're not there yet."
    ]
   ]
  },
  {
   "v": "ซอยนี้ใช่ไหมครับ",
   "vr": "sɔɔi níi châi-mǎi kráp",
   "ve": "Is it this soi?",
   "me": "Yes — stop up ahead, please.",
   "o": [
    [
     "จอดข้างหน้า#",
     "jɔ̀ɔt kâang-nâa #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "กลับรถ#",
     "glàp rót #",
     0,
     "ถ้าใช่ซอยนี้ ไม่ต้องกลับรถ",
     "If this is the right soi, no U-turn needed."
    ]
   ]
  },
  {
   "v": "สามร้อยสี่สิบ บวกทางด่วนร้อยนึง สี่ร้อยสี่สิบครับ",
   "vr": "sǎam-rɔ́ɔi-sìi-sìp, bùak taang-dùan rɔ́ɔi nʉng, sìi-rɔ́ɔi-sìi-sìp kráp",
   "ve": "340 plus 100 toll — 440.",
   "me": "Do you have change? (holding a 500)",
   "o": [
    [
     "มีเงินทอนไหม#",
     "mii ngən-tɔɔn mǎi #",
     1,
     "ถูกต้อง ถามก่อนยื่นแบงก์ใหญ่ แท็กซี่หลายคันไม่ค่อยมีเงินทอน",
     "Right — ask before handing over a big note; many drivers carry little change."
    ],
    [
     "เท่าไหร่#",
     "tâo-rài #",
     0,
     "คนขับเพิ่งบอกราคาไป",
     "The driver just told you the price."
    ]
   ]
  },
  {
   "v": "มีครับ ทอนหกสิบครับ",
   "vr": "mii kráp, tɔɔn hòk-sìp kráp",
   "ve": "Yes — here's 60 change.",
   "me": "Thank you.",
   "o": [
    [
     "ขอบคุณ#",
     "kɔ̀ɔp-kun #",
     1,
     "ปิดแบบสุภาพ ได้ XP เต็ม",
     "A polite finish. Full XP."
    ],
    [
     "รถติดมากไหม#",
     "rót dtìt mâak mǎi #",
     0,
     "ถึงแล้ว เรื่องรถติดไม่สำคัญแล้ว",
     "You've arrived — traffic doesn't matter now."
    ]
   ]
  }
 ],
 "casual": [
  {
   "v": "ไปไหนครับ",
   "vr": "bpai nǎi kráp",
   "ve": "Where to?",
   "m": "สุขุมวิทสิบเอ็ด#",
   "mr": "sù-kʉ̌m-wít sìp-èt #",
   "me": "Sukhumvit 11.",
   "n": [
    "คนไทยมักตัดคำว่า \"ไป\" และ \"ซอย\" บอกแค่ชื่อถนนกับเลขซอย",
    "Thais often drop \"bpai\" and \"sɔɔi\" — just the road and the number."
   ]
  },
  {
   "v": "เหมาห้าร้อยนะ",
   "vr": "mǎo hâa-rɔ́ɔi ná",
   "ve": "Flat 500, okay?",
   "m": "กดมิเตอร์เถอะ#",
   "mr": "gòt mí-dtəə tə̀ #",
   "me": "Just use the meter.",
   "n": [
    "คนไทยพูด \"กดมิเตอร์\" มากกว่า \"เปิดมิเตอร์\" ส่วน \"เหมา\" คือราคาเหมาไม่ใช้มิเตอร์",
    "People say \"gòt mí-dtəə\" (press the meter) more than \"bpə̀ət\". \"mǎo\" is a flat, no-meter price."
   ]
  },
  {
   "v": "ขึ้นด่วนมั้ย",
   "vr": "kʉ̂n dùan mái",
   "ve": "Expressway?",
   "m": "ด่วนเท่าไหร่#",
   "mr": "dùan tâo-rài #",
   "me": "How much?",
   "n": [
    "\"ทางด่วน\" หดเหลือ \"ด่วน\"",
    "\"taang-dùan\" shrinks to just \"dùan\"."
   ]
  },
  {
   "v": "ร้อยนึง",
   "vr": "rɔ́ɔi nʉng",
   "ve": "A hundred.",
   "m": "ขึ้นเลย#",
   "mr": "kʉ̂n ləəi #",
   "me": "Go for it."
  },
  {
   "v": "ไปไงต่อครับ",
   "vr": "bpai ngai dtɔ̀ɔ kráp",
   "ve": "How do we go from here?",
   "m": "ตรงไป แล้วซ้าย#",
   "mr": "dtrong bpai, lɛ́ɛo sáai #",
   "me": "Straight, then left.",
   "n": [
    "บอกทางแค่ \"ซ้าย\" \"ขวา\" ก็พอ คำว่า \"เลี้ยว\" มักถูกตัดทิ้ง",
    "Just \"sáai\" / \"kwǎa\" is enough — \"líao\" (turn) usually gets dropped."
   ]
  },
  {
   "v": "ซอยนี้ป่ะ",
   "vr": "sɔɔi níi bpà",
   "ve": "This soi?",
   "m": "ใช่ จอดหน้าเซเว่น#",
   "mr": "châi, jɔ̀ɔt nâa see-wên #",
   "me": "Yep, stop by the 7-Eleven.",
   "n": [
    "คนไทยบอกจุดจอดด้วยร้านที่เห็นชัด เช่น \"หน้าเซเว่น\" บ่อยมาก",
    "Thais give stopping points by landmarks — \"nâa see-wên\" (by the 7-Eleven) is classic."
   ]
  },
  {
   "v": "สี่ร้อยสี่สิบครับ",
   "vr": "sìi-rɔ́ɔi-sìi-sìp kráp",
   "ve": "440.",
   "m": "แบงก์ห้าร้อยทอนได้มั้ย#",
   "mr": "bɛ́ng hâa-rɔ́ɔi tɔɔn dâi mái #",
   "me": "Can you break a 500?",
   "n": [
    "ธนบัตรเรียกว่า \"แบงก์\" เช่น แบงก์ร้อย แบงก์ห้าร้อย",
    "Banknotes are called \"bɛ́ng\" — bɛ́ng rɔ́ɔi, bɛ́ng hâa-rɔ́ɔi."
   ]
  },
  {
   "v": "ได้ครับ หกสิบ",
   "vr": "dâi kráp, hòk-sìp",
   "ve": "Sure, 60 back.",
   "m": "ขอบคุณ#",
   "mr": "kɔ̀ɔp-kun #",
   "me": "Thanks.",
   "n": [
    "ถ้าเงินทอนเป็นเศษไม่กี่บาท หลายคนบอก \"ไม่ต้องทอน\" ให้เป็นทิปคนขับ",
    "If the change is just a few baht, many people say \"mâi dtɔ̂ng tɔɔn\" as a tip."
   ]
  }
 ],
 "otherTh": "คนขับแท็กซี่",
 "otherEn": "Taxi driver",
 "soundPair": {
  "a": {
   "th": "ซ้าย",
   "ro": "sáai",
   "en": "left — high tone"
  },
  "b": {
   "th": "สาย",
   "ro": "sǎai",
   "en": "late / (bus) line — rising tone"
  },
  "titleTh": "ซ้าย หรือ สาย?",
  "titleEn": "sáai or sǎai?",
  "shortEn": "sáai / sǎai",
  "introTh": "บอกทางผิดวรรณยุกต์ คนขับอาจงง ฟังให้แยกออกก่อน",
  "introEn": "Get this tone wrong while giving directions and the driver may be confused."
 },
 "speakIdx": [
  1,
  2,
  10
 ],
 "real": [
  {
   "th": "เหมา",
   "ro": "mǎo",
   "en": "a flat fare with no meter — usually more than the meter would be",
   "t": "gen"
  },
  {
   "th": "แบงก์ร้อย",
   "ro": "bɛ́ng rɔ́ɔi",
   "en": "a 100-baht note (\"bɛ́ng\" = banknote)",
   "t": "gen"
  }
 ],
 "realQuiz": {
  "qTh": "คนขับบอกว่า \"เหมาห้าร้อย\" ถ้าอยากจ่ายตามมิเตอร์ ควรพูดว่าอะไร",
  "qEn": "The driver says \"mǎo hâa-rɔ́ɔi\". You want the meter. What do you say?",
  "opts": [
   [
    "กดมิเตอร์ด้วยครับ/ค่ะ",
    "gòt mí-dtəə dûai #",
    1,
    "ถูกต้อง สุภาพและชัด ถ้าคนขับไม่ยอม ลงแล้วเรียกคันใหม่ได้",
    "Right — polite and clear. If they refuse, you can get another taxi."
   ],
   [
    "ได้",
    "dâi",
    0,
    "แบบนี้คือตกลงจ่าย 500 แบบเหมา",
    "That agrees to the 500 flat fare."
   ],
   [
    "ไม่เป็นไร",
    "mâi-bpen-rai",
    0,
    "คนขับอาจเข้าใจว่าตกลง ไม่ชัดเจน",
    "The driver may take it as a yes — it's unclear."
   ]
  ]
 },
 "doneTh": "เรียกรถสำเร็จ!",
 "doneEn": "Taxi ride complete!",
 "doneSubTh": "คุณบอกที่หมาย ขอมิเตอร์ บอกทาง และจ่ายค่ารถได้แล้ว",
 "doneSubEn": "You can give a destination, ask for the meter, give directions and pay the fare.",
 "nextTh": "บทหน้า: ถามทาง ใกล้หรือไกล",
 "nextEn": "Next: asking the way — near or far?"
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[12]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
