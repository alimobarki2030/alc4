// ═══════════════════════════════════════
// DATA — BOOK 20 (المستوى الرابع)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 20 instructor text
// (student pages with answers), homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book20';

const LESSON_META={
  l1:{ico:'🍳',title:'Lesson 1 — Cooking across America',sub:'الطبخ والوصفات · كلمات الكمّية · How much / many · a jar of · some of / none of'},
  l2:{ico:'🕊️',title:'Lesson 2 — Moving towards peace',sub:'السلام والأمن · المجهول المستمر is being done · what else / where else'},
  l3:{ico:'🚗',title:'Lesson 3 — Automotive Systems: Part I',sub:'الإشعال والوقود وناقل الحركة · want it to be done · الصفة بـ ive · الكلام المنقول بالماضي التام'},
  l4:{ico:'🔧',title:'Lesson 4 — Automotive Systems: Part II',sub:'التبريد والتزييت · fewer / less / the least · so that و in order to · as much as'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  {e:'recipe',a:'وصفة طبخ',em:'📖'},
  {e:'ingredient',a:'مكوّن',em:'🧂'},
  {e:'mixture',a:'خليط',em:'🥣'},
  {e:'groceries',a:'مشتريات البقالة',em:'🛒'},
  {e:'jar',a:'برطمان / مرطبان',em:'🫙'},
  {e:'label',a:'ملصق',em:'🏷️'},
  {e:'list',a:'قائمة',em:'📝'},
  {e:'set',a:'طقم / مجموعة',em:'🧰'},
  {e:'cost',a:'تكلفة',em:'💲'},
  {e:'bet',a:'رهان',em:'🎲'},
  {e:'purchase',a:'شراء / مشترى',em:'🛍️'},
  {e:'quantity',a:'كمّية',em:'⚖️'},
  {e:'vitamin',a:'فيتامين',em:'💊'},
  {e:'bake',a:'يخبز',past:'baked',pa:'خبز',em:'🍞'},
  {e:'fry',a:'يقلي',past:'fried',pa:'قلى',em:'🍳'},
  {e:'grill',a:'يشوي',past:'grilled',pa:'شوى',em:'🍖'},
  {e:'mix',a:'يخلط',past:'mixed',pa:'خلط',em:'🥄'},
  {e:'stir',a:'يحرّك',past:'stirred',pa:'حرّك',em:'🥘'},
  {e:'combine',a:'يجمع / يمزج',past:'combined',pa:'مزج',em:'🔀'},
  {e:'separate (v)',a:'يفصل',past:'separated',pa:'فصل',em:'✂️'},
  {e:'create',a:'يبتكر / يصنع',past:'created',pa:'ابتكر',em:'✨'},
  {e:'call for',a:'يتطلّب (الوصفة)',past:'called for',pa:'تطلّب',em:'📋'},
  {e:'depend on',a:'يعتمد على',past:'depended on',pa:'اعتمد',em:'🔗'},
  {e:'become of',a:'يحدث لـ / يصير مع',past:'became of',pa:'صار',em:'❓'},
  {e:'give away',a:'يتبرّع / يعطي مجاناً',past:'gave away',pa:'تبرّع',em:'🎁'},
  {e:'put off',a:'يؤجّل',past:'put off',pa:'أجّل',em:'⏸️'},
  {e:'tear up',a:'يمزّق',past:'tore up',pa:'مزّق',em:'📃'},
  {e:'bet (v)',a:'يراهن',past:'bet',pa:'راهن',em:'🤝'},
  {e:'purchase (v)',a:'يشتري',past:'purchased',pa:'اشترى',em:'💳'},
  {e:'baked',a:'مخبوز',em:'🥧'},
  {e:'fried',a:'مقلي',em:'🍟'},
  {e:'raw',a:'نيء',em:'🥩'},
  {e:'separate',a:'منفصل',em:'↔️'},
  {e:'a good deal of',a:'قدر كبير من',em:'➕'},
  {e:'a great deal of',a:'قدر كبير جداً من',em:'⏫'},
  {e:'altogether',a:'إجمالاً / تماماً',em:'🧮'},
  {e:'apart',a:'متباعد / منفصل',em:'↔️'},
  {e:'apart from',a:'باستثناء',em:'➖'},
  {e:"can't help",a:'لا يستطيع منع نفسه',em:'🤤'},
  {e:'feel like',a:'يرغب في',em:'💭'},
  {e:'from time to time',a:'من وقت لآخر',em:'🔁'},
  {e:'most',a:'معظم',em:'📊'},
  {e:'mostly',a:'غالباً / في الغالب',em:'📈'},
  {e:'on hand',a:'متوفّر',em:'✋'},
  {e:'thus',a:'وبالتالي',em:'➡️'},
],
l2:[
  {e:'peace',a:'سلام',em:'🕊️'},
  {e:'war',a:'حرب',em:'⚔️'},
  {e:'battle',a:'معركة',em:'🛡️'},
  {e:'combat',a:'قتال',em:'🪖'},
  {e:'attack',a:'هجوم',em:'💥'},
  {e:'attack (v)',a:'يهاجم',past:'attacked',pa:'هاجم',em:'⚡'},
  {e:'defense',a:'دفاع',em:'🛡️'},
  {e:'defend',a:'يدافع',past:'defended',pa:'دافع',em:'🏰'},
  {e:'enemy',a:'عدوّ',em:'👿'},
  {e:'ally',a:'حليف',em:'🤝'},
  {e:'member',a:'عضو',em:'🧑‍🤝‍🧑'},
  {e:'border',a:'حدود',em:'🚧'},
  {e:'freedom',a:'حرّية',em:'🗽'},
  {e:'property',a:'ممتلكات',em:'🏠'},
  {e:'security',a:'أمن',em:'🔐'},
  {e:'situation',a:'موقف / وضع',em:'📍'},
  {e:'threat',a:'تهديد',em:'⚠️'},
  {e:'threaten',a:'يهدّد',past:'threatened',pa:'هدّد',em:'😠'},
  {e:'alert (v)',a:'ينبّه / يحذّر',past:'alerted',pa:'نبّه',em:'🚨'},
  {e:'authorize',a:'يخوّل / يأذن',past:'authorized',pa:'خوّل',em:'🖊️'},
  {e:'call up',a:'يستدعي (للخدمة)',past:'called up',pa:'استدعى',em:'📞'},
  {e:'define',a:'يعرّف',past:'defined',pa:'عرّف',em:'📖'},
  {e:'engage',a:'يشارك / ينخرط',past:'engaged',pa:'شارك',em:'⚙️'},
  {e:'maintain',a:'يحافظ على',past:'maintained',pa:'حافظ',em:'🔧'},
  {e:'notify',a:'يُبلغ',past:'notified',pa:'أبلغ',em:'📢'},
  {e:'settle',a:'يسوّي / يحلّ',past:'settled',pa:'سوّى',em:'🤝'},
  {e:'take over',a:'يستولي / يتولّى',past:'took over',pa:'استولى',em:'👑'},
  {e:'additional',a:'إضافي',em:'➕'},
  {e:'alert',a:'متيقّظ',em:'👀'},
  {e:'on alert',a:'في حالة تأهّب',em:'🚨'},
  {e:'neutral',a:'محايد',em:'⚖️'},
  {e:'nevertheless',a:'ومع ذلك',em:'↩️'},
  {e:'secure',a:'آمن',em:'🔒'},
  {e:'take control of',a:'يسيطر على',em:'🎮'},
  {e:'take sides',a:'ينحاز لطرف',em:'👈'},
  {e:'take steps',a:'يتّخذ إجراءات',em:'👣'},
],
l3:[
  {e:'system',a:'نظام',em:'⚙️'},
  {e:'ignition',a:'الإشعال',em:'🔑'},
  {e:'spark plug',a:'شمعة الاحتراق (البوجي)',em:'⚡'},
  {e:'spark',a:'شرارة',em:'✨'},
  {e:'coil',a:'ملفّ (الإشعال)',em:'🌀'},
  {e:'distributor',a:'الموزّع',em:'🔄'},
  {e:'combustion',a:'احتراق',em:'🔥'},
  {e:'cylinder',a:'أسطوانة',em:'🛢️'},
  {e:'piston',a:'مكبس',em:'🔩'},
  {e:'valve',a:'صمّام',em:'🚰'},
  {e:'fuel injector',a:'بخّاخ الوقود',em:'⛽'},
  {e:'filter',a:'فلتر',em:'🧽'},
  {e:'pump',a:'مضخّة',em:'⛽'},
  {e:'line',a:'خطّ / أنبوب',em:'➖'},
  {e:'exhaust',a:'العادم',em:'💨'},
  {e:'transmission',a:'ناقل الحركة',em:'⚙️'},
  {e:'clutch',a:'الكلتش (القابض)',em:'🦶'},
  {e:'gear',a:'ترس / غيار',em:'⚙️'},
  {e:'pedal',a:'دوّاسة',em:'🦶'},
  {e:'pressure',a:'ضغط',em:'🎈'},
  {e:'process',a:'عملية',em:'🔁'},
  {e:'purpose',a:'غرض',em:'🎯'},
  {e:'function',a:'وظيفة',em:'🛠️'},
  {e:'accelerate',a:'يسرّع',past:'accelerated',pa:'سرّع',em:'🏎️'},
  {e:'eliminate',a:'يزيل / يستبعد',past:'eliminated',pa:'أزال',em:'❌'},
  {e:'filter (v)',a:'يرشّح',past:'filtered',pa:'رشّح',em:'🫗'},
  {e:'ignite',a:'يشعل',past:'ignited',pa:'أشعل',em:'🔥'},
  {e:'provide',a:'يوفّر',past:'provided',pa:'وفّر',em:'📦'},
  {e:'pump (v)',a:'يضخّ',past:'pumped',pa:'ضخّ',em:'💧'},
  {e:'release',a:'يطلق / يحرّر',past:'released',pa:'أطلق',em:'🕊️'},
  {e:'shift',a:'يغيّر (الغيار)',past:'shifted',pa:'غيّر',em:'🔀'},
  {e:'supply',a:'يزوّد',past:'supplied',pa:'زوّد',em:'📦'},
  {e:'transmit',a:'ينقل',past:'transmitted',pa:'نقل',em:'📡'},
  {e:'automatic',a:'أوتوماتيكي',em:'🅰️'},
  {e:'manual',a:'يدوي (عادي)',em:'✋'},
  {e:'standard',a:'عادي (قير يدوي)',em:'🔤'},
  {e:'internal',a:'داخلي',em:'🔽'},
  {e:'preventive',a:'وقائي',em:'🛡️'},
  {e:'defective',a:'معيب',em:'⚠️'},
  {e:'talkative',a:'كثير الكلام',em:'🗣️'},
  {e:'productive',a:'منتج',em:'🏭'},
],
l4:[
  {e:'antifreeze',a:'مانع التجمّد',em:'❄️'},
  {e:'coolant',a:'سائل التبريد',em:'🧊'},
  {e:'thermostat',a:'منظّم الحرارة',em:'🌡️'},
  {e:'fluid',a:'سائل',em:'💧'},
  {e:'liquid',a:'سائل',em:'🫗'},
  {e:'pipe',a:'أنبوب',em:'🧪'},
  {e:'friction',a:'احتكاك',em:'🔥'},
  {e:'lubrication',a:'تزييت',em:'🛢️'},
  {e:'maintenance',a:'صيانة',em:'🔧'},
  {e:'overhaul',a:'إصلاح شامل (عَمرة)',em:'🛠️'},
  {e:'malfunction',a:'عطل',em:'⚠️'},
  {e:'defect',a:'عيب',em:'❌'},
  {e:'estimate',a:'تقدير (سعر)',em:'🧾'},
  {e:'odometer',a:'عدّاد المسافة',em:'🔢'},
  {e:'surface',a:'سطح',em:'🌕'},
  {e:'interior',a:'داخلي / من الداخل',em:'🛋️'},
  {e:'exterior',a:'خارجي / من الخارج',em:'🏠'},
  {e:'align',a:'يضبط الاتّزان',past:'aligned',pa:'ضبط',em:'📐'},
  {e:'circulate',a:'يدور / يسري',past:'circulated',pa:'دار',em:'🔄'},
  {e:'estimate (v)',a:'يقدّر',past:'estimated',pa:'قدّر',em:'🤔'},
  {e:'look over',a:'يراجع',past:'looked over',pa:'راجع',em:'👀'},
  {e:'lubricate',a:'يزيّت',past:'lubricated',pa:'زيّت',em:'🛢️'},
  {e:'malfunction (v)',a:'يتعطّل',past:'malfunctioned',pa:'تعطّل',em:'🚫'},
  {e:'overheat',a:'تسخن زيادة',past:'overheated',pa:'سخنت',em:'🥵'},
  {e:'rebuild',a:'يعيد بناء',past:'rebuilt',pa:'أعاد بناء',em:'🏗️'},
  {e:'regulate',a:'ينظّم',past:'regulated',pa:'نظّم',em:'🎚️'},
  {e:'rub',a:'يفرك',past:'rubbed',pa:'فرك',em:'✋'},
  {e:'service',a:'يصون / يخدم',past:'serviced',pa:'صان',em:'🧰'},
  {e:'wear out',a:'يبلى',past:'wore out',pa:'بلي',em:'👟'},
  {e:'defective (adj)',a:'به عيب',em:'🚫'},
  {e:'for the purpose of',a:'بغرض',em:'🎯'},
  {e:'have a look at',a:'يلقي نظرة على',em:'🔍'},
  {e:'take a look at',a:'يلقي نظرة على',em:'👁️'},
  {e:'in order to',a:'من أجل أن',em:'➡️'},
  {e:'so (that)',a:'لكي',em:'🎯'},
  {e:'used',a:'مستعمل',em:'🚙'},
  {e:'useful',a:'مفيد',em:'👍'},
  {e:'wear and tear',a:'الاستهلاك / البلى',em:'🩹'},
  {e:'worn out',a:'بالٍ / مهترئ',em:'🥾'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'How much / How many + quantifiers', ar:'السؤال عن الكمّية: How many + معدود · How much + غير معدود · وكلمات الكمّية',
    rule:'How many + اسم جمع معدود: How many boxes do you have? · How much + غير معدود: How much coffee should I make? ونجيب بكلمات الكمّية: a few · several · many · a lot of · plenty of (معدود) · a little · much · a good / great deal of (غير معدود).',
    parts:[
      {t:'How many + جمع',d:'How many bottles did Hal drink?'},
      {t:'How much + غير معدود',d:'How much medicine do you have to take?'},
      {t:'a great deal of + غير معدود',d:'Jogging requires a great deal of energy.'},
    ],
    check:{q:'_______ water did the doctor suggest you drink every day?',o:['How much','How many','How long','How often'],a:0,en:'water (uncountable) → How much',ar:'غير معدود → How much'},
    formula:[{t:'How many',c:'v'},{t:'+ plural',c:'s'},{t:'·',c:'p'},{t:'How much',c:'k'},{t:'+ uncountable',c:'s'}],
    compare:[
      {c1:'How many apples?',c2:'How much fruit?',ar:'معدود ↔ غير معدود'},
      {c1:'several boxes',c2:'a great deal of energy',ar:'معدود ↔ غير معدود'},
    ],
    examples:[
      {s:'We have plenty of apples, but we could use some oranges.',tr:'عندنا تفّاح كثير، لكن نحتاج برتقالاً.',ar:'plenty of',ok:true},
      {s:'How many cigarettes does Sam smoke a day?',tr:'كم سيجارة يدخّن سام يومياً؟',ar:'How many',ok:true},
      {s:'How many sugar do you put?',wrong:'How many sugar',right:'How much sugar',tr:'السكّر غير معدود → How much.',ok:false},
    ]
  },
  {
    title:'Unit nouns + of', ar:'وحدات القياس: a jar of · a bag of · two gallons of',
    rule:'لنعدّ الأشياء غير المعدودة نستخدم وحدة + of: a jar of pickles · two gallons of milk · a bunch of bananas · four teaspoons of medicine · fifteen gallons of gas.',
    parts:[
      {t:'وعاء + of',d:'a jar of pickles · a bottle of water · a can of soup'},
      {t:'مقياس + of',d:'We need two gallons of milk. · eight glasses of water'},
      {t:'مجموعة + of',d:'a bunch of bananas · two packs of cigarettes · two large bags of potatoes'},
    ],
    check:{q:'How much milk do the children drink every week? — They drink two _______ milk every week.',o:['gallons of','gallon of','gallons','of gallons'],a:0,en:'number + unit(s) + of',ar:'رقم + وحدة + of'},
    formula:[{t:'number',c:'s'},{t:'+',c:'p'},{t:'unit noun',c:'v'},{t:'+',c:'p'},{t:'of + noun',c:'k'}],
    compare:[
      {c1:'two milks ✗',c2:'two gallons of milk ✓',ar:'نعدّ الوحدة'},
      {c1:'a jar of jam',c2:'a set of tools',ar:'أمثلة'},
    ],
    examples:[
      {s:'It holds fifteen gallons of gas.',tr:'يتّسع لخمسة عشر غالوناً من البنزين.',ar:'gallons of',ok:true},
      {s:'The mechanic needs a new set of tools.',tr:'الميكانيكي يحتاج طقم عدّة جديداً.',ar:'set of',ok:true},
      {s:'She needs two large bag of potatoes.',wrong:'bag of',right:'bags of',tr:'الوحدة نفسها تُجمع: bags.',ok:false},
    ]
  },
  {
    title:'Quantifier + of + the / pronoun', ar:'كلمة الكمّية + of: some of · none of · all of · both of · either of · half of',
    rule:'لما نتكلّم عن جزء من مجموعة محدّدة نستخدم الكمّية + of + the / ضمير: Some of them are really heavy. · All of the cake was eaten. · Neither of them is clean. · Both of them work for him.',
    parts:[
      {t:'all of / none of',d:"There's nothing left. All of the cake was eaten."},
      {t:'both of / either of / neither of',d:"I'll wash my two uniforms because neither of them is clean."},
      {t:'most of / half of / much of',d:'I saw most of the movie but not quite all of it.'},
    ],
    check:{q:'Mr. Fox has two sons, and _______ them work for him.',o:['both of','either of','much of','none of'],a:0,en:'two + both work',ar:'الاثنين → both of'},
    formula:[{t:'some / all / none / both …',c:'k'},{t:'+',c:'p'},{t:'of',c:'v'},{t:'+',c:'p'},{t:'the / them / it',c:'s'}],
    compare:[
      {c1:'both of them (الاثنين)',c2:'neither of them (ولا واحد)',ar:'إثبات ↔ نفي'},
      {c1:'much of it (غير معدود)',c2:'many of them (معدود)',ar:'much ↔ many'},
    ],
    examples:[
      {s:'My friends and I were too busy, so none of us went to the party.',tr:'كنّا مشغولين فلم يذهب أحد منّا.',ar:'none of us',ok:true},
      {s:'Steve divided his sandwich and gave me half of it.',tr:'قسم ستيف شطيرته وأعطاني نصفها.',ar:'half of it',ok:true},
      {s:"Peter was full, so he didn't eat many of the cake.",wrong:'many of the cake',right:'much of the cake',tr:'الكعكة هنا غير معدودة → much of.',ok:false},
    ]
  }
],
l2:[
  {
    title:'Passive progressive', ar:'المجهول المستمر: is / are being + V3 · was / were being + V3',
    rule:'لشيء يُعمل الآن أو كان يُعمل في وقت محدّد في الماضي: The letter is being written right now. · Brett\'s car was being fixed, so his friend took him to work.',
    parts:[
      {t:'الحاضر: is/are being + V3',d:"What's happening to the street? — It's being widened."},
      {t:'الماضي: was/were being + V3',d:'She used my computer while hers was being repaired.'},
      {t:'الجمع',d:"The students are being briefed. · They're being tested in the lab."},
    ],
    check:{q:'Why did Ted borrow your jacket? — Because his jacket _______.',o:['was being cleaned','is cleaning','was cleaning','being cleaned'],a:0,en:'past passive progressive',ar:'was being + V3'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'am/is/are/was/were',c:'v'},{t:'+',c:'p'},{t:'being + V3',c:'k'}],
    compare:[
      {c1:'They are painting the house. (معلوم)',c2:'The house is being painted. (مجهول)',ar:'معلوم ↔ مجهول'},
      {c1:'is being fixed (الآن)',c2:'was being fixed (وقتها)',ar:'حاضر ↔ ماضٍ'},
    ],
    examples:[
      {s:"His house is being painted.",tr:'بيته يُدهن حالياً.',ar:'is being painted',ok:true},
      {s:'The streets were closed because a building was being torn down.',tr:'أُغلقت الشوارع لأنّ مبنى كان يُهدم.',ar:'was being torn down',ok:true},
      {s:'The letter is be written right now.',wrong:'is be written',right:'is being written',tr:'نحتاج being بين is و V3.',ok:false},
    ]
  },
  {
    title:'Question word + else', ar:'what else · who else · where else · when else · how else · why else',
    rule:'else بعد أداة الاستفهام تعني «غير ذلك / آخر»: I enjoy playing soccer. — What else do you like to do? · You visited Germany and France. Where else did you go? وفي السؤال المضمّن: I\'m not sure what else we should bring.',
    parts:[
      {t:'What else / Who else',d:'I saw Bob and Fred. Who else was at the meeting?'},
      {t:'Where else / When else',d:'On Monday I go to the dentist … When else can we meet?'},
      {t:'How else / Why else',d:'There\'s no bus. How else could she have gotten to work?'},
    ],
    check:{q:'You said you visited Germany, France, and Italy. _______ did you go while you were in Europe?',o:['Where else','What else','Who else','When else'],a:0,en:'places → where else',ar:'أماكن → where else'},
    formula:[{t:'what / who / where / when / how / why',c:'k'},{t:'+',c:'p'},{t:'else',c:'v'},{t:'+',c:'p'},{t:'question',c:'s'}],
    compare:[
      {c1:'What do you like?',c2:'What else do you like?',ar:'سؤال ↔ إضافة'},
      {c1:'What else should we bring?',c2:"I'm not sure what else we should bring.",ar:'مباشر ↔ مضمّن'},
    ],
    examples:[
      {s:'Mr. Johnson, you have told us about the transportation. What else can you tell us?',tr:'ماذا يمكنك أن تخبرنا أيضاً؟',ar:'What else',ok:true},
      {s:'Ted hates the cold weather. Why else would he live in Chicago?',tr:'لأيّ سبب آخر سيعيش في شيكاغو؟',ar:'Why else',ok:true},
      {s:'Else what can you tell us?',wrong:'Else what',right:'What else',tr:'else تأتي بعد أداة الاستفهام.',ok:false},
    ]
  }
],
l3:[
  {
    title:'Volition verb + object + (to be) + V3', ar:'أريده أن يُعمل: want / need / expect + مفعول + (to be) + V3',
    rule:'لما نريد أن يُعمل شيء (مجهول): I\'d like the work (to be) finished by Friday. · I want him (to be) fired. · The store needs the bill to be paid before the end of the month.',
    parts:[
      {t:'want + شيء + to be + V3',d:'I want all my goals to be reached by next year.'},
      {t:'expect + شيء + to be + V3',d:'The police expect any unusual activity to be reported.'},
      {t:'need + شيء + to be + V3',d:'Do they need the work to be done quickly?'},
    ],
    check:{q:'Parents expect all children _______ a chance to learn.',o:['to be given','to give','be given','giving'],a:0,en:'expect + object + to be + V3',ar:'to be + V3'},
    formula:[{t:'want / need / expect',c:'v'},{t:'+',c:'p'},{t:'object',c:'s'},{t:'+',c:'p'},{t:'(to be) + V3',c:'k'}],
    compare:[
      {c1:'I want him to fix it. (هو يصلّح)',c2:'I want it (to be) fixed. (يُصلَّح)',ar:'معلوم ↔ مجهول'},
      {c1:'want the work finished',c2:'want the work to be finished',ar:'to be اختياري'},
    ],
    examples:[
      {s:'The officials want everyone to be prepared for an emergency.',tr:'المسؤولون يريدون الجميع مستعدّاً للطوارئ.',ar:'to be prepared',ok:true},
      {s:"I'd like the work finished by Friday.",tr:'أريد العمل منتهياً قبل الجمعة.',ar:'finished',ok:true},
      {s:'The store needs the bill to pay.',wrong:'to pay',right:'to be paid',tr:'الفاتورة لا تدفع نفسها → to be paid.',ok:false},
    ]
  },
  {
    title:'Verb + to be + V3', ar:'فعل + to be + V3 (أريد أن أُعامَل …): I want to be hired',
    rule:'لما الفاعل نفسه يستقبل الفعل: I want to be hired. · I prefer to be notified by e-mail. · He doesn\'t like to be bothered. · Lisa spoke slowly to be understood by the students.',
    parts:[
      {t:'want / hope + to be + V3',d:'She wants to be promoted to the new position.'},
      {t:'like / hate + to be + V3',d:'They hate to be given a lot of homework.'},
      {t:'need / wait + to be + V3',d:"The dog needs to be walked. · He waited to be called into the doctor's office."},
    ],
    check:{q:'I prefer _______ by e-mail.',o:['to be notified','to notify','be notified','notifying'],a:0,en:'to be + V3',ar:'to be + V3'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'want / like / need …',c:'v'},{t:'+',c:'p'},{t:'to be + V3',c:'k'}],
    compare:[
      {c1:'I want to hire someone. (أنا أوظّف)',c2:'I want to be hired. (يوظّفوني)',ar:'معلوم ↔ مجهول'},
      {c1:'to be called',c2:'to be walked',ar:'أمثلة'},
    ],
    examples:[
      {s:"He doesn't like to be bothered by the neighborhood children.",tr:'لا يحبّ أن يزعجه أطفال الحيّ.',ar:'to be bothered',ok:true},
      {s:'Lisa spoke slowly to be understood by the students.',tr:'تكلّمت ليزا ببطء ليفهمها الطلاب.',ar:'to be understood',ok:true},
      {s:'She wants to promoted.',wrong:'to promoted',right:'to be promoted',tr:'نحتاج be قبل V3.',ok:false},
    ]
  },
  {
    title:'Adjectives with -ive / -tive', ar:'تكوين الصفة بـ ive / tive: prevent → preventive',
    rule:'نضيف ‑ive أو ‑tive للفعل أو الاسم لنصنع صفة: prevent → preventive · communicate → communicative · defect → defective · talk → talkative · produce → productive · repeat → repetitive.',
    parts:[
      {t:'فعل + ive',d:"Having the car serviced regularly is preventive maintenance."},
      {t:'اسم + ive',d:'Let me know if you find any defective parts.'},
      {t:'تغيير الإملاء',d:'repeat → repetitive · produce → productive'},
    ],
    check:{q:"Mike says that Sue talks all the time. She's a very _______ person.",o:['talkative','talking','talks','talker'],a:0,en:'talk → talkative',ar:'كثيرة الكلام'},
    formula:[{t:'verb / noun',c:'v'},{t:'+',c:'p'},{t:'‑ive / ‑tive',c:'k'},{t:'=',c:'p'},{t:'adjective',c:'s'}],
    compare:[
      {c1:'The reporter repeats the information.',c2:"He's repetitive.",ar:'فعل ↔ صفة'},
      {c1:'defect (عيب)',c2:'defective (معيب)',ar:'اسم ↔ صفة'},
    ],
    examples:[
      {s:"It's a very productive farm that delivers big harvests.",tr:'مزرعة منتجة جداً.',ar:'productive',ok:true},
      {s:'Ms. Simpson creates many communicative activities.',tr:'السيّدة سيمبسون تصمّم أنشطة تواصلية.',ar:'communicative',ok:true},
      {s:'Let me know if you find any defect parts.',wrong:'defect parts',right:'defective parts',tr:'قبل الاسم نحتاج الصفة.',ok:false},
    ]
  },
  {
    title:'Reported speech: past → past perfect', ar:'الكلام المنقول: الماضي البسيط → الماضي التام',
    rule:'لما ننقل جملة بالماضي البسيط بفعل said / told، نحوّلها للماضي التام: "I ate breakfast before the briefing." → Lt Davis said he\'d eaten breakfast before the briefing.',
    parts:[
      {t:'ate → had eaten',d:"Lt Davis said he'd eaten breakfast before the briefing."},
      {t:'inspected → had inspected',d:'Capt Jones said that he had inspected his soldiers.'},
      {t:'were divorced → had been divorced',d:'Al told me that they had been divorced.'},
    ],
    check:{q:'"I made my son do his homework." → Gina said that she _______ her son do his homework.',o:['had made','made','has made','was made'],a:0,en:'past → past perfect',ar:'ماضٍ → had + V3'},
    formula:[{t:'said / told (that)',c:'v'},{t:'+',c:'p'},{t:'subject',c:'s'},{t:'+',c:'p'},{t:'had + V3',c:'k'}],
    compare:[
      {c1:'"I inquired about courses."',c2:'Beth said she had inquired about courses.',ar:'مباشر ↔ منقول'},
      {c1:'"My family insisted on going."',c2:'He said his family had insisted on going.',ar:'أمثلة'},
    ],
    examples:[
      {s:'Delia told me that she had put up with her boss for a long time.',tr:'قالت ديليا إنها تحمّلت مديرها طويلاً.',ar:'had put up with',ok:true},
      {s:'He said his family had insisted on going on a trip.',tr:'قال إنّ عائلته أصرّت على السفر.',ar:'had insisted',ok:true},
      {s:'Beth said she has inquired about courses.',wrong:'has inquired',right:'had inquired',tr:'بعد said الماضي التام had.',ok:false},
    ]
  }
],
l4:[
  {
    title:'Comparative & superlative quantifiers', ar:'مقارنة الكمّيات: more / the most · fewer / the fewest · less / the least',
    rule:'more / the most مع المعدود وغير المعدود · fewer / the fewest مع المعدود · less / the least مع غير المعدود: I have little time, Helen has less time, and Jack has the least. · He has the fewest cows of all the farmers.',
    parts:[
      {t:'fewer / the fewest (معدود)',d:'There are fewer lights on Main Street.'},
      {t:'less / the least (غير معدود)',d:'Math gives me less trouble than English does.'},
      {t:'more / the most',d:"Kenny's got the most energy of any child I've known."},
    ],
    check:{q:"Farmer Floyd doesn't have many cows. In fact, he has _______ cows of all the farmers.",o:['the fewest','the least','fewer','less'],a:0,en:'cows (countable) + of all → the fewest',ar:'معدود + of all → the fewest'},
    formula:[{t:'fewer / the fewest',c:'s'},{t:'+ countable',c:'v'},{t:'·',c:'p'},{t:'less / the least',c:'k'},{t:'+ uncountable',c:'v'}],
    compare:[
      {c1:'fewer people',c2:'less time',ar:'معدود ↔ غير معدود'},
      {c1:'less (اثنان)',c2:'the least (الكلّ)',ar:'مقارنة ↔ تفضيل'},
    ],
    examples:[
      {s:'Terry\'s brother speaks the least of all his brothers and sisters.',tr:'أخو تيري الأقلّ كلاماً بين إخوته.',ar:'the least',ok:true},
      {s:'Jack uses more sugar in his coffee than I do.',tr:'جاك يضع سكّراً أكثر منّي.',ar:'more',ok:true},
      {s:'There are less lights on Main Street.',wrong:'less lights',right:'fewer lights',tr:'lights معدود → fewer.',ok:false},
    ]
  },
  {
    title:'so (that) / in order to (purpose)', ar:'الغرض: so (that) + جملة · in order to + فعل · for the purpose of + ‑ing',
    rule:'so (that) + فاعل + can / could / will: I went to the mountains so that I could get some fresh air. · in order to + فعل: Sally is saving her money in order to buy a car. · for the purpose of + ‑ing: I joined for the purpose of serving my country.',
    parts:[
      {t:'so that + can / could',d:"I'm going to the library so that I can study for my test."},
      {t:'in order to + فعل',d:'Lt Bryan went to the military academy in order to become an officer.'},
      {t:'because (السبب)',d:"He's driving fast because he's late."},
    ],
    check:{q:'Lt Bryan went to the military academy _______ become an officer.',o:['in order to','such as','in place of','so that'],a:0,en:'+ base verb → in order to',ar:'+ فعل → in order to'},
    formula:[{t:'so (that) + subject + can',c:'k'},{t:'·',c:'p'},{t:'in order to + verb',c:'v'},{t:'·',c:'p'},{t:'for the purpose of + ‑ing',c:'s'}],
    compare:[
      {c1:'so that I could travel',c2:'in order to travel',ar:'جملة ↔ فعل'},
      {c1:'because I wanted to travel (سبب)',c2:'so that I could travel (غرض)',ar:'because ↔ so that'},
    ],
    examples:[
      {s:"I'm setting the alarm so I can get to work early tomorrow.",tr:'أضبط المنبّه لكي أصل العمل مبكراً.',ar:'so I can',ok:true},
      {s:'I joined the military for the purpose of serving my country.',tr:'التحقت بالجيش بغرض خدمة بلدي.',ar:'for the purpose of',ok:true},
      {s:"I'm exercising so that I lose weight in order.",wrong:'so that … in order',right:"so that I'll lose weight",tr:'لا نجمع الأداتين؛ so that + جملة.',ok:false},
    ]
  },
  {
    title:'as much / as many (+ noun) + as', ar:'المساواة في الكمّية: as much (+ غير معدود) as · as many (+ جمع) as',
    rule:'للمساواة في الكمّية: This glass holds as much water as that glass. · Harry ate as many pieces of cake as Jimmy did. وللنفي: Peggy doesn\'t earn as much as Sally does.',
    parts:[
      {t:'as much + غير معدود + as',d:"Nancy doesn't use as much sugar as Steve."},
      {t:'as many + جمع + as',d:'Harry ate as many pieces of cake as Jimmy did.'},
      {t:'بدون اسم',d:"Peggy doesn't earn as much as Sally does."},
    ],
    check:{q:"Col Evans _______ civilians as Col Travis does.",o:["doesn't supervise as many","doesn't supervise as much","supervises as more","doesn't supervise many as"],a:0,en:'civilians (countable) → as many',ar:'معدود → as many'},
    formula:[{t:'as much / as many',c:'v'},{t:'+',c:'p'},{t:'(noun)',c:'s'},{t:'+',c:'p'},{t:'as + B',c:'k'}],
    compare:[
      {c1:'as much water as',c2:'as many glasses as',ar:'غير معدود ↔ معدود'},
      {c1:'as much as (مساواة)',c2:"not as much as (أقلّ)",ar:'إثبات ↔ نفي'},
    ],
    examples:[
      {s:'This glass holds as much water as that glass.',tr:'هذا الكأس يتّسع لنفس كمّية الماء.',ar:'as much water as',ok:true},
      {s:"Peggy doesn't earn as much as Sally does.",tr:'بيغي لا تكسب بقدر سالي.',ar:'not as much as',ok:true},
      {s:'Harry ate as much pieces as Jimmy.',wrong:'as much pieces',right:'as many pieces',tr:'pieces معدود → as many.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WO — رتّب الجملة (word order)
// ═══════════════════════════════════════
const WO={
l1:[
  {words:['How','many','boxes','do','you','have'],ans:'How many boxes do you have?',tr:'كم صندوقاً عندك؟',ar:'How many'},
  {words:['How','much','coffee','should','I','make'],ans:'How much coffee should I make?',tr:'كم قهوة أصنع؟',ar:'How much'},
  {words:['We','need','two','gallons','of','milk'],ans:'We need two gallons of milk.',tr:'نحتاج غالونين من الحليب.',ar:'gallons of'},
  {words:['Some','of','them','are','really','heavy'],ans:'Some of them are really heavy.',tr:'بعضها ثقيل جداً.',ar:'some of'},
  {words:['All','of','the','cake','was','eaten'],ans:'All of the cake was eaten.',tr:'أُكلت الكعكة كلّها.',ar:'all of'},
  {words:['The','recipe','calls','for','three','eggs'],ans:'The recipe calls for three eggs.',tr:'الوصفة تتطلّب ثلاث بيضات.',ar:'call for'},
  {words:['Jogging','requires','a','great','deal','of','energy'],ans:'Jogging requires a great deal of energy.',tr:'الهرولة تتطلّب طاقة كبيرة.',ar:'a great deal of'},
],
l2:[
  {words:['The','letter','is','being','written','right','now'],ans:'The letter is being written right now.',tr:'الرسالة تُكتب الآن.',ar:'is being'},
  {words:['His','car','was','being','fixed'],ans:'His car was being fixed.',tr:'كانت سيّارته تُصلح.',ar:'was being'},
  {words:['The','students','are','being','briefed'],ans:'The students are being briefed.',tr:'الطلاب يتلقّون إيجازاً.',ar:'are being'},
  {words:['What','else','do','you','like','to','do'],ans:'What else do you like to do?',tr:'ماذا تحبّ أن تفعل أيضاً؟',ar:'what else'},
  {words:['Who','else','was','at','the','meeting'],ans:'Who else was at the meeting?',tr:'من كان أيضاً في الاجتماع؟',ar:'who else'},
  {words:["I'm",'not','sure','what','else','we','should','bring'],ans:"I'm not sure what else we should bring.",tr:'لست متأكّداً ماذا نحضر أيضاً.',ar:'what else'},
  {words:['Neutral','nations',"don't",'take','sides'],ans:"Neutral nations don't take sides.",tr:'الدول المحايدة لا تنحاز.',ar:'take sides'},
],
l3:[
  {words:["I'd",'like','the','work','finished','by','Friday'],ans:"I'd like the work finished by Friday.",tr:'أريد العمل منتهياً قبل الجمعة.',ar:'want + V3'},
  {words:['Parents','expect','all','children','to','be','given','a','chance'],ans:'Parents expect all children to be given a chance.',tr:'يتوقّع الآباء أن يُعطى كلّ الأطفال فرصة.',ar:'to be given'},
  {words:['I','want','to','be','hired'],ans:'I want to be hired.',tr:'أريد أن أُوظَّف.',ar:'to be hired'},
  {words:['The','dog','needs','to','be','walked'],ans:'The dog needs to be walked.',tr:'الكلب يحتاج أن يُمشّى.',ar:'to be walked'},
  {words:["He's",'a','very','talkative','person'],ans:"He's a very talkative person.",tr:'هو شخص كثير الكلام.',ar:'‑ive'},
  {words:['He','said',"he'd",'eaten','breakfast','before','the','briefing'],ans:"He said he'd eaten breakfast before the briefing.",tr:'قال إنه أفطر قبل الإيجاز.',ar:'had eaten'},
  {words:['The','spark','plug','ignites','the','fuel'],ans:'The spark plug ignites the fuel.',tr:'شمعة الاحتراق تشعل الوقود.',ar:'ignite'},
],
l4:[
  {words:['I','have','little','time','Helen','has','less','time'],ans:'I have little time. Helen has less time.',tr:'وقتي قليل، وهيلين وقتها أقلّ.',ar:'less'},
  {words:['Jack','has','the','least','time'],ans:'Jack has the least time.',tr:'جاك وقته الأقلّ.',ar:'the least'},
  {words:['This','glass','holds','as','much','water','as','that','glass'],ans:'This glass holds as much water as that glass.',tr:'هذا الكأس يتّسع بقدر ذلك الكأس.',ar:'as much as'},
  {words:['I','went','to','the','mountains','so','that','I','could','get','fresh','air'],ans:'I went to the mountains so that I could get fresh air.',tr:'ذهبت للجبال لأستنشق هواءً نقياً.',ar:'so that'},
  {words:['She','is','saving','money','in','order','to','buy','a','car'],ans:'She is saving money in order to buy a car.',tr:'تدّخر المال لتشتري سيّارة.',ar:'in order to'},
  {words:['Oil','reduces','friction'],ans:'Oil reduces friction.',tr:'الزيت يقلّل الاحتكاك.',ar:'friction'},
  {words:['The','thermostat','regulates','temperature'],ans:'The thermostat regulates temperature.',tr:'منظّم الحرارة ينظّم الحرارة.',ar:'regulate'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  {q:'Was your new car expensive? — No, the _______ was reasonable.',o:['cost','list','set','bet'],a:0,en:'price → cost',ar:'التكلفة',tr:'هل كانت سيّارتك غالية؟ لا، تكلفتها معقولة.'},
  {q:'Why is Dan taking vitamins? — Because he _______.',o:['wants to be healthier','needs to open the bottle','likes to go to the dentist',"doesn't eat candy"],a:0,en:'vitamins → healthier',ar:'يريد صحّة أفضل',tr:'لماذا يأخذ دان فيتامينات؟ يريد صحّة أفضل.'},
  {q:'Did you make a bet on the basketball game? — Yes, I really hope that _______.',o:['my team will win','I get a phone call','the game gets cancelled','I find a job'],a:0,en:'bet → team win',ar:'يفوز فريقي',tr:'نعم، أتمنّى يفوز فريقي.'},
  {q:"Where can I buy some groceries? — There's a _______ around the corner.",o:['supermarket','computer store','bank','restaurant'],a:0,en:'groceries → supermarket',ar:'سوبرماركت',tr:'هناك سوبرماركت قريب.'},
  {q:"Does this can of soup have carrots in it? — I don't know. You'll have to _______.",o:['read the label','make a list','buy some groceries','close the jar'],a:0,en:'ingredients → label',ar:'اقرأ الملصق',tr:'اقرأ الملصق لتعرف.'},
  {q:"How is Karen going to cook the fish? — She's going to _______ it.",o:['fry','mix','purchase','stir'],a:0,en:'cook → fry',ar:'تقليه',tr:'ستقلي السمك.'},
  {q:'The boss put off the meeting until _______.',o:['next month','yesterday','three weeks ago','last night'],a:0,en:'put off → future',ar:'الشهر القادم',tr:'أجّل المدير الاجتماع للشهر القادم.'},
  {q:'Jogging requires a great deal of _______.',o:['energy','friends','money','groceries'],a:0,en:'jogging → energy',ar:'طاقة',tr:'الهرولة تتطلّب طاقة كبيرة.'},
  {q:'You can cook this chicken by _______ it.',o:['grilling','creating','listing','labeling'],a:0,en:'cook → grill',ar:'شويه',tr:'تطبخ الدجاج بشويه.'},
  {q:"I enjoyed the party even though I didn't know anyone _______ my friend.",o:['apart from','altogether','apart','thus'],a:0,en:'except → apart from',ar:'باستثناء',tr:'لم أعرف أحداً باستثناء صديقي.'},
  {q:"Jessica's alarm clock is broken. _______, she was late to work this morning.",o:['Thus','However','Usually','Apart'],a:0,en:'result → thus',ar:'وبالتالي',tr:'منبّهها خربان، وبالتالي تأخّرت.'},
  {q:'Don has $6, Kathy has $10, Mike has $2. They have 18 dollars _______.',o:['altogether','apart','mostly','thus'],a:0,en:'total → altogether',ar:'إجمالاً',tr:'معهم 18 دولاراً إجمالاً.'},
  {q:'Our company has _______ a new policy about taking leave.',o:['created','torn','mixed','fried'],a:0,en:'make → created',ar:'وضعت',tr:'وضعت شركتنا سياسة جديدة للإجازات.'},
  {q:'My cousin was tired, so he _______ going to the concert.',o:["didn't feel like","couldn't help","didn't depend on",'called for'],a:0,en:"tired → didn't feel like",ar:'لم يرغب',tr:'ابن عمّي متعب فلم يرغب بالذهاب.'},
  {q:'Our bodies are _______ made up of water.',o:['mostly','altogether','more','apart'],a:0,en:'mainly → mostly',ar:'غالباً',tr:'أجسامنا مكوّنة غالباً من الماء.'},
  {q:"My mother's famous chocolate cake calls for _______.",o:['butter and sugar','a new living room','five guests','a set of tools'],a:0,en:'recipe → ingredients',ar:'زبدة وسكّر',tr:'كعكة أمّي تتطلّب زبدة وسكّراً.'},
  {q:"I _______ my old TV because I didn't need it anymore.",o:['gave away','took up','put off','tore up'],a:0,en:"don't need → gave away",ar:'تبرّعت به',tr:'تبرّعت بتلفازي القديم.'},
  {q:'The mechanic needs a new _______ of tools to fix the car.',o:['set','jar','bet','list'],a:0,en:'tools → set',ar:'طقم',tr:'الميكانيكي يحتاج طقم عدّة.'},
  {q:'Oil will _______ from water.',o:['separate','mix','combine','stir'],a:0,en:'oil and water → separate',ar:'ينفصل',tr:'الزيت ينفصل عن الماء.'},
  {q:'You should ask a real estate agent to help you with the _______ of a new home.',o:['purchase','label','mixture','recipe'],a:0,en:'buy → purchase',ar:'شراء',tr:'اطلب مساعدة وكيل عقاري في شراء البيت.'},
  {q:'a set = ?',o:['things that form a group','glass container','to buy','not together'],a:0,en:'set',ar:'مجموعة',tr:'set: أشياء تشكّل مجموعة.'},
  {q:'to purchase = ?',o:['to buy','to mix','not together','glass container'],a:0,en:'purchase = buy',ar:'يشتري',tr:'purchase = يشتري.'},
  {q:'a jar = ?',o:['glass container','items written one after the other','to mix','to buy'],a:0,en:'jar',ar:'برطمان',tr:'jar: وعاء زجاجي.'},
  {q:"Don't let the dog _______ the newspaper!",o:['tear up','give away','become of','bet'],a:0,en:'destroy paper → tear up',ar:'يمزّق',tr:'لا تدع الكلب يمزّق الجريدة!'},
  {q:'The best things for your health are _______ vegetables.',o:['raw','fried','baked','combined'],a:0,en:'healthy → raw',ar:'نيئة',tr:'الخضار النيئة أفضل لصحّتك.'},
  {q:'Whatever _______ Tim Allen? I haven\'t heard anything about him in years.',o:['became of','gave away','called for','depended on'],a:0,en:'happened to → became of',ar:'ماذا حدث لـ',tr:'ماذا حدث لتيم ألن؟'},
  {q:"There's nothing left. _______ the cake was eaten.",o:['All of','Both of','Either of','Many of'],a:0,en:'nothing left → all of',ar:'كلّ',tr:'لم يبقَ شيء، أُكلت كلّها.'},
  {q:"I'll have to wash my two uniforms because _______ them is clean.",o:['neither of','either of','both of','all of'],a:0,en:'not clean → neither of',ar:'ولا واحد',tr:'ولا واحد من الزيّين نظيف.'},
  {q:'Peter was full, so he didn\'t eat _______ the cake.',o:['much of','many of','few of','both of'],a:0,en:'uncountable → much of',ar:'كثيراً من',tr:'بيتر شبعان، لم يأكل كثيراً من الكعكة.'},
  {q:'Both of those shirts are nice, so you could wear _______ them tonight.',o:['either of','neither of','all of','none of'],a:0,en:'one of two → either of',ar:'أيّاً منهما',tr:'تقدر تلبس أيّاً منهما.'},
  {q:'How many potatoes does Aunt Sally need? — She needs two large _______ potatoes.',o:['bags of','bag of','bags','of bags'],a:0,en:'unit + of',ar:'أكياس من',tr:'تحتاج كيسين كبيرين من البطاطس.'},
],
l2:[
  {q:'Do you own any land? — Yes, we have three _______.',o:['properties','members','enemies','situations'],a:0,en:'land → properties',ar:'عقارات',tr:'هل تملك أرضاً؟ عندنا ثلاثة عقارات.'},
  {q:"Do you know what this new word means? — No, I can't _______ it.",o:['define','notify','alert','threaten'],a:0,en:'meaning → define',ar:'أعرّفها',tr:'لا أستطيع تعريفها.'},
  {q:'Do you have good security in your apartment building? — Yes, I feel quite _______.',o:['safe','tired','hungry','neutral'],a:0,en:'security → safe',ar:'آمن',tr:'نعم، أشعر بالأمان.'},
  {q:'Did the family lose their house in the fire? — Yes, it was a(n) _______.',o:['terrible situation','nice freedom','important security','difficult war'],a:0,en:'lose house → terrible situation',ar:'موقف صعب',tr:'نعم، كان موقفاً مؤلماً.'},
  {q:'Why was it difficult for the soldiers to guard the base? — Because they had to _______.',o:['remain alert all night','notify their subordinates','settle the area','sleep in their beds'],a:0,en:'guard → alert',ar:'يبقوا متيقّظين',tr:'كان عليهم البقاء متيقّظين طوال الليل.'},
  {q:'What is the main job of the military? — It _______.',o:['defends the country','settles arguments','rescues people','builds new roads'],a:0,en:'military → defends',ar:'يدافع عن البلد',tr:'الجيش يدافع عن البلد.'},
  {q:'The new barricade will make _______ of the military installation easier.',o:['defense','destruction','guidance','threat'],a:0,en:'barricade → defense',ar:'الدفاع',tr:'الحاجز سيسهّل الدفاع عن القاعدة.'},
  {q:'Matt _______ in many different activities at his school.',o:['engages','threatens','maintains','notifies'],a:0,en:'participate → engages',ar:'يشارك',tr:'مات يشارك في أنشطة كثيرة.'},
  {q:'The US is a _______ of NATO.',o:['member','defense','war','border'],a:0,en:'NATO → member',ar:'عضو',tr:'أمريكا عضو في الناتو.'},
  {q:'Neutral nations _______.',o:["don't take sides",'attack other nations',"don't have weapons",'take control'],a:0,en:'neutral → no sides',ar:'لا تنحاز',tr:'الدول المحايدة لا تنحاز.'},
  {q:'The dog _______ the man when he entered the house.',o:['attacked','took over','authorized','defined'],a:0,en:'dog → attacked',ar:'هاجم',tr:'هاجم الكلب الرجل.'},
  {q:'During a war, the president can call up _______.',o:['soldiers','borders','threats','properties'],a:0,en:'call up → soldiers',ar:'جنوداً',tr:'في الحرب يستدعي الرئيس الجنود.'},
  {q:'After the election, the new mayor _______ control of the city government.',o:['took over','threatened','notified','defended'],a:0,en:'took over control',ar:'تولّى',tr:'تولّى العمدة الجديد إدارة المدينة.'},
  {q:'A car gives you freedom because _______.',o:['you can go anywhere you want','the gas tank must be filled','it usually has four doors','it is expensive'],a:0,en:'freedom → go anywhere',ar:'تذهب أينما تريد',tr:'السيّارة تعطيك حرّية التنقّل.'},
  {q:'The two brothers settled the argument by _______.',o:['reaching an agreement','fighting all the time','losing their tempers','calling the police'],a:0,en:'settle → agreement',ar:'الاتّفاق',tr:'حلّ الأخوان الخلاف بالاتّفاق.'},
  {q:'To win the race, John had to _______ his fast speed.',o:['maintain','notify','attack','define'],a:0,en:'keep → maintain',ar:'يحافظ على',tr:'كان عليه الحفاظ على سرعته.'},
  {q:'The boy was hungry, so he took a(n) _______ bowl of rice.',o:['additional','alert','neutral','secure'],a:0,en:'more → additional',ar:'إضافي',tr:'كان جائعاً فأخذ صحناً إضافياً.'},
  {q:'The lieutenant was _______ to order uniforms for the privates.',o:['authorized','defended','settled','threatened'],a:0,en:'permission → authorized',ar:'مخوّل',tr:'الملازم مخوّل بطلب الأزياء.'},
  {q:'Larry hates to go shopping. _______, he went to the mall with his wife.',o:['Nevertheless','Therefore','In addition','Thus'],a:0,en:'contrast → nevertheless',ar:'ومع ذلك',tr:'لاري يكره التسوّق، ومع ذلك ذهب.'},
  {q:'The hurricane remains a _______ to the coastal region.',o:['threat','combat','member','peace'],a:0,en:'danger → threat',ar:'تهديد',tr:'الإعصار ما زال يهدّد الساحل.'},
  {q:"I'd like to build a fence along the _______ of my property.",o:['border','situation','ally','threat'],a:0,en:'edge → border',ar:'حدود',tr:'أريد بناء سياج على حدود أرضي.'},
  {q:'Mr. Johnson, you have told us about the transportation on the base. _______ can you tell us?',o:['What else','Where else','When else','Who else'],a:0,en:'more information → what else',ar:'ماذا أيضاً',tr:'ماذا يمكنك أن تخبرنا أيضاً؟'},
  {q:'On Monday I go to the dentist; on Tuesday I go to the barber. _______ can we meet?',o:['When else','Where else','What else','Why else'],a:0,en:'time → when else',ar:'متى أيضاً',tr:'متى يمكن أن نلتقي غير ذلك؟'},
  {q:'I remember seeing Bob and Fred. _______ was at the meeting?',o:['Who else','What else','Where else','How else'],a:0,en:'people → who else',ar:'من أيضاً',tr:'من كان أيضاً في الاجتماع؟'},
  {q:"Gina's car is being repaired. There's no bus stop near her house. _______ could she have gotten to work?",o:['How else','Why else','Who else','When else'],a:0,en:'method → how else',ar:'كيف غير ذلك',tr:'كيف كانت ستصل للعمل غير ذلك؟'},
  {q:"What's going on at Fred's house? — His house _______.",o:['is being painted','is painting','was painted','being painted'],a:0,en:'now → is being + V3',ar:'is being painted',tr:'بيت فريد يُدهن الآن.'},
  {q:'Where are the students? — They _______ in the lab.',o:['are being tested','are testing','is being tested','being tested'],a:0,en:'are being + V3',ar:'are being tested',tr:'الطلاب يُختبرون في المختبر.'},
  {q:'Why did Mike ride to work with you? — Because his car _______.',o:['was being fixed','is being fixed','was fixing','being fixed'],a:0,en:'past → was being + V3',ar:'was being fixed',tr:'لأنّ سيّارته كانت تُصلح.'},
  {q:'Marge did not take sides in the argument. She remained _______.',o:['neutral','secure','alert','additional'],a:0,en:'no sides → neutral',ar:'محايدة',tr:'بقيت مارج محايدة.'},
  {q:'Sgt Lopez said that this area was free from danger. He said that it was _______.',o:['secure','neutral','alert','settled'],a:0,en:'no danger → secure',ar:'آمن',tr:'قال إنّ المنطقة آمنة.'},
  {q:'The opposite of war is _______.',o:['peace','combat','battle','defense'],a:0,en:'war ↔ peace',ar:'السلام',tr:'عكس الحرب السلام.'},
  {q:"Who's going to _______ Sgt Peterson of his promotion?",o:['notify','settle','maintain','alert'],a:0,en:'tell → notify',ar:'يُبلغ',tr:'من سيُبلغ الرقيب بترقيته؟'},
],
l3:[
  {q:'Does Lisa\'s car have a manual transmission? — Yes, she has to _______ it herself.',o:['shift','accelerate','ignite','stop'],a:0,en:'manual → shift',ar:'تغيّر الغيار',tr:'نعم، تغيّر الغيار بنفسها.'},
  {q:'What should you do to water from lakes or rivers before you drink it? — You should _______ it.',o:['filter','provide','transmit','eliminate'],a:0,en:'clean water → filter',ar:'ترشّحه',tr:'يجب أن ترشّح الماء.'},
  {q:'Did you supply equipment to the soldiers for the mission? — Yes, I _______.',o:['gave them everything','told them the truth','went with them','ate at the BX'],a:0,en:'supply → gave',ar:'أعطيتهم كلّ شيء',tr:'نعم، أعطيتهم كلّ شيء.'},
  {q:'Did Ben have any internal injuries from the car accident? — Yes, he had _______.',o:['bleeding in his stomach','a cold','a cut on his ear','a very bad cough'],a:0,en:'internal → inside',ar:'نزيف داخلي',tr:'كان عنده نزيف في المعدة.'},
  {q:'How do I shift these gears? — First, you need to _______.',o:['step on the clutch','fill the tank','clean the filter','check the pump'],a:0,en:'shift gears → clutch',ar:'تدوس الكلتش',tr:'أوّلاً دُس على الكلتش.'},
  {q:'Is the information on this form complete? — No. You should _______ more.',o:['provide','eliminate','settle','alert'],a:0,en:'more info → provide',ar:'تقدّم',tr:'لا، قدّم معلومات أكثر.'},
  {q:'The _______ sends gas into the cylinder.',o:['fuel injector','coil','clutch','pedal'],a:0,en:'gas → fuel injector',ar:'بخّاخ الوقود',tr:'بخّاخ الوقود يرسل الوقود للأسطوانة.'},
  {q:'The player was _______ from the game for his bad behavior.',o:['eliminated','ignited','accelerated','released'],a:0,en:'removed → eliminated',ar:'استُبعد',tr:'استُبعد اللاعب لسوء سلوكه.'},
  {q:'The heart _______ blood through the body.',o:['pumps','functions','combines','filters'],a:0,en:'heart → pumps',ar:'يضخّ',tr:'القلب يضخّ الدم.'},
  {q:"We tried to start a fire, but we couldn't get a _______.",o:['spark','line','lever','valve'],a:0,en:'fire → spark',ar:'شرارة',tr:'لم نستطع الحصول على شرارة.'},
  {q:'A standard transmission requires you to _______.',o:['change the gears yourself','turn on the air conditioner','release the distributor','fill the coolant'],a:0,en:'standard = manual',ar:'تغيّر الغيار بنفسك',tr:'القير العادي يتطلّب تغيير الغيار بنفسك.'},
  {q:'Power is _______ from the crankshaft to the driveshaft.',o:['transmitted','filtered','pumped','ignited'],a:0,en:'move power → transmitted',ar:'تُنقل',tr:'القدرة تُنقل من عمود المرفق.'},
  {q:'The students were _______ early to attend the graduation ceremony.',o:['released','listed','created','ignited'],a:0,en:'let go → released',ar:'أُطلق سراحهم',tr:'سُمح للطلاب بالخروج مبكراً.'},
  {q:"What's the _______ of a clutch in a standard transmission?",o:['function','label','threat','pressure'],a:0,en:'job → function',ar:'وظيفة',tr:'ما وظيفة الكلتش؟'},
  {q:'Some musical instruments have _______ that can be moved to make different sounds.',o:['valves','lines','labels','pedals'],a:0,en:'instrument → valves',ar:'صمّامات',tr:'بعض الآلات فيها صمّامات.'},
  {q:'A distributor is part of the _______ system.',o:['ignition','fuel','brake','cooling'],a:0,en:'distributor → ignition',ar:'الإشعال',tr:'الموزّع جزء من نظام الإشعال.'},
  {q:'Checking in at the airport is a process because _______.',o:['there are many steps','you need a suitcase','it occurs every day','it is fast'],a:0,en:'process → steps',ar:'خطوات كثيرة',tr:'تسجيل الوصول عملية لأنّ فيها خطوات.'},
  {q:'The nurse put _______ on his cut to stop the bleeding.',o:['pressure','border','threat','spark'],a:0,en:'stop bleeding → pressure',ar:'ضغطاً',tr:'ضغطت الممرّضة على الجرح.'},
  {q:"I don't understand the purpose of this machine. I need to _______.",o:['read the instructions','buy new components','clean the cylinders','shift the gears'],a:0,en:"don't understand → instructions",ar:'أقرأ التعليمات',tr:'أحتاج أقرأ التعليمات.'},
  {q:'Mr. Green has developed a very good _______ for finding problems with computers.',o:['system','purpose','transmission','clutch'],a:0,en:'method → system',ar:'نظام',tr:'طوّر السيّد غرين نظاماً لاكتشاف الأعطال.'},
  {q:'The spark from the spark plug _______ the fuel.',o:['ignites','filters','supplies','releases'],a:0,en:'spark → ignites',ar:'تشعل',tr:'شرارة البوجي تشعل الوقود.'},
  {q:'Choose the correct sentence. (expect)',o:['Parents expect all children to be given a chance to learn.','Parents expect all children to give a chance to learn.','Parents expect to be given all children a chance.','Parents expect all children given be a chance.'],a:0,en:'expect + object + to be + V3',ar:'to be given',tr:'يتوقّع الآباء أن يُعطى الأطفال فرصة.'},
  {q:'Choose the correct sentence. (police)',o:['The police expect any unusual activity to be reported.','The police expect any unusual activity to report.','The police expect to be reported any unusual activity.','The police expect reporting any unusual activity.'],a:0,en:'to be reported',ar:'to be reported',tr:'الشرطة تتوقّع الإبلاغ عن أيّ نشاط مريب.'},
  {q:'They hate _______ a lot of homework.',o:['to be given','to give','be given','giving'],a:0,en:'to be + V3',ar:'to be given',tr:'يكرهون أن يُعطوا واجبات كثيرة.'},
  {q:'She wants _______ to the new position.',o:['to be promoted','to promote','be promoted','promoting'],a:0,en:'to be + V3',ar:'to be promoted',tr:'تريد أن تُرقّى للمنصب الجديد.'},
  {q:"He waited _______ into the doctor's office.",o:['to be called','to call','be called','calling'],a:0,en:'to be + V3',ar:'to be called',tr:'انتظر أن يُنادى لعيادة الطبيب.'},
  {q:"Having the car serviced regularly prevents trouble. It's _______ maintenance.",o:['preventive','prevent','prevention','preventing'],a:0,en:'adjective → preventive',ar:'وقائية',tr:'صيانة وقائية.'},
  {q:'Check this engine for defects. Let me know if you find any _______ parts.',o:['defective','defect','defects','defecting'],a:0,en:'adjective → defective',ar:'معيبة',tr:'أخبرني إن وجدت قطعاً معيبة.'},
  {q:"It's a very _______ farm that delivers big harvests.",o:['productive','produce','product','producing'],a:0,en:'adjective → productive',ar:'منتجة',tr:'مزرعة منتجة جداً.'},
  {q:'Ed stepped on the gas and _______ the car.',o:['accelerated','released','provided','filtered'],a:0,en:'gas → accelerated',ar:'سرّع',tr:'داس إد البنزين وسرّع السيّارة.'},
  {q:'The _______ increases the power from the battery.',o:['coil','piston','pedal','exhaust'],a:0,en:'increase power → coil',ar:'الملفّ',tr:'الملفّ يرفع قدرة البطّارية.'},
  {q:'The _______ moves up and down inside the cylinder.',o:['piston','coil','pedal','filter'],a:0,en:'up and down → piston',ar:'المكبس',tr:'المكبس يتحرّك صعوداً ونزولاً.'},
  {q:'The gears shift by themselves in an _______ transmission.',o:['automatic','manual','standard','internal'],a:0,en:'by themselves → automatic',ar:'أوتوماتيكي',tr:'في القير الأوتوماتيكي تتغيّر الغيارات وحدها.'},
  {q:'"We were divorced last year." → Al told me that they _______.',o:['had been divorced','had divorced','have divorced','were divorce'],a:0,en:'were divorced → had been divorced',ar:'had been',tr:'أخبرني آل أنهما تطلّقا.'},
  {q:'"I inspected my soldiers yesterday." → He said that he _______ his soldiers.',o:['had inspected','inspected','has inspected','inspects'],a:0,en:'past → past perfect',ar:'had inspected',tr:'قال إنه فتّش جنوده.'},
  {q:'"I inquired about taking courses." → Beth said _______ courses at the college.',o:['she had inquired about taking','she inquired about taking','she has inquired taking','she inquires about'],a:0,en:'had + V3',ar:'had inquired',tr:'قالت بيث إنها استفسرت عن الدورات.'},
],
l4:[
  {q:'Can you check my homework before I turn it in? — Yes, I will _______ it.',o:['take a look at','rebuild','depend on','align'],a:0,en:'check → take a look at',ar:'ألقي نظرة',tr:'نعم، سألقي نظرة عليه.'},
  {q:"Is Jerry's car new? — No, it's _______.",o:['used','internal','secure','additional'],a:0,en:'not new → used',ar:'مستعملة',tr:'لا، مستعملة.'},
  {q:"Why did Ruth's motorcycle stop running? — It wasn't _______ properly.",o:['serviced','combined','circulated','pumped'],a:0,en:'maintenance → serviced',ar:'تُصان',tr:'لم تُصن بشكل صحيح.'},
  {q:'How does water flow through your engine? — It moves through _______.',o:['pipes','the thermostat','pedals','the coolant'],a:0,en:'flow → pipes',ar:'الأنابيب',tr:'يتحرّك الماء عبر الأنابيب.'},
  {q:'Why did you return that chair to the store? — Because it had a _______.',o:['defect','label','filter','surface'],a:0,en:'return → defect',ar:'عيب',tr:'أرجعته لأنّ فيه عيباً.'},
  {q:'Was your house damaged in the flood? — Yes, I have to _______ it.',o:['rebuild','align','estimate','regulate'],a:0,en:'damaged → rebuild',ar:'أعيد بناءه',tr:'نعم، يجب أن أعيد بناءه.'},
  {q:'Please _______ your spelling quickly before you hand in your report.',o:['look over','wear out','tear down','rub'],a:0,en:'check → look over',ar:'راجع',tr:'راجع الإملاء قبل التسليم.'},
  {q:'If your car engine overheats, you might need to add more _______.',o:['coolant','friction','malfunction','surface'],a:0,en:'overheat → coolant',ar:'سائل تبريد',tr:'إذا سخن المحرّك أضف سائل تبريد.'},
  {q:'Calculators are _______ devices for solving math problems.',o:['useful','defective','used','worn out'],a:0,en:'helpful → useful',ar:'مفيدة',tr:'الآلات الحاسبة مفيدة للرياضيات.'},
  {q:'In 1969, the first person walked on the _______ of the moon.',o:['surface','overhaul','interior','estimate'],a:0,en:'walk on → surface',ar:'سطح',tr:'مشى أوّل إنسان على سطح القمر.'},
  {q:"Could you turn down the _______? It's too warm in here.",o:['thermostat','exterior','coolant','odometer'],a:0,en:'temperature → thermostat',ar:'منظّم الحرارة',tr:'اخفض منظّم الحرارة.'},
  {q:"Jen's work shoes were worn out, so she _______.",o:['bought new ones','tied them up','wore them again','rubbed them'],a:0,en:'worn out → new',ar:'اشترت جديدة',tr:'اشترت جين أحذية جديدة.'},
  {q:'Matt got the wheels on his car _______ yesterday.',o:['aligned','rubbed','circulated','regulated'],a:0,en:'wheels → aligned',ar:'ضبط الاتّزان',tr:'ضبط مات اتّزان العجلات.'},
  {q:'Rules tell us how to act. They _______ our behavior.',o:['regulate','eliminate','rub','circulate'],a:0,en:'control → regulate',ar:'تنظّم',tr:'القواعد تنظّم سلوكنا.'},
  {q:'The oil pump _______ oil to various parts of the engine.',o:['circulates','regulates','rebuilds','estimates'],a:0,en:'move around → circulates',ar:'يدوّر',tr:'مضخّة الزيت توزّع الزيت.'},
  {q:'Sometimes I _______ the sides of my head in order to get rid of a headache.',o:['rub','estimate','filter','align'],a:0,en:'massage → rub',ar:'أفرك',tr:'أفرك رأسي لأتخلّص من الصداع.'},
  {q:'I just finished painting the inside of my house. Now the _______ needs to be done.',o:['exterior','antifreeze','defect','surface'],a:0,en:'outside → exterior',ar:'الخارج',tr:'دهنت الداخل، والآن الخارج.'},
  {q:'To reduce wear and tear on engines, oil is used to _______ them.',o:['lubricate','align','overheat','rebuild'],a:0,en:'oil → lubricate',ar:'يزيّت',tr:'الزيت يُستخدم لتزييت المحرّكات.'},
  {q:'Coolant is one kind of _______ that goes in an automobile.',o:['fluid','maintenance','surface','defect'],a:0,en:'liquid → fluid',ar:'سائل',tr:'سائل التبريد نوع من السوائل.'},
  {q:'Can you believe that the mechanic charged me $250 for _______?',o:['repairs','friction','wear and tear','odometer'],a:0,en:'mechanic → repairs',ar:'إصلاحات',tr:'الميكانيكي أخذ 250 دولاراً للإصلاحات.'},
  {q:'I ate two pieces of pizza. Jane ate one. Carl ate six. Carl ate _______.',o:['the most','mostly','all','the least'],a:0,en:'six → the most',ar:'الأكثر',tr:'كارل أكل الأكثر.'},
  {q:'A water pump _______ the coolant through the engine.',o:['circulates','eliminates','overheats','rubs'],a:0,en:'move → circulates',ar:'تدوّر',tr:'مضخّة الماء تدوّر سائل التبريد.'},
  {q:"It's about time for an engine _______.",o:['overhaul','interior','friction','estimate'],a:0,en:'complete repair → overhaul',ar:'عَمرة',tr:'حان وقت عَمرة المحرّك.'},
  {q:'Oil reduces _______.',o:['friction','antifreeze','interior','exterior'],a:0,en:'oil → friction',ar:'الاحتكاك',tr:'الزيت يقلّل الاحتكاك.'},
  {q:"You'd better add _______ so the engine won't overheat.",o:['antifreeze','friction','overhaul','interior'],a:0,en:'not overheat → antifreeze',ar:'مانع التجمّد',tr:'أضف مانع التجمّد حتى لا يسخن المحرّك.'},
  {q:'Peggy earns $5.00 an hour. Sally earns $6.50 an hour. → Peggy doesn\'t earn _______ Sally does.',o:['as much as','as many as','as more as','much as'],a:0,en:'money → as much as',ar:'as much as',tr:'بيغي لا تكسب بقدر سالي.'},
  {q:'Harry ate four pieces of cake. Jimmy ate four, too. → Harry ate _______ pieces of cake as Jimmy did.',o:['as many','as much','so many','many'],a:0,en:'pieces → as many',ar:'as many',tr:'أكل هاري بقدر جيمي.'},
  {q:"Nancy uses one cup of sugar; Steve uses two. → Nancy doesn't use _______ sugar as Steve.",o:['as much','as many','so many','more'],a:0,en:'sugar → as much',ar:'as much',tr:'نانسي لا تستخدم سكّراً بقدر ستيف.'},
  {q:"Grandpa used to drive all the time, but he drives very _______ now.",o:['little','few','less','least'],a:0,en:'very little',ar:'قليلاً جداً',tr:'جدّي يقود قليلاً جداً الآن.'},
  {q:'I like math. It gives me _______ trouble than English does.',o:['less','fewer','least','little'],a:0,en:'trouble (uncountable) + than → less',ar:'أقلّ',tr:'الرياضيات تتعبني أقلّ من الإنجليزية.'},
  {q:"I can't find people to speak Chinese with. There are very _______ people here who speak Chinese.",o:['few','little','less','least'],a:0,en:'people → few',ar:'قليلون',tr:'قليلون هنا يتكلّمون الصينية.'},
  {q:"Kenny is never tired. He's got _______ energy of any child I've known.",o:['the most','the least','more','most'],a:0,en:'never tired → the most',ar:'الأكثر',tr:'كيني لديه أكثر طاقة.'},
  {q:"Terry's brother is very quiet. He speaks _______ of all his brothers and sisters.",o:['the least','the fewest','less','little'],a:0,en:'quiet → the least',ar:'الأقلّ',tr:'أخو تيري الأقلّ كلاماً.'},
  {q:'Why are you always exercising? — I\'m always exercising _______ I\'ll lose weight.',o:['so that','in order to','because of','for'],a:0,en:'+ clause → so that',ar:'so that + جملة',tr:'أتمرّن لكي أخسر وزناً.'},
  {q:'Why is Sally saving her money? — She\'s saving her money _______ buy a car.',o:['in order to','so that','because','for the purpose'],a:0,en:'+ verb → in order to',ar:'in order to + فعل',tr:'تدّخر لتشتري سيّارة.'},
  {q:'Why is Frank driving fast? — He\'s driving fast _______ he\'s late.',o:['because','so that','in order to','for'],a:0,en:'reason → because',ar:'سبب → because',tr:'يقود بسرعة لأنه متأخّر.'},
]
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review)
// ═══════════════════════════════════════
const REVIEW=[
  {q:'Ellen has a great _______ for chocolate cake.',o:['recipe','cost','bet'],a:0,en:'cake → recipe',ar:'وصفة',tr:'عند إيلين وصفة رائعة للكعكة.'},
  {q:'The boss has _______ Mr. Harris to sign the checks while he\'s away.',o:['notified','authorized','created'],a:1,en:'permission → authorized',ar:'خوّل',tr:'خوّل المدير السيّد هاريس بتوقيع الشيكات.'},
  {q:'Peggy used a big spoon to _______ the vegetable soup.',o:['stir','bet','cost'],a:0,en:'spoon → stir',ar:'تحرّك',tr:'حرّكت بيغي الحساء بملعقة.'},
  {q:'The students were asked to _______ a story about their favorite animal.',o:['create','stir','notify'],a:0,en:'story → create',ar:'يؤلّفوا',tr:'طُلب منهم تأليف قصّة.'},
  {q:"I'm not sure if we'll go to the beach tomorrow. It _______ the weather.",o:['depends on','calls for','bets'],a:0,en:'depends on',ar:'يعتمد على',tr:'يعتمد على الطقس.'},
  {q:'Larry was sure his team would win, so he _______ his friend thirty dollars.',o:['bet','cost','created'],a:0,en:'sure to win → bet',ar:'راهن',tr:'راهن لاري صديقه بثلاثين دولاراً.'},
  {q:'She had no idea of the _______ of new jeans.',o:['cost','recipe','repair'],a:0,en:'price → cost',ar:'تكلفة',tr:'لم تعرف كم يكلّف الجينز.'},
  {q:'The supervisor asked his employees to _______ him whenever there was a problem.',o:['notify','stir','create'],a:0,en:'tell → notify',ar:'يُبلغوه',tr:'طلب المشرف أن يُبلغوه بأيّ مشكلة.'},
  {q:'Tom needs to have some _______ done to his car.',o:['repairs','recipes','bets'],a:0,en:'car → repairs',ar:'إصلاحات',tr:'سيّارة توم تحتاج إصلاحات.'},
  {q:'to put off = ?',o:['to postpone','to describe','not cooked'],a:0,en:'put off = postpone',ar:'يؤجّل',tr:'put off = يؤجّل.'},
  {q:'mixture = ?',o:['combination','outside part','to change position'],a:0,en:'mixture = combination',ar:'خليط',tr:'mixture = خليط.'},
  {q:'to define = ?',o:['to describe','to postpone','not cooked'],a:0,en:'define = describe',ar:'يعرّف',tr:'define = يصف / يعرّف.'},
  {q:'to shift = ?',o:['to change position','outside part','combination'],a:0,en:'shift = change position',ar:'يغيّر',tr:'shift = يغيّر الموضع.'},
  {q:'exterior = ?',o:['outside part','not cooked','to describe'],a:0,en:'exterior = outside',ar:'الخارج',tr:'exterior = الجزء الخارجي.'},
  {q:'raw = ?',o:['not cooked','combination','to postpone'],a:0,en:'raw = not cooked',ar:'نيء',tr:'raw = غير مطبوخ.'},
  {q:'The mechanic needs to use some oil in order to _______ the wheels.',o:['lubricate','separate','mix'],a:0,en:'oil → lubricate',ar:'يزيّت',tr:'يستخدم الميكانيكي الزيت لتزييت العجلات.'},
  {q:"I love potato chips. I _______ eating a whole bag at once.",o:["can't help",'apart','separate'],a:0,en:"can't stop → can't help",ar:'لا أقاوم',tr:'لا أقاوم أكل الكيس كلّه.'},
  {q:"We aren't painting the inside of the house. We're going to paint the _______.",o:['exterior','interior','groceries'],a:0,en:'outside → exterior',ar:'الخارج',tr:'سندهن الخارج.'},
  {q:"The children don't get along, so the teacher keeps them _______.",o:['apart','mixed','interior'],a:0,en:'separate → apart',ar:'متباعدين',tr:'المعلّمة تفرّقهم.'},
  {q:'We need to vacuum the _______ of the car.',o:['interior','exterior','malfunction'],a:0,en:'inside → interior',ar:'الداخل',tr:'نحتاج تنظيف داخل السيّارة.'},
  {q:"My car isn't running properly. There must be a _______ somewhere.",o:['malfunction','grocery','mixture'],a:0,en:'not working → malfunction',ar:'عطل',tr:'لا بدّ أنّ هناك عطلاً.'},
  {q:'Internal combustion happens _______ of the cylinder.',o:['inside','outside'],a:0,en:'internal → inside',ar:'داخل',tr:'الاحتراق الداخلي يحدث داخل الأسطوانة.'},
  {q:'The thermostat _______.',o:['regulates the direction the coolant takes','filters dirt from the coolant'],a:0,en:'thermostat → regulates',ar:'ينظّم',tr:'منظّم الحرارة يتحكّم في مسار السائل.'},
  {q:'A manual transmission _______ a clutch.',o:['has',"doesn't have"],a:0,en:'manual → clutch',ar:'فيه',tr:'القير اليدوي فيه كلتش.'},
  {q:'The coil is part of the _______ system.',o:['ignition','fuel'],a:0,en:'coil → ignition',ar:'الإشعال',tr:'الملفّ جزء من نظام الإشعال.'},
  {q:'Lubrication _______ friction.',o:['reduces','increases'],a:0,en:'oil → reduces',ar:'يقلّل',tr:'التزييت يقلّل الاحتكاك.'},
  {q:'My friends and I were too busy, so _______ went to the party.',o:['none of us','all of it','both of them'],a:0,en:'busy → none',ar:'لا أحد منّا',tr:'لم يذهب أحد منّا للحفلة.'},
  {q:'Jenny left 15 minutes after the movie started. She didn\'t watch _______.',o:['much of it','many of them','both of them'],a:0,en:'movie → much of it',ar:'كثيراً منه',tr:'لم تشاهد كثيراً من الفيلم.'},
  {q:'Ben enjoys soccer, and Liz enjoys volleyball, so _______ like sports.',o:['both of them','either of them','none of us'],a:0,en:'two → both of them',ar:'كلاهما',tr:'كلاهما يحبّ الرياضة.'},
  {q:"I told Tom he could use my scarf or my gloves, but he didn't want _______.",o:['either of them','both of it','none of us'],a:0,en:"didn't want + either",ar:'أيّاً منهما',tr:'لم يرد أيّاً منهما.'},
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — الطبخ',w:[
    {e:'recipe',a:'وصفة',em:'📖'},{e:'ingredient',a:'مكوّن',em:'🧂'},{e:'groceries',a:'مشتريات',em:'🛒'},
    {e:'mixture',a:'خليط',em:'🥣'},{e:'purchase',a:'شراء',em:'🛍️'},{e:'quantity',a:'كمّية',em:'⚖️'},
    {e:'altogether',a:'إجمالاً',em:'🧮'},{e:'separate',a:'منفصل',em:'↔️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — السلام',w:[
    {e:'peace',a:'سلام',em:'🕊️'},{e:'enemy',a:'عدوّ',em:'👿'},{e:'freedom',a:'حرّية',em:'🗽'},
    {e:'property',a:'ممتلكات',em:'🏠'},{e:'threaten',a:'يهدّد',em:'😠'},{e:'authorize',a:'يخوّل',em:'🖊️'},
    {e:'neutral',a:'محايد',em:'⚖️'},{e:'nevertheless',a:'ومع ذلك',em:'↩️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — أنظمة السيّارة',w:[
    {e:'ignition',a:'الإشعال',em:'🔑'},{e:'combustion',a:'احتراق',em:'🔥'},{e:'cylinder',a:'أسطوانة',em:'🛢️'},
    {e:'transmission',a:'ناقل الحركة',em:'⚙️'},{e:'pressure',a:'ضغط',em:'🎈'},{e:'accelerate',a:'يسرّع',em:'🏎️'},
    {e:'eliminate',a:'يزيل',em:'❌'},{e:'automatic',a:'أوتوماتيكي',em:'🅰️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — صيانة السيّارة',w:[
    {e:'antifreeze',a:'مانع التجمّد',em:'❄️'},{e:'thermostat',a:'منظّم الحرارة',em:'🌡️'},{e:'friction',a:'احتكاك',em:'🔥'},
    {e:'maintenance',a:'صيانة',em:'🔧'},{e:'malfunction',a:'عطل',em:'⚠️'},{e:'lubricate',a:'يزيّت',em:'🛢️'},
    {e:'exterior',a:'خارجي',em:'🏠'},{e:'circulate',a:'يدور',em:'🔄'},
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
