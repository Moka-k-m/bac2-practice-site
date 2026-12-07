/* تأسيس جرامر — مبني من مرجع المنصة: قواعد rules.ts وعناوين english.ts وبنك bank.json + تمارين على نفس القواعد */

const GRAMMAR_FOUNDATION = [
 {
  "id": "gf01",
  "name": "Nouns: countable, uncountable, plurals",
  "sec": "الأسماء والصفات",
  "source": "ref",
  "srcNote": "قاعدة en:nouns من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "A noun names a person, place or thing. Countable nouns take a/an or a plural (-s); uncountable nouns do not."
   },
   {
    "t": "p",
    "x": "بالعربي: الاسم بيدل على شخص أو مكان أو حاجة. الاسم المعدود بياخد a/an أو جمع بـ -s، والاسم غير المعدود مابياخدش الاثنين."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "a book / two books",
      "ar": "اسم معدود: بياخد a وجمع بـ s"
     },
     {
      "en": "water, information",
      "ar": "اسم غير معدود: مابياخدش a ولا جمع"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Which word is a countable noun?",
    "o": [
     "book",
     "water",
     "information",
     "milk"
    ],
    "a": 0,
    "e": "(a) takes a/an and a plural (books). The other three are uncountable, so they take neither a/an nor -s."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct form: I need ___ information.",
    "o": [
     "an",
     "a",
     "some",
     "two"
    ],
    "a": 2,
    "e": "(c) works because \"information\" is uncountable. \"an\" and \"a\" need a countable singular, and \"two\" needs a plural."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The plural of \"box\" is:",
    "o": [
     "boxs",
     "boxes",
     "boxies",
     "box"
    ],
    "a": 1,
    "e": "(b) adds -es to a word ending in -x. \"boxs\" ignores the -es rule, \"boxies\" changes the wrong letter, and \"box\" is singular."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence uses an uncountable noun correctly?",
    "o": [
     "She gave me two advices.",
     "She gave me an advice.",
     "She gave me some advice.",
     "She gave me advices."
    ],
    "a": 2,
    "e": "(c) keeps \"advice\" uncountable with \"some\". The others treat it as countable with a number, a/an or a plural."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct sentence:",
    "o": [
     "There are three childs in the room.",
     "There are three children in the room.",
     "There is three children in the room.",
     "There are three child in the room."
    ],
    "a": 1,
    "e": "(b) uses the plural \"children\". \"childs\" is not a plural, \"is\" does not agree with three, and \"child\" is singular after three."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Which noun is uncountable?",
    "o": [
     "chair",
     "rice",
     "table",
     "street"
    ],
    "a": 1,
    "e": "(b) \"rice\" is uncountable. Chairs, tables and streets are countable things you can count one by one."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Athletics ___ a sport that includes running, jumping, and throwing events.",
    "o": [
     "are",
     "have",
     "has",
     "is"
    ],
    "a": 3,
    "e": "الإجابة الصحيحة: «is». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences: one with a countable noun and one with an uncountable noun.",
    "model": "I bought two books yesterday. (countable) / I need some information about the course. (uncountable)",
    "guide": [
     "countable noun used with a/an or a plural (1)",
     "uncountable noun used without a/an or a plural (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the mistake: \"She gave me three advices.\"",
    "model": "She gave me three pieces of advice. (advice is uncountable, so it takes no plural)",
    "guide": [
     "names advice as uncountable (1)",
     "rewrites it correctly (1)"
    ]
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write the plural of these nouns and say which one is uncountable: book, box, child, water.",
    "model": "books, boxes, children. Water is uncountable, so it has no plural.",
    "guide": [
     "three correct plurals (1)",
     "identifies water as uncountable (1)"
    ]
   }   ,
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Fill in with \"a\", \"an\" or \"—\" (nothing): \"I need ___ information about the trip. She is ___ engineer. We bought ___ bread.\"",
    "model": "I need — information about the trip. / She is an engineer. / We bought — bread.",
    "guide": [
     "no article before the uncountable nouns information and bread (1)",
     "an before the vowel sound in engineer (1)"
    ]
   }
  ]
 },
 {
  "id": "gf02",
  "name": "Pronouns and possessives",
  "sec": "الأسماء والصفات",
  "source": "ref",
  "srcNote": "قاعدة en:pronouns من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Pronouns replace nouns: subject (I, he), object (me, him), possessive (mine, his). الضمير بيحل محل الاسم."
   },
   {
    "t": "p",
    "x": "بالعربي: الضمير بيحل محل الاسم: ضمير فاعل (I, he)، وضمير مفعول (me, him)، وضمير ملكية (mine, his)."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "He called me.",
      "ar": "he ضمير فاعل، me ضمير مفعول"
     },
     {
      "en": "This book is mine.",
      "ar": "mine ضمير ملكية"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct pronoun: ___ is my brother.",
    "o": [
     "He",
     "Him",
     "His",
     "Me"
    ],
    "a": 0,
    "e": "(a) is the subject pronoun before \"is\". \"Him\" and \"Me\" are object forms, and \"His\" is possessive."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Sara phoned ___ yesterday.",
    "o": [
     "I",
     "me",
     "my",
     "mine"
    ],
    "a": 1,
    "e": "(b) is the object pronoun after the verb. \"I\" is a subject form, \"my\" needs a noun after it, and \"mine\" stands alone."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Marwan is ___ uncle.",
    "o": [
     "your",
     "my"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «my». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "___ is a doctor.",
    "o": [
     "His",
     "He"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «He». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Tarek is ___ cousin.",
    "o": [
     "her",
     "his"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «his». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "This pen is ___.",
    "o": [
     "my",
     "me",
     "mine",
     "I"
    ],
    "a": 2,
    "e": "(c) is the possessive pronoun that stands alone. \"my\" needs a noun, \"me\" is an object form, and \"I\" is a subject form."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "___ are playing in the garden.",
    "o": [
     "They",
     "Them",
     "Their",
     "Theirs"
    ],
    "a": 0,
    "e": "(a) is the subject pronoun. \"Them\" is an object form, and \"Their\" and \"Theirs\" are possessive."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "We gave the keys to ___.",
    "o": [
     "they",
     "them",
     "their",
     "theirs"
    ],
    "a": 1,
    "e": "(b) is the object pronoun after \"to\". \"they\" is a subject form and the other two are possessive."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Replace the underlined words with pronouns: \"Mona and I finished the work.\"",
    "model": "We finished the work.",
    "guide": [
     "uses the subject pronoun we (1)",
     "keeps the sentence correct (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write one sentence with a subject pronoun and one with an object pronoun.",
    "model": "He called me after the lesson.",
    "guide": [
     "a subject pronoun (he) (1)",
     "an object pronoun (me) (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence uses the pronouns correctly?",
    "o": [
     "Him and me finished the work.",
     "He and I finished the work.",
     "He and me finished the work.",
     "Him and I finished the work."
    ],
    "a": 1,
    "e": "(b) uses subject pronouns for the people doing the action. The others mix an object form into the subject."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"Him and me went to the market.\"",
    "model": "He and I went to the market. (subject pronouns are needed for the people doing the action)",
    "guide": [
     "identifies the need for subject pronouns (1)",
     "gives the corrected sentence (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences: one with a possessive adjective before a noun, and one with a possessive pronoun standing alone.",
    "model": "This is my bag. / The blue bag is mine.",
    "guide": [
     "possessive adjective comes before its noun: my bag (1)",
     "possessive pronoun stands alone with no noun after it: mine (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Complete with the correct pronoun: \"This gift is for (I) ___. Mona and (he) ___ are friends. Give the book to (she) ___.\"",
    "model": "This gift is for me. / Mona and he are friends. / Give the book to her.",
    "guide": [
     "object pronoun after a preposition: me, her (1)",
     "subject pronoun he when it is part of the subject (1)"
    ]
   }
  ]
 },
 {
  "id": "gf03",
  "name": "Adjectives and order",
  "sec": "الأسماء والصفات",
  "source": "ref",
  "srcNote": "قاعدة en:adjectives من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Adjectives describe nouns and come before them or after be. They do not change for plural (a tall boy, tall boys)."
   },
   {
    "t": "p",
    "x": "بالعربي: الصفة بتوصف الاسم وبتيجي قبله أو بعد فعل be، ومابتتغيرش مع الجمع."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "a tall boy / tall boys",
      "ar": "الصفة زي ما هي مع الجمع"
     },
     {
      "en": "The boys are tall.",
      "ar": "الصفة بعد be"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct sentence:",
    "o": [
     "They are tall boys.",
     "They are talls boys.",
     "They are tall boy.",
     "They are boys tall are."
    ],
    "a": 0,
    "e": "(a) keeps the adjective unchanged before a plural noun. \"talls\" adds a plural to an adjective, \"boy\" is singular after they, and (d) breaks the order."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Which word is an adjective?",
    "o": [
     "quickly",
     "happy",
     "run",
     "happiness"
    ],
    "a": 1,
    "e": "(b) describes a noun. \"quickly\" is an adverb, \"run\" is a verb, and \"happiness\" is a noun."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The adjective in \"a small house\" comes:",
    "o": [
     "before the noun",
     "after the noun",
     "after the verb",
     "at the end of the sentence"
    ],
    "a": 0,
    "e": "(a) matches the rule that adjectives come before the noun. The others describe other positions."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The man with a long moustache was ............. . The little boy ran away when he saw him.",
    "o": [
     "fright",
     "frightens",
     "frightening",
     "frightened"
    ],
    "a": 3,
    "e": "الإجابة الصحيحة: «frightened». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct sentence:",
    "o": [
     "The soup is hot.",
     "The soup hot is.",
     "The soup is hots.",
     "The hot is soup."
    ],
    "a": 0,
    "e": "(a) puts the adjective after \"be\", as the rule allows. (b) and (d) break the order and (c) makes the adjective plural."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence is correct?",
    "o": [
     "Two red cars are outside.",
     "Two cars red are outside.",
     "Two reds cars are outside.",
     "Two red car are outside."
    ],
    "a": 0,
    "e": "(a) keeps the adjective before the noun and unchanged. The others move it, pluralise it, or leave the noun singular."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences: one with an adjective before a noun and one with an adjective after \"be\".",
    "model": "She has a small car. / The car is small.",
    "guide": [
     "adjective before a noun (1)",
     "adjective after be (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"They are talls boys.\"",
    "model": "They are tall boys. (adjectives do not take a plural)",
    "guide": [
     "names the adjective plural as the fault (1)",
     "corrects it (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Why is \"a beautiful two gardens\" wrong?",
    "o": [
     "the adjective is after the noun",
     "the adjective is plural and the order of number and adjective is wrong",
     "beautiful is a verb",
     "gardens is singular"
    ],
    "a": 1,
    "e": "(b) names the two faults: adjectives do not take a plural, and the number comes before the adjective, as in \"two beautiful gardens\"."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences about your classroom using three different adjectives.",
    "model": "The classroom is large. We have a white board. The chairs are new.",
    "guide": [
     "three sentences (1)",
     "three correct adjectives (1)"
    ]
   }
  ]
 },
 {
  "id": "gf04",
  "name": "Comparatives and superlatives",
  "sec": "الأسماء والصفات",
  "source": "ref",
  "srcNote": "قاعدة en:comparison من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Short adjectives: -er than / the -est (taller, the tallest). Long adjectives: more / the most (more important). As ... as shows equality."
   },
   {
    "t": "p",
    "x": "بالعربي: الصفة القصيرة بتاخد er than وللتفضيل the est، والصفة الطويلة بتاخد more والتفضيل the most، وas ... as للتساوي."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "taller than / the tallest",
      "ar": "صفة قصيرة"
     },
     {
      "en": "more important / the most important",
      "ar": "صفة طويلة"
     },
     {
      "en": "as tall as",
      "ar": "تساوي"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Ahmed is ___ than his brother.",
    "o": [
     "tall",
     "taller",
     "tallest",
     "more tall"
    ],
    "a": 1,
    "e": "(b) is the comparative of a short adjective with \"than\". \"tall\" is the base form, \"tallest\" is the superlative, and \"more tall\" doubles the comparison."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "This is ___ book in the library.",
    "o": [
     "the most important",
     "more important",
     "important",
     "as important"
    ],
    "a": 0,
    "e": "(a) is the superlative of a long adjective. The others are the base form, the comparative, or an equality form."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "She is as clever ___ her sister.",
    "o": [
     "than",
     "as",
     "more",
     "most"
    ],
    "a": 1,
    "e": "(b) completes \"as ... as\" for equality. \"than\" belongs to a comparative, and \"more\" and \"most\" do not fit this pattern."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The journey took ............. I expected, so I got very tired.",
    "o": [
     "long as",
     "longer than",
     "so longer",
     "as long"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «longer than». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct sentence:",
    "o": [
     "Cairo is bigger than Giza.",
     "Cairo is more big than Giza.",
     "Cairo is biggest than Giza.",
     "Cairo is big than Giza."
    ],
    "a": 0,
    "e": "(a) doubles the last consonant and adds -er for a short adjective. The others use \"more\", the superlative, or no ending with \"than\"."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Which is the superlative of \"expensive\"?",
    "o": [
     "expensiver",
     "more expensive",
     "the most expensive",
     "as expensive as"
    ],
    "a": 2,
    "e": "(c) is the superlative of a long adjective. \"expensiver\" adds an ending to a long adjective, \"more expensive\" is the comparative, and the last is equality."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write one sentence with a comparative and one with a superlative.",
    "model": "Cairo is bigger than Giza. / Cairo is the biggest city in Egypt.",
    "guide": [
     "correct comparative with than (1)",
     "correct superlative with the (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"This book is more better than that one.\"",
    "model": "This book is better than that one. (better is already a comparative, so \"more\" is not used)",
    "guide": [
     "names the double comparative (1)",
     "gives the correct sentence (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the sentence with the correct comparison:",
    "o": [
     "My phone is more modern than yours.",
     "My phone is moderner than yours.",
     "My phone is the most modern than yours.",
     "My phone is as modern than yours."
    ],
    "a": 0,
    "e": "(a) uses \"more\" with a long adjective before \"than\". The others add -er to a long adjective, mix superlative with \"than\", or mix \"as\" with \"than\"."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Compare two subjects you study using \"as ... as\" and one comparative.",
    "model": "Maths is as important as science. English is easier than history for me.",
    "guide": [
     "uses as ... as correctly (1)",
     "uses a comparative correctly (1)"
    ]
   }
  ]
 },
 {
  "id": "gf05",
  "name": "Adverbs",
  "sec": "الأسماء والصفات",
  "source": "ref",
  "srcNote": "قاعدة en:adverbs من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Adverbs describe verbs, adjectives or other adverbs. Many end in -ly (quickly). Good becomes well."
   },
   {
    "t": "p",
    "x": "بالعربي: الظرف بيوصف فعل أو صفة أو ظرف تاني، وكثير منه بينتهي بـ ly، وgood بتبقى well."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "She speaks quickly.",
      "ar": "الظرف بيوصف الفعل"
     },
     {
      "en": "He plays well.",
      "ar": "good بتبقى well"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "He sings very ___.",
    "o": [
     "good",
     "well",
     "goodly",
     "best"
    ],
    "a": 1,
    "e": "(b) is the adverb form of \"good\". \"good\" is an adjective, \"goodly\" is not the adverb here, and \"best\" is a superlative."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Which word is an adverb?",
    "o": [
     "quickly",
     "quick",
     "quickness",
     "quicken"
    ],
    "a": 0,
    "e": "(a) ends in -ly and describes how an action happens. The others are an adjective, a noun and a verb."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "She answered the question ___.",
    "o": [
     "correct",
     "correctly",
     "correctness",
     "correcting"
    ],
    "a": 1,
    "e": "(b) is the adverb describing how she answered. The others are an adjective, a noun and a verb form."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "They are not tall ............. to play basketball.",
    "o": [
     "much",
     "too",
     "as",
     "enough"
    ],
    "a": 3,
    "e": "الإجابة الصحيحة: «enough». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence uses an adverb correctly?",
    "o": [
     "The train moved slow.",
     "The train moved slowly.",
     "The train moved slowness.",
     "The train slowly moved slowness."
    ],
    "a": 1,
    "e": "(b) uses the -ly adverb to describe the verb. \"slow\" is an adjective here, \"slowness\" is a noun, and the last mixes both."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "The adverb in \"He speaks English very well\" describes:",
    "o": [
     "He",
     "English",
     "speaks",
     "very"
    ],
    "a": 2,
    "e": "(c) is the verb described by \"well\". \"very\" describes another adverb, and the other two are a pronoun and a noun."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences: one with an -ly adverb and one with \"well\".",
    "model": "She speaks slowly. / He plays football well.",
    "guide": [
     "an -ly adverb (1)",
     "well used as an adverb (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"He sings very good.\"",
    "model": "He sings very well. (good is an adjective; the adverb is well)",
    "guide": [
     "names good as an adjective (1)",
     "gives well (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which pair is correct?",
    "o": [
     "good (adjective) / well (adverb)",
     "good (adverb) / well (adjective)",
     "well (adjective) / goodly (adverb)",
     "goodly (adjective) / good (adverb)"
    ],
    "a": 0,
    "e": "(a) matches the rule that \"good\" becomes \"well\". The other pairs swap the roles or use a form that is not the adverb."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences about how you do three daily activities, using three adverbs.",
    "model": "I wake up early. I read carefully. I answer quickly.",
    "guide": [
     "three sentences (1)",
     "three correct adverbs (1)"
    ]
   }
  ]
 },
 {
  "id": "gf06",
  "name": "Present simple",
  "sec": "الأزمنة",
  "source": "ref",
  "srcNote": "قاعدة en:present-simple من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Present simple: habits and facts. Add -s/-es with he/she/it (She works). Use do/does + base verb for questions and negatives."
   },
   {
    "t": "p",
    "x": "بالعربي: المضارع البسيط للعادات والحقائق. بنزيد s/es مع he/she/it، وفي السؤال والنفي بنستخدم do/does + الفعل الأصلي."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "She works in a bank.",
      "ar": "he/she/it بتاخد s"
     },
     {
      "en": "Does she work here?",
      "ar": "السؤال بـ does + الفعل الأصلي"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "She ___ to school every day.",
    "o": [
     "go",
     "goes",
     "going",
     "went"
    ],
    "a": 1,
    "e": "(b) adds -es with \"she\". \"go\" is the base form, \"going\" needs a helping verb, and \"went\" is past."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct question:",
    "o": [
     "Does he play tennis?",
     "Do he plays tennis?",
     "Does he plays tennis?",
     "He plays tennis?"
    ],
    "a": 0,
    "e": "(a) uses does + base verb. The others use the wrong auxiliary or keep the -s after does."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "They ___ near the school.",
    "o": [
     "lives",
     "live",
     "living",
     "is live"
    ],
    "a": 1,
    "e": "(b) is the base form with \"they\". \"lives\" belongs to he/she/it, and the other two are not finite forms here."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct negative:",
    "o": [
     "She don't like coffee.",
     "She doesn't likes coffee.",
     "She doesn't like coffee.",
     "She not like coffee."
    ],
    "a": 2,
    "e": "(c) uses doesn't + base verb. The others use the wrong auxiliary or keep the -s after it."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "My father ___ the news every evening.",
    "o": [
     "watch",
     "watches",
     "watching",
     "is watch"
    ],
    "a": 1,
    "e": "(b) adds -es with a singular subject. The others are the base form, a participle, or an impossible form."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Everyone ___ the importance of honesty.",
    "o": [
     "knowing",
     "known",
     "know",
     "knows"
    ],
    "a": 3,
    "e": "الإجابة الصحيحة: «knows». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences about your daily routine in the present simple.",
    "model": "I wake up at seven. My sister goes to school at eight. We study in the evening.",
    "guide": [
     "three present simple sentences (1)",
     "-s used with he/she/it (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write the negative and the question for: \"She plays tennis.\"",
    "model": "She doesn't play tennis. / Does she play tennis?",
    "guide": [
     "doesn't + base verb (1)",
     "does + subject + base verb (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence states a habit?",
    "o": [
     "I am reading now.",
     "I read every morning.",
     "I read yesterday.",
     "I will read tomorrow."
    ],
    "a": 1,
    "e": "(b) is a repeated habit, which the present simple covers. The others describe now, the past and the future."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Correct the two mistakes: \"He don't likes coffee.\"",
    "model": "He doesn't like coffee. (doesn't with he, and the base verb after it)",
    "guide": [
     "fixes the auxiliary (1)",
     "drops the -s after the auxiliary (1)"
    ]
   }   ,
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write the correct form of the verb: \"Water (boil) at 100C. She (go) to school by bus. He (watch) TV at night.\"",
    "model": "Water boils at 100C. / She goes to school by bus. / He watches TV at night.",
    "guide": [
     "-s with he/she/it for facts and habits (1)",
     "-es after -o and -ch: goes, watches (1)"
    ]
   }
  ]
 },
 {
  "id": "gf07",
  "name": "Past simple",
  "sec": "الأزمنة",
  "source": "ref",
  "srcNote": "قاعدة en:past-simple من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Past simple: finished actions at a definite time (She visited Cairo in 2020). Regular verbs add -ed; irregular verbs change form. Use did + base verb in questions and negatives."
   },
   {
    "t": "p",
    "x": "بالعربي: الماضي البسيط لأفعال انتهت في وقت محدد. الأفعال المنتظمة بتاخد ed، والشاذة بتتغير، وفي السؤال والنفي بنستخدم did + الفعل الأصلي."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "She visited Cairo in 2020.",
      "ar": "فعل منتهي في وقت محدد"
     },
     {
      "en": "Did she visit Cairo?",
      "ar": "السؤال بـ did + الفعل الأصلي"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "She ___ Cairo in 2020.",
    "o": [
     "visits",
     "visited",
     "visiting",
     "visit"
    ],
    "a": 1,
    "e": "(b) is the -ed past form for a finished time. The others are present, a participle, or the base form."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "They ___ to the museum yesterday.",
    "o": [
     "go",
     "goes",
     "went",
     "going"
    ],
    "a": 2,
    "e": "(c) is the irregular past of \"go\". The others are present forms or a participle."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct negative:",
    "o": [
     "He didn't went home.",
     "He didn't go home.",
     "He doesn't went home.",
     "He not went home."
    ],
    "a": 1,
    "e": "(b) uses didn't + base verb. The others keep the past form after didn't or use the wrong auxiliary."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "When ............. you get up yesterday?",
    "o": [
     "done",
     "did",
     "does",
     "do"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «did». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "___ you finish your homework?",
    "o": [
     "Do",
     "Did",
     "Does",
     "Are"
    ],
    "a": 1,
    "e": "(b) is the past auxiliary for a finished action. \"Do\" and \"Does\" are present, and \"Are\" needs an -ing form."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "We ___ the match last night.",
    "o": [
     "win",
     "wins",
     "won",
     "winning"
    ],
    "a": 2,
    "e": "(c) is the irregular past of \"win\". The others are present forms or a participle."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences about what you did yesterday.",
    "model": "I visited my uncle. We watched a film. I finished my homework late.",
    "guide": [
     "three past simple sentences (1)",
     "correct past forms, regular or irregular (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write the negative and the question for: \"They went to the club.\"",
    "model": "They didn't go to the club. / Did they go to the club?",
    "guide": [
     "didn't + base verb (1)",
     "did + subject + base verb (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence has a definite past time?",
    "o": [
     "I have seen that film.",
     "I saw that film on Friday.",
     "I see that film often.",
     "I will see that film."
    ],
    "a": 1,
    "e": "(b) names the finished time, which the past simple needs. The others are a present perfect, a habit, and a future."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"He didn't went home early.\"",
    "model": "He didn't go home early. (the base verb follows didn't)",
    "guide": [
     "names the past form after didn't (1)",
     "gives the correction (1)"
    ]
   }   ,
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write the past simple of: buy, teach, see, stop. Then use two of them in one past sentence.",
    "model": "bought, taught, saw, stopped. / I saw my teacher and bought a book.",
    "guide": [
     "four correct past forms, with stopped doubling the p (1)",
     "two of them used correctly in one past sentence (1)"
    ]
   }
  ]
 },
 {
  "id": "gf08",
  "name": "Past continuous",
  "sec": "الأزمنة",
  "source": "ref",
  "srcNote": "قاعدة en:past-continuous من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Past continuous: was/were + -ing for an action in progress at a past moment, often interrupted by a past simple action."
   },
   {
    "t": "p",
    "x": "بالعربي: الماضي المستمر was/were + ing لفعل كان شغّال في لحظة في الماضي، وغالبًا بيتقطع بفعل ماضي بسيط."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "I was reading when he called.",
      "ar": "فعل شغّال اتقطع بفعل ماضي بسيط"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "I ___ TV when the phone rang.",
    "o": [
     "watch",
     "watched",
     "was watching",
     "am watching"
    ],
    "a": 2,
    "e": "(c) is was + -ing for an action in progress. \"watched\" would make both actions finished at once, and the others are present forms."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "They ___ football at 5 o'clock yesterday.",
    "o": [
     "played",
     "were playing",
     "play",
     "are playing"
    ],
    "a": 1,
    "e": "(b) is were + -ing for an action in progress at a past moment. \"played\" states a finished action and the others are present."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The past continuous is formed with:",
    "o": [
     "was/were + -ing",
     "had + past participle",
     "did + base verb",
     "will + base verb"
    ],
    "a": 0,
    "e": "(a) is the form the rule gives. The others are the past perfect, the past simple question form and the future."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "I ............. my room yesterday evening when the phone rang.",
    "o": [
     "were cleaning",
     "cleaned",
     "was cleaning",
     "cleaning"
    ],
    "a": 2,
    "e": "الإجابة الصحيحة: «was cleaning». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "While she ___ dinner, the lights went out.",
    "o": [
     "cooked",
     "was cooking",
     "cooks",
     "has cooked"
    ],
    "a": 1,
    "e": "(b) shows the action in progress that the past simple action interrupted. The others are a finished action, a present form and a present perfect."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct sentence:",
    "o": [
     "He was walk to school.",
     "He was walking to school.",
     "He were walking to school.",
     "He walking was to school."
    ],
    "a": 1,
    "e": "(b) has was + -ing. (a) drops -ing, (c) uses the wrong form of be with \"he\", and (d) breaks the order."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write one sentence with the past continuous and one with it interrupted by a past simple action.",
    "model": "I was studying at eight. / I was studying when the phone rang.",
    "guide": [
     "was/were + -ing (1)",
     "an interruption in the past simple (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"They was playing football.\"",
    "model": "They were playing football. (were with they)",
    "guide": [
     "names the wrong form of be (1)",
     "gives were (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence shows an interrupted action?",
    "o": [
     "She wrote three letters.",
     "She was writing a letter when I arrived.",
     "She writes letters every day.",
     "She has written a letter."
    ],
    "a": 1,
    "e": "(b) has the action in progress plus the past simple action that interrupted it. The others are finished, habitual or present perfect."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Describe what three people were doing when you arrived home yesterday.",
    "model": "My mother was cooking. My brother was watching TV. My sister was doing her homework.",
    "guide": [
     "three past continuous sentences (1)",
     "correct was/were with each subject (1)"
    ]
   }
  ]
 },
 {
  "id": "gf09",
  "name": "Future forms (will, going to)",
  "sec": "الأزمنة",
  "source": "ref",
  "srcNote": "قاعدة en:future من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "will for decisions made now and predictions; be going to for plans and evidence; present continuous for fixed arrangements."
   },
   {
    "t": "p",
    "x": "بالعربي: will للقرار اللحظي والتوقع، وbe going to للخطط والدليل الواضح، والمضارع المستمر للمواعيد المتفق عليها."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "I will help you.",
      "ar": "قرار لحظي"
     },
     {
      "en": "Look at those clouds. It is going to rain.",
      "ar": "دليل واضح"
     },
     {
      "en": "I am meeting him at six.",
      "ar": "موعد متفق عليه"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Look at those clouds! It ___ rain.",
    "o": [
     "will",
     "is going to",
     "would",
     "was going to"
    ],
    "a": 1,
    "e": "(b) is be going to for evidence you can see. \"will\" is for a decision made now, and the other two are past forms."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The phone is ringing. I ___ answer it.",
    "o": [
     "am going to",
     "will",
     "would",
     "have"
    ],
    "a": 1,
    "e": "(b) is will for a decision made at the moment of speaking. \"am going to\" suits a plan made earlier, and the others do not fit."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Which form is used for fixed arrangements?",
    "o": [
     "will + base verb",
     "be going to",
     "present continuous",
     "past simple"
    ],
    "a": 2,
    "e": "(c) is the form the rule gives for fixed arrangements. The others cover decisions, plans with evidence, and the past."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "I ............. answer any questions till I read the passage well.",
    "o": [
     "am not",
     "had not",
     "won't",
     "haven't"
    ],
    "a": 2,
    "e": "الإجابة الصحيحة: «won't». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "We ___ dinner with friends on Friday. It is already arranged.",
    "o": [
     "will have",
     "are having",
     "had",
     "have had"
    ],
    "a": 1,
    "e": "(b) is the present continuous for a fixed arrangement. The others are a decision, a past action and a present perfect."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "I think our team ___ win the cup.",
    "o": [
     "is going to",
     "will",
     "are winning",
     "won"
    ],
    "a": 1,
    "e": "(b) is will for a prediction with \"I think\". \"is going to\" needs evidence, and the other two describe now or the past."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write one sentence with \"will\" for a decision made now and one with \"going to\" for a plan.",
    "model": "The phone is ringing. I will answer it. / I am going to visit my grandmother on Friday.",
    "guide": [
     "will for a decision made now (1)",
     "going to for a plan (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"She is going to studies medicine.\"",
    "model": "She is going to study medicine. (the base verb follows going to)",
    "guide": [
     "names the verb form after going to (1)",
     "gives the correction (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence uses \"going to\" correctly?",
    "o": [
     "She is going to study medicine next year.",
     "She is going to studies medicine next year.",
     "She going to study medicine.",
     "She is go to study medicine."
    ],
    "a": 0,
    "e": "(a) has be + going to + base verb for a plan. The others break the form or drop the verb \"be\"."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences about next week: a prediction, a plan and a fixed arrangement.",
    "model": "I think it will be hot. I am going to finish my project. I am meeting my teacher on Sunday.",
    "guide": [
     "a prediction with will (0.5)",
     "a plan with going to (0.5)",
     "a fixed arrangement in the present continuous (1)"
    ]
   }
  ]
 },
 {
  "id": "gf10",
  "name": "Past perfect",
  "sec": "الأزمنة",
  "source": "ref",
  "srcNote": "قاعدة en:past-perfect من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Past perfect: had + past participle for the earlier of two past actions (When I arrived, the train had left)."
   },
   {
    "t": "p",
    "x": "بالعربي: الماضي التام had + التصريف الثالث للفعل الأسبق من بين فعلين في الماضي."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "When I arrived, the train had left.",
      "ar": "القاعدة: القطر ساب قبل ما أوصل"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "When I arrived, the train ___.",
    "o": [
     "left",
     "had left",
     "leaves",
     "was leaving"
    ],
    "a": 1,
    "e": "(b) is had + past participle for the earlier action. \"left\" would put both actions at the same time, and the others are present forms."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The past perfect is formed with:",
    "o": [
     "have/has + past participle",
     "had + past participle",
     "was/were + -ing",
     "did + base verb"
    ],
    "a": 1,
    "e": "(b) is the form in the rule. The others are the present perfect, the past continuous and the past simple question form."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "She ___ the film before we arrived.",
    "o": [
     "watched",
     "had watched",
     "watches",
     "is watching"
    ],
    "a": 1,
    "e": "(b) shows the earlier of the two past actions. The others are a simultaneous past action or present forms."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "They had finished the work before the manager ___.",
    "o": [
     "arrives",
     "arrived",
     "had arrived",
     "is arriving"
    ],
    "a": 1,
    "e": "(b) is the later action in the past simple. \"had arrived\" would make the manager earlier than the work, and the others are present forms."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct sentence:",
    "o": [
     "He had went home before I called.",
     "He had gone home before I called.",
     "He has went home before I called.",
     "He had go home before I called."
    ],
    "a": 1,
    "e": "(b) uses had + the past participle \"gone\". The others use the wrong participle or the wrong auxiliary."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "What ............. before she corrected the mistake?",
    "o": [
     "is she doing",
     "will she do",
     "does she do",
     "had she done"
    ],
    "a": 3,
    "e": "الإجابة الصحيحة: «had she done». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Join the two actions with the past perfect: \"I arrived at the station. The train left.\"",
    "model": "When I arrived at the station, the train had left.",
    "guide": [
     "had + past participle for the earlier action (1)",
     "correct order of the two actions (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"She had went home before I called.\"",
    "model": "She had gone home before I called. (the past participle of go is gone)",
    "guide": [
     "names the wrong participle (1)",
     "gives gone (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which pair of actions does the past perfect order?",
    "o": [
     "I ate, then I slept.",
     "I had eaten before I slept.",
     "I am eating and sleeping.",
     "I will eat and sleep."
    ],
    "a": 1,
    "e": "(b) marks the eating as earlier than the sleeping. The others are a simple sequence, a present action, or a future one."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences with the past perfect, one with \"before\" and one with \"after\".",
    "model": "He had finished the report before the meeting started. / After she had eaten, she went out.",
    "guide": [
     "two correct past perfect sentences (1)",
     "the earlier action is marked correctly (1)"
    ]
   }
  ]
 },
 {
  "id": "gf11",
  "name": "Prepositions of time, place, movement",
  "sec": "بناء الجملة",
  "source": "ref",
  "srcNote": "قاعدة en:prepositions من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "A preposition links a noun to the sentence: time (at 5, on Monday, in May) and place (at, in, on)."
   },
   {
    "t": "p",
    "x": "بالعربي: حرف الجر بيربط الاسم بالجملة: للوقت (at 5, on Monday, in May) وللمكان (at, in, on)."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "at 5 o'clock / on Monday / in May",
      "ar": "at للساعة، on لليوم، in للشهر"
     },
     {
      "en": "at the door / in the room / on the table",
      "ar": "at لنقطة، in لمكان مغلق، on لسطح"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The meeting starts ___ 5 o'clock.",
    "o": [
     "in",
     "on",
     "at",
     "for"
    ],
    "a": 2,
    "e": "(c) is at before a clock time. \"on\" is for days, \"in\" for months and longer periods, and \"for\" for a length of time."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "My birthday is ___ Monday.",
    "o": [
     "in",
     "on",
     "at",
     "by"
    ],
    "a": 1,
    "e": "(b) is on before a day. \"at\" is for a clock time, \"in\" for months and years, and \"by\" means not later than."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "We travel to Alexandria ___ July.",
    "o": [
     "on",
     "at",
     "in",
     "to"
    ],
    "a": 2,
    "e": "(c) is in before a month. \"on\" is for days, \"at\" for clock times, and \"to\" shows direction."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "The book is ___ the table.",
    "o": [
     "in",
     "on",
     "at",
     "of"
    ],
    "a": 1,
    "e": "(b) is on for a surface. \"in\" needs an enclosed space, \"at\" a point, and \"of\" shows belonging."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "She is waiting ___ the door.",
    "o": [
     "on",
     "in",
     "at",
     "for"
    ],
    "a": 2,
    "e": "(c) is at for a point or position. \"on\" needs a surface, \"in\" an enclosed space, and \"for\" a length of time or a purpose."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "We should show respect ___ the elderly.",
    "o": [
     "with",
     "on",
     "for",
     "in"
    ],
    "a": 2,
    "e": "الإجابة الصحيحة: «for». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Abu Zayd al-HilaIi was born ___ the Hilali tribe.",
    "o": [
     "into",
     "for",
     "about",
     "in"
    ],
    "a": 0,
    "e": "الإجابة الصحيحة: «into». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "The population of London is expected to increase ___ 10% next year.",
    "o": [
     "by",
     "for",
     "at",
     "to"
    ],
    "a": 0,
    "e": "الإجابة الصحيحة: «by». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences using \"at\", \"on\" and \"in\" for time.",
    "model": "The lesson starts at nine. We have a test on Sunday. We travel in July.",
    "guide": [
     "at with a clock time (0.5)",
     "on with a day (0.5)",
     "in with a month or longer period (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"We met in Monday at the morning.\"",
    "model": "We met on Monday in the morning. (on for a day, in for a part of the day)",
    "guide": [
     "fixes on with the day (1)",
     "fixes in with the morning (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence uses the prepositions correctly?",
    "o": [
     "We met in Monday at the morning.",
     "We met on Monday in the morning.",
     "We met at Monday on the morning.",
     "We met on Monday at the morning."
    ],
    "a": 1,
    "e": "(b) uses on for a day and in for a part of the day. The others swap the two."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Describe where three things are in your room using three different prepositions of place.",
    "model": "The book is on the desk. The bag is in the cupboard. The chair is at the window.",
    "guide": [
     "three sentences (1)",
     "three correct prepositions of place (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Choose the right preposition: \"The meeting is ___ Friday ___ 9 a.m. ___ the first floor.\"",
    "model": "The meeting is on Friday at 9 a.m. on the first floor.",
    "guide": [
     "on for days and at for clock times (1)",
     "on for floors and surfaces (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences with prepositions of movement: one with \"into\" and one with \"across\".",
    "model": "She walked into the office. / He swam across the river.",
    "guide": [
     "into shows movement to the inside of a place (1)",
     "across shows movement from one side to the other (1)"
    ]
   }
  ]
 },
 {
  "id": "gf12",
  "name": "Modal verbs",
  "sec": "بناء الجملة",
  "source": "ref",
  "srcNote": "قاعدة en:modals من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Modals (can, must, should, may) are followed by the base verb and never take -s. They express ability, obligation, advice and possibility."
   },
   {
    "t": "p",
    "x": "بالعربي: الأفعال الناقصة (can, must, should, may) بييجي بعدها الفعل الأصلي ومابتاخدش s، وبتعبّر عن القدرة والوجوب والنصيحة والاحتمال."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "She can swim.",
      "ar": "قدرة"
     },
     {
      "en": "You should rest.",
      "ar": "نصيحة"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "She ___ swim very well.",
    "o": [
     "cans",
     "can",
     "can to",
     "is can"
    ],
    "a": 1,
    "e": "(b) is the modal without -s. \"cans\" adds an ending modals never take, \"can to\" adds a particle, and (d) adds a verb \"be\"."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "You ___ see a doctor.",
    "o": [
     "should",
     "shoulds",
     "should to",
     "are should"
    ],
    "a": 0,
    "e": "(a) is the modal for advice followed by the base verb. The others add an ending, a particle or a verb \"be\"."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Which modal expresses obligation?",
    "o": [
     "can",
     "must",
     "may",
     "could"
    ],
    "a": 1,
    "e": "(b) is must for obligation. \"can\" and \"could\" are ability and possibility, and \"may\" is possibility or permission."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Before she enters the hospital, she ............. wear her face mask.",
    "o": [
     "was to",
     "had to",
     "has got",
     "has to"
    ],
    "a": 3,
    "e": "الإجابة الصحيحة: «has to». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "He ___ be at home; his car is outside.",
    "o": [
     "must",
     "must to",
     "musts",
     "is must"
    ],
    "a": 0,
    "e": "(a) is must for a strong deduction. The others break the modal form."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct sentence:",
    "o": [
     "They may to arrive late.",
     "They may arriving late.",
     "They may arrive late.",
     "They mays arrive late."
    ],
    "a": 2,
    "e": "(c) has may + base verb. The others add \"to\", use -ing, or add -s to the modal."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences: one with \"can\" for ability and one with \"should\" for advice.",
    "model": "She can speak three languages. / You should sleep early before the exam.",
    "guide": [
     "can + base verb (1)",
     "should + base verb (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence: \"He cans swim very well.\"",
    "model": "He can swim very well. (modals never take -s)",
    "guide": [
     "names the -s on the modal (1)",
     "gives the correction (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence uses a modal for possibility?",
    "o": [
     "You must stop now.",
     "She can drive.",
     "It may rain tomorrow.",
     "You should sleep early."
    ],
    "a": 2,
    "e": "(c) is may for possibility. The others give obligation, ability and advice."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences with three different modals, one for obligation, one for advice and one for possibility.",
    "model": "You must wear a seat belt. You should revise every day. It may rain tonight.",
    "guide": [
     "must for obligation (0.5)",
     "should for advice (0.5)",
     "may for possibility (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences: one with \"must\" for obligation and one with \"must not\" for prohibition.",
    "model": "You must wear a seat belt. / You must not park here.",
    "guide": [
     "must + base verb for obligation (1)",
     "must not means it is forbidden, not that it is not necessary (1)"
    ]
   }
  ]
 },
 {
  "id": "gf13",
  "name": "Questions and question tags",
  "sec": "بناء الجملة",
  "source": "ref",
  "srcNote": "قاعدة en:questions من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Questions: auxiliary + subject + verb (Do you like tea?). With who/what as subject, no auxiliary is needed (Who called?)."
   },
   {
    "t": "p",
    "x": "بالعربي: السؤال: فعل مساعد + فاعل + فعل (Do you like tea?). ولما who/what تكون هي الفاعل، مفيش فعل مساعد (Who called?)."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "Do you like tea?",
      "ar": "مساعد + فاعل + فعل"
     },
     {
      "en": "Who called?",
      "ar": "who فاعل: من غير مساعد"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct question:",
    "o": [
     "Do you like tea?",
     "You do like tea?",
     "Like you tea?",
     "Do you likes tea?"
    ],
    "a": 0,
    "e": "(a) has auxiliary + subject + base verb. The others break the order or keep the -s after \"do\"."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "___ she live in Cairo?",
    "o": [
     "Do",
     "Does",
     "Is",
     "Are"
    ],
    "a": 1,
    "e": "(b) is does with \"she\". \"Do\" needs a plural or I/you, and \"is/are\" need an -ing form or an adjective."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "___ called you last night?",
    "o": [
     "Who did",
     "Who",
     "Who does",
     "Whom did"
    ],
    "a": 1,
    "e": "(b) needs no auxiliary because \"who\" is the subject. The others add an auxiliary the rule does not allow here."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Amira works as a nurse, ............. she?",
    "o": [
     "isn't",
     "doesn't",
     "is",
     "does"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «doesn't». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct question:",
    "o": [
     "Where you are going?",
     "Where are you going?",
     "Where going you are?",
     "Where do you going?"
    ],
    "a": 1,
    "e": "(b) has auxiliary + subject + verb. The others break the order or mix \"do\" with -ing."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "___ they finished the work?",
    "o": [
     "Have",
     "Has",
     "Do",
     "Is"
    ],
    "a": 0,
    "e": "(a) is have with \"they\". \"Has\" belongs to he/she/it, \"Do\" cannot take a past participle, and \"Is\" needs -ing."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write three questions about a friend's daily routine.",
    "model": "Do you wake up early? Does your brother go to school with you? Where do you study?",
    "guide": [
     "three questions (1)",
     "auxiliary + subject + verb in each (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write a question with \"who\" as the subject of the verb.",
    "model": "Who called you last night? (no auxiliary is needed)",
    "guide": [
     "who is the subject (1)",
     "no auxiliary (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which question asks about the subject?",
    "o": [
     "Who did you meet?",
     "Who met you?",
     "Did who meet you?",
     "Whom did you meet?"
    ],
    "a": 1,
    "e": "(b) has who as the subject, so no auxiliary is used. The others put who in the object position."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Correct the question: \"Where you are going?\"",
    "model": "Where are you going? (auxiliary before the subject)",
    "guide": [
     "names the word order fault (1)",
     "gives the correction (1)"
    ]
   }
  ]
 },
 {
  "id": "gf14",
  "name": "Linking words and conjunctions",
  "sec": "بناء الجملة",
  "source": "ref",
  "srcNote": "قاعدة en:conjunctions من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Conjunctions join clauses: and (add), but (contrast), because (reason), so (result), although (concession)."
   },
   {
    "t": "p",
    "x": "بالعربي: أدوات الربط بتوصل الجمل: and للإضافة، but للتعارض، because للسبب، so للنتيجة، although للتنازل."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "He was tired, so he went to bed.",
      "ar": "so للنتيجة"
     },
     {
      "en": "Although it rained, we went out.",
      "ar": "although للتنازل"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "It was raining, ___ we stayed at home.",
    "o": [
     "but",
     "so",
     "because",
     "although"
    ],
    "a": 1,
    "e": "(b) is so before a result. \"but\" needs a contrast, \"because\" gives a reason, and \"although\" introduces a concession."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "I stayed at home ___ it was raining.",
    "o": [
     "so",
     "but",
     "because",
     "and"
    ],
    "a": 2,
    "e": "(c) is because before a reason. \"so\" would reverse the logic, \"but\" needs a contrast, and \"and\" only adds."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "He is young ___ very experienced.",
    "o": [
     "and",
     "but",
     "so",
     "because"
    ],
    "a": 1,
    "e": "(b) is but for a contrast. \"and\" would add instead of contrast, \"so\" shows a result, and \"because\" a reason."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "___ it was late, she kept working.",
    "o": [
     "So",
     "Because",
     "Although",
     "And"
    ],
    "a": 2,
    "e": "(c) is although for a concession. \"So\" and \"because\" would change the relation, and \"and\" does not fit the meaning."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "She studied hard ___ she passed the exam.",
    "o": [
     "although",
     "but",
     "and",
     "so"
    ],
    "a": 3,
    "e": "(d) is so before a result. \"although\" would need a contrast, \"but\" a contrast, and \"and\" only adds."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Nada studies science, ___ her friend studies art.",
    "o": [
     "when",
     "what",
     "where",
     "while"
    ],
    "a": 3,
    "e": "الإجابة الصحيحة: «while». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Join the two sentences twice: once with \"because\" and once with \"so\": \"It was raining. We stayed at home.\"",
    "model": "We stayed at home because it was raining. / It was raining, so we stayed at home.",
    "guide": [
     "because before the reason (1)",
     "so before the result (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Join the two sentences with \"although\": \"It was late. She kept working.\"",
    "model": "Although it was late, she kept working.",
    "guide": [
     "although introduces the concession (1)",
     "both clauses are complete (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence joins the clauses correctly?",
    "o": [
     "Although he was tired, he finished the work.",
     "Because he was tired, he finished the work.",
     "So he was tired, he finished the work.",
     "But he was tired, he finished the work."
    ],
    "a": 0,
    "e": "(a) uses although for the concession. The others give a wrong relation: reason, result or contrast."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences about school using \"and\", \"but\" and \"because\".",
    "model": "I like science and maths. I enjoy English but I find history difficult. I study every day because I want good marks.",
    "guide": [
     "three sentences (1)",
     "each conjunction used with its correct meaning (1)"
    ]
   }
  ]
 },
 {
  "id": "gf15",
  "name": "Passive voice",
  "sec": "الجمل المركبة",
  "source": "ref",
  "srcNote": "قاعدة en:passive من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Passive: be + past participle (The door was opened). Use it when the action matters more than who did it. المبني للمجهول."
   },
   {
    "t": "p",
    "x": "بالعربي: المبني للمجهول: be + التصريف الثالث (The door was opened). بنستخدمه لما الفعل يهم أكتر من اللي عمله."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "The door was opened.",
      "ar": "be + التصريف الثالث"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The letter ___ yesterday.",
    "o": [
     "sent",
     "was sent",
     "is send",
     "sending"
    ],
    "a": 1,
    "e": "(b) is was + past participle. \"sent\" has no \"be\", \"is send\" uses the base form, and \"sending\" needs a helping verb."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The passive is formed with:",
    "o": [
     "be + past participle",
     "have + past participle",
     "do + base verb",
     "will + -ing"
    ],
    "a": 0,
    "e": "(a) is the form in the rule. The others are the present perfect, the question form and an impossible future form."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "These houses ___ in 1990.",
    "o": [
     "built",
     "were built",
     "are build",
     "building"
    ],
    "a": 1,
    "e": "(b) is were + past participle for a plural subject in the past. The others lack \"be\" or use the wrong verb form."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct passive sentence:",
    "o": [
     "The window broke by the boy.",
     "The window was broken by the boy.",
     "The window is broke by the boy.",
     "The window breaking by the boy."
    ],
    "a": 1,
    "e": "(b) has was + past participle. The others use the active form or an impossible form of \"be\"."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "The results ___ tomorrow.",
    "o": [
     "will announce",
     "will be announced",
     "are announce",
     "announced"
    ],
    "a": 1,
    "e": "(b) is will be + past participle. The others are active forms or lack \"be\"."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "The Olympic Games are ___ every four years.",
    "o": [
     "created",
     "made",
     "held",
     "built"
    ],
    "a": 2,
    "e": "الإجابة الصحيحة: «held». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Your car was thought to ............. by a fortune.",
    "o": [
     "have bought",
     "bought",
     "have been bought",
     "buy"
    ],
    "a": 2,
    "e": "الإجابة الصحيحة: «have been bought». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "After Ahmed has filled in the application form, he will ............. .",
    "o": [
     "be interviewed",
     "be interviewing",
     "have interviewed",
     "interview"
    ],
    "a": 0,
    "e": "الإجابة الصحيحة: «be interviewed». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Change to the passive: \"The workers built the bridge in 1990.\"",
    "model": "The bridge was built in 1990.",
    "guide": [
     "was + past participle (1)",
     "the object becomes the subject (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write two passive sentences in the past simple.",
    "model": "The letter was sent yesterday. The rooms were cleaned in the morning.",
    "guide": [
     "was + past participle (1)",
     "were + past participle (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Why is the passive a good choice in \"The bridge was built in 1930\"?",
    "o": [
     "because the builder is unknown or unimportant",
     "because the sentence is about the past",
     "because \"built\" is irregular",
     "because the bridge is plural"
    ],
    "a": 0,
    "e": "(a) matches the rule: the action matters more than who did it. The other reasons do not explain the passive."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Correct the sentence and say why the passive suits it: \"The window broke by the boy.\"",
    "model": "The window was broken by the boy. The passive is used because the action matters more than the doer, and \"be\" is needed before the past participle.",
    "guide": [
     "corrects the sentence (1)",
     "explains the passive use (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Change to the passive and say in one phrase why the passive fits: \"Someone stole my bike yesterday.\"",
    "model": "My bike was stolen yesterday. The passive fits because the doer is unknown.",
    "guide": [
     "was + past participle: was stolen (1)",
     "reason given: the doer is unknown or unimportant (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Turn into the passive: \"They clean the rooms every day.\" and \"She will finish the report.\"",
    "model": "The rooms are cleaned every day. / The report will be finished.",
    "guide": [
     "are + past participle for the present passive (1)",
     "will be + past participle for the future passive (1)"
    ]
   }
  ]
 },
 {
  "id": "gf16",
  "name": "Reported speech",
  "sec": "الجمل المركبة",
  "source": "ref",
  "srcNote": "قاعدة en:reported-speech من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Reported speech: shift the tense back and change pronouns and time words (She said, \"I am tired\" becomes She said she was tired)."
   },
   {
    "t": "p",
    "x": "بالعربي: الكلام غير المباشر: الزمن بيرجع خطوة، والضمائر وكلمات الوقت بتتغير (She said, \"I am tired\" تبقى She said she was tired)."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "She said she was tired.",
      "ar": "من \"I am tired\""
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "She said, \"I am tired.\" → She said she ___ tired.",
    "o": [
     "is",
     "was",
     "were",
     "be"
    ],
    "a": 1,
    "e": "(b) shifts the present to the past. \"is\" keeps the direct tense, \"were\" does not agree with she, and \"be\" is not a finite form."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "He said, \"I will call you.\" → He said he ___ call me.",
    "o": [
     "will",
     "would",
     "can",
     "did"
    ],
    "a": 1,
    "e": "(b) shifts will to would. \"will\" keeps the direct form, and the other two change the meaning."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "In reported speech the pronoun \"I\" changes according to:",
    "o": [
     "the speaker",
     "the person being reported",
     "the listener only",
     "nothing"
    ],
    "a": 1,
    "e": "(b) is who the report is about. The others ignore the rule that pronouns change with the person reported."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "They said, \"We are working now.\" → They said they ___ working then.",
    "o": [
     "are",
     "were",
     "have been",
     "will be"
    ],
    "a": 1,
    "e": "(b) shifts both the tense and the time word. \"are\" keeps the present, and the other two change the time reference."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "She said, \"I saw him yesterday.\" → She said she ___ him the day before.",
    "o": [
     "saw",
     "had seen",
     "sees",
     "has seen"
    ],
    "a": 1,
    "e": "(b) shifts the past simple back to the past perfect, matching \"the day before\". The others keep or move the tense wrongly."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "My teacher asked me where .............",
    "o": [
     "is my book?",
     "my book was.",
     "your book is.",
     "was your book?"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «my book was.». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Report this sentence: He said, \"I am busy today.\"",
    "model": "He said he was busy that day.",
    "guide": [
     "the tense shifts back (1)",
     "the time word changes (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Report this sentence: She said, \"I will help you.\"",
    "model": "She said she would help me.",
    "guide": [
     "will becomes would (1)",
     "the pronoun changes (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which change is correct in reported speech?",
    "o": [
     "now → then",
     "now → today",
     "today → tomorrow",
     "yesterday → next week"
    ],
    "a": 0,
    "e": "(a) is the time shift the rule describes. The others move the time to the wrong point."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Report this sentence and explain the two changes: They said, \"We saw him yesterday.\"",
    "model": "They said they had seen him the day before. The past simple becomes the past perfect, and yesterday becomes the day before.",
    "guide": [
     "correct report (1)",
     "names both changes (1)"
    ]
   }
  ]
 },
 {
  "id": "gf17",
  "name": "Relative clauses",
  "sec": "الجمل المركبة",
  "source": "ref",
  "srcNote": "قاعدة en:relative-clauses من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Relative clauses add information: who for people, which for things, whose for possession, where for places."
   },
   {
    "t": "p",
    "x": "بالعربي: جمل الوصل بتضيف معلومة: who للأشخاص، which للأشياء، whose للملكية، where للأماكن."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "The man who called you is my uncle.",
      "ar": "who للشخص"
     },
     {
      "en": "The book which I read was useful.",
      "ar": "which للشيء"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The man ___ called you is my uncle.",
    "o": [
     "which",
     "who",
     "whose",
     "where"
    ],
    "a": 1,
    "e": "(b) is who for a person. \"which\" is for things, \"whose\" for possession, and \"where\" for places."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The book ___ I read was useful.",
    "o": [
     "who",
     "which",
     "whose",
     "where"
    ],
    "a": 1,
    "e": "(b) is which for a thing. The others are for people, possession and places."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The girl ___ bag was lost is crying.",
    "o": [
     "who",
     "which",
     "whose",
     "where"
    ],
    "a": 2,
    "e": "(c) is whose for possession. The others do not show that the bag belongs to her."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "This is the school ___ my father studied.",
    "o": [
     "which",
     "who",
     "whose",
     "where"
    ],
    "a": 3,
    "e": "(d) is where for a place. The others are for things, people and possession."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct sentence:",
    "o": [
     "The car who is red is mine.",
     "The car which is red is mine.",
     "The car whose is red is mine.",
     "The car where is red is mine."
    ],
    "a": 1,
    "e": "(b) uses which for a thing. The others use a relative word that does not fit a car."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "I like reading Shakespeare's plays. This means I like reading plays............. .",
    "o": [
     "which Shakespeare writes",
     "which written about Shakespeare",
     "written by Shakespeare",
     "are written by Shakespeare"
    ],
    "a": 2,
    "e": "الإجابة الصحيحة: «written by Shakespeare». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Join the two sentences with a relative clause: \"The man is my uncle. He called you.\"",
    "model": "The man who called you is my uncle.",
    "guide": [
     "uses who for a person (1)",
     "one correct sentence (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Join the two sentences with \"which\": \"I read a book. It was very useful.\"",
    "model": "I read a book which was very useful.",
    "guide": [
     "uses which for a thing (1)",
     "one correct sentence (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence adds information with a relative clause?",
    "o": [
     "The teacher is very kind.",
     "The teacher who teaches us is very kind.",
     "The teacher is very kind and teaches us.",
     "The teacher teaches us kindly."
    ],
    "a": 1,
    "e": "(b) uses who to add information about the teacher. The others are simple sentences or use another structure."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences: one with \"whose\", one with \"where\" and one with \"who\".",
    "model": "The student whose bag was lost is here. This is the school where I studied. The doctor who treated me was kind.",
    "guide": [
     "whose for possession (0.5)",
     "where for a place (0.5)",
     "who for a person (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Correct the relative word: \"The book who I read was useful.\" and \"This is the city which I was born.\"",
    "model": "The book which I read was useful. / This is the city where I was born.",
    "guide": [
     "which for things, not who (1)",
     "where for places, not which (1)"
    ]
   }
  ]
 },
 {
  "id": "gf18",
  "name": "Gerund and infinitive",
  "sec": "الجمل المركبة",
  "source": "ref",
  "srcNote": "قاعدة en:gerund-infinitive من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Some verbs take -ing (enjoy, avoid, finish), others take to + verb (want, decide, hope). Prepositions take the -ing form."
   },
   {
    "t": "p",
    "x": "بالعربي: أفعال بتاخد ing (enjoy, avoid, finish) وأفعال بتاخد to + الفعل (want, decide, hope)، وحروف الجر بييجي بعدها ing."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "She enjoys reading.",
      "ar": "enjoy + ing"
     },
     {
      "en": "He decided to leave.",
      "ar": "decide + to"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "She enjoys ___.",
    "o": [
     "read",
     "to read",
     "reading",
     "reads"
    ],
    "a": 2,
    "e": "(c) is the -ing form after \"enjoy\". The others are the base form, the infinitive and a finite form."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "He decided ___ the job.",
    "o": [
     "taking",
     "to take",
     "take",
     "took"
    ],
    "a": 1,
    "e": "(b) is to + verb after \"decide\". The others are the -ing form, the base verb and the past."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Which verb takes the -ing form?",
    "o": [
     "want",
     "avoid",
     "decide",
     "hope"
    ],
    "a": 1,
    "e": "(b) is one of the -ing verbs the rule lists. The other three take to + verb."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "They finished ___ the report.",
    "o": [
     "to write",
     "writing",
     "write",
     "wrote"
    ],
    "a": 1,
    "e": "(b) is the -ing form after \"finish\". The others are the infinitive, the base form and the past."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "She is good at ___.",
    "o": [
     "paint",
     "to paint",
     "painting",
     "painted"
    ],
    "a": 2,
    "e": "(c) is the -ing form after a preposition. The others do not follow a preposition."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "We went ___ last summer.",
    "o": [
     "snorkel",
     "snorkeled",
     "snorkeling",
     "snorkels"
    ],
    "a": 2,
    "e": "الإجابة الصحيحة: «snorkeling». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences: one with \"enjoy + -ing\" and one with \"want + to\".",
    "model": "I enjoy reading stories. / I want to improve my English.",
    "guide": [
     "enjoy + -ing (1)",
     "want + to + base verb (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Complete with the correct form and say why: \"She is good at (draw).\"",
    "model": "She is good at drawing. A preposition is followed by the -ing form.",
    "guide": [
     "correct form (1)",
     "names the preposition rule (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence is correct?",
    "o": [
     "I hope seeing you soon.",
     "I hope to see you soon.",
     "I hope see you soon.",
     "I hope saw you soon."
    ],
    "a": 1,
    "e": "(b) uses to + verb after \"hope\". The others use the -ing form, the base verb or the past with \"hope\"."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences using three verbs from the -ing group and three from the to + verb group.",
    "model": "I avoid eating late. She finished writing the report. He suggested going early. / They decided to travel. We hope to see you. I want to learn.",
    "guide": [
     "three -ing verbs used correctly (1)",
     "three to + verb verbs used correctly (1)"
    ]
   }
  ]
 },
 {
  "id": "gf19",
  "name": "Phrasal verbs",
  "sec": "الكلمات والتصحيح",
  "source": "ref",
  "srcNote": "قاعدة en:phrasal-verbs من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "A phrasal verb is verb + particle with its own meaning (give up = stop, look after = take care of). Learn each as one unit."
   },
   {
    "t": "p",
    "x": "بالعربي: الفعل المركّب = فعل + حرف/ظرف وله معنى خاص (give up = يبطل، look after = يعتني). بيتعلم كوحدة واحدة."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "give up = stop",
      "ar": "معنى خاص"
     },
     {
      "en": "look after = take care of",
      "ar": "معنى خاص"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "\"Give up\" means:",
    "o": [
     "start",
     "stop",
     "continue",
     "repeat"
    ],
    "a": 1,
    "e": "(b) is the meaning the rule gives. The others are the opposite or unrelated meanings."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "\"Look after\" means:",
    "o": [
     "take care of",
     "look at",
     "search for",
     "wait for"
    ],
    "a": 0,
    "e": "(a) is the meaning in the rule. The others use the separate words instead of the phrasal meaning."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "A phrasal verb is:",
    "o": [
     "a verb with a particle and its own meaning",
     "two adjectives",
     "a noun and a preposition",
     "any long verb"
    ],
    "a": 0,
    "e": "(a) is the definition in the rule. The others describe other kinds of words."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "When has the moon come ............. ?",
    "o": [
     "at",
     "up",
     "on",
     "in"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «up». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "A brilliant worker has..................... a great idea for increasing the factory productivity.",
    "o": [
     "got out of",
     "run away from",
     "kept away from",
     "come up with"
    ],
    "a": 3,
    "e": "الإجابة الصحيحة: «come up with». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "He ___ smoking last year.",
    "o": [
     "gave up",
     "gave",
     "up gave",
     "give up"
    ],
    "a": 0,
    "e": "(a) keeps the verb and the particle together in the past. The others split the pair or use the wrong tense."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "She ___ her little brother when her mother is out.",
    "o": [
     "looks",
     "looks after",
     "after looks",
     "look after"
    ],
    "a": 1,
    "e": "(b) is the phrasal verb with -s for she. The others drop the particle, split it, or use the wrong form."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Nada’s opinion turned ___ to be right.",
    "o": [
     "out",
     "on",
     "in",
     "off"
    ],
    "a": 0,
    "e": "الإجابة الصحيحة: «out». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences with \"give up\" and \"look after\".",
    "model": "He gave up smoking last year. / She looks after her little brother.",
    "guide": [
     "give up with its meaning (1)",
     "look after with its meaning (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Explain in one sentence what a phrasal verb is, with one example.",
    "model": "A phrasal verb is a verb plus a particle with its own meaning, like give up, which means stop.",
    "guide": [
     "defines verb + particle (1)",
     "gives an example with its meaning (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which sentence uses a phrasal verb correctly?",
    "o": [
     "They put off the meeting until Monday.",
     "They put the meeting off until Monday and it was put.",
     "They off put the meeting.",
     "They put off meeting until Monday off."
    ],
    "a": 0,
    "e": "(a) keeps the phrasal verb \"put off\" with its meaning (postpone). The others split it wrongly or repeat the particle."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write three sentences with three phrasal verbs from the rule.",
    "model": "They gave up the plan. She looks after her grandmother. He put off the meeting until Monday.",
    "guide": [
     "three phrasal verbs (1)",
     "each used with its correct meaning (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "What does \"turn down\" mean in \"He turned down the offer\"? Write the meaning, then write a sentence with \"find out\".",
    "model": "Turn down means refuse. / I found out the answer from the book.",
    "guide": [
     "turn down explained as refuse, not accept (1)",
     "find out used to mean discover (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write two sentences that show the difference between \"give up\" and \"give back\".",
    "model": "He gave up sugar last year. / Please give back my pen.",
    "guide": [
     "give up used to mean stop (1)",
     "give back used to mean return (1)"
    ]
   }
  ]
 },
 {
  "id": "gf20",
  "name": "Word formation (prefix, suffix)",
  "sec": "الكلمات والتصحيح",
  "source": "ref",
  "srcNote": "قاعدة en:word-formation من مرجع المنصة، والتمارين مكتوبة على نفس القاعدة",
  "blocks": [
   {
    "t": "p",
    "x": "Word formation: add prefixes and suffixes to change meaning or word class (happy: unhappy, happiness, happily)."
   },
   {
    "t": "p",
    "x": "بالعربي: تكوين الكلمة: بنضيف سابقة أو لاحقة عشان نغيّر المعنى أو نوع الكلمة (happy: unhappy, happiness, happily)."
   },
   {
    "t": "ex",
    "x": [
     {
      "en": "unhappy / happiness / happily",
      "ar": "من happy"
     }
    ]
   }
  ],
  "qs": [
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "The opposite of \"happy\" is:",
    "o": [
     "happily",
     "happiness",
     "unhappy",
     "happier"
    ],
    "a": 2,
    "e": "(c) uses the prefix un- to reverse the meaning. The others change the word class or the degree, not the meaning."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Which word is a noun formed from \"happy\"?",
    "o": [
     "happily",
     "happiness",
     "unhappy",
     "happier"
    ],
    "a": 1,
    "e": "(b) is the noun with the suffix -ness. The others are an adverb, a negative adjective and a comparative."
   },
   {
    "lv": 1,
    "type": "mcq",
    "marks": 1,
    "q": "Which word is an adverb?",
    "o": [
     "happiness",
     "unhappy",
     "happily",
     "happy"
    ],
    "a": 2,
    "e": "(c) is the adverb with -ly. The others are a noun, a negative adjective and an adjective."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Choose the correct form: She spoke ___ .",
    "o": [
     "happy",
     "happiness",
     "happily",
     "unhappy"
    ],
    "a": 2,
    "e": "(c) is the adverb that describes how she spoke. The others are an adjective, a noun and a negative adjective."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Which prefix makes \"possible\" negative?",
    "o": [
     "un-",
     "im-",
     "dis-",
     "re-"
    ],
    "a": 1,
    "e": "(b) gives \"impossible\". \"un-\" does not fit this word, \"dis-\" changes another kind of meaning, and \"re-\" means again."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "“My uncle is very generous and often gives me presents.” To form the noun from the adjective “generous”, we add the suffix “ ___ ”.",
    "o": [
     "-ness",
     "-ity",
     "-ation",
     "-ion"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «-ity». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "A treasure hunt is more than just a game—it helps students think ___ .",
    "o": [
     "creatively",
     "create",
     "creative",
     "creation"
    ],
    "a": 0,
    "e": "الإجابة الصحيحة: «creatively». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "mcq",
    "marks": 1,
    "q": "Children must behave politely in the classroom. To change the verb “behave” into a noun, we delete the letter “e” and add the suffix “ ___ ”.",
    "o": [
     "-ation",
     "-ior",
     "-ion",
     "-er"
    ],
    "a": 1,
    "e": "الإجابة الصحيحة: «-ior». السؤال ده من بنك أسئلة المرجع."
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Make a noun, an adjective and an adverb from \"happy\".",
    "model": "happiness (noun), happy/unhappy (adjective), happily (adverb)",
    "guide": [
     "noun with -ness (1)",
     "adverb with -ly (1)"
    ]
   },
   {
    "lv": 2,
    "type": "essay",
    "marks": 2,
    "q": "Add a prefix to make the negative of \"possible\" and use it in a sentence.",
    "model": "impossible: It is impossible to finish this work in one hour.",
    "guide": [
     "correct negative form (1)",
     "correct sentence (1)"
    ]
   },
   {
    "lv": 3,
    "type": "mcq",
    "marks": 1,
    "q": "Which set shows one word family?",
    "o": [
     "happy, happiness, happily",
     "happy, sad, angry",
     "happiness, table, chair",
     "happily, quickly, slowly"
    ],
    "a": 0,
    "e": "(a) shares one root with different suffixes. The others are different words or different families."
   },
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Write the four words of the family of \"care\" and say the word class of each.",
    "model": "care (noun/verb), careful (adjective), carefully (adverb), careless (adjective).",
    "guide": [
     "four forms (1)",
     "word class named for each (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Make an adjective and a noun from \"differ\", then use both in one sentence.",
    "model": "Their opinions are different, but the difference is small.",
    "guide": [
     "different (adjective) and difference (noun) (1)",
     "both used correctly in one sentence (1)"
    ]
   }   ,
   {
    "lv": 3,
    "type": "essay",
    "marks": 2,
    "q": "Make an adjective and an adverb from \"usual\", then use the negative adjective in a sentence.",
    "model": "unusual, unusually. / It is unusual to see snow here in May.",
    "guide": [
     "un- + usual makes the negative adjective unusual (1)",
     "-ly makes the adverb unusually (1)"
    ]
   }
  ]
 }
];
