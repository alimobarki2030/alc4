// ═══════════════════════════════════════
// DATA — BOOK 15 (المستوى الثالث)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 15 instructor text
// (student pages with answers), homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book15';

const LESSON_META={
  l1:{ico:'🪖',title:'Lesson 1 — Be all you can be',sub:'التدريب الأساسي · ظروف التكرار و ever · How often · مقارنة الأحوال · تحويل الفعل لاسم instruction'},
  l2:{ico:'🎉',title:"Lesson 2 — Let's celebrate!",sub:'الأعراس والشواء · العرض بـ will / would · مراجعة الأفعال الناقصة · somewhere / anywhere / nowhere'},
  l3:{ico:'📮',title:'Lesson 3 — Stamp collecting',sub:'الطوابع والقارّات والسفر · النيّة في الماضي was / were going to · else'},
  l4:{ico:'🩺',title:'Lesson 4 — Medical treatment',sub:'العيادة والأعراض · أفعال الربط + صفة · الضمائر المنعكسة myself · daily / weekly للزمن'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  // — التدريب الأساسي —
  {e:'basic training',a:'التدريب الأساسي (للمجنّدين)',em:'🪖'},
  {e:'trainee',a:'متدرّب',em:'🧑‍🎓'},
  {e:'cadet',a:'طالب كلّية عسكرية',em:'🎓'},
  {e:'training instructor (TI)',a:'مدرّب (في سلاح الجو)',em:'🧑‍🏫'},
  {e:'drill instructor (DI)',a:'مدرّب التدريب العسكري',em:'📣'},
  {e:'drill sergeant',a:'رقيب التدريب',em:'🎖️'},
  {e:'physical training (PT)',a:'التدريب البدني',em:'🏃'},
  {e:'battle dress uniform (BDUs)',a:'البدلة الميدانية',em:'🪖'},
  {e:'briefing',a:'إيجاز / اجتماع تعليمات',em:'📋'},
  {e:'dorm',a:'سكن / عنبر',em:'🛏️'},
  {e:'firing range',a:'ميدان الرماية',em:'🎯'},
  {e:'area',a:'منطقة',em:'📍'},
  {e:'drill',a:'تدريب (تمرين متكرّر)',ic:'🔁'},
  {e:'instruction',a:'تعليمات / تدريس',em:'📘'},
  {e:'at attention',a:'وضع الاستعداد',em:'🧍'},
  // — أدوات التنظيف —
  {e:'broom',a:'مكنسة',em:'🧹'},
  {e:'mop',a:'ممسحة',em:'🧽'},
  {e:'iron',a:'مكواة',em:'👔'},
  {e:'polish',a:'ورنيش / مُلمّع',em:'🥾'},
  // — أفعال —
  {e:'join',a:'ينضمّ إلى',past:'joined',pa:'انضمّ',em:'🤝'},
  {e:'enter',a:'يدخل',past:'entered',pa:'دخل',em:'🚪'},
  {e:'attend',a:'يحضر / يلتحق بـ',past:'attended',pa:'حضر',em:'🏫'},
  {e:'instruct',a:'يُعلّم / يدرّب',past:'instructed',pa:'علّم',em:'🧑‍🏫'},
  {e:'complain',a:'يشتكي',past:'complained',pa:'اشتكى',em:'😤'},
  {e:'crawl',a:'يزحف',past:'crawled',pa:'زحف',em:'🐛'},
  {e:'guard',a:'يحرس',past:'guarded',pa:'حرس',em:'💂'},
  {e:'march',a:'يسير بخطوة عسكرية',past:'marched',pa:'سار',em:'🥁'},
  {e:'fall in',a:'يصطفّ (في الطابور)',past:'fell in',pa:'اصطفّ',em:'🧍‍♂️'},
  {e:'fall out',a:'ينصرف (من الطابور)',past:'fell out',pa:'انصرف',em:'🚶'},
  {e:'yell',a:'يصرخ',past:'yelled',pa:'صرخ',em:'🗣️'},
  {e:'sweep',a:'يكنس',past:'swept',pa:'كنس',em:'🧹'},
  {e:'mop (v)',a:'يمسح الأرض',past:'mopped',pa:'مسح',em:'🧽'},
  {e:'scrub',a:'يفرك (للتنظيف)',past:'scrubbed',pa:'فرك',em:'🫧'},
  {e:'iron (v)',a:'يكوي',past:'ironed',pa:'كوى',em:'👕'},
  {e:'polish (v)',a:'يلمّع',past:'polished',pa:'لمّع',em:'✨'},
  {e:'sweat',a:'يعرق',past:'sweat',pa:'عرق',em:'💦'},
  // — صفات وعبارات —
  {e:'tough',a:'صعب / قاسٍ',em:'💪'},
  {e:'physical',a:'بدني',em:'🏋️'},
  {e:'everything',a:'كلّ شيء',em:'🌐'},
  {e:'This is killing me.',a:'هذا يقتلني! (متعب جداً)',em:'😵'},
],
l2:[
  // — الأعراس والمناسبات —
  {e:'wedding',a:'حفل زفاف',em:'💒'},
  {e:'ceremony',a:'مراسم / حفل',em:'🎊'},
  {e:'reception',a:'حفل استقبال',em:'🥂'},
  {e:'honeymoon',a:'شهر العسل',em:'🌴'},
  {e:'anniversary',a:'ذكرى سنوية',em:'💍'},
  {e:'celebration',a:'احتفال',em:'🎉'},
  {e:'tradition',a:'تقليد / عادة',em:'🏮'},
  {e:'invitation',a:'دعوة',em:'💌'},
  {e:'guest',a:'ضيف',em:'🧑‍🤝‍🧑'},
  {e:'company',a:'ضيوف (زوّار)',em:'🚪'},
  {e:'luncheon',a:'غداء (رسمي)',em:'🍽️'},
  {e:'club',a:'نادٍ',em:'🏛️'},
  {e:'rain check',a:'تأجيل الدعوة لوقت آخر',em:'🌧️'},
  // — الطعام —
  {e:'barbecue',a:'شواء',em:'🍖'},
  {e:'steak',a:'شريحة لحم',em:'🥩'},
  {e:'cheese',a:'جبن',em:'🧀'},
  {e:'chocolate',a:'شوكولاتة',em:'🍫'},
  {e:'strawberry',a:'فراولة',em:'🍓'},
  {e:'roll',a:'خبز صغير مدوّر',em:'🥖'},
  {e:'potato salad',a:'سلطة البطاطس',em:'🥗'},
  {e:'sauce',a:'صلصة',em:'🥫'},
  {e:'ketchup',a:'كاتشب',em:'🍅'},
  {e:'mustard',a:'خردل / مستردة',em:'🌭'},
  {e:'mayonnaise',a:'مايونيز',em:'🥚'},
  {e:'pickles',a:'مخلّل',em:'🥒'},
  {e:'bag',a:'كيس',em:'🛍️'},
  {e:'slice',a:'شريحة',em:'🍕'},
  // — أفعال —
  {e:'celebrate',a:'يحتفل',past:'celebrated',pa:'احتفل',em:'🥳'},
  {e:'invite',a:'يدعو',past:'invited',pa:'دعا',em:'✉️'},
  {e:'hold',a:'يقيم (اجتماعاً) / يتّسع لـ',past:'held',pa:'أقام',em:'🫙'},
  {e:'have over',a:'يستضيف في البيت',past:'had over',pa:'استضاف',em:'🏠'},
  {e:'have got',a:'يملك / عنده',em:'🤲'},
  {e:'miss',a:'يشتاق إلى / يفوته',past:'missed',pa:'اشتاق',em:'🥺'},
  {e:'slice (v)',a:'يقطّع شرائح',past:'sliced',pa:'قطّع',em:'🔪'},
  // — أخرى —
  {e:'Help yourself.',a:'تفضّل (خذ بنفسك)',em:'🍰'},
  {e:"I'm afraid …",a:'للأسف … (اعتذار)',em:'😔'},
  {e:'glad',a:'مسرور',em:'😊'},
  {e:'fresh',a:'طازج',em:'🥬'},
  {e:'stale',a:'بائت / قديم',em:'🍞'},
  {e:'inside',a:'داخل',em:'📦'},
  {e:'outside',a:'خارج',em:'🌳'},
  {e:'before',a:'من قبل / سابقاً',em:'⏪'},
  {e:'afterward(s)',a:'بعد ذلك',em:'⏩'},
  {e:'somewhere',a:'في مكانٍ ما',em:'📍'},
  {e:'anywhere',a:'أيّ مكان (نفي/سؤال)',em:'❓'},
  {e:'nowhere',a:'لا مكان',em:'🚫'},
],
l3:[
  // — الطوابع والتاريخ —
  {e:'photograph (photo)',a:'صورة فوتوغرافية',em:'📷'},
  {e:'take a photograph',a:'يلتقط صورة',em:'📸'},
  {e:'history',a:'تاريخ',em:'📜'},
  {e:'museum',a:'متحف',em:'🏛️'},
  {e:'holiday',a:'عطلة رسمية / عيد',em:'🎆'},
  {e:'life',a:'حياة',em:'🌱'},
  {e:'lives',a:'حيوات (جمع life)',em:'🌿'},
  {e:'death',a:'موت / وفاة',em:'🕯️'},
  {e:'reason',a:'سبب',em:'💭'},
  {e:'ride',a:'جولة (بالسيّارة أو غيرها)',em:'🚗'},
  {e:'a while',a:'فترة من الوقت',em:'⏳'},
  // — القارّات —
  {e:'continent',a:'قارّة',em:'🌍'},
  {e:'Africa',a:'أفريقيا',em:'🌍'},
  {e:'Asia',a:'آسيا',em:'🌏'},
  {e:'Europe',a:'أوروبا',em:'🏰'},
  {e:'Australia',a:'أستراليا',em:'🦘'},
  {e:'North America',a:'أمريكا الشمالية',em:'🌎'},
  {e:'South America',a:'أمريكا الجنوبية',em:'🌎'},
  {e:'Antarctica',a:'القارّة القطبية الجنوبية',em:'🐧'},
  // — السفر للخارج —
  {e:'overseas',a:'في الخارج / وراء البحار',em:'✈️'},
  {e:'by air',a:'جوّاً',em:'🛫'},
  {e:'visa',a:'تأشيرة',em:'🛂'},
  {e:'application',a:'طلب (استمارة)',em:'📝'},
  {e:'document',a:'مستند / وثيقة',em:'📄'},
  {e:'orders',a:'أوامر (نقل عسكري)',em:'📨'},
  // — أفعال —
  {e:'apply',a:'يتقدّم بطلب',past:'applied',pa:'تقدّم',em:'🖊️'},
  {e:'require',a:'يتطلّب',past:'required',pa:'تطلّب',em:'☑️'},
  {e:'order',a:'يأمر',past:'ordered',pa:'أمر',em:'🫡'},
  {e:'notice',a:'يلاحظ',past:'noticed',pa:'لاحظ',em:'👀'},
  {e:'postpone',a:'يؤجّل',past:'postponed',pa:'أجّل',em:'📅'},
  {e:'earn',a:'يكسب / ينال',past:'earned',pa:'كسب',em:'🏆'},
  {e:'die',a:'يموت',past:'died',pa:'مات',em:'🥀'},
  {e:'leave',a:'يترك / ينسى (في مكان)',past:'left',pa:'ترك',em:'🔑'},
  // — أخرى —
  {e:'alive',a:'حيّ',em:'💓'},
  {e:'dead',a:'ميّت',em:'🪦'},
  {e:'around',a:'حوالي / تقريباً',em:'≈'},
  {e:'in addition to',a:'بالإضافة إلى',em:'➕'},
  {e:'usual',a:'معتاد',em:'🔄'},
  {e:'unusual',a:'غير عادي',em:'🦄'},
  {e:'unusually',a:'على نحوٍ غير عادي',em:'❄️'},
],
l4:[
  // — العيادة —
  {e:'sick call',a:'موعد المراجعة الطبّية (العسكرية)',em:'🏥'},
  {e:'clinic',a:'عيادة',em:'🏥'},
  {e:'laboratory (lab)',a:'مختبر',em:'🧪'},
  {e:'pharmacy',a:'صيدلية',em:'💊'},
  {e:'record',a:'سجلّ / ملف',em:'🗂️'},
  {e:'social security number (SSN)',a:'رقم الضمان الاجتماعي',em:'🔢'},
  {e:'care',a:'رعاية',em:'🤲'},
  {e:'treatment',a:'علاج',em:'🩹'},
  {e:'operation',a:'عملية جراحية',em:'🔪'},
  {e:'bed rest',a:'الراحة في السرير',em:'🛌'},
  // — الجسم والأعراض —
  {e:'blood',a:'دم',em:'🩸'},
  {e:'blood pressure',a:'ضغط الدم',em:'🩺'},
  {e:'pulse',a:'النبض',em:'💓'},
  {e:'muscle',a:'عضلة',em:'💪'},
  {e:'injury',a:'إصابة',em:'🤕'},
  {e:'allergy',a:'حساسية',em:'🤧'},
  {e:'flu',a:'إنفلونزا',em:'🤒'},
  {e:'mirror',a:'مرآة',em:'🪞'},
  // — الأدوية —
  {e:'medication',a:'دواء',em:'💊'},
  {e:'drug',a:'دواء / عقار',em:'💉'},
  {e:'prescription',a:'وصفة طبّية',em:'📝'},
  {e:'pill',a:'حبّة',em:'💊'},
  {e:'tablet',a:'قرص',em:'⚪'},
  {e:'aspirin',a:'أسبرين',em:'💊'},
  {e:'penicillin',a:'بنسلين',em:'🧫'},
  {e:'shot',a:'إبرة / حقنة',em:'💉'},
  // — أفعال —
  {e:'examine',a:'يفحص',past:'examined',pa:'فحص',em:'🔍'},
  {e:'treat',a:'يعالج',past:'treated',pa:'عالج',em:'🩹'},
  {e:'operate',a:'يجري عملية',past:'operated',pa:'أجرى عملية',em:'🏥'},
  {e:'prescribe',a:'يصف (دواء)',past:'prescribed',pa:'وصف',em:'🧾'},
  {e:'get a prescription filled',a:'يصرف الوصفة',past:'got a prescription filled',pa:'صرف الوصفة',em:'🏪'},
  {e:'injure',a:'يصيب / يجرح',past:'injured',pa:'أصاب',em:'🤕'},
  {e:'bleed',a:'ينزف',past:'bled',pa:'نزف',em:'🩸'},
  {e:'lie (down)',a:'يستلقي',past:'lay',pa:'استلقى',em:'🛋️'},
  {e:'calm (down)',a:'يهدأ',past:'calmed down',pa:'هدأ',em:'😌'},
  {e:'quiet (down)',a:'يسكت / يهدأ',past:'quieted down',pa:'سكت',em:'🤫'},
  {e:'sign in',a:'يسجّل الدخول',past:'signed in',pa:'سجّل دخوله',em:'✍️'},
  {e:'sign out',a:'يسجّل الخروج',past:'signed out',pa:'سجّل خروجه',em:'🚪'},
  {e:'wipe',a:'يمسح (بقطعة قماش)',past:'wiped',pa:'مسح',em:'🧻'},
  {e:'appear',a:'يبدو',past:'appeared',pa:'بدا',em:'👁️'},
  {e:'seem',a:'يبدو',past:'seemed',pa:'بدا',em:'🤔'},
  // — صفات —
  {e:'ill',a:'مريض',em:'🤒'},
  {e:'dizzy',a:'دائخ',em:'😵‍💫'},
  {e:'allergic',a:'لديه حساسية',em:'🤧'},
  {e:'swollen',a:'متورّم',em:'🦶'},
  {e:'sprained',a:'ملتوٍ (مفصل)',em:'🦵'},
  {e:'pulled',a:'مشدود (عضلة)',em:'💢'},
  {e:'still',a:'ساكن / بلا حركة',em:'🗿'},
  {e:'daily',a:'يومي / يومياً',em:'📆'},
  // — الضمائر المنعكسة —
  {e:'myself',a:'نفسي',em:'🙋'},
  {e:'yourself',a:'نفسك',em:'🫵'},
  {e:'himself',a:'نفسه',em:'👨'},
  {e:'herself',a:'نفسها',em:'👩'},
  {e:'itself',a:'نفسه (لغير العاقل)',em:'🐈'},
  {e:'ourselves',a:'أنفسنا',em:'👥'},
  {e:'yourselves',a:'أنفسكم',em:'👨‍👩‍👧'},
  {e:'themselves',a:'أنفسهم',em:'👪'},
  {e:'(all) by oneself',a:'وحده / بمفرده',em:'🧍'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'Adverbs of frequency + ever', ar:'ظروف التكرار: always · usually · often · frequently · sometimes · occasionally · seldom · never · ever',
    rule:'ظرف التكرار يأتي قبل الفعل العادي (They occasionally call.) وبعد be أو الفعل المساعد (Bob is seldom late. · Lois has never cried.). وفي السؤال بعد الفاعل (Do they sometimes study?). و ever تُستخدم في السؤال والنفي: Do you ever drive to work? — No, I don\'t ever drive to work.',
    parts:[
      {t:'قبل الفعل العادي',d:'We usually use black polish on our boots.'},
      {t:'بعد be / الفعل المساعد',d:"The DI's instructions are always clear. · She can never understand."},
      {t:'ever في السؤال والنفي',d:"Have you ever swept a floor? · Don't ever be late!"},
    ],
    check:{q:'Trainees _______ go home during basic training.',o:["don't ever","ever don't","don't go ever","never don't"],a:0,en:"don't + ever + verb",ar:"النفي: don't ever + الفعل"},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'always / never / ever …',c:'k'},{t:'+',c:'p'},{t:'verb',c:'v'}],
    compare:[
      {c1:'He usually yells.',c2:'He is usually tired.',ar:'قبل الفعل ↔ بعد be'},
      {c1:'Do you ever drive to work?',c2:"No, I don't ever drive. / I never drive.",ar:'ever ↔ never'},
    ],
    examples:[
      {s:'We frequently march early in the morning.',tr:'نسير كثيراً في الصباح الباكر.',ar:'frequently',ok:true},
      {s:'She can never understand anything I say.',tr:'لا تفهم أبداً أيّ شيء أقوله.',ar:'can never',ok:true},
      {s:'We use usually black polish on our boots.',wrong:'use usually',right:'usually use',tr:'ظرف التكرار يأتي قبل الفعل العادي.',ok:false},
    ]
  },
  {
    title:'How often …?', ar:'السؤال عن التكرار: How often …?',
    rule:'نسأل عن عدد مرّات حدوث الشيء بـ How often + do/does + الفاعل + الفعل؟ ونجيب بظرف تكرار: How often do trainees use the firing range? — They frequently use the firing range.',
    parts:[
      {t:'How often do …?',d:'How often do the cadets polish their boots?'},
      {t:'How often does …?',d:'How often does your son call you?'},
      {t:'How often are …?',d:'How often are trainees afraid? — They are often afraid.'},
    ],
    check:{q:'My son calls me daily. → _______ does your son call you?',o:['How often','How long','How much','How many'],a:0,en:'frequency → How often',ar:'التكرار → How often'},
    formula:[{t:'How often',c:'k'},{t:'+',c:'p'},{t:'do / does',c:'v'},{t:'+',c:'p'},{t:'Subject + verb?',c:'s'}],
    compare:[
      {c1:'How often do you call home?',c2:'I occasionally call home.',ar:'سؤال ↔ جواب'},
      {c1:'How often? (كم مرّة)',c2:'How long? (كم مدّة)',ar:'تكرار ↔ مدّة'},
    ],
    examples:[
      {s:'How often does Mr. Smith travel by air?',tr:'كم مرّة يسافر السيّد سميث جوّاً؟',ar:'How often does',ok:true},
      {s:'How often do the students barbecue during the week?',tr:'كم مرّة يشوي الطلاب خلال الأسبوع؟',ar:'How often do',ok:true},
      {s:'How often does Tim washes his car?',wrong:'washes',right:'wash',tr:'بعد does يأتي الفعل بدون s.',ok:false},
    ]
  },
  {
    title:'Comparative & superlative adverbs', ar:'مقارنة الأحوال: more / less … than · the most / the least',
    rule:'للمقارنة بين اثنين: more / less + حال (‑ly) + than: Robert climbs more quickly than Sally. وللتفضيل بين ثلاثة أو أكثر: the most / the least + حال: Robert climbs the most quickly of all.',
    parts:[
      {t:'more … than',d:'Mike climbs a rope more easily than Jim.'},
      {t:'less … than',d:'Dan studies Arabic less regularly than Tim.'},
      {t:'the most / the least',d:'Howard drives the most cautiously of all the drivers.'},
    ],
    check:{q:'Lucy laughs _______ Robert.',o:['more loudly than','the most loudly','most loudly than','the more loudly'],a:0,en:'2 people → more … than',ar:'شخصان → more … than'},
    formula:[{t:'A + verb',c:'s'},{t:'+',c:'p'},{t:'more / less',c:'v'},{t:'+',c:'p'},{t:'adverb (‑ly) + than B',c:'k'}],
    compare:[
      {c1:'Jim drives more slowly than Jane.',c2:'Alice drives the most slowly of all.',ar:'مقارنة ↔ تفضيل'},
      {c1:'more carefully than',c2:'less carefully than',ar:'أكثر ↔ أقلّ'},
    ],
    examples:[
      {s:'He yells the most loudly of all the DIs in basic training.',tr:'هو أعلى المدرّبين صوتاً في الصراخ.',ar:'the most loudly',ok:true},
      {s:'I go to the movies the least frequently of the three of us.',tr:'أنا الأقلّ ذهاباً للسينما بيننا الثلاثة.',ar:'the least frequently',ok:true},
      {s:'Mike climbs a rope easily than Jim.',wrong:'easily than',right:'more easily than',tr:'لا بدّ من more أو less قبل الحال مع than.',ok:false},
    ]
  },
  {
    title:'Verbs → nouns with ‑ion', ar:'تحويل الفعل إلى اسم بإضافة ‑ion',
    rule:'نضيف ‑ion لبعض الأفعال لنصنع اسماً: instruct → instruction · collect → collection. وإذا انتهى الفعل بـ e نحذفها: locate → location · educate → education. والنبر في الاسم يقع على المقطع قبل ‑ion.',
    parts:[
      {t:'فعل + ion',d:'instruct → instruction · select → selection · collect → collection'},
      {t:'نحذف e',d:'locate → location · operate → operation · confuse → confusion'},
      {t:'الاستخدام',d:'The TI instructed us yesterday. Today we are following his instruction.'},
    ],
    check:{q:'A: Clark has collected stamps since he was twelve. B: How large is his _______?',o:['collection','collect','collecting','collector'],a:0,en:'his + noun → collection',ar:'بعد his نحتاج اسماً'},
    formula:[{t:'verb',c:'v'},{t:'+',c:'p'},{t:'‑ion',c:'k'},{t:'=',c:'p'},{t:'noun',c:'s'}],
    compare:[
      {c1:'Who instructed the trainees?',c2:'Sgt Miller gave the instruction.',ar:'فعل ↔ اسم'},
      {c1:'locate (e)',c2:'location (حذف e)',ar:'حذف e'},
    ],
    examples:[
      {s:"The mess hall is one of the easiest locations to find on base.",tr:'المطعم من أسهل المواقع في القاعدة.',ar:'locations',ok:true},
      {s:'There was a lot of confusion about that item.',tr:'كان هناك ارتباك كبير حول ذلك السؤال.',ar:'confusion',ok:true},
      {s:'Sgt Miller gave the instruct.',wrong:'the instruct',right:'the instruction',tr:'بعد the نحتاج الاسم instruction.',ok:false},
    ]
  }
],
l2:[
  {
    title:'will / would to offer', ar:'العرض والاستعداد بـ will و would',
    rule:'نستخدم will و would لنقول إننا مستعدّون لعمل شيء: Who will take me to my appointment? — I will. / I\'d be happy to take you. وفي الجواب القصير لا نختصر will: Yes, I will.',
    parts:[
      {t:"I'll + فعل",d:"This box is very heavy. — I'll help you lift it."},
      {t:"I'd be happy to …",d:"Will you give me a ride? — Sure, I'd be happy to take you."},
      {t:'X will.',d:"Who can lend me 50 cents? — Tom will. He's got change."},
    ],
    check:{q:"I need a ride to work. — _______",o:["I'll take you.","I take you.","I'd taking you.","I will to take you."],a:0,en:"offer → I'll + verb",ar:"عرض → I'll + الفعل"},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:"will / 'd be happy to",c:'v'},{t:'+',c:'p'},{t:'verb',c:'k'}],
    compare:[
      {c1:"I'm thirsty.",c2:"I'll buy you a soda.",ar:'مشكلة ↔ عرض'},
      {c1:'Yes, I will. ✓',c2:"Yes, I'll. ✗",ar:'لا نختصر will في آخر الجملة'},
    ],
    examples:[
      {s:"I forgot my umbrella. — I'll lend you mine.",tr:'نسيت مظلّتي. — سأعيرك مظلّتي.',ar:"I'll lend",ok:true},
      {s:"We'd be happy to take him for a walk.",tr:'يسعدنا أن نأخذه في نزهة.',ar:"We'd be happy to",ok:true},
      {s:"Who will help us? — Jean'll.",wrong:"Jean'll.",right:'Jean will.',tr:'في الجواب القصير لا نختصر will.',ok:false},
    ]
  },
  {
    title:'Modal review', ar:'مراجعة الأفعال الناقصة: can · should · ought to · used to · would · must · would like · be supposed to',
    rule:'can للإمكانية · should / ought to للنصيحة · used to و would للعادة في الماضي · used to لعادة توقّفت · must / must not للاستنتاج · would like (to) للرغبة · be supposed to للواجب والمطلوب.',
    parts:[
      {t:'نصيحة / واجب',d:"You should get a new passport photo. · You're supposed to salute an officer."},
      {t:'الماضي',d:'When I was young, I would ride my bike to school. · Did you use to smoke?'},
      {t:'استنتاج / رغبة / إمكانية',d:"He has a star on his cap. He must be a general. · I'd like to study Italian. · You can study now or after dinner."},
    ],
    check:{q:'The DI expects us to clean our barracks daily. = We _______ clean our barracks daily.',o:["are supposed to","used to","would like to","can"],a:0,en:'expected → be supposed to',ar:'مطلوب منّا → be supposed to'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'modal',c:'v'},{t:'+',c:'p'},{t:'base verb',c:'k'}],
    compare:[
      {c1:'I used to smoke. (توقّفت)',c2:'We would go to the lake. (عادة ماضية)',ar:'used to ↔ would'},
      {c1:'She must be at work.',c2:'She must not be at work.',ar:'استنتاج إثبات ↔ نفي'},
    ],
    examples:[
      {s:'The lights are off. They must not be home.',tr:'الأنوار مطفأة، لا بدّ أنهم ليسوا في البيت.',ar:'must not (استنتاج)',ok:true},
      {s:'You ought to study hard.',tr:'ينبغي أن تذاكر بجدّ.',ar:'ought to',ok:true},
      {s:"You're supposed to bringing paper to class.",wrong:'to bringing',right:'to bring',tr:'بعد be supposed to يأتي الفعل الأصلي.',ok:false},
    ]
  },
  {
    title:'somewhere · anywhere · nowhere', ar:'ظروف المكان غير المحدّد: somewhere · anywhere · nowhere',
    rule:'somewhere = في مكانٍ ما (في الإثبات والسؤال): Your keys must be somewhere. · anywhere = أيّ مكان (في النفي والسؤال): I can\'t find my keys anywhere. · nowhere = لا مكان (غالباً جواب قصير): Where did you go? — Nowhere.',
    parts:[
      {t:'somewhere (+)',d:'Steve is working somewhere in Africa.'},
      {t:'anywhere (−) (?)',d:"I don't see it anywhere. · Are we going anywhere tonight?"},
      {t:'nowhere',d:"Where did you go on vacation? — Nowhere. I stayed home."},
    ],
    check:{q:"I can't go _______ right now. I have some work to finish.",o:['anywhere','nowhere','somewhere','everywhere'],a:0,en:"can't + anywhere",ar:'مع النفي → anywhere'},
    formula:[{t:'(+) somewhere',c:'s'},{t:'·',c:'p'},{t:'(−) not … anywhere',c:'v'},{t:'·',c:'p'},{t:'nowhere = not anywhere',c:'k'}],
    compare:[
      {c1:"I'm not going anywhere.",c2:"I'm going nowhere. / Nowhere.",ar:'not anywhere = nowhere'},
      {c1:"Let's go somewhere.",c2:'Are you going anywhere?',ar:'إثبات ↔ سؤال'},
    ],
    examples:[
      {s:'I lost my watch somewhere at school.',tr:'أضعت ساعتي في مكانٍ ما في المدرسة.',ar:'somewhere',ok:true},
      {s:"Jack: Where did you go for lunch? Fred: Nowhere. We didn't have enough time.",tr:'إلى أين ذهبتم للغداء؟ — لا مكان، لم يكن لدينا وقت.',ar:'Nowhere',ok:true},
      {s:"I haven't been nowhere in a month.",wrong:"haven't been nowhere",right:"haven't been anywhere",tr:'لا نجمع نفيين: مع not نستخدم anywhere.',ok:false},
    ]
  }
],
l3:[
  {
    title:'was / were going to (past intention)', ar:'النيّة في الماضي: was / were going to … but …',
    rule:'نستخدم was / were going to + الفعل لخطّة في الماضي لم تتحقّق، وغالباً نذكر السبب بعد but: I was going to study, but I fell asleep. · We were going to go to the beach, but it rained.',
    parts:[
      {t:'I / he / she + was going to',d:'Jim was going to lift weights, but he hurt his arm.'},
      {t:'we / you / they + were going to',d:'We were going to swim, but it rained.'},
      {t:'النفي',d:"Mary wasn't going to go to the party, but she changed her mind."},
    ],
    check:{q:'Did you call Tim yesterday? — No, I _______ call him, but I forgot.',o:['was going to','were going to','am going to','going to'],a:0,en:'I + was going to',ar:'I → was going to'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'was / were going to',c:'v'},{t:'+',c:'p'},{t:'verb, but …',c:'k'}],
    compare:[
      {c1:"I'm going to study tonight. (خطّة الآن)",c2:'I was going to study, but I fell asleep. (لم تتمّ)',ar:'مستقبل ↔ نيّة ماضية'},
      {c1:'He was going to …',c2:'They were going to …',ar:'was ↔ were'},
    ],
    examples:[
      {s:"Henry was going to play baseball, but he couldn't find his glove.",tr:'كان هنري ينوي لعب البيسبول لكنه لم يجد قفّازه.',ar:'was going to',ok:true},
      {s:'My sister was going to join the army, but now she wants to join the navy.',tr:'كانت أختي تنوي الالتحاق بالجيش، لكنها الآن تريد البحرية.',ar:'was going to',ok:true},
      {s:'We was going to go downtown, but we had to study.',wrong:'We was',right:'We were',tr:'مع we نستخدم were.',ok:false},
    ]
  },
  {
    title:'else (someone else, anything else …)', ar:'else بعد الضمائر غير المحدّدة: someone else · anything else · nowhere else',
    rule:'else تعني «آخر / غير ذلك» وتأتي بعد some‑ / any‑ / no‑ / every‑ + one / body / thing / where: Let\'s go somewhere else. · Is there anything else I can get you? · No one else called.',
    parts:[
      {t:'شخص آخر',d:'Will someone else do this, please? · Nobody else is going with us.'},
      {t:'شيء آخر',d:'I need to eat something else. · Is there anything else I can get you?'},
      {t:'مكان آخر',d:"Did they go anywhere else? · Don't go anywhere else."},
    ],
    check:{q:"It's noisy here. Let's go _______ to study.",o:['somewhere else','else somewhere','somewhere other','else where'],a:0,en:'somewhere + else',ar:'else تأتي بعد الكلمة'},
    formula:[{t:'some / any / no / every',c:'s'},{t:'+',c:'p'},{t:'one / body / thing / where',c:'v'},{t:'+',c:'p'},{t:'else',c:'k'}],
    compare:[
      {c1:'Does anyone else want to work late?',c2:'No, no one else wants to.',ar:'سؤال ↔ نفي'},
      {c1:'everyone else',c2:'nothing else',ar:'الكلّ ↔ لا شيء'},
    ],
    examples:[
      {s:"I've never lived anywhere else except San Antonio.",tr:'لم أسكن في أيّ مكان آخر غير سان أنطونيو.',ar:'anywhere else',ok:true},
      {s:"Don't let anybody else drive this car.",tr:'لا تدع أحداً غيرك يقود هذه السيّارة.',ar:'anybody else',ok:true},
      {s:'No one called else this afternoon.',wrong:'called else',right:'No one else called',tr:'else تأتي مباشرة بعد no one.',ok:false},
    ]
  }
],
l4:[
  {
    title:'Linking verbs + adjective', ar:'أفعال الربط + صفة: be · seem · appear · become · get · look · feel · taste · smell · sound · keep · stay · remain',
    rule:'أفعال الربط تصف حالة الفاعل مثل be، وبعدها صفة وليس حالاً: You seem tired. · Jane became dizzy. · The coffee tastes strong. انتبه: Tina looks beautiful, and she sings beautifully.',
    parts:[
      {t:'seem / appear (جديدة)',d:'You appear different today. You seem tired.'},
      {t:'become / get (تغيّر الحالة)',d:'I got angry in my office this morning.'},
      {t:'الحواس',d:'This blanket feels soft. · The soup smells bad.'},
    ],
    check:{q:"Don't you think this coffee tastes _______?",o:['bitter','bitterly','bitterness','more bitterly'],a:0,en:'linking verb + adjective',ar:'بعد فعل الربط → صفة'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'linking verb',c:'v'},{t:'+',c:'p'},{t:'adjective',c:'k'}],
    compare:[
      {c1:'Ann cooks wonderfully. (حال للفعل)',c2:'The food tastes wonderful. (صفة)',ar:'فعل عادي ↔ فعل ربط'},
      {c1:'John seemed happy.',c2:'John seemed happily. ✗',ar:'صفة ✓ ↔ حال ✗'},
    ],
    examples:[
      {s:'Mack sounded calm just after the accident.',tr:'بدا صوت ماك هادئاً بعد الحادث مباشرة.',ar:'sounded calm',ok:true},
      {s:'During the meeting, the colonel kept quiet.',tr:'خلال الاجتماع بقي العقيد صامتاً.',ar:'kept quiet',ok:true},
      {s:'Did he appear angrily after he talked to the captain?',wrong:'appear angrily',right:'appear angry',tr:'بعد appear نستخدم الصفة.',ok:false},
    ]
  },
  {
    title:'Reflexive pronouns (‑self / ‑selves)', ar:'الضمائر المنعكسة: myself · yourself · himself · herself · itself · ourselves · yourselves · themselves',
    rule:'نستخدمها عندما يكون الفاعل والمفعول نفس الشخص: I hurt myself. · She looked at herself in the mirror. وللتأكيد أنّ الفاعل عمل الشيء بنفسه: Rob painted the house himself. و by + ‑self = وحده: Does Mr. Jones like living by himself?',
    parts:[
      {t:'الفاعل = المفعول',d:'Molly cut herself. · How did you hurt yourself?'},
      {t:'للتأكيد',d:'Jane herself wrote the letter. · I made it myself.'},
      {t:'by + ‑self (وحده)',d:'Anna never goes by herself, but Jim usually goes by himself.'},
    ],
    check:{q:'Students, did you go to the mess hall by _______?',o:['yourselves','yourself','ourselves','themselves'],a:0,en:'you (plural) → yourselves',ar:'أنتم → yourselves'},
    formula:[{t:'my / your / him / her / it',c:'s'},{t:'+ self',c:'v'},{t:'·',c:'p'},{t:'our / your / them',c:'s'},{t:'+ selves',c:'k'}],
    compare:[
      {c1:'He looked at him. (شخص آخر)',c2:'He looked at himself. (نفسه)',ar:'ضمير مفعول ↔ منعكس'},
      {c1:'yourself (مفرد)',c2:'yourselves (جمع)',ar:'مفرد ↔ جمع'},
    ],
    examples:[
      {s:'After it ate, the cat cleaned itself.',tr:'بعد أن أكلت، نظّفت القطّة نفسها.',ar:'itself',ok:true},
      {s:"Ben, our car is old. Let's get ourselves a new one.",tr:'يا بن، سيّارتنا قديمة، لنشترِ لأنفسنا واحدة جديدة.',ar:'ourselves',ok:true},
      {s:'Did Jim go to the party by hisself?',wrong:'hisself',right:'himself',tr:'الصحيح himself وليس hisself.',ok:false},
    ]
  },
  {
    title:'‑ly adjectives & adverbs of time', ar:'‑ly للزمن: daily · hourly · nightly · weekly · monthly · yearly',
    rule:'نضيف ‑ly لبعض أسماء الزمن فتصبح صفة أو حالاً بمعنى «كلّ …»: day → daily (التغيير الوحيد في الإملاء) · week → weekly · year → yearly. صفة: John gets a yearly checkup. حال: I exercise daily.',
    parts:[
      {t:'حال (بعد الفعل)',d:'I take these pills nightly. · He has to go to the clinic daily.'},
      {t:'صفة (قبل الاسم)',d:'Bob gets a yearly checkup. · My dad likes to watch the nightly news.'},
      {t:'الإملاء',d:'day → daily · hour → hourly · month → monthly'},
    ],
    check:{q:'They must review the records _______. (once a month)',o:['monthly','monthy','monthily','months'],a:0,en:'month + ly',ar:'month + ly = monthly'},
    formula:[{t:'day / week / month / year',c:'s'},{t:'+',c:'p'},{t:'‑ly',c:'k'},{t:'=',c:'p'},{t:'every …',c:'v'}],
    compare:[
      {c1:'a weekly meeting (صفة)',c2:'We meet weekly. (حال)',ar:'صفة ↔ حال'},
      {c1:'day → daily',c2:'week → weekly',ar:'تغيير ↔ بدون تغيير'},
    ],
    examples:[
      {s:'We have to wash our clothes weekly.',tr:'علينا غسل ملابسنا أسبوعياً.',ar:'weekly',ok:true},
      {s:'My son takes his allergy pill nightly.',tr:'ابني يأخذ حبّة الحساسية كلّ ليلة.',ar:'nightly',ok:true},
      {s:'He goes to the clinic dayly.',wrong:'dayly',right:'daily',tr:'day + ly تُكتب daily.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WO — رتّب الجملة (word order)
// ═══════════════════════════════════════
const WO={
l1:[
  {words:['How','often','does','it','snow','in','San','Antonio'],ans:'How often does it snow in San Antonio?',tr:'كم مرّة يتساقط الثلج في سان أنطونيو؟',ar:'How often'},
  {words:['We','usually','use','black','polish','on','our','boots'],ans:'We usually use black polish on our boots.',tr:'نستخدم عادةً ورنيشاً أسود على أحذيتنا.',ar:'usually'},
  {words:['Trainees',"don't",'ever','go','home','during','basic','training'],ans:"Trainees don't ever go home during basic training.",tr:'المتدرّبون لا يذهبون للبيت أبداً خلال التدريب الأساسي.',ar:"don't ever"},
  {words:["Don't",'ever','be','late'],ans:"Don't ever be late!",tr:'لا تتأخّر أبداً!',ar:'ever'},
  {words:['She','can','never','understand','anything','I','say'],ans:'She can never understand anything I say.',tr:'لا تفهم أبداً أيّ شيء أقوله.',ar:'can never'},
  {words:['SSgt','Blake','occasionally','has','guard','duty'],ans:'SSgt Blake occasionally has guard duty.',tr:'الرقيب بليك عنده نوبة حراسة أحياناً.',ar:'occasionally'},
  {words:['Do','you','ever','go','to','the','library'],ans:'Do you ever go to the library?',tr:'هل تذهب إلى المكتبة أبداً؟',ar:'ever'},
],
l2:[
  {words:['I','never','go','to','barbecues'],ans:'I never go to barbecues.',tr:'لا أذهب أبداً إلى حفلات الشواء.',ar:'never'},
  {words:['Tom','frequently','travels','overseas'],ans:'Tom frequently travels overseas.',tr:'يسافر توم كثيراً إلى الخارج.',ar:'frequently'},
  {words:['June','is','often','the','month','for','weddings'],ans:'June is often the month for weddings.',tr:'يونيو غالباً شهر الأعراس.',ar:'often'},
  {words:["Let's",'go','somewhere','maybe','to','a','movie'],ans:"Let's go somewhere, maybe to a movie.",tr:'لنذهب إلى مكانٍ ما، ربما إلى فيلم.',ar:'somewhere'},
  {words:["I'm",'not','going','anywhere','tonight'],ans:"I'm not going anywhere tonight.",tr:'لن أذهب إلى أيّ مكان الليلة.',ar:'anywhere'},
  {words:["I'd",'be','happy','to','take','you'],ans:"I'd be happy to take you.",tr:'يسعدني أن أوصلك.',ar:'would'},
  {words:["You're",'supposed','to','salute','officers'],ans:"You're supposed to salute officers.",tr:'المفروض أن تؤدّي التحية للضبّاط.',ar:'be supposed to'},
],
l3:[
  {words:['No','one','else','called','this','afternoon'],ans:'No one else called this afternoon.',tr:'لم يتّصل أحد غيره بعد الظهر.',ar:'no one else'},
  {words:['I','need','to','eat','something','else'],ans:'I need to eat something else.',tr:'أحتاج أن آكل شيئاً آخر.',ar:'something else'},
  {words:['Is','there','anything','else','I','can','get','you'],ans:'Is there anything else I can get you?',tr:'هل هناك شيء آخر أحضره لك؟',ar:'anything else'},
  {words:['Did','they','go','anywhere','else'],ans:'Did they go anywhere else?',tr:'هل ذهبوا إلى أيّ مكان آخر؟',ar:'anywhere else'},
  {words:['We',"didn't",'invite','anyone','else','to','the','wedding'],ans:"We didn't invite anyone else to the wedding.",tr:'لم ندعُ أحداً آخر إلى العرس.',ar:'anyone else'},
  {words:['I','was','going','to','study','but','I','fell','asleep'],ans:'I was going to study, but I fell asleep.',tr:'كنت سأذاكر لكنّي نمت.',ar:'was going to'},
  {words:['We','were','going','to','swim','but','it','rained'],ans:'We were going to swim, but it rained.',tr:'كنّا سنسبح لكنها أمطرت.',ar:'were going to'},
],
l4:[
  {words:['How','did','you','hurt','yourself'],ans:'How did you hurt yourself?',tr:'كيف آذيت نفسك؟',ar:'yourself'},
  {words:['I','hurt','myself','when','I','fell','down'],ans:'I hurt myself when I fell down.',tr:'آذيت نفسي عندما سقطت.',ar:'myself'},
  {words:['Rob','painted','the','house','himself'],ans:'Rob painted the house himself.',tr:'دهن روب البيت بنفسه.',ar:'himself'},
  {words:['You','seem','very','calm'],ans:'You seem very calm.',tr:'تبدو هادئاً جداً.',ar:'seem'},
  {words:['Jane','became','dizzy'],ans:'Jane became dizzy.',tr:'أصاب جين الدوار.',ar:'became'},
  {words:['John','gets','a','yearly','checkup'],ans:'John gets a yearly checkup.',tr:'يجري جون فحصاً سنوياً.',ar:'yearly'},
  {words:['Are','you','taking','any','medication'],ans:'Are you taking any medication?',tr:'هل تتناول أيّ دواء؟',ar:'medication'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  // Exercise A — ترتيب الكلمات الصحيح
  {q:'Select the sentence with the correct word order. (snow)',o:['How often does it snow in San Antonio?','How does it snow often in San Antonio?','How does often it snow in San Antonio?','Often how does it snow in San Antonio?'],a:0,en:'How often + does + subject',ar:'How often في البداية',tr:'كم مرّة يتساقط الثلج في سان أنطونيو؟'},
  {q:'Select the sentence with the correct word order. (polish)',o:['We usually use black polish on our boots.','We use usually black polish on our boots.','Usually we use black usually polish.','We use black polish usually on our boots.'],a:0,en:'adverb before main verb',ar:'الظرف قبل الفعل العادي',tr:'نستخدم عادةً ورنيشاً أسود على أحذيتنا.'},
  {q:"Select the sentence with the correct word order. (DI's instructions)",o:["The DI's instructions are always clear.","The DI's instructions always are clear.","Always the DI's instructions clear are.","The DI's always instructions are clear."],a:0,en:'BE + adverb',ar:'الظرف بعد be',tr:'تعليمات المدرّب واضحة دائماً.'},
  {q:'Select the sentence with the correct word order. (go home)',o:["Trainees don't ever go home during basic training.","Trainees don't go home ever during basic training.","Trainees ever don't go home during basic training.","Trainees don't go ever home during basic training."],a:0,en:"don't + ever + verb",ar:"don't ever + الفعل",tr:'المتدرّبون لا يذهبون للبيت أبداً خلال التدريب.'},
  {q:'Select the sentence with the correct word order. (swept)',o:['Have you ever swept a floor?','Have you swept ever a floor?','Ever have you swept a floor?','Have ever you swept a floor?'],a:0,en:'have + subject + ever + V3',ar:'ever بعد الفاعل',tr:'هل كنست أرضية من قبل؟'},
  {q:'Select the sentence with the correct word order. (march)',o:['We frequently march early in the morning.','We march frequently early in the morning.','We march early frequently in the morning.','Frequently we early march in the morning.'],a:0,en:'adverb before main verb',ar:'الظرف قبل الفعل',tr:'نسير كثيراً في الصباح الباكر.'},
  {q:'Select the sentence with the correct word order. (late)',o:["Don't ever be late!","Don't be ever late!","Ever don't be late!","Don't be late ever ever!"],a:0,en:"Don't + ever + be",ar:"Don't ever be",tr:'لا تتأخّر أبداً!'},
  {q:'Select the sentence with the correct word order. (understand)',o:['She can never understand anything I say.','She can understand never anything I say.','She never can understand anything I say.','She can understand anything never I say.'],a:0,en:'helping verb + never + verb',ar:'can never + الفعل',tr:'لا تفهم أبداً أيّ شيء أقوله.'},
  // Exercise B — الاسم بـ ‑ion
  {q:'A: Clark has collected stamps since he was twelve years old. B: How large is his _______?',o:['collection','collect','collected','collecting'],a:0,en:'collect → collection',ar:'collect → collection',tr:'منذ الثانية عشرة وكلارك يجمع الطوابع. ما حجم مجموعته؟'},
  {q:'A: Who instructed the trainees on weapons safety? B: Sgt Miller gave the _______.',o:['instruction','instruct','instructed','instructing'],a:0,en:'instruct → instruction',ar:'instruct → instruction',tr:'من علّم المتدرّبين سلامة الأسلحة؟ الرقيب ميلر.'},
  {q:'A: Lt Collins located the new mess hall easily. B: Yes, it\'s one of the easiest _______ to find on the base.',o:['locations','locates','located','locating'],a:0,en:'locate → location',ar:'locate → location',tr:'وجد الملازم المطعم بسهولة. نعم، من أسهل المواقع.'},
  {q:'A: Were you all confused by the last question on the test? B: Yes, there was a lot of _______ about that item.',o:['confusion','confuse','confused','confusing'],a:0,en:'confuse → confusion',ar:'confuse → confusion',tr:'هل ارتبكتم من السؤال الأخير؟ نعم، كان هناك ارتباك كبير.'},
  // Exercise C — الموضوع والفكرة الرئيسة
  {q:'"A Military Meeting": A briefing is a special kind of meeting where a person gives a group information clearly… What is the TOPIC?',o:['briefings','the military','questions','information'],a:0,en:'topic = briefings',ar:'الموضوع: الإيجازات',tr:'النص عن الإيجاز العسكري.'},
  {q:'"A Military Meeting" — What is the MAIN IDEA?',o:['Briefings are a good way to give information.','Briefings should be short and friendly.','Speakers give listeners time to ask questions.','There are several kinds of briefings.'],a:0,en:'main idea summarizes all',ar:'الفكرة الرئيسة تلخّص النصّ',tr:'الإيجاز وسيلة جيّدة لتبادل المعلومات.'},
  // Exercise D — كلمات تترافق
  {q:'Which words belong together? training + _______',o:['instructor','range','iron','attention'],a:0,en:'training instructor',ar:'مدرّب',tr:'مدرّب التدريب.'},
  {q:'Which words belong together? shoe + _______',o:['polish','mop','range','in'],a:0,en:'shoe polish',ar:'ورنيش أحذية',tr:'ورنيش الأحذية.'},
  {q:'Which words belong together? hot + _______',o:['iron','trainee','attention','range'],a:0,en:'hot iron',ar:'مكواة ساخنة',tr:'مكواة ساخنة.'},
  {q:'Which words belong together? firing + _______',o:['range','polish','mop','in'],a:0,en:'firing range',ar:'ميدان الرماية',tr:'ميدان الرماية.'},
  {q:'Which words belong together? basic + _______',o:['trainee','iron','attention','polish'],a:0,en:'basic trainee',ar:'متدرّب أساسي',tr:'متدرّب في التدريب الأساسي.'},
  {q:'Which words belong together? fall + _______',o:['in','range','iron','mop'],a:0,en:'fall in',ar:'يصطفّ',tr:'يصطفّ.'},
  {q:'Which words belong together? at + _______',o:['attention','polish','range','trainee'],a:0,en:'at attention',ar:'وضع الاستعداد',tr:'وضع الاستعداد.'},
  {q:'Which words belong together? wet + _______',o:['mop','range','attention','instructor'],a:0,en:'wet mop',ar:'ممسحة مبلّلة',tr:'ممسحة مبلّلة.'},
  // Exercise E — اختر الأفضل
  {q:'Someone spilled a drink. Please get the _______.',o:['mop','iron','broom','brush'],a:0,en:'spilled drink → mop',ar:'سائل مسكوب → ممسحة',tr:'سكب أحدهم مشروباً، أحضر الممسحة.'},
  {q:"Mr. Lemon is very _______, but you'll learn a lot in his class.",o:['tough','physical','strong','correct'],a:0,en:'strict teacher → tough',ar:'صارم → tough',tr:'السيّد ليمون صارم، لكنك ستتعلّم كثيراً.'},
  {q:'Mike climbs a rope _______ Jim.',o:['more easily than','most easily','easily than','the most easily'],a:0,en:'2 people → more … than',ar:'شخصان → more … than',tr:'مايك يتسلّق الحبل أسهل من جيم.'},
  {q:"I'm supposed to sweep the floor, but I can't find the _______.",o:['broom','iron','mop','instruction'],a:0,en:'sweep → broom',ar:'يكنس → مكنسة',tr:'عليّ كنس الأرض لكني لا أجد المكنسة.'},
  {q:'The teacher never raises her voice. She never _______.',o:['yells','drills','polishes','sweats'],a:0,en:'raise voice → yell',ar:'ترفع صوتها → تصرخ',tr:'المعلّمة لا ترفع صوتها أبداً، لا تصرخ.'},
  {q:"Don't let anyone enter the building. _______ the door.",o:['Guard','Drill','Mop','Polish'],a:0,en:'protect → guard',ar:'احرس الباب',tr:'لا تدع أحداً يدخل، احرس الباب.'},
  {q:'Howard drives _______ of all the drivers.',o:['the most cautiously','the more cautiously','most cautiously than','more cautiously than'],a:0,en:'of all → the most',ar:'of all → the most',tr:'هوارد أكثر السائقين حذراً.'},
  {q:'When people are unhappy with something, they often _______ a lot.',o:['complain','instruct','march','sweep'],a:0,en:'unhappy → complain',ar:'غير راضين → يشتكون',tr:'عندما لا يرضى الناس عن شيء يشتكون كثيراً.'},
  {q:'The army trainees must obey their _______ orders.',o:["drill sergeant's","mess hall's","doctor's","cadet's"],a:0,en:"trainees → drill sergeant's",ar:'أوامر رقيب التدريب',tr:'يجب أن يطيع المتدرّبون أوامر رقيب التدريب.'},
  {q:'Please _______ the other students in Room 212.',o:['join','drill','attend','yell at'],a:0,en:'go be with → join',ar:'انضمّ إليهم',tr:'انضمّ إلى الطلاب الآخرين في الغرفة 212.'},
  {q:'Dan studies Arabic _______ Tim.',o:['less regularly than','less regularly','the least regularly','least regularly than'],a:0,en:'2 people → less … than',ar:'شخصان → less … than',tr:'دان يدرس العربية بانتظام أقلّ من تيم.'},
  {q:'We cannot park near the building. We must keep that _______ clear.',o:['area','break','drill','guard'],a:0,en:'place → area',ar:'منطقة',tr:'لا نستطيع الوقوف قرب المبنى، يجب إبقاء المنطقة فارغة.'},
  {q:'Your shirt looks like you slept in it. You need to _______ it.',o:['iron','polish','dry','join'],a:0,en:'wrinkled shirt → iron',ar:'قميص مجعّد → يكوي',tr:'قميصك مجعّد، تحتاج أن تكويه.'},
  {q:'The mess hall is one of the easiest _______ to find on base.',o:['locations','located','locates','locating'],a:0,en:'one of the + noun',ar:'one of + اسم جمع',tr:'المطعم من أسهل المواقع في القاعدة.'},
  {q:'After you sweep the floor, _______ it with soap and water.',o:['mop','polish','iron','drill'],a:0,en:'soap and water → mop',ar:'صابون وماء → امسح',tr:'بعد الكنس امسح الأرض بالماء والصابون.'},
  {q:'The _______ have 300 beds.',o:['dorms','irons','mops','guards'],a:0,en:'beds → dorms',ar:'أسرّة → عنابر',tr:'في العنابر 300 سرير.'},
  {q:'I want to _______ a military school after this course.',o:['attend','complain','polish','sweep'],a:0,en:'school → attend',ar:'ألتحق بمدرسة',tr:'أريد الالتحاق بمدرسة عسكرية بعد الدورة.'},
  {q:'Trainees shoot their rifles at the _______.',o:['firing range','dorm','dining hall','briefing'],a:0,en:'shoot → firing range',ar:'ميدان الرماية',tr:'يطلق المتدرّبون النار في ميدان الرماية.'},
  {q:'We had no problems. _______ went well.',o:['Everything','Anything','Something','Nothing'],a:0,en:'no problems → everything',ar:'كلّ شيء',tr:'لم تكن لدينا مشاكل، كلّ شيء سار جيّداً.'},
  {q:'A _______ will become an officer after graduation.',o:['cadet','trainee','guard','TI or DI'],a:0,en:'officer school → cadet',ar:'طالب الكلّية العسكرية',tr:'طالب الكلّية العسكرية يصبح ضابطاً بعد التخرّج.'},
  {q:'I had to _______ under the fence to get to the other side.',o:['crawl','swim','sweep','march'],a:0,en:'under the fence → crawl',ar:'تحت السياج → يزحف',tr:'اضطررت للزحف تحت السياج.'},
  {q:'_______ exercise helps keep people in shape.',o:['Physical','Relaxed','Expensive','Quiet'],a:0,en:'in shape → physical',ar:'تمارين بدنية',tr:'التمارين البدنية تحافظ على لياقة الناس.'},
  {q:'After I _______ the floor several times, my hands were red.',o:['scrubbed','entered','marched','drilled'],a:0,en:'hands red → scrubbed',ar:'فركت الأرض',tr:'بعد أن فركت الأرض عدّة مرّات احمرّت يداي.'},
  {q:'If you want those boots to shine, _______ them!',o:['polish','guard','join','mop'],a:0,en:'shine → polish',ar:'تلمع → لمّعها',tr:'إذا أردت أن تلمع الأحذية فلمّعها!'},
  {q:'Basic trainees usually wear _______.',o:['BDUs','PT','TIs','DIs'],a:0,en:'wear → BDUs (uniform)',ar:'يلبسون البدلة الميدانية',tr:'يلبس المتدرّبون عادة البدلة الميدانية.'},
  {q:'Lucy laughs _______ Robert.',o:['more loudly than','the most loudly','most loudly than','the more loudly'],a:0,en:'2 people → more … than',ar:'شخصان → more … than',tr:'لوسي تضحك بصوت أعلى من روبرت.'},
  {q:"Don't go in! The sign says Do Not _______.",o:['Enter','Join','Sweep','Drill'],a:0,en:'go in → enter',ar:'ممنوع الدخول',tr:'لا تدخل! اللافتة تقول ممنوع الدخول.'},
  {q:'We march very well because the instructors _______ us again and again.',o:['drilled','guarded','joined','swept'],a:0,en:'practice → drilled',ar:'درّبونا مراراً',tr:'نسير جيّداً لأنّ المدرّبين درّبونا مراراً.'},
],
l2:[
  // Exercise A — اختر الجواب المناسب للسؤال
  {q:"What's your favorite kind of candy? — I like _______.",o:['chocolate','mayonnaise','ketchup','barbecue'],a:0,en:'candy → chocolate',ar:'حلوى → شوكولاتة',tr:'ما حلواك المفضّلة؟ الشوكولاتة.'},
  {q:"What kinds of drinks are you going to have at the party? — I'm going to buy some _______ and soda.",o:['wine','steak','cheese','sauce'],a:0,en:'drinks → wine',ar:'مشروبات',tr:'ما المشروبات في الحفلة؟ سأشتري … وصودا.'},
  {q:'Do we have any bread? — Yes, there are some _______ in the refrigerator.',o:['dinner rolls','cheese slices','cold drinks','fresh vegetables'],a:0,en:'bread → rolls',ar:'خبز → rolls',tr:'هل عندنا خبز؟ نعم، في الثلاجة خبز صغير.'},
  {q:"What do you want on your chicken sandwich? — I'd like _______, please.",o:['mustard, cheese, and mayonnaise','chocolate, pickles, and rolls','strawberries, pickles, and steaks','potato salad, sauce, and wine'],a:0,en:'sandwich toppings',ar:'إضافات الساندويتش',tr:'ماذا تريد على ساندويتش الدجاج؟'},
  {q:'How do you prepare your chicken? — I usually put some good _______ on it and then cook it.',o:['barbecue sauce','wedding cake','fresh strawberries','potato salad'],a:0,en:'cook chicken → barbecue sauce',ar:'صلصة الشواء',tr:'كيف تحضّر الدجاج؟ أضع صلصة شواء ثم أطبخه.'},
  {q:'Do you need more chips for the party? — Sure. Please buy two more _______.',o:['bags','steaks','gifts','rolls'],a:0,en:'chips → bags',ar:'أكياس',tr:'تحتاج رقائق أكثر؟ نعم، اشترِ كيسين.'},
  // Exercise B — نصيحة بـ should / ought to
  {q:"Mary hasn't seen her brother in a long time. → She _______ call him.",o:['should','shouldn\'t','used to','must not'],a:0,en:'advice → should',ar:'نصيحة → should',tr:'لم ترَ ماري أخاها منذ مدّة، ينبغي أن تتّصل به.'},
  {q:"I borrowed Helen's radio, and I broke it. → You _______ tell her right away.",o:['ought to','ought','would','used to'],a:0,en:'advice → ought to',ar:'نصيحة → ought to',tr:'استعرت راديو هيلين وكسرته، ينبغي أن تخبرها فوراً.'},
  {q:"My car won't start. I don't know what to do. → You _______ call the garage.",o:['should','shouldn\'t','would like','used to'],a:0,en:'advice → should',ar:'نصيحة',tr:'سيّارتي لا تشتغل، ينبغي أن تتّصل بالورشة.'},
  {q:'Tom is coughing a lot. → He _______ smoke so much.',o:["shouldn't","should","ought","must"],a:0,en:"negative advice → shouldn't",ar:"نصيحة بالنفي → shouldn't",tr:'توم يسعل كثيراً، لا ينبغي أن يدخّن كثيراً.'},
  // Exercise C — be supposed to
  {q:"What will Jane and Rick bring to the party tonight? → They _______ bring the drinks.",o:["'re supposed to","supposed to","'re suppose","'s supposed to"],a:0,en:'They are supposed to',ar:'They + are supposed to',tr:'ماذا سيحضران للحفلة؟ المفروض أن يحضرا المشروبات.'},
  {q:"I never bring my book to class. → You _______ bring it every day.",o:["'re supposed to","supposed","'re suppose to","are supposing to"],a:0,en:'obligation → be supposed to',ar:'واجب → be supposed to',tr:'لا أحضر كتابي أبداً. المفروض أن تحضره كلّ يوم.'},
  // Exercise D — somewhere / anywhere / nowhere
  {q:'Ron: Are you going _______ this evening? Bob: No.',o:['anywhere','nowhere','somewhere else','everywhere'],a:0,en:'question → anywhere',ar:'سؤال → anywhere',tr:'هل ستذهب لأيّ مكان هذا المساء؟'},
  {q:"Bob: Let's go _______. I haven't been out in a month.",o:['somewhere','anywhere','nowhere','no place'],a:0,en:"Let's (+) → somewhere",ar:'إثبات → somewhere',tr:'لنذهب إلى مكانٍ ما.'},
  {q:"Bob: I haven't been _______ in a month.",o:['anywhere','nowhere','somewhere','no where'],a:0,en:"haven't + anywhere",ar:'نفي → anywhere',tr:'لم أذهب لأيّ مكان منذ شهر.'},
  {q:"Ron: Is there _______ special you'd like to go?",o:['somewhere','nowhere','no place','none'],a:0,en:'offer question → somewhere',ar:'سؤال عرض → somewhere',tr:'هل هناك مكان مميّز تودّ الذهاب إليه؟'},
  {q:"Ron: How about that new restaurant near the stadium? I've heard there's _______ better.",o:['nowhere','anywhere','somewhere','everywhere'],a:0,en:'no place better → nowhere',ar:'لا مكان أفضل منه',tr:'سمعت أنه لا يوجد مكان أفضل منه.'},
  // Exercise E — اختر الكلمة الأفضل
  {q:"We've been married 25 years. Our _______ is this Friday.",o:['anniversary','honeymoon','tradition','ceremony'],a:0,en:'married years → anniversary',ar:'ذكرى الزواج',tr:'متزوّجان منذ 25 عاماً، ذكرانا هذه الجمعة.'},
  {q:"I bought two _______ of chips for my friend's party.",o:['bags','dishes','bars','bottles'],a:0,en:'chips → bags',ar:'أكياس رقائق',tr:'اشتريت كيسين من الرقائق لحفلة صديقي.'},
  {q:'How many _______ of meat do you want on this sandwich?',o:['slices','guests','clubs','bags'],a:0,en:'meat → slices',ar:'شرائح لحم',tr:'كم شريحة لحم تريد في الساندويتش؟'},
  {q:'Bill: May I have one of those? Tim: Sure. _______.',o:['Help yourself','Take a rain check','Have them over','Look them up'],a:0,en:'Sure → Help yourself',ar:'تفضّل',tr:'هل آخذ واحدة؟ بالتأكيد، تفضّل.'},
  {q:'He saw someone _______ the classroom.',o:['outside','above','under','between'],a:0,en:'outside the classroom',ar:'خارج الفصل',tr:'رأى شخصاً خارج الفصل.'},
  {q:"When did you buy these rolls? They're already _______.",o:['stale','fresh','afraid','inside'],a:0,en:'old bread → stale',ar:'خبز بائت',tr:'متى اشتريت هذا الخبز؟ صار بائتاً.'},
  {q:'How much water can this bottle _______?',o:['hold','barbecue','miss','mop'],a:0,en:'contain → hold',ar:'يتّسع لـ',tr:'كم ماءً تتّسع هذه القارورة؟'},
  {q:'How many _______ are you inviting to the party?',o:['guests','pickles','animals','babies'],a:0,en:'invite → guests',ar:'ضيوف',tr:'كم ضيفاً ستدعو للحفلة؟'},
  {q:'Bill: How many children do you have? Tim: _______ four.',o:["I've got","I've gotten","I got","I am"],a:0,en:'have = have got',ar:"I've got = عندي",tr:'كم طفلاً عندك؟ عندي أربعة.'},
  {q:"Bill: Where did Jim go? Tim: _______. He's in the other room watching TV.",o:['Nowhere','Any longer','Somewhere','No longer'],a:0,en:"didn't go → nowhere",ar:'لم يذهب لأيّ مكان',tr:'إلى أين ذهب جيم؟ لا مكان، هو في الغرفة الأخرى.'},
  {q:'How do I become a member of that sports _______?',o:['club','dorm','cuff','ring'],a:0,en:'member → club',ar:'عضو نادٍ',tr:'كيف أصبح عضواً في ذلك النادي الرياضي؟'},
  {q:'Bill: How did you know about the party? Tim: Mary called me the day _______.',o:['before','around','outside','inside'],a:0,en:'the day before',ar:'في اليوم السابق',tr:'كيف عرفت عن الحفلة؟ اتّصلت بي ماري في اليوم السابق.'},
  {q:'Bob and Tom _______ just to say hi.',o:['dropped in','had over','fell in','put aside'],a:0,en:'visit briefly → dropped in',ar:'مرّا للزيارة',tr:'مرّ بوب وتوم لمجرّد إلقاء التحية.'},
  {q:"Bill: I'm getting married on Sunday. Tim: That's great. Where are you going on your _______?",o:['honeymoon','physical','ceremony','luncheon'],a:0,en:'after wedding → honeymoon',ar:'شهر العسل',tr:'سأتزوّج الأحد. رائع! أين ستقضي شهر العسل؟'},
  {q:"Bill: What's your favorite fruit? Tim: _______.",o:['Strawberries','Barbecues','Mayonnaise','Chocolate'],a:0,en:'fruit → strawberries',ar:'فاكهة → فراولة',tr:'ما فاكهتك المفضّلة؟ الفراولة.'},
  {q:"Marie: Have you seen John and Linda this week? Tony: No. Let's _______.",o:['have them over','hold them up','have got them','turn them down'],a:0,en:'invite home → have them over',ar:'نستضيفهم',tr:'هل رأيت جون وليندا؟ لا، لنستضفهم عندنا.'},
  {q:"Bill: Is there something _______ that box? Tim: I don't know. Let's open it and see.",o:['inside','before','outside','afterward'],a:0,en:'open box → inside',ar:'داخل',tr:'هل يوجد شيء داخل الصندوق؟'},
  {q:"Bill: Let's leave at 2:00 on Friday. Tim: I can't. The boss is _______ a meeting, and I need to be there.",o:['holding','canceling','inviting','celebrating'],a:0,en:'hold a meeting',ar:'يعقد اجتماعاً',tr:'لا أستطيع، المدير يعقد اجتماعاً.'},
  {q:'The _______ came in the mail yesterday.',o:['invitation','celebration','company','anniversary'],a:0,en:'mail → invitation',ar:'دعوة بالبريد',tr:'وصلت الدعوة بالبريد أمس.'},
  // Exercise F — الجواب المناسب
  {q:'What would you like to drink? — _______',o:['Coffee would be fine, thanks.','Sure. I\'ll take the sodas.',"He'd like to get a job overseas.","I'm afraid we won't be able to."],a:0,en:'drink → coffee',ar:'مشروب',tr:'ماذا تشرب؟ قهوة لو سمحت.'},
  {q:'Can you and Charles come to a barbecue on Saturday? — _______',o:["I'm afraid we won't be able to.","Coffee would be fine, thanks.","It must be her nephew.","He'd like to get a job overseas."],a:0,en:'turn down invitation',ar:'اعتذار عن دعوة',tr:'هل تأتيان للشواء السبت؟ للأسف لن نستطيع.'},
  {q:'Who is that man walking with Mrs. Burton? — _______',o:['It must be her nephew from Miami.',"I'm afraid we won't be able to.",'Sure. I\'ll take the sodas.','Coffee would be fine.'],a:0,en:'deduction → must be',ar:'استنتاج → must be',tr:'من الرجل مع السيّدة بيرتون؟ لا بدّ أنه ابن أختها.'},
  {q:'Can you help me carry the drinks outside? — _______',o:["Sure. I'll take the sodas.","He'd like to get a job overseas.",'It must be her nephew.',"I'm afraid it's stale."],a:0,en:"offer → I'll",ar:"عرض → I'll",tr:'هل تساعدني بحمل المشروبات؟ أكيد، سآخذ الصودا.'},
  {q:'What is Al going to do this summer? — _______',o:["He'd like to get a job overseas.","Sure. I'll take the sodas.",'Coffee would be fine.','It must be her nephew.'],a:0,en:"desire → he'd like",ar:"رغبة → he'd like",tr:'ماذا سيفعل آل هذا الصيف؟ يودّ العمل في الخارج.'},
],
l3:[
  // Exercise A — اختر الجواب
  {q:'What did you have to do before you could visit the US? — I had to _______.',o:['complete a visa application','throw away my old passport','buy new office furniture','clean the floors in the barracks'],a:0,en:'visit US → visa application',ar:'طلب تأشيرة',tr:'ماذا فعلت قبل زيارة أمريكا؟ عبّأت طلب تأشيرة.'},
  {q:"Did you hear about my terrible car accident? — Yes. You're lucky to be _______.",o:['alive','married','retired','rich'],a:0,en:'accident → alive',ar:'حيّ',tr:'سمعت عن حادثي؟ نعم، أنت محظوظ أنك حيّ.'},
  {q:'How did you get your promotion? — I worked a lot and _______ it.',o:['earned','cashed','guarded','guessed'],a:0,en:'worked hard → earned',ar:'استحققتها',tr:'كيف ترقّيت؟ عملت كثيراً واستحققتها.'},
  {q:"Why did the captain yell at you when you were late? — Because he didn't like my _______.",o:['reason','service','roommate','medicine'],a:0,en:'late → reason',ar:'السبب',tr:'لماذا صرخ عليك النقيب؟ لم يعجبه سببي.'},
  {q:'How many soldiers are on the base? — _______ 2,000.',o:['Around','Behind','Between','Across'],a:0,en:'approximately → around',ar:'حوالي',tr:'كم جندياً في القاعدة؟ حوالي 2000.'},
  {q:'Where did you learn so much about US history? — We went to the _______ downtown.',o:['museum','restaurant','hospital','stadium'],a:0,en:'history → museum',ar:'متحف',tr:'أين تعلّمت التاريخ الأمريكي؟ في المتحف.'},
  // Exercise B — was / were going to
  {q:'Did John study last night? — No, he _______ study, but he fell asleep.',o:['was going to','were going to','is going to','going to'],a:0,en:'he → was going to',ar:'he → was',tr:'هل ذاكر جون؟ كان سيذاكر لكنه نام.'},
  {q:'Did you and Jane go to the beach last Saturday? — No, we _______ go, but it rained.',o:['were going to','was going to','are going to','going'],a:0,en:'we → were going to',ar:'we → were',tr:'كنّا سنذهب للشاطئ لكنها أمطرت.'},
  {q:'Did you and your friend go downtown last week? — No, we were going to go, but we _______ study.',o:['had to','have to','has to','having to'],a:0,en:'past → had to',ar:'الماضي → had to',tr:'كنّا سنذهب لكن اضطررنا للمذاكرة.'},
  {q:"Did your children watch that funny TV show last night? — No, they were going to, but it _______ on too late.",o:['was','is','were','be'],a:0,en:'past → was',ar:'الماضي → was',tr:'كانوا سيشاهدون لكنه عُرض متأخّراً.'},
  // Exercise C — else
  {q:'Choose the correct sentence. (no one / else / called)',o:['No one else called this afternoon.','No else one called this afternoon.','No one called else this afternoon.','Else no one called this afternoon.'],a:0,en:'no one + else',ar:'else بعد no one',tr:'لم يتّصل أحد غيره بعد الظهر.'},
  {q:'Is there anything _______ I can get you?',o:['else','other','more else','elses'],a:0,en:'anything else',ar:'شيء آخر',tr:'هل هناك شيء آخر أحضره لك؟'},
  {q:"I've never lived _______ except San Antonio.",o:['anywhere else','else anywhere','somewhere else','nowhere else'],a:0,en:'never + anywhere else',ar:'مع never → anywhere else',tr:'لم أسكن مكاناً آخر غير سان أنطونيو.'},
  // Exercise D — املأ الفراغ
  {q:"Since I was a small child, I've always wanted to take a _______ on a motorcycle.",o:['ride','reason','visa','photo'],a:0,en:'take a ride',ar:'جولة',tr:'منذ صغري أريد جولة على درّاجة نارية.'},
  {q:"I've read that there are some really _______ animals in the ocean.",o:['unusual','usual','dead','around'],a:0,en:'strange → unusual',ar:'غير عادية',tr:'قرأت أنّ في المحيط حيوانات غريبة جداً.'},
  {q:"Have you ever _______ that there's a face on the moon?",o:['noticed','required','ordered','earned'],a:0,en:'see → noticed',ar:'لاحظت',tr:'هل لاحظت يوماً أنّ على القمر وجهاً؟'},
  {q:"Most jobs that pay well _______ a high school diploma and bachelor's degree.",o:['require','notice','order','ride'],a:0,en:'need → require',ar:'تتطلّب',tr:'معظم الوظائف ذات الأجر الجيّد تتطلّب شهادة.'},
  {q:'In the past, most family _______ were in black and white.',o:['photos','orders','reasons','rides'],a:0,en:'black and white → photos',ar:'صور',tr:'في الماضي كانت صور العائلة بالأبيض والأسود.'},
  {q:"We're having _______ cold weather this winter.",o:['unusually','unusual','usual','usually'],a:0,en:'adverb + adjective → unusually',ar:'حال قبل الصفة',tr:'الطقس بارد على غير العادة هذا الشتاء.'},
  {q:'Mary would like to buy some music CDs _______ some new English books.',o:['in addition to','around','unusual','was going to'],a:0,en:'also → in addition to',ar:'بالإضافة إلى',tr:'تريد ماري شراء أقراص بالإضافة إلى كتب.'},
  {q:'When I came back from vacation, all of my house plants were _______.',o:['dead','alive','unusual','usual'],a:0,en:'no water → dead',ar:'ميّتة',tr:'عندما رجعت من الإجازة كانت نباتاتي ميّتة.'},
  {q:'There are _______ 950 students who attend our school.',o:['around','in addition','usual','unusual'],a:0,en:'approximately → around',ar:'حوالي',tr:'في مدرستنا حوالي 950 طالباً.'},
  {q:'The captain _______ everyone to stand at attention.',o:['ordered','noticed','required','earned'],a:0,en:'command → ordered',ar:'أمر',tr:'أمر النقيب الجميع بالوقوف استعداداً.'},
  {q:'The _______ winter weather in Canada is snowy and cold.',o:['usual','unusually','usually','dead'],a:0,en:'normal → usual',ar:'المعتاد',tr:'الطقس الشتوي المعتاد في كندا ثلجي وبارد.'},
  // Exercise E — اختر الأفضل
  {q:'Where can I _______ for a visa?',o:['apply','afford','wrap','retire'],a:0,en:'apply for a visa',ar:'أتقدّم بطلب',tr:'أين أتقدّم بطلب تأشيرة؟'},
  {q:'Famous Americans sometimes get their picture on stamps after they _______.',o:['die','close','dial','oil'],a:0,en:'after death → die',ar:'يموتون',tr:'المشاهير يظهرون على الطوابع بعد وفاتهم.'},
  {q:'University students study for about four years before they _______ their diplomas.',o:['earn','drive','drill','guard'],a:0,en:'diploma → earn',ar:'ينالون الشهادة',tr:'يدرس الطلاب أربع سنوات قبل نيل الشهادة.'},
  {q:'After the accident, the doctors had to work hard to keep the patient _______.',o:['alive','full','dead','afraid'],a:0,en:'keep alive',ar:'على قيد الحياة',tr:'عمل الأطبّاء بجدّ لإبقاء المريض حيّاً.'},
  {q:'You need a good camera if you want to take beautiful _______.',o:['photographs','appliances','celebrations','pedestrians'],a:0,en:'camera → photographs',ar:'صور',tr:'تحتاج كاميرا جيّدة لالتقاط صور جميلة.'},
  {q:"Sarah: You didn't come to the party last night. What happened? Julie: I'm sorry, I don't have a good _______. I just forgot.",o:['reason','chance','future','opinion'],a:0,en:'excuse → reason',ar:'سبب',tr:'آسفة، ليس عندي سبب مقنع، نسيت فقط.'},
  {q:'My friend drove me home because I _______ my house keys inside my car.',o:['left','died','sliced','lived'],a:0,en:'forgot keys → left',ar:'نسيت (تركت)',tr:'أوصلني صديقي لأني تركت مفاتيحي في السيّارة.'},
  {q:"I forgot to get my _______ early, so I couldn't leave the country on time.",o:['visa','broom','area','land'],a:0,en:'leave country → visa',ar:'تأشيرة',tr:'نسيت استخراج التأشيرة مبكراً.'},
  {q:'I love to try new food and hear new languages when I go _______.',o:['overseas','holiday','history','museum'],a:0,en:'new languages → overseas',ar:'للخارج',tr:'أحبّ تجربة طعام جديد عندما أسافر للخارج.'},
  {q:'Some people say that cats have nine _______ because they never get hurt when they fall.',o:['lives','deaths','meals','rides'],a:0,en:'nine lives',ar:'سبع أرواح (تسع)',tr:'يقال إنّ للقطط تسع أرواح.'},
  {q:"It stopped raining, so the coach didn't have to _______ the important soccer game.",o:['postpone','celebrate','instruct','bargain'],a:0,en:'rain → postpone',ar:'يؤجّل',tr:'توقّف المطر فلم يضطرّ المدرّب لتأجيل المباراة.'},
  {q:'Which two words have opposite meanings?',o:['death, life','briefing, meeting','mop, clean','anniversary, celebration'],a:0,en:'death ↔ life',ar:'موت ↔ حياة',tr:'أيّ كلمتين متضادّتان؟'},
  {q:'Sergeant Michaels got _______ for his overseas assignment.',o:['orders','history','holidays','applications'],a:0,en:'assignment → orders',ar:'أوامر نقل',tr:'تلقّى الرقيب مايكلز أوامر مهمّته في الخارج.'},
  {q:"Does this job _______ a driver's license?",o:['require','notice','order','guard'],a:0,en:'need → require',ar:'يتطلّب',tr:'هل تتطلّب الوظيفة رخصة قيادة؟'},
  {q:"To enter this school, you'll need to bring several _______.",o:['documents','rain checks','statements','continents'],a:0,en:'papers → documents',ar:'مستندات',tr:'للالتحاق بالمدرسة ستحتاج عدّة مستندات.'},
  {q:'The United States is on what _______?',o:['continent','highway','company','holiday'],a:0,en:'North America → continent',ar:'قارّة',tr:'على أيّ قارّة تقع أمريكا؟'},
  {q:'Tom: What was your favorite class in high school? Bill: _______.',o:['History','Death','Report','Future'],a:0,en:'class → history',ar:'تاريخ',tr:'ما مادّتك المفضّلة؟ التاريخ.'},
  {q:'US President George Washington was born in 1732 and _______ in 1799.',o:['died','ordered','applied','lived'],a:0,en:'born … died',ar:'وُلد … مات',tr:'وُلد جورج واشنطن عام 1732 وتوفّي 1799.'},
  {q:'We keep some old, beautiful, famous, and important items in _______.',o:['museums','restaurants','countries','stations'],a:0,en:'old items → museums',ar:'متاحف',tr:'نحفظ القطع القديمة والمهمّة في المتاحف.'},
],
l4:[
  // Exercise A — الجواب المناسب
  {q:'Why did you choose this hospital? — _______',o:['They give the best and newest treatment here.','He ordered me to wipe the water from the table.','Because she was crying a lot and wouldn\'t quiet down.','He examined my injuries and gave me some pills.'],a:0,en:'hospital → treatment',ar:'علاج',tr:'لماذا اخترت هذا المستشفى؟ أفضل علاج.'},
  {q:'What did the DI order you to do? — _______',o:['He ordered me to wipe the water from the table.',"Because I'm not feeling well.",'They give the best treatment here.',"She's the doctor who's operating on me."],a:0,en:'order → ordered me to',ar:'أمرني أن',tr:'ماذا أمرك المدرّب؟ أن أمسح الماء عن الطاولة.'},
  {q:"Why is your daughter's face so red? — _______",o:["Because she was crying a lot and wouldn't quiet down.",'He examined my injuries.',"She's the doctor who's operating on me.",'He ordered me to wipe the table.'],a:0,en:'red face → crying',ar:'كانت تبكي',tr:'لماذا وجه ابنتك أحمر؟ كانت تبكي كثيراً.'},
  {q:'What did the doctor do for you? — _______',o:['He examined my injuries and gave me some pills.','He ordered me to wipe the water.',"Because I need to lie down.",'They give the newest treatment here.'],a:0,en:'doctor → examined',ar:'فحصني',tr:'ماذا فعل الطبيب؟ فحص إصاباتي وأعطاني حبوباً.'},
  {q:'Why are we staying home tonight? — _______',o:["Because I'm not feeling well, and I need to lie down.","She's the doctor who's operating on me.",'He examined my injuries.','He ordered me to wipe the table.'],a:0,en:'stay home → not feeling well',ar:'لست بخير',tr:'لماذا سنبقى في البيت؟ لست بخير وأحتاج أن أستلقي.'},
  {q:"Who's Doctor Smith? — _______",o:["She's the doctor who's operating on me next month.",'He examined my injuries.',"Because I'm not feeling well.",'They give the best treatment.'],a:0,en:'who → the doctor who …',ar:'هي الطبيبة التي …',tr:'من الدكتورة سميث؟ هي التي ستجري لي العملية.'},
  // Exercise B — الضمائر المنعكسة
  {q:'Jane: Do they ever go by _______ to the movies?',o:['themselves','theirselves','himself','ourselves'],a:0,en:'they → themselves',ar:'they → themselves',tr:'هل يذهبون وحدهم للسينما؟'},
  {q:'Beth: Anna never goes by _______.',o:['herself','himself','itself','yourself'],a:0,en:'Anna → herself',ar:'هي → herself',tr:'آنا لا تذهب وحدها أبداً.'},
  {q:'Beth: … but Jim usually goes by _______.',o:['himself','hisself','herself','themselves'],a:0,en:'Jim → himself',ar:'هو → himself',tr:'لكن جيم يذهب وحده عادة.'},
  {q:'Do you like my dress? I made it _______.',o:['myself','yourself','herself','itself'],a:0,en:'I → myself',ar:'أنا → myself',tr:'أيعجبك فستاني؟ صنعته بنفسي.'},
  {q:'Bob: How did you get _______ ready for the trip overseas? Lee: We planned the trip.',o:['yourselves','yourself','ourselves','themselves'],a:0,en:'you (plural) → yourselves',ar:'أنتم → yourselves',tr:'كيف جهّزتم أنفسكم للرحلة؟'},
  {q:'Lee: We planned the trip, got _______ passports, and applied for visas.',o:['ourselves','yourselves','themselves','myself'],a:0,en:'we → ourselves',ar:'نحن → ourselves',tr:'خطّطنا وأخرجنا لأنفسنا جوازات.'},
  {q:'People can stay well by exercising, eating well, and taking care of _______.',o:['themselves','himself','yourselves','itself'],a:0,en:'people → themselves',ar:'الناس → themselves',tr:'يبقى الناس بصحّة بالعناية بأنفسهم.'},
  {q:'Jane _______ wrote the letter to the newspaper.',o:['herself','himself','itself','myself'],a:0,en:'emphatic → herself',ar:'للتأكيد → herself',tr:'جين بنفسها كتبت الرسالة للجريدة.'},
  {q:'Mary: How did you hurt _______? Ron: I cut myself with a sharp knife.',o:['yourself','myself','himself','yourselves'],a:0,en:'you → yourself',ar:'أنت → yourself',tr:'كيف آذيت نفسك؟ جرحت نفسي بسكّين.'},
  {q:'That dog is looking at _______ in the mirror.',o:['itself','himself','themselves','herself'],a:0,en:'dog → itself',ar:'حيوان → itself',tr:'ذلك الكلب ينظر لنفسه في المرآة.'},
  {q:'Hal _______ cooked dinner and invited us to come over.',o:['himself','herself','itself','themselves'],a:0,en:'Hal → himself',ar:'هو → himself',tr:'هال بنفسه طبخ العشاء ودعانا.'},
  // Exercise C — ‑ly
  {q:'I take these pills _______. (every night)',o:['nightly','nighty','nightily','nights'],a:0,en:'night + ly',ar:'كلّ ليلة',tr:'آخذ هذه الحبوب كلّ ليلة.'},
  {q:'He has to go to the clinic _______. (every day)',o:['daily','dayly','days','dailly'],a:0,en:'day → daily',ar:'يومياً',tr:'عليه أن يذهب للعيادة يومياً.'},
  {q:'They must review the records _______. (once a month)',o:['monthly','monthy','months','monthely'],a:0,en:'month + ly',ar:'شهرياً',tr:'يجب أن يراجعوا السجلّات شهرياً.'},
  {q:'Bob gets a _______ checkup. (once a year)',o:['yearly','years','year','yearily'],a:0,en:'year + ly',ar:'سنوي',tr:'يجري بوب فحصاً سنوياً.'},
  {q:'We have to wash our clothes _______. (once a week)',o:['weekly','weekely','weeks','weekily'],a:0,en:'week + ly',ar:'أسبوعياً',tr:'علينا غسل ملابسنا أسبوعياً.'},
  {q:'My dad likes to watch the _______ news. (each night)',o:['nightly','night','nights','nightily'],a:0,en:'adjective → nightly',ar:'نشرة الأخبار الليلية',tr:'أبي يحبّ مشاهدة أخبار المساء.'},
  // Exercise D — أفعال الربط
  {q:"Don't tell Jane about the surprise party. She can never _______ quiet.",o:['keep','smell','taste','sound'],a:0,en:'keep quiet',ar:'تبقى صامتة',tr:'لا تخبر جين عن الحفلة، لا تستطيع الكتمان.'},
  {q:'Al _______ sick today. He should go home early.',o:['seems','tastes','smells','keeps'],a:0,en:'seems sick',ar:'يبدو مريضاً',tr:'يبدو آل مريضاً اليوم.'},
  {q:'These strawberries will _______ great with fresh cream.',o:['taste','sound','appear','become'],a:0,en:'food → taste',ar:'طعمها',tr:'ستكون الفراولة لذيذة مع القشطة.'},
  {q:"My brother _______ happy because he's smiling.",o:['appears','tastes','smells','keeps'],a:0,en:'smiling → appears happy',ar:'يبدو سعيداً',tr:'أخي يبدو سعيداً لأنه يبتسم.'},
  {q:'Tom called me at 4:00 in the morning, and he _______ very upset.',o:['sounded','tasted','smelled','kept'],a:0,en:'phone → sounded',ar:'بدا صوته',tr:'اتّصل توم فجراً وبدا صوته منزعجاً.'},
  {q:"If you eat a good breakfast, you won't _______ tired before lunch.",o:['get','smell','taste','sound'],a:0,en:'get tired',ar:'تتعب',tr:'إذا أفطرت جيّداً فلن تتعب قبل الغداء.'},
  {q:'Fresh bread _______ delicious when it comes out of the oven.',o:['smells','sounds','appears','keeps'],a:0,en:'bread → smells',ar:'رائحته',tr:'الخبز الطازج رائحته لذيذة عند خروجه من الفرن.'},
  // Exercise E — اختر الأفضل
  {q:'You need to remain _______ when someone takes your photo.',o:['still','basic','easy','dizzy'],a:0,en:'no movement → still',ar:'ثابتاً',tr:'يجب أن تبقى ثابتاً عند التصوير.'},
  {q:'You should rest, Mary. You _______ tired.',o:['seem','treat','doubt','mind'],a:0,en:'linking verb → seem',ar:'تبدين',tr:'يجب أن ترتاحي، تبدين متعبة.'},
  {q:'Which words go together?',o:['ankle, sprained','dead, climate','fresh, airline','tough, midnight'],a:0,en:'sprained ankle',ar:'كاحل ملتوٍ',tr:'أيّ كلمتين تترافقان؟'},
  {q:'Which two words have opposite meanings? (medical)',o:['injure, treat','instruct, teach','prescribe, give','apply, fill out'],a:0,en:'injure ↔ treat',ar:'يصيب ↔ يعالج',tr:'أيّ كلمتين متضادّتان؟'},
  {q:'When I stood up quickly, I felt _______.',o:['dizzy','humid','local','spare'],a:0,en:'stood up quickly → dizzy',ar:'دائخ',tr:'عندما وقفت بسرعة شعرت بدوار.'},
  {q:"After Major Green's operation, his doctor prescribed two weeks of _______.",o:['bed rest','laboratory','ankle bone','allergies'],a:0,en:'after operation → bed rest',ar:'راحة في السرير',tr:'بعد العملية وصف الطبيب أسبوعين من الراحة.'},
  {q:'Which two words have similar meanings?',o:['seem, appear','enter, leave','slice, guess','earn, lose'],a:0,en:'seem = appear',ar:'يبدو = يبدو',tr:'أيّ كلمتين مترادفتان؟'},
  {q:'Doctors tried to help the man quickly because he was _______ a lot from his injuries.',o:['bleeding','bathing','pushing','inflating'],a:0,en:'injuries → bleeding',ar:'ينزف',tr:'حاول الأطبّاء إسعافه لأنه كان ينزف كثيراً.'},
  {q:"Doctors often send patients' blood to _______.",o:['labs','barns','dens','stores'],a:0,en:'blood tests → labs',ar:'المختبرات',tr:'يرسل الأطبّاء دم المرضى للمختبرات.'},
  {q:"Some people don't like to take _______ when they're sick. They like to use natural treatments instead.",o:['drugs','drinks','breaks','records'],a:0,en:'medicine → drugs',ar:'أدوية',tr:'بعض الناس لا يحبّون الأدوية عند المرض.'},
  {q:"If you're in an emergency and upset, the first thing you should do is _______.",o:['calm down','turn down','get back','pass out'],a:0,en:'upset → calm down',ar:'اهدأ',tr:'في الطوارئ أوّل شيء تفعله أن تهدأ.'},
  {q:'_______ can be a tablet or a pill.',o:['An aspirin','Blood','A mirror','Labs'],a:0,en:'tablet → aspirin',ar:'أسبرين',tr:'الأسبرين قد يكون قرصاً أو حبّة.'},
  // Exercise F — املأ الفراغ
  {q:"The first medication didn't help, so the doctor _______ another kind.",o:['prescribed','pulled','sprained','mirrored'],a:0,en:'medication → prescribed',ar:'وصف',tr:'الدواء الأوّل لم ينفع فوصف الطبيب نوعاً آخر.'},
  {q:'I had to stop exercising for a few days because I _______ a muscle.',o:['pulled','prescribed','sprained','bled'],a:0,en:'pulled a muscle',ar:'شددت عضلة',tr:'توقّفت عن التمارين لأني شددت عضلة.'},
  {q:'The doctor called me after he got the tests back from the _______.',o:['laboratory','pharmacy','mirror','flu'],a:0,en:'tests → laboratory',ar:'المختبر',tr:'اتّصل الطبيب بعد وصول التحاليل من المختبر.'},
  {q:"Some people believe that they'll have seven years of bad luck if they break a _______.",o:['mirror','pill','record','muscle'],a:0,en:'bad luck → mirror',ar:'مرآة',tr:'يعتقد البعض أنّ كسر المرآة يجلب سبع سنوات نحس.'},
  {q:'Doctors often prescribe _______ for their patients.',o:['penicillin','mirrors','flu','pharmacies'],a:0,en:'medicine → penicillin',ar:'بنسلين',tr:'كثيراً ما يصف الأطبّاء البنسلين.'},
  {q:'All workers in the US must have a _______.',o:['social security number','laboratory','sprained ankle','pharmacy'],a:0,en:'workers → SSN',ar:'رقم الضمان الاجتماعي',tr:'كلّ العاملين في أمريكا لديهم رقم ضمان اجتماعي.'},
  {q:'Many _______ in the US have drive-thru service. People can get their medicine without leaving their cars.',o:['pharmacies','laboratories','mirrors','muscles'],a:0,en:'medicine → pharmacies',ar:'صيدليات',tr:'كثير من الصيدليات فيها خدمة من السيّارة.'},
  {q:'Jacob fell down on the ice and _______ his ankle.',o:['sprained','prescribed','pulled up','wiped'],a:0,en:'ankle → sprained',ar:'لوى كاحله',tr:'سقط جيكوب على الجليد ولوى كاحله.'},
  {q:'The doctor prescribed a lot of bed rest because I have the _______.',o:['flu','mirror','pharmacy','record'],a:0,en:'sick → flu',ar:'إنفلونزا',tr:'وصف الطبيب راحة لأنّ عندي إنفلونزا.'},
]
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  // — Lesson 5 · Exercise A —
  {q:'A person should keep all important _______ in a safe place.',o:['museums','documents','continents'],a:1,en:'papers → documents',ar:'مستندات',tr:'يجب حفظ المستندات المهمّة في مكان آمن.'},
  {q:'We need a good _______ and _______ to clean the barracks.',o:['broom, mop','iron, polish','dorm, boot'],a:0,en:'clean → broom, mop',ar:'مكنسة وممسحة',tr:'نحتاج مكنسة وممسحة لتنظيف الثكنة.'},
  {q:'Our 25th wedding _______ is tomorrow.',o:['reception','barbecue','anniversary'],a:2,en:'25th → anniversary',ar:'ذكرى',tr:'ذكرى زواجنا الـ25 غداً.'},
  {q:"There's no school tomorrow. It's a _______.",o:['ride','holiday','visa'],a:1,en:'no school → holiday',ar:'عطلة',tr:'لا مدرسة غداً، إنها عطلة.'},
  {q:'I want to _______ the Marines after I finish high school.',o:['join','march','scrub'],a:0,en:'Marines → join',ar:'ينضمّ',tr:'أريد الانضمام للمارينز بعد الثانوية.'},
  {q:'Take this _______ every four hours.',o:['medication','pharmacy','operation'],a:0,en:'take → medication',ar:'دواء',tr:'خذ هذا الدواء كلّ أربع ساعات.'},
  {q:'You must show your ID to the _______ at the gate.',o:['guest','clerk','guard'],a:2,en:'gate → guard',ar:'الحارس',tr:'يجب أن تُري هويّتك للحارس عند البوّابة.'},
  {q:'The _______ is open from 0700 to 2000 hours.',o:['barbecue','pharmacy','luncheon'],a:1,en:'open hours → pharmacy',ar:'صيدلية',tr:'الصيدلية مفتوحة من 7 صباحاً إلى 8 مساءً.'},
  {q:"Bob: Is it raining outside? Your clothes are wet. Tom: No, I'm _______. I just ran three miles.",o:['sweating','complaining','polishing'],a:0,en:'ran → sweating',ar:'أتعرّق',tr:'لا، أنا متعرّق، ركضت ثلاثة أميال.'},
  {q:'_______ usually causes pain.',o:['A pulse','A pill','An injury'],a:2,en:'pain → injury',ar:'إصابة',tr:'الإصابة تسبّب الألم عادة.'},
  {q:'Australia is the smallest _______.',o:['continent','land','ranch'],a:0,en:'Australia → continent',ar:'قارّة',tr:'أستراليا أصغر قارّة.'},
  {q:"The nurse took Sgt Dell's _______ and _______ because he said he didn't feel well.",o:['medicine, prescription','pulse, blood pressure','operation, treatment'],a:1,en:'nurse takes → pulse, BP',ar:'النبض والضغط',tr:'قاست الممرّضة نبضه وضغطه.'},
  {q:"Jerry painted his house all _______ himself. He didn't need any help.",o:['in','on','by'],a:2,en:'all by himself',ar:'وحده تماماً',tr:'دهن جيري بيته وحده تماماً.'},
  {q:"I don't want to _______, but this food is terrible.",o:['scrub','iron','complain'],a:2,en:'terrible → complain',ar:'أشتكي',tr:'لا أريد أن أشتكي لكنّ الطعام سيّئ.'},
  {q:"Did you get _______ to Mary's wedding?",o:['an invitation','a document','a holiday'],a:0,en:'wedding → invitation',ar:'دعوة',tr:'هل وصلتك دعوة لعرس ماري؟'},
  {q:'Will you need your passport and _______ to travel in Africa?',o:['visas','mirrors','irons'],a:0,en:'passport → visas',ar:'تأشيرات',tr:'هل تحتاج جوازاً وتأشيرات للسفر في أفريقيا؟'},
  {q:"David: Susan, are you going by _______ to the dance? Susan: No, I'm going with Janet.",o:['himself','yourself','itself'],a:1,en:'you → yourself',ar:'أنتِ → yourself',tr:'هل ستذهبين وحدك للحفلة؟'},
  {q:'People with strong _______ can run fast and far.',o:['traditions','injuries','muscles'],a:2,en:'run fast → muscles',ar:'عضلات',tr:'أصحاب العضلات القويّة يركضون بسرعة.'},
  {q:'The _______ of their grandfather made Sam and Betty very sad.',o:['reason','death','drill'],a:1,en:'sad → death',ar:'وفاة',tr:'وفاة جدّهم أحزنت سام وبيتي.'},
  {q:'The DI _______ the trainees every day for four hours.',o:['drills','celebrates','invites'],a:0,en:'DI → drills',ar:'يدرّب',tr:'يدرّب المدرّب المتدرّبين أربع ساعات يومياً.'},
  {q:"It's been _______ cold this winter.",o:['unusually','usually','usual'],a:0,en:'adverb + adjective',ar:'على غير العادة',tr:'كان الشتاء بارداً على غير العادة.'},
  {q:'Mike had several _______ for entering the navy.',o:['areas','lives','reasons'],a:2,en:'why → reasons',ar:'أسباب',tr:'كان لمايك عدّة أسباب للالتحاق بالبحرية.'},
  {q:'Steve and Jane invited 150 _______ to their wedding.',o:['ceremonies','company','guests'],a:2,en:'invited → guests',ar:'ضيوف',tr:'دعا ستيف وجين 150 ضيفاً لعرسهما.'},
  // — Lesson 5 · Exercise C (المعنى) —
  {q:'trainee = ?',o:['a person who receives training','to give medical help to a person','an order for medicine'],a:0,en:'trainee',ar:'متدرّب',tr:'المتدرّب: شخص يتلقّى التدريب.'},
  {q:'treat = ?',o:['a round piece of bread','to give medical help to a person','a military uniform for battle'],a:1,en:'treat',ar:'يعالج',tr:'يعالج: يقدّم مساعدة طبّية.'},
  {q:'prescription = ?',o:['an order for medicine','regular practice, often by soldiers','to clean something with a cloth'],a:0,en:'prescription',ar:'وصفة طبّية',tr:'الوصفة: طلب دواء.'},
  {q:'roll = ?',o:['a round piece of bread','causes a fever and stomachache','a military uniform for battle'],a:0,en:'roll',ar:'خبز مدوّر',tr:'roll: قطعة خبز مدوّرة.'},
  {q:'BDUs = ?',o:['a military uniform for battle','an order for medicine','a round piece of bread'],a:0,en:'BDUs',ar:'البدلة الميدانية',tr:'BDUs: زيّ عسكري ميداني.'},
  {q:'wipe = ?',o:['to clean something with a cloth','to give medical help','regular practice by soldiers'],a:0,en:'wipe',ar:'يمسح',tr:'يمسح بقطعة قماش.'},
  {q:'flu = ?',o:['causes a fever and stomachache','a person who receives training','an order for medicine'],a:0,en:'flu',ar:'إنفلونزا',tr:'الإنفلونزا تسبّب الحمّى.'},
  {q:'drill = ?',o:['regular practice, often by soldiers','to clean something with a cloth','a round piece of bread'],a:0,en:'drill',ar:'تدريب متكرّر',tr:'drill: تدريب منتظم للجنود.'},
  // — Lesson 5 · Exercise D —
  {q:'We have barbecues _______ the house.',o:['inside','outside'],a:1,en:'barbecue → outside',ar:'خارج',tr:'نقيم الشواء خارج البيت.'},
  {q:'The soldiers marched to the mess hall. (marched = ?)',o:['looked at the menu','walked in a military way'],a:1,en:'march = walk in a military way',ar:'سار بخطوة عسكرية',tr:'سار الجنود إلى المطعم.'},
  {q:'A drill instructor is a special kind of _______.',o:['teacher','exercise'],a:0,en:'instructor → teacher',ar:'معلّم',tr:'مدرّب التدريب نوع من المعلّمين.'},
  {q:'The mother told her children to sit still. (still = ?)',o:['on a chair','without moving'],a:1,en:'still = without moving',ar:'بلا حركة',tr:'طلبت الأمّ من أطفالها الجلوس بلا حركة.'},
  {q:"I haven't talked to Betty in a while. = ?",o:['I just talked to her.','I talked to her a month ago.'],a:1,en:'a while = some time',ar:'منذ فترة',tr:'لم أكلّم بيتي منذ فترة.'},
  {q:"The bread tastes awful because it's _______.",o:['fresh','stale'],a:1,en:'awful → stale',ar:'بائت',tr:'طعم الخبز سيّئ لأنه بائت.'},
  {q:'I filled out an application. (application = ?)',o:['a special form','a certificate'],a:0,en:'application = form',ar:'استمارة',tr:'عبّأت طلباً.'},
  {q:'Tim accidentally hit me with the ball. Now my eye is swollen. = ?',o:["It's bigger.","It's dizzy."],a:0,en:'swollen = bigger',ar:'متورّم = أكبر',tr:'عيني متورّمة.'},
  {q:'Before I leave the clinic, I need to _______.',o:['sign in','sign out'],a:1,en:'leave → sign out',ar:'أسجّل خروجي',tr:'قبل مغادرة العيادة أسجّل خروجي.'},
  {q:'A luncheon is a type of _______.',o:['uniform','meal'],a:1,en:'luncheon → meal',ar:'وجبة',tr:'الغداء الرسمي نوع من الوجبات.'},
  // — Lesson 5 · Exercise G (الجواب المناسب) —
  {q:'We would like you and your wife to come to our barbecue this Saturday.',o:["Thank you. We'll be there.","I'll make the potato salad.","I'm afraid the company is late.",'The steak is delicious.'],a:0,en:'accept invitation',ar:'قبول الدعوة',tr:'نودّ دعوتكما للشواء. شكراً، سنحضر.'},
  {q:'How long will you be overseas?',o:['My orders are for a year.','I want to travel to Africa.',"I don't need a visa to go there.","I'll send you an e-mail."],a:0,en:'how long → a year',ar:'المدّة',tr:'كم ستبقى في الخارج؟ أوامري لسنة.'},
  {q:'Why do you feel dizzy?',o:['I hit my head.','I sprained my ankle.','I injured my finger.','I pulled a muscle.'],a:0,en:'dizzy → hit head',ar:'ضربت رأسي',tr:'لماذا تشعر بالدوار؟ ضربت رأسي.'},
  {q:'What did you like the least about basic training?',o:['Doing PT every day was tough.','We scrubbed the floors today.','I earn a lot of money.',"I'd like to iron my BDUs."],a:0,en:'least liked → tough',ar:'الأقلّ إعجاباً',tr:'ما أقلّ ما أعجبك؟ التمارين اليومية كانت صعبة.'},
  // — Lesson 5 · Exercise L (الاستنتاج) —
  {q:'We turned out all the lights and waited in the dark house… As soon as George walked into the room, we all yelled, "Surprise!" Why did everyone yell?',o:["George's friends were giving him a party.",'George arrived home in the evening.',"George didn't pay his light bill.","George wasn't at home all day."],a:0,en:'surprise party',ar:'حفلة مفاجئة',tr:'لماذا صرخ الجميع؟ كانوا يقيمون له حفلة.'},
  {q:'David has been working hard for many months. His boss wants to meet with David tomorrow to give him some good news. His boss will _______.',o:['give him a promotion','ask him to write a report','answer any questions David has','send him to another company'],a:0,en:'good news → promotion',ar:'ترقية',tr:'سيعطيه المدير ترقية على الأرجح.'},
  {q:'The trainees worked hard for nine weeks… During the ceremony, each student received a certificate. This text describes a military _______.',o:['graduation','briefing','examination','meeting'],a:0,en:'certificate → graduation',ar:'تخرّج',tr:'النصّ يصف حفل تخرّج عسكري.'},
  // — Lesson 5 · Exercise Q (نفس المعنى) —
  {q:"The club is open again, so it's possible to go there this weekend. = ?",o:['We can go to the club.','We must go to the club.','We should go to the club.'],a:0,en:'possible → can',ar:'ممكن → can',tr:'النادي مفتوح، يمكننا الذهاب.'},
  {q:'You should study hard to get a good score on the test. = ?',o:['You ought to study hard.','You used to study hard.',"You'd like to study hard."],a:0,en:'should = ought to',ar:'should = ought to',tr:'ينبغي أن تذاكر بجدّ.'},
  {q:"My brother doesn't eat meat anymore. = ?",o:['My brother used to eat meat.','My brother is supposed to eat meat.','My brother can eat meat.'],a:0,en:'not anymore → used to',ar:'عادة توقّفت → used to',tr:'كان أخي يأكل اللحم.'},
  {q:'Maj Solis wants to go to Spain. = ?',o:['Maj Solis would like to go to Spain.','Maj Solis must not go to Spain.','Maj Solis used to go to Spain.'],a:0,en:'want = would like',ar:'يريد = would like',tr:'الرائد سوليس يودّ الذهاب لإسبانيا.'},
  {q:"I haven't seen Cathy at work today. = ?",o:['She must not be at work today.','She must be at work today.','She could be at work today.'],a:0,en:'deduction → must not',ar:'استنتاج نفي',tr:'لا بدّ أنها ليست في العمل اليوم.'},
  // — Lesson 5 · Exercise X (صفة أو حال) —
  {q:'John seemed _______ about moving to Florida.',o:['happy','happily'],a:0,en:'seem + adjective',ar:'بعد seem صفة',tr:'بدا جون سعيداً بالانتقال لفلوريدا.'},
  {q:'Betty exercises _______.',o:['regular','regularly'],a:1,en:'action verb + adverb',ar:'فعل عادي → حال',tr:'بيتي تتمرّن بانتظام.'},
  {q:'He walked very _______.',o:['cautious','cautiously'],a:1,en:'walk + adverb',ar:'فعل عادي → حال',tr:'مشى بحذر شديد.'},
  {q:'Mr. and Mrs. Jackson were _______ of their son.',o:['proud','proudly'],a:0,en:'be + adjective',ar:'بعد be صفة',tr:'كان الزوجان فخورين بابنهما.'},
  {q:'Don spoke _______ to his grandfather.',o:['polite','politely'],a:1,en:'speak + adverb',ar:'فعل عادي → حال',tr:'تكلّم دون بأدب مع جدّه.'},
  {q:'We all became _______ when we heard the news.',o:['quiet','quietly'],a:0,en:'become + adjective',ar:'بعد become صفة',tr:'صمتنا جميعاً عندما سمعنا الخبر.'},
  {q:'I was _______ before the test.',o:['nervous','nervously'],a:0,en:'be + adjective',ar:'بعد be صفة',tr:'كنت متوتّراً قبل الاختبار.'},
  {q:'They learned about the promotion _______.',o:['accidental','accidentally'],a:1,en:'learn + adverb',ar:'فعل عادي → حال',tr:'عرفوا بالترقية بالصدفة.'},
  // — Lesson 5 · Exercise V (الضمير المنعكس) —
  {q:'Betty: Yes, I taught _______ a little before I came to DLI.',o:['myself','herself'],a:0,en:'I → myself',ar:'أنا → myself',tr:'نعم، علّمت نفسي قليلاً.'},
  {q:'PVT Jones: The horse hurt _______ this morning.',o:['itself','myself'],a:0,en:'horse → itself',ar:'حيوان → itself',tr:'آذى الحصان نفسه.'},
  {q:'Student: Yes, we went by _______.',o:['ourselves','themselves'],a:0,en:'we → ourselves',ar:'نحن → ourselves',tr:'نعم، ذهبنا وحدنا.'},
  {q:'Cindy: You ought to be proud of _______.',o:['yourself','myself'],a:0,en:'you → yourself',ar:'أنت → yourself',tr:'يجب أن تفخر بنفسك.'},
  {q:"Sandra: No. He's talking to _______ again.",o:['himself','itself'],a:0,en:'he → himself',ar:'هو → himself',tr:'لا، إنه يكلّم نفسه مجدّداً.'},
  {q:"Fran: Thanks. I don't like to stay home by _______.",o:['myself','yourself'],a:0,en:'I → myself',ar:'أنا → myself',tr:'لا أحبّ البقاء في البيت وحدي.'},
  {q:'A single woman must cook for _______.',o:['herself','himself','itself'],a:0,en:'woman → herself',ar:'هي → herself',tr:'المرأة العزباء تطبخ لنفسها.'},
  {q:'The food is over there, Judy. Please, help _______.',o:['yourself','herself','myself'],a:0,en:'Help yourself',ar:'تفضّلي',tr:'الطعام هناك يا جودي، تفضّلي.'},
];

// — واجب الدرس 1 (Homework · Choose the best answer) —
REVIEW.push(
  {q:'Private Roland, I want you to sweep this room. Go get the _______.',o:['mop','polish','broom'],a:2,en:'sweep → broom',ar:'مكنسة',tr:'أريدك أن تكنس الغرفة، أحضر المكنسة.'},
  {q:'Have you ever _______ an American football game?',o:['attended','marched','complained'],a:0,en:'game → attended',ar:'حضرت',tr:'هل حضرت مباراة كرة قدم أمريكية؟'},
  {q:'When a person gets too hot, _______ helps the body become cooler.',o:['polish','sweat','break'],a:1,en:'hot → sweat',ar:'العرق',tr:'عندما يسخن الجسم يساعده العرق على التبريد.'},
  {q:'Soldiers use dogs to _______ the base entrance.',o:['join','guard','instruct'],a:1,en:'protect → guard',ar:'يحرس',tr:'يستخدم الجنود الكلاب لحراسة مدخل القاعدة.'},
  {q:"Al isn't in good _______ condition. He can do only five push-ups.",o:['physical','tough','sweat'],a:0,en:'push-ups → physical',ar:'بدنية',tr:'آل ليس في حالة بدنية جيّدة.'},
  {q:'We stood _______ when the colonel came into the room.',o:['tough','physical','at attention'],a:2,en:'colonel → at attention',ar:'استعداد',tr:'وقفنا استعداداً عندما دخل العقيد.'},
  {q:'I bought the food, cooked dinner, and cleaned up. I did _______.',o:['break','physical','everything'],a:2,en:'all → everything',ar:'كلّ شيء',tr:'اشتريت وطبخت ونظّفت، فعلت كلّ شيء.'},
  {q:'The _______ have marched all morning and look very tired.',o:['trainees','drills','BDUs'],a:0,en:'marched → trainees',ar:'المتدرّبون',tr:'سار المتدرّبون طوال الصباح ويبدون متعبين.'},
  {q:'The test was really _______! Only three students passed.',o:['sweat','tough','afraid'],a:1,en:'difficult → tough',ar:'صعب',tr:'كان الاختبار صعباً جداً، نجح ثلاثة فقط.'},
  {q:"Don't _______ the lab now. Students are taking a test.",o:['attend','enter','join'],a:1,en:'go in → enter',ar:'تدخل',tr:'لا تدخل المختبر الآن، الطلاب يختبرون.'},
  {q:'My boots look great because I _______ them last night.',o:['ironed','mopped','polished'],a:2,en:'boots → polished',ar:'لمّعت',tr:'حذائي يبدو رائعاً لأني لمّعته.'},
  {q:'If you want to learn a lot and become strong, _______ the military.',o:['drill','guard','join'],a:2,en:'military → join',ar:'انضمّ',tr:'إذا أردت أن تتعلّم وتصبح قوياً فانضمّ للجيش.'}
);

// — واجب الدرس 2 (Homework · somewhere / anywhere / nowhere) —
REVIEW.push(
  {q:"At the stadium, Sue looked for Jim but couldn't find him _______.",o:['anywhere','somewhere','nowhere'],a:0,en:"couldn't + anywhere",ar:'نفي → anywhere',tr:'بحثت سو عن جيم لكنها لم تجده.'},
  {q:"Jane guessed that she lost her earring _______ in Betty's house.",o:['anywhere','somewhere','nowhere'],a:1,en:'(+) → somewhere',ar:'إثبات → somewhere',tr:'ظنّت جين أنها أضاعت قرطها في مكانٍ ما.'},
  {q:"Lisa couldn't find pink shoes _______.",o:['nowhere','anywhere','somewhere'],a:1,en:"couldn't + anywhere",ar:'نفي → anywhere',tr:'لم تجد ليزا حذاءً وردياً في أيّ مكان.'},
  {q:'Gary: Where did you finally go on vacation? Mary: _______. I stayed home.',o:['Somewhere','Nowhere','Anywhere'],a:1,en:'stayed home → Nowhere',ar:'لا مكان',tr:'أين ذهبت في الإجازة؟ لا مكان، بقيت في البيت.'},
  {q:"We don't want to go _______ this weekend.",o:['somewhere','nowhere','anywhere'],a:2,en:"don't + anywhere",ar:'نفي → anywhere',tr:'لا نريد الذهاب لأيّ مكان.'},
  {q:"Jack: Where did you go for lunch? Fred: _______. We didn't have enough time.",o:['Anywhere','Nowhere','Somewhere'],a:1,en:'no time → Nowhere',ar:'لا مكان',tr:'لم نذهب لأيّ مكان، لم يكن لدينا وقت.'},
  {q:"I know she's traveled _______ around Spain.",o:['somewhere','anywhere','nowhere'],a:0,en:'(+) → somewhere',ar:'إثبات → somewhere',tr:'أعرف أنها سافرت إلى مكانٍ ما في إسبانيا.'}
);

// — واجب الدرس 3 (Homework · Choose the best answer) —
REVIEW.push(
  {q:'Bill: What did you see at the museum? Tim: We saw many important _______ from World War II.',o:['detergents','holidays','documents'],a:2,en:'museum → documents',ar:'وثائق',tr:'رأينا وثائق مهمّة من الحرب العالمية الثانية.'},
  {q:'Rick: I like to read about early American _______.',o:['history','reason','chance'],a:0,en:'early American → history',ar:'تاريخ',tr:'أحبّ القراءة عن التاريخ الأمريكي المبكر.'},
  {q:"Capt Slater: Where are your BDUs, lieutenant? Lt Williams: I'm sorry, sir. I _______ them in my other suitcase.",o:['shot','fell','left'],a:2,en:'forgot → left',ar:'تركتها',tr:'آسف سيدي، تركتها في حقيبتي الأخرى.'},
  {q:'Tom: Most students _______ their diplomas in six months.',o:['notice','earn','invite'],a:1,en:'diploma → earn',ar:'ينالون',tr:'ينال معظم الطلاب شهاداتهم في ستّة أشهر.'},
  {q:"Bill: What's your favorite American _______? Tim: I like Christmas Day the most.",o:['holiday','history','museum'],a:0,en:'Christmas → holiday',ar:'عيد / عطلة',tr:'ما عطلتك الأمريكية المفضّلة؟'},
  {q:'Gloria: What happened this morning? I _______ that you looked upset.',o:['applied','earned','noticed'],a:2,en:'saw → noticed',ar:'لاحظت',tr:'لاحظت أنك بدوت منزعجة.'},
  {q:'Dean: The captain _______ me to report for duty at 0700.',o:['noticed','applied','ordered'],a:2,en:'command → ordered',ar:'أمرني',tr:'أمرني النقيب بالحضور للعمل الساعة 7.'},
  {q:"Bill: What _______ is the country of Russia on? Tim: It's part of Europe and Asia.",o:['continent','museum','invitation'],a:0,en:'Europe, Asia → continent',ar:'قارّة',tr:'على أيّ قارّة تقع روسيا؟'},
  {q:"Carol: I don't know. She didn't tell me the _______.",o:['reason','order','while'],a:0,en:'why → reason',ar:'السبب',tr:'لا أعرف، لم تخبرني بالسبب.'},
  {q:'Bob: No, I liked it a lot, but it was _______ expensive.',o:['unusually','pleasantly','naturally'],a:0,en:'very → unusually',ar:'غالٍ على غير العادة',tr:'أعجبني لكنه كان غالياً جداً.'},
  {q:'Jeff: When did you get your _______ to go to the US? Dan: I got them on Friday.',o:['orders','friends','photos'],a:0,en:'assignment → orders',ar:'أوامر',tr:'متى وصلتك أوامر الذهاب لأمريكا؟'},
  {q:"Mike: Let's rent a car and take a _______ in the country.",o:['visa','ride','life'],a:1,en:'car → ride',ar:'جولة',tr:'لنستأجر سيّارة ونقوم بجولة في الريف.'},
  {q:"Tom: They're _______ because I forgot to water them while you were gone.",o:['dead','alive','left'],a:0,en:'no water → dead',ar:'ميّتة',tr:'ماتت لأني نسيت سقيها.'}
);

// — واجب الدرس 4 (Homework · Circle the best answer) —
REVIEW.push(
  {q:'The patient took his _______ every four hours.',o:['pharmacy','medication','allergy'],a:1,en:'take → medication',ar:'دواء',tr:'أخذ المريض دواءه كلّ أربع ساعات.'},
  {q:'The _______ returned the results to the doctor immediately.',o:['lab','shot','tablet'],a:0,en:'results → lab',ar:'المختبر',tr:'أرسل المختبر النتائج للطبيب فوراً.'},
  {q:'_______ is at 0700.',o:['The clinic','Prescription','Sick call'],a:2,en:'time → sick call',ar:'المراجعة الطبّية',tr:'المراجعة الطبّية الساعة 7 صباحاً.'},
  {q:"Because I'm _______ to bananas, I don't buy them.",o:['ill','dizzy','allergic'],a:2,en:'allergic to',ar:'لديّ حساسية',tr:'لا أشتري الموز لأنّ عندي حساسية منه.'},
  {q:"SSgt Clark can't put on his boots. His ankle is too _______.",o:['swollen','allergic','dizzy'],a:0,en:'boots → swollen',ar:'متورّم',tr:'كاحله متورّم جداً.'},
  {q:'On the last day of school, the children are very noisy. The teacher often tells them to _______.',o:['sign out','quiet down','sign in'],a:1,en:'noisy → quiet down',ar:'اهدؤوا',tr:'المعلّمة تطلب منهم الهدوء.'},
  {q:'The young man received many _______ in the car accident.',o:['injuries','records','mirrors'],a:0,en:'accident → injuries',ar:'إصابات',tr:'أصيب الشاب بإصابات كثيرة في الحادث.'},
  {q:"John won't be in class for a while. The doctor ordered two weeks of _______.",o:['blood pressure','bed rest','prescription'],a:1,en:'not in class → bed rest',ar:'راحة في السرير',tr:'أمر الطبيب بأسبوعين راحة.'},
  {q:"If I don't eat all day, I get _______.",o:['dizzy','pulled','swollen'],a:0,en:"don't eat → dizzy",ar:'دائخ',tr:'إذا لم آكل طوال اليوم أشعر بالدوار.'},
  {q:'Bill has heart trouble. He has to take a lot of _______ and _______ every day.',o:['labs, records','clinics, muscles','pills, tablets'],a:2,en:'take → pills, tablets',ar:'حبوب وأقراص',tr:'يأخذ بيل حبوباً وأقراصاً كثيرة يومياً.'},
  {q:'People who run a lot have strong leg _______.',o:['mirrors','shots','muscles'],a:2,en:'run → muscles',ar:'عضلات',tr:'من يركض كثيراً عضلات ساقيه قويّة.'},
  {q:"Pat doesn't look very happy. She _______ very sad.",o:['seems','bleeds','wipes'],a:0,en:'linking verb → seems',ar:'تبدو',tr:'تبدو بات حزينة جداً.'},
  {q:'I need to get my prescription filled. — This answers: _______',o:['Why are you going to the pharmacy?','When is your operation?','Why is your nose bleeding?'],a:0,en:'prescription → pharmacy',ar:'الصيدلية',tr:'أحتاج صرف وصفتي — لماذا تذهب للصيدلية؟'},
  {q:'I feel dizzy and have a fever. — This answers: _______',o:['What are your symptoms?','Do you have any aspirin?','When is sick call?'],a:0,en:'symptoms',ar:'الأعراض',tr:'أشعر بدوار وحمّى — ما أعراضك؟'},
  {q:'I just ran three miles. — This answers: _______',o:['Why is your pulse so fast?','Is the laboratory on this floor?','Are your injuries serious?'],a:0,en:'ran → pulse fast',ar:'النبض سريع',tr:'ركضت ثلاثة أميال — لماذا نبضك سريع؟'},
  {q:'In a notebook at the front desk. — This answers: _______',o:['Where do we sign in?',"What's the doctor's name?",'Why did he go to the clinic?'],a:0,en:'notebook → sign in',ar:'التسجيل',tr:'في دفتر عند الاستقبال — أين نسجّل؟'}
);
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — التدريب الأساسي',w:[
    {e:'trainee',a:'متدرّب',em:'🧑‍🎓'},{e:'instruction',a:'تعليمات',em:'📘'},{e:'complain',a:'يشتكي',em:'😤'},
    {e:'attend',a:'يحضر',em:'🏫'},{e:'polish',a:'يلمّع',em:'✨'},{e:'physical',a:'بدني',em:'🏋️'},
    {e:'tough',a:'صعب',em:'💪'},{e:'everything',a:'كلّ شيء',em:'🌐'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — الاحتفالات',w:[
    {e:'anniversary',a:'ذكرى سنوية',em:'💍'},{e:'invitation',a:'دعوة',em:'💌'},{e:'ceremony',a:'مراسم',em:'🎊'},
    {e:'reception',a:'حفل استقبال',em:'🥂'},{e:'honeymoon',a:'شهر العسل',em:'🌴'},{e:'celebrate',a:'يحتفل',em:'🥳'},
    {e:'strawberry',a:'فراولة',em:'🍓'},{e:'somewhere',a:'في مكانٍ ما',em:'📍'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — الطوابع والسفر',w:[
    {e:'continent',a:'قارّة',em:'🌍'},{e:'document',a:'مستند',em:'📄'},{e:'application',a:'طلب',em:'📝'},
    {e:'museum',a:'متحف',em:'🏛️'},{e:'history',a:'تاريخ',em:'📜'},{e:'postpone',a:'يؤجّل',em:'📅'},
    {e:'require',a:'يتطلّب',em:'☑️'},{e:'unusually',a:'على غير العادة',em:'❄️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — العلاج',w:[
    {e:'prescription',a:'وصفة طبّية',em:'📝'},{e:'medication',a:'دواء',em:'💊'},{e:'pharmacy',a:'صيدلية',em:'💊'},
    {e:'allergic',a:'لديه حساسية',em:'🤧'},{e:'injury',a:'إصابة',em:'🤕'},{e:'swollen',a:'متورّم',em:'🦶'},
    {e:'examine',a:'يفحص',em:'🔍'},{e:'themselves',a:'أنفسهم',em:'👪'},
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
