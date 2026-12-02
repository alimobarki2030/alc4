// ═══════════════════════════════════════
// DATA — BOOK 21 (المستوى الرابع)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 21 instructor text
// (student pages with answers), homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book21';

const LESSON_META={
  l1:{ico:'🏅',title:'Lesson 1 — An Olympic city',sub:'المدن والسكان والرياضة · المقارنة والتفضيل · How + صفة · الكلام المنقول بالماضي التام المستمر'},
  l2:{ico:'🔬',title:'Lesson 2 — In the science lab',sub:'التجارب والمواد · so / such … that · therefore و as a result · الاسم بـ ity · المجهول في المضارع التام'},
  l3:{ico:'⚖️',title:'Lesson 3 — Civilian and military justice',sub:'القضاء والمحاكم · جمل الصفة whose / where / when · It was fun doing · المجهول في الماضي التام'},
  l4:{ico:'🎖️',title:'Lesson 4 — Military authority',sub:'السلطة العسكرية · الصيغة الإلزامية recommend that he go · a book to read · His goal is to …'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  {e:'appetite',a:'شهيّة',em:'🍽️'},
  {e:'athlete',a:'رياضي',em:'🏃'},
  {e:'average',a:'متوسّط / معدّل',em:'📊'},
  {e:'average (v)',a:'يبلغ في المتوسّط',past:'averaged',pa:'بلغ متوسّطه',em:'➗'},
  {e:'brand',a:'علامة تجارية',em:'🏷️'},
  {e:'density',a:'كثافة',em:'🏙️'},
  {e:'desert',a:'صحراء',em:'🏜️'},
  {e:'growth',a:'نموّ',em:'📈'},
  {e:'habit',a:'عادة',em:'🔁'},
  {e:'industry',a:'صناعة',em:'🏭'},
  {e:'model',a:'نموذج / قدوة',em:'🧩'},
  {e:'peak',a:'قمّة / ذروة',em:'🏔️'},
  {e:'population',a:'السكّان',em:'👥'},
  {e:'portion',a:'حصّة / جزء',em:'🍰'},
  {e:'rate',a:'معدّل / سعر',em:'💲'},
  {e:'region',a:'منطقة',em:'🗺️'},
  {e:'sand',a:'رمل',em:'🏖️'},
  {e:'scenery',a:'منظر طبيعي',em:'🏞️'},
  {e:'call off',a:'يلغي',past:'called off',pa:'ألغى',em:'🚫'},
  {e:'conclude',a:'يستنتج / يختتم',past:'concluded',pa:'استنتج',em:'🏁'},
  {e:'contribute',a:'يساهم / يتبرّع',past:'contributed',pa:'ساهم',em:'🤲'},
  {e:'drain',a:'يصرّف (الماء)',past:'drained',pa:'صرّف',em:'🚿'},
  {e:'keep up with',a:'يجاري / يواكب',past:'kept up with',pa:'جارى',em:'🏃‍♂️'},
  {e:'occur',a:'يحدث',past:'occurred',pa:'حدث',em:'⚡'},
  {e:'pick up',a:'يتعلّم (بسرعة) / يلتقط',past:'picked up',pa:'تعلّم',em:'🧠'},
  {e:'populate',a:'يسكن / يعمّر',past:'populated',pa:'سكن',em:'🏘️'},
  {e:'spread',a:'يفرد / ينشر',past:'spread',pa:'فرد',em:'📰'},
  {e:'abnormal',a:'غير طبيعي',em:'⚠️'},
  {e:'normal',a:'طبيعي',em:'✅'},
  {e:'anyway',a:'على أيّ حال',em:'🤷'},
  {e:'approximately',a:'تقريباً',em:'≈'},
  {e:'in that case',a:'في هذه الحالة',em:'➡️'},
  {e:'maximum',a:'الحدّ الأقصى',em:'⬆️'},
  {e:'minimum',a:'الحدّ الأدنى',em:'⬇️'},
  {e:'once again',a:'مرّة أخرى',em:'🔄'},
  {e:'per',a:'لكلّ',em:'➗'},
  {e:'rapid',a:'سريع',em:'⚡'},
  {e:'recent',a:'حديث',em:'🆕'},
],
l2:[
  {e:'content',a:'محتوى',em:'📦'},
  {e:'effect',a:'تأثير / نتيجة',em:'💫'},
  {e:'experiment',a:'تجربة',em:'🧪'},
  {e:'property',a:'خاصّية',em:'🔬'},
  {e:'result',a:'نتيجة',em:'📋'},
  {e:'seal',a:'ختم / غطاء محكم',em:'🔒'},
  {e:'substance',a:'مادّة',em:'⚗️'},
  {e:'absorb',a:'يمتصّ',past:'absorbed',pa:'امتصّ',em:'🧽'},
  {e:'affect',a:'يؤثّر على',past:'affected',pa:'أثّر',em:'🎯'},
  {e:'bend',a:'يثني / ينحني',past:'bent',pa:'انحنى',em:'↪️'},
  {e:'bounce',a:'يرتدّ',past:'bounced',pa:'ارتدّ',em:'🏀'},
  {e:'contain',a:'يحتوي',past:'contained',pa:'احتوى',em:'📦'},
  {e:'escape',a:'يهرب / يتسرّب',past:'escaped',pa:'هرب',em:'🏃'},
  {e:'float',a:'يطفو',past:'floated',pa:'طفا',em:'🛟'},
  {e:'form',a:'يشكّل',past:'formed',pa:'شكّل',em:'⭕'},
  {e:'resist',a:'يقاوم',past:'resisted',pa:'قاوم',em:'🛡️'},
  {e:'result from',a:'ينتج عن',past:'resulted from',pa:'نتج عن',em:'⬅️'},
  {e:'result in',a:'يؤدّي إلى',past:'resulted in',pa:'أدّى إلى',em:'➡️'},
  {e:'seal (v)',a:'يغلق بإحكام',past:'sealed',pa:'أغلق',em:'✉️'},
  {e:'sink',a:'يغرق',past:'sank',pa:'غرق',em:'⚓'},
  {e:'soak',a:'ينقع',past:'soaked',pa:'نقع',em:'💧'},
  {e:'soak up',a:'يمتصّ',past:'soaked up',pa:'امتصّ',em:'🧻'},
  {e:'squeeze',a:'يعصر / يضغط',past:'squeezed',pa:'عصر',em:'🍋'},
  {e:'stretch',a:'يمطّ / يتمدّد',past:'stretched',pa:'تمدّد',em:'🤸'},
  {e:'airtight',a:'محكم ضدّ الهواء',em:'🫙'},
  {e:'watertight',a:'محكم ضدّ الماء',em:'🚱'},
  {e:'waterproof',a:'مضادّ للماء',em:'☔'},
  {e:'artificial',a:'صناعي',em:'🤖'},
  {e:'real',a:'حقيقي',em:'✔️'},
  {e:'original',a:'أصلي',em:'🎨'},
  {e:'effective',a:'فعّال',em:'💪'},
  {e:'elastic',a:'مطّاطي',em:'🪀'},
  {e:'flexible',a:'مرن',em:'🧘'},
  {e:'inflexible',a:'غير مرن',em:'🧱'},
  {e:'rigid',a:'صلب',em:'🪨'},
  {e:'hardly',a:'بالكاد',em:'🤏'},
  {e:'nowadays',a:'هذه الأيام',em:'📅'},
  {e:'as a result',a:'نتيجةً لذلك',em:'➡️'},
  {e:'as a result of',a:'نتيجةً لـ',em:'⬅️'},
  {e:'so … that',a:'لدرجة أنّ',em:'🔥'},
  {e:'such … that',a:'لدرجة أنّ',em:'🌟'},
],
l3:[
  {e:'abbreviation',a:'اختصار',em:'🔤'},
  {e:'abundance',a:'وفرة',em:'🌾'},
  {e:'aid',a:'مساعدة / إسعاف',em:'🩹'},
  {e:'aid (v)',a:'يساعد',past:'aided',pa:'ساعد',em:'🤝'},
  {e:'award',a:'تعويض / جائزة',em:'🏆'},
  {e:'case',a:'قضيّة',em:'📂'},
  {e:'charge',a:'تهمة',em:'📜'},
  {e:'client',a:'عميل / موكّل',em:'🧑‍💼'},
  {e:'court',a:'محكمة',em:'🏛️'},
  {e:'court-martial',a:'محكمة عسكرية',em:'🎖️'},
  {e:'crime',a:'جريمة',em:'🚨'},
  {e:'criminal',a:'مجرم / جنائي',em:'🦹'},
  {e:'judge',a:'قاضٍ',em:'👨‍⚖️'},
  {e:'judge (v)',a:'يحكم على',past:'judged',pa:'حكم',em:'⚖️'},
  {e:'jury',a:'هيئة المحلّفين',em:'👥'},
  {e:'justice',a:'عدالة',em:'⚖️'},
  {e:'lawyer',a:'محامٍ',em:'💼'},
  {e:'punishment',a:'عقوبة',em:'⛓️'},
  {e:'trial',a:'محاكمة',em:'🏛️'},
  {e:'accuse',a:'يتّهم',past:'accused',pa:'اتّهم',em:'👉'},
  {e:'commit',a:'يرتكب',past:'committed',pa:'ارتكب',em:'🔪'},
  {e:'determine',a:'يحدّد',past:'determined',pa:'حدّد',em:'🎯'},
  {e:'enforce',a:'يطبّق (القانون)',past:'enforced',pa:'طبّق',em:'👮'},
  {e:'fill',a:'يملأ / يشغل',past:'filled',pa:'ملأ',em:'🫗'},
  {e:'interpret',a:'يفسّر',past:'interpreted',pa:'فسّر',em:'🗣️'},
  {e:'represent',a:'يمثّل',past:'represented',pa:'مثّل',em:'🙋'},
  {e:'stand for',a:'يرمز إلى',past:'stood for',pa:'رمز',em:'🔣'},
  {e:'dual',a:'مزدوج',em:'2️⃣'},
  {e:'fair',a:'عادل',em:'⚖️'},
  {e:'for a living',a:'كمصدر رزق',em:'💵'},
  {e:'illegal',a:'غير قانوني',em:'🚫'},
  {e:'legal',a:'قانوني',em:'✅'},
  {e:'in general',a:'بشكل عامّ',em:'🌐'},
  {e:'innocent',a:'بريء',em:'😇'},
  {e:'judicial',a:'قضائي',em:'🏛️'},
  {e:'just',a:'عادل',em:'⚖️'},
  {e:'dis-',a:'بادئة النفي (dishonest)',em:'➖'},
  {e:'un-',a:'بادئة النفي (unfair)',em:'➖'},
],
l4:[
  {e:'advantage',a:'ميزة',em:'👍'},
  {e:'disadvantage',a:'عيب / سلبية',em:'👎'},
  {e:'branch',a:'فرع (من القوّات)',em:'🌿'},
  {e:'category',a:'فئة',em:'🗂️'},
  {e:'conduct',a:'سلوك',em:'🧍'},
  {e:'counselor',a:'مستشار / مرشد',em:'🧑‍🏫'},
  {e:'discharge',a:'تسريح (من الخدمة)',em:'📄'},
  {e:'discharge (v)',a:'يسرّح / يفصل',past:'discharged',pa:'سرّح',em:'🚪'},
  {e:'extension',a:'تمديد',em:'⏳'},
  {e:'influence',a:'تأثير',em:'🌊'},
  {e:'influence (v)',a:'يؤثّر',past:'influenced',pa:'أثّر',em:'🧲'},
  {e:'obligation',a:'التزام',em:'📌'},
  {e:'veteran (vet)',a:'محارب قديم',em:'🎖️'},
  {e:'brief (v)',a:'يُطلع / يوجز',past:'briefed',pa:'أطلع',em:'📋'},
  {e:'contact',a:'يتواصل مع',past:'contacted',pa:'تواصل',em:'📞'},
  {e:'discover',a:'يكتشف',past:'discovered',pa:'اكتشف',em:'🔍'},
  {e:'extend',a:'يمدّد',past:'extended',pa:'مدّد',em:'↔️'},
  {e:'head',a:'يرأس',past:'headed',pa:'رأس',em:'👑'},
  {e:'hesitate',a:'يتردّد',past:'hesitated',pa:'تردّد',em:'🤔'},
  {e:'inform',a:'يُعلم',past:'informed',pa:'أعلم',em:'📢'},
  {e:'prohibit',a:'يمنع / يحظر',past:'prohibited',pa:'منع',em:'⛔'},
  {e:'recruit',a:'يجنّد / يستقطب',past:'recruited',pa:'جنّد',em:'🧑‍✈️'},
  {e:'re-enlist',a:'يجدّد الخدمة',past:'re-enlisted',pa:'جدّد',em:'🔁'},
  {e:'request',a:'يطلب',past:'requested',pa:'طلب',em:'🙏'},
  {e:'suggest',a:'يقترح',past:'suggested',pa:'اقترح',em:'💡'},
  {e:'urge',a:'يحثّ',past:'urged',pa:'حثّ',em:'📣'},
  {e:'be no use',a:'لا فائدة منه',em:'🗑️'},
  {e:'beneficial',a:'مفيد',em:'🌱'},
  {e:'beyond',a:'وراء / أبعد من',em:'🌄'},
  {e:'brief',a:'موجز / قصير',em:'⏱️'},
  {e:'efficient',a:'كفء / فعّال',em:'⚙️'},
  {e:'in contact (with)',a:'على تواصل مع',em:'📱'},
  {e:'in touch (with)',a:'على اتّصال مع',em:'🤝'},
  {e:'subject to',a:'خاضع لـ',em:'📏'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'Comparatives & superlatives (review)', ar:'المقارنة والتفضيل (مراجعة): ‑er / more · the ‑est / the most',
    rule:'للصفات القصيرة: tall → taller → the tallest · وللطويلة: more / the most + صفة. وشاذّة: bad → worse → the worst · far → farther → the farthest. ومع الحال: Bob runs faster than Arnold. · Patty sings the loudest.',
    parts:[
      {t:'‑er than / the ‑est',d:'Jim is the tallest. Chloe is shorter than Greg.'},
      {t:'more / the most',d:'This test was more difficult than the one last week.'},
      {t:'الشاذّة',d:'Does Terry feel worse today than yesterday? · Mike lives farther from school.'},
    ],
    check:{q:'Of all the recruits, John works the _______.',o:['hardest','harder','most hard','hardly'],a:0,en:'of all → the -est',ar:'of all → التفضيل'},
    formula:[{t:'adj‑er / more adj',c:'v'},{t:'+ than',c:'s'},{t:'·',c:'p'},{t:'the adj‑est / the most adj',c:'k'},{t:'(of all)',c:'p'}],
    compare:[
      {c1:'Jack is taller than Henry.',c2:'Jack is the tallest in the class.',ar:'مقارنة ↔ تفضيل'},
      {c1:'bad → worse',c2:'bad → the worst',ar:'شاذّة'},
    ],
    examples:[
      {s:'Hurricanes are the most dangerous kind of weather.',tr:'الأعاصير أخطر أنواع الطقس.',ar:'the most dangerous',ok:true},
      {s:'Your car was more expensive than mine.',tr:'سيّارتك كانت أغلى من سيّارتي.',ar:'more expensive than',ok:true},
      {s:'Does Terry feel badder today?',wrong:'badder',right:'worse',tr:'مقارنة bad هي worse.',ok:false},
    ]
  },
  {
    title:'How + adjective / adverb', ar:'السؤال بـ How + صفة / حال: How rainy · How fast · How far',
    rule:'نسأل عن درجة الصفة: How rainy was it last night? — It was fairly rainy. · How fast can you type? · How far is your house from the capital? · How carefully do people drive?',
    parts:[
      {t:'How + صفة',d:'How polite are people in your country?'},
      {t:'How + حال',d:'How carefully do people drive in your country?'},
      {t:'How far / How rapid',d:'How rapid was the response to the emergency?'},
    ],
    check:{q:'_______ can you type? — About 60 words per minute.',o:['How fast','How much','How many','How long'],a:0,en:'speed → How fast',ar:'السرعة → How fast'},
    formula:[{t:'How',c:'k'},{t:'+',c:'p'},{t:'adjective / adverb',c:'v'},{t:'+',c:'p'},{t:'question?',c:'s'}],
    compare:[
      {c1:'How hot does it get?',c2:'It gets very hot.',ar:'سؤال ↔ جواب'},
      {c1:'How fast (حال)',c2:'How rainy (صفة)',ar:'حال ↔ صفة'},
    ],
    examples:[
      {s:'How rainy was it last night? — It was fairly rainy.',tr:'كم كان المطر البارحة؟ معتدلاً.',ar:'How rainy',ok:true},
      {s:'How far is your house from the capital?',tr:'كم يبعد بيتك عن العاصمة؟',ar:'How far',ok:true},
      {s:'How much fast can you type?',wrong:'How much fast',right:'How fast',tr:'How مباشرة قبل الحال.',ok:false},
    ]
  },
  {
    title:'Reported speech: past progressive → past perfect progressive', ar:'الكلام المنقول: كان يفعل → had been + ‑ing',
    rule:'لما ننقل جملة بالماضي المستمر نحوّلها للماضي التام المستمر: "I was driving to the mall." → He said (that) he had been driving to the mall. وفي السؤال: "What were you doing?" → He asked what I had been doing.',
    parts:[
      {t:'said (that) + had been ‑ing',d:'He said that he had been watching the race on TV.'},
      {t:'asked if + had been ‑ing',d:'She asked if Sally had been driving when the policeman stopped us.'},
      {t:'asked wh- + had been ‑ing',d:'She asked where Ann had been standing when the boss walked in.'},
    ],
    check:{q:'"I was playing baseball when I broke my arm." → He said he _______ baseball when he broke his arm.',o:['had been playing','was been playing','has been playing','had playing'],a:0,en:'was -ing → had been -ing',ar:'had been + ‑ing'},
    formula:[{t:'said / asked',c:'v'},{t:'+',c:'p'},{t:'(that / if / wh-) subject',c:'s'},{t:'+',c:'p'},{t:'had been + ‑ing',c:'k'}],
    compare:[
      {c1:'"What were you doing?"',c2:'He asked what I had been doing.',ar:'مباشر ↔ منقول'},
      {c1:'"Were you waiting?"',c2:'She asked if I had been waiting.',ar:'سؤال نعم/لا'},
    ],
    examples:[
      {s:'Beth said that she had been sleeping.',tr:'قالت بيث إنها كانت نائمة.',ar:'had been sleeping',ok:true},
      {s:'Jack asked Kim if she had been studying last night.',tr:'سأل جاك كيم إن كانت تذاكر البارحة.',ar:'if she had been',ok:true},
      {s:'He asked what had I been doing.',wrong:'what had I been',right:'what I had been',tr:'في السؤال المنقول الفاعل قبل الفعل.',ok:false},
    ]
  }
],
l2:[
  {
    title:'so / such … that (result)', ar:'النتيجة: so + صفة / حال + that · such + (a) + صفة + اسم + that',
    rule:'so + صفة أو حال + that: Temperatures have been so cold that water pipes are breaking. · such (a/an) + صفة + اسم + that: It was such a difficult test that I didn\'t make a high score. ومع الكمّية: so much / so many + that.',
    parts:[
      {t:'so + صفة + that',d:'Last night, Jim was so tired that he fell asleep in the chair.'},
      {t:'such + a + صفة + اسم + that',d:'Robert is such a fine young man that he can attend any university.'},
      {t:'so much / so many',d:'Robert had so much energy that he washed his car and cut the grass.'},
    ],
    check:{q:'It was _______ difficult test that I\'m sure I didn\'t make a high score.',o:['such a','so','so a','such'],a:0,en:'a + adj + noun → such a',ar:'اسم مفرد → such a'},
    formula:[{t:'so + adj/adv',c:'v'},{t:'·',c:'p'},{t:'such (a) + adj + noun',c:'k'},{t:'+',c:'p'},{t:'that + result',c:'s'}],
    compare:[
      {c1:'The movie was so good that …',c2:'It was such a good movie that …',ar:'so ↔ such'},
      {c1:'such good coffee (غير معدود)',c2:'such a good test (مفرد)',ar:'بدون a ↔ مع a'},
    ],
    examples:[
      {s:'Colombia has such good coffee.',tr:'كولومبيا لديها قهوة جيّدة جداً.',ar:'such good coffee',ok:true},
      {s:'We liked the movie so much that we went to see it again.',tr:'أعجبنا الفيلم كثيراً فشاهدناه مرّة أخرى.',ar:'so much that',ok:true},
      {s:'It was so a difficult test that I failed.',wrong:'so a difficult test',right:'such a difficult test',tr:'قبل a + اسم نستخدم such.',ok:false},
    ]
  },
  {
    title:'Connectives of result', ar:'أدوات النتيجة: therefore · thus · as a result · consequently · so',
    rule:'تربط سبباً بنتيجته: Aluminum overheats quickly; therefore, it\'s no longer used to make wires. · I lived in a foreign country. As a result, I grew up speaking two languages. لاحظ الفاصلة المنقوطة قبل therefore والفاصلة بعدها.',
    parts:[
      {t:'; therefore, / ; thus,',d:"Roger got a promotion; therefore, he'll be earning more money soon."},
      {t:'As a result,',d:'It was cold and Carla didn\'t wear a jacket. As a result, she caught a cold.'},
      {t:'; consequently,',d:"Howard was sleepy; consequently, he didn't understand the lesson."},
    ],
    check:{q:"Jack's car is in the garage for repairs. _______, he'll need a ride to work tomorrow.",o:['Thus','Because','If','As'],a:0,en:'result → thus',ar:'نتيجة → thus'},
    formula:[{t:'cause',c:'s'},{t:';',c:'p'},{t:'therefore / thus / consequently',c:'k'},{t:',',c:'p'},{t:'result',c:'v'}],
    compare:[
      {c1:'Because I was sick, I stayed home. (سبب)',c2:'I was sick; therefore, I stayed home. (نتيجة)',ar:'because ↔ therefore'},
      {c1:'as a result (نتيجة لذلك)',c2:'as a result of + اسم',ar:'جملة ↔ اسم'},
    ],
    examples:[
      {s:"I don't have much money; thus, I won't take a vacation.",tr:'ليس عندي مال كثير، لذلك لن آخذ إجازة.',ar:'thus',ok:true},
      {s:"Sgt Lee is sick, and this report must get out today, so you'll have to do it.",tr:'الرقيب لي مريض، لذا عليك كتابة التقرير.',ar:'so',ok:true},
      {s:'Because it was cold. As a result she caught a cold.',wrong:'Because … As a result',right:'It was cold. As a result, she caught a cold.',tr:'لا نجمع because مع as a result.',ok:false},
    ]
  },
  {
    title:'Nouns with -ity / -ility', ar:'تكوين الاسم من الصفة بـ ity / ility: able → ability',
    rule:'نضيف ‑ity للصفة لنصنع اسماً: creative → creativity · possible → possibility · electric → electricity · real → reality. ونستخدم ‑ility مع الصفات المنتهية بـ ‑able / ‑ible: capable → capability · eligible → eligibility · flexible → flexibility.',
    parts:[
      {t:'صفة + ity',d:'Frank is creative. His creativity has helped him.'},
      {t:'able → ability',d:'Bruce is capable. He has the capability to be a manager.'},
      {t:'ible → ibility',d:"I'm going to ask about my eligibility for a promotion."},
    ],
    check:{q:'Spain is a possible place for our vacation. Spain is a real _______.',o:['possibility','possible','possibly','possibleness'],a:0,en:'a + noun → possibility',ar:'اسم → possibility'},
    formula:[{t:'adjective',c:'s'},{t:'+',c:'p'},{t:'‑ity / ‑ility',c:'k'},{t:'=',c:'p'},{t:'noun',c:'v'}],
    compare:[
      {c1:'He is flexible. (صفة)',c2:'He has flexibility. (اسم)',ar:'صفة ↔ اسم'},
      {c1:'electric',c2:'electricity',ar:'أمثلة'},
    ],
    examples:[
      {s:"I prefer the kind that doesn't need electricity.",tr:'أفضّل النوع الذي لا يحتاج كهرباء.',ar:'electricity',ok:true},
      {s:'His creativity has helped him to be a great writer.',tr:'إبداعه ساعده ليكون كاتباً عظيماً.',ar:'creativity',ok:true},
      {s:'He has the capable to be a manager.',wrong:'the capable',right:'the capability',tr:'بعد the نحتاج اسماً.',ok:false},
    ]
  },
  {
    title:'Present perfect passive', ar:'المجهول في المضارع التام: has / have been + V3',
    rule:'لشيء تمّ (وأثره باقٍ) دون ذكر الفاعل: A list of eligible students has been prepared. · The old books have been thrown away. · The accident hasn\'t been reported yet.',
    parts:[
      {t:'has been + V3',d:'That black car has been parked on the corner for several days.'},
      {t:'have been + V3',d:'Many good movies about World War II have been made.'},
      {t:'السؤال',d:'Have these computers been used for a long time? · Have all of the books been returned?'},
    ],
    check:{q:"The accident _______ yet.",o:["hasn't been reported","hasn't reported","isn't been reported","haven't been reported"],a:0,en:"singular → hasn't been + V3",ar:"hasn't been + V3"},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'has / have (not) been',c:'v'},{t:'+',c:'p'},{t:'past participle',c:'k'}],
    compare:[
      {c1:'Someone has prepared the list. (معلوم)',c2:'The list has been prepared. (مجهول)',ar:'معلوم ↔ مجهول'},
      {c1:'has been (مفرد)',c2:'have been (جمع)',ar:'has ↔ have'},
    ],
    examples:[
      {s:'The old books have been thrown away.',tr:'رُميت الكتب القديمة.',ar:'have been thrown',ok:true},
      {s:'Have all of the books been returned to the library?',tr:'هل أُرجعت كلّ الكتب للمكتبة؟',ar:'Have … been returned',ok:true},
      {s:'A list has prepared.',wrong:'has prepared',right:'has been prepared',tr:'في المجهول نحتاج been.',ok:false},
    ]
  }
],
l3:[
  {
    title:'Adjective clauses: who(m) · which · that · when · where · whose', ar:'جمل الصفة: who(m) · which · that · when (زمن) · where (مكان) · whose (ملكية)',
    rule:'whose للملكية: Is that the dog whose owner is never home? · where للمكان: That is the place where you lost your wallet. · when للزمن: I remember the day when you rescued a cat. · which / that للأشياء · who(m) / that للأشخاص.',
    parts:[
      {t:'whose + اسم',d:"He's the man whose wife writes children's books."},
      {t:'where (مكان)',d:'The pharmacy where you had your prescription filled is closed today.'},
      {t:'when (زمن)',d:'Is the last Sunday in October the day when we turn back the clocks?'},
    ],
    check:{q:'The judge _______ court we\'re in is very fair.',o:['whose','who','which','where'],a:0,en:"judge's court → whose",ar:'ملكية → whose'},
    formula:[{t:'noun',c:'s'},{t:'+',c:'p'},{t:'who(m) / which / that / when / where / whose',c:'k'},{t:'+',c:'p'},{t:'clause',c:'v'}],
    compare:[
      {c1:'the man who called (الشخص نفسه)',c2:'the man whose wife called (زوجته)',ar:'who ↔ whose'},
      {c1:'the place where …',c2:'the day when …',ar:'مكان ↔ زمان'},
    ],
    examples:[
      {s:'I work for a company whose name stands for quality.',tr:'أعمل لشركة اسمها يرمز للجودة.',ar:'whose name',ok:true},
      {s:'Colorado is a state where you can ski and snowboard.',tr:'كولورادو ولاية تستطيع التزلّج فيها.',ar:'where',ok:true},
      {s:'He\'s the man who\'s wife writes books.',wrong:"who's wife",right:'whose wife',tr:"للملكية نكتب whose وليس who's.",ok:false},
    ]
  },
  {
    title:'Gerund after It / There + be', ar:'الاسم الفعلي ‑ing بعد It is … / There is …',
    rule:'نستخدم ‑ing بعد It + be + صفة/اسم: It was a good idea eating breakfast at the dining hall. · It\'s sad saying good-bye. وبعد There + be (غالباً مع no): There was a lot of sleeping at the meeting. · There can be no sleeping in class.',
    parts:[
      {t:'It + be + صفة + ‑ing',d:'It was fun seeing all our old friends.'},
      {t:'There + be + ‑ing',d:'There will be dancing at the party.'},
      {t:'There + be + no + ‑ing',d:'There can be no sleeping in class.'},
    ],
    check:{q:"It's sad _______ good-bye to friends.",o:['saying','says','said','say'],a:0,en:'It + be + adj + -ing',ar:'‑ing'},
    formula:[{t:'It / There',c:'s'},{t:'+',c:'p'},{t:'be (+ adj / noun / no)',c:'v'},{t:'+',c:'p'},{t:'verb‑ing',c:'k'}],
    compare:[
      {c1:"It's difficult to interpret the law.",c2:"It's difficult interpreting the law.",ar:'to ↔ ‑ing'},
      {c1:'There will be dancing.',c2:'There can be no smoking.',ar:'إثبات ↔ منع'},
    ],
    examples:[
      {s:'It has been beneficial learning English as a second language.',tr:'كان من المفيد تعلّم الإنجليزية.',ar:'learning',ok:true},
      {s:'There must be celebrating when I return home.',tr:'لا بدّ من احتفال عند عودتي.',ar:'celebrating',ok:true},
      {s:'There can be not to sleep in class.',wrong:'not to sleep',right:'no sleeping',tr:'بعد There be نستخدم no + ‑ing.',ok:false},
    ]
  },
  {
    title:'Past perfect passive', ar:'المجهول في الماضي التام: had been + V3',
    rule:'لشيء تمّ قبل حدث آخر في الماضي دون ذكر الفاعل: The work had not been done properly. · The letter had been sealed before I put the check in it.',
    parts:[
      {t:'had been + V3',d:'All of the office doors had been locked before Sam went home.'},
      {t:"hadn't been + V3",d:"The weapons hadn't been checked before the inspection."},
      {t:'السؤال',d:'Had the judge been notified before she entered the courtroom?'},
    ],
    check:{q:'The grammar _______ before the students took the test.',o:['had been reviewed','had reviewed','has been reviewing','was been reviewed'],a:0,en:'had been + V3',ar:'had been + V3'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'had (not) been',c:'v'},{t:'+',c:'p'},{t:'past participle',c:'k'}],
    compare:[
      {c1:'Someone had sealed the letter.',c2:'The letter had been sealed.',ar:'معلوم ↔ مجهول'},
      {c1:'has been done (حاضر)',c2:'had been done (قبل الماضي)',ar:'has ↔ had'},
    ],
    examples:[
      {s:'The car had been driven about 200 miles before I bought it.',tr:'كانت السيّارة قد قُطعت 200 ميل قبل شرائها.',ar:'had been driven',ok:true},
      {s:'The students had not been notified before the bell rang.',tr:'لم يُبلغ الطلاب قبل الجرس.',ar:'had not been notified',ok:true},
      {s:'The boxes had labeled before we picked them up.',wrong:'had labeled',right:'had been labeled',tr:'الصناديق لم تكتب ملصقاتها بنفسها → مجهول.',ok:false},
    ]
  }
],
l4:[
  {
    title:'Subjunctive: recommend / insist that + base verb', ar:'الصيغة الإلزامية: recommend / suggest / insist / demand that + فاعل + فعل أصلي',
    rule:'بعد أفعال الطلب والاقتراح نستخدم that + فاعل + الفعل الأصلي (بدون s وبدون to) حتى مع he/she: I recommend that you see a doctor. · The instructor asks that we not be late. · She recommended that he do his homework.',
    parts:[
      {t:'that + فاعل + فعل أصلي',d:'The supervisor is demanding that I complete the assignment by Friday.'},
      {t:'مع he / she (بدون s)',d:'When will Lt Sill suggest that Sgt Welsh apply for a discharge?'},
      {t:'النفي: not + فعل',d:'Dr. Phil urged that his patients not smoke.'},
    ],
    check:{q:'She advised the student to do his homework. → She recommended that he _______ his homework.',o:['do','does','did','to do'],a:0,en:'subjunctive → base verb',ar:'الفعل الأصلي بدون s'},
    formula:[{t:'recommend / suggest / insist / demand / urge',c:'v'},{t:'+',c:'p'},{t:'that + subject',c:'s'},{t:'+',c:'p'},{t:'(not) + base verb',c:'k'}],
    compare:[
      {c1:'He does his homework. (عادي)',c2:'I insist that he do his homework. (إلزامي)',ar:'does ↔ do'},
      {c1:'I want Jim to be on time.',c2:'I insist that Jim be on time.',ar:'to be ↔ be'},
    ],
    examples:[
      {s:'Mrs. Randall insisted that Sammy not go beyond the sidewalk.',tr:'أصرّت السيّدة راندال ألّا يتجاوز سامي الرصيف.',ar:'not go',ok:true},
      {s:'General Curtis has ordered that the soldiers attack the base.',tr:'أمر الجنرال أن يهاجم الجنود القاعدة.',ar:'attack',ok:true},
      {s:'I recommend that he sees a doctor.',wrong:'he sees',right:'he see',tr:'بعد recommend that الفعل أصلي بدون s.',ok:false},
    ]
  },
  {
    title:'Relative clause → to-infinitive', ar:'اختصار جملة الصفة إلى to + فعل: a book (for you) to read',
    rule:'جملة الصفة اللي فيها should / must / can نقدر نختصرها إلى (for + شخص) + to + فعل: Here\'s a book you should read. → Here\'s a book (for you) to read. · Do you know a good place to eat?',
    parts:[
      {t:'اسم + to + فعل',d:'Do you know a good place to eat?'},
      {t:'اسم + for + شخص + to',d:"That's the man (for us) to recruit for the job."},
      {t:'مثال',d:"There's a brief form (for them) to fill out."},
    ],
    check:{q:'These are a few things a veteran must know. → These are a few things _______.',o:['for a veteran to know','a veteran knowing','to a veteran know','for a veteran knows'],a:0,en:'for + person + to + verb',ar:'for + شخص + to'},
    formula:[{t:'noun',c:'s'},{t:'+',c:'p'},{t:'(for + person)',c:'v'},{t:'+',c:'p'},{t:'to + base verb',c:'k'}],
    compare:[
      {c1:'a book that you should read',c2:'a book (for you) to read',ar:'جملة ↔ مختصر'},
      {c1:'a place where we can eat',c2:'a place to eat',ar:'أمثلة'},
    ],
    examples:[
      {s:'Her conduct is something (for us) to respect.',tr:'سلوكها شيء يستحقّ الاحترام.',ar:'to respect',ok:true},
      {s:"There's a brief form for them to fill out.",tr:'هناك استمارة قصيرة يعبّئونها.',ar:'to fill out',ok:true},
      {s:'Here\'s a book for you reading.',wrong:'for you reading',right:'for you to read',tr:'بعد for + شخص نستخدم to + فعل.',ok:false},
    ]
  },
  {
    title:'Gerund / to-infinitive after BE', ar:'‑ing أو to + فعل بعد be: His goal is to get a good job · My problem is not having time',
    rule:'بعد اسم مثل goal / problem / obligation / duty / advantage + be نستخدم to + فعل أو ‑ing: His goal is to get a good job. · My problem is not having enough time. · Tim\'s obligation is to watch the children. · His advantage is knowing the general.',
    parts:[
      {t:'… is + to + فعل',d:"Her duty is to help her family. · Capt Williams' decision was to stay."},
      {t:'… is + ‑ing',d:"One of Amy's characteristics is being unselfish."},
      {t:'النفي',d:'My problem is not having enough time.'},
    ],
    check:{q:"Tim's obligation is _______ the children.",o:['to watch','watch','watches','watched'],a:0,en:'is + to-infinitive',ar:'is + to + فعل'},
    formula:[{t:'goal / problem / duty …',c:'s'},{t:'+',c:'p'},{t:'be',c:'v'},{t:'+',c:'p'},{t:'to + verb / verb‑ing',c:'k'}],
    compare:[
      {c1:'His goal is to win.',c2:'His goal is winning.',ar:'to ↔ ‑ing'},
      {c1:'My activity is going to the movies.',c2:'My suggestion is to inform the police.',ar:'أمثلة'},
    ],
    examples:[
      {s:'My usual activity on Friday night is going to the movies.',tr:'نشاطي المعتاد ليلة الجمعة الذهاب للسينما.',ar:'going',ok:true},
      {s:"My aunt's suggestion is to inform the police.",tr:'اقتراح عمّتي إبلاغ الشرطة.',ar:'to inform',ok:true},
      {s:'His advantage is know the general.',wrong:'is know',right:'is knowing',tr:'بعد is نستخدم ‑ing أو to.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WO — رتّب الجملة (word order)
// ═══════════════════════════════════════
const WO={
l1:[
  {words:['How','rainy','was','it','last','night'],ans:'How rainy was it last night?',tr:'كم أمطرت البارحة؟',ar:'How + adj'},
  {words:['Jim','is','the','tallest'],ans:'Jim is the tallest.',tr:'جيم الأطول.',ar:'superlative'},
  {words:['Chloe','is','shorter','than','Greg'],ans:'Chloe is shorter than Greg.',tr:'كلوي أقصر من غريغ.',ar:'comparative'},
  {words:['He','said','that','he','had','been','watching','the','race'],ans:'He said that he had been watching the race.',tr:'قال إنه كان يشاهد السباق.',ar:'had been ‑ing'},
  {words:['Bob','runs','faster','than','Arnold'],ans:'Bob runs faster than Arnold.',tr:'بوب يركض أسرع من أرنولد.',ar:'faster'},
  {words:['Biting','your','nails','is','a','bad','habit'],ans:'Biting your nails is a bad habit.',tr:'قضم الأظافر عادة سيّئة.',ar:'habit'},
  {words:['He','spread','the','newspaper','on','the','table'],ans:'He spread the newspaper on the table.',tr:'فرد الجريدة على الطاولة.',ar:'spread'},
],
l2:[
  {words:['It','was','so','cold','that','the','pipes','broke'],ans:'It was so cold that the pipes broke.',tr:'كان البرد شديداً لدرجة انكسار الأنابيب.',ar:'so … that'},
  {words:['It','was','such','a','difficult','test'],ans:'It was such a difficult test.',tr:'كان اختباراً صعباً جداً.',ar:'such a'},
  {words:['Colombia','has','such','good','coffee'],ans:'Colombia has such good coffee.',tr:'قهوة كولومبيا ممتازة.',ar:'such'},
  {words:['As','a','result','I','grew','up','speaking','two','languages'],ans:'As a result, I grew up speaking two languages.',tr:'نتيجة لذلك نشأت أتكلّم لغتين.',ar:'as a result'},
  {words:['The','old','books','have','been','thrown','away'],ans:'The old books have been thrown away.',tr:'رُميت الكتب القديمة.',ar:'present perfect passive'},
  {words:['Success','often','results','from','hard','work'],ans:'Success often results from hard work.',tr:'النجاح غالباً ينتج عن العمل الجادّ.',ar:'result from'},
  {words:['Heavy','materials',"don't",'float','on','water'],ans:"Heavy materials don't float on water.",tr:'المواد الثقيلة لا تطفو.',ar:'float'},
],
l3:[
  {words:['That','is','the','place','where','you','lost','your','wallet'],ans:'That is the place where you lost your wallet.',tr:'هذا المكان الذي أضعت فيه محفظتك.',ar:'where'},
  {words:['Is','that','the','dog','whose','owner','is','never','home'],ans:'Is that the dog whose owner is never home?',tr:'هل هذا الكلب الذي صاحبه غائب دائماً؟',ar:'whose'},
  {words:['It','was','a','good','idea','eating','breakfast','early'],ans:'It was a good idea eating breakfast early.',tr:'كانت فكرة جيّدة أن نفطر مبكراً.',ar:'It + ‑ing'},
  {words:['There','can','be','no','sleeping','in','class'],ans:'There can be no sleeping in class.',tr:'ممنوع النوم في الفصل.',ar:'There + no + ‑ing'},
  {words:['The','work','had','not','been','done','properly'],ans:'The work had not been done properly.',tr:'لم يكن العمل قد أُنجز بشكل صحيح.',ar:'had been + V3'},
  {words:['The','jury','found','the','man','innocent'],ans:'The jury found the man innocent.',tr:'وجدت هيئة المحلّفين الرجل بريئاً.',ar:'innocent'},
  {words:['What','does','this','abbreviation','stand','for'],ans:'What does this abbreviation stand for?',tr:'إلامَ يرمز هذا الاختصار؟',ar:'stand for'},
],
l4:[
  {words:['I','recommend','that','you','see','a','doctor'],ans:'I recommend that you see a doctor.',tr:'أنصحك أن ترى طبيباً.',ar:'subjunctive'},
  {words:['The','instructor','asks','that','we','not','be','late'],ans:'The instructor asks that we not be late.',tr:'يطلب المدرّب ألّا نتأخّر.',ar:'not be'},
  {words:['My','problem','is','not','having','enough','time'],ans:'My problem is not having enough time.',tr:'مشكلتي عدم وجود وقت كافٍ.',ar:'is + ‑ing'},
  {words:['His','goal','is','to','get','a','good','job'],ans:'His goal is to get a good job.',tr:'هدفه الحصول على وظيفة جيّدة.',ar:'is + to'},
  {words:['Do','you','know','a','good','place','to','eat'],ans:'Do you know a good place to eat?',tr:'هل تعرف مكاناً جيّداً للأكل؟',ar:'place to eat'},
  {words:["Don't",'hesitate','to','call','me'],ans:"Don't hesitate to call me.",tr:'لا تتردّد في الاتّصال بي.',ar:'hesitate'},
  {words:['He','plans','to','re-enlist','for','six','more','years'],ans:'He plans to re-enlist for six more years.',tr:'يخطّط لتجديد خدمته ستّ سنوات.',ar:'re-enlist'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  {q:'Do you know how many people populate your city? — I think it\'s about _______.',o:['120,000','12 p.m.','five feet','ten or eleven miles'],a:0,en:'people → number',ar:'عدد',tr:'كم يسكن مدينتك؟ حوالي 120 ألفاً.'},
  {q:'Were you able to keep up with Mike in the race? — No, he _______.',o:['finished before me','ran with me','was slower than me','came in last'],a:0,en:"couldn't keep up → he was faster",ar:'سبقني',tr:'لا، سبقني بالوصول.'},
  {q:"What's the average amount of time you spend on homework each night? — I usually _______.",o:['spend one or two hours','do it every night','start late','remember it'],a:0,en:'amount of time → hours',ar:'ساعة أو ساعتين',tr:'أقضي عادة ساعة أو ساعتين.'},
  {q:'Is Susan an athlete? — Yes, she loves _______.',o:['sports','cooking','the beach','driving'],a:0,en:'athlete → sports',ar:'الرياضة',tr:'نعم، تحبّ الرياضة.'},
  {q:"How is the scenery in your part of the country? — It's very _______.",o:['beautiful','difficult','rainy','expensive'],a:0,en:'scenery → beautiful',ar:'جميل',tr:'المنظر جميل جداً.'},
  {q:"The students still didn't understand the grammar, so the teacher reviewed it _______.",o:['once again','approximately','in that case','per'],a:0,en:'review → once again',ar:'مرّة أخرى',tr:'راجع المعلّم القاعدة مرّة أخرى.'},
  {q:"I didn't feel like eating because I had lost my _______.",o:['appetite','density','growth','habit'],a:0,en:'eating → appetite',ar:'شهيّتي',tr:'لم أرغب بالأكل لأني فقدت شهيّتي.'},
  {q:'You need a _______ of two people to play this game.',o:['minimum','industry','region','maximum'],a:0,en:'at least → minimum',ar:'حدّ أدنى',tr:'تحتاج شخصين على الأقلّ.'},
  {q:"We climbed the mountain, but we didn't reach the _______.",o:['peak','rate','brand','region'],a:0,en:'mountain top → peak',ar:'القمّة',tr:'لم نصل للقمّة.'},
  {q:'The _______ of my country is about eight million people.',o:['population','scenery','model','density'],a:0,en:'people → population',ar:'عدد السكّان',tr:'سكّان بلدي حوالي ثمانية ملايين.'},
  {q:"I don't have to work tomorrow, but I'm going to wake up early _______.",o:['anyway','approximately','per','rapid'],a:0,en:'regardless → anyway',ar:'على أيّ حال',tr:'سأستيقظ مبكراً على أيّ حال.'},
  {q:'He spread out _______.',o:['the newspaper on the table','the coffee in the cup','the car in the garage','the sand in the jar'],a:0,en:'spread out → newspaper',ar:'الجريدة',tr:'فرد الجريدة على الطاولة.'},
  {q:"General Scott might not attend the meeting. _______, I'm going to cancel it.",o:['In that case','Per','Recent','Anyway'],a:0,en:'then → in that case',ar:'في هذه الحالة',tr:'في هذه الحالة سألغي الاجتماع.'},
  {q:'Mr. White called off the meeting because _______.',o:["we weren't ready",'everyone was here','the time was right','it was important'],a:0,en:'cancel → not ready',ar:'لم نكن جاهزين',tr:'ألغى الاجتماع لأننا لم نكن جاهزين.'},
  {q:'Could you give me a portion of your _______?',o:['sandwich','computer','relatives','scenery'],a:0,en:'portion → food',ar:'شطيرتك',tr:'هل تعطيني جزءاً من شطيرتك؟'},
  {q:'Mexico City has a very high _______ density.',o:['population','government','education','industry'],a:0,en:'population density',ar:'كثافة سكّانية',tr:'مكسيكو سيتي كثافتها السكّانية عالية.'},
  {q:'Do you _______ your time or money to help others?',o:['contribute','call off','occur','drain'],a:0,en:'give → contribute',ar:'تساهم',tr:'هل تساهم بوقتك أو مالك؟'},
  {q:"I don't like dry weather, so I wouldn't want to live _______.",o:['in the desert','at the beach','in the mountains','by the lake'],a:0,en:'dry → desert',ar:'في الصحراء',tr:'لا أحبّ الجفاف فلن أسكن الصحراء.'},
  {q:"When you are finished with your bath, don't forget to _______.",o:['drain the tub','use hot water','spread the water','pick up the soap'],a:0,en:'bath → drain',ar:'تصرّف الماء',tr:'لا تنسَ تصريف ماء البانيو.'},
  {q:"The hotel's summer _______ is $75 per night.",o:['rate','growth','portion','peak'],a:0,en:'price → rate',ar:'السعر',tr:'سعر الفندق الصيفي 75 دولاراً لليلة.'},
  {q:'Is Seoul the _______ city in Korea? (big)',o:['biggest','bigger','most big','bigest'],a:0,en:'the + -est',ar:'التفضيل',tr:'هل سيول أكبر مدينة في كوريا؟'},
  {q:'Does Terry feel _______ today than yesterday? (bad)',o:['worse','badder','worst','more bad'],a:0,en:'bad → worse',ar:'worse',tr:'هل يشعر تيري بأسوأ من أمس؟'},
  {q:'Mike lives _______ than Roger from the school. (far)',o:['farther','farer','more far','farthest'],a:0,en:'far → farther',ar:'farther',tr:'مايك يسكن أبعد من روجر.'},
  {q:'Do you think this test was _______ than the one last week? (difficult)',o:['more difficult','difficulter','most difficult','the more difficult'],a:0,en:'long adj → more',ar:'more difficult',tr:'هل كان الاختبار أصعب من السابق؟'},
  {q:'There\'s just enough for one set of books _______ student.',o:['per','maximum','recent','anyway'],a:0,en:'each → per',ar:'لكلّ',tr:'تكفي مجموعة كتب لكلّ طالب.'},
  {q:"This picture of Captain Lewis was taken last month. It's _______.",o:['recent','rapid','abnormal','normal'],a:0,en:'last month → recent',ar:'حديثة',tr:'الصورة حديثة.'},
  {q:"Although Lee jogs with us every morning, he still can't _______ Larry and me.",o:['keep up with','pick up','call off','contribute'],a:0,en:'same speed → keep up with',ar:'يجاري',tr:'لا يستطيع لي مجاراتنا.'},
  {q:'According to this sign, the _______ number of people allowed in this elevator is 10.',o:['maximum','minimum','average','recent'],a:0,en:'allowed → maximum',ar:'الحدّ الأقصى',tr:'الحدّ الأقصى في المصعد 10 أشخاص.'},
  {q:'"I was driving to the mall when the car broke down." → He said he _______ to the mall when the car broke down.',o:['had been driving','was been driving','has been driving','had driving'],a:0,en:'was -ing → had been -ing',ar:'had been ‑ing',tr:'قال إنه كان يقود للسوق.'},
  {q:'"What were you doing when you fell?" → He asked what I _______ when I fell.',o:['had been doing','was doing been','had been do','have been doing'],a:0,en:'were -ing → had been -ing',ar:'had been doing',tr:'سأل ماذا كنت أفعل عندما سقطت.'},
  {q:'"Where was Ann standing when the boss walked in?" → She asked where Ann _______ when the boss walked in.',o:['had been standing','was been standing','had stood been','has been standing'],a:0,en:'had been -ing',ar:'had been standing',tr:'سألت أين كانت آن واقفة.'},
],
l2:[
  {q:'Did the dog escape again? — Yes, he _______.',o:['ran out of the house','already ate','fell asleep',"doesn't look healthy"],a:0,en:'escape → ran out',ar:'هرب',tr:'نعم، هرب من البيت.'},
  {q:'What happened when you dropped your keys in the lake? — They _______.',o:['sank to the bottom','were broken','became enlarged','opened the door'],a:0,en:'lake → sank',ar:'غرقت',tr:'غرقت مفاتيحي في القاع.'},
  {q:'Was the tree able to resist the wind? — No, it _______.',o:['fell down','kept growing','was very strong',"wasn't damaged"],a:0,en:"didn't resist → fell",ar:'سقطت',tr:'لا، سقطت الشجرة.'},
  {q:'What kind of work do scientists do? — They mostly _______.',o:['conduct experiments','own property','contain chemicals','absorb water'],a:0,en:'scientists → experiments',ar:'يجرون التجارب',tr:'العلماء يجرون التجارب غالباً.'},
  {q:"What is one characteristic of rubber? — It's _______.",o:['flexible','airtight','original','real'],a:0,en:'rubber → flexible',ar:'مرن',tr:'المطّاط مرن.'},
  {q:'How did the bad news affect you? — I _______.',o:['became concerned','wrote it down','asked about it','needed more time'],a:0,en:'affect → concerned',ar:'قلقت',tr:'شعرت بالقلق.'},
  {q:"Sgt Sam: Did the weather _______ your vacation plans? Sgt Don: No, I didn't have to change them.",o:['affect','contain','resist','absorb'],a:0,en:'change → affect',ar:'يؤثّر',tr:'هل أثّر الطقس على خططك؟'},
  {q:"These shoes are a little tight now, but they will _______ as you wear them.",o:['stretch','grow','soak','sink'],a:0,en:'tight → stretch',ar:'تتمدّد',tr:'الحذاء سيتمدّد مع اللبس.'},
  {q:"I can't open this jar. The _______ is too strong.",o:['seal','substance','result','content'],a:0,en:'jar → seal',ar:'الغطاء المحكم',tr:'لا أستطيع فتح البرطمان، غطاؤه محكم.'},
  {q:'He lost the ball after it _______ into the crowd.',o:['bounced','stretched','bent','soaked'],a:0,en:'ball → bounced',ar:'ارتدّت',tr:'ارتدّت الكرة للجمهور.'},
  {q:'The children _______ a circle to play the game.',o:['formed','sank','contained','resisted'],a:0,en:'circle → formed',ar:'شكّلوا',tr:'شكّل الأطفال دائرة.'},
  {q:'When you lift a heavy object, _______ your knees.',o:['bend','absorb','resist','float'],a:0,en:'lift → bend knees',ar:'اثنِ',tr:'اثنِ ركبتيك عند رفع شيء ثقيل.'},
  {q:'Did you _______ the envelope before you put it in the mailbox?',o:['seal','lock','shape','soak'],a:0,en:'envelope → seal',ar:'تغلق',tr:'هل أغلقت الظرف قبل البريد؟'},
  {q:'This material works well to absorb _______.',o:['liquid','dirt','fire','light'],a:0,en:'absorb → liquid',ar:'السوائل',tr:'هذه المادّة تمتصّ السوائل جيّداً.'},
  {q:"It's easy to stretch a(n) _______ material.",o:['elastic','original','watertight','rigid'],a:0,en:'stretch → elastic',ar:'مطّاطية',tr:'المادّة المطّاطية سهلة التمدّد.'},
  {q:'Success very often _______ hard work.',o:['results from','results in','resists','affects'],a:0,en:'cause = hard work → results from',ar:'ينتج عن',tr:'النجاح ينتج عن العمل الجادّ.'},
  {q:'Hard work often _______ success.',o:['results in','resists','results from','effects'],a:0,en:'effect = success → results in',ar:'يؤدّي إلى',tr:'العمل الجادّ يؤدّي للنجاح.'},
  {q:'In order to remove the blood, _______ the shirt in cold, soapy water.',o:['soak','absorb','stretch','bounce'],a:0,en:'water → soak',ar:'انقع',tr:'انقع القميص في الماء البارد.'},
  {q:"Heavy materials usually don't _______ on water.",o:['float','absorb','resist','sink'],a:0,en:'heavy → not float',ar:'تطفو',tr:'المواد الثقيلة لا تطفو.'},
  {q:'You should take a pain medicine. _______ medicines can be purchased at most pharmacies.',o:['Such','Artificial','Real','So'],a:0,en:'these kinds → such',ar:'مثل هذه',tr:'مثل هذه الأدوية متوفّرة.'},
  {q:'A list of eligible students _______. (prepare)',o:['has been prepared','has prepared','have been prepared','is been prepared'],a:0,en:'has been + V3',ar:'has been prepared',tr:'أُعدّت قائمة الطلاب المؤهّلين.'},
  {q:'That black car _______ on the corner for several days. (park)',o:['has been parked','has parked','have been parked','is parking'],a:0,en:'has been + V3',ar:'has been parked',tr:'السيّارة السوداء مركونة منذ أيام.'},
  {q:'Frank is a creative person. His _______ has helped him to be a great writer.',o:['creativity','creative','creatively','create'],a:0,en:'noun → creativity',ar:'إبداعه',tr:'إبداع فرانك ساعده.'},
  {q:'Bruce is a very capable employee. He has the _______ to be a manager.',o:['capability','capable','capably','capableness'],a:0,en:'able → ability',ar:'القدرة',tr:'بروس لديه القدرة ليكون مديراً.'},
  {q:"I'm going to ask the first sergeant about my _______.",o:['eligibility','eligible','eligibly','eligibleness'],a:0,en:'ible → ibility',ar:'أهلّيتي',tr:'سأسأل عن أهلّيتي للترقية.'},
  {q:'Yesterday, I had _______ bad headache that I went to bed as soon as I got home.',o:['such a','so','so a','such'],a:0,en:'a + adj + noun → such a',ar:'such a',tr:'صداع شديد لدرجة أني نمت مبكراً.'},
  {q:'Last night, Jim was _______ tired that he fell asleep in the chair.',o:['so','such','such a','very'],a:0,en:'adj alone → so',ar:'so',tr:'جيم متعب لدرجة أنه نام على الكرسي.'},
  {q:'Yesterday, Robert had _______ energy that he washed his car and cut the grass in one hour.',o:['so much','such','so many','such a'],a:0,en:'uncountable → so much',ar:'so much',tr:'كان عند روبرت طاقة كبيرة جداً.'},
  {q:"Roger got a promotion; _______, he'll be earning more money soon.",o:['therefore','but','whether','although'],a:0,en:'result → therefore',ar:'لذلك',tr:'ترقّى روجر، لذلك سيكسب أكثر.'},
  {q:"Howard was sleepy during class today; _______, he didn't understand the lesson.",o:['consequently','but','as','whether'],a:0,en:'result → consequently',ar:'بالتالي',tr:'كان نعساناً، وبالتالي لم يفهم.'},
  {q:"It was cold today and Carla didn't wear a jacket. _______, she caught a cold.",o:['As a result','Because','If','When'],a:0,en:'result → as a result',ar:'نتيجةً لذلك',tr:'نتيجة لذلك أصابها البرد.'},
  {q:'Everyone loves Bob _______.',o:["because he's such a nice person.",'thus, I won\'t take vacation.','been returned to the library?','any money by the jury?'],a:0,en:'reason → because',ar:'لأنه لطيف',tr:'الكلّ يحبّ بوب لأنه لطيف.'},
  {q:'Dallas is so boring _______.',o:["that I don't want to go back there.","because he's such a nice person.",'people often ask him for advice.','thus, I won\'t go.'],a:0,en:'so … that',ar:'so … that',tr:'دالاس مملّة لدرجة أني لا أريد العودة.'},
],
l3:[
  {q:"What did John's boss accuse him of? — The boss said he _______.",o:['wasted time','did a great job','took a vacation','was motivated'],a:0,en:'accuse → negative',ar:'أضاع الوقت',tr:'اتّهمه المدير بإضاعة الوقت.'},
  {q:'Who enforces the laws created by the government? — I think _______ do.',o:['police','farmers','scientists','teachers'],a:0,en:'enforce laws → police',ar:'الشرطة',tr:'الشرطة تطبّق القوانين.'},
  {q:'What does Jack do for a living? — He _______.',o:['is an engineer','receives awards','takes vacations','collects stamps'],a:0,en:'for a living → job',ar:'مهندس',tr:'جاك يعمل مهندساً.'},
  {q:'Are you able to interpret what these symbols mean? — No, I _______.',o:["can't explain them",'would gladly tell you',"won't forget them",'may represent them'],a:0,en:"interpret → can't explain",ar:'لا أستطيع تفسيرها',tr:'لا أستطيع تفسيرها.'},
  {q:"Do you believe that justice was served by the judge's decision? — Yes, _______.",o:['the judgment sounded fair','the case seemed abnormal','the conclusion was artificial','the jury was absent'],a:0,en:'justice → fair',ar:'الحكم عادل',tr:'نعم، الحكم بدا عادلاً.'},
  {q:'Did you stop to render aid to the people hurt in the accident? — No, because _______.',o:['first responders were already there',"I didn't have sufficient property",'they stood for criminal punishment','the answer was quite easy'],a:0,en:'no need → responders there',ar:'المسعفون كانوا هناك',tr:'لا، المسعفون كانوا موجودين.'},
  {q:"You shouldn't _______ other people just by the way they look.",o:['judge','represent','rescue','enforce'],a:0,en:'by looks → judge',ar:'تحكم على',tr:'لا تحكم على الناس من مظهرهم.'},
  {q:"If someone hurts you or your family, don't use violence. Use the _______ system.",o:['justice','aid','case','abundance'],a:0,en:'legal system → justice',ar:'العدالة',tr:'استخدم نظام العدالة.'},
  {q:"It's _______ to use someone's car without their permission.",o:['illegal','innocent','fair','judicial'],a:0,en:'without permission → illegal',ar:'غير قانوني',tr:'استخدام سيّارة غيرك بدون إذن غير قانوني.'},
  {q:'Why is "lb." the _______ for pound?',o:['abbreviation','department','advantage','charge'],a:0,en:'short form → abbreviation',ar:'اختصار',tr:'لماذا lb. اختصار للباوند؟'},
  {q:'A dictionary can _______ you in completing this assignment.',o:['aid','determine','interpret','accuse'],a:0,en:'help → aid',ar:'يساعدك',tr:'القاموس يساعدك في الواجب.'},
  {q:'The curtains serve a _______ purpose: They keep out the sun in summer and keep in the heat in winter.',o:['dual','fair','flexible','just'],a:0,en:'two purposes → dual',ar:'مزدوج',tr:'للستائر غرض مزدوج.'},
  {q:"I was worried we wouldn't get enough volunteers. In fact, we ended up with _______.",o:['an abundance','a jury','an influence','a charge'],a:0,en:'many → abundance',ar:'وفرة',tr:'انتهى بنا الأمر بوفرة من المتطوّعين.'},
  {q:'Once the jury was selected, the judge decided on the start date of the _______.',o:['trial','charge','command','award'],a:0,en:'jury → trial',ar:'المحاكمة',tr:'حدّد القاضي موعد المحاكمة.'},
  {q:'The drunk driver committed the _______ act of hitting and killing another driver.',o:['criminal','fair','judicial','legal'],a:0,en:'killing → criminal',ar:'إجرامي',tr:'ارتكب السائق السكران فعلاً إجرامياً.'},
  {q:'Once the police feel sure that a person did something illegal, they bring _______ against that person.',o:['charges','awards','clients','aids'],a:0,en:'illegal → charges',ar:'تهماً',tr:'توجّه الشرطة تهماً ضدّه.'},
  {q:'The company that sold the defective product had to pay an _______ to the people who were injured.',o:['award','aid','accusation','abundance'],a:0,en:'pay → award (compensation)',ar:'تعويضاً',tr:'دفعت الشركة تعويضاً للمصابين.'},
  {q:'Two runners crossed the finish line at nearly the same moment. It was very difficult to _______ the winner.',o:['determine','command','enforce','accuse'],a:0,en:'decide → determine',ar:'تحديد',tr:'صعب تحديد الفائز.'},
  {q:'A blue star on a red and white flag _______ a military family member who is serving abroad in a war.',o:['stands for','judges','interprets','commits'],a:0,en:'symbol → stands for',ar:'يرمز إلى',tr:'النجمة الزرقاء ترمز لفرد في الحرب.'},
  {q:'Admiral Green sent Vice Admiral Ford to _______ him at the meeting.',o:['represent','command','commit','accuse'],a:0,en:'instead of him → represent',ar:'يمثّله',tr:'أرسل الأدميرال نائبه ليمثّله.'},
  {q:'_______, the soldiers do PT on Mondays, Wednesdays, and Fridays.',o:['In general','For a living','Legally','Innocent'],a:0,en:'usually → in general',ar:'بشكل عامّ',tr:'بشكل عامّ يتمرّن الجنود ثلاثة أيام.'},
  {q:'The doctor prescribed medicine _______ will aid the patient.',o:['which','who','whose','where'],a:0,en:'thing → which/that',ar:'which',tr:'وصف الطبيب دواءً سيساعد المريض.'},
  {q:'Is the last Sunday in October the day _______ we turn back the clocks one hour?',o:['when','where','whose','who'],a:0,en:'day → when',ar:'when',tr:'هل آخر أحد في أكتوبر هو يوم إرجاع الساعة؟'},
  {q:'A court should be an efficient place _______ people receive justice.',o:['where','when','whose','which'],a:0,en:'place → where',ar:'where',tr:'المحكمة مكان ينال فيه الناس العدالة.'},
  {q:"He's the man _______ wife writes children's books for a living.",o:['whose','who','who\'s','which'],a:0,en:'his wife → whose',ar:'whose',tr:'هو الرجل الذي تكتب زوجته كتب أطفال.'},
  {q:'It is difficult _______ the law.',o:['interpreting','interprets','interpret','interpreted'],a:0,en:'It + be + adj + -ing',ar:'‑ing',tr:'صعب تفسير القانون.'},
  {q:'There can be _______ in class.',o:['no sleeping','not to sleep','not sleeping','no to sleep'],a:0,en:'There + no + -ing',ar:'no sleeping',tr:'ممنوع النوم في الفصل.'},
  {q:'There will be _______ at the party.',o:['dancing','will dance','to dance','dance'],a:0,en:'There be + -ing',ar:'dancing',tr:'سيكون هناك رقص في الحفلة.'},
  {q:'It was fun _______ all our old friends.',o:['seeing','saw','have seen','seen'],a:0,en:'It + adj + -ing',ar:'seeing',tr:'كان ممتعاً رؤية أصدقائنا القدامى.'},
  {q:'The letter _______ before I put the check in it. (seal)',o:['had been sealed','had sealed','has been sealed','was sealing'],a:0,en:'had been + V3',ar:'had been sealed',tr:'كانت الرسالة قد أُغلقت قبل وضع الشيك.'},
  {q:'The students _______ before the bell rang. (not notify)',o:['had not been notified','had not notified','have not been notified','were not notify'],a:0,en:'had not been + V3',ar:'had not been notified',tr:'لم يُبلَّغ الطلاب قبل الجرس.'},
  {q:'The weapons _______ before the inspection took place. (not check)',o:["hadn't been checked","hadn't checked","haven't been checked","weren't check"],a:0,en:"hadn't been + V3",ar:"hadn't been checked",tr:'لم تُفحص الأسلحة قبل التفتيش.'},
],
l4:[
  {q:'Which branch of the military did you serve in? — I was _______.',o:['in the navy','a training instructor','a career counselor','in the dining hall'],a:0,en:'branch → navy',ar:'في البحرية',tr:'في أيّ فرع خدمت؟ في البحرية.'},
  {q:'Was the soldier able to extend his enlistment? — No, _______.',o:['he lost his eligibility','the army kept him','he avoided a discharge','his conduct was good'],a:0,en:'not able → lost eligibility',ar:'فقد أهلّيته',tr:'لا، فقد أهلّيته.'},
  {q:'What is one disadvantage of military life? — You _______.',o:['are often far away from your family','get extra money for housing','can receive free medical treatment','are able to save money for college'],a:0,en:'disadvantage → far from family',ar:'بعيد عن العائلة',tr:'من سلبياتها البعد عن العائلة.'},
  {q:'Were you informed of the changes to the plan? — Yes, _______.',o:['my team leader let me know','I was never notified about them','I really had no idea about them','the boss could have told me'],a:0,en:'informed → let me know',ar:'أخبرني قائد الفريق',tr:'نعم، أخبرني قائد فريقي.'},
  {q:'What did the mechanic urge you to do? — He _______.',o:['said to bring my car in immediately','wanted to buy my car','asked me where my car was','repaired my engine'],a:0,en:'urge → strongly said',ar:'حثّني أن أحضرها',tr:'حثّني على إحضار السيّارة فوراً.'},
  {q:'Why was the employee discharged without warning? — Because _______.',o:['she broke several regulations','her performance was good','everyone respected her wishes',"she couldn't wait too long"],a:0,en:'discharged → broke rules',ar:'خالفت اللوائح',tr:'لأنها خالفت عدّة لوائح.'},
  {q:'One _______ of working for yourself is that you can set your own hours.',o:['advantage','habit','obligation','category'],a:0,en:'positive → advantage',ar:'ميزة',tr:'من مزايا العمل الحرّ تحديد ساعاتك.'},
  {q:"My uncle retired from the navy a year ago. He's a _______.",o:['veteran','recruit','command','counselor'],a:0,en:'retired → veteran',ar:'محارب قديم',tr:'عمّي محارب قديم.'},
  {q:"Paul really likes the air force and plans to sign up for 6 more years. He's going to _______.",o:['re-enlist','hesitate','escape','discharge'],a:0,en:'6 more years → re-enlist',ar:'يجدّد',tr:'سيجدّد بول خدمته.'},
  {q:"Capt Smith said he didn't have much to tell us, so the meeting would be _______.",o:['brief','flexible','fair','beneficial'],a:0,en:'not much → brief',ar:'قصيراً',tr:'الاجتماع سيكون قصيراً.'},
  {q:'What are some _______ that military personnel have?',o:['obligations','experiments','extensions','categories'],a:0,en:'duties → obligations',ar:'التزامات',tr:'ما التزامات العسكريين؟'},
  {q:"Don't let anyone in this building without proper identification. Entrance is _______ without the right identification.",o:['prohibited','squeezed','commanded','extended'],a:0,en:'not allowed → prohibited',ar:'ممنوع',tr:'الدخول ممنوع بدون هويّة.'},
  {q:'Who _______ that the money was missing?',o:['discovered','searched','requested','hesitated'],a:0,en:'found out → discovered',ar:'اكتشف',tr:'من اكتشف أنّ المال مفقود؟'},
  {q:'A proper diet and daily exercise are _______ to your health.',o:['beneficial','subject','efficient','brief'],a:0,en:'good for → beneficial',ar:'مفيدة',tr:'الغذاء والرياضة مفيدان للصحّة.'},
  {q:'Teachers can be great _______ in the lives of their students.',o:['influences','crimes','extensions','obligations'],a:0,en:'effect → influences',ar:'مؤثّرين',tr:'المعلّمون يؤثّرون في طلابهم.'},
  {q:"If you have any problems while I'm gone, don't _______ to call me.",o:['hesitate','prohibit','suggest','inform'],a:0,en:"don't wait → hesitate",ar:'تتردّد',tr:'لا تتردّد في الاتّصال.'},
  {q:"When I'm out of town, you can _______ me by e-mail.",o:['contact','discharge','influence','head'],a:0,en:'reach → contact',ar:'تتواصل',tr:'تواصل معي بالإيميل.'},
  {q:"I don't know if the supervisor will agree, but I'm going to _______ a day off.",o:['request','contact','contribute','urge'],a:0,en:'ask for → request',ar:'أطلب',tr:'سأطلب يوم إجازة.'},
  {q:'I put one word in the wrong _______.',o:['category','conduct','region','branch'],a:0,en:'group → category',ar:'فئة',tr:'وضعت كلمة في الفئة الخطأ.'},
  {q:'The chief of personnel quit, so someone else will be chosen to _______ that department.',o:['head','judge','inform','brief'],a:0,en:'lead → head',ar:'يرأس',tr:'سيُختار شخص ليرأس القسم.'},
  {q:'If soldiers perform their duties well, the army gives them an award for good _______.',o:['conduct','extension','influence','category'],a:0,en:'behavior → conduct',ar:'السلوك',tr:'جائزة حسن السلوك.'},
  {q:'The supervisor wants me to complete the assignment by Friday. → The supervisor is demanding that I _______ the assignment by Friday.',o:['complete','completes','to complete','completed'],a:0,en:'subjunctive → base verb',ar:'complete',tr:'المشرف يطالب أن أنهي المهمّة.'},
  {q:'When will Lt Sill tell Sgt Welsh to apply for a discharge? → When will Lt Sill suggest that Sgt Welsh _______ for a discharge?',o:['apply','applies','to apply','applied'],a:0,en:'base verb (no s)',ar:'apply',tr:'متى سيقترح أن يقدّم على التسريح؟'},
  {q:"Mrs. Randall told Sammy not to go beyond the sidewalk. → Mrs. Randall insisted that Sammy _______ beyond the sidewalk.",o:['not go',"doesn't go",'not to go','not goes'],a:0,en:'not + base verb',ar:'not go',tr:'أصرّت ألّا يتجاوز سامي الرصيف.'},
  {q:"The manager doesn't want us to create a new category. → The manager has asked that we _______ a new category.",o:['not create',"don't create",'not to create','not created'],a:0,en:'not + base',ar:'not create',tr:'طلب المدير ألّا ننشئ فئة جديدة.'},
  {q:"Lisa's parents want to pay for the window she broke. → Lisa's parents insist that they _______ for the window.",o:['pay','pays','to pay','paid'],a:0,en:'base verb',ar:'pay',tr:'يصرّ الوالدان أن يدفعا ثمن النافذة.'},
  {q:"There's a brief form they must fill out. → There's a brief form (for them) _______.",o:['to fill out','filling out','fill out','filled out'],a:0,en:'to-infinitive',ar:'to fill out',tr:'هناك استمارة قصيرة ليعبّئوها.'},
  {q:"That's the man we ought to recruit for the job. → That's the man (for us) _______ for the job.",o:['to recruit','recruiting','recruit','recruited'],a:0,en:'to-infinitive',ar:'to recruit',tr:'هذا الرجل الذي يجب أن نستقطبه.'},
  {q:"Jason never wastes time at work. He's a very _______ employee.",o:['efficient','brief','beneficial','subject'],a:0,en:'no waste → efficient',ar:'كفء',tr:'جيسون موظّف كفء.'},
  {q:"Military life isn't for me. I can't wait until the day of my _______.",o:['discharge','extension','influence','obligation'],a:0,en:'leave military → discharge',ar:'تسريحي',tr:'أنتظر يوم تسريحي.'},
  {q:"The president has a lot of power, but he's still _______ the same laws that everyone else is.",o:['subject to','in touch with','beyond','efficient'],a:0,en:'must follow → subject to',ar:'خاضع لـ',tr:'الرئيس خاضع لنفس القوانين.'},
  {q:"Billy hasn't passed the final exam yet, so he will be given a(n) _______ to take the test.",o:['extension','discharge','influence','category'],a:0,en:'more time → extension',ar:'تمديد',tr:'سيُعطى بيلي تمديداً.'},
  {q:"Capt Williams' decision was _______.",o:['to stay','stayed','stays','stay'],a:0,en:'is + to',ar:'to stay',tr:'قرار النقيب البقاء.'},
  {q:'His advantage is _______ the general.',o:['knowing','know','knows','knew'],a:0,en:'is + -ing',ar:'knowing',tr:'ميزته معرفة الجنرال.'},
  {q:"One of Amy's characteristics is _______ unselfish.",o:['being','should be','be','has been'],a:0,en:'is + -ing',ar:'being',tr:'من صفات آيمي أنها غير أنانية.'},
  {q:'Her duty is _______ her family.',o:['to help','helped','will help','helps'],a:0,en:'is + to',ar:'to help',tr:'واجبها مساعدة عائلتها.'},
]
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  {q:'The speed limit on a highway is 40 m.p.h. Driving at a lower speed is dangerous. (40 = ?)',o:['maximum','minimum','average'],a:1,en:'lower is dangerous → minimum',ar:'الحدّ الأدنى',tr:'السرعة الدنيا 40 ميلاً.'},
  {q:'This school is a _______ of the future in education.',o:['region','brand','model'],a:2,en:'example → model',ar:'نموذج',tr:'المدرسة نموذج لمستقبل التعليم.'},
  {q:'Ted _______ some Japanese while he was stationed on the island.',o:['picked up','took after','called off'],a:0,en:'learned → picked up',ar:'تعلّم',tr:'تعلّم تِد بعض اليابانية.'},
  {q:'In San Antonio, summer temperatures are fairly high. The _______ is 95 degrees.',o:['brand','recent','average'],a:2,en:'usual → average',ar:'المتوسّط',tr:'متوسّط الحرارة 95 درجة.'},
  {q:'The sergeant gave us _______ one hour to clean the barracks.',o:['average','approximately','abnormal'],a:1,en:'about → approximately',ar:'تقريباً',tr:'أعطانا الرقيب ساعة تقريباً.'},
  {q:"Is there a special _______ of shampoo that you'd like me to get for you?",o:['brand','region','rate'],a:0,en:'type → brand',ar:'ماركة',tr:'هل تريد ماركة شامبو معيّنة؟'},
  {q:'When they saw the accident, other drivers stopped and gave _______ to the people who were injured.',o:['aid','justice','abundance'],a:0,en:'help → aid',ar:'مساعدة',tr:'توقّف السائقون وقدّموا المساعدة.'},
  {q:'Although failing to stop at a red light is against the law, turning right after stopping is usually _______.',o:['minimum','legal','innocent'],a:1,en:'allowed → legal',ar:'قانوني',tr:'الانعطاف يميناً بعد التوقّف قانوني.'},
  {q:'According to the police, the man has broken the law many times. He has a long _______ record.',o:['innocent','criminal','effective'],a:1,en:'broken law → criminal',ar:'جنائي',tr:'لديه سجلّ جنائي طويل.'},
  {q:'To support the heavy loads they carry, large trucks have _______ rather than single tires.',o:['average','fair','dual'],a:2,en:'two → dual',ar:'مزدوجة',tr:'للشاحنات إطارات مزدوجة.'},
  {q:'A(n) _______ occupies a position of authority and is usually addressed as "Your Honor."',o:['court','judge','athlete'],a:1,en:'Your Honor → judge',ar:'قاضٍ',tr:'القاضي يُخاطب بـ «سيادتك».'},
  {q:"It's a good idea to hire a lawyer to _______ these legal documents.",o:['commit','stand for','interpret'],a:2,en:'explain → interpret',ar:'يفسّر',tr:'استأجر محامياً ليفسّر الوثائق.'},
  {q:'Clyde retired from teaching two years ago. Now he sells real estate _______.',o:['for a living','in general','abundance'],a:0,en:'job → for a living',ar:'كمصدر رزق',tr:'يبيع العقارات كمصدر رزق.'},
  {q:'The new instructors have just reported to work. Will you please _______ them on their assignments?',o:['brief','extend','prohibit'],a:0,en:'inform → brief',ar:'تطلعهم',tr:'هل تطلع المدرّبين الجدد على مهامّهم؟'},
  {q:'The Johnsons will have a party to pay back all of the people who took care of them. The Johnsons have social _______.',o:['extensions','obligations','influences'],a:1,en:'pay back → obligations',ar:'التزامات',tr:'عند عائلة جونسون التزامات اجتماعية.'},
  {q:"The Clarks live outside of the city, so they're not _______ city tax laws.",o:['beneficial to','efficient to','subject to'],a:2,en:'must follow → subject to',ar:'خاضعين لـ',tr:'ليسوا خاضعين لضرائب المدينة.'},
  {q:'Pete thought he couldn\'t be fired, but he was wrong. His boss _______ him.',o:['contacted','discharged','influenced'],a:1,en:'fired → discharged',ar:'فصله',tr:'فصله مديره.'},
  {q:'Jim just quit, and the boss is already trying to _______ someone to fill his position.',o:['inform','extend','recruit'],a:2,en:'find new employee → recruit',ar:'يستقطب',tr:'المدير يحاول استقطاب بديل.'},
  {q:"This is classical music, and that's rock music. They don't belong in the same _______.",o:['extension','category','conduct'],a:1,en:'group → category',ar:'فئة',tr:'لا ينتميان لنفس الفئة.'},
  {q:"The travel agent is _______ us to buy our tickets right away.",o:['urging','prohibiting','heading'],a:0,en:'strongly suggest → urging',ar:'تحثّنا',tr:'وكيلة السفر تحثّنا على الشراء فوراً.'},
];
EE.review=REVIEW;

// ═══════════════════════════════════════
// FINAL EXAM (الاختبار النهائي)
// ═══════════════════════════════════════
const FINAL=dedupe_by_q([
  ...EE.l1,
  ...EE.l2,
  ...EE.l3,
  ...EE.l4,
]);
EE.final=FINAL;

// ═══════════════════════════════════════
// SPELLING — write from listening
// ═══════════════════════════════════════
const SPELL_LESSONS=[
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — المدينة الأولمبية',w:[
    {e:'population',a:'السكّان',em:'👥'},{e:'athlete',a:'رياضي',em:'🏃'},{e:'appetite',a:'شهيّة',em:'🍽️'},
    {e:'scenery',a:'منظر',em:'🏞️'},{e:'approximately',a:'تقريباً',em:'≈'},{e:'maximum',a:'الحدّ الأقصى',em:'⬆️'},
    {e:'contribute',a:'يساهم',em:'🤲'},{e:'industry',a:'صناعة',em:'🏭'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — المختبر',w:[
    {e:'experiment',a:'تجربة',em:'🧪'},{e:'substance',a:'مادّة',em:'⚗️'},{e:'absorb',a:'يمتصّ',em:'🧽'},
    {e:'flexible',a:'مرن',em:'🧘'},{e:'artificial',a:'صناعي',em:'🤖'},{e:'waterproof',a:'مضادّ للماء',em:'☔'},
    {e:'squeeze',a:'يعصر',em:'🍋'},{e:'effective',a:'فعّال',em:'💪'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — العدالة',w:[
    {e:'abbreviation',a:'اختصار',em:'🔤'},{e:'criminal',a:'مجرم',em:'🦹'},{e:'justice',a:'عدالة',em:'⚖️'},
    {e:'innocent',a:'بريء',em:'😇'},{e:'illegal',a:'غير قانوني',em:'🚫'},{e:'interpret',a:'يفسّر',em:'🗣️'},
    {e:'determine',a:'يحدّد',em:'🎯'},{e:'judicial',a:'قضائي',em:'🏛️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — السلطة العسكرية',w:[
    {e:'advantage',a:'ميزة',em:'👍'},{e:'obligation',a:'التزام',em:'📌'},{e:'veteran',a:'محارب قديم',em:'🎖️'},
    {e:'counselor',a:'مستشار',em:'🧑‍🏫'},{e:'hesitate',a:'يتردّد',em:'🤔'},{e:'prohibit',a:'يحظر',em:'⛔'},
    {e:'beneficial',a:'مفيد',em:'🌱'},{e:'efficient',a:'كفء',em:'⚙️'},
  ]},
];

// ═══════════════════════════════════════
// LISTENING — لا توجد فيديوهات استماع لهذا الكتاب
// ═══════════════════════════════════════
const YT_VIDEOS=[];

// ═══════════════════════════════════════
// ROUTING MANIFEST
// ═══════════════════════════════════════
const SCREENS=['home','lscreen','rscreen','ytscreen','fscreen','vtscreen','spscreen','mkscreen'];
const SCREEN_NAMES={home:'الرئيسية',lscreen:'درس',rscreen:'المراجعة',ytscreen:'الاستماع',fscreen:'الاختبار النهائي',vtscreen:'اختبار المفردات',spscreen:'الإملاء',mkscreen:'مراجعة الأخطاء'};
