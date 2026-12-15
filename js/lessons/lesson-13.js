// Lesson 13: ถามทาง ใกล้หรือไกล (asking directions on foot)
(function(){
const cfg={
 "t": [
  "บท 13 ถามทาง ใกล้หรือไกล",
  "Lesson 13: Asking the way — near or far?"
 ],
 "s": [
  "ยูนิต 4 การเดินทาง · ประมาณ 20 นาที · 16 วลี",
  "Unit 4 Getting around · about 20 min · 16 phrases"
 ],
 "PH": [
  {
   "th": "ขอโทษ# ขอถามทางหน่อย",
   "ro": "kɔ̌ɔ-tôot # kɔ̌ɔ tǎam taang nɔ̀i",
   "en": "Excuse me, can I ask for directions?",
   "t": "pol"
  },
  {
   "th": "สถานีรถไฟฟ้าอยู่ที่ไหน#",
   "ro": "sà-tǎa-nii rót-fai-fáa yùu tîi-nǎi #",
   "en": "Where is the sky train station?",
   "t": "gen"
  },
  {
   "th": "ห้องน้ำอยู่ที่ไหน#",
   "ro": "hɔ̂ng-náam yùu tîi-nǎi #",
   "en": "Where is the toilet?",
   "t": "gen"
  },
  {
   "th": "ไกลไหม#",
   "ro": "glai mǎi #",
   "en": "Is it far?",
   "t": "gen"
  },
  {
   "th": "ใกล้ๆ นี่เอง#",
   "ro": "glâi-glâi nîi eeng #",
   "en": "It's very close, just around here.",
   "t": "gen"
  },
  {
   "th": "เดินไปได้ไหม#",
   "ro": "dəən bpai dâi-mǎi #",
   "en": "Can I walk there?",
   "t": "gen"
  },
  {
   "th": "เดินกี่นาที#",
   "ro": "dəən gìi naa-tii #",
   "en": "How many minutes on foot?",
   "t": "gen"
  },
  {
   "th": "ไปทางไหน#",
   "ro": "bpai taang-nǎi #",
   "en": "Which way?",
   "t": "gen"
  },
  {
   "th": "อยู่ทางซ้าย#",
   "ro": "yùu taang sáai #",
   "en": "It's on the left.",
   "t": "gen"
  },
  {
   "th": "อยู่ทางขวา#",
   "ro": "yùu taang kwǎa #",
   "en": "It's on the right.",
   "t": "gen"
  },
  {
   "th": "อยู่ตรงข้าม...#",
   "ro": "yùu dtrong-kâam ... #",
   "en": "It's opposite ...",
   "t": "gen"
  },
  {
   "th": "อยู่ข้างๆ...#",
   "ro": "yùu kâang-kâang ... #",
   "en": "It's next to ...",
   "t": "gen"
  },
  {
   "th": "ตรงไปแล้วเลี้ยวขวา#",
   "ro": "dtrong bpai lɛ́ɛo líao kwǎa #",
   "en": "Go straight, then turn right.",
   "t": "gen"
  },
  {
   "th": "ข้ามสะพานลอย#",
   "ro": "kâam sà-paan-lɔɔi #",
   "en": "Cross the footbridge.",
   "t": "gen"
  },
  {
   "th": "หลงทาง#",
   "ro": "lǒng taang #",
   "en": "I'm lost.",
   "t": "gen"
  },
  {
   "th": "ช่วยชี้ในแผนที่ได้ไหม#",
   "ro": "chûai chíi nai pɛ̌ɛn-tîi dâi-mǎi #",
   "en": "Could you show me on the map?",
   "t": "pol"
  }
 ],
 "spoken": [
  [
   "โทษนะ ไป...ทางไหน#",
   "tôot ná, bpai ... taang-nǎi #"
  ],
  [
   "บีทีเอสไปทางไหน#",
   "bii-tii-ét bpai taang-nǎi #"
  ],
  [
   "ห้องน้ำอยู่ไหน#",
   "hɔ̂ng-náam yùu nǎi #"
  ],
  [
   "ไกลป่ะ#",
   "glai bpà #"
  ],
  [
   "แป๊บเดียวเอง#",
   "bpɛ́p diao eeng #"
  ],
  [
   "เดินไหวมั้ย#",
   "dəən wǎi mái #"
  ],
  null,
  [
   "ไปไง#",
   "bpai ngai #"
  ],
  [
   "ซ้ายมือ#",
   "sáai mʉʉ #"
  ],
  [
   "ขวามือ#",
   "kwǎa mʉʉ #"
  ],
  [
   "ฝั่งตรงข้าม...#",
   "fàng dtrong-kâam ... #"
  ],
  [
   "ติด...#",
   "dtìt ... #"
  ],
  [
   "ตรงไปแล้วขวา#",
   "dtrong bpai lɛ́ɛo kwǎa #"
  ],
  [
   "ขึ้นสะพานลอย#",
   "kʉ̂n sà-paan-lɔɔi #"
  ],
  [
   "หลงอ่ะ#",
   "lǒng à #"
  ],
  [
   "ชี้ให้ดูหน่อย#",
   "chíi hâi duu nɔ̀i #"
  ]
 ],
 "RP": [
  {
   "v": "(ผู้หญิงคนหนึ่งเดินผ่านมา)",
   "vr": "(a woman walks past)",
   "ve": "(a woman walks past)",
   "me": "Excuse me, can I ask for directions?",
   "o": [
    [
     "ขอโทษ# ขอถามทางหน่อย",
     "kɔ̌ɔ-tôot # kɔ̌ɔ tǎam taang nɔ̀i",
     1,
     "ถูกต้อง ขึ้นต้นด้วย \"ขอโทษ\" ให้สุภาพ",
     "Right — open politely with \"kɔ̌ɔ-tôot\"."
    ],
    [
     "ไกลไหม#",
     "glai mǎi #",
     0,
     "เขายังไม่รู้เลยว่าคุณจะไปไหน",
     "She doesn't know where you're going yet."
    ]
   ]
  },
  {
   "v": "ได้ค่ะ จะไปไหนคะ",
   "vr": "dâi kâ, jà bpai nǎi ká",
   "ve": "Sure, where are you going?",
   "me": "Where is the sky train station?",
   "o": [
    [
     "สถานีรถไฟฟ้าอยู่ที่ไหน#",
     "sà-tǎa-nii rót-fai-fáa yùu tîi-nǎi #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ห้องน้ำอยู่ที่ไหน#",
     "hɔ̂ng-náam yùu tîi-nǎi #",
     0,
     "คุณกำลังหาสถานีรถไฟฟ้า",
     "You're looking for the station."
    ]
   ]
  },
  {
   "v": "อ๋อ สถานีอโศกใช่ไหมคะ",
   "vr": "ɔ̌ɔ, sà-tǎa-nii a-sòok châi-mǎi ká",
   "ve": "Oh, Asok station?",
   "me": "Yes. Is it far?",
   "o": [
    [
     "ไกลไหม#",
     "glai mǎi #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ใกล้ๆ นี่เอง#",
     "glâi-glâi nîi eeng #",
     0,
     "นี่คือคำตอบ ไม่ใช่คำถาม",
     "That's an answer, not a question."
    ]
   ]
  },
  {
   "v": "ไม่ไกลค่ะ ใกล้ๆ นี่เอง",
   "vr": "mâi glai kâ, glâi-glâi nîi eeng",
   "ve": "Not far, it's close by.",
   "me": "Can I walk there?",
   "o": [
    [
     "เดินไปได้ไหม#",
     "dəən bpai dâi-mǎi #",
     1,
     "ถูกต้อง",
     "Correct."
    ],
    [
     "ช่วยชี้ในแผนที่ได้ไหม#",
     "chûai chíi nai pɛ̌ɛn-tîi dâi-mǎi #",
     1,
     "ก็ได้ ขอดูในแผนที่ประกอบ",
     "Also fine — ask to see it on a map."
    ]
   ]
  },
  {
   "v": "ได้ค่ะ เดินสักห้านาที",
   "vr": "dâi kâ, dəən sàk hâa naa-tii",
   "ve": "Yes, about a five-minute walk.",
   "me": "Which way?",
   "o": [
    [
     "ไปทางไหน#",
     "bpai taang-nǎi #",
     1,
     "ถูกต้อง ถามทิศทางต่อ",
     "Right — now ask which way."
    ],
    [
     "เดินกี่นาที#",
     "dəən gìi naa-tii #",
     0,
     "เธอเพิ่งบอกว่าห้านาที",
     "She just said five minutes."
    ]
   ]
  },
  {
   "v": "ตรงไปถึงสี่แยก แล้วเลี้ยวขวาค่ะ",
   "vr": "dtrong bpai tʉ̌ng sìi-yɛ̂ɛk, lɛ́ɛo líao kwǎa kâ",
   "ve": "Go straight to the intersection, then turn right.",
   "me": "Straight, then right?",
   "o": [
    [
     "ตรงไปแล้วเลี้ยวขวา#",
     "dtrong bpai lɛ́ɛo líao kwǎa #",
     1,
     "ทวนทางที่ได้ยิน ช่วยให้มั่นใจว่าเข้าใจถูก",
     "Repeating the directions back is a great way to check."
    ],
    [
     "ตรงไปแล้วเลี้ยวซ้าย#",
     "dtrong bpai lɛ́ɛo líao sáai #",
     0,
     "เธอบอกว่าเลี้ยวขวา ไม่ใช่ซ้าย",
     "She said right, not left."
    ]
   ]
  },
  {
   "v": "ใช่ค่ะ ข้ามสะพานลอย สถานีอยู่ทางซ้ายมือ ตรงข้ามห้าง",
   "vr": "châi kâ, kâam sà-paan-lɔɔi, sà-tǎa-nii yùu taang sáai-mʉʉ, dtrong-kâam hâang",
   "ve": "Yes. Cross the footbridge — the station is on the left, opposite the mall.",
   "me": "On the left. Got it.",
   "o": [
    [
     "อยู่ทางซ้าย#",
     "yùu taang sáai #",
     1,
     "ถูกต้อง ทวนจุดสำคัญไว้",
     "Right — repeat the key detail."
    ],
    [
     "อยู่ทางขวา#",
     "yùu taang kwǎa #",
     0,
     "เธอบอกว่าซ้าย",
     "She said left."
    ]
   ]
  },
  {
   "v": "เดินดีๆ นะคะ",
   "vr": "dəən dii-dii ná ká",
   "ve": "Take care!",
   "me": "Thank you very much.",
   "o": [
    [
     "ขอบคุณมาก#",
     "kɔ̀ɔp-kun mâak #",
     1,
     "ปิดแบบสุภาพ ได้ XP เต็ม",
     "A polite finish. Full XP."
    ],
    [
     "หลงทาง#",
     "lǒng taang #",
     0,
     "เพิ่งได้ทางมา ยังไม่หลง",
     "You just got directions — you're not lost."
    ]
   ]
  }
 ],
 "casual": [
  {
   "v": "(เดินผ่านมา)",
   "vr": "(walks past)",
   "ve": "(walks past)",
   "m": "โทษนะ# บีทีเอสไปทางไหน",
   "mr": "tôot ná # bii-tii-ét bpai taang-nǎi",
   "me": "Excuse me, which way to the BTS?",
   "n": [
    "ถามรวบเลยในประโยคเดียว และเรียกรถไฟฟ้าว่า \"บีทีเอส\"",
    "Ask it all in one go, and call the sky train \"BTS\"."
   ]
  },
  {
   "v": "อโศกป่ะ",
   "vr": "a-sòok bpà",
   "ve": "Asok?",
   "m": "ใช่# ไกลป่ะ",
   "mr": "châi # glai bpà",
   "me": "Yeah — is it far?"
  },
  {
   "v": "ไม่ไกล แป๊บเดียวเอง",
   "vr": "mâi glai, bpɛ́p diao eeng",
   "ve": "Not far, just a sec away.",
   "m": "เดินไหวมั้ย#",
   "mr": "dəən wǎi mái #",
   "me": "Walkable?",
   "n": [
    "\"แป๊บเดียว\" ใช้ได้ทั้งเวลาและระยะทางสั้นๆ ส่วน \"เดินไหว\" คือเดินไปได้ไม่เหนื่อยเกิน",
    "\"bpɛ́p diao\" means \"just a moment\" — for time or distance. \"dəən wǎi\" = walkable without too much effort."
   ]
  },
  {
   "v": "ไหวๆ ห้านาที",
   "vr": "wǎi-wǎi, hâa naa-tii",
   "ve": "Sure, five minutes.",
   "m": "ไปไง#",
   "mr": "bpai ngai #",
   "me": "How do I get there?"
  },
  {
   "v": "ตรงไป สี่แยกแล้วขวา",
   "vr": "dtrong bpai, sìi-yɛ̂ɛk lɛ́ɛo kwǎa",
   "ve": "Straight, right at the intersection.",
   "m": "ตรงไปแล้วขวานะ#",
   "mr": "dtrong bpai lɛ́ɛo kwǎa ná #",
   "me": "Straight then right, yeah?",
   "n": [
    "คนไทยบอกทางสั้นมาก ไม่ค่อยพูด \"เลี้ยว\" และใช้ \"นะ\" ท้ายประโยคเวลาทวนให้แน่ใจ",
    "Thai directions are short — \"líao\" is usually dropped — and \"ná\" at the end checks you got it right."
   ]
  },
  {
   "v": "ใช่ ข้ามสะพานลอย ซ้ายมือ ตรงข้ามห้าง",
   "vr": "châi, kâam sà-paan-lɔɔi, sáai mʉʉ, dtrong-kâam hâang",
   "ve": "Yep — cross the bridge, on your left, opposite the mall.",
   "m": "ซ้ายมือ โอเค#",
   "mr": "sáai mʉʉ, oo-kee #",
   "me": "On the left, okay.",
   "n": [
    "\"ซ้ายมือ / ขวามือ\" ใช้บอกทางบ่อยกว่า \"ทางซ้าย / ทางขวา\"",
    "\"sáai mʉʉ / kwǎa mʉʉ\" (left-hand / right-hand side) is more common than \"taang sáai\"."
   ]
  },
  {
   "v": "ไม่หลงหรอก ง่ายๆ",
   "vr": "mâi lǒng rɔ̀ɔk, ngâai-ngâai",
   "ve": "You won't get lost, it's easy.",
   "m": "ขอบคุณมาก#",
   "mr": "kɔ̀ɔp-kun mâak #",
   "me": "Thanks a lot."
  }
 ],
 "otherTh": "คนแถวนั้น",
 "otherEn": "Local",
 "soundPair": {
  "a": {
   "th": "ใกล้",
   "ro": "glâi",
   "en": "near — falling tone"
  },
  "b": {
   "th": "ไกล",
   "ro": "glai",
   "en": "far — mid tone"
  },
  "titleTh": "ใกล้ หรือ ไกล?",
  "titleEn": "glâi or glai?",
  "shortEn": "glâi / glai",
  "introTh": "ความหมายตรงข้ามกัน ต่างกันแค่วรรณยุกต์ ฟังผิดอาจเดินไกลกว่าที่คิดมาก",
  "introEn": "Opposite meanings, only the tone differs — mishear it and you may walk a lot further than planned."
 },
 "speakIdx": [
  0,
  1,
  5
 ],
 "real": [
  {
   "th": "ซ้ายมือ",
   "ro": "sáai mʉʉ",
   "en": "on the left-hand side",
   "t": "gen"
  },
  {
   "th": "แป๊บเดียว",
   "ro": "bpɛ́p diao",
   "en": "just a moment / just a short way",
   "t": "gen"
  }
 ],
 "realQuiz": {
  "qTh": "คนไทยบอกว่า \"แป๊บเดียวเอง\" หมายความว่าอะไร",
  "qEn": "A local says \"bpɛ́p diao eeng\". What does it mean?",
  "opts": [
   [
    "ใกล้มาก ไปถึงเร็ว",
    "glâi mâak, bpai tʉ̌ng reo",
    1,
    "ถูกต้อง แต่ \"แป๊บเดียว\" ของคนไทยบางทีก็นานกว่าที่คิดนะ",
    "Right — though a Thai \"bpɛ́p diao\" can sometimes be longer than you'd think!"
   ],
   [
    "ไกลมาก ต้องนั่งรถ",
    "glai mâak, dtɔ̂ng nâng rót",
    0,
    "ตรงข้ามกัน",
    "The opposite."
   ],
   [
    "ไม่รู้ทาง",
    "mâi rúu taang",
    0,
    "เขารู้ทางและบอกว่าใกล้",
    "They know it, and say it's close."
   ]
  ]
 },
 "doneTh": "ถามทางสำเร็จ!",
 "doneEn": "Directions complete!",
 "doneSubTh": "คุณถามทาง ฟังทิศทาง และทวนทางให้แน่ใจได้แล้ว",
 "doneSubEn": "You can ask the way, follow directions and check them back.",
 "nextTh": "บทหน้า: รถไฟฟ้า วินมอเตอร์ไซค์ และสองแถว",
 "nextEn": "Next: sky train, motorbike taxis and songthaews."
};
cfg.makeViews=App=>window.TEWTHAI_MAKE_STANDARD_LESSON(App,cfg);
window.TEWTHAI_LESSONS=window.TEWTHAI_LESSONS||{};
window.TEWTHAI_LESSONS[13]=Object.assign({steps:window.TEWTHAI_STANDARD_STEPS},cfg);
})();
