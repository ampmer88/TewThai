// Lesson 22: สแลงเพื่อนสนิท และคำที่ควรระวัง (slang among friends; recognise-only words) — course closer
(function(){
const cfg={
 "t": [
  "บท 22 สแลงเพื่อนสนิท และคำที่ควรระวัง",
  "Lesson 22: Friends' slang and words to watch"
 ],
 "s": [
  "ยูนิต 7 ภาษาพูดจริงและสแลง · บทปิดคอร์ส · ประมาณ 20 นาที · 16 วลี",
  "Unit 7 Real spoken Thai & slang · course closer · about 20 min · 16 phrases"
 ],
 "PH": [
  {
   "th": "ชิลๆ#",
   "ro": "chin chin #",
   "en": "Chill, relaxed.",
   "t": "cas"
  },
  {
   "th": "ปังมาก#",
   "ro": "bpang mâak #",
   "en": "Amazing! (looks/is great)",
   "t": "cas"
  },
  {
   "th": "ฟินมาก#",
   "ro": "fin mâak #",
   "en": "So satisfying!",
   "t": "cas"
  },
  {
   "th": "จัดไป#",
   "ro": "jàt bpai #",
   "en": "Let's do it! / Go for it!",
   "t": "cas"
  },
  {
   "th": "เว่อร์ไป#",
   "ro": "wə̂ə bpai #",
   "en": "That's over the top.",
   "t": "cas"
  },
  {
   "th": "อินมาก#",
   "ro": "in mâak #",
   "en": "I'm really into it.",
   "t": "cas"
  },
  {
   "th": "เท#",
   "ro": "tee #",
   "en": "to bail / stand someone up",
   "t": "cas"
  },
  {
   "th": "อย่าเทนะ#",
   "ro": "yàa tee ná #",
   "en": "Don't bail on me!",
   "t": "cas"
  },
  {
   "th": "มันส์มาก#",
   "ro": "man mâak #",
   "en": "So much fun!",
   "t": "cas"
  },
  {
   "th": "แก",
   "ro": "gɛɛ",
   "en": "you (between close friends)",
   "t": "cas"
  },
  {
   "th": "กู",
   "ro": "guu",
   "en": "I / me — very rude unless with close friends",
   "t": "warn"
  },
  {
   "th": "มึง",
   "ro": "mʉng",
   "en": "you — very rude unless with close friends",
   "t": "warn"
  },
  {
   "th": "ตาย ตาย",
   "ro": "dtaai dtaai",
   "en": "Oh my god! (surprise, not literal)",
   "t": "cas"
  },
  {
   "th": "ขำ#",
   "ro": "kǎm #",
   "en": "That's funny.",
   "t": "cas"
  },
  {
   "th": "เมาแล้ว#",
   "ro": "mao lɛ́ɛo #",
   "en": "I'm drunk already.",
   "t": "cas"
  },
  {
   "th": "กลับก่อนนะ#",
   "ro": "glàp gɔ̀ɔn ná #",
   "en": "I'm heading home first.",
   "t": "gen"
  }
 ],
 "spoken": [
  [
   "ชิลล์#",
   "chin #"
  ],
  [
   "ปังปุริเย่#",
   "bpang bpù-rí-yêe #"
  ],
  [
   "ฟินนน#",
   "fin #"
  ],
  [
   "จัดดด#",
   "jàt #"
  ],
  [
   "เว่อร์#",
   "wə̂ə #"
  ],
  null,
  null,
  [
   "ห้ามเทนะ#",
   "hâam tee ná #"
  ],
  [
   "มันส์ๆ#",
   "man man #"
  ],
  null,
  null,
  null,
  [
   "ตายแล้ว",
   "dtaai lɛ́ɛo"
  ],
  [
   "ขำอ่ะ#",
   "kǎm à #"
  ],
  [
   "เริ่มเมาละ#",
   "rə̂əm mao lá #"
  ],
  [
   "กลับละนะ#",
   "glàp lá ná #"
  ]
 ],
 "RP": [
  {
   "v": "คืนนี้ปาร์ตี้บ้านเรา มาป่ะ",
   "vr": "kʉʉn-níi bpaa-dtîi bâan rao, maa bpà",
   "ve": "Party at our place tonight — coming?",
   "me": "Let's do it!",
   "o": [
    [
     "จัดไป#",
     "jàt bpai #",
     1,
     "ถูกต้อง ตอบรับแบบกระตือรือร้น",
     "Right — an eager yes."
    ],
    [
     "เท#",
     "tee #",
     0,
     "\"เท\" คือเบี้ยว ตรงข้ามกับที่ควรตอบ",
     "\"tee\" means bailing — the opposite."
    ]
   ]
  },
  {
   "v": "อย่าเทนะ สองทุ่มเจอกัน",
   "vr": "yàa tee ná, sɔ̌ɔng tûm jəə gan",
   "ve": "Don't bail! 8 p.m.",
   "me": "I won't bail!",
   "o": [
    [
     "ไม่เทแน่นอน#",
     "mâi tee nɛ̂ɛ-nɔɔn #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "กลับก่อนนะ#",
     "glàp gɔ̀ɔn ná #",
     0,
     "ยังไม่ได้ไปเลย",
     "You haven't even arrived."
    ]
   ]
  },
  {
   "v": "(ที่ปาร์ตี้) แก ชุดปังมาก",
   "vr": "(party) gɛɛ, chút bpang mâak",
   "ve": "(At the party) Your outfit is amazing!",
   "me": "Thanks! You look great too.",
   "o": [
    [
     "ขอบคุณ# ปังเหมือนกัน",
     "kɔ̀ɔp-kun #, bpang mʉ̌an gan",
     1,
     "ถูกต้อง รับคำชมแล้วชมกลับ",
     "Right — take the compliment and return it."
    ],
    [
     "เว่อร์ไป#",
     "wə̂ə bpai #",
     0,
     "อาจฟังเหมือนไม่ชอบคำชม",
     "Might sound like you're brushing it off."
    ]
   ]
  },
  {
   "v": "เพลงนี้มันส์มาก เต้นป่ะ",
   "vr": "pleeng níi man mâak, dtên bpà",
   "ve": "This song's so fun — dance?",
   "me": "Yeah! I'm really into this song.",
   "o": [
    [
     "ได้ดิ# อินมาก",
     "dâi dì #, in mâak",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ขำ#",
     "kǎm #",
     0,
     "ไม่ได้ตอบชวนเต้น",
     "Doesn't answer the invite."
    ]
   ]
  },
  {
   "v": "ไอ้ต้นมันพูดว่า \"มึงมาแล้วเหรอ\" กับเพื่อน",
   "vr": "âi dtôn man pûut wâa \"mʉng maa lɛ́ɛo rə̌ə\" gàp pʉ̂an",
   "ve": "Ton says to his friend, \"mʉng maa lɛ́ɛo rə̌ə\".",
   "me": "(to your Thai friend) Can I say \"mʉng\" too?",
   "o": [
    [
     "พูด \"มึง\" ได้ไหม#",
     "pûut \"mʉng\" dâi mǎi #",
     1,
     "ถามก่อนดีมาก คำนี้เพื่อนสนิทใช้กันเอง กับคนอื่นหยาบมาก",
     "Good to ask — close friends use it with each other; with anyone else it's very rude."
    ],
    [
     "มึง",
     "mʉng",
     0,
     "อย่าพูดกับคนที่ไม่สนิท หยาบมาก",
     "Don't say it to people you're not close to — very rude."
    ]
   ]
  },
  {
   "v": "อย่าดีกว่า ฟังออกก็พอ ใช้ \"แก\" แทน",
   "vr": "yàa dii gwàa, fang ɔ̀ɔk gɔ̂ɔ pɔɔ, chái \"gɛɛ\" tɛɛn",
   "ve": "Better not — just understand it. Use \"gɛɛ\" instead.",
   "me": "Okay, I get it.",
   "o": [
    [
     "โอเค เข้าใจแล้ว#",
     "oo-kee, kâo-jai lɛ́ɛo #",
     1,
     "ถูกต้อง ฟังออกแต่ไม่ต้องพูด",
     "Right — understand it, don't use it."
    ],
    [
     "กู",
     "guu",
     0,
     "คำนี้ก็หยาบเหมือนกัน",
     "Equally rude."
    ]
   ]
  },
  {
   "v": "ดื่มอีกแก้วป่ะ",
   "vr": "dʉ̀ʉm ìik gɛ̂ɛo bpà",
   "ve": "One more drink?",
   "me": "I'm drunk already — chill.",
   "o": [
    [
     "เมาแล้ว# ชิลๆ",
     "mao lɛ́ɛo #, chin chin",
     1,
     "ถูกต้อง ปฏิเสธแบบสบายๆ",
     "Right — a relaxed no."
    ],
    [
     "จัดไป#",
     "jàt bpai #",
     0,
     "ได้ แต่ระวังเมาเกิน",
     "Possible — but careful!"
    ]
   ]
  },
  {
   "v": "ตายแล้ว ตีหนึ่งแล้ว",
   "vr": "dtaai lɛ́ɛo, dtii nʉ̀ng lɛ́ɛo",
   "ve": "Oh my god, it's 1 a.m.!",
   "me": "I'm heading home. So much fun!",
   "o": [
    [
     "กลับก่อนนะ# มันส์มาก",
     "glàp gɔ̀ɔn ná #, man mâak",
     1,
     "ปิดคอร์สแบบคนไทยแท้ ยินดีด้วย!",
     "A truly Thai goodbye — course complete!"
    ],
    [
     "อย่าเทนะ#",
     "yàa tee ná #",
     0,
     "ไม่เข้ากับตอนจะกลับ",
     "Doesn't fit leaving."
    ]
   ]
  }
 ],
 "casual": [
  {
   "v": "ปาร์ตี้บ้านเรา มามะ",
   "vr": "bpaa-dtîi bâan rao, maa má",
   "ve": "Party at ours, come!",
   "m": "จัดดด#",
   "mr": "jàt #",
   "me": "Yesss.",
   "n": [
    "ลากเสียง \"จัดดด\" = ตื่นเต้นมาก",
    "Stretching \"jàt\" = very excited."
   ]
  },
  {
   "v": "ห้ามเทนะ",
   "vr": "hâam tee ná",
   "ve": "No bailing!",
   "m": "ไม่เทๆ#",
   "mr": "mâi tee mâi tee #",
   "me": "I won't."
  },
  {
   "v": "แก ชุดปังปุริเย่",
   "vr": "gɛɛ, chút bpang bpù-rí-yêe",
   "ve": "Your outfit's fire!",
   "m": "ขอบคุณ แกก็ปัง#",
   "mr": "kɔ̀ɔp-kun, gɛɛ gɔ̂ɔ bpang #",
   "me": "Thanks, you too!",
   "n": [
    "\"ปังปุริเย่\" เป็นการเล่นคำของ \"ปัง\" ยิ่งเน้นว่าดีมาก",
    "\"bpang bpù-rí-yêe\" is a playful stretch of \"bpang\"."
   ]
  },
  {
   "v": "เพลงนี้มันส์ๆ",
   "vr": "pleeng níi man man",
   "ve": "This song slaps.",
   "m": "อินอ่ะ#",
   "mr": "in à #",
   "me": "I'm so into it."
  },
  {
   "v": "มึงมาแล้วเหรอ",
   "vr": "mʉng maa lɛ́ɛo rə̌ə",
   "ve": "(friend to friend) Oh, you're here.",
   "m": "(แค่ฟังออก) สวัสดี#",
   "mr": "(just recognise it) sà-wàt-dii #",
   "me": "(Just recognise it.) Hi!",
   "n": [
    "\"มึง/กู\" เพื่อนสนิทใช้กัน คนต่างชาติฟังให้ออกก็พอ อย่าพูดเอง",
    "\"mʉng / guu\" are for close Thai friends. Recognise them; don't use them."
   ]
  },
  {
   "v": "ดื่มอีกป่ะ",
   "vr": "dʉ̀ʉm ìik bpà",
   "ve": "Another?",
   "m": "เริ่มเมาละ#",
   "mr": "rə̂əm mao lá #",
   "me": "Getting tipsy."
  },
  {
   "v": "ตายแล้ว ตีหนึ่ง",
   "vr": "dtaai lɛ́ɛo, dtii nʉ̀ng",
   "ve": "OMG, 1 a.m.",
   "m": "กลับละนะ#",
   "mr": "glàp lá ná #",
   "me": "I'm off.",
   "n": [
    "\"ตายแล้ว\" = ตกใจ ไม่ได้แปลว่าตายจริง",
    "\"dtaai lɛ́ɛo\" = \"oh my god\", not literal."
   ]
  },
  {
   "v": "ถึงบ้านทักมานะ",
   "vr": "tʉ̌ng bâan ták maa ná",
   "ve": "Text when you're home.",
   "m": "โอเค เจอกัน#",
   "mr": "oo-kee, jəə gan #",
   "me": "OK, see ya.",
   "n": [
    "\"ทัก\" = ส่งข้อความหา (ทางไลน์)",
    "\"ták\" = message someone (usually on LINE)."
   ]
  }
 ],
 "otherTh": "เพื่อนคนไทย",
 "otherEn": "Thai friend",
 "soundPair": {
  "a": {
   "th": "มันส์",
   "ro": "man",
   "en": "fun — mid tone"
  },
  "b": {
   "th": "มั่น",
   "ro": "mân",
   "en": "confident, firm — falling tone"
  },
  "titleTh": "มันส์ หรือ มั่น?",
  "titleEn": "man or mân?",
  "shortEn": "man / mân",
  "introTh": "\"มันส์\" สนุก ส่วน \"มั่น\" มั่นใจ ฟังวรรณยุกต์",
  "introEn": "\"man\" = fun; \"mân\" = confident. Listen for the tone."
 },
 "speakIdx": [
  0,
  3,
  15
 ],
 "real": [
  {
   "th": "กู / มึง",
   "ro": "guu / mʉng",
   "en": "I / you between close friends — very rude to anyone else. Recognise, don't use.",
   "t": "warn"
  },
  {
   "th": "ทัก",
   "ro": "ták",
   "en": "to message someone (on LINE)",
   "t": "cas"
  }
 ],
 "realQuiz": {
  "qTh": "ได้ยินคนไทยพูด \"มึง\" กับเพื่อน คุณควรทำอย่างไร",
  "qEn": "You hear a Thai say \"mʉng\" to a friend. What should you do?",
  "opts": [
   [
    "ฟังให้เข้าใจ แต่ไม่ต้องพูดเอง",
    "understand it, don't use it",
    1,
    "ถูกต้อง ใช้ \"แก\" ถ้าสนิทกันจริงๆ",
    "Right — use \"gɛɛ\" if you're really close."
   ],
   [
    "พูดตามกับทุกคน",
    "use it with everyone",
    0,
    "หยาบมาก อาจมีเรื่อง",
    "Very rude — could cause trouble."
   ],
   [
    "พูดกับพนักงานร้าน",
    "use it with shop staff",
    0,
    "ไม่ควรเด็ดขาด",
    "Absolutely not."
   ]
  ]
 },
 "doneTh": "จบคอร์สแล้ว! ยินดีด้วย",
 "doneEn": "Course complete! Congratulations!",
 "doneSubTh": "คุณเรียนครบ 7 ยูนิต ตั้งแต่ทักทาย สั่งอาหาร เดินทาง ซื้อของ ทำธุระ จนถึงคุยแบบคนไทยแท้",
 "doneSubEn": "You've finished all 7 units — from greetings and food to getting around, shopping, errands and real Thai chat.",
 "nextTh": "ทบทวนบทที่ชอบได้ทุกเมื่อ",
 "nextEn": "Review any lesson you like, any time."
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[22]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
