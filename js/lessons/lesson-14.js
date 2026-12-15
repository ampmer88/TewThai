// Lesson 14: รถไฟฟ้า วินมอเตอร์ไซค์ สองแถว (tickets, stations, bargaining bike fares) — Unit 4 closer
(function(){
const cfg={
 "t": [
  "บท 14 รถไฟฟ้า วินมอเตอร์ไซค์ สองแถว",
  "Lesson 14: Sky train, motorbike taxis, songthaews"
 ],
 "s": [
  "ยูนิต 4 การเดินทาง · บทปิดยูนิต · ประมาณ 20 นาที · 16 วลี",
  "Unit 4 Getting around · unit closer · about 20 min · 16 phrases"
 ],
 "PH": [
  {
   "th": "ซื้อตั๋วที่ไหน#",
   "ro": "sʉ́ʉ dtǔa tîi-nǎi #",
   "en": "Where do I buy a ticket?",
   "t": "gen"
  },
  {
   "th": "ไปจตุจักรลงสถานีไหน#",
   "ro": "bpai jà-dtù-jàk long sà-tǎa-nii nǎi #",
   "en": "Which station for Chatuchak?",
   "t": "gen"
  },
  {
   "th": "ต้องเปลี่ยนสายไหม#",
   "ro": "dtɔ̂ng bplìan sǎai mǎi #",
   "en": "Do I need to change lines?",
   "t": "gen"
  },
  {
   "th": "ตั๋วไปหมอชิตหนึ่งใบ#",
   "ro": "dtǔa bpai mɔ̌ɔ-chít nʉ̀ng bai #",
   "en": "One ticket to Mo Chit, please.",
   "t": "gen"
  },
  {
   "th": "เติมเงินบัตร#",
   "ro": "dtəəm ngən bàt #",
   "en": "Top up my card, please.",
   "t": "gen"
  },
  {
   "th": "ขบวนนี้ไป...ไหม#",
   "ro": "kà-buan níi bpai ... mǎi #",
   "en": "Does this train go to ...?",
   "t": "gen"
  },
  {
   "th": "ทางออกไหน#",
   "ro": "taang-ɔ̀ɔk nǎi #",
   "en": "Which exit?",
   "t": "gen"
  },
  {
   "th": "วินอยู่ตรงไหน#",
   "ro": "win yùu dtrong-nǎi #",
   "en": "Where is the motorbike taxi stand?",
   "t": "gen"
  },
  {
   "th": "ไปตลาดเท่าไหร่#",
   "ro": "bpai dtà-làat tâo-rài #",
   "en": "How much to the market?",
   "t": "gen"
  },
  {
   "th": "แพงไปหน่อย#",
   "ro": "pɛɛng bpai nɔ̀i #",
   "en": "That's a bit expensive.",
   "t": "gen"
  },
  {
   "th": "สามสิบได้ไหม#",
   "ro": "sǎam-sìp dâi-mǎi #",
   "en": "Would 30 be okay?",
   "t": "gen"
  },
  {
   "th": "ขอหมวกกันน็อคด้วย#",
   "ro": "kɔ̌ɔ mùak-gan-nɔ́k dûai #",
   "en": "A helmet, please.",
   "t": "pol"
  },
  {
   "th": "ขับช้าๆ#",
   "ro": "kàp cháa-cháa #",
   "en": "Drive slowly, please.",
   "t": "gen"
  },
  {
   "th": "สองแถวคันนี้ไปตลาดไหม#",
   "ro": "sɔ̌ɔng-tɛ̌ɛo kan níi bpai dtà-làat mǎi #",
   "en": "Does this songthaew go to the market?",
   "t": "gen"
  },
  {
   "th": "จอดป้ายหน้า#",
   "ro": "jɔ̀ɔt bpâai nâa #",
   "en": "Stop at the next stop, please.",
   "t": "gen"
  },
  {
   "th": "จ่ายตอนลง#",
   "ro": "jàai dtɔɔn long #",
   "en": "Pay when you get off.",
   "t": "gen"
  }
 ],
 "spoken": [
  [
   "ตั๋วซื้อตรงไหน#",
   "dtǔa sʉ́ʉ dtrong-nǎi #"
  ],
  [
   "จตุจักรลงไหน#",
   "jà-dtù-jàk long nǎi #"
  ],
  [
   "ต้องต่อสายมั้ย#",
   "dtɔ̂ng dtɔ̀ɔ sǎai mái #"
  ],
  [
   "หมอชิตใบนึง#",
   "mɔ̌ɔ-chít bai nʉng #"
  ],
  [
   "เติมบัตร#",
   "dtəəm bàt #"
  ],
  [
   "อันนี้ไป...ป่ะ#",
   "an-níi bpai ... bpà #"
  ],
  [
   "ออกทางไหน#",
   "ɔ̀ɔk taang-nǎi #"
  ],
  [
   "วินอยู่ไหน#",
   "win yùu nǎi #"
  ],
  [
   "ตลาดเท่าไหร่#",
   "dtà-làat tâo-rài #"
  ],
  [
   "แพงอ่ะ#",
   "pɛɛng à #"
  ],
  [
   "สามสิบได้มะ#",
   "sǎam-sìp dâi má #"
  ],
  [
   "ขอหมวกด้วย#",
   "kɔ̌ɔ mùak dûai #"
  ],
  [
   "ช้าๆ นะ#",
   "cháa-cháa ná #"
  ],
  [
   "ไปตลาดป่ะ#",
   "bpai dtà-làat bpà #"
  ],
  [
   "ป้ายหน้าจอด#",
   "bpâai nâa jɔ̀ɔt #"
  ],
  null
 ],
 "RP": [
  {
   "v": "สวัสดีค่ะ มีอะไรให้ช่วยคะ",
   "vr": "sà-wàt-dii kâ, mii a-rai hâi chûai ká",
   "ve": "Hello, can I help you? (station staff)",
   "me": "Which station for Chatuchak?",
   "o": [
    [
     "ไปจตุจักรลงสถานีไหน#",
     "bpai jà-dtù-jàk long sà-tǎa-nii nǎi #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "วินอยู่ตรงไหน#",
     "win yùu dtrong-nǎi #",
     0,
     "ยังอยู่ที่สถานี ยังไม่ต้องหาวิน",
     "You're still at the station — no need for a motorbike taxi yet."
    ]
   ]
  },
  {
   "v": "ลงหมอชิตค่ะ ไม่ต้องเปลี่ยนสาย",
   "vr": "long mɔ̌ɔ-chít kâ, mâi dtɔ̂ng bplìan sǎai",
   "ve": "Get off at Mo Chit. No need to change lines.",
   "me": "One ticket to Mo Chit, please.",
   "o": [
    [
     "ตั๋วไปหมอชิตหนึ่งใบ#",
     "dtǔa bpai mɔ̌ɔ-chít nʉ̀ng bai #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ต้องเปลี่ยนสายไหม#",
     "dtɔ̂ng bplìan sǎai mǎi #",
     0,
     "เธอเพิ่งบอกว่าไม่ต้องเปลี่ยน",
     "She just said you don't need to change."
    ]
   ]
  },
  {
   "v": "สี่สิบเจ็ดบาทค่ะ",
   "vr": "sìi-sìp-jèt bàat kâ",
   "ve": "47 baht.",
   "me": "Thank you.",
   "o": [
    [
     "ขอบคุณ#",
     "kɔ̀ɔp-kun #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "แพงไปหน่อย#",
     "pɛɛng bpai nɔ̀i #",
     0,
     "ราคารถไฟฟ้าตายตัว ต่อราคาไม่ได้",
     "Sky train fares are fixed — no bargaining."
    ]
   ]
  },
  {
   "v": "(ถึงสถานีหมอชิต คุณถามพนักงาน)",
   "vr": "(at Mo Chit, you ask the staff)",
   "ve": "(at Mo Chit, you ask the staff)",
   "me": "Which exit?",
   "o": [
    [
     "ทางออกไหน#",
     "taang-ɔ̀ɔk nǎi #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ขบวนนี้ไป...ไหม#",
     "kà-buan níi bpai ... mǎi #",
     0,
     "ลงจากรถไฟแล้ว ไม่ต้องถามเรื่องขบวน",
     "You're already off the train."
    ]
   ]
  },
  {
   "v": "ทางออกหนึ่งค่ะ ตลาดยังไกลอยู่ นั่งวินไปดีกว่า",
   "vr": "taang-ɔ̀ɔk nʉ̀ng kâ, dtà-làat yang glai yùu, nâng win bpai dii-gwàa",
   "ve": "Exit 1. The market is still far — better take a motorbike taxi.",
   "me": "Where is the motorbike taxi stand?",
   "o": [
    [
     "วินอยู่ตรงไหน#",
     "win yùu dtrong-nǎi #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "เติมเงินบัตร#",
     "dtəəm ngən bàt #",
     0,
     "ไม่เกี่ยวกับการหาวิน",
     "Unrelated to finding a motorbike taxi."
    ]
   ]
  },
  {
   "v": "ไปไหนครับ",
   "vr": "bpai nǎi kráp",
   "ve": "Where to? (motorbike taxi driver)",
   "me": "How much to the market?",
   "o": [
    [
     "ไปตลาดเท่าไหร่#",
     "bpai dtà-làat tâo-rài #",
     1,
     "ถูกต้อง ถามราคาก่อนขึ้นวินเสมอ",
     "Right — always ask the price before you get on."
    ],
    [
     "ขับช้าๆ#",
     "kàp cháa-cháa #",
     0,
     "ยังไม่ได้ขึ้นรถเลย",
     "You haven't got on yet."
    ]
   ]
  },
  {
   "v": "ห้าสิบครับ",
   "vr": "hâa-sìp kráp",
   "ve": "Fifty baht.",
   "me": "That's a bit much — would 30 be okay?",
   "o": [
    [
     "แพงไปหน่อย# สามสิบได้ไหม",
     "pɛɛng bpai nɔ̀i # sǎam-sìp dâi-mǎi",
     1,
     "ต่อราคาแบบสุภาพ ถ้าวินมีป้ายราคาติดไว้ ให้จ่ายตามป้าย",
     "Polite bargaining. If the stand has a posted price list, just pay that."
    ],
    [
     "ร้อย#",
     "rɔ́ɔi",
     0,
     "แพงกว่าเดิมอีก",
     "That's even more!"
    ]
   ]
  },
  {
   "v": "สี่สิบละกันครับ ใส่หมวกด้วยนะ",
   "vr": "sìi-sìp lá-gan kráp, sài mùak dûai ná",
   "ve": "Let's say 40. Put the helmet on.",
   "me": "Okay. Please drive slowly.",
   "o": [
    [
     "ขับช้าๆ#",
     "kàp cháa-cháa #",
     1,
     "ถูกต้อง ขอได้เสมอ",
     "Right — always fine to ask."
    ],
    [
     "ไปตลาดเท่าไหร่#",
     "bpai dtà-làat tâo-rài #",
     0,
     "ตกลงราคากันไปแล้ว",
     "You've already agreed on a price."
    ]
   ]
  },
  {
   "v": "ถึงแล้วครับ สี่สิบ",
   "vr": "tʉ̌ng lɛ́ɛo kráp, sìi-sìp",
   "ve": "Here we are — 40.",
   "me": "Thank you. (hand over 40)",
   "o": [
    [
     "ขอบคุณ#",
     "kɔ̀ɔp-kun #",
     1,
     "เดินทางสำเร็จ ได้ XP เต็ม",
     "Journey complete. Full XP."
    ],
    [
     "แพงไปหน่อย#",
     "pɛɛng bpai nɔ̀i #",
     0,
     "ตกลงราคาไว้แล้ว ต่อตอนนี้ไม่สุภาพ",
     "You agreed the price already — bargaining now is rude."
    ]
   ]
  }
 ],
 "casual": [
  {
   "v": "มีไรให้ช่วยคะ",
   "vr": "mii rai hâi chûai ká",
   "ve": "Need help?",
   "m": "จตุจักรลงไหน#",
   "mr": "jà-dtù-jàk long nǎi #",
   "me": "Where do I get off for Chatuchak?",
   "n": [
    "ตัด \"ไป\" และ \"สถานี\" ออก",
    "\"bpai\" and \"sà-tǎa-nii\" get dropped."
   ]
  },
  {
   "v": "หมอชิตค่ะ ไม่ต้องต่อ",
   "vr": "mɔ̌ɔ-chít kâ, mâi dtɔ̂ng dtɔ̀ɔ",
   "ve": "Mo Chit, no change.",
   "m": "หมอชิตใบนึง#",
   "mr": "mɔ̌ɔ-chít bai nʉng #",
   "me": "One to Mo Chit.",
   "n": [
    "\"เปลี่ยนสาย\" มักพูดว่า \"ต่อ\" และ \"หนึ่งใบ\" พูดว่า \"ใบนึง\"",
    "\"bplìan sǎai\" is often just \"dtɔ̀ɔ\" (connect), and \"nʉ̀ng bai\" becomes \"bai nʉng\"."
   ]
  },
  {
   "v": "สี่สิบเจ็ดค่ะ",
   "vr": "sìi-sìp-jèt kâ",
   "ve": "47.",
   "m": "ขอบคุณ#",
   "mr": "kɔ̀ɔp-kun #",
   "me": "Thanks.",
   "n": [
    "คนที่นั่งประจำมักใช้บัตรเติมเงินแตะเข้าเลย ไม่ต้องซื้อตั๋วทุกรอบ",
    "Regular riders usually tap a stored-value card instead of buying a ticket each time."
   ]
  },
  {
   "v": "(ถึงหมอชิต)",
   "vr": "(at Mo Chit)",
   "ve": "(at Mo Chit)",
   "m": "ตลาดออกทางไหน#",
   "mr": "dtà-làat ɔ̀ɔk taang-nǎi #",
   "me": "Which exit for the market?"
  },
  {
   "v": "ทางออกหนึ่ง แต่ไกลนะ นั่งวินเถอะ",
   "vr": "taang-ɔ̀ɔk nʉ̀ng, dtɛ̀ɛ glai ná, nâng win tə̀",
   "ve": "Exit 1, but it's far — take a bike.",
   "m": "วินอยู่ไหน#",
   "mr": "win yùu nǎi #",
   "me": "Where are the bikes?",
   "n": [
    "\"วิน\" คือวินมอเตอร์ไซค์รับจ้าง คนขับใส่เสื้อกั๊กสีส้ม",
    "\"win\" = motorbike taxi. The drivers wear orange vests."
   ]
  },
  {
   "v": "ไปไหนพี่",
   "vr": "bpai nǎi pîi",
   "ve": "Where to?",
   "m": "ตลาดเท่าไหร่#",
   "mr": "dtà-làat tâo-rài #",
   "me": "How much to the market?",
   "n": [
    "คนขับวินมักเรียกลูกค้าว่า \"พี่\" เป็นการให้เกียรติ ไม่ได้ดูที่อายุ",
    "Bike drivers call customers \"pîi\" as a courtesy, whatever your age."
   ]
  },
  {
   "v": "ห้าสิบ",
   "vr": "hâa-sìp",
   "ve": "Fifty.",
   "m": "แพงอ่ะ สามสิบได้มะ#",
   "mr": "pɛɛng à, sǎam-sìp dâi má #",
   "me": "Pricey — 30 okay?",
   "n": [
    "ต่อราคาแบบยิ้มๆ ฟังสบายๆ เป็นเรื่องปกติกับวินที่ไม่มีป้ายราคา",
    "Bargain with a smile — normal for bike taxis with no price sign."
   ]
  },
  {
   "v": "สี่สิบละกัน ใส่หมวกด้วย",
   "vr": "sìi-sìp lá-gan, sài mùak dûai",
   "ve": "Forty then. Helmet on.",
   "m": "โอเค ช้าๆ นะ#",
   "mr": "oo-kee, cháa-cháa ná #",
   "me": "Okay — slowly, please."
  }
 ],
 "otherTh": "พนักงาน / คนขับวิน",
 "otherEn": "Staff / Driver",
 "soundPair": {
  "a": {
   "th": "ไป",
   "ro": "bpai",
   "en": "to go — bp, not voiced"
  },
  "b": {
   "th": "ใบ",
   "ro": "bai",
   "en": "(counter for tickets) — b, voiced"
  },
  "titleTh": "ไป หรือ ใบ?",
  "titleEn": "bpai or bai?",
  "shortEn": "bpai / bai",
  "introTh": "bp กับ b ต่างกัน: b มีเสียงก้องในคอ bp ไม่มี และทั้งสองไม่มีลมพ่น",
  "introEn": "bp vs b: b is voiced (your throat buzzes), bp is not. Neither has a puff of air."
 },
 "speakIdx": [
  1,
  3,
  8
 ],
 "real": [
  {
   "th": "วิน",
   "ro": "win",
   "en": "motorbike taxi (short for \"win motorcy\")",
   "t": "gen"
  },
  {
   "th": "ต่อ",
   "ro": "dtɔ̀ɔ",
   "en": "to connect / change lines — the spoken word for \"bplìan sǎai\"",
   "t": "gen"
  }
 ],
 "realQuiz": {
  "qTh": "คนขับวินบอก \"ห้าสิบ\" แบบไหนเป็นการต่อราคาที่โอเค",
  "qEn": "The bike driver says \"fifty\". Which is an okay way to bargain?",
  "opts": [
   [
    "สามสิบได้ไหมครับ/คะ",
    "sǎam-sìp dâi-mǎi #",
    1,
    "สุภาพ ถามแบบนุ่มๆ",
    "Polite and soft."
   ],
   [
    "แพงอ่ะ ลดได้มะ",
    "pɛɛng à, lót dâi má",
    1,
    "ก็ได้ ฟังเป็นกันเองแต่ไม่หยาบ",
    "Fine — casual but not rude."
   ],
   [
    "โกงนี่หว่า",
    "goong nîi wàa",
    0,
    "\"โกง\" แปลว่าขี้โกง พูดแบบนี้หยาบและอาจมีเรื่อง",
    "\"goong\" means cheating. This is rude and could start an argument."
   ]
  ]
 },
 "doneTh": "จบยูนิต 4!",
 "doneEn": "Unit 4 complete!",
 "doneSubTh": "คุณเรียกรถ ถามทาง ขึ้นรถไฟฟ้า ต่อวิน และจ่ายค่ารถได้ครบแล้ว",
 "doneSubEn": "You can take taxis, ask the way, ride the sky train, bargain a bike taxi and pay your fares.",
 "nextTh": "ยูนิตหน้า: ซื้อของและต่อราคา (กำลังตามมา)",
 "nextEn": "Next unit: shopping and bargaining (coming soon)."
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[14]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
