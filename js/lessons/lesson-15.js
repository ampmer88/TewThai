// Lesson 15: เท่าไหร่ ราคาหลักร้อยหลักพัน (asking prices at a night market) — Unit 5 opener
(function(){
const cfg={
 "t": [
  "บท 15 เท่าไหร่ ราคาหลักร้อยหลักพัน",
  "Lesson 15: How much? Prices in hundreds and thousands"
 ],
 "s": [
  "ยูนิต 5 ซื้อของและต่อราคา · ประมาณ 20 นาที · 16 วลี",
  "Unit 5 Shopping & bargaining · about 20 min · 16 phrases"
 ],
 "PH": [
  {
   "th": "อันนี้เท่าไหร่#",
   "ro": "an-níi tâo-rài #",
   "en": "How much is this one?",
   "t": "gen"
  },
  {
   "th": "อันนั้นเท่าไหร่#",
   "ro": "an-nán tâo-rài #",
   "en": "How much is that one?",
   "t": "gen"
  },
  {
   "th": "ตัวละเท่าไหร่#",
   "ro": "dtua lá tâo-rài #",
   "en": "How much each? (for clothes)",
   "t": "gen"
  },
  {
   "th": "ชิ้นละเท่าไหร่#",
   "ro": "chín lá tâo-rài #",
   "en": "How much per piece?",
   "t": "gen"
  },
  {
   "th": "หนึ่งร้อย",
   "ro": "nʉ̀ng rɔ́ɔi",
   "en": "one hundred",
   "t": "gen"
  },
  {
   "th": "สองร้อยห้าสิบ",
   "ro": "sɔ̌ɔng rɔ́ɔi hâa-sìp",
   "en": "two hundred and fifty",
   "t": "gen"
  },
  {
   "th": "ห้าร้อย",
   "ro": "hâa rɔ́ɔi",
   "en": "five hundred",
   "t": "gen"
  },
  {
   "th": "หนึ่งพัน",
   "ro": "nʉ̀ng pan",
   "en": "one thousand",
   "t": "gen"
  },
  {
   "th": "พันสอง",
   "ro": "pan sɔ̌ɔng",
   "en": "twelve hundred (1,200)",
   "t": "cas"
  },
  {
   "th": "แพงจัง",
   "ro": "pɛɛng jang",
   "en": "That's so expensive!",
   "t": "cas"
  },
  {
   "th": "ถูกจัง",
   "ro": "tùuk jang",
   "en": "That's so cheap!",
   "t": "cas"
  },
  {
   "th": "ขอดูหน่อย#",
   "ro": "kɔ̌ɔ duu nɔ̀i #",
   "en": "Can I have a look?",
   "t": "pol"
  },
  {
   "th": "มีแบบอื่นไหม#",
   "ro": "mii bɛ̀ɛp ʉ̀ʉn mǎi #",
   "en": "Do you have other styles?",
   "t": "gen"
  },
  {
   "th": "เอาอันนี้#",
   "ro": "ao an-níi #",
   "en": "I'll take this one.",
   "t": "gen"
  },
  {
   "th": "จ่ายโอนได้ไหม#",
   "ro": "jàai oon dâi mǎi #",
   "en": "Can I pay by transfer (QR)?",
   "t": "gen"
  },
  {
   "th": "ดูก่อนนะ#",
   "ro": "duu gɔ̀ɔn ná #",
   "en": "I'm just looking for now.",
   "t": "pol"
  }
 ],
 "spoken": [
  [
   "อันนี้เท่าไหร่#",
   "an-níi tâo-rài #"
  ],
  [
   "อันนั้นล่ะ#",
   "an-nán lâ #"
  ],
  [
   "ตัวละเท่าไหร่#",
   "dtua lá tâo-rài #"
  ],
  null,
  [
   "ร้อยนึง",
   "rɔ́ɔi nʉng"
  ],
  [
   "สองร้อยห้าสิบ",
   "sɔ̌ɔng rɔ́ɔi hâa-sìp"
  ],
  null,
  [
   "พันนึง",
   "pan nʉng"
  ],
  null,
  [
   "แพงอ่ะ",
   "pɛɛng à"
  ],
  null,
  [
   "ขอดูหน่อย#",
   "kɔ̌ɔ duu nɔ̀i #"
  ],
  [
   "มีแบบอื่นมั้ย#",
   "mii bɛ̀ɛp ʉ̀ʉn mái #"
  ],
  [
   "เอาอันนี้#",
   "ao an-níi #"
  ],
  [
   "สแกนได้มั้ย#",
   "sà-gɛɛn dâi mái #"
  ],
  [
   "ดูก่อน#",
   "duu gɔ̀ɔn #"
  ]
 ],
 "RP": [
  {
   "v": "เชิญดูก่อนได้นะคะ",
   "vr": "chəən duu gɔ̀ɔn dâi ná ká",
   "ve": "Feel free to have a look.",
   "me": "Can I have a look at this?",
   "o": [
    [
     "ขอดูหน่อย#",
     "kɔ̌ɔ duu nɔ̀i #",
     1,
     "ถูกต้อง สุภาพและเป็นธรรมชาติ",
     "Right — polite and natural."
    ],
    [
     "เอาอันนี้#",
     "ao an-níi #",
     0,
     "ยังไม่รู้ราคาเลย",
     "You don't know the price yet."
    ]
   ]
  },
  {
   "v": "ได้เลยค่ะ ผ้าฝ้ายแท้นะคะ",
   "vr": "dâi ləəi kâ, phâa-fâai tɛ́ɛ ná ká",
   "ve": "Sure — it's real cotton.",
   "me": "How much is this one?",
   "o": [
    [
     "อันนี้เท่าไหร่#",
     "an-níi tâo-rài #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ถูกจัง",
     "tùuk jang",
     0,
     "ยังไม่รู้ราคาเลย",
     "You don't know the price yet."
    ]
   ]
  },
  {
   "v": "ตัวละสามร้อยห้าสิบค่ะ",
   "vr": "dtua lá sǎam-rɔ́ɔi hâa-sìp kâ",
   "ve": "350 each.",
   "me": "And that one?",
   "o": [
    [
     "อันนั้นเท่าไหร่#",
     "an-nán tâo-rài #",
     1,
     "ถูกต้อง \"อันนั้น\" คือชิ้นที่อยู่ห่างออกไป",
     "Right — \"an-nán\" is the one further away."
    ],
    [
     "หนึ่งพัน",
     "nʉ̀ng pan",
     0,
     "คุณไม่ได้ถาม แค่พูดตัวเลข",
     "That's just a number, not a question."
    ]
   ]
  },
  {
   "v": "อันนั้นงานปัก พันสองค่ะ",
   "vr": "an-nán ngaan bpàk, pan sɔ̌ɔng kâ",
   "ve": "That one's embroidered — 1,200.",
   "me": "That's so expensive!",
   "o": [
    [
     "แพงจัง",
     "pɛɛng jang",
     1,
     "พูดได้ แต่พูดยิ้มๆ ไม่ให้ดูหยาบ",
     "Fine — say it with a smile."
    ],
    [
     "ถูกจัง",
     "tùuk jang",
     0,
     "1,200 ไม่ถูกสำหรับเสื้อตลาดนัด",
     "1,200 isn't cheap for a market shirt."
    ]
   ]
  },
  {
   "v": "งานมือค่ะ ใช้เวลาสามวัน",
   "vr": "ngaan mʉʉ kâ, chái wee-laa sǎam wan",
   "ve": "It's handmade — three days' work.",
   "me": "Do you have other styles?",
   "o": [
    [
     "มีแบบอื่นไหม#",
     "mii bɛ̀ɛp ʉ̀ʉn mǎi #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ห้าร้อย",
     "hâa rɔ́ɔi",
     0,
     "ยังไม่ใช่ตอนต่อราคา (บทหน้า)",
     "Not time to bargain yet — that's next lesson."
    ]
   ]
  },
  {
   "v": "มีค่ะ ลายช้างตัวละสามร้อย",
   "vr": "mii kâ, laai cháang dtua lá sǎam-rɔ́ɔi",
   "ve": "Yes — the elephant print is 300 each.",
   "me": "I'll take this one.",
   "o": [
    [
     "เอาอันนี้#",
     "ao an-níi #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ดูก่อนนะ#",
     "duu gɔ̀ɔn ná #",
     0,
     "พูดได้ถ้ายังไม่ซื้อ แต่บทนี้เราจะซื้อ",
     "Fine if you're not buying — but here you are."
    ]
   ]
  },
  {
   "v": "สามร้อยค่ะ เงินสดหรือโอนคะ",
   "vr": "sǎam-rɔ́ɔi kâ, ngən sòt rʉ̌ʉ oon ká",
   "ve": "300. Cash or transfer?",
   "me": "Can I pay by transfer?",
   "o": [
    [
     "จ่ายโอนได้ไหม#",
     "jàai oon dâi mǎi #",
     1,
     "ถูกต้อง ร้านส่วนใหญ่มี QR ให้สแกน",
     "Right — most stalls have a QR code."
    ],
    [
     "ตัวละเท่าไหร่#",
     "dtua lá tâo-rài #",
     0,
     "แม่ค้าเพิ่งบอกราคา",
     "She just told you the price."
    ]
   ]
  },
  {
   "v": "ได้ค่ะ สแกนตรงนี้เลย",
   "vr": "dâi kâ, sà-gɛɛn dtrong-níi ləəi",
   "ve": "Sure, scan here.",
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
     "แพงจัง",
     "pɛɛng jang",
     0,
     "จ่ายไปแล้ว ไม่ต้องบ่น",
     "You've paid — no need to complain now."
    ]
   ]
  }
 ],
 "casual": [
  {
   "v": "ดูได้นะคะ",
   "vr": "duu dâi ná ká",
   "ve": "Have a look.",
   "m": "ขอดูหน่อย#",
   "mr": "kɔ̌ɔ duu nɔ̀i #",
   "me": "Let me see."
  },
  {
   "v": "ผ้าฝ้ายแท้",
   "vr": "phâa-fâai tɛ́ɛ",
   "ve": "Real cotton.",
   "m": "อันนี้เท่าไหร่#",
   "mr": "an-níi tâo-rài #",
   "me": "How much is this?",
   "n": [
    "ในตลาดชี้แล้วพูด \"อันนี้\" ก็พอ",
    "At a market, just point and say \"an-níi\"."
   ]
  },
  {
   "v": "สามร้อยห้า",
   "vr": "sǎam-rɔ́ɔi hâa",
   "ve": "Three-fifty.",
   "m": "อันนั้นล่ะ#",
   "mr": "an-nán lâ #",
   "me": "And that one?",
   "n": [
    "\"สามร้อยห้า\" = 350 คนไทยตัดคำว่า \"สิบ\" ทิ้ง",
    "\"sǎam-rɔ́ɔi hâa\" = 350 — the \"sìp\" (ten) gets dropped."
   ]
  },
  {
   "v": "พันสอง",
   "vr": "pan sɔ̌ɔng",
   "ve": "Twelve hundred.",
   "m": "โห แพงอ่ะ#",
   "mr": "hǒo, pɛɛng à #",
   "me": "Whoa, pricey.",
   "n": [
    "\"พันสอง\" = 1,200 ไม่ใช่ 1,002",
    "\"pan sɔ̌ɔng\" = 1,200, not 1,002."
   ]
  },
  {
   "v": "งานมือนะ",
   "vr": "ngaan mʉʉ ná",
   "ve": "It's handmade.",
   "m": "มีแบบอื่นมั้ย#",
   "mr": "mii bɛ̀ɛp ʉ̀ʉn mái #",
   "me": "Got other ones?"
  },
  {
   "v": "ลายช้างสามร้อย",
   "vr": "laai cháang sǎam-rɔ́ɔi",
   "ve": "Elephant print, 300.",
   "m": "เอาอันนี้#",
   "mr": "ao an-níi #",
   "me": "I'll take this."
  },
  {
   "v": "สดหรือโอน",
   "vr": "sòt rʉ̌ʉ oon",
   "ve": "Cash or transfer?",
   "m": "สแกนได้มั้ย#",
   "mr": "sà-gɛɛn dâi mái #",
   "me": "Can I scan?",
   "n": [
    "\"โอน\" และ \"สแกน\" หมายถึงจ่ายผ่าน QR ในแอปธนาคาร",
    "\"oon\" / \"sà-gɛɛn\" = paying by QR in a banking app."
   ]
  },
  {
   "v": "ได้ค่ะ",
   "vr": "dâi kâ",
   "ve": "Sure.",
   "m": "ขอบคุณ#",
   "mr": "kɔ̀ɔp-kun #",
   "me": "Thanks."
  }
 ],
 "otherTh": "แม่ค้า",
 "otherEn": "Stall owner",
 "soundPair": {
  "a": {
   "th": "ห้า",
   "ro": "hâa",
   "en": "five — falling tone"
  },
  "b": {
   "th": "หา",
   "ro": "hǎa",
   "en": "to look for — rising tone"
  },
  "titleTh": "ห้า หรือ หา?",
  "titleEn": "hâa or hǎa?",
  "shortEn": "hâa / hǎa",
  "introTh": "ราคาที่มีเลขห้าต้องออกเสียงตกให้ชัด",
  "introEn": "Prices with a five need a clear falling tone."
 },
 "speakIdx": [
  0,
  11,
  14
 ],
 "real": [
  {
   "th": "สามร้อยห้า",
   "ro": "sǎam-rɔ́ɔi hâa",
   "en": "350 — the \"-sìp\" is dropped in fast speech",
   "t": "cas"
  },
  {
   "th": "พันสอง",
   "ro": "pan sɔ̌ɔng",
   "en": "1,200 — not 1,002",
   "t": "cas"
  }
 ],
 "realQuiz": {
  "qTh": "แม่ค้าบอก \"พันห้า\" ราคาเท่าไหร่",
  "qEn": "The seller says \"pan hâa\". What's the price?",
  "opts": [
   [
    "1,500",
    "pan hâa",
    1,
    "ถูกต้อง พัน + ห้า(ร้อย)",
    "Right — a thousand plus five (hundred)."
   ],
   [
    "1,005",
    "pan hâa",
    0,
    "คนไทยหมายถึงห้าร้อย ไม่ใช่ห้าบาท",
    "It means five hundred, not five baht."
   ],
   [
    "15",
    "sìp-hâa",
    0,
    "สิบห้า คือ 15",
    "15 is \"sìp-hâa\"."
   ]
  ]
 },
 "doneTh": "ถามราคาได้แล้ว!",
 "doneEn": "You can ask prices!",
 "doneSubTh": "คุณถามราคา ฟังตัวเลขหลักร้อยหลักพัน และจ่ายด้วย QR ได้",
 "doneSubEn": "You can ask prices, understand hundreds and thousands, and pay by QR.",
 "nextTh": "บทหน้า: ลดได้ไหม ต่อราคาอย่างสุภาพ",
 "nextEn": "Next: \"Can you do a discount?\" — polite bargaining"
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[15]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
