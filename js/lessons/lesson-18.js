// Lesson 18: แจ้งปัญหาที่โรงแรม/คอนโด (reporting problems to front desk / juristic office) — Unit 6 opener
(function(){
const cfg={
 "t": [
  "บท 18 แจ้งปัญหาที่โรงแรมและคอนโด",
  "Lesson 18: Reporting problems at your hotel or condo"
 ],
 "s": [
  "ยูนิต 6 ธุระประจำวัน · ประมาณ 20 นาที · 16 วลี",
  "Unit 6 Everyday errands · about 20 min · 16 phrases"
 ],
 "PH": [
  {
   "th": "แอร์เสีย#",
   "ro": "ɛɛ sǐa #",
   "en": "The air-con is broken.",
   "t": "gen"
  },
  {
   "th": "แอร์ไม่เย็น#",
   "ro": "ɛɛ mâi yen #",
   "en": "The air-con isn't cold.",
   "t": "gen"
  },
  {
   "th": "ไม่มีน้ำร้อน#",
   "ro": "mâi mii nám-rɔ́ɔn #",
   "en": "There's no hot water.",
   "t": "gen"
  },
  {
   "th": "น้ำไม่ไหล#",
   "ro": "nám mâi lǎi #",
   "en": "There's no water (it won't run).",
   "t": "gen"
  },
  {
   "th": "ไฟดับ#",
   "ro": "fai dàp #",
   "en": "The power is out.",
   "t": "gen"
  },
  {
   "th": "ห้องน้ำตัน#",
   "ro": "hɔ̂ng-náam dtan #",
   "en": "The toilet is blocked.",
   "t": "gen"
  },
  {
   "th": "ไวไฟใช้ไม่ได้#",
   "ro": "wai-fai chái mâi dâi #",
   "en": "The Wi-Fi isn't working.",
   "t": "gen"
  },
  {
   "th": "ห้องหนึ่งศูนย์สอง#",
   "ro": "hɔ̂ng nʉ̀ng sǔun sɔ̌ɔng #",
   "en": "Room 102.",
   "t": "gen"
  },
  {
   "th": "ขอผ้าเช็ดตัวเพิ่ม#",
   "ro": "kɔ̌ɔ phâa-chét-dtua pə̂əm #",
   "en": "Can I have more towels?",
   "t": "pol"
  },
  {
   "th": "ขอหมอนเพิ่มอีกใบ#",
   "ro": "kɔ̌ɔ mɔ̌ɔn pə̂əm ìik bai #",
   "en": "One more pillow, please.",
   "t": "pol"
  },
  {
   "th": "ช่วยส่งช่างมาดูได้ไหม#",
   "ro": "chûai sòng châang maa duu dâi mǎi #",
   "en": "Could you send a technician?",
   "t": "pol"
  },
  {
   "th": "ช่างมากี่โมง#",
   "ro": "châang maa gìi moong #",
   "en": "What time will the technician come?",
   "t": "gen"
  },
  {
   "th": "ตอนนี้อยู่ห้อง#",
   "ro": "dtɔɔn-níi yùu hɔ̂ng #",
   "en": "I'm in my room now.",
   "t": "gen"
  },
  {
   "th": "เข้าห้องได้เลย#",
   "ro": "kâo hɔ̂ng dâi ləəi #",
   "en": "You can go in (when I'm out).",
   "t": "gen"
  },
  {
   "th": "เปลี่ยนห้องได้ไหม#",
   "ro": "bplìan hɔ̂ng dâi mǎi #",
   "en": "Can I change rooms?",
   "t": "gen"
  },
  {
   "th": "ด่วนนิดนึง#",
   "ro": "dùan nít nʉng #",
   "en": "It's a bit urgent.",
   "t": "gen"
  }
 ],
 "spoken": [
  [
   "แอร์พัง#",
   "ɛɛ pang #"
  ],
  [
   "แอร์ไม่เย็นเลย#",
   "ɛɛ mâi yen ləəi #"
  ],
  [
   "น้ำอุ่นไม่มา#",
   "nám ùn mâi maa #"
  ],
  [
   "น้ำไม่มา#",
   "nám mâi maa #"
  ],
  null,
  [
   "ชักโครกตัน#",
   "chák-krôok dtan #"
  ],
  [
   "เน็ตไม่ได้#",
   "nét mâi dâi #"
  ],
  [
   "ห้องหนึ่งศูนย์สอง#",
   "hɔ̂ng nʉ̀ng sǔun sɔ̌ɔng #"
  ],
  [
   "ขอผ้าเช็ดตัวอีก#",
   "kɔ̌ɔ phâa-chét-dtua ìik #"
  ],
  null,
  [
   "ส่งช่างมาหน่อย#",
   "sòng châang maa nɔ̀i #"
  ],
  [
   "ช่างมากี่โมง#",
   "châang maa gìi moong #"
  ],
  [
   "อยู่ห้อง#",
   "yùu hɔ̂ng #"
  ],
  null,
  null,
  [
   "ด่วนหน่อยนะ#",
   "dùan nɔ̀i ná #"
  ]
 ],
 "RP": [
  {
   "v": "นิติบุคคลค่ะ มีอะไรให้ช่วยคะ",
   "vr": "ní-dtì-bùk-kon kâ, mii à-rai hâi chûai ká",
   "ve": "Juristic office. How can I help?",
   "me": "Room 102. The air-con isn't cold.",
   "o": [
    [
     "ห้องหนึ่งศูนย์สอง แอร์ไม่เย็น#",
     "hɔ̂ng nʉ̀ng sǔun sɔ̌ɔng, ɛɛ mâi yen #",
     1,
     "ถูกต้อง บอกเลขห้องก่อนแล้วบอกปัญหา",
     "Right — room number first, then the problem."
    ],
    [
     "ไฟดับ#",
     "fai dàp #",
     0,
     "ไม่ใช่ปัญหาที่เกิดขึ้น",
     "That's not the problem."
    ]
   ]
  },
  {
   "v": "เปิดแล้วมีลมออกไหมคะ",
   "vr": "bpə̀ət lɛ́ɛo mii lom ɔ̀ɔk mǎi ká",
   "ve": "Does air come out when it's on?",
   "me": "Yes, but it's not cold.",
   "o": [
    [
     "มี# แต่ไม่เย็น",
     "mii #, dtɛ̀ɛ mâi yen",
     1,
     "ถูกต้อง ตอบสั้นๆ ให้ข้อมูลชัด",
     "Right — short and clear."
    ],
    [
     "ไวไฟใช้ไม่ได้#",
     "wai-fai chái mâi dâi #",
     0,
     "ไม่เกี่ยวกับแอร์",
     "Nothing to do with the air-con."
    ]
   ]
  },
  {
   "v": "โอเคค่ะ",
   "vr": "oo-kee kâ",
   "ve": "Okay.",
   "me": "Could you send a technician?",
   "o": [
    [
     "ช่วยส่งช่างมาดูได้ไหม#",
     "chûai sòng châang maa duu dâi mǎi #",
     1,
     "ถูกต้อง \"ช่วย...ได้ไหม\" เป็นการขอร้องที่สุภาพ",
     "Right — \"chûai ... dâi mǎi\" is a polite request."
    ],
    [
     "เปลี่ยนห้องได้ไหม#",
     "bplìan hɔ̂ng dâi mǎi #",
     0,
     "ในคอนโดเปลี่ยนห้องไม่ได้ ขอช่างก่อน",
     "You can't swap condo units — ask for a technician."
    ]
   ]
  },
  {
   "v": "ได้ค่ะ ช่างว่างบ่ายสองนะคะ",
   "vr": "dâi kâ, châang wâang bàai sɔ̌ɔng ná ká",
   "ve": "Sure — the technician is free at 2 p.m.",
   "me": "It's a bit urgent. Any earlier?",
   "o": [
    [
     "ด่วนนิดนึง# เร็วกว่านี้ได้ไหม",
     "dùan nít nʉng #, reo gwàa níi dâi mǎi",
     1,
     "ถูกต้อง สุภาพแต่บอกความเร่งด่วนได้",
     "Right — polite but makes the urgency clear."
    ],
    [
     "ช่างมากี่โมง#",
     "châang maa gìi moong #",
     0,
     "เขาเพิ่งบอกเวลา",
     "They just told you the time."
    ]
   ]
  },
  {
   "v": "งั้นเที่ยงได้ค่ะ จะอยู่ห้องไหมคะ",
   "vr": "ngán tîang dâi kâ, jà yùu hɔ̂ng mǎi ká",
   "ve": "Noon, then. Will you be in?",
   "me": "No — you can go in.",
   "o": [
    [
     "ไม่อยู่ เข้าห้องได้เลย#",
     "mâi yùu, kâo hɔ̂ng dâi ləəi #",
     1,
     "ถูกต้อง อนุญาตให้ช่างเข้าห้องได้",
     "Right — permission for the technician to enter."
    ],
    [
     "ห้องน้ำตัน#",
     "hɔ̂ng-náam dtan #",
     0,
     "ไม่ได้ตอบคำถาม",
     "That doesn't answer."
    ]
   ]
  },
  {
   "v": "รับทราบค่ะ มีอะไรอีกไหมคะ",
   "vr": "ráp-sâap kâ, mii à-rai ìik mǎi ká",
   "ve": "Noted. Anything else?",
   "me": "The Wi-Fi isn't working either.",
   "o": [
    [
     "ไวไฟใช้ไม่ได้ด้วย#",
     "wai-fai chái mâi dâi dûai #",
     1,
     "ถูกต้อง \"ด้วย\" = ด้วยเหมือนกัน",
     "Right — \"dûai\" = as well."
    ],
    [
     "แอร์เสีย#",
     "ɛɛ sǐa #",
     0,
     "บอกไปแล้ว",
     "Already reported."
    ]
   ]
  },
  {
   "v": "ลองรีสตาร์ทเราเตอร์หรือยังคะ",
   "vr": "lɔɔng rii-sà-dtáat rao-dtə̂ə rʉ̌ʉ-yang ká",
   "ve": "Have you tried restarting the router?",
   "me": "Yes, already.",
   "o": [
    [
     "ลองแล้ว#",
     "lɔɔng lɛ́ɛo #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ขอหมอนเพิ่มอีกใบ#",
     "kɔ̌ɔ mɔ̌ɔn pə̂əm ìik bai #",
     0,
     "ไม่เกี่ยวกัน",
     "Unrelated."
    ]
   ]
  },
  {
   "v": "โอเคค่ะ ให้ช่างดูให้พร้อมกันเลยนะคะ",
   "vr": "oo-kee kâ, hâi châang duu hâi prɔ́ɔm gan ləəi ná ká",
   "ve": "Okay, the technician will check both.",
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
     "ด่วนนิดนึง#",
     "dùan nít nʉng #",
     0,
     "ตกลงกันเรียบร้อยแล้ว",
     "It's all arranged."
    ]
   ]
  }
 ],
 "casual": [
  {
   "v": "นิติฯ ค่ะ",
   "vr": "ní-dtì kâ",
   "ve": "Juristic office.",
   "m": "ห้องหนึ่งศูนย์สอง แอร์ไม่เย็นเลย#",
   "mr": "hɔ̂ng nʉ̀ng sǔun sɔ̌ɔng, ɛɛ mâi yen ləəi #",
   "me": "102 — the air-con's not cold at all.",
   "n": [
    "คนไทยเรียกสำนักงานคอนโดสั้นๆ ว่า \"นิติ\"",
    "Condo offices are just called \"ní-dtì\"."
   ]
  },
  {
   "v": "ลมออกมั้ยคะ",
   "vr": "lom ɔ̀ɔk mái ká",
   "ve": "Any air coming out?",
   "m": "ออก แต่ไม่เย็น#",
   "mr": "ɔ̀ɔk, dtɛ̀ɛ mâi yen #",
   "me": "Yes, but not cold."
  },
  {
   "v": "เดี๋ยวส่งช่างไปนะ",
   "vr": "dǐao sòng châang bpai ná",
   "ve": "I'll send someone.",
   "m": "ขอบคุณ#",
   "mr": "kɔ̀ɔp-kun #",
   "me": "Thanks.",
   "n": [
    "\"เดี๋ยว\" = เดี๋ยวนี้/อีกสักพัก ใช้บ่อยมาก",
    "\"dǐao\" = in a moment — extremely common."
   ]
  },
  {
   "v": "บ่ายสองนะ",
   "vr": "bàai sɔ̌ɔng ná",
   "ve": "2 p.m.",
   "m": "ด่วนหน่อยนะ เร็วกว่านี้ได้มั้ย#",
   "mr": "dùan nɔ̀i ná, reo gwàa níi dâi mái #",
   "me": "Kinda urgent — earlier?"
  },
  {
   "v": "เที่ยงละกัน อยู่ห้องป่ะ",
   "vr": "tîang lá gan, yùu hɔ̂ng bpà",
   "ve": "Noon, then. You in?",
   "m": "ไม่อยู่ เข้าไปได้เลย#",
   "mr": "mâi yùu, kâo bpai dâi ləəi #",
   "me": "No, just go in."
  },
  {
   "v": "มีไรอีกมั้ย",
   "vr": "mii rai ìik mái",
   "ve": "Anything else?",
   "m": "เน็ตไม่ได้ด้วย#",
   "mr": "nét mâi dâi dûai #",
   "me": "Internet's down too.",
   "n": [
    "\"เน็ต\" ใช้แทน \"ไวไฟ\" และ \"อินเทอร์เน็ต\"",
    "\"nét\" covers Wi-Fi and internet."
   ]
  },
  {
   "v": "รีเราเตอร์ยัง",
   "vr": "rii rao-dtə̂ə yang",
   "ve": "Restarted the router yet?",
   "m": "ทำแล้ว#",
   "mr": "tam lɛ́ɛo #",
   "me": "Done that."
  },
  {
   "v": "โอเค ให้ช่างดูทีเดียวเลย",
   "vr": "oo-kee, hâi châang duu tii-diao ləəi",
   "ve": "OK, the tech will check both.",
   "m": "ขอบคุณมาก#",
   "mr": "kɔ̀ɔp-kun mâak #",
   "me": "Thanks a lot."
  }
 ],
 "otherTh": "เจ้าหน้าที่นิติบุคคล",
 "otherEn": "Condo office staff",
 "soundPair": {
  "a": {
   "th": "เสีย",
   "ro": "sǐa",
   "en": "broken — rising tone"
  },
  "b": {
   "th": "เสื่อ",
   "ro": "sʉ̀a",
   "en": "mat — low tone"
  },
  "titleTh": "เสีย หรือ เสื่อ?",
  "titleEn": "sǐa or sʉ̀a?",
  "shortEn": "sǐa / sʉ̀a",
  "introTh": "สระเอีย กับ เอือ ต่างกัน ฟังดีๆ",
  "introEn": "The vowels -ia and -ʉa are different — listen closely."
 },
 "speakIdx": [
  0,
  2,
  10
 ],
 "real": [
  {
   "th": "นิติ",
   "ro": "ní-dtì",
   "en": "the condo management office (short for ní-dtì-bùk-kon)",
   "t": "gen"
  },
  {
   "th": "พัง",
   "ro": "pang",
   "en": "broken — everyday word for \"sǐa\"",
   "t": "cas"
  }
 ],
 "realQuiz": {
  "qTh": "ข้อไหนขอให้ส่งช่างได้สุภาพที่สุด",
  "qEn": "Which is the politest way to ask for a technician?",
  "opts": [
   [
    "ช่วยส่งช่างมาดูได้ไหมครับ/ค่ะ",
    "chûai sòng châang maa duu dâi mǎi #",
    1,
    "ถูกต้อง",
    "Right."
   ],
   [
    "ส่งช่างมาเดี๋ยวนี้",
    "sòng châang maa dǐao-níi",
    0,
    "ฟังเหมือนสั่ง",
    "Sounds like an order."
   ],
   [
    "ช่างอยู่ไหน",
    "châang yùu nǎi",
    0,
    "ห้วนและไม่ได้ขอ",
    "Abrupt, and not a request."
   ]
  ]
 },
 "doneTh": "แจ้งปัญหาได้แล้ว!",
 "doneEn": "Problem reported!",
 "doneSubTh": "คุณบอกปัญหาในห้อง ขอช่าง นัดเวลา และขอของเพิ่มได้",
 "doneSubEn": "You can report room problems, ask for a technician, set a time and ask for extra items.",
 "nextTh": "บทหน้า: ร้านขายยาและอาการป่วย",
 "nextEn": "Next: the pharmacy and feeling sick"
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[18]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
