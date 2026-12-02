// ═══════════════════════════════════════
// DATA — BOOK 17 (المستوى الثالث)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 17 instructor text
// (student pages with answers), homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book17';

const LESSON_META={
  l1:{ico:'🤝',title:'Lesson 1 — Friends',sub:'الصفات والشخصية · أفعال الربط مع like · seem / appear to be · المبني للمجهول في الماضي · صفة مركّبة من رقم واسم'},
  l2:{ico:'🏠',title:'Lesson 2 — The perfect home',sub:'السكن والإيجار · السؤال المضمّن بـ if / whether · السؤال المضمّن بأداة استفهام · فعل + مفعول + صفة'},
  l3:{ico:'🌐',title:'Lesson 3 — International support',sub:'الناتو والتقاليد العسكرية · أسئلة التذييل · although / even though · أداة استفهام + to'},
  l4:{ico:'⚡',title:'Lesson 4 — Electricity',sub:'الكهرباء والدوائر · so / too للإضافة · neither / either للنفي · المبني للمجهول مع الأفعال الناقصة · ‑en للأفعال'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  // — الشخصية والصفات —
  {e:'personality',a:'شخصية',em:'🧠'},
  {e:'character',a:'طباع / أخلاق',em:'🧭'},
  {e:'characteristic',a:'سمة / خاصّية',em:'🔖'},
  {e:'trait',a:'صفة / سمة',em:'🏷️'},
  {e:'quality',a:'صفة (حسنة) / جودة',em:'⭐'},
  {e:'appearance',a:'مظهر',em:'🪞'},
  {e:'judgment',a:'حكم / تقدير',em:'⚖️'},
  {e:'observation',a:'ملاحظة',em:'👀'},
  {e:'trust',a:'ثقة',em:'🤝'},
  {e:'demand',a:'طلب / مطلب',em:'📢'},
  // — المظهر —
  {e:'beard',a:'لحية',em:'🧔'},
  {e:'mustache',a:'شارب',em:'🥸'},
  {e:'glasses',a:'نظّارة',em:'👓'},
  {e:'blonde',a:'شقراء',em:'👱‍♀️'},
  {e:'brunette',a:'سمراء الشعر',em:'👩'},
  {e:'redhead',a:'صاحب الشعر الأحمر',em:'👩‍🦰'},
  {e:'bald',a:'أصلع',em:'👨‍🦲'},
  {e:'curly',a:'مجعّد',em:'➰'},
  {e:'wavy',a:'مموّج',em:'〰️'},
  {e:'gray',a:'رمادي (شائب)',em:'👴'},
  {e:'elderly',a:'مسنّ',em:'🧓'},
  {e:'middle (mid)',a:'منتصف (العمر)',em:'🧑'},
  {e:'attractive',a:'جذّاب',em:'✨'},
  {e:'handsome',a:'وسيم',em:'🤵'},
  // — أفعال —
  {e:'demand (v)',a:'يطالب بـ',past:'demanded',pa:'طالب',em:'✊'},
  {e:'deny',a:'ينكر',past:'denied',pa:'أنكر',em:'🙅'},
  {e:'depend on',a:'يعتمد على',past:'depended on',pa:'اعتمد على',em:'🫱'},
  {e:'rely on',a:'يعتمد على',past:'relied on',pa:'اعتمد على',em:'🪝'},
  {e:'share',a:'يشارك / يتقاسم',past:'shared',pa:'شارك',em:'🍕'},
  {e:'trust (v)',a:'يثق بـ',past:'trusted',pa:'وثق بـ',em:'🤝'},
  // — صفات الشخصية —
  {e:'clever',a:'ذكي / بارع',em:'💡'},
  {e:'honest',a:'صادق',em:'😇'},
  {e:'dishonest',a:'غير صادق',em:'🤥'},
  {e:'dependable',a:'يُعتمد عليه',em:'🛡️'},
  {e:'reliable',a:'موثوق',em:'✅'},
  {e:'responsible',a:'مسؤول',em:'🎒'},
  {e:'irresponsible',a:'غير مسؤول',em:'🙈'},
  {e:'hardworking',a:'مجتهد',em:'💪'},
  {e:'lazy',a:'كسول',em:'🛋️'},
  {e:'demanding',a:'متطلّب / شاقّ',em:'🏔️'},
  {e:'friendly',a:'ودود',em:'😊'},
  {e:'unfriendly',a:'غير ودود',em:'😒'},
  {e:'generous',a:'كريم',em:'🎁'},
  {e:'stingy',a:'بخيل',em:'🪙'},
  {e:'selfish',a:'أناني',em:'🙋'},
  {e:'unselfish',a:'غير أناني',em:'🤲'},
  {e:'mean',a:'لئيم / قاسٍ',em:'😠'},
  {e:'neat',a:'مرتّب',em:'🧺'},
  {e:'messy',a:'فوضوي',em:'🗑️'},
],
l2:[
  // — السكن —
  {e:'advertisement (ad)',a:'إعلان',em:'📰'},
  {e:'want ad',a:'إعلان مبوّب (طلب)',em:'📋'},
  {e:'real estate',a:'العقارات',em:'🏘️'},
  {e:'lease',a:'عقد إيجار',em:'📝'},
  {e:'efficiency',a:'شقّة صغيرة (غرفة واحدة)',em:'🏠'},
  {e:'district',a:'حيّ / منطقة',em:'🗺️'},
  {e:'section',a:'قسم',em:'📑'},
  {e:'court',a:'ملعب (تنس)',em:'🎾'},
  {e:'privacy',a:'خصوصية',em:'🔒'},
  {e:'security',a:'أمن / حراسة',em:'🛡️'},
  {e:'transportation',a:'المواصلات',em:'🚌'},
  {e:'utility',a:'خدمات (ماء وكهرباء)',em:'💡'},
  {e:'electricity',a:'كهرباء',em:'⚡'},
  {e:'gas',a:'غاز',em:'🔥'},
  {e:'heating',a:'تدفئة',em:'♨️'},
  {e:'air conditioning',a:'تكييف',em:'❄️'},
  {e:'garbage',a:'قمامة',em:'🗑️'},
  {e:'garbage disposal',a:'مطحنة النفايات (في المغسلة)',em:'🚰'},
  {e:'paint',a:'طلاء / دهان',em:'🎨'},
  {e:'pet',a:'حيوان أليف',em:'🐶'},
  {e:'argument',a:'جدال / حجّة',em:'🗣️'},
  // — أفعال —
  {e:'advertise',a:'يعلن',past:'advertised',pa:'أعلن',em:'📣'},
  {e:'argue',a:'يتجادل',past:'argued',pa:'تجادل',em:'😤'},
  {e:'fight',a:'يتشاجر',past:'fought',pa:'تشاجر',em:'🥊'},
  {e:'consider',a:'يفكّر في / يعتبر',past:'considered',pa:'فكّر في',em:'🤔'},
  {e:'include',a:'يشمل',past:'included',pa:'شمل',em:'➕'},
  {e:'exclude',a:'يستبعد',past:'excluded',pa:'استبعد',em:'➖'},
  {e:'furnish',a:'يؤثّث',past:'furnished',pa:'أثّث',em:'🛋️'},
  {e:'lease (v)',a:'يستأجر / يؤجّر',past:'leased',pa:'استأجر',em:'🔑'},
  {e:'paint (v)',a:'يدهن',past:'painted',pa:'دهن',em:'🖌️'},
  {e:'wonder',a:'يتساءل',past:'wondered',pa:'تساءل',em:'❓'},
  // — صفات —
  {e:'available',a:'متاح',em:'🟢'},
  {e:'central',a:'مركزي',em:'🎯'},
  {e:'classified',a:'مبوّب (إعلان)',em:'🗂️'},
  {e:'due',a:'مستحقّ الدفع / الإرجاع',em:'📅'},
  {e:'including',a:'بما في ذلك',em:'✔️'},
  {e:'excluding',a:'باستثناء',em:'✖️'},
  {e:'fairly',a:'إلى حدّ ما',em:'〽️'},
  {e:'furnished',a:'مؤثّث',em:'🛏️'},
  {e:'unfurnished',a:'غير مؤثّث',em:'📦'},
  {e:'perfect',a:'مثالي',em:'💯'},
  {e:'private',a:'خاصّ',em:'🚪'},
  {e:'public',a:'عام',em:'🏛️'},
  {e:'off',a:'مُطفأ / خصم',em:'📴'},
],
l3:[
  // — العلم والمراسم —
  {e:'flag',a:'علم',em:'🚩'},
  {e:'anthem',a:'نشيد وطني',em:'🎺'},
  {e:'symbol',a:'رمز',em:'🔣'},
  {e:'nation',a:'أمّة / دولة',em:'🌍'},
  {e:'government',a:'حكومة',em:'🏛️'},
  {e:'official',a:'مسؤول (شخص)',em:'🧑‍💼'},
  {e:'commander',a:'قائد',em:'🎖️'},
  {e:'parade',a:'استعراض',em:'🥁'},
  {e:'retreat',a:'مراسم إنزال العلم',em:'🌅'},
  {e:'occasion',a:'مناسبة',em:'🎊'},
  {e:'gathering',a:'تجمّع',em:'👥'},
  {e:'announcement',a:'إعلان / بيان',em:'📢'},
  {e:'position',a:'منصب / وضعية',em:'💼'},
  {e:'heart',a:'قلب',em:'❤️'},
  {e:'debt',a:'دَين',em:'💳'},
  {e:'discipline',a:'انضباط',em:'📏'},
  {e:'Class A uniform',a:'الزيّ الرسمي (A)',em:'🎽'},
  // — رتب ضبّاط الصفّ الكبار —
  {e:'senior NCO',a:'ضابط صفّ أول',em:'🎗️'},
  {e:'warrant officer',a:'ضابط صفّ مُفوَّض (وكيل)',em:'🎖️'},
  {e:'chief warrant officer',a:'وكيل أول',em:'🎖️'},
  {e:'first sergeant',a:'رقيب أول السرية',em:'🪖'},
  {e:'sergeant major',a:'رئيس رقباء',em:'🪖'},
  {e:'master sergeant',a:'رقيب أول (E-8)',em:'🪖'},
  {e:'chief petty officer',a:'رئيس ضبّاط الصفّ البحري',em:'⚓'},
  // — أفعال —
  {e:'confirm',a:'يؤكّد',past:'confirmed',pa:'أكّد',em:'✔️'},
  {e:'discipline (v)',a:'يؤدّب / يضبط',past:'disciplined',pa:'أدّب',em:'👮'},
  {e:'display',a:'يعرض',past:'displayed',pa:'عرض',em:'🖼️'},
  {e:'fly',a:'يرفع (العلم) / يطير',past:'flew',pa:'رفع',em:'🏳️'},
  {e:'gather',a:'يتجمّع',past:'gathered',pa:'تجمّع',em:'🫂'},
  {e:'govern',a:'يحكم',past:'governed',pa:'حكم',em:'👑'},
  {e:'indicate',a:'يشير إلى',past:'indicated',pa:'أشار',em:'👉'},
  {e:'participate (in)',a:'يشارك (في)',past:'participated',pa:'شارك',em:'🙋'},
  {e:'place',a:'يضع',past:'placed',pa:'وضع',em:'✋'},
  {e:'precede',a:'يسبق',past:'preceded',pa:'سبق',em:'⏮️'},
  {e:'protect',a:'يحمي',past:'protected',pa:'حمى',em:'🛡️'},
  {e:'support',a:'يدعم',past:'supported',pa:'دعم',em:'🤲'},
  // — أخرى —
  {e:'although',a:'على الرغم من أنّ',em:'↔️'},
  {e:'even though',a:'مع أنّ / رغم أنّ',em:'🔁'},
  {e:'though',a:'مع أنّ',em:'〰️'},
  {e:'disciplined',a:'منضبط',em:'🎯'},
  {e:'formal',a:'رسمي',em:'🤵'},
  {e:'informal',a:'غير رسمي',em:'👕'},
  {e:'international',a:'دولي',em:'🌐'},
  {e:'national',a:'وطني',em:'🏴'},
  {e:'mandatory',a:'إلزامي',em:'📌'},
  {e:'official (adj)',a:'رسمي',em:'📜'},
],
l4:[
  // — الكهرباء —
  {e:'electrician',a:'كهربائي (فنّي)',em:'👷'},
  {e:'energy',a:'طاقة',em:'⚡'},
  {e:'power',a:'قدرة / كهرباء',em:'🔌'},
  {e:'current',a:'تيّار',em:'〰️'},
  {e:'flow',a:'تدفّق',em:'🌊'},
  {e:'charge',a:'شحنة',em:'🔋'},
  {e:'circuit',a:'دائرة كهربائية',em:'🔄'},
  {e:'short circuit (short)',a:'تماسّ كهربائي',em:'💥'},
  {e:'shock',a:'صدمة كهربائية',em:'⚡'},
  {e:'battery',a:'بطّارية',em:'🔋'},
  {e:'generator',a:'مولّد',em:'⚙️'},
  {e:'wire',a:'سلك',em:'➰'},
  {e:'wiring',a:'التمديدات الكهربائية',em:'🧵'},
  {e:'cord',a:'سلك (جهاز)',em:'🔌'},
  {e:'switch',a:'مفتاح كهربائي',em:'🎚️'},
  {e:'conductor',a:'موصل',em:'🔗'},
  {e:'insulator',a:'عازل',em:'🧤'},
  {e:'insulation',a:'عزل',em:'🧱'},
  {e:'copper',a:'نحاس',em:'🟠'},
  {e:'aluminum',a:'ألمنيوم',em:'🥫'},
  {e:'screw',a:'برغي',em:'🔩'},
  {e:'screwdriver',a:'مفكّ',em:'🪛'},
  {e:'protection',a:'حماية',em:'🛡️'},
  {e:'product',a:'منتج',em:'📦'},
  {e:'production',a:'إنتاج',em:'🏭'},
  {e:'use',a:'استخدام',em:'🛠️'},
  // — أفعال —
  {e:'attach',a:'يوصل / يربط',past:'attached',pa:'وصل',em:'📎'},
  {e:'charge (v)',a:'يشحن',past:'charged',pa:'شحن',em:'🔌'},
  {e:'conduct',a:'يوصل (الكهرباء)',past:'conducted',pa:'أوصل',em:'🔗'},
  {e:'damage',a:'يتلف',past:'damaged',pa:'أتلف',em:'💔'},
  {e:'flow (v)',a:'يتدفّق',past:'flowed',pa:'تدفّق',em:'🌊'},
  {e:'generate',a:'يولّد',past:'generated',pa:'ولّد',em:'⚙️'},
  {e:'go out',a:'ينطفئ / ينقطع',past:'went out',pa:'انقطع',em:'🌑'},
  {e:'insulate',a:'يعزل',past:'insulated',pa:'عزل',em:'🧤'},
  {e:'power (v)',a:'يشغّل بالطاقة',past:'powered',pa:'شغّل',em:'⚡'},
  {e:'produce',a:'ينتج',past:'produced',pa:'أنتج',em:'🏭'},
  {e:'run (operate)',a:'يعمل / يشتغل (على)',past:'ran',pa:'اشتغل',em:'🚗'},
  {e:'switch on',a:'يشغّل',past:'switched on',pa:'شغّل',em:'💡'},
  {e:'switch off',a:'يُطفئ',past:'switched off',pa:'أطفأ',em:'🔦'},
  {e:'twist',a:'يلفّ',past:'twisted',pa:'لفّ',em:'🌀'},
  // — صفات —
  {e:'electric',a:'كهربائي (يعمل بالكهرباء)',em:'🔌'},
  {e:'electrical',a:'كهربائي (متعلّق بالكهرباء)',em:'⚡'},
  {e:'insulated',a:'معزول',em:'🧤'},
  {e:'uninsulated',a:'غير معزول',em:'⚠️'},
  {e:'powerful',a:'قويّ',em:'💪'},
  {e:'through',a:'عبر / منتهٍ من',em:'➡️'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'Linking verb + like + noun phrase', ar:'look / sound / smell / taste / seem + like + اسم أو جملة',
    rule:'بعد أفعال الربط (look, sound, smell, taste, feel, seem) نستخدم like إذا جاء بعدها اسم أو جملة كاملة: It smells like someone is cooking. · It sounds like music. · It looks like it\'s going to rain. أمّا الصفة فتأتي بدون like: It looks nice.',
    parts:[
      {t:'like + اسم',d:'The candy tastes like strawberries.'},
      {t:'like + جملة',d:"It looks like it's going to rain."},
      {t:'بدون like مع الصفة',d:"Robin sounds sick. = Robin sounds like she's sick."},
    ],
    check:{q:'It _______ a new car.',o:['looks like','looks','like to look','looks like it'],a:0,en:'linking verb + like + noun',ar:'مع الاسم نستخدم like'},
    formula:[{t:'look / sound / smell / taste / seem',c:'v'},{t:'+',c:'p'},{t:'like',c:'k'},{t:'+',c:'p'},{t:'noun / clause',c:'s'}],
    compare:[
      {c1:'It sounds like a good idea. (اسم)',c2:'It sounds good. (صفة)',ar:'like + اسم ↔ صفة'},
      {c1:"Jeff sounds like his brother.",c2:"Robin sounds like she's sick.",ar:'اسم ↔ جملة'},
    ],
    examples:[
      {s:'It smells like someone is cooking.',tr:'رائحته كأنّ أحداً يطبخ.',ar:'smells like',ok:true},
      {s:"His idea doesn't sound like a good one to me.",tr:'فكرته لا تبدو جيّدة بالنسبة لي.',ar:'sound like',ok:true},
      {s:'Amanda seemed like tired.',wrong:'seemed like tired',right:'seemed tired / seemed to be tired',tr:'مع الصفة لا نستخدم like.',ok:false},
    ]
  },
  {
    title:'seem / appear + to be', ar:'seem / appear + to be + صفة أو اسم',
    rule:'بعد seem و appear نستطيع إضافة to be قبل الصفة أو الاسم: She seems to be a very good teacher. · The dog appears to be dangerous. لكن to be لا يأتي بعدها جملة كاملة (✗ He appeared to be he was worried).',
    parts:[
      {t:'seem to be + صفة',d:'Victor seemed to be worried.'},
      {t:'appear to be + اسم',d:'He appears to be the boss.'},
      {t:'to be + جار ومجرور',d:'Eric appeared to be in a hurry.'},
    ],
    check:{q:'He appears _______ the boss.',o:['to be','be','being','to be he\'s'],a:0,en:'appear + to be',ar:'appear + to be'},
    formula:[{t:'seem / appear',c:'v'},{t:'+',c:'p'},{t:'to be',c:'k'},{t:'+',c:'p'},{t:'adjective / noun phrase',c:'s'}],
    compare:[
      {c1:'Eric appeared to be worried. ✓',c2:'Eric appeared like worried. ✗',ar:'to be ↔ like'},
      {c1:'She seems to enjoy her work.',c2:'She seems to be a good teacher.',ar:'to + فعل ↔ to be + اسم'},
    ],
    examples:[
      {s:'The dog appears to be dangerous.',tr:'يبدو أنّ الكلب خطير.',ar:'appears to be',ok:true},
      {s:'She seems to be a very good teacher.',tr:'يبدو أنها معلّمة جيّدة جداً.',ar:'seems to be',ok:true},
      {s:'Victor seemed to be he was worried.',wrong:'to be he was worried',right:'to be worried',tr:'بعد to be صفة أو اسم وليس جملة.',ok:false},
    ]
  },
  {
    title:'Past passive (was/were + past participle)', ar:'المبني للمجهول في الماضي: was / were + التصريف الثالث',
    rule:'نستخدمه لما يكون الفاعل غير مهمّ أو غير معروف: This book was written in 1905. · Two tires were replaced by the mechanic. التركيب: was / were (not) + V3 (+ by …).',
    parts:[
      {t:'was + V3',d:"John's request to leave early was denied by his boss."},
      {t:'were + V3',d:'The class notes were copied and handed out to the students.'},
      {t:'النفي / السؤال',d:"The bicycle wasn't put together properly. · Were the books returned?"},
    ],
    check:{q:'That house _______ over a hundred years ago.',o:['was built','built','is built','was building'],a:0,en:'past + passive → was built',ar:'ماضٍ مجهول → was built'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'was / were (not)',c:'v'},{t:'+',c:'p'},{t:'past participle (+ by …)',c:'k'}],
    compare:[
      {c1:'Henry Ford sold the first Ford cars in 1903.',c2:'The first Ford cars were sold in 1903.',ar:'معلوم ↔ مجهول'},
      {c1:'The book was …',c2:'The books were …',ar:'مفرد ↔ جمع'},
    ],
    examples:[
      {s:'Sara was given an award for first place in the race.',tr:'مُنحت سارة جائزة المركز الأوّل.',ar:'was given',ok:true},
      {s:'Gold was found in California in 1848.',tr:'اكتُشف الذهب في كاليفورنيا عام 1848.',ar:'was found',ok:true},
      {s:'The computer was install in the front office.',wrong:'was install',right:'was installed',tr:'بعد was التصريف الثالث.',ok:false},
    ]
  },
  {
    title:'Number-noun compound modifiers', ar:'صفة مركّبة من رقم + اسم: a two-door car',
    rule:'لما نصف اسماً برقم واسم، نربطهما بشَرطة ويكون الاسم مفرداً: a three-car garage · a four-hour meeting · a 75-year-old man. (✗ a three-cars garage)',
    parts:[
      {t:'رقم + اسم مفرد',d:"Joe has a three-car garage. · Robert's house has three bedrooms. → a three-bedroom house"},
      {t:'الزمن',d:"I'd like to take a ten-minute break. · a two-week vacation"},
      {t:'العمر والسعر',d:'a 75-year-old man · a five-dollar lunch'},
    ],
    check:{q:"The letter has six pages. It's a _______ letter.",o:['six-page','six-pages','page six','pages six'],a:0,en:'number + singular noun',ar:'رقم + اسم مفرد'},
    formula:[{t:'a',c:'p'},{t:'number',c:'s'},{t:'‑',c:'p'},{t:'singular noun',c:'k'},{t:'+ noun',c:'v'}],
    compare:[
      {c1:'The flight is three hours.',c2:'It is a three-hour flight.',ar:'جمع ↔ مفرد مع الشرطة'},
      {c1:'The car has two doors.',c2:"It's a two-door car.",ar:'أمثلة'},
    ],
    examples:[
      {s:"Let's take highway 95 because it's a four-lane highway.",tr:'لنأخذ الطريق 95 لأنه أربع حارات.',ar:'four-lane',ok:true},
      {s:'Your grandfather looks young for a 75-year-old man.',tr:'جدّك يبدو شاباً لرجل عمره 75.',ar:'75-year-old',ok:true},
      {s:'Robert has a three-bedrooms house.',wrong:'three-bedrooms',right:'three-bedroom',tr:'الاسم بعد الرقم يكون مفرداً.',ok:false},
    ]
  }
],
l2:[
  {
    title:'Embedded yes/no questions (if / whether)', ar:'السؤال المضمّن (نعم/لا) بـ if أو whether',
    rule:'لما نضع سؤال نعم/لا داخل جملة أو سؤال آخر نستخدم if أو whether، ثم ترتيب الجملة الخبرية (الفاعل قبل الفعل): Is there a mall near here? → Could you tell me if there\'s a mall near here? · I\'m not sure if there\'s a mall near here.',
    parts:[
      {t:'Do you know if …?',d:'Do you know if Sherry has a car?'},
      {t:'I wonder whether …',d:'I wonder whether Tom passed the quiz.'},
      {t:"I don't remember if …",d:"I don't remember if I closed the window or not."},
    ],
    check:{q:'Excuse me, do you know _______ credit cards?',o:['if this store accepts','does this store accept','whether accepts this store','this store does accept'],a:0,en:'if + subject + verb',ar:'if + فاعل + فعل'},
    formula:[{t:'Do you know / I wonder',c:'v'},{t:'+',c:'p'},{t:'if / whether',c:'k'},{t:'+',c:'p'},{t:'subject + verb',c:'s'}],
    compare:[
      {c1:'Is Mr. Cole my new teacher?',c2:'Can you tell me if Mr. Cole is my new teacher?',ar:'سؤال مباشر ↔ مضمّن'},
      {c1:'Does the library have newspapers?',c2:"I'll find out if the library has newspapers.",ar:'بدون does'},
    ],
    examples:[
      {s:"I don't know if the students are on a tour today.",tr:'لا أعرف إن كان الطلاب في جولة اليوم.',ar:'if the students are',ok:true},
      {s:"Could you tell me if there's a mall near here?",tr:'هل تخبرني إن كان هناك سوق قريب؟',ar:"if there's",ok:true},
      {s:'Do you know if does Sherry have a car?',wrong:'if does Sherry have',right:'if Sherry has',tr:'بعد if ترتيب الجملة الخبرية بدون does.',ok:false},
    ]
  },
  {
    title:'Embedded wh-questions', ar:'السؤال المضمّن بأداة استفهام (where / what / when / how …)',
    rule:'أداة الاستفهام + الفاعل + الفعل (بدون قلب وبدون do/does/did): Where is the post office? → Do you know where the post office is? · I have no idea where it is.',
    parts:[
      {t:'where / when',d:'Do you have any idea when our rent is due?'},
      {t:'what / how',d:'I wonder what the weather is like right now in China.'},
      {t:'how many / how long',d:'I want to know how long the flight is.'},
    ],
    check:{q:'Can you tell me _______?',o:['where the bus stop is','where is the bus stop','the bus stop is where','if the bus stop'],a:0,en:'wh + subject + verb',ar:'الأداة ثم الفاعل ثم الفعل'},
    formula:[{t:'I wonder / Do you know',c:'v'},{t:'+',c:'p'},{t:'where / what / when …',c:'k'},{t:'+',c:'p'},{t:'subject + verb',c:'s'}],
    compare:[
      {c1:'What time does the movie start?',c2:'Do you know what time the movie starts?',ar:'مباشر ↔ مضمّن'},
      {c1:'Where did you meet James?',c2:'Do you remember where you met James?',ar:'did يختفي'},
    ],
    examples:[
      {s:'I wonder where the bus stop is.',tr:'أتساءل أين موقف الحافلة.',ar:'where the bus stop is',ok:true},
      {s:'I have no idea how many people were at the party.',tr:'لا أعرف كم شخصاً كان في الحفلة.',ar:'how many people were',ok:true},
      {s:'Could you find out where can I lease a car?',wrong:'where can I',right:'where I can',tr:'في السؤال المضمّن الفاعل قبل الفعل.',ok:false},
    ]
  },
  {
    title:'Verb + object + adjective', ar:'فعل + مفعول + صفة: make him sick · prefer my coffee black',
    rule:'بعض الأفعال يأتي بعدها مفعول ثم صفة تصف المفعول: John drinks his coffee black. · Nuts make him sick. · The traffic made me late. · Exercise keeps me fit. ومن هذه الأفعال: make, keep, prefer, like, find, leave, color, paint.',
    parts:[
      {t:'make + مفعول + صفة',d:'The traffic made me late.'},
      {t:'prefer / like + مفعول + صفة',d:'She prefers her tea very hot. · Janet prefers her steak well done.'},
      {t:'keep / color / paint',d:'Exercise keeps me fit. · She colored her hair black.'},
    ],
    check:{q:'Why do you exercise so much? — Because it keeps _______.',o:['me fit','me to fit',"I'm fit",'fit me'],a:0,en:'keep + object + adjective',ar:'keep + مفعول + صفة'},
    formula:[{t:'verb',c:'v'},{t:'+',c:'p'},{t:'object',c:'s'},{t:'+',c:'p'},{t:'adjective',c:'k'}],
    compare:[
      {c1:'Nuts make him sick. ✓',c2:'Nuts make him sickly. ✗',ar:'صفة ↔ حال'},
      {c1:'I take my tea sweet.',c2:'He drinks his coffee black.',ar:'أمثلة'},
    ],
    examples:[
      {s:'Janet prefers her steak well done.',tr:'جانيت تفضّل شريحتها مستوية جيّداً.',ar:'her steak well done',ok:true},
      {s:'Lifting weights makes you strong.',tr:'رفع الأثقال يجعلك قوياً.',ar:'makes you strong',ok:true},
      {s:'Janet prefers well done her steak.',wrong:'well done her steak',right:'her steak well done',tr:'المفعول قبل الصفة.',ok:false},
    ]
  }
],
l3:[
  {
    title:'Tag questions', ar:'أسئلة التذييل: …, isn\'t he? · …, didn\'t you?',
    rule:'سؤال قصير في آخر الجملة للتأكّد: الجملة مثبتة ← التذييل منفي، والجملة منفية ← التذييل مثبت. نستخدم نفس الفعل المساعد والضمير: He\'s a good teacher, isn\'t he? · They didn\'t find their keys, did they? · I\'m late, aren\'t I?',
    parts:[
      {t:'مثبت ← منفي',d:"You're in the air force, aren't you? · You forgot to lock the door, didn't you?"},
      {t:'منفي ← مثبت',d:"That's not fair, is it? · Mr. Williams won't be back until 3:00, will he?"},
      {t:'حالات خاصّة',d:"I'm meeting you at 7:00, aren't I? · There's a parade tomorrow, isn't there? · Jane's never been to China, has she?"},
    ],
    check:{q:'Lt Coe ate all the food, _______?',o:["didn't he","did he","wasn't he","hasn't he"],a:0,en:"past + → didn't he",ar:"ماضٍ مثبت → didn't he"},
    formula:[{t:'statement (+)',c:'s'},{t:'→',c:'p'},{t:"tag (−) aux + n't + pronoun?",c:'v'},{t:'·',c:'p'},{t:'(−) → (+)',c:'k'}],
    compare:[
      {c1:"He can swim, can't he?",c2:"He can't swim, can he?",ar:'مثبت ↔ منفي'},
      {c1:"You have a daughter, don't you?",c2:"Pam has only flown once, hasn't she?",ar:'have فعل ↔ have مساعد'},
    ],
    examples:[
      {s:"That sergeant can do 100 push-ups at one time, can't he?",tr:'ذلك الرقيب يستطيع 100 ضغطة، أليس كذلك؟',ar:"can't he",ok:true},
      {s:"We've met before, haven't we?",tr:'التقينا من قبل، أليس كذلك؟',ar:"haven't we",ok:true},
      {s:"Josh wasn't there, wasn't he?",wrong:"wasn't he",right:'was he',tr:'الجملة منفية فالتذييل مثبت.',ok:false},
    ]
  },
  {
    title:'although / though / even though', ar:'جمل التضادّ: although · though · even though (على الرغم من أنّ)',
    rule:'نستخدمها لربط فكرتين متعارضتين، وتأتي مع الجملة اللي فيها السبب المتوقّع: Even though I can\'t eat sweet things, I made a cake for my sister. إذا بدأنا بها نضع فاصلة بين الجملتين.',
    parts:[
      {t:'في البداية + فاصلة',d:"Although I wasn't hungry, I ate a big lunch."},
      {t:'في الوسط بدون فاصلة',d:'Jackie always wants to play tennis even though she never wins.'},
      {t:'though',d:"Though SSgt Sanders didn't feel well, he went to work."},
    ],
    check:{q:"_______ Nora doesn't like to go fishing, she always catches a lot of fish.",o:['Although','Because','So','But'],a:0,en:'contrast → although',ar:'تضادّ → although'},
    formula:[{t:'Although / Even though',c:'k'},{t:'+',c:'p'},{t:'clause 1,',c:'s'},{t:'+',c:'p'},{t:'surprising clause 2',c:'v'}],
    compare:[
      {c1:"I ate because I was hungry. (سبب)",c2:"I ate although I wasn't hungry. (تضادّ)",ar:'because ↔ although'},
      {c1:'Although it was cold, we swam.',c2:'It was cold, but we swam.',ar:'although ↔ but'},
    ],
    examples:[
      {s:"Even though my car isn't big enough for my family, I like it.",tr:'مع أنّ سيّارتي لا تكفي عائلتي، أحبّها.',ar:'Even though',ok:true},
      {s:"Although I wasn't invited to Sarah's party, I'm going anyway.",tr:'رغم أني لم أُدعَ لحفلة سارة، سأذهب.',ar:'Although',ok:true},
      {s:"Although I wasn't hungry, but I ate a big lunch.",wrong:'but I ate',right:'I ate',tr:'لا نجمع although و but في جملة واحدة.',ok:false},
    ]
  },
  {
    title:'Question word + to-infinitive', ar:'أداة استفهام + to + فعل (اختصار السؤال المضمّن بـ should / could / can)',
    rule:'السؤال المضمّن اللي فيه should أو could أو can نقدر نختصره إلى أداة الاستفهام + to + الفعل: I don\'t know who I should ask. → I don\'t know who to ask. · Can you tell me where I can park? → Can you tell me where to park?',
    parts:[
      {t:'which / what + to',d:'They were wondering which way to go.'},
      {t:'how / where + to',d:'Good students know how to study for a test.'},
      {t:'whether + to',d:"I didn't know whether to go or stay."},
    ],
    check:{q:'Does he know who he can ask for help? → Does he know _______ for help?',o:['who to ask','who asking','to ask who','who ask'],a:0,en:'who + to + verb',ar:'الأداة + to + الفعل'},
    formula:[{t:'who / what / where / how / which / whether',c:'k'},{t:'+',c:'p'},{t:'to',c:'v'},{t:'+',c:'p'},{t:'base verb',c:'s'}],
    compare:[
      {c1:'Do you know which bus I should take?',c2:"Sorry. I don't know which bus to take.",ar:'should ↔ to'},
      {c1:"I don't know what I can do.",c2:"I don't know what to do.",ar:'can ↔ to'},
    ],
    examples:[
      {s:"Sara didn't know how to dress for the promotion ceremony.",tr:'لم تعرف سارة كيف تلبس لحفل الترقية.',ar:'how to dress',ok:true},
      {s:'Can you tell me where to go for flu shots?',tr:'هل تخبرني أين أذهب للتطعيم؟',ar:'where to go',ok:true},
      {s:'Do you know what expect from the new boss?',wrong:'what expect',right:'what to expect',tr:'لا بدّ من to بعد أداة الاستفهام.',ok:false},
    ]
  }
],
l4:[
  {
    title:'Positive addition: so … / … too', ar:'الإضافة المثبتة: and so + مساعد + فاعل · and + فاعل + مساعد + too',
    rule:'لنقول «وأنا كذلك» في جملة مثبتة: Wendy\'s here, and so is Dirk. = Wendy\'s here, and Dirk is too. مع so الفعل المساعد قبل الفاعل، ومع too بعده. ونستخدم نفس المساعد (is / does / did / can …).',
    parts:[
      {t:'and so + aux + subject',d:'Jeremy wants to go to Helsinki, and so does Steve.'},
      {t:'and + subject + aux + too',d:'I was late for work, and Bradley was too.'},
      {t:'do / does / did',d:'Children enjoy playing, and so do adults.'},
    ],
    check:{q:'Maria speaks four languages, and _______ her husband.',o:['so does','too','also','so is'],a:0,en:'speaks → so does',ar:'فعل مضارع → so does'},
    formula:[{t:'…, and so',c:'k'},{t:'+',c:'p'},{t:'aux',c:'v'},{t:'+',c:'p'},{t:'subject',c:'s'}],
    compare:[
      {c1:'Glass is a good insulator, and so is rubber.',c2:'Glass is a good insulator, and rubber is too.',ar:'so ↔ too'},
      {c1:'and so does Steve (wants)',c2:'and so is Dirk (is)',ar:'المساعد حسب الفعل'},
    ],
    examples:[
      {s:'We should try again, and so should you.',tr:'يجب أن نحاول مجدّداً، وأنت كذلك.',ar:'so should',ok:true},
      {s:"She's a strong person, and her sisters are too.",tr:'هي قويّة، وأخواتها كذلك.',ar:'are too',ok:true},
      {s:'Jeremy wants to go, and so wants Steve.',wrong:'so wants Steve',right:'so does Steve',tr:'بعد so نستخدم الفعل المساعد does.',ok:false},
    ]
  },
  {
    title:"Negative addition: neither … / … either", ar:"الإضافة المنفية: and neither + مساعد + فاعل · and + فاعل + مساعد n't + either",
    rule:"لنقول «ولا أنا» في جملة منفية: Greg won't go, and neither will I. = Greg won't go, and I won't either. مع neither الفعل مثبت (لأنّ neither منفية)، ومع either الفعل منفي.",
    parts:[
      {t:'and neither + aux + subject',d:"Roger doesn't like cold weather, and neither does Andrea."},
      {t:"and + subject + aux n't + either",d:"The electricity wasn't turned off, and the gas wasn't either."},
      {t:'الماضي',d:"We didn't go to the play, and neither did our friends."},
    ],
    check:{q:'Maria has never tried squash, and _______ her husband.',o:['neither has','either does','so will','neither hasn\'t'],a:0,en:'has never → neither has',ar:'has → neither has'},
    formula:[{t:'…, and neither',c:'k'},{t:'+',c:'p'},{t:'aux (+)',c:'v'},{t:'+',c:'p'},{t:'subject',c:'s'}],
    compare:[
      {c1:"I don't smoke, and neither does my wife.",c2:"I don't smoke, and my wife doesn't either.",ar:'neither ↔ either'},
      {c1:'neither does ✓',c2:"neither doesn't ✗",ar:'لا نفي مزدوج'},
    ],
    examples:[
      {s:"We won't give up, and neither will our enemies.",tr:'لن نستسلم، ولن يستسلم أعداؤنا.',ar:'neither will',ok:true},
      {s:"I'm not a very good cook, and my roommate isn't either.",tr:'لست طبّاخاً جيّداً، ولا شريكي في السكن.',ar:"isn't either",ok:true},
      {s:"Sam didn't watch the game, and neither didn't I.",wrong:"neither didn't I",right:'neither did I',tr:'بعد neither الفعل مثبت.',ok:false},
    ]
  },
  {
    title:'Passive with modals', ar:'المبني للمجهول مع الأفعال الناقصة: must / should / can / will + be + التصريف الثالث',
    rule:'بعد الفعل الناقص نضع be ثم التصريف الثالث: The car\'s oil should be changed every 3,000 miles. · This problem must be fixed by an electrician. · A new hospital will be built.',
    parts:[
      {t:'must / should + be + V3',d:'This patient must be seen by Thursday.'},
      {t:'will / can + be + V3',d:'Five players will be selected by the coach.'},
      {t:'النفي',d:"Uniforms don't have to be worn on weekends. · Pictures do not have to be included."},
    ],
    check:{q:'This wire _______ to the negative end of the battery.',o:['can be connected','may connected','should be connect','can connected'],a:0,en:'modal + be + V3',ar:'الناقص + be + V3'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'modal (not)',c:'v'},{t:'+',c:'p'},{t:'be + past participle',c:'k'}],
    compare:[
      {c1:'An electrician must fix this problem.',c2:'This problem must be fixed by an electrician.',ar:'معلوم ↔ مجهول'},
      {c1:'should be changed ✓',c2:'should changed ✗',ar:'لا بدّ من be'},
    ],
    examples:[
      {s:'A subject has to be chosen on Monday.',tr:'يجب اختيار الموضوع يوم الإثنين.',ar:'has to be chosen',ok:true},
      {s:'Children must be taken care of by their parents.',tr:'يجب أن يعتني الآباء بأطفالهم.',ar:'must be taken',ok:true},
      {s:'A new hospital will build next to the school.',wrong:'will build',right:'will be built',tr:'المستشفى لا يبني نفسه → مجهول.',ok:false},
    ]
  },
  {
    title:'Adjective → verb with -en', ar:'تحويل الصفة إلى فعل بـ ‑en: short → shorten',
    rule:'نضيف ‑en لبعض الصفات فتصير أفعالاً بمعنى «يجعله كذا»: short → shorten · sharp → sharpen · dark → darken · loose → loosen · length → lengthen · tough → toughen · worse → worsen. انتبه: بعد be أو make نستخدم الصفة، وكفعل نستخدم ‑en.',
    parts:[
      {t:'صفة + en',d:'I need to sharpen my knife. · Could you darken the room?'},
      {t:'تغيير بسيط',d:'long → lengthen · wide → widen · light → lighten'},
      {t:'الصفة تبقى بعد be / make',d:'The good news made us glad. · Most drill sergeants act tough.'},
    ],
    check:{q:'We need to _______ our work day.',o:['shorten','short','shortly','shortness'],a:0,en:'need to + verb → shorten',ar:'بعد to فعل → shorten'},
    formula:[{t:'adjective',c:'s'},{t:'+',c:'p'},{t:'‑en',c:'k'},{t:'=',c:'p'},{t:'verb (make it …)',c:'v'}],
    compare:[
      {c1:'The legs are too short. (صفة)',c2:'The legs need to be lengthened. (فعل)',ar:'صفة ↔ فعل'},
      {c1:'Tom is still asleep.',c2:'We need to awaken him.',ar:'أمثلة'},
    ],
    examples:[
      {s:'Being in the military will toughen your body and mind.',tr:'الحياة العسكرية تقوّي جسمك وعقلك.',ar:'toughen',ok:true},
      {s:"I can't get this nut off. Can you loosen it for me?",tr:'لا أستطيع فكّ الصامولة، هل تُرخيها لي؟',ar:'loosen',ok:true},
      {s:'The good news made us gladdened.',wrong:'gladdened',right:'glad',tr:'بعد make + مفعول نستخدم الصفة.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WO — رتّب الجملة (word order)
// ═══════════════════════════════════════
const WO={
l1:[
  {words:['It','smells','like','someone','is','cooking'],ans:'It smells like someone is cooking.',tr:'رائحته كأنّ أحداً يطبخ.',ar:'like'},
  {words:['It','looks','like',"it's",'going','to','rain'],ans:"It looks like it's going to rain.",tr:'يبدو أنها ستمطر.',ar:'looks like'},
  {words:['She','seems','to','be','a','very','good','teacher'],ans:'She seems to be a very good teacher.',tr:'يبدو أنها معلّمة جيّدة جداً.',ar:'seems to be'},
  {words:['The','dog','appears','to','be','dangerous'],ans:'The dog appears to be dangerous.',tr:'يبدو أنّ الكلب خطير.',ar:'appears to be'},
  {words:['This','book','was','written','in','1905'],ans:'This book was written in 1905.',tr:'كُتب هذا الكتاب عام 1905.',ar:'was written'},
  {words:['Joe','has','a','three-car','garage'],ans:'Joe has a three-car garage.',tr:'لدى جو كراج يتّسع لثلاث سيّارات.',ar:'three-car'},
  {words:['You','can','always','rely','on','him'],ans:'You can always rely on him.',tr:'تستطيع دائماً الاعتماد عليه.',ar:'rely on'},
],
l2:[
  {words:['Do','you','know','where','the','post','office','is'],ans:'Do you know where the post office is?',tr:'هل تعرف أين مكتب البريد؟',ar:'embedded'},
  {words:['I','have','no','idea','where','it','is'],ans:'I have no idea where it is.',tr:'لا أعرف أين هو.',ar:'embedded'},
  {words:['Could','you','tell','me','if',"there's",'a','mall','near','here'],ans:"Could you tell me if there's a mall near here?",tr:'هل تخبرني إن كان هناك سوق قريب؟',ar:'if'},
  {words:['I','wonder','whether','Tom','passed','the','quiz'],ans:'I wonder whether Tom passed the quiz.',tr:'أتساءل إن كان توم نجح في الاختبار.',ar:'whether'},
  {words:['John','drinks','his','coffee','black'],ans:'John drinks his coffee black.',tr:'جون يشرب قهوته سوداء.',ar:'object + adj'},
  {words:['The','traffic','made','me','late'],ans:'The traffic made me late.',tr:'الزحمة أخّرتني.',ar:'make + object + adj'},
  {words:['She','prefers','her','tea','very','hot'],ans:'She prefers her tea very hot.',tr:'تفضّل شايها حارّاً جداً.',ar:'prefer + object + adj'},
],
l3:[
  {words:["He's",'a','good','teacher',"isn't",'he'],ans:"He's a good teacher, isn't he?",tr:'هو معلّم جيّد، أليس كذلك؟',ar:'tag'},
  {words:['They',"didn't",'find','their','keys','did','they'],ans:"They didn't find their keys, did they?",tr:'لم يجدوا مفاتيحهم، صحيح؟',ar:'tag'},
  {words:['Even','though','I',"can't",'eat','sweet','things','I','made','a','cake'],ans:"Even though I can't eat sweet things, I made a cake.",tr:'مع أني لا آكل الحلويات، صنعت كعكة.',ar:'even though'},
  {words:['Although','I',"wasn't",'hungry','I','ate','a','big','lunch'],ans:"Although I wasn't hungry, I ate a big lunch.",tr:'رغم أني لم أكن جائعاً، أكلت غداءً كبيراً.',ar:'although'},
  {words:['I',"don't",'know','which','bus','to','take'],ans:"I don't know which bus to take.",tr:'لا أعرف أيّ حافلة آخذ.',ar:'which + to'},
  {words:['Good','students','know','how','to','study','for','a','test'],ans:'Good students know how to study for a test.',tr:'الطلاب الجيّدون يعرفون كيف يذاكرون للاختبار.',ar:'how to'},
  {words:['They','stand','at','attention','and','salute'],ans:'They stand at attention and salute.',tr:'يقفون استعداداً ويؤدّون التحيّة.',ar:'salute'},
],
l4:[
  {words:["Wendy's",'here','and','so','is','Dirk'],ans:"Wendy's here, and so is Dirk.",tr:'ويندي هنا، وكذلك ديرك.',ar:'so is'},
  {words:["Wendy's",'here','and','Dirk','is','too'],ans:"Wendy's here, and Dirk is too.",tr:'ويندي هنا، وديرك أيضاً.',ar:'too'},
  {words:['Greg',"won't",'go','and','neither','will','I'],ans:"Greg won't go, and neither will I.",tr:'غريغ لن يذهب، ولا أنا.',ar:'neither'},
  {words:['Greg',"won't",'go','and','I',"won't",'either'],ans:"Greg won't go, and I won't either.",tr:'غريغ لن يذهب، وأنا كذلك لن أذهب.',ar:'either'},
  {words:['The','oil','should','be','changed','every','3,000','miles'],ans:'The oil should be changed every 3,000 miles.',tr:'يجب تغيير الزيت كلّ 3000 ميل.',ar:'should be + V3'},
  {words:['We','need','to','shorten','our','work','day'],ans:'We need to shorten our work day.',tr:'نحتاج تقصير يوم العمل.',ar:'‑en'},
  {words:['Most','cars','run','on','gasoline'],ans:'Most cars run on gasoline.',tr:'معظم السيّارات تعمل بالبنزين.',ar:'run on'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  // Exercise A — الجواب المناسب
  {q:"Can I rely on Sandy? — Yes, she's very _______.",o:['dependable','elderly','irresponsible','lazy'],a:0,en:'rely on → dependable',ar:'يُعتمد عليها',tr:'هل أعتمد على ساندي؟ نعم، يُعتمد عليها.'},
  {q:"Which woman is Helen? — She's the _______ who is sitting in the corner.",o:['blonde','bald','quality','trait'],a:0,en:'woman → blonde',ar:'الشقراء',tr:'أيّ امرأة هيلين؟ الشقراء الجالسة في الزاوية.'},
  {q:"Do you think John is smart? — Yes, he's really _______.",o:['clever','tall','demanding','friendly'],a:0,en:'smart = clever',ar:'ذكي',tr:'هل جون ذكي؟ نعم، ذكي جداً.'},
  {q:"Would you trust George with an important job? — No, he's _______.",o:['irresponsible','stingy','generous','hardworking'],a:0,en:"don't trust → irresponsible",ar:'غير مسؤول',tr:'هل تثق بجورج في مهمّة مهمّة؟ لا، غير مسؤول.'},
  {q:'Can you describe your teacher? — Sure. She is tall, has blonde hair, and _______.',o:['wears glasses','needs a beard','has traits','makes an appearance'],a:0,en:'describe → wears glasses',ar:'تلبس نظّارة',tr:'صف معلّمتك: طويلة، شقراء، وتلبس نظّارة.'},
  {q:'What traits should a good friend have? — Well, he should be honest, dependable, and have a good _______.',o:['personality','redhead','demand','beard'],a:0,en:'friend → personality',ar:'شخصية',tr:'يجب أن يكون صادقاً ويُعتمد عليه وشخصيته جيّدة.'},
  // Exercise B — الإعلان (قراءة)
  {q:'"Installation of the new air conditioners will be from 1300 to 1700 hours… Col Davis has cancelled afternoon classes." Why are classes cancelled?',o:["It's too hot inside to study.",'Because students complained.','The tests were postponed.','The teachers are sick.'],a:0,en:'no AC → too hot',ar:'الجوّ حارّ',tr:'لماذا أُلغيت الحصص؟ الجوّ حارّ للدراسة.'},
  {q:'"…Students will follow the regular class schedule tomorrow." What will students do tomorrow?',o:['return to their classes','finish their lessons','study in the library','stay in their rooms'],a:0,en:'regular schedule → return',ar:'يعودون لفصولهم',tr:'ماذا سيفعل الطلاب غداً؟ يعودون للفصول.'},
  // Exercise C — المبني للمجهول (ماضٍ)
  {q:"John's request to leave early _______ by his boss. (deny)",o:['was denied','were denied','denied','was deny'],a:0,en:'was + V3',ar:'was + V3',tr:'رُفض طلب جون بالمغادرة مبكراً.'},
  {q:'The class notes _______ and handed out to the students. (copy)',o:['were copied','was copied','copied','were copy'],a:0,en:'plural → were + V3',ar:'جمع → were',tr:'نُسخت الملاحظات ووُزّعت.'},
  {q:'Sara _______ an award for first place in the race. (give)',o:['was given','was gave','were given','gave'],a:0,en:'was + given',ar:'was given',tr:'مُنحت سارة جائزة المركز الأوّل.'},
  {q:'Two tires _______ by the mechanic. (replace)',o:['were replaced','was replaced','replaced','were replace'],a:0,en:'plural → were + V3',ar:'were replaced',tr:'استبدل الميكانيكي إطارين.'},
  {q:"The bicycle _______ properly. (not put together)",o:["wasn't put together","weren't put together","didn't put together","wasn't putting together"],a:0,en:"wasn't + V3",ar:"wasn't + V3",tr:'لم تُركّب الدرّاجة بشكل صحيح.'},
  // Exercise E — صفة مركّبة
  {q:'Flight 209 is a _______ flight.',o:['three-hour','three hours','three-hours','hour-three'],a:0,en:'number-singular noun',ar:'رقم + اسم مفرد',tr:'الرحلة 209 مدّتها ثلاث ساعات.'},
  {q:'Your grandfather looks young for a _______ man.',o:['75-year-old','75 years old','75-years-old','old-75-year'],a:0,en:'75-year-old',ar:'75-year-old',tr:'جدّك يبدو شاباً لرجل عمره 75.'},
  {q:'Lunch usually costs about five dollars. It\'s a _______ lunch.',o:['five-dollar','five dollars','five-dollars','dollar-five'],a:0,en:'five-dollar',ar:'five-dollar',tr:'غداء بخمسة دولارات.'},
  {q:"It's nice to have a _______ vacation.",o:['two-week','two weeks','two-weeks','weeks-two'],a:0,en:'two-week',ar:'two-week',tr:'من الجميل أخذ إجازة أسبوعين.'},
  {q:"I'd like to take a _______ break.",o:['ten-minute','ten minutes','ten-minutes','minute-ten'],a:0,en:'ten-minute',ar:'ten-minute',tr:'أودّ استراحة عشر دقائق.'},
  {q:'You need to use a _______ pot to cook the rice.',o:['three-quart','three quarts','three-quarts','quart-three'],a:0,en:'three-quart',ar:'three-quart',tr:'تحتاج قدراً سعته ثلاثة كوارتات.'},
  // Exercise F — الجملة الصحيحة
  {q:'Which sentence is correct? (Amanda)',o:['Amanda seemed to be tired.','Amanda seemed like tired.','Amanda seemed to be she was tired.','Amanda seemed be tired.'],a:0,en:'seem to be + adjective',ar:'seem to be + صفة',tr:'بدت أماندا متعبة.'},
  {q:'Which sentence is correct? (candy)',o:['The candy tastes like strawberries.','The candy tastes strawberries.','The candy tastes to be strawberries.','The candy like tastes strawberries.'],a:0,en:'taste like + noun',ar:'taste like + اسم',tr:'طعم الحلوى مثل الفراولة.'},
  {q:'Which sentence is correct? (Eric)',o:['Eric appeared to be worried.','Eric appeared like worried.','Eric appeared to be he was worried.','Eric appeared worriedly.'],a:0,en:'appear to be + adjective',ar:'appear to be + صفة',tr:'بدا إريك قلقاً.'},
  {q:'Which sentence is correct? (idea)',o:["His idea doesn't sound like a good one to me.","His idea doesn't sound to be a good one to me.","His idea doesn't sound a good one to me.","His idea doesn't like sound a good one."],a:0,en:'sound like + noun',ar:'sound like + اسم',tr:'فكرته لا تبدو جيّدة لي.'},
  // Exercise G — اختر الأفضل
  {q:'It _______ a new car.',o:['looks like','to look like','like to look','looks like it'],a:0,en:'look like + noun',ar:'looks like',tr:'تبدو كسيّارة جديدة.'},
  {q:"The letter has six pages. It's a _______ letter.",o:['six-page','six-pages','page six','pages six'],a:0,en:'six-page',ar:'six-page',tr:'رسالة من ستّ صفحات.'},
  {q:'That house _______ over a hundred years ago.',o:['was built','built','is built','was building'],a:0,en:'past passive',ar:'was built',tr:'بُني ذلك البيت قبل أكثر من مئة عام.'},
  {q:"I think he's about 35 years old. He's in his _______-thirties.",o:['mid','neat','elderly','early'],a:0,en:'35 → mid-thirties',ar:'منتصف الثلاثينات',tr:'عمره حوالي 35، في منتصف الثلاثينات.'},
  {q:'_______ to the library?',o:['Were the books returned','The books were return','Did the books return','The books returned'],a:0,en:'Were + subject + V3',ar:'سؤال المجهول',tr:'هل أُرجعت الكتب للمكتبة؟'},
  {q:"If John says he's coming at 8:00, he'll be here. He's a very _______ person.",o:['reliable','neat','messy','stingy'],a:0,en:'keeps his word → reliable',ar:'موثوق',tr:'جون شخص موثوق جداً.'},
  {q:'Many men become _______ when they get older. They lose a lot of their hair.',o:['bald','curly','wavy','blond'],a:0,en:'lose hair → bald',ar:'أصلع',tr:'يصبح كثير من الرجال صُلعاً مع العمر.'},
  {q:"This homework isn't extremely difficult, but it's very _______.",o:['demanding','dishonest','stingy','elderly'],a:0,en:'needs effort → demanding',ar:'متطلّب',tr:'الواجب ليس صعباً جداً لكنه يتطلّب جهداً.'},
  {q:'He appears _______ the boss.',o:['to be','be','being',"to be he's"],a:0,en:'appear + to be',ar:'appear to be',tr:'يبدو أنه المدير.'},
  {q:"Ann: What's the best hotel in the city? Roger: Well, the Grande Hotel is a _______ hotel.",o:['five-star','gets five stars','five stars','with five stars'],a:0,en:'five-star hotel',ar:'خمس نجوم',tr:'فندق غراند فندق خمس نجوم.'},
  {q:"My parents' _______ is very important to me. That's why I always tell them the truth.",o:['trust','character','brunette','mustache'],a:0,en:'tell the truth → trust',ar:'ثقة',tr:'ثقة والديّ مهمّة لي، لذلك أصدقهم دائماً.'},
  {q:'The angry customer _______ his money back.',o:['demanded','shared','relied on','depended on'],a:0,en:'angry → demanded',ar:'طالب',tr:'طالب الزبون الغاضب باسترداد ماله.'},
],
l2:[
  // Exercise A — الجواب المناسب
  {q:'Do you like your new apartment? — Yes, but we still need to _______ it.',o:['paint','include','wonder','unfurnished'],a:0,en:'apartment → paint',ar:'ندهنها',tr:'هل تعجبك شقّتك؟ نعم، لكن نحتاج دهانها.'},
  {q:'Is your apartment big? — No, I live in _______.',o:['an efficiency','a security','a district','a court'],a:0,en:'small apartment → efficiency',ar:'شقّة صغيرة',tr:'هل شقّتك كبيرة؟ لا، شقّة صغيرة.'},
  {q:'Do you have a car? — No, I take _______ to work every day.',o:['public transportation','a district','air conditioning','a pet'],a:0,en:'no car → public transportation',ar:'المواصلات العامّة',tr:'هل عندك سيّارة؟ لا، آخذ المواصلات العامّة.'},
  {q:'Do you know if Mr. Jones owns a car? — He has a car, but I think he _______ it.',o:['leases','paints','advertises','wonders'],a:0,en:'not own → leases',ar:'يستأجرها',tr:'عنده سيّارة لكن أظنّه يستأجرها.'},
  {q:"Does the kids' meal come with a dessert? — Yes, it _______ a slice of pie.",o:['includes','paints','argues','furnishes'],a:0,en:'comes with → includes',ar:'يشمل',tr:'نعم، تشمل قطعة فطيرة.'},
  {q:'How can I sell my piano? — Well, you could _______ it in the newspaper.',o:['advertise','consider','furnish','exclude'],a:0,en:'sell → advertise',ar:'تعلن عنه',tr:'كيف أبيع البيانو؟ أعلن عنه في الجريدة.'},
  // Exercise B — الإعلان
  {q:'"Mike Hogan\'s new book A Healthy Life has finally arrived… Read about which diets help you lose weight safely…" What subjects does Hogan write about?',o:['diet and fitness','sports and injuries','relaxation and exercise','money and business'],a:0,en:'diets, fitness',ar:'الحمية واللياقة',tr:'عن ماذا يكتب هوغان؟ الحمية واللياقة.'},
  {q:'"Hogan\'s last health book has sold over one million copies. This new one is sure to become a best seller." What is certain to happen to the book?',o:['It will be a best seller.','The bookstore will run out of copies.','No one will read the book.','It will sell half a million.'],a:0,en:'sure to → best seller',ar:'الأكثر مبيعاً',tr:'ماذا سيحدث للكتاب؟ سيكون الأكثر مبيعاً.'},
  // Exercise C — فعل + مفعول + صفة
  {q:'Choose the correct sentence. (nuts)',o:['Nuts make him sick.','Nuts make sick him.','Nuts him make sick.','Make nuts him sick.'],a:0,en:'make + object + adj',ar:'make + مفعول + صفة',tr:'المكسّرات تُمرضه.'},
  {q:'Choose the correct sentence. (tea)',o:['She prefers her tea very hot.','She prefers very hot her tea.','She very hot prefers her tea.','She prefers her very hot tea hot.'],a:0,en:'prefer + object + adj',ar:'prefer + مفعول + صفة',tr:'تفضّل شايها حارّاً جداً.'},
  {q:'Choose the correct sentence. (traffic)',o:['The traffic made me late.','The traffic made late me.','The traffic me made late.','Late the traffic made me.'],a:0,en:'make + object + adj',ar:'make + مفعول + صفة',tr:'الزحمة أخّرتني.'},
  {q:'Choose the correct sentence. (hair)',o:['She colored her hair black.','She colored black her hair.','She her hair colored black.','She black colored her hair.'],a:0,en:'color + object + adj',ar:'color + مفعول + صفة',tr:'صبغت شعرها بالأسود.'},
  // Exercise D — ترتيب السؤال المضمّن
  {q:'Can you tell me if _______ my new teacher?',o:['Mr. Cole is','is Mr. Cole','does Mr. Cole be','Mr. Cole does'],a:0,en:'if + subject + verb',ar:'الفاعل قبل الفعل',tr:'هل تخبرني إن كان السيّد كول معلّمي الجديد؟'},
  {q:'Do you remember where _______ James?',o:['you met','did you meet','you did meet','met you'],a:0,en:'no did',ar:'بدون did',tr:'هل تتذكّر أين قابلت جيمس؟'},
  {q:"I don't remember if _______ the window or not.",o:['I closed','did I close','closed I','I did closed'],a:0,en:'if + subject + verb',ar:'if + فاعل + فعل',tr:'لا أتذكّر إن أغلقت النافذة أم لا.'},
  {q:'I wonder where _______.',o:['the bus stop is','is the bus stop','the bus stop does','does the bus stop'],a:0,en:'wh + subject + verb',ar:'الفاعل ثم الفعل',tr:'أتساءل أين موقف الحافلة.'},
  {q:"I'll find out if _______ newspapers.",o:['the library has','does the library have','has the library','the library does have it'],a:0,en:'no does',ar:'بدون does',tr:'سأعرف إن كانت المكتبة فيها جرائد.'},
  {q:'Do you know what time _______?',o:['the movie starts','does the movie start','starts the movie','the movie does start'],a:0,en:'no does',ar:'بدون does',tr:'هل تعرف متى يبدأ الفيلم؟'},
  {q:'I have no idea how many _______ at the party.',o:['people were','were people','did people be','people did'],a:0,en:'subject + verb',ar:'الفاعل ثم الفعل',tr:'لا أعرف كم شخصاً كان في الحفلة.'},
  {q:'I wonder whether _______ the quiz.',o:['Tom passed','did Tom pass','Tom did passed','passed Tom'],a:0,en:'no did',ar:'بدون did',tr:'أتساءل إن نجح توم.'},
  {q:'I want to know how long _______.',o:['the flight is','is the flight','the flight does','does the flight'],a:0,en:'subject + verb',ar:'الفاعل ثم الفعل',tr:'أريد أن أعرف مدّة الرحلة.'},
  // Exercise E — اختر الأفضل
  {q:'I need to know _______.',o:['if the apartment is furnished','is the apartment furnished',"the apartment isn't furnished",'does the apartment furnished'],a:0,en:'if + subject + verb',ar:'if + فاعل + فعل',tr:'أحتاج أن أعرف إن كانت الشقّة مؤثّثة.'},
  {q:"It's really hot in here. Can we turn on the _______?",o:['air conditioning','efficiency','heating','garbage'],a:0,en:'hot → air conditioning',ar:'التكييف',tr:'الجوّ حارّ، هل نشغّل التكييف؟'},
  {q:"This library book is due. You'd better _______.",o:['return it','check it out','lend it to me','paint it'],a:0,en:'due → return',ar:'أرجعه',tr:'الكتاب مستحقّ، من الأفضل أن ترجعه.'},
  {q:'I need to save money so I can furnish my _______.',o:['apartment','car','lease','court'],a:0,en:'furnish → apartment',ar:'شقّتي',tr:'أحتاج أن أوفّر لأؤثّث شقّتي.'},
  {q:'Can you please tell me when _______ to arrive?',o:['flight 35 is scheduled','is flight 35 scheduled','if flight 35 is scheduled','does flight 35 schedule'],a:0,en:'when + subject + verb',ar:'الفاعل قبل الفعل',tr:'هل تخبرني متى موعد وصول الرحلة 35؟'},
  {q:'John: Why do you exercise so much? Mike: Because it keeps _______.',o:['me fit','me to fit',"I'm fit",'fit me'],a:0,en:'keep + object + adj',ar:'keep + مفعول + صفة',tr:'لأنه يحافظ على لياقتي.'},
  {q:"Let's take highway 95 because it's a _______.",o:['four-lane highway','four-lanes highway','four lane of highway','highway four-lanes'],a:0,en:'four-lane',ar:'رقم + اسم مفرد',tr:'لنأخذ الطريق 95، أربع حارات.'},
  {q:'What utilities do you pay?',o:['gas and water','efficiency and lease','garbage and paint','courts and sections'],a:0,en:'utilities → gas, water',ar:'الغاز والماء',tr:'ما الخدمات التي تدفعها؟ الغاز والماء.'},
  {q:'Maria is upset because she had _______ with her husband.',o:['an argument','a lease','a section','a district'],a:0,en:'upset → argument',ar:'جدال',tr:'ماريا منزعجة لأنها تجادلت مع زوجها.'},
  {q:'I wonder _______ right now in China.',o:['what the weather is like','how is the weather like','if the weather is like','what is the weather like'],a:0,en:'what + subject + verb',ar:'الفاعل قبل الفعل',tr:'أتساءل كيف الطقس في الصين الآن.'},
  {q:"I'd like to play tennis. Are there any _______ around here?",o:['courts','sections','districts','leases'],a:0,en:'tennis → courts',ar:'ملاعب',tr:'أودّ لعب التنس، هل هناك ملاعب قريبة؟'},
  {q:'Transportation in this city is difficult. There is too much _______.',o:['traffic','paint','privacy','security'],a:0,en:'transportation → traffic',ar:'زحمة',tr:'المواصلات صعبة، الزحمة كثيرة.'},
  {q:'Julia works in real estate. She sells _______.',o:['houses and apartments','furniture','transportation','advertisements'],a:0,en:'real estate → houses',ar:'بيوت وشقق',tr:'جوليا تعمل في العقار، تبيع البيوت والشقق.'},
  {q:'Because of problems at work, Bob was _______ from the promotion list.',o:['excluded','included','considered','advertised'],a:0,en:'problems → excluded',ar:'استُبعد',tr:'بسبب مشاكل العمل استُبعد بوب من قائمة الترقية.'},
  {q:"I'd like to lease _______.",o:['a car','a pet','a debt','a court'],a:0,en:'lease → car',ar:'سيّارة',tr:'أودّ استئجار سيّارة.'},
  {q:'Tickets for the play are _______ at the theater box office.',o:['available','due','private','classified'],a:0,en:'can buy → available',ar:'متاحة',tr:'تذاكر المسرحية متاحة في شبّاك التذاكر.'},
  {q:"The Smiths have three _______: a cat and two dogs.",o:['pets','sections','arguments','courts'],a:0,en:'cat, dogs → pets',ar:'حيوانات أليفة',tr:'عند عائلة سميث ثلاثة حيوانات أليفة.'},
  {q:'Do you have an invitation? This is a _______ party.',o:['private','due','furnished','public'],a:0,en:'invitation → private',ar:'خاصّة',tr:'هل عندك دعوة؟ هذه حفلة خاصّة.'},
  {q:'Brad and Mark always _______ about who gets to go first.',o:['argue','include','lease','furnish'],a:0,en:'disagree → argue',ar:'يتجادلان',tr:'براد ومارك دائماً يتجادلان من يبدأ أولاً.'},
],
l3:[
  // Exercise A — الجواب المناسب
  {q:"Why do we respect our flag? — Because it's a _______ of our country.",o:['symbol','display','nation','debt'],a:0,en:'flag → symbol',ar:'رمز',tr:'لماذا نحترم علمنا؟ لأنه رمز بلدنا.'},
  {q:"Did you check the flight number? — Yes, I _______ everything. Don't worry!",o:['confirmed','supported','gathered','indicated'],a:0,en:'check → confirmed',ar:'تأكّدت',tr:'هل تحقّقت من رقم الرحلة؟ نعم، تأكّدت من كلّ شيء.'},
  {q:'What does the military do? — The military _______ the country.',o:['protects','flies','disciplines','participates in'],a:0,en:'military → protects',ar:'يحمي',tr:'ماذا يفعل الجيش؟ يحمي البلد.'},
  {q:"Where can we go to eat food from other countries? — There's a restaurant downtown that serves _______ meals.",o:['international','national','informal','mandatory'],a:0,en:'other countries → international',ar:'عالمية',tr:'هناك مطعم يقدّم أطباقاً عالمية.'},
  {q:"Did you hear the announcement? — No, I didn't _______.",o:['hear what the captain said','see where the captain went','try to help the captain','support the captain'],a:0,en:'announcement → hear',ar:'لم أسمع',tr:'هل سمعت الإعلان؟ لا، لم أسمع ما قاله النقيب.'},
  {q:'Why are they rendering a salute and lowering the flag? — It must be _______.',o:['retreat','parade','display','symbol'],a:0,en:'lowering flag → retreat',ar:'مراسم إنزال العلم',tr:'لا بدّ أنها مراسم إنزال العلم.'},
  // Exercise C — املأ الفراغ
  {q:'Parents _______ their children when they behave badly.',o:['discipline','indicate','participate','display'],a:0,en:'behave badly → discipline',ar:'يؤدّبون',tr:'يؤدّب الآباء أطفالهم عند سوء السلوك.'},
  {q:"It's a great idea for children to _______ in sports.",o:['participate','indicate','discipline','govern'],a:0,en:'participate in sports',ar:'يشاركوا',tr:'من الجيّد أن يشارك الأطفال في الرياضة.'},
  {q:'A university _______ gave us our diplomas at graduation.',o:['official','occasion','position','nation'],a:0,en:'person → official',ar:'مسؤول',tr:'سلّمنا مسؤول في الجامعة الشهادات.'},
  {q:'Who will sing the _______ anthem at the ceremony?',o:['national','international','informal','mandatory'],a:0,en:'national anthem',ar:'النشيد الوطني',tr:'من سيغنّي النشيد الوطني في الحفل؟'},
  {q:"_______ I wasn't hungry, I ate a big lunch.",o:['Although','Because','So','If'],a:0,en:'contrast → although',ar:'رغم أنّ',tr:'رغم أني لم أكن جائعاً، أكلت غداءً كبيراً.'},
  {q:'Her mother has an important _______ at the bank.',o:['position','occasion','symbol','parade'],a:0,en:'job → position',ar:'منصب',tr:'أمّها لها منصب مهمّ في البنك.'},
  {q:'The celebration of a 50-year wedding anniversary is a special _______.',o:['occasion','position','official','discipline'],a:0,en:'celebration → occasion',ar:'مناسبة',tr:'الذكرى الخمسون للزواج مناسبة خاصّة.'},
  {q:'The thermometer _______ that the temperature outside is below zero.',o:['indicates','disciplines','participates','gathers'],a:0,en:'shows → indicates',ar:'يشير',tr:'يشير الميزان إلى أنّ الحرارة تحت الصفر.'},
  // Exercise D — أداة + to
  {q:'They were wondering which way they should go. → They were wondering _______.',o:['which way to go','which way going','to go which way','which way go'],a:0,en:'which + to',ar:'which way to go',tr:'كانوا يتساءلون أيّ طريق يسلكون.'},
  {q:"I don't know what I can do to fix the problem. → I don't know _______ to fix the problem.",o:['what to do','what do','to do what','what doing'],a:0,en:'what + to',ar:'what to do',tr:'لا أعرف ماذا أفعل لحلّ المشكلة.'},
  {q:'We had no idea how we could get more money. → We had no idea _______ more money.',o:['how to get','how get','how getting','to get how'],a:0,en:'how + to',ar:'how to get',tr:'لم نعرف كيف نحصل على مال أكثر.'},
  {q:'Can you tell me where I can park the car? → Can you tell me _______ the car?',o:['where to park','where park','where parking','to park where'],a:0,en:'where + to',ar:'where to park',tr:'هل تخبرني أين أوقف السيّارة؟'},
  // Exercise E — أسئلة التذييل
  {q:"I'm late, _______?",o:["aren't I","am I","amn't I","isn't it"],a:0,en:"I'm → aren't I",ar:"I'm → aren't I",tr:'أنا متأخّر، أليس كذلك؟'},
  {q:"The police haven't found anything, _______?",o:['have they',"haven't they",'has it','did they'],a:0,en:'(−) → have they',ar:'منفي → مثبت',tr:'لم تجد الشرطة شيئاً، صحيح؟'},
  {q:"Josh wasn't there, _______?",o:['was he',"wasn't he",'is he','did he'],a:0,en:'(−) → was he',ar:'منفي → was he',tr:'جوش لم يكن هناك، صحيح؟'},
  {q:"He couldn't be wrong, _______?",o:['could he',"couldn't he",'can he','is he'],a:0,en:'(−) → could he',ar:'منفي → could he',tr:'لا يمكن أن يكون مخطئاً، صحيح؟'},
  {q:"The mail won't come until noon, _______?",o:['will it',"won't it",'does it','is it'],a:0,en:"won't → will it",ar:'منفي → will it',tr:'البريد لن يأتي قبل الظهر، صحيح؟'},
  {q:'You have a daughter, _______?',o:["don't you","haven't you",'do you','have you'],a:0,en:"have (main verb) → don't you",ar:"have فعل رئيسي → don't you",tr:'عندك ابنة، أليس كذلك؟'},
  {q:'Pam has only flown once in her life, _______?',o:["hasn't she","doesn't she",'has she',"didn't she"],a:0,en:"has + V3 → hasn't she",ar:"has مساعد → hasn't she",tr:'بام طارت مرّة واحدة فقط، أليس كذلك؟'},
  // Exercise F — اختر الأفضل
  {q:"I hate wearing a suit and tie. That's why I don't like _______ situations.",o:['formal','national','disciplined','international'],a:0,en:'suit and tie → formal',ar:'رسمية',tr:'أكره البدلة وربطة العنق، لذلك لا أحبّ المواقف الرسمية.'},
  {q:'The meeting was mandatory. = ?',o:['We had to go.','We wanted to go.','We indicated the time.',"We didn't attend."],a:0,en:'mandatory = had to',ar:'إلزامي',tr:'الاجتماع كان إلزامياً.'},
  {q:'The national anthem is usually _______.',o:['heard at parades','seen at work','given at weddings','bought at stores'],a:0,en:'anthem → heard',ar:'يُسمع',tr:'النشيد الوطني يُسمع عادة في الاستعراضات.'},
  {q:'The students _______ in front of the flags before they got on the buses.',o:['gathered','associated','supported','preceded'],a:0,en:'came together → gathered',ar:'تجمّعوا',tr:'تجمّع الطلاب أمام الأعلام قبل ركوب الحافلات.'},
  {q:'The group that _______ in the ceremony wore _______ uniforms.',o:['participated, Class A','protected, informal','governed, mandatory','placed, informal'],a:0,en:'ceremony → Class A',ar:'شاركوا، الزيّ الرسمي',tr:'المجموعة المشاركة لبست الزيّ الرسمي.'},
  {q:'Basic training teaches soldiers to be very _______.',o:['disciplined','international','informal','confirmed'],a:0,en:'training → disciplined',ar:'منضبطين',tr:'التدريب الأساسي يعلّم الجنود الانضباط.'},
  {q:'My family always _______ me when I have a problem.',o:['supports','sets','gathers','flies'],a:0,en:'help → supports',ar:'تدعمني',tr:'عائلتي تدعمني دائماً.'},
  {q:'High school precedes _______.',o:['college','middle school','elementary school','junior high school'],a:0,en:'comes before → college',ar:'تسبق الجامعة',tr:'الثانوية تسبق الجامعة.'},
  {q:'_______ your right hand over your _______ when the flag passes.',o:['Place, heart','Fly, nation','Gather, display','Set, symbol'],a:0,en:'hand over heart',ar:'ضع يدك على قلبك',tr:'ضع يدك اليمنى على قلبك عند مرور العلم.'},
  {q:'Ron Boland has governed _______.',o:['the city of Funkton for 16 great years','the discipline of the basic trainees','the national anthem and the flag','all of the senior NCOs on base'],a:0,en:'govern → city',ar:'حكم المدينة',tr:'حكم رون بولاند مدينة فنكتون 16 عاماً.'},
  {q:'There were 12 _______ in NATO when it began in 1949.',o:['nations','parades','retreats','displays'],a:0,en:'NATO → nations',ar:'دول',tr:'كانت في الناتو 12 دولة عند تأسيسه.'},
  {q:'The party is very informal. = ?',o:['You can wear jeans and a T-shirt.','You must wear your Class A uniform.','You should wear a suit and tie.',"Don't bring your running shoes."],a:0,en:'informal → jeans',ar:'غير رسمي',tr:'الحفلة غير رسمية، تستطيع لبس الجينز.'},
  {q:'My father flies _______ in front of our house.',o:['the flag','his heart','the anthem','his car'],a:0,en:'fly a flag',ar:'العلم',tr:'أبي يرفع العلم أمام بيتنا.'},
  {q:'The _______ gives all military personnel extra pay for overseas duty.',o:['government','parade','anthem','gathering'],a:0,en:'pay → government',ar:'الحكومة',tr:'الحكومة تعطي العسكريين بدلاً للخدمة الخارجية.'},
  {q:"He doesn't have any debt because _______.",o:['he paid all his bills',"he doesn't put money in the bank",'he needs to pay his bills',"he doesn't earn much money"],a:0,en:'no debt → paid bills',ar:'سدّد فواتيره',tr:'ليس عليه دَين لأنه سدّد فواتيره.'},
  {q:'The colors of the US _______ are red, white, and blue.',o:['flag','anthem','heart','parade'],a:0,en:'colors → flag',ar:'العلم',tr:'ألوان العلم الأمريكي أحمر وأبيض وأزرق.'},
  {q:"We're all going to see the _______ downtown. Our neighbor will be marching in it.",o:['parade','display','position','flag'],a:0,en:'marching → parade',ar:'استعراض',tr:'سنشاهد الاستعراض، جارنا سيسير فيه.'},
  {q:'General Otis is our base _______.',o:['commander','anthem','discipline','government'],a:0,en:'general → commander',ar:'قائد',tr:'الجنرال أوتيس قائد قاعدتنا.'},
],
l4:[
  // Exercise A — الجواب المناسب
  {q:"Why can't we use the TV? — It doesn't work. I think there is a _______.",o:['short in the cord','battery charge','insulator','flow'],a:0,en:"doesn't work → short",ar:'تماسّ في السلك',tr:'لماذا لا نستخدم التلفاز؟ فيه تماسّ في السلك.'},
  {q:"Plastic is a good conductor of electricity, isn't it? — No, but _______ is.",o:['copper','power','shock','insulation'],a:0,en:'conductor → copper',ar:'النحاس',tr:'البلاستيك موصل؟ لا، لكن النحاس موصل.'},
  {q:'How can I put these pieces together? — I think a _______ would work best.',o:['screw','current','switch','battery'],a:0,en:'put together → screw',ar:'برغي',tr:'كيف أركّب القطع؟ برغي أفضل.'},
  {q:"Should I work on this circuit? — I'd call an electrician. If you work on it yourself, you might get a _______.",o:['shock','charge','switch','protection'],a:0,en:'electricity danger → shock',ar:'صدمة',tr:'اتّصل بكهربائي، قد تصيبك صدمة.'},
  {q:'The power has gone out a lot this week. What should I do? — You could _______.',o:['buy a generator','get a cord','add insulation','make a circuit'],a:0,en:'power out → generator',ar:'مولّد',tr:'الكهرباء تنقطع كثيراً، اشترِ مولّداً.'},
  {q:'Why do electricians wear rubber boots and gloves? — They wear them _______.',o:['for protection','for energy','as a conductor','to go out'],a:0,en:'rubber → protection',ar:'للحماية',tr:'يلبسونها للحماية.'},
  // Exercise C — المبني للمجهول مع الناقصة
  {q:'A new hospital will _______ next to the school.',o:['be built','build','is builded','built'],a:0,en:'will + be + V3',ar:'will be built',tr:'سيُبنى مستشفى جديد بجانب المدرسة.'},
  {q:'This patient _______ by Thursday.',o:['must be seen','must is seen','must seen','must see'],a:0,en:'must + be + V3',ar:'must be seen',tr:'يجب معاينة هذا المريض قبل الخميس.'},
  {q:'Five players _______ by the coach for the new team.',o:['will be selected','selected','be will select','will select'],a:0,en:'will + be + V3',ar:'will be selected',tr:'سيختار المدرّب خمسة لاعبين.'},
  {q:'Uniforms _______ worn on weekends.',o:["don't have to be",'have to','do have to','not have be'],a:0,en:"don't have to + be + V3",ar:"don't have to be",tr:'لا يلزم لبس الزيّ في العطلة.'},
  {q:'Children _______ care of by their parents.',o:['must be taken','must to take','must took','must taken'],a:0,en:'must + be + V3',ar:'must be taken',tr:'يجب أن يعتني الآباء بأطفالهم.'},
  // Exercise D — so / neither
  {q:'Children enjoy playing, and so _______ adults.',o:['do','does','are','is'],a:0,en:'enjoy → do',ar:'do',tr:'الأطفال يحبّون اللعب، وكذلك الكبار.'},
  {q:"We won't give up, and neither _______ our enemies.",o:['will',"won't",'do','are'],a:0,en:"won't → will",ar:'neither will',tr:'لن نستسلم، ولا أعداؤنا.'},
  {q:'The leader has taken many risks, and his followers _______ too.',o:['have','has','do','are'],a:0,en:'have taken → have',ar:'have',tr:'خاطر القائد كثيراً، وأتباعه كذلك.'},
  {q:"The first idea wasn't good, and the other ones _______ good either.",o:["weren't","wasn't","didn't",'were'],a:0,en:"plural past → weren't",ar:"weren't",tr:'الفكرة الأولى لم تكن جيّدة، ولا البقية.'},
  {q:'We should try again, and so _______ you.',o:['should','shouldn\'t','do','are'],a:0,en:'should → should',ar:'so should',tr:'يجب أن نحاول مجدّداً، وأنت كذلك.'},
  {q:"We didn't go to the play, and neither _______ our friends.",o:['did',"didn't",'do','were'],a:0,en:"didn't → did",ar:'neither did',tr:'لم نذهب للمسرحية، ولا أصدقاؤنا.'},
  {q:"She's a strong person, and her sisters _______ too.",o:['are','is','do','were'],a:0,en:'plural → are',ar:'are',tr:'هي قويّة، وأخواتها كذلك.'},
  // Exercise E — طابق
  {q:'Joe was at the library, _______',o:['and so was I.','and neither does my wife.','and his friend does too.','and neither will we.'],a:0,en:'was → so was',ar:'so was I',tr:'كان جو في المكتبة، وكذلك أنا.'},
  {q:"I don't want to leave, _______",o:['and neither does my wife.','and so was I.','and we did too.','and his friend does too.'],a:0,en:"don't → neither does",ar:'neither does',tr:'لا أريد المغادرة، ولا زوجتي.'},
  {q:'They needed a ride, _______',o:['and we did too.','and neither will we.','and so was I.',"and his teacher didn't either."],a:0,en:'needed → did too',ar:'did too',tr:'احتاجوا توصيلة، ونحن كذلك.'},
  {q:'Myron takes the bus to school, _______',o:['and his friend does too.','and neither does my wife.','and so was I.','and neither will we.'],a:0,en:'takes → does too',ar:'does too',tr:'مايرون يأخذ الحافلة، وصديقه كذلك.'},
  {q:"His parents didn't believe him, _______",o:["and his teacher didn't either.",'and we did too.','and so was I.','and his friend does too.'],a:0,en:"didn't → didn't either",ar:"didn't either",tr:'والداه لم يصدّقاه، ولا معلّمه.'},
  {q:"They won't need a ride, _______",o:['and neither will we.','and we did too.','and his friend does too.','and so was I.'],a:0,en:"won't → neither will",ar:'neither will',tr:'لن يحتاجوا توصيلة، ولا نحن.'},
  // Exercise F — صفة أو فعل ‑en
  {q:"Tom is still asleep. We need to _______ him or he'll be late for work.",o:['awaken','awake','awakely','awakeness'],a:0,en:'verb needed → awaken',ar:'فعل → awaken',tr:'توم نائم، يجب أن نوقظه.'},
  {q:'The good news made us _______.',o:['glad','gladden','gladdened','gladly'],a:0,en:'make + object + adj',ar:'صفة → glad',tr:'الخبر السعيد أسعدنا.'},
  {q:"There wasn't much room to march, so we _______ our steps.",o:['shortened','shorter','short','shortly'],a:0,en:'verb → shortened',ar:'قصّرنا',tr:'لم تكن المساحة كافية فقصّرنا خطواتنا.'},
  {q:'Being in the military will _______ your body and mind.',o:['toughen','tough','toughly','toughness'],a:0,en:'will + verb → toughen',ar:'يقوّي',tr:'الخدمة العسكرية تقوّي جسمك وعقلك.'},
  {q:'Most drill sergeants act _______.',o:['tough','toughen','toughened','toughly'],a:0,en:'act + adjective',ar:'صفة → tough',tr:'معظم رقباء التدريب يتصرّفون بصرامة.'},
  {q:'When the weather got _______, they had to stop climbing.',o:['worse','worsened','worsen','worsely'],a:0,en:'get + adjective',ar:'صفة → worse',tr:'عندما ساء الطقس توقّفوا عن التسلّق.'},
  {q:"Let's remove some items from your suitcase to _______ the weight.",o:['lighten','light','lightly','lightened'],a:0,en:'to + verb → lighten',ar:'نخفّف',tr:'لنُخرج بعض الأغراض لنخفّف الوزن.'},
  // Exercise G — اختر الأفضل
  {q:'My watch has stopped. I need a new _______.',o:['battery','cord','mustache','efficiency'],a:0,en:'watch → battery',ar:'بطّارية',tr:'ساعتي توقّفت، أحتاج بطّارية.'},
  {q:'I need to tighten these screws. Can you hand me the _______?',o:['screwdriver','pen','hanger','air conditioner'],a:0,en:'screws → screwdriver',ar:'المفكّ',tr:'أحتاج شدّ البراغي، ناولني المفكّ.'},
  {q:'Electricity has many _______ in a home.',o:['uses','arguments','occasions','faces'],a:0,en:'many uses',ar:'استخدامات',tr:'للكهرباء استخدامات كثيرة في البيت.'},
  {q:'I need my book back. Are you _______ with it yet?',o:['through','friendly','insulated','charged'],a:0,en:'finished → through',ar:'انتهيت',tr:'أحتاج كتابي، هل انتهيت منه؟'},
  {q:'Does the bus _______ on electricity or gasoline?',o:['run','conduct','fly','protect'],a:0,en:'run on',ar:'تعمل على',tr:'هل تعمل الحافلة بالكهرباء أم البنزين؟'},
  {q:'How do I _______ the printer to the computer?',o:['attach','help','consider','fly'],a:0,en:'connect → attach',ar:'أوصل',tr:'كيف أوصل الطابعة بالكمبيوتر؟'},
  {q:"The small battery doesn't have a very strong _______.",o:['current','demand','problem','lease'],a:0,en:'battery → current',ar:'تيّار',tr:'البطّارية الصغيرة تيّارها ضعيف.'},
  {q:"Don't use your _______ hair dryer near the bathtub.",o:['electric','dishonest','furnished','formal'],a:0,en:'hair dryer → electric',ar:'الكهربائي',tr:'لا تستخدم مجفّف الشعر الكهربائي قرب البانيو.'},
  {q:'The builder put thick _______ under the roof of the new house.',o:['insulation','shorts','generators','garbage'],a:0,en:'roof → insulation',ar:'عزل',tr:'وضع البنّاء عزلاً سميكاً تحت السقف.'},
  {q:'There are many _______ which are made from corn.',o:['products','observations','uses','power'],a:0,en:'made from → products',ar:'منتجات',tr:'هناك منتجات كثيرة مصنوعة من الذرة.'},
  {q:'Brian put the cord _______ the hole in the wall.',o:['through','under','at','over'],a:0,en:'hole → through',ar:'عبر',tr:'أدخل براين السلك عبر الفتحة في الجدار.'},
  {q:'You have to _______ the doorknob to open the door.',o:['twist','slice','power','charge'],a:0,en:'doorknob → twist',ar:'تلفّ',tr:'يجب أن تلفّ المقبض لتفتح الباب.'},
]
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  // — Lesson 5 · Exercise B —
  {q:'Electricity has many _______. Powering electric motors is one.',o:['units','uses','shorts'],a:1,en:'one of many → uses',ar:'استخدامات',tr:'للكهرباء استخدامات كثيرة.'},
  {q:"My friend didn't come to class. I _______ where he is.",o:['consider','wonder','argue'],a:1,en:"don't know → wonder",ar:'أتساءل',tr:'صديقي لم يحضر، أتساءل أين هو.'},
  {q:'Military personnel salute the _______ as it passes by.',o:['heart','nation','flag'],a:2,en:'passes by → flag',ar:'العلم',tr:'يحيّي العسكريون العلم عند مروره.'},
  {q:'His cough and runny nose _______ a cold.',o:['indicated','considered','gathered'],a:0,en:'show → indicated',ar:'أشارت',tr:'سعاله وسيلان أنفه دلّا على زكام.'},
  {q:'Dennis can always be trusted. He is _______ person.',o:['an attractive','a selfish','an honest'],a:2,en:'trusted → honest',ar:'صادق',tr:'دينيس موثوق، إنه شخص صادق.'},
  {q:'Wires are often made out of _______.',o:['insulators','protection','copper'],a:2,en:'wires → copper',ar:'نحاس',tr:'الأسلاك غالباً من النحاس.'},
  {q:"MSgt Wilson's party is _______. It'll be a backyard barbecue.",o:['demanding','informal','mandatory'],a:1,en:'backyard barbecue → informal',ar:'غير رسمية',tr:'حفلة الرقيب ويلسون غير رسمية.'},
  {q:'All the test scores will be _______ on the bulletin board.',o:['trusted','protected','displayed'],a:2,en:'board → displayed',ar:'تُعرض',tr:'ستُعرض النتائج على لوحة الإعلانات.'},
  {q:"SSgt Richmond is running in the race next Saturday. He's going to _______.",o:['participate','celebrate','parade'],a:0,en:'race → participate',ar:'يشارك',tr:'سيشارك الرقيب ريتشموند في السباق.'},
  {q:'Julia always promises to do things, but she never does. She is _______ person.',o:['an elderly','a friendly','an irresponsible'],a:2,en:'never does → irresponsible',ar:'غير مسؤولة',tr:'جوليا تعد ولا تفي، غير مسؤولة.'},
  {q:'Mr. Patterson takes the city bus to work. He uses _______ transportation to save money.',o:['private','reliable','public'],a:2,en:'city bus → public',ar:'عامّة',tr:'يستخدم المواصلات العامّة ليوفّر.'},
  {q:'All metals _______ heat. Some do it better than others, though.',o:['conduct','protect','display'],a:0,en:'metals → conduct',ar:'توصل',tr:'كلّ المعادن توصل الحرارة.'},
  {q:'Col Jones said the meeting was _______. We all have to go.',o:['mandatory','dependable','disciplined'],a:0,en:'have to → mandatory',ar:'إلزامي',tr:'الاجتماع إلزامي، كلّنا يجب أن نذهب.'},
  {q:'Max looks different since he grew _______.',o:['traits','a mustache','a redhead'],a:1,en:'grew → mustache',ar:'شارب',tr:'ماكس يبدو مختلفاً منذ أطلق شاربه.'},
  {q:'Diana was using her hair dryer with wet hands, so she got an electric _______.',o:['shock','fight','switch'],a:0,en:'wet hands → shock',ar:'صدمة',tr:'أصابت ديانا صدمة كهربائية.'},
  {q:'I like this apartment. Does the lease include _______?',o:['utilities','announcements','real estate'],a:0,en:'lease → utilities',ar:'الخدمات',tr:'هل يشمل العقد الماء والكهرباء؟'},
  {q:'Carl is kind, honest, and hardworking. He has good _______.',o:['traits','trust','beards'],a:0,en:'qualities → traits',ar:'صفات',tr:'كارل صفاته جيّدة.'},
  {q:'The government program would _______ a lot of new jobs.',o:['generate','flow','insulate'],a:0,en:'create → generate',ar:'يولّد',tr:'البرنامج الحكومي سيولّد وظائف كثيرة.'},
  {q:'Jonathan talks to everyone. He is very _______.',o:['friendly','stingy','messy'],a:0,en:'talks to everyone → friendly',ar:'ودود',tr:'جوناثان ودود جداً.'},
  {q:'I got all of the answers right. I had a _______ score on the test.',o:['fairly','classified','perfect'],a:2,en:'all right → perfect',ar:'كاملة',tr:'أجبت كلّ الأسئلة صحيحة، درجة كاملة.'},
  {q:'The gathering began at 1400 hours. The baseball game started at 1700 hours. The gathering _______ the game.',o:['participated','preceded','indicated'],a:1,en:'before → preceded',ar:'سبق',tr:'التجمّع سبق المباراة.'},
  // — Lesson 5 · Exercise E (tags) —
  {q:"They didn't find their keys, _______?",o:['did they',"didn't they",'do they'],a:0,en:"(−) → did they",ar:'منفي → مثبت',tr:'لم يجدوا مفاتيحهم، صحيح؟'},
  {q:"There's a parade tomorrow afternoon, _______?",o:["isn't there","isn't it","doesn't it"],a:0,en:"there's → isn't there",ar:"isn't there",tr:'هناك استعراض غداً، أليس كذلك؟'},
  {q:"You're in the air force, _______?",o:["aren't you","are you","don't you"],a:0,en:"(+) → aren't you",ar:"aren't you",tr:'أنت في سلاح الجو، أليس كذلك؟'},
  {q:"That's not fair, _______?",o:['is it',"isn't it",'is that'],a:0,en:"(−) → is it",ar:'is it',tr:'هذا ليس عدلاً، صحيح؟'},
  {q:"Jane's never been to China, _______?",o:['has she',"hasn't she",'is she'],a:0,en:"never → has she",ar:'never منفية → has she',tr:'جين لم تزر الصين أبداً، صحيح؟'},
  // — Lesson 5 · Exercise F —
  {q:"Mike's house has 3 bedrooms. It's a _______ house.",o:['three-bedroom','three-bedrooms','three bedrooms'],a:0,en:'number-singular noun',ar:'three-bedroom',tr:'بيت مايك ثلاث غرف نوم.'},
  {q:"Bob came in third place in the race. He's the _______ winner.",o:['third-place','third-places','place-third'],a:0,en:'third-place',ar:'third-place',tr:'بوب صاحب المركز الثالث.'},
  // — Lesson 5 · Exercise G —
  {q:'Which sentence is correct? (rain)',o:["It looks like it's going to rain.","It looks to be it's going to rain.","It looks it's going like to rain."],a:0,en:'look like + clause',ar:'like + جملة',tr:'يبدو أنها ستمطر.'},
  {q:'Which sentence is correct? (Robin)',o:["Robin sounds like she's sick.",'Robin sounds like sick.','Robin sounds to be she\'s sick.'],a:0,en:'like + clause',ar:'like + جملة',tr:'يبدو من صوت روبن أنها مريضة.'},
  // — Lesson 5 · Exercise K (vocab) —
  {q:'My friend is very reliable. I can _______ him for anything.',o:['depend on','lease','argue'],a:0,en:'reliable → depend on',ar:'أعتمد عليه',tr:'صديقي موثوق، أعتمد عليه في كلّ شيء.'},
  {q:'Gold is a good _______ of electricity.',o:['conductor','production','judgment'],a:0,en:'electricity → conductor',ar:'موصل',tr:'الذهب موصل جيّد للكهرباء.'},
  {q:'TSgt Stone is a very _______ airman.',o:['disciplined','international','argument'],a:0,en:'airman → disciplined',ar:'منضبط',tr:'الرقيب ستون طيّار منضبط جداً.'},
  {q:'Generators are often used for the _______ of electrical power.',o:['production','judgment','lease'],a:0,en:'generators → production',ar:'إنتاج',tr:'تُستخدم المولّدات لإنتاج الكهرباء.'},
  {q:"Frank doesn't want to buy a car, so he'll probably _______ one.",o:['lease','argue','depend on'],a:0,en:"not buy → lease",ar:'يستأجر',tr:'فرانك لا يريد شراء سيّارة، سيستأجر.'},
  {q:'I lent him the money, against my better _______.',o:['judgment','argument','production'],a:0,en:'better judgment',ar:'تقديري',tr:'أقرضته المال رغم أنّ تقديري كان عكس ذلك.'},
  // — Lesson 5 · Exercise M (pairs) —
  {q:'garbage + _______',o:['disposal','circuit','occasion'],a:0,en:'garbage disposal',ar:'مطحنة النفايات',tr:'garbage disposal.'},
  {q:'electrical + _______',o:['circuit','disposal','apartment'],a:0,en:'electrical circuit',ar:'دائرة كهربائية',tr:'electrical circuit.'},
  {q:'classified + _______',o:['advertisement','official','circuit'],a:0,en:'classified ad',ar:'إعلان مبوّب',tr:'classified advertisement.'},
  {q:'formal + _______',o:['occasion','disposal','circuit'],a:0,en:'formal occasion',ar:'مناسبة رسمية',tr:'formal occasion.'},
  {q:'government + _______',o:['official','apartment','disposal'],a:0,en:'government official',ar:'مسؤول حكومي',tr:'government official.'},
  // — Lesson 5 · Exercise O (‑en) —
  {q:'This meat is hard to cut. I need to _______ my knife. (sharp)',o:['sharpen','sharp','sharply'],a:0,en:'need to + verb',ar:'أشحذ',tr:'أحتاج أن أشحذ سكّيني.'},
  {q:'You will need to wait for the glue to _______ before you can use the chair. (hard)',o:['harden','hard','hardly'],a:0,en:'to + verb',ar:'يجفّ / يتصلّب',tr:'انتظر حتى يتصلّب الغراء.'},
  {q:'Could you _______ the room so we can watch the movie? (dark)',o:['darken','dark','darkly'],a:0,en:'verb → darken',ar:'تُعتم',tr:'هل تُعتم الغرفة لنشاهد الفيلم؟'},
  {q:"I can't get this nut off. Can you _______ it for me? (loose)",o:['loosen','loose','loosely'],a:0,en:'verb → loosen',ar:'تُرخي',tr:'هل تُرخي الصامولة لي؟'},
  {q:'We were _______ by the news of her death. (sad)',o:['saddened','sad','sadly'],a:0,en:'passive verb → saddened',ar:'أحزننا',tr:'أحزننا خبر وفاتها.'},
  {q:"Jack's car is too _______ to go down that street. (wide)",o:['wide','widen','widened'],a:0,en:'too + adjective',ar:'صفة',tr:'سيّارة جاك عريضة جداً على ذلك الشارع.'},
  // — Lesson 5 · Exercise P (to-infinitive) —
  {q:"I didn't know whether I could go or stay. → I didn't know whether _______ or stay.",o:['to go','go','going'],a:0,en:'whether + to',ar:'whether to go',tr:'لم أعرف هل أذهب أم أبقى.'},
  {q:"I didn't know when I could start my new job. → I didn't know _______ my new job.",o:['when to start','when start','to start when'],a:0,en:'when + to',ar:'when to start',tr:'لم أعرف متى أبدأ عملي الجديد.'},
  // — Lesson 5 · Exercise Q (although) —
  {q:"_______ my car isn't big enough for my family, I like it.",o:['Even though','Because','So'],a:0,en:'contrast',ar:'مع أنّ',tr:'مع أنّ سيّارتي صغيرة على عائلتي، أحبّها.'},
  {q:'Jackie always wants to play tennis _______ she never wins.',o:['even though','because','so'],a:0,en:'contrast',ar:'مع أنّ',tr:'جاكي تريد التنس دائماً مع أنها لا تفوز.'},
  // — Lesson 5 · Exercise U (passive modals) —
  {q:'Your paper _______ to the teacher before Friday.',o:['must be given','must give','must be gave'],a:0,en:'must + be + V3',ar:'must be given',tr:'يجب تسليم ورقتك للمعلّم قبل الجمعة.'},
  {q:'Pictures _______ included.',o:["don't have to be","don't have be","haven't to be"],a:0,en:"don't have to be + V3",ar:"don't have to be",tr:'لا يلزم إضافة الصور.'},
  {q:'Your draft _______ by someone.',o:['can be checked','can checked','can be check'],a:0,en:'can + be + V3',ar:'can be checked',tr:'يمكن أن يراجع أحدٌ مسوّدتك.'},
];

// — واجب الدرس 1 (Homework · Select the best answer) —
REVIEW.push(
  {q:"Don't ask Robert to bring the food. He's not very _______.",o:['dependable','selfish','honest','messy'],a:0,en:'not trust → dependable',ar:'يُعتمد عليه',tr:'لا تطلب من روبرت إحضار الطعام، لا يُعتمد عليه.'},
  {q:'Why is the new recruit so _______? He never talks with anyone.',o:['character','unfriendly','personality','clever'],a:1,en:'never talks → unfriendly',ar:'غير ودود',tr:'لماذا المجنّد الجديد غير ودود؟'},
  {q:"The weatherman said it would be sunny today, but it's raining hard. You can't _______ his reports.",o:['rely on','deny','describe','wonder'],a:0,en:'wrong → rely on',ar:'تعتمد على',tr:'لا يمكن الاعتماد على تقارير المذيع.'},
  {q:'"He\'d give you the shirt off his back" is a saying that\'s used to describe a _______ person.',o:['mean','handsome','generous','attractive'],a:2,en:'gives → generous',ar:'كريم',tr:'مثل يُقال عن الكريم.'},
  {q:"Joan is a very nice and pretty young woman. She's very _______.",o:['elderly','unfriendly','mean','attractive'],a:3,en:'pretty → attractive',ar:'جذّابة',tr:'جوان لطيفة وجميلة، جذّابة جداً.'},
  {q:"Carl is kind, honest, and hardworking. He's known for his good _______.",o:['character','dependable','appearance','trust'],a:0,en:'kind, honest → character',ar:'أخلاق',tr:'كارل معروف بأخلاقه الجيّدة.'},
  {q:"I'm sure the mechanic will do a good job. He's very _______.",o:['reliable','trust','personality','stingy'],a:0,en:'good job → reliable',ar:'موثوق',tr:'الميكانيكي موثوق جداً.'},
  {q:"It's okay to tell Allen your secret. You can always _______ him.",o:['demand','share','trust','deny'],a:2,en:'secret → trust',ar:'تثق به',tr:'تستطيع الوثوق بألن.'},
  {q:"Ed took all the extra supplies and wouldn't let anyone else use them. He's _______ person.",o:['an elderly','a generous','a neat','a selfish'],a:3,en:"won't share → selfish",ar:'أناني',tr:'إد أخذ كلّ شيء لنفسه، إنه أناني.'},
  {q:"Bill's funny, interested in other people, and very polite. He has a terrific _______.",o:['mustache','appearance','observation','personality'],a:3,en:'funny, polite → personality',ar:'شخصية',tr:'بيل شخصيته رائعة.'},
  {q:'Soldiers in uniform should always have a neat _______.',o:['demand','observation','appearance','judgment'],a:2,en:'uniform → appearance',ar:'مظهر',tr:'يجب أن يكون مظهر الجنود مرتّباً.'},
  {q:'Doctors have jobs that require careful attention. Their work is _______.',o:['dishonest','demanding','irresponsible','hardworking'],a:1,en:'careful attention → demanding',ar:'شاقّ',tr:'عمل الأطبّاء متطلّب.'},
  {q:"Bobby said that he didn't break the window. He _______ it.",o:['denied','demanded','trusted','relied on'],a:0,en:"said didn't → denied",ar:'أنكر',tr:'بوبي أنكر أنه كسر النافذة.'}
);

// — واجب الدرس 2 (Homework · Select the best answer) —
REVIEW.push(
  {q:'Janet prefers _______, so let it cook a little longer.',o:['well done her steak','her well done steak','her steak well done'],a:2,en:'prefer + object + adj',ar:'المفعول ثم الصفة',tr:'جانيت تفضّل شريحتها مستوية جيّداً.'},
  {q:'Jason and his brother are _______ over who will play with the toy car.',o:['fighting','denying','wondering'],a:0,en:'toy → fighting',ar:'يتشاجران',tr:'جيسون وأخوه يتشاجران على السيّارة.'},
  {q:'_______ is very important to me. That\'s why I live in the country.',o:['Utility','District','Privacy'],a:2,en:'country → privacy',ar:'الخصوصية',tr:'الخصوصية مهمّة لي، لذلك أعيش في الريف.'},
  {q:'Do you know _______?',o:['Sherry does have a car','if Sherry has a car',"doesn't Sherry have a car"],a:1,en:'if + subject + verb',ar:'if + فاعل + فعل',tr:'هل تعرف إن كان عند شيري سيّارة؟'},
  {q:'Do you have any idea _______?',o:['when is our rent due','when our rent is due','when is due our rent'],a:1,en:'when + subject + verb',ar:'الفاعل قبل الفعل',tr:'هل تعرف متى يستحقّ الإيجار؟'},
  {q:'Robertson clothing store is _______ a big sale on all suits.',o:['advertising','arguing','furnishing'],a:0,en:'sale → advertising',ar:'يعلن',tr:'المتجر يعلن عن تخفيضات كبيرة.'},
  {q:"My apartment is in the entertainment district. It's the _______ location for me since I love plays.",o:['available','fairly','perfect'],a:2,en:'love plays → perfect',ar:'مثالي',tr:'شقّتي في حيّ الترفيه، الموقع المثالي لي.'},
  {q:"I'll be in New York for a month. Could you please find out _______?",o:['where can I to lease a car','can I lease a car','where I can lease a car'],a:2,en:'where + subject + verb',ar:'الفاعل قبل الفعل',tr:'هل تعرف لي أين أستأجر سيّارة؟'},
  {q:'Have you ever _______ going back to school?',o:['leased','wondered','considered'],a:2,en:'think about → considered',ar:'فكّرت',tr:'هل فكّرت يوماً بالعودة للدراسة؟'},
  {q:'She speaks English _______ well.',o:['fairly','just','properly'],a:0,en:'quite → fairly',ar:'إلى حدّ ما',tr:'تتكلّم الإنجليزية جيّداً إلى حدّ ما.'}
);

// — واجب الدرس 3 (Homework · Select the best answer) —
REVIEW.push(
  {q:'The teachers will _______ in Room 222 for a meeting with their supervisor.',o:['govern','display','gather'],a:2,en:'meeting → gather',ar:'يتجمّعون',tr:'سيتجمّع المعلّمون في الغرفة 222.'},
  {q:'American baseball is _______ sport of the US.',o:['a mandatory','an informal','the national'],a:2,en:'national sport',ar:'الرياضة الوطنية',tr:'البيسبول هي الرياضة الوطنية الأمريكية.'},
  {q:"It's mandatory for _______.",o:['senior NCOs to salute all NCOs','junior officers to salute senior officers','officers to salute warrant officers'],a:1,en:'junior → salute senior',ar:'الأدنى يحيّي الأعلى',tr:'من الإلزامي أن يحيّي الضبّاط الأدنى الأعلى رتبة.'},
  {q:'Everyone is invited to the family _______ except Uncle Ron.',o:['gathering','display','symbol'],a:0,en:'family gathering',ar:'تجمّع عائلي',tr:'الجميع مدعو للتجمّع العائلي إلّا العمّ رون.'},
  {q:'Lunch was at noon. Math class was at 1300. Lunch _______ math class.',o:['gathered','preceded','followed'],a:1,en:'before → preceded',ar:'سبق',tr:'الغداء سبق حصّة الرياضيات.'},
  {q:'Our school is an international school. The students are _______.',o:['well disciplined','very formal','from different countries'],a:2,en:'international → different countries',ar:'من دول مختلفة',tr:'مدرستنا دولية، طلابها من دول مختلفة.'},
  {q:"Sgt Clark follows all the rules and regulations. He's a _______ soldier.",o:['national','disciplined','mandatory'],a:1,en:'follows rules → disciplined',ar:'منضبط',tr:'الرقيب كلارك جندي منضبط.'},
  {q:'The US President will make an important _______ today at 1400.',o:['position','display','announcement'],a:2,en:'make an announcement',ar:'إعلان',tr:'سيصدر الرئيس إعلاناً مهمّاً اليوم.'},
  {q:'The air force _______ the army from the air.',o:['displays','flies','supports'],a:2,en:'help → supports',ar:'يدعم',tr:'سلاح الجو يدعم الجيش من الجوّ.'},
  {q:'The dinner is very formal. Please wear _______.',o:['a jacket and tie','a sweater','a pair of pants'],a:0,en:'formal → jacket and tie',ar:'جاكيت وربطة عنق',tr:'العشاء رسمي، البس جاكيت وربطة عنق.'},
  {q:'All _______ documents must be signed by the president.',o:['informal','disciplined','official'],a:2,en:'signed → official',ar:'رسمية',tr:'كلّ الوثائق الرسمية يجب أن يوقّعها الرئيس.'},
  {q:'How many bands are _______ in the parade this morning?',o:['associating','indicating','participating'],a:2,en:'in the parade → participating',ar:'تشارك',tr:'كم فرقة تشارك في الاستعراض؟'},
  {q:'How many _______ were at the Olympics last year?',o:['hearts','retreats','nations'],a:2,en:'Olympics → nations',ar:'دول',tr:'كم دولة شاركت في الأولمبياد؟'},
  {q:'By law, how long can a US President _______ the United States?',o:['govern','place','gather'],a:0,en:'president → govern',ar:'يحكم',tr:'كم سنة يحكم الرئيس الأمريكي بحسب القانون؟'}
);

// — واجب الدرس 4 (Homework · Choose the best answer) —
REVIEW.push(
  {q:'They are building a factory downtown that will produce _______.',o:['cars','crops','cows'],a:0,en:'factory → cars',ar:'سيّارات',tr:'يبنون مصنعاً لإنتاج السيّارات.'},
  {q:"The storm's strong winds _______ my house.",o:['insulated','damaged','attached'],a:1,en:'storm → damaged',ar:'أتلفت',tr:'رياح العاصفة أتلفت بيتي.'},
  {q:'This problem must _______ by an electrician.',o:['fix','fixed','be fixed'],a:2,en:'must + be + V3',ar:'must be fixed',tr:'يجب أن يصلح المشكلة كهربائي.'},
  {q:"John: Are you through with your plate? Tim: No, I'm _______.",o:['done','not hungry','not finished'],a:2,en:'through = finished',ar:'لم أنتهِ',tr:'هل انتهيت من طبقك؟ لا، لم أنتهِ.'},
  {q:'We really need to charge this _______.',o:['energy','battery','insulation'],a:1,en:'charge → battery',ar:'البطّارية',tr:'نحتاج شحن هذه البطّارية.'},
  {q:'Electricians sometimes use black tape to _______ wires.',o:['insulate','produce','switch on'],a:0,en:'tape → insulate',ar:'يعزلون',tr:'يستخدم الكهربائيون الشريط الأسود لعزل الأسلاك.'},
  {q:'I think this pair of pants is too short. The legs need to be _______.',o:['length','longed','lengthened'],a:2,en:'need to be + V3',ar:'تُطوَّل',tr:'البنطلون قصير، يحتاج تطويلاً.'},
  {q:'The current _______ through this wire.',o:['flows','powers','conducts'],a:0,en:'current → flows',ar:'يتدفّق',tr:'التيّار يتدفّق عبر هذا السلك.'},
  {q:'The president is a very _______ man.',o:['electrical','powerful','uninsulated'],a:1,en:'president → powerful',ar:'قويّ',tr:'الرئيس رجل قويّ جداً.'},
  {q:'One problem that can occur in an electrical circuit is a _______.',o:['screw','short','charge'],a:1,en:'problem → short',ar:'تماسّ',tr:'من مشاكل الدائرة الكهربائية التماسّ.'},
  {q:'Did you check whether this battery has a _______?',o:['charge','shock','flow'],a:0,en:'battery → charge',ar:'شحنة',tr:'هل تأكّدت أنّ البطّارية مشحونة؟'},
  {q:'Most cars _______ on gasoline.',o:['run','power','generate'],a:0,en:'run on gasoline',ar:'تعمل',tr:'معظم السيّارات تعمل بالبنزين.'}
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — الأصدقاء',w:[
    {e:'personality',a:'شخصية',em:'🧠'},{e:'appearance',a:'مظهر',em:'🪞'},{e:'dependable',a:'يُعتمد عليه',em:'🛡️'},
    {e:'generous',a:'كريم',em:'🎁'},{e:'selfish',a:'أناني',em:'🙋'},{e:'honest',a:'صادق',em:'😇'},
    {e:'attractive',a:'جذّاب',em:'✨'},{e:'mustache',a:'شارب',em:'🥸'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — السكن',w:[
    {e:'advertisement',a:'إعلان',em:'📰'},{e:'transportation',a:'المواصلات',em:'🚌'},{e:'privacy',a:'خصوصية',em:'🔒'},
    {e:'security',a:'أمن',em:'🛡️'},{e:'argument',a:'جدال',em:'🗣️'},{e:'furnished',a:'مؤثّث',em:'🛏️'},
    {e:'available',a:'متاح',em:'🟢'},{e:'consider',a:'يفكّر في',em:'🤔'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — الدعم الدولي',w:[
    {e:'announcement',a:'إعلان',em:'📢'},{e:'government',a:'حكومة',em:'🏛️'},{e:'discipline',a:'انضباط',em:'📏'},
    {e:'international',a:'دولي',em:'🌐'},{e:'mandatory',a:'إلزامي',em:'📌'},{e:'although',a:'رغم أنّ',em:'↔️'},
    {e:'participate',a:'يشارك',em:'🙋'},{e:'occasion',a:'مناسبة',em:'🎊'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — الكهرباء',w:[
    {e:'electricity',a:'كهرباء',em:'⚡'},{e:'electrician',a:'كهربائي',em:'👷'},{e:'battery',a:'بطّارية',em:'🔋'},
    {e:'circuit',a:'دائرة',em:'🔄'},{e:'insulation',a:'عزل',em:'🧱'},{e:'generator',a:'مولّد',em:'⚙️'},
    {e:'screwdriver',a:'مفكّ',em:'🪛'},{e:'powerful',a:'قويّ',em:'💪'},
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
