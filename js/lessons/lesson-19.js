// Lesson 19: ร้านขายยาและอาการป่วย (pharmacy, symptoms, how to take medicine)
(function(){
const cfg={
 "t": [
  "บท 19 ร้านขายยาและอาการป่วย",
  "Lesson 19: At the pharmacy"
 ],
 "s": [
  "ยูนิต 6 ธุระประจำวัน · ประมาณ 20 นาที · 16 วลี",
  "Unit 6 Everyday errands · about 20 min · 16 phrases"
 ],
 "PH": [
  {
   "th": "ไม่สบาย#",
   "ro": "mâi sà-baai #",
   "en": "I'm not feeling well.",
   "t": "gen"
  },
  {
   "th": "ปวดหัว#",
   "ro": "bpùat hǔa #",
   "en": "I have a headache.",
   "t": "gen"
  },
  {
   "th": "ปวดท้อง#",
   "ro": "bpùat tɔ́ɔng #",
   "en": "I have a stomach ache.",
   "t": "gen"
  },
  {
   "th": "ท้องเสีย#",
   "ro": "tɔ́ɔng sǐa #",
   "en": "I have diarrhoea.",
   "t": "gen"
  },
  {
   "th": "เป็นไข้#",
   "ro": "bpen kâi #",
   "en": "I have a fever.",
   "t": "gen"
  },
  {
   "th": "เจ็บคอ#",
   "ro": "jèp kɔɔ #",
   "en": "I have a sore throat.",
   "t": "gen"
  },
  {
   "th": "ไอ#",
   "ro": "ai #",
   "en": "I have a cough.",
   "t": "gen"
  },
  {
   "th": "เป็นมาสองวันแล้ว#",
   "ro": "bpen maa sɔ̌ɔng wan lɛ́ɛo #",
   "en": "It's been two days.",
   "t": "gen"
  },
  {
   "th": "มียาแก้...ไหม#",
   "ro": "mii yaa gɛ̂ɛ ... mǎi #",
   "en": "Do you have medicine for ...?",
   "t": "gen"
  },
  {
   "th": "แพ้ยา...#",
   "ro": "pɛ́ɛ yaa ... #",
   "en": "I'm allergic to (drug) ...",
   "t": "gen"
  },
  {
   "th": "กินยังไง#",
   "ro": "gin yang-ngai #",
   "en": "How do I take it?",
   "t": "gen"
  },
  {
   "th": "วันละกี่ครั้ง#",
   "ro": "wan lá gìi kráng #",
   "en": "How many times a day?",
   "t": "gen"
  },
  {
   "th": "ก่อนอาหารหรือหลังอาหาร#?",
   "ro": "gɔ̀ɔn aa-hǎan rʉ̌ʉ lǎng aa-hǎan #?",
   "en": "Before or after meals?",
   "t": "gen"
  },
  {
   "th": "ง่วงไหม#",
   "ro": "ngûang mǎi #",
   "en": "Will it make me drowsy?",
   "t": "gen"
  },
  {
   "th": "ต้องไปหาหมอไหม#",
   "ro": "dtɔ̂ng bpai hǎa mɔ̌ɔ mǎi #",
   "en": "Should I see a doctor?",
   "t": "gen"
  },
  {
   "th": "โรงพยาบาลใกล้ที่สุดอยู่ไหน#",
   "ro": "roong-pá-yaa-baan glâi tîi-sùt yùu nǎi #",
   "en": "Where's the nearest hospital?",
   "t": "gen"
  }
 ],
 "spoken": [
  [
   "ไม่ค่อยสบาย#",
   "mâi kɔ̂i sà-baai #"
  ],
  [
   "ปวดหัวอ่ะ#",
   "bpùat hǔa à #"
  ],
  null,
  [
   "ท้องเสีย#",
   "tɔ́ɔng sǐa #"
  ],
  [
   "มีไข้#",
   "mii kâi #"
  ],
  null,
  null,
  [
   "สองวันละ#",
   "sɔ̌ɔng wan lá #"
  ],
  [
   "มียา...มั้ย#",
   "mii yaa ... mái #"
  ],
  null,
  [
   "กินไง#",
   "gin ngai #"
  ],
  null,
  [
   "ก่อนหรือหลังอาหาร#?",
   "gɔ̀ɔn rʉ̌ʉ lǎng aa-hǎan #?"
  ],
  [
   "กินแล้วง่วงมั้ย#",
   "gin lɛ́ɛo ngûang mái #"
  ],
  [
   "ต้องไปหาหมอมั้ย#",
   "dtɔ̂ng bpai hǎa mɔ̌ɔ mái #"
  ],
  null
 ],
 "RP": [
  {
   "v": "เป็นอะไรมาคะ",
   "vr": "bpen à-rai maa ká",
   "ve": "What seems to be the problem?",
   "me": "I have diarrhoea.",
   "o": [
    [
     "ท้องเสีย#",
     "tɔ́ɔng sǐa #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ไอ#",
     "ai #",
     0,
     "ไม่ใช่อาการที่เป็น",
     "Not your symptom."
    ]
   ]
  },
  {
   "v": "เป็นมานานหรือยังคะ",
   "vr": "bpen maa naan rʉ̌ʉ-yang ká",
   "ve": "How long have you had it?",
   "me": "It's been two days.",
   "o": [
    [
     "เป็นมาสองวันแล้ว#",
     "bpen maa sɔ̌ɔng wan lɛ́ɛo #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "วันละกี่ครั้ง#",
     "wan lá gìi kráng #",
     0,
     "ยังไม่ถึงเรื่องกินยา",
     "Not at the medicine part yet."
    ]
   ]
  },
  {
   "v": "มีไข้ด้วยไหมคะ",
   "vr": "mii kâi dûai mǎi ká",
   "ve": "Any fever?",
   "me": "A little. And a headache.",
   "o": [
    [
     "นิดหน่อย# ปวดหัวด้วย",
     "nít-nɔ̀i #, bpùat hǔa dûai",
     1,
     "ถูกต้อง บอกอาการเพิ่ม",
     "Right — another symptom."
    ],
    [
     "เจ็บคอ#",
     "jèp kɔɔ #",
     0,
     "ไม่ได้ตอบเรื่องไข้",
     "Doesn't answer about fever."
    ]
   ]
  },
  {
   "v": "แพ้ยาอะไรไหมคะ",
   "vr": "pɛ́ɛ yaa à-rai mǎi ká",
   "ve": "Allergic to any medicine?",
   "me": "I'm allergic to penicillin.",
   "o": [
    [
     "แพ้ยาเพนิซิลลิน#",
     "pɛ́ɛ yaa pee-ní-sin-lin #",
     1,
     "ถูกต้อง สำคัญมาก บอกทุกครั้ง",
     "Right — very important. Always say it."
    ],
    [
     "ง่วงไหม#",
     "ngûang mǎi #",
     0,
     "ยังไม่ได้ตอบคำถาม",
     "Doesn't answer the question."
    ]
   ]
  },
  {
   "v": "ได้ค่ะ นี่ผงเกลือแร่กับยาแก้ท้องเสียค่ะ",
   "vr": "dâi kâ, nîi pǒng-glʉa-rɛ̂ɛ gàp yaa gɛ̂ɛ tɔ́ɔng-sǐa kâ",
   "ve": "Here are rehydration salts and anti-diarrhoea pills.",
   "me": "How do I take it?",
   "o": [
    [
     "กินยังไง#",
     "gin yang-ngai #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "โรงพยาบาลใกล้ที่สุดอยู่ไหน#",
     "roong-pá-yaa-baan glâi tîi-sùt yùu nǎi #",
     0,
     "ยังไม่จำเป็น",
     "Not needed yet."
    ]
   ]
  },
  {
   "v": "ผงเกลือแร่ละลายน้ำ จิบบ่อยๆ ยาเม็ดกินครั้งละเม็ด",
   "vr": "pǒng-glʉa-rɛ̂ɛ lá-laai náam, jìp bɔ̀i-bɔ̀i, yaa mét gin kráng lá mét",
   "ve": "Mix the salts with water and sip often. One pill at a time.",
   "me": "Before or after meals?",
   "o": [
    [
     "ก่อนอาหารหรือหลังอาหาร#?",
     "gɔ̀ɔn aa-hǎan rʉ̌ʉ lǎng aa-hǎan #?",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ไม่สบาย#",
     "mâi sà-baai #",
     0,
     "บอกไปแล้ว",
     "Already said."
    ]
   ]
  },
  {
   "v": "หลังอาหารค่ะ วันละสามครั้ง",
   "vr": "lǎng aa-hǎan kâ, wan lá sǎam kráng",
   "ve": "After meals, three times a day.",
   "me": "If it's not better, should I see a doctor?",
   "o": [
    [
     "ถ้าไม่หาย ต้องไปหาหมอไหม#",
     "tâa mâi hǎai, dtɔ̂ng bpai hǎa mɔ̌ɔ mǎi #",
     1,
     "ถูกต้อง คำถามที่ดี",
     "Right — good question."
    ],
    [
     "วันละกี่ครั้ง#",
     "wan lá gìi kráng #",
     0,
     "เขาเพิ่งบอก",
     "She just told you."
    ]
   ]
  },
  {
   "v": "ถ้าเกินสองวันหรือไข้สูง ไปโรงพยาบาลนะคะ",
   "vr": "tâa gəən sɔ̌ɔng wan rʉ̌ʉ kâi sǔung, bpai roong-pá-yaa-baan ná ká",
   "ve": "If it lasts over two more days or the fever's high, go to hospital.",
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
     "ปวดท้อง#",
     "bpùat tɔ́ɔng #",
     0,
     "จบการซื้อยาแล้ว",
     "You're done here."
    ]
   ]
  }
 ],
 "casual": [
  {
   "v": "เป็นไรมาคะ",
   "vr": "bpen rai maa ká",
   "ve": "What's up?",
   "m": "ท้องเสียอ่ะ#",
   "mr": "tɔ́ɔng sǐa à #",
   "me": "Got diarrhoea.",
   "n": [
    "\"เป็นไร\" ย่อจาก \"เป็นอะไร\"",
    "\"bpen rai\" is short for \"bpen à-rai\"."
   ]
  },
  {
   "v": "กี่วันแล้ว",
   "vr": "gìi wan lɛ́ɛo",
   "ve": "How many days?",
   "m": "สองวันละ#",
   "mr": "sɔ̌ɔng wan lá #",
   "me": "Two days now."
  },
  {
   "v": "มีไข้ป่ะ",
   "vr": "mii kâi bpà",
   "ve": "Fever?",
   "m": "นิดนึง ปวดหัวด้วย#",
   "mr": "nít nʉng, bpùat hǔa dûai #",
   "me": "A bit, plus a headache."
  },
  {
   "v": "แพ้ยาไรมั้ย",
   "vr": "pɛ́ɛ yaa rai mái",
   "ve": "Allergic to anything?",
   "m": "แพ้เพนิซิลลิน#",
   "mr": "pɛ́ɛ pee-ní-sin-lin #",
   "me": "Penicillin."
  },
  {
   "v": "เอาเกลือแร่ไปด้วยนะ",
   "vr": "ao glʉa-rɛ̂ɛ bpai dûai ná",
   "ve": "Take some ORS too.",
   "m": "กินไง#",
   "mr": "gin ngai #",
   "me": "How do I take it?",
   "n": [
    "\"เกลือแร่\" = ผงเกลือแร่ (ORS) มีทุกร้านขายยาและเซเว่น",
    "\"glʉa-rɛ̂ɛ\" = oral rehydration salts, at every pharmacy and 7-Eleven."
   ]
  },
  {
   "v": "หลังข้าว วันละสาม",
   "vr": "lǎng kâao, wan lá sǎam",
   "ve": "After food, three a day.",
   "m": "ง่วงมั้ย#",
   "mr": "ngûang mái #",
   "me": "Will it make me sleepy?",
   "n": [
    "คนไทยพูด \"ข้าว\" แทน \"อาหาร\"",
    "Thais say \"kâao\" (rice) for \"meal\"."
   ]
  },
  {
   "v": "ไม่ง่วงค่ะ",
   "vr": "mâi ngûang kâ",
   "ve": "No.",
   "m": "ถ้าไม่หายต้องไปหาหมอมั้ย#",
   "mr": "tâa mâi hǎai dtɔ̂ng bpai hǎa mɔ̌ɔ mái #",
   "me": "If it doesn't stop, doctor?"
  },
  {
   "v": "เกินสองวันไปโรงบาลเลย",
   "vr": "gəən sɔ̌ɔng wan bpai roong-baan ləəi",
   "ve": "Over two days, go to hospital.",
   "m": "โอเค ขอบคุณ#",
   "mr": "oo-kee, kɔ̀ɔp-kun #",
   "me": "OK, thanks.",
   "n": [
    "\"โรงบาล\" ย่อจาก \"โรงพยาบาล\"",
    "\"roong-baan\" is short for \"roong-pá-yaa-baan\" (hospital)."
   ]
  }
 ],
 "otherTh": "เภสัชกร",
 "otherEn": "Pharmacist",
 "soundPair": {
  "a": {
   "th": "ไข้",
   "ro": "kâi",
   "en": "fever — falling tone"
  },
  "b": {
   "th": "ไข่",
   "ro": "kài",
   "en": "egg — low tone"
  },
  "titleTh": "ไข้ หรือ ไข่?",
  "titleEn": "kâi or kài?",
  "shortEn": "kâi / kài",
  "introTh": "บอกว่า \"เป็นไข่\" เภสัชกรคงงง",
  "introEn": "Say you \"have an egg\" and the pharmacist will be puzzled."
 },
 "speakIdx": [
  3,
  10,
  12
 ],
 "real": [
  {
   "th": "เกลือแร่",
   "ro": "glʉa-rɛ̂ɛ",
   "en": "oral rehydration salts (ORS)",
   "t": "gen"
  },
  {
   "th": "โรงบาล",
   "ro": "roong-baan",
   "en": "hospital (short form)",
   "t": "cas"
  }
 ],
 "realQuiz": {
  "qTh": "เภสัชกรบอก \"กินหลังข้าว\" แปลว่าอะไร",
  "qEn": "The pharmacist says \"gin lǎng kâao\". What does it mean?",
  "opts": [
   [
    "กินหลังอาหาร",
    "after meals",
    1,
    "ถูกต้อง \"ข้าว\" ในที่นี้คือมื้ออาหาร",
    "Right — \"kâao\" here means any meal."
   ],
   [
    "กินกับข้าวสวยเท่านั้น",
    "only with rice",
    0,
    "ไม่ใช่ แปลว่าหลังมื้ออาหาร",
    "No — it just means after a meal."
   ],
   [
    "กินก่อนอาหาร",
    "before meals",
    0,
    "\"หลัง\" = after",
    "\"lǎng\" = after."
   ]
  ]
 },
 "doneTh": "ซื้อยาได้แล้ว!",
 "doneEn": "Pharmacy done!",
 "doneSubTh": "คุณบอกอาการ บอกการแพ้ยา และถามวิธีกินยาได้",
 "doneSubEn": "You can describe symptoms, mention allergies and ask how to take medicine.",
 "nextTh": "บทหน้า: ร้านสะดวกซื้อ ไปรษณีย์ ธนาคาร",
 "nextEn": "Next: convenience store, post office, bank"
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[19]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
