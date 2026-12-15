// Lesson 20: ร้านสะดวกซื้อ ไปรษณีย์ ธนาคาร (7-Eleven, post office, bank) — Unit 6 closer
(function(){
const cfg={
 "t": [
  "บท 20 ร้านสะดวกซื้อ ไปรษณีย์ ธนาคาร",
  "Lesson 20: 7-Eleven, post office and bank"
 ],
 "s": [
  "ยูนิต 6 ธุระประจำวัน · บทปิดยูนิต · ประมาณ 20 นาที · 16 วลี",
  "Unit 6 Everyday errands · unit closer · about 20 min · 16 phrases"
 ],
 "PH": [
  {
   "th": "อุ่นด้วย#",
   "ro": "ùn dûai #",
   "en": "Heat it up, please.",
   "t": "gen"
  },
  {
   "th": "ไม่ต้องอุ่น#",
   "ro": "mâi dtɔ̂ng ùn #",
   "en": "No need to heat it.",
   "t": "gen"
  },
  {
   "th": "ไม่รับถุง#",
   "ro": "mâi ráp tǔng #",
   "en": "No bag, thanks.",
   "t": "gen"
  },
  {
   "th": "ขอหลอดด้วย#",
   "ro": "kɔ̌ɔ lɔ̀ɔt dûai #",
   "en": "A straw too, please.",
   "t": "gen"
  },
  {
   "th": "เติมเงินมือถือ#",
   "ro": "dtəəm ngən mʉʉ-tʉ̌ʉ #",
   "en": "Top up my phone, please.",
   "t": "gen"
  },
  {
   "th": "ร้อยบาท#",
   "ro": "rɔ́ɔi bàat #",
   "en": "A hundred baht.",
   "t": "gen"
  },
  {
   "th": "จ่ายบิลค่าไฟได้ไหม#",
   "ro": "jàai bin kâa fai dâi mǎi #",
   "en": "Can I pay my electricity bill here?",
   "t": "gen"
  },
  {
   "th": "ส่งพัสดุไปต่างประเทศ#",
   "ro": "sòng pát-sà-dù bpai dtàang-bprà-têet #",
   "en": "I'd like to send a parcel abroad.",
   "t": "gen"
  },
  {
   "th": "ส่งแบบด่วน#",
   "ro": "sòng bɛ̀ɛp dùan #",
   "en": "Express, please.",
   "t": "gen"
  },
  {
   "th": "กี่วันถึง#",
   "ro": "gìi wan tʉ̌ng #",
   "en": "How many days to arrive?",
   "t": "gen"
  },
  {
   "th": "ขอกล่องหนึ่งใบ#",
   "ro": "kɔ̌ɔ glɔ̀ng nʉ̀ng bai #",
   "en": "One box, please.",
   "t": "gen"
  },
  {
   "th": "อยากเปิดบัญชี#",
   "ro": "yàak bpə̀ət ban-chii #",
   "en": "I'd like to open an account.",
   "t": "gen"
  },
  {
   "th": "แลกเงิน#",
   "ro": "lɛ̂ɛk ngən #",
   "en": "I'd like to exchange money.",
   "t": "gen"
  },
  {
   "th": "ต้องใช้พาสปอร์ตไหม#",
   "ro": "dtɔ̂ng chái páat-sà-bpɔ̀ɔt mǎi #",
   "en": "Do I need my passport?",
   "t": "gen"
  },
  {
   "th": "บัตรติดตู้#",
   "ro": "bàt dtìt dtûu #",
   "en": "The ATM swallowed my card.",
   "t": "gen"
  },
  {
   "th": "กดเงินไม่ได้#",
   "ro": "gòt ngən mâi dâi #",
   "en": "I can't withdraw money.",
   "t": "gen"
  }
 ],
 "spoken": [
  [
   "อุ่นด้วย#",
   "ùn dûai #"
  ],
  [
   "ไม่อุ่น#",
   "mâi ùn #"
  ],
  [
   "ไม่เอาถุง#",
   "mâi ao tǔng #"
  ],
  [
   "ขอหลอดด้วย#",
   "kɔ̌ɔ lɔ̀ɔt dûai #"
  ],
  [
   "เติมเงินโทรศัพท์#",
   "dtəəm ngən too-rá-sàp #"
  ],
  [
   "ร้อยนึง#",
   "rɔ́ɔi nʉng #"
  ],
  [
   "จ่ายค่าไฟได้มั้ย#",
   "jàai kâa fai dâi mái #"
  ],
  [
   "ส่งของไปต่างประเทศ#",
   "sòng kɔ̌ɔng bpai dtàang-bprà-têet #"
  ],
  [
   "ส่งด่วน#",
   "sòng dùan #"
  ],
  [
   "กี่วันถึง#",
   "gìi wan tʉ̌ng #"
  ],
  null,
  null,
  null,
  [
   "ใช้พาสปอร์ตมั้ย#",
   "chái páat-sà-bpɔ̀ɔt mái #"
  ],
  [
   "ตู้กินบัตร#",
   "dtûu gin bàt #"
  ],
  [
   "กดตังค์ไม่ได้#",
   "gòt dtang mâi dâi #"
  ]
 ],
 "RP": [
  {
   "v": "ข้าวกะเพราไก่ อุ่นไหมคะ",
   "vr": "kâao gà-prao gài, ùn mǎi ká",
   "ve": "Basil chicken rice — heat it up?",
   "me": "Yes, please. And no bag.",
   "o": [
    [
     "อุ่นด้วย# ไม่รับถุง",
     "ùn dûai #, mâi ráp tǔng",
     1,
     "ถูกต้อง ตอบสองเรื่องในประโยคเดียว",
     "Right — two answers in one line."
    ],
    [
     "ไม่ต้องอุ่น#",
     "mâi dtɔ̂ng ùn #",
     0,
     "ข้าวกล่องเย็นๆ ไม่อร่อยนะ",
     "Cold boxed rice isn't great!"
    ]
   ]
  },
  {
   "v": "มีอะไรเพิ่มไหมคะ",
   "vr": "mii à-rai pə̂əm mǎi ká",
   "ve": "Anything else?",
   "me": "Top up my phone, please — 100 baht.",
   "o": [
    [
     "เติมเงินมือถือ ร้อยบาท#",
     "dtəəm ngən mʉʉ-tʉ̌ʉ, rɔ́ɔi bàat #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "แลกเงิน#",
     "lɛ̂ɛk ngən #",
     0,
     "เซเว่นไม่รับแลกเงิน",
     "7-Eleven doesn't exchange money."
    ]
   ]
  },
  {
   "v": "เบอร์อะไรคะ",
   "vr": "bəə à-rai ká",
   "ve": "What's the number?",
   "me": "(read your number) ...",
   "o": [
    [
     "ศูนย์เก้าหนึ่ง...#",
     "sǔun gâo nʉ̀ng ... #",
     1,
     "ถูกต้อง อ่านเลขทีละตัว",
     "Right — read it digit by digit."
    ],
    [
     "กี่วันถึง#",
     "gìi wan tʉ̌ng #",
     0,
     "ไม่เกี่ยว",
     "Unrelated."
    ]
   ]
  },
  {
   "v": "(ที่ไปรษณีย์) ส่งอะไรคะ",
   "vr": "(post office) sòng à-rai ká",
   "ve": "(Post office) What are you sending?",
   "me": "A parcel abroad — to Australia.",
   "o": [
    [
     "ส่งพัสดุไปต่างประเทศ ออสเตรเลีย#",
     "sòng pát-sà-dù bpai dtàang-bprà-têet, ɔ́ɔt-dtree-lia #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ไม่รับถุง#",
     "mâi ráp tǔng #",
     0,
     "ที่นี่ไม่ใช่เซเว่นแล้ว",
     "You're not at 7-Eleven anymore."
    ]
   ]
  },
  {
   "v": "ธรรมดาหรือด่วนคะ",
   "vr": "tam-má-daa rʉ̌ʉ dùan ká",
   "ve": "Standard or express?",
   "me": "How many days to arrive?",
   "o": [
    [
     "กี่วันถึง#",
     "gìi wan tʉ̌ng #",
     1,
     "ถามก่อนตัดสินใจ ดีมาก",
     "Good — ask before deciding."
    ],
    [
     "ร้อยบาท#",
     "rɔ́ɔi bàat #",
     0,
     "ไม่ได้ตอบ",
     "Doesn't answer."
    ]
   ]
  },
  {
   "v": "ด่วนห้าวัน ธรรมดาสองอาทิตย์ค่ะ",
   "vr": "dùan hâa wan, tam-má-daa sɔ̌ɔng aa-tít kâ",
   "ve": "Express 5 days, standard 2 weeks.",
   "me": "Express, please.",
   "o": [
    [
     "ส่งแบบด่วน#",
     "sòng bɛ̀ɛp dùan #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ขอกล่องหนึ่งใบ#",
     "kɔ̌ɔ glɔ̀ng nʉ̀ng bai #",
     0,
     "ของใส่กล่องแล้ว",
     "It's already boxed."
    ]
   ]
  },
  {
   "v": "(ที่ธนาคาร) สวัสดีค่ะ รับบริการอะไรคะ",
   "vr": "(bank) sà-wàt-dii kâ, ráp bɔɔ-rí-gaan à-rai ká",
   "ve": "(Bank) Hello, how can I help?",
   "me": "The ATM swallowed my card.",
   "o": [
    [
     "บัตรติดตู้#",
     "bàt dtìt dtûu #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "อยากเปิดบัญชี#",
     "yàak bpə̀ət ban-chii #",
     0,
     "ปัญหาคือบัตรติดตู้",
     "The problem is your card."
    ]
   ]
  },
  {
   "v": "ตู้ไหนคะ ต้องใช้พาสปอร์ตยืนยันตัวตนนะคะ",
   "vr": "dtûu nǎi ká, dtɔ̂ng chái páat-sà-bpɔ̀ɔt yʉʉn-yan dtua-dton ná ká",
   "ve": "Which ATM? We need your passport to confirm it's you.",
   "me": "The one outside. Here's my passport.",
   "o": [
    [
     "ตู้ข้างนอก# นี่พาสปอร์ต",
     "dtûu kâang-nɔ̂ɔk #, nîi páat-sà-bpɔ̀ɔt",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "กดเงินไม่ได้#",
     "gòt ngən mâi dâi #",
     0,
     "ไม่ได้ตอบว่าตู้ไหน",
     "Doesn't say which ATM."
    ]
   ]
  },
  {
   "v": "รอสักครู่นะคะ เดี๋ยวเอาบัตรมาให้ค่ะ",
   "vr": "rɔɔ sàk-krûu ná ká, dǐao ao bàt maa hâi kâ",
   "ve": "One moment — I'll get your card.",
   "me": "Thank you.",
   "o": [
    [
     "ขอบคุณ#",
     "kɔ̀ɔp-kun #",
     1,
     "ปิดแบบสุภาพ จบยูนิต 6!",
     "A polite finish — Unit 6 done!"
    ],
    [
     "ส่งแบบด่วน#",
     "sòng bɛ̀ɛp dùan #",
     0,
     "นั่นคือที่ไปรษณีย์",
     "That was at the post office."
    ]
   ]
  }
 ],
 "casual": [
  {
   "v": "อุ่นมั้ยคะ",
   "vr": "ùn mái ká",
   "ve": "Heat it?",
   "m": "อุ่น ไม่เอาถุง#",
   "mr": "ùn, mâi ao tǔng #",
   "me": "Yes, no bag.",
   "n": [
    "ที่เซเว่นพนักงานจะถาม \"อุ่นมั้ย\" กับอาหารแช่แข็งเสมอ",
    "7-Eleven staff always ask \"ùn mái\" for frozen meals."
   ]
  },
  {
   "v": "รับอะไรเพิ่มมั้ย",
   "vr": "ráp à-rai pə̂əm mái",
   "ve": "Anything else?",
   "m": "เติมเงินร้อยนึง#",
   "mr": "dtəəm ngən rɔ́ɔi nʉng #",
   "me": "Top-up, 100."
  },
  {
   "v": "เบอร์",
   "vr": "bəə",
   "ve": "Number?",
   "m": "ศูนย์เก้าหนึ่ง...#",
   "mr": "sǔun gâo nʉ̀ng ... #",
   "me": "091..."
  },
  {
   "v": "ส่งไรคะ",
   "vr": "sòng rai ká",
   "ve": "Sending what?",
   "m": "ส่งของไปออสเตรเลีย#",
   "mr": "sòng kɔ̌ɔng bpai ɔ́ɔt-dtree-lia #",
   "me": "Stuff to Australia."
  },
  {
   "v": "ธรรมดาหรือด่วน",
   "vr": "tam-má-daa rʉ̌ʉ dùan",
   "ve": "Standard or express?",
   "m": "ด่วน กี่วันถึง#",
   "mr": "dùan, gìi wan tʉ̌ng #",
   "me": "Express — how long?"
  },
  {
   "v": "ห้าวัน",
   "vr": "hâa wan",
   "ve": "Five days.",
   "m": "โอเค#",
   "mr": "oo-kee #",
   "me": "OK."
  },
  {
   "v": "มีไรให้ช่วยคะ",
   "vr": "mii rai hâi chûai ká",
   "ve": "How can I help?",
   "m": "ตู้กินบัตร#",
   "mr": "dtûu gin bàt #",
   "me": "The ATM ate my card.",
   "n": [
    "\"ตู้กินบัตร\" = ตู้ ATM ดูดบัตรไว้ พูดกันทั่วไป",
    "\"dtûu gin bàt\" (the machine ate my card) is the everyday way to say it."
   ]
  },
  {
   "v": "ขอพาสปอร์ตหน่อยค่ะ",
   "vr": "kɔ̌ɔ páat-sà-bpɔ̀ɔt nɔ̀i kâ",
   "ve": "Passport, please.",
   "m": "นี่#",
   "mr": "nîi #",
   "me": "Here."
  }
 ],
 "otherTh": "พนักงาน",
 "otherEn": "Staff",
 "soundPair": {
  "a": {
   "th": "ส่ง",
   "ro": "sòng",
   "en": "to send — low tone, short o"
  },
  "b": {
   "th": "สอง",
   "ro": "sɔ̌ɔng",
   "en": "two — rising tone, long ɔɔ"
  },
  "titleTh": "ส่ง หรือ สอง?",
  "titleEn": "sòng or sɔ̌ɔng?",
  "shortEn": "sòng / sɔ̌ɔng",
  "introTh": "ที่ไปรษณีย์ \"ส่ง\" กับ \"สอง\" ได้ยินบ่อย ต่างทั้งสระและวรรณยุกต์",
  "introEn": "At the post office you'll hear both — they differ in vowel and tone."
 },
 "speakIdx": [
  0,
  4,
  7
 ],
 "real": [
  {
   "th": "กดตังค์",
   "ro": "gòt dtang",
   "en": "to withdraw cash (\"press money\")",
   "t": "cas"
  },
  {
   "th": "ตู้กินบัตร",
   "ro": "dtûu gin bàt",
   "en": "the ATM swallowed my card",
   "t": "cas"
  }
 ],
 "realQuiz": {
  "qTh": "พนักงานเซเว่นถาม \"อุ่นมั้ย\" ถ้าอยากให้อุ่น ตอบว่าอะไร",
  "qEn": "The 7-Eleven clerk asks \"ùn mái\". You want it heated. What do you say?",
  "opts": [
   [
    "อุ่นด้วยครับ/ค่ะ",
    "ùn dûai #",
    1,
    "ถูกต้อง",
    "Right."
   ],
   [
    "ไม่ต้องอุ่นครับ/ค่ะ",
    "mâi dtɔ̂ng ùn #",
    0,
    "แบบนี้คือไม่ให้อุ่น",
    "That means don't heat it."
   ],
   [
    "ไม่รับถุงครับ/ค่ะ",
    "mâi ráp tǔng #",
    0,
    "ตอบเรื่องถุง ไม่ใช่เรื่องอุ่น",
    "That's about the bag."
   ]
  ]
 },
 "doneTh": "จบยูนิต 6!",
 "doneEn": "Unit 6 complete!",
 "doneSubTh": "คุณซื้อของที่เซเว่น เติมเงิน ส่งพัสดุ และแก้ปัญหาที่ธนาคารได้แล้ว",
 "doneSubEn": "You can shop at 7-Eleven, top up, send parcels and sort out a bank problem.",
 "nextTh": "ยูนิตหน้า: ภาษาพูดจริงและสแลง",
 "nextEn": "Next unit: real spoken Thai and slang"
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[20]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
