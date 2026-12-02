// ═══════════════════════════════════════
// DATA — BOOK 22 (المستوى الرابع)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 22 instructor text
// (student pages with answers), homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book22';

const LESSON_META={
  l1:{ico:'🦸',title:'Lesson 1 — Heroes',sub:'الأبطال والإسعاف · الأداة as if / as though · مراجعة أسئلة نعم/لا · المضارع البسيط والمستمر'},
  l2:{ico:'🚓',title:'Lesson 2 — Law enforcement',sub:'الشرطة ووصف الأشخاص · They elected him president · اختصار جمل الصفة · ترتيب الصفات'},
  l3:{ico:'🔨',title:'Lesson 3 — A weekend project',sub:'العدد والأدوات · جملة that بعد believe · التوكيد بـ do / does / did · الصفة بـ ful و less'},
  l4:{ico:'🎯',title:'Lesson 4 — Firearms in America',sub:'أجزاء السلاح · المجهول بـ get · الكلام المنقول بالماضي التام · مراجعة الأفعال المساعدة · بادئات النفي'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  {e:'ambulance',a:'سيّارة إسعاف',em:'🚑'},
  {e:'crash',a:'حادث اصطدام / تحطّم',em:'💥'},
  {e:'favor',a:'معروف / خدمة',em:'🤝'},
  {e:'guy',a:'رجل / شخص',em:'🧔'},
  {e:'insect',a:'حشرة',em:'🐜'},
  {e:'object',a:'شيء / جسم',em:'📦'},
  {e:'poison',a:'سمّ',em:'☠️'},
  {e:'snake',a:'ثعبان',em:'🐍'},
  {e:'stuff',a:'أغراض / أشياء',em:'🧳'},
  {e:'approach',a:'يقترب من',past:'approached',pa:'اقترب',em:'🚶'},
  {e:'breathe',a:'يتنفّس',past:'breathed',pa:'تنفّس',em:'🫁'},
  {e:'call on',a:'يلجأ إلى / يطلب من',past:'called on',pa:'لجأ إلى',em:'📞'},
  {e:'choke',a:'يختنق / يغصّ',past:'choked',pa:'اختنق',em:'😵'},
  {e:'concern',a:'يخصّ / يقلق',past:'concerned',pa:'خصّ',em:'😟'},
  {e:'crash (v)',a:'يصطدم / يتحطّم',past:'crashed',pa:'اصطدم',em:'🚗'},
  {e:'faint',a:'يُغمى عليه',past:'fainted',pa:'أُغمي عليه',em:'😩'},
  {e:'nominate',a:'يرشّح',past:'nominated',pa:'رشّح',em:'🗳️'},
  {e:'pass out',a:'يفقد الوعي',past:'passed out',pa:'فقد الوعي',em:'😪'},
  {e:'shout',a:'يصرخ',past:'shouted',pa:'صرخ',em:'📢'},
  {e:'steal',a:'يسرق',past:'stole',pa:'سرق',em:'🦹'},
  {e:'swallow',a:'يبلع',past:'swallowed',pa:'بلع',em:'😮'},
  {e:'as if',a:'كما لو أنّ',em:'🤔'},
  {e:'as though',a:'كأنّ',em:'💭'},
  {e:'at once',a:'فوراً',em:'⚡'},
  {e:'conscious',a:'واعٍ',em:'👁️'},
  {e:'critical',a:'حرج / خطير',em:'🚨'},
  {e:'give a hand',a:'يساعد',em:'🙋'},
  {e:'major',a:'كبير / رئيسي',em:'🔺'},
  {e:'minor',a:'بسيط / ثانوي',em:'🔻'},
  {e:'particular',a:'معيّن / خاصّ',em:'🎯'},
  {e:'poisonous',a:'سامّ',em:'🧪'},
  {e:'re-',a:'إعادة (بادئة): rewrite',em:'🔁'},
  {e:'slight',a:'طفيف',em:'🤏'},
  {e:'within',a:'خلال / ضمن',em:'⏱️'},
],
l2:[
  {e:'difference',a:'فرق / اختلاف',em:'↔️'},
  {e:'entrance',a:'مدخل',em:'🚪'},
  {e:'feature',a:'ملمح / ميزة',em:'👃'},
  {e:'incident',a:'حادثة',em:'📋'},
  {e:'jail',a:'سجن',em:'🔒'},
  {e:'lens',a:'عدسة',em:'🔍'},
  {e:'note',a:'ملاحظة / ورقة',em:'📝'},
  {e:'patience',a:'صبر',em:'⏳'},
  {e:'suspect',a:'مشتبه به',em:'🕵️'},
  {e:'voice',a:'صوت',em:'🗣️'},
  {e:'arrest',a:'يعتقل',past:'arrested',pa:'اعتقل',em:'🚔'},
  {e:'catch up with',a:'يلحق بـ',past:'caught up with',pa:'لحق بـ',em:'🏃'},
  {e:'declare',a:'يعلن',past:'declared',pa:'أعلن',em:'📣'},
  {e:'designate',a:'يعيّن / يخصّص',past:'designated',pa:'عيّن',em:'📌'},
  {e:'differ',a:'يختلف',past:'differed',pa:'اختلف',em:'⚖️'},
  {e:'identify',a:'يتعرّف على',past:'identified',pa:'تعرّف على',em:'🪪'},
  {e:'run across',a:'يصادف',past:'ran across',pa:'صادف',em:'👋'},
  {e:'spot',a:'يلمح / يرصد',past:'spotted',pa:'لمح',em:'👀'},
  {e:'complex',a:'معقّد / مركّب',em:'🧩'},
  {e:'complicated',a:'معقّد',em:'🌀'},
  {e:'due to',a:'بسبب',em:'➡️'},
  {e:'familiar',a:'مألوف',em:'🙂'},
  {e:'former',a:'سابق / الأوّل',em:'⏮️'},
  {e:'huge',a:'ضخم',em:'🐘'},
  {e:'latter',a:'الأخير (من اثنين)',em:'⏭️'},
  {e:'patient',a:'صبور',em:'🧘'},
  {e:'plain',a:'عادي / سادة',em:'⬜'},
  {e:'reckless',a:'متهوّر',em:'🏎️'},
  {e:'simple',a:'بسيط',em:'✅'},
  {e:'yet',a:'ومع ذلك / لكن',em:'↩️'},
],
l3:[
  {e:'aim',a:'هدف',em:'🎯'},
  {e:'beauty',a:'جمال',em:'🌸'},
  {e:'board',a:'لوح خشب',em:'🪵'},
  {e:'bolt',a:'مسمار ملولب (برغي بصامولة)',em:'🔩'},
  {e:'carpenter',a:'نجّار',em:'👷'},
  {e:'device',a:'جهاز / أداة',em:'📟'},
  {e:'drill',a:'مثقاب (دريل)',em:'🛠️'},
  {e:'entry',a:'مدخل / دخول',em:'🚪'},
  {e:'glue',a:'غراء',em:'🧴'},
  {e:'goggles',a:'نظّارات واقية',em:'🥽'},
  {e:'hammer',a:'مطرقة',em:'🔨'},
  {e:'hole',a:'ثقب / حفرة',em:'🕳️'},
  {e:'motion',a:'حركة',em:'🔄'},
  {e:'nail',a:'مسمار',em:'📍'},
  {e:'pliers',a:'كمّاشة',em:'🗜️'},
  {e:'rust',a:'صدأ',em:'🟤'},
  {e:'sandpaper',a:'ورق صنفرة',em:'📃'},
  {e:'saw',a:'منشار',em:'🪚'},
  {e:'scissors',a:'مقصّ',em:'✂️'},
  {e:'shovel',a:'مجرفة',em:'⛏️'},
  {e:'tip',a:'طرف / رأس',em:'📐'},
  {e:'workshop',a:'ورشة',em:'🏚️'},
  {e:'adhere (to)',a:'يلتصق بـ / يلتزم بـ',past:'adhered',pa:'التزم',em:'📎'},
  {e:'bore',a:'يثقب',past:'bored',pa:'ثقب',em:'🌀'},
  {e:'dig',a:'يحفر',past:'dug',pa:'حفر',em:'🏗️'},
  {e:'drill (v)',a:'يثقب بالمثقاب',past:'drilled',pa:'ثقب',em:'🔧'},
  {e:'drive',a:'يدقّ (مسماراً)',past:'drove',pa:'دقّ',em:'🔨'},
  {e:'enable',a:'يمكّن',past:'enabled',pa:'مكّن',em:'🔓'},
  {e:'glue (v)',a:'يلصق بالغراء',past:'glued',pa:'ألصق',em:'🩹'},
  {e:'grip',a:'يقبض بإحكام',past:'gripped',pa:'قبض',em:'✊'},
  {e:'join',a:'يربط / يوصل',past:'joined',pa:'ربط',em:'🔗'},
  {e:'sand',a:'يصنفر',past:'sanded',pa:'صنفر',em:'🧽'},
  {e:'saw (v)',a:'ينشر (الخشب)',past:'sawed',pa:'نشر',em:'🪓'},
  {e:'back and forth',a:'ذهاباً وإياباً',em:'↔️'},
  {e:'bare',a:'عارٍ / حافٍ',em:'🦶'},
  {e:'blunt',a:'غير حادّ (ثلم)',em:'🔪'},
  {e:'clockwise',a:'باتّجاه عقارب الساعة',em:'🔃'},
  {e:'counterclockwise',a:'عكس عقارب الساعة',em:'🔄'},
  {e:'coarse',a:'خشن',em:'🪨'},
  {e:'fine',a:'ناعم / دقيق',em:'🧂'},
  {e:'stationary',a:'ثابت / غير متحرّك',em:'🛑'},
],
l4:[
  {e:'ammunition',a:'ذخيرة',em:'🧰'},
  {e:'barrel',a:'سبطانة (ماسورة)',em:'🔭'},
  {e:'bolt (of a gun)',a:'الترباس / المغلاق',em:'🔩'},
  {e:'bullet',a:'رصاصة (المقذوف)',em:'🔸'},
  {e:'cartridge',a:'خرطوشة',em:'🧨'},
  {e:'case',a:'غلاف / صندوق',em:'💼'},
  {e:'casing',a:'ظرف الطلقة',em:'🥫'},
  {e:'chamber',a:'حجرة الإطلاق',em:'🔘'},
  {e:'citizen',a:'مواطن',em:'🧑'},
  {e:'ease',a:'سهولة',em:'😌'},
  {e:'firearm',a:'سلاح ناري',em:'🎯'},
  {e:'firing pin',a:'إبرة الرمي',em:'📌'},
  {e:'magazine',a:'مخزن الذخيرة',em:'🗃️'},
  {e:'pin',a:'دبّوس / مسمار صغير',em:'🧷'},
  {e:'point',a:'رأس مدبّب',em:'🔺'},
  {e:'powder',a:'مسحوق / بارود',em:'🌫️'},
  {e:'round',a:'طلقة',em:'⚪'},
  {e:'shell',a:'ظرف فارغ / قذيفة',em:'🐚'},
  {e:'sight',a:'أداة التصويب',em:'🔎'},
  {e:'tendency',a:'ميل / نزعة',em:'📈'},
  {e:'trigger',a:'زناد',em:'☝️'},
  {e:'arm',a:'يسلّح',past:'armed',pa:'سلّح',em:'🛡️'},
  {e:'check off',a:'يؤشّر (في قائمة)',past:'checked off',pa:'أشّر',em:'☑️'},
  {e:'detect',a:'يكتشف',past:'detected',pa:'اكتشف',em:'📡'},
  {e:'discharge',a:'يطلق (النار) / يسرّح',past:'discharged',pa:'أطلق',em:'💨'},
  {e:'equip',a:'يجهّز',past:'equipped',pa:'جهّز',em:'🎒'},
  {e:'explode',a:'ينفجر',past:'exploded',pa:'انفجر',em:'💥'},
  {e:'fire',a:'يطلق النار',past:'fired',pa:'أطلق',em:'🔥'},
  {e:'ignite',a:'يشعل',past:'ignited',pa:'أشعل',em:'🕯️'},
  {e:'interest',a:'يثير اهتمام',past:'interested',pa:'أثار اهتمام',em:'🤩'},
  {e:'risk',a:'يخاطر بـ',past:'risked',pa:'خاطر',em:'🎲'},
  {e:'tend',a:'يميل إلى',past:'tended',pa:'مال إلى',em:'↗️'},
  {e:'troubleshoot',a:'يشخّص ويصلح الأعطال',past:'troubleshot',pa:'شخّص العطل',em:'🧑‍🔧'},
  {e:'adequate',a:'كافٍ',em:'👌'},
  {e:'essential',a:'ضروري / أساسي',em:'❗'},
  {e:'inner',a:'داخلي',em:'⭕'},
  {e:'make sure',a:'يتأكّد',em:'✔️'},
  {e:'on account of',a:'بسبب',em:'🔗'},
  {e:'outer',a:'خارجي',em:'🔲'},
  {e:'thorough',a:'دقيق / شامل',em:'🔬'},
  {e:'upper',a:'علوي',em:'⬆️'},
  {e:'il- / im- / in- / ir- / non-',a:'بادئات النفي: illegal · impossible · incomplete · irregular · nonessential',em:'🚫'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'as if / as though', ar:'كما لو أنّ / كأنّ: لما نعبّر عمّا نظنّه صحيحاً',
    rule:'بعد أفعال مثل look / sound / feel / smell / taste / seem نستخدم as if أو as though ويتبعها جملة كاملة (فاعل + فعل): He looks as if he isn\'t feeling well. · It smells as though something is burning. · I feel as though I need to take a break.',
    parts:[
      {t:'look / sound + as if',d:'He sounds as though he has a sore throat.'},
      {t:'feel / smell / taste + as though',d:'This cake tastes as if it isn\'t completely baked.'},
      {t:'It seems / It looks + as if',d:'It seems as though it is going to rain very soon.'},
    ],
    check:{q:'Those dark clouds make it look _______ to rain all day!',o:["as if it's going","though as going","if as it's going","as going if"],a:0,en:'as if + subject + verb',ar:'as if + جملة كاملة'},
    formula:[{t:'look / sound / feel / seem',c:'v'},{t:'+',c:'p'},{t:'as if / as though',c:'k'},{t:'+',c:'p'},{t:'subject + verb',c:'s'}],
    compare:[
      {c1:'He looks tired.',c2:'He looks as if he is tired.',ar:'صفة ↔ جملة'},
      {c1:'as if',c2:'as though',ar:'نفس المعنى'},
    ],
    examples:[
      {s:'Your engine sounds as if there is a problem with the fan.',tr:'محرّكك يبدو كأنّ فيه مشكلة بالمروحة.',ar:'sounds as if',ok:true},
      {s:'The soldier looked as if he was tired.',tr:'بدا الجندي كأنّه متعب.',ar:'looked as if',ok:true},
      {s:'You look as though not feel well.',wrong:'as though not feel',right:"as if you don't feel",tr:'بعد as though لازم فاعل وفعل.',ok:false},
    ]
  },
  {
    title:'Yes/no questions (review)', ar:'مراجعة أسئلة نعم/لا: الفعل المساعد قبل الفاعل',
    rule:'مع أغلب الأفعال: فعل مساعد (do / does / did / can / should / have) + فاعل + الفعل الأساسي: Does the box\'s label say where it\'s from? · Have you weighed the box? ومع BE كفعل أساسي: Is it breakable? · Were you in the military before 2000?',
    parts:[
      {t:'Do / Does / Did',d:'Do you like listening to country music?'},
      {t:'Can / Should / Have',d:'Have you ever swum in the ocean? · Can\'t you play the piano?'},
      {t:'BE فعل أساسي',d:'Were you in the military before 2000? · Was your home built before 1900?'},
    ],
    check:{q:'_______ in the military before 2000?',o:['Were you','Was you','You were','Did you were'],a:0,en:'you → were',ar:'you مع were'},
    formula:[{t:'Aux / BE',c:'k'},{t:'+',c:'p'},{t:'subject',c:'s'},{t:'+',c:'p'},{t:'main verb …?',c:'v'}],
    compare:[
      {c1:'You have swum in the ocean.',c2:'Have you ever swum in the ocean?',ar:'خبر ↔ سؤال'},
      {c1:'Are you able to run?',c2:'Can you run?',ar:'BE ↔ مساعد'},
    ],
    examples:[
      {s:'Should I shake the box?',tr:'هل أهزّ الصندوق؟',ar:'Should I',ok:true},
      {s:'Have you ever met anyone famous?',tr:'هل قابلت أحداً مشهوراً؟',ar:'Have you ever',ok:true},
      {s:"Don't you can play the piano?",wrong:"Don't you can",right:"Can't you",tr:'المساعد can يأخذ النفي بنفسه.',ok:false},
    ]
  },
  {
    title:'Simple present vs. present progressive (review)', ar:'المضارع البسيط (عادة / حقيقة) ↔ المضارع المستمر (يحدث الآن)',
    rule:'المضارع البسيط للعادات والحقائق: I call my family every Sunday. · Soldiers exercise every morning. والمستمر لما يحدث الآن أو هذه الفترة: We\'re studying English. · She is preparing for tomorrow\'s exam. كلمات مثل every / usually / never → بسيط · right now / at the moment → مستمر.',
    parts:[
      {t:'بسيط: عادة',d:'Every Monday I work out at the gym.'},
      {t:'بسيط: حقيقة',d:'Charlie never follows anyone\'s advice.'},
      {t:'مستمر: الآن',d:'Our favorite band is playing at the concert hall right now.'},
    ],
    check:{q:'Mary can\'t talk on the phone right now. She _______ for tomorrow\'s exam.',o:['is preparing','prepares','prepare','prepared'],a:0,en:'right now → progressive',ar:'الآن → مستمر'},
    formula:[{t:'every / usually → V(s)',c:'v'},{t:'·',c:'p'},{t:'now → am / is / are + ‑ing',c:'k'}],
    compare:[
      {c1:'She travels to Rome every fall.',c2:'She is traveling to Rome now.',ar:'عادة ↔ الآن'},
      {c1:'I brush my teeth three times a day.',c2:'I am brushing my teeth.',ar:'تكرار ↔ لحظة'},
    ],
    examples:[
      {s:'The roof leaks every time it rains.',tr:'السقف يسرّب كلّ مرّة تمطر.',ar:'every time → بسيط',ok:true},
      {s:'The teacher is reading a short poem to her class right now.',tr:'المعلّمة تقرأ قصيدة للفصل الآن.',ar:'right now → مستمر',ok:true},
      {s:'Every Monday I am working out at the gym.',wrong:'am working out',right:'work out',tr:'العادة بالمضارع البسيط.',ok:false},
    ]
  }
],
l2:[
  {
    title:'Object complement: They elected him president', ar:'مفعول + مكمّل بعد أفعال الاختيار: elect / choose / appoint / name / declare / consider',
    rule:'بعد أفعال الاختيار يأتي اسمان: الأوّل المفعول والثاني يبيّن وظيفته أو صفته: They elected Rob Garcia president. · Lee declared next Friday a day off. ويمكن إضافة as أو to be بينهما: They chose two students as officers. · He considers them to be strong leaders.',
    parts:[
      {t:'verb + object + noun',d:'Students elected Rob Garcia Student Government President.'},
      {t:'+ as',d:'Beth was elected as president of her school\'s math club.'},
      {t:'+ to be',d:'Who do you consider to be the best candidate for a promotion?'},
    ],
    check:{q:'Who do you _______ for a promotion?',o:['consider to be the best candidate','be considered the best candidate','the best candidate is considered','consider be the best candidate'],a:0,en:'consider + (obj) + to be + noun',ar:'consider … to be'},
    formula:[{t:'elect / choose / name',c:'v'},{t:'+',c:'p'},{t:'object',c:'s'},{t:'+ (as / to be)',c:'p'},{t:'noun (job / quality)',c:'k'}],
    compare:[
      {c1:'They appointed him senior sergeant.',c2:'They appointed him as senior sergeant.',ar:'بدون as ↔ مع as'},
      {c1:'I consider Monday a hard day.',c2:'I consider Monday to be a hard day.',ar:'بدون to be ↔ مع to be'},
    ],
    examples:[
      {s:'The teacher chose two students as readers.',tr:'اختار المعلّم طالبين كقارئين.',ar:'chose … as',ok:true},
      {s:'The workers want Mike as their new chief.',tr:'العمّال يريدون مايك رئيساً جديداً.',ar:'want … as',ok:true},
      {s:'Beth was elected be president.',wrong:'elected be president',right:'elected (as) president',tr:'لا نضع be وحدها؛ نستخدم as أو to be.',ok:false},
    ]
  },
  {
    title:'Reducing adjective clauses to phrases', ar:'اختصار جملة الصفة: نحذف who / that / which وفعل BE',
    rule:'نحذف الضمير الموصول وBE: The patients who are waiting → the patients waiting. · Cars that are parked on the grass → cars parked on the grass. · The phone which is on the desk → the phone on the desk. ومع have نستخدم with: Students who have questions → students with questions.',
    parts:[
      {t:'‑ing (نشط)',d:'No one taking the test may leave the room.'},
      {t:'V3 (مجهول)',d:'The movie being shown today was made 30 years ago. · Flowers planted every year are called annuals.'},
      {t:'جار ومجرور / with',d:'Does the jacket on the chair belong to you? · Is the woman with the camera a photographer?'},
    ],
    check:{q:'The man _______ is the doctor.',o:['wearing the white coat','who the white coat is wearing','is wearing his white coat','wears the white coat who'],a:0,en:'who is wearing → wearing',ar:'نحذف who is'},
    formula:[{t:'noun',c:'s'},{t:'+',c:'p'},{t:'(who / that / which + BE)',c:'p'},{t:'‑ing / V3 / prep. phrase',c:'k'}],
    compare:[
      {c1:'Books that have a label …',c2:'Books with a label …',ar:'have → with'},
      {c1:'The note that was left on your desk',c2:'The note left on your desk',ar:'مختصرة'},
    ],
    examples:[
      {s:'Students taking the test must be quiet.',tr:'الطلّاب الذين يختبرون يجب أن يهدؤوا.',ar:'taking',ok:true},
      {s:'Test papers with no name on them will get a zero.',tr:'الأوراق بلا اسم تأخذ صفراً.',ar:'with',ok:true},
      {s:'Is that your car is for sale?',wrong:'your car is for sale',right:'your car for sale',tr:'نحذف which و is معاً.',ok:false},
    ]
  },
  {
    title:'Order of modifiers before a noun', ar:'ترتيب الصفات قبل الاسم: محدِّد → رأي → وصف/حقيقة → اسم كصفة → الاسم',
    rule:'الترتيب المعتاد: determiner (a / the / his / two) → رأي (beautiful, excellent) → حجم/عمر/لون/أصل (big, old, black, Italian) → اسم كصفة (police, guard) → الاسم: the very friendly police officer · his extremely old Japanese book.',
    parts:[
      {t:'رأي قبل الوصف',d:'a beautiful new Turkish rug'},
      {t:'عمر ثمّ لون',d:"Jane's old black cat"},
      {t:'اسم كصفة قبل الاسم',d:'two black guard dogs · heavy gray rain clouds'},
    ],
    check:{q:'Where are my _______ shoes?',o:['comfortable blue Italian','Italian blue comfortable','blue Italian comfortable','blue comfortable Italian'],a:0,en:'opinion → color → origin',ar:'رأي ← لون ← أصل'},
    formula:[{t:'determiner',c:'p'},{t:'opinion',c:'v'},{t:'size/age/color/origin',c:'k'},{t:'noun-adj',c:'s'},{t:'NOUN',c:'s'}],
    compare:[
      {c1:'expensive new gold earrings',c2:'new expensive gold earrings ✗',ar:'رأي قبل العمر'},
      {c1:'freshly baked bread',c2:'our wonderful automatic bread maker',ar:'أمثلة الكتاب'},
    ],
    examples:[
      {s:'There are two black guard dogs on the other side of that fence.',tr:'هناك كلبا حراسة أسودان خلف السور.',ar:'two black guard',ok:true},
      {s:'Heavy gray rain clouds are moving slowly towards downtown.',tr:'غيوم ممطرة رمادية كثيفة تتّجه للمدينة.',ar:'heavy gray rain',ok:true},
      {s:"Jane's black old cat ran away.",wrong:'black old cat',right:'old black cat',tr:'العمر قبل اللون.',ok:false},
    ]
  }
],
l3:[
  {
    title:'that noun clause as object (review)', ar:'جملة that مفعولاً به بعد believe / think / know / say … (that اختيارية)',
    rule:'بعد أفعال التفكير والكلام نضع جملة كاملة تبدأ بـ that (ويجوز حذفها): Scientists believe (that) the air will become cleaner. · The facts show (that) there isn\'t a problem. أفعال: think, know, believe, doubt, predict, realize, remember, say, explain, announce, suggest, indicate.',
    parts:[
      {t:'أفعال التفكير',d:'I believe (that) you are right. · Do you doubt that it will snow tonight?'},
      {t:'أفعال الكلام',d:'Did Jon announce (that) he\'s retiring?'},
      {t:'show / indicate / suggest',d:'The test results indicate that our students are doing very well.'},
    ],
    check:{q:'Did you forget _______?',o:["that we're going on a picnic","going on a picnic that we're","we're that going on a picnic","that going we're on a picnic"],a:0,en:'that + subject + verb',ar:'that + جملة'},
    formula:[{t:'subject + believe / say …',c:'v'},{t:'+',c:'p'},{t:'(that)',c:'k'},{t:'+',c:'p'},{t:'subject + verb',c:'s'}],
    compare:[
      {c1:'I think that he is right.',c2:'I think he is right.',ar:'that اختيارية'},
      {c1:"I don't think that it's a good idea.",c2:"I think that it's not a good idea.",ar:'النفي في أيّ جملة'},
    ],
    examples:[
      {s:'The weatherman predicted that there will be thunderstorms.',tr:'توقّع المذيع عواصف رعدية.',ar:'predicted that',ok:true},
      {s:'They think the new rules are too tough.',tr:'يرون أنّ القواعد الجديدة صارمة.',ar:'think (that)',ok:true},
      {s:'The data shows that costs decreasing.',wrong:'costs decreasing',right:'costs are decreasing',tr:'جملة that تحتاج فعلاً كاملاً.',ok:false},
    ]
  },
  {
    title:'Emphatic DO', ar:'التوكيد بـ do / does / did + المصدر (لإظهار التباين)',
    rule:'نضع do / does / did قبل الفعل المجرّد لتقوية الكلام أو إظهار التضاد: He doesn\'t have a car, but he does have a boat. · But Dad, I did clean my room! · I do love you! بعد does / did الفعل يرجع لأصله.',
    parts:[
      {t:'do (مع I / you / we / they)',d:"I don't play piano, but I do play violin."},
      {t:'does (مع he / she / it)',d:"MSgt Logan doesn't speak Thai, but she does speak Spanish."},
      {t:'did (الماضي)',d:'You did fill the tank, didn\'t you?'},
    ],
    check:{q:"Lisa doesn't have a class tonight, but she _______ have one tomorrow.",o:['does','did','didn\'t','is'],a:0,en:'she + present → does',ar:'she + مضارع → does'},
    formula:[{t:'subject',c:'s'},{t:'+',c:'p'},{t:'do / does / did',c:'k'},{t:'+',c:'p'},{t:'base verb',c:'v'}],
    compare:[
      {c1:'He has a boat.',c2:'He does have a boat!',ar:'عادي ↔ مؤكّد'},
      {c1:'I cleaned my room.',c2:'I did clean my room!',ar:'ماضٍ ↔ مؤكّد'},
    ],
    examples:[
      {s:"What do you mean? I did graduate from college.",tr:'ماذا تقصد؟ أنا فعلاً تخرّجت من الجامعة.',ar:'did graduate',ok:true},
      {s:"He doesn't work here anymore, but he does work across the street.",tr:'لم يعد يعمل هنا لكنه يعمل مقابلنا.',ar:'does work',ok:true},
      {s:'She does speaks Spanish.',wrong:'does speaks',right:'does speak',tr:'بعد does الفعل بدون s.',ok:false},
    ]
  },
  {
    title:'Adjectives with ‑ful and ‑less', ar:'تكوين الصفة: ful = مليء بـ · less = بدون',
    rule:'نضيف ful للاسم بمعنى «مليء بـ»: beauty → beautiful · help → helpful · meaning → meaningful. ونضيف less بمعنى «بدون»: home → homeless · sleep → sleepless · penny → penniless. وبعض الأسماء تقبل الاثنين بمعنيين متضادّين: careful ↔ careless · useful ↔ useless · powerful ↔ powerless.',
    parts:[
      {t:'‑ful',d:'The flags are very colorful. · plentiful · restful · thoughtful'},
      {t:'‑less',d:'Water is a colorless liquid. · shirtless · senseless · homeless'},
      {t:'الاثنان',d:'careful / careless · hopeful / hopeless · painful / painless'},
    ],
    check:{q:'Our home has been destroyed. Now we\'re _______.',o:['homeless','homeful','homely','unhome'],a:0,en:'without a home → ‑less',ar:'بدون بيت → less'},
    formula:[{t:'noun',c:'s'},{t:'+',c:'p'},{t:'‑ful (full of)',c:'k'},{t:'/',c:'p'},{t:'‑less (without)',c:'v'}],
    compare:[
      {c1:'useful',c2:'useless',ar:'مفيد ↔ عديم الفائدة'},
      {c1:'penny → penniless',c2:'beauty → beautiful',ar:'y → i'},
    ],
    examples:[
      {s:'Handle this antique table with care. Be careful.',tr:'تعامل مع الطاولة الأثرية بحذر.',ar:'careful',ok:true},
      {s:'The crime didn\'t make any sense. It was senseless.',tr:'الجريمة بلا معنى.',ar:'senseless',ok:true},
      {s:'We have plenty of food. It is plentyful.',wrong:'plentyful',right:'plentiful',tr:'y تتحوّل إلى i.',ok:false},
    ]
  }
],
l4:[
  {
    title:'GET passive', ar:'المجهول بـ get + التصريف الثالث (أحداث غير متوقّعة)',
    rule:'في الكلام اليومي نستخدم get / got بدل BE في المجهول، خاصّة للأشياء المفاجئة: I got fired. · I got hit by another car. · I got pulled over by the police. ويتصرّف get حسب الزمن: gets delivered · got picked up · getting divorced.',
    parts:[
      {t:'got + V3 (ماضٍ)',d:'Carrie got hit by a car when she was riding her bike.'},
      {t:'get / gets + V3 (مضارع)',d:'How often does the newspaper get delivered?'},
      {t:'بعد المساعد',d:"I hope the US soccer team doesn't get beaten in the World Cup."},
    ],
    check:{q:'The mail _______ twice yesterday.',o:['got picked up','gets picked up','get picked up','getting picked up'],a:0,en:'yesterday → got',ar:'أمس → got'},
    formula:[{t:'subject',c:'s'},{t:'+',c:'p'},{t:'get / got',c:'k'},{t:'+',c:'p'},{t:'past participle',c:'v'},{t:'(by …)',c:'p'}],
    compare:[
      {c1:'He was fired.',c2:'He got fired.',ar:'رسمي ↔ عامّي'},
      {c1:'My flight was canceled.',c2:'My flight got canceled.',ar:'BE ↔ GET'},
    ],
    examples:[
      {s:'My flight got canceled because of bad weather.',tr:'أُلغيت رحلتي بسبب الطقس.',ar:'got canceled',ok:true},
      {s:'I got kicked by a horse.',tr:'رفسني حصان.',ar:'got kicked',ok:true},
      {s:'Carrie gotten hit by a car.',wrong:'gotten hit',right:'got hit',tr:'في الماضي البسيط got.',ok:false},
    ]
  },
  {
    title:'Reported speech: present perfect → past perfect', ar:'الكلام المنقول: has / have done → had done · asked if / whether / wh-',
    rule:'لما ننقل جملة بالمضارع التام نحوّلها للماضي التام: "I have read the book." → She said (that) she had read the book. · told + شخص: Ken told Bob he had talked to the recruiter. وفي سؤال نعم/لا: asked if / whether: I asked her if she had read the new book. وفي سؤال wh-: He asked where I had been.',
    parts:[
      {t:'said / told + had + V3',d:'Ken told Bob (that) he had talked to the Navy recruiter.'},
      {t:'asked if / whether',d:'Jane asked Jay whether he had sent the letters.'},
      {t:'asked + wh-',d:'She asked what I had done with the keys.'},
    ],
    check:{q:'Jane: "Have you sent the letters, Jay?" → Jane asked Jay _______ sent the letters.',o:['whether he had','that he has','if he has','did he'],a:0,en:'question → whether + had',ar:'سؤال → whether + had'},
    formula:[{t:'said / told / asked',c:'v'},{t:'+',c:'p'},{t:'(that / if / whether / wh-)',c:'p'},{t:'subject',c:'s'},{t:'had + V3',c:'k'}],
    compare:[
      {c1:'"Did the soldiers get their equipment?"',c2:'He asked if the soldiers had gotten their equipment.',ar:'مباشر ↔ منقول'},
      {c1:'said (بدون شخص)',c2:'told Bob (مع شخص)',ar:'said ↔ told'},
    ],
    examples:[
      {s:'I asked her if she had read the new book.',tr:'سألتها إن كانت قرأت الكتاب الجديد.',ar:'if she had read',ok:true},
      {s:'SSgt Smith asked if the soldiers had gotten their equipment.',tr:'سأل الرقيب إن استلم الجنود معدّاتهم.',ar:'had gotten',ok:true},
      {s:'Ken said Bob he had talked to the recruiter.',wrong:'said Bob',right:'told Bob',tr:'مع ذكر الشخص نستخدم told.',ok:false},
    ]
  },
  {
    title:'Modal review: can · was going to · be unable to · had better', ar:'مراجعة: can (إمكانية) · was going to (نيّة لم تتمّ) · be unable to (عجز) · had better (نصيحة)',
    rule:'can = يستطيع: Eloise can speak French. · was / were going to = كان ينوي ولم يفعل: I was going to wash my clothes, but I ran out of detergent. · was / were unable to = لم يستطع: They were unable to find a class. · had better + مصدر = الأفضل أن (وإلّا): You had better come on time, or you\'ll be in trouble.',
    parts:[
      {t:'was / were going to',d:'Opal and Paul were going to get married, but she called it off.'},
      {t:'was / were unable to',d:'Rob tried to run the race, but he was unable to finish.'},
      {t:'had better',d:'The students had better come to class on time.'},
    ],
    check:{q:'Nancy _______ go to the movies tonight, but she was too tired.',o:['was going to','had better','can','were unable to'],a:0,en:'plan that didn\'t happen',ar:'نيّة لم تتحقّق'},
    formula:[{t:'can / had better',c:'k'},{t:'+ base verb',c:'v'},{t:'·',c:'p'},{t:'was going to / was unable to',c:'k'},{t:'+ base verb',c:'v'}],
    compare:[
      {c1:"I can't swim.",c2:'I was unable to swim.',ar:'حاضر ↔ ماضٍ'},
      {c1:'I was going to call.',c2:'I called.',ar:'نيّة ↔ فعل'},
    ],
    examples:[
      {s:'Sally and Terry were unable to find an Arabic class.',tr:'لم تستطع سالي وتيري إيجاد فصل عربي.',ar:'were unable to',ok:true},
      {s:'You had better finish your report today.',tr:'الأفضل أن تنهي تقريرك اليوم.',ar:'had better',ok:true},
      {s:'You had better to come on time.',wrong:'had better to come',right:'had better come',tr:'بعد had better مصدر بدون to.',ok:false},
    ]
  },
  {
    title:'Negative prefixes: il‑ im‑ in‑ ir‑ non‑', ar:'بادئات النفي لتكوين الضدّ: illegal · impossible · incomplete · irregular · nonessential',
    rule:'il قبل l: illegal · im قبل p / m: impossible, impolite, impatient, impersonal · ir قبل r: irregular, irresponsible · in لأغلب الباقي: incomplete, inactive, incapable, indefinite, ineffective · non: nonessential, nontechnical, noncommissioned.',
    parts:[
      {t:'il‑ / ir‑',d:'illegal · irregular · irresponsible'},
      {t:'im‑ / in‑',d:'impatient · impolite · incomplete · indefinite'},
      {t:'non‑',d:'SSgt Murphy is a noncommissioned officer.'},
    ],
    check:{q:'Damaging public property is _______.',o:['illegal','inlegal','unlegal','nonlegal'],a:0,en:'l → il‑',ar:'قبل l → il'},
    formula:[{t:'il / im / in / ir / non',c:'k'},{t:'+',c:'p'},{t:'adjective',c:'v'},{t:'=',c:'p'},{t:'opposite',c:'s'}],
    compare:[
      {c1:'possible',c2:'impossible',ar:'ممكن ↔ مستحيل'},
      {c1:'regular',c2:'irregular',ar:'منتظم ↔ غير منتظم'},
    ],
    examples:[
      {s:"It's impossible for dogs to fly.",tr:'مستحيل أن تطير الكلاب.',ar:'im‑',ok:true},
      {s:"My exercise schedule is never the same. It's quite irregular.",tr:'جدول تماريني غير منتظم.',ar:'ir‑',ok:true},
      {s:'That answer is inregular.',wrong:'inregular',right:'irregular',tr:'قبل r نستخدم ir.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WORD ORDER
// ═══════════════════════════════════════
const WO={
l1:[
  {words:['He','looks','as','if','he','is','tired'],ans:'He looks as if he is tired.',tr:'يبدو كأنّه متعب.',ar:'as if'},
  {words:['It','smells','as','though','something','is','burning'],ans:'It smells as though something is burning.',tr:'الرائحة كأنّ شيئاً يحترق.',ar:'as though'},
  {words:['Have','you','ever','met','anyone','famous'],ans:'Have you ever met anyone famous?',tr:'هل قابلت أحداً مشهوراً؟',ar:'yes/no question'},
  {words:['I','call','my','family','every','Sunday'],ans:'I call my family every Sunday.',tr:'أتّصل بأهلي كلّ أحد.',ar:'simple present'},
  {words:['Could','you','give','me','a','hand'],ans:'Could you give me a hand?',tr:'هل تساعدني؟',ar:'give a hand'},
  {words:['The','driver','was','still','conscious'],ans:'The driver was still conscious.',tr:'كان السائق لا يزال واعياً.',ar:'conscious'},
  {words:['The','ambulance','arrived','within','six','minutes'],ans:'The ambulance arrived within six minutes.',tr:'وصل الإسعاف خلال ستّ دقائق.',ar:'within'},
],
l2:[
  {words:['They','elected','him','president'],ans:'They elected him president.',tr:'انتخبوه رئيساً.',ar:'object complement'},
  {words:['Students','taking','the','test','must','be','quiet'],ans:'Students taking the test must be quiet.',tr:'الطلّاب المختبرون يجب أن يهدؤوا.',ar:'reduced clause'},
  {words:['The','new','white','sports','car','is','for','sale'],ans:'The new white sports car is for sale.',tr:'السيّارة الرياضية البيضاء الجديدة للبيع.',ar:'adjective order'},
  {words:['The','police','have','caught','the','suspect'],ans:'The police have caught the suspect.',tr:'قبضت الشرطة على المشتبه به.',ar:'suspect'},
  {words:['Is','the','woman','with','the','camera','a','photographer'],ans:'Is the woman with the camera a photographer?',tr:'هل المرأة التي معها الكاميرا مصوّرة؟',ar:'with'},
  {words:['He','retired','due','to','his','poor','health'],ans:'He retired due to his poor health.',tr:'تقاعد بسبب صحّته.',ar:'due to'},
  {words:['I','ran','across','an','old','friend','yesterday'],ans:'I ran across an old friend yesterday.',tr:'صادفت صديقاً قديماً أمس.',ar:'run across'},
],
l3:[
  {words:['Scientists','believe','the','air','will','become','cleaner'],ans:'Scientists believe the air will become cleaner.',tr:'يعتقد العلماء أنّ الهواء سيصبح أنظف.',ar:'(that) clause'},
  {words:['He',"doesn't",'have','a','car','but','he','does','have','a','boat'],ans:"He doesn't have a car, but he does have a boat.",tr:'ليس عنده سيّارة لكن عنده قارب فعلاً.',ar:'emphatic do'},
  {words:['Water','is','a','colorless','liquid'],ans:'Water is a colorless liquid.',tr:'الماء سائل عديم اللون.',ar:'‑less'},
  {words:['You','need','a','saw','to','cut','the','boards'],ans:'You need a saw to cut the boards.',tr:'تحتاج منشاراً لقطع الألواح.',ar:'tools'},
  {words:['Turn','the','screw','clockwise','to','tighten','it'],ans:'Turn the screw clockwise to tighten it.',tr:'أدر البرغي مع عقارب الساعة لتشدّه.',ar:'clockwise'},
  {words:['Wear','goggles','to','protect','your','eyes'],ans:'Wear goggles to protect your eyes.',tr:'البس نظّارات واقية لحماية عينيك.',ar:'goggles'},
  {words:['This','training','will','enable','us','to','do','a','better','job'],ans:'This training will enable us to do a better job.',tr:'هذا التدريب سيمكّننا من عمل أفضل.',ar:'enable'},
],
l4:[
  {words:['My','flight','got','canceled','because','of','bad','weather'],ans:'My flight got canceled because of bad weather.',tr:'أُلغيت رحلتي بسبب الطقس السيّئ.',ar:'get passive'},
  {words:['I','asked','her','if','she','had','read','the','book'],ans:'I asked her if she had read the book.',tr:'سألتها إن كانت قرأت الكتاب.',ar:'asked if + had'},
  {words:['I','was','going','to','wash','my','clothes'],ans:'I was going to wash my clothes.',tr:'كنت أنوي غسل ملابسي.',ar:'was going to'},
  {words:['The','bullet','travels','through','the','barrel'],ans:'The bullet travels through the barrel.',tr:'تنطلق الرصاصة عبر السبطانة.',ar:'barrel'},
  {words:['The','magazine','holds','the','cartridges'],ans:'The magazine holds the cartridges.',tr:'المخزن يحمل الخراطيش.',ar:'magazine'},
  {words:['You','had','better','come','to','class','on','time'],ans:'You had better come to class on time.',tr:'الأفضل أن تحضر للفصل في الوقت.',ar:'had better'},
  {words:['Make','sure','the','door','is','locked'],ans:'Make sure the door is locked.',tr:'تأكّد أنّ الباب مقفل.',ar:'make sure'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  {q:'Is that the sound of an ambulance approaching? — Yes, it\'s _______.',o:['getting closer','stopping for gas','going away from us','waiting at the stop light'],a:0,en:'approach → get closer',ar:'يقترب',tr:'نعم، إنّه يقترب.'},
  {q:"Does the policy concern you? — No, it doesn't _______ me.",o:['affect','prepare','confuse','choke'],a:0,en:'concern → affect',ar:'يخصّني',tr:'لا، لا يخصّني.'},
  {q:'Where are the major cities in your country located? — The _______ ones are in the north.',o:['most important','smallest','ancient','most dangerous'],a:0,en:'major → most important',ar:'الأهمّ',tr:'المدن الكبرى في الشمال.'},
  {q:'Have you ever seen a car crash? — Yes, it was _______.',o:['scary','good','boring','effective'],a:0,en:'crash → scary',ar:'مخيف',tr:'نعم، كان مخيفاً.'},
  {q:'Why do people faint? — Some _______ when they\'re nervous.',o:['pass out','give a hand','steal stuff','are called on'],a:0,en:'faint → pass out',ar:'يفقدون الوعي',tr:'بعضهم يفقد الوعي عند التوتّر.'},
  {q:"When you're called by your commander, do you reply at once? — Yes, I respond _______.",o:['immediately','when I have time','politely','after I take breaks'],a:0,en:'at once → immediately',ar:'فوراً',tr:'نعم، أردّ فوراً.'},
  {q:'The passengers were afraid the airplane was going to _______.',o:['crash','faint','choke','swallow'],a:0,en:'airplane → crash',ar:'تتحطّم',tr:'خاف الركّاب أن تتحطّم الطائرة.'},
  {q:'He is stealing clothes from the store. He is taking them without _______.',o:['paying for them','trying them on','saying "thank you"','looking at them'],a:0,en:'steal → not pay',ar:'بدون دفع',tr:'يأخذها بدون أن يدفع.'},
  {q:'The driver was lucky. He only suffered _______ injuries.',o:['minor','major','conscious','critical'],a:0,en:'lucky → minor',ar:'بسيطة',tr:'أُصيب بإصابات بسيطة فقط.'},
  {q:'Flight 123 is _______ the Los Angeles airport now.',o:['approaching','nominating','concerning','breathing'],a:0,en:'airport → approaching',ar:'تقترب',tr:'الرحلة تقترب من المطار.'},
  {q:'Go to the hospital if it is difficult for you to _______.',o:['breathe','crash','nominate','shout'],a:0,en:'hospital → breathe',ar:'تتنفّس',tr:'اذهب للمستشفى إن صعب عليك التنفّس.'},
  {q:'He was bitten by a _______ snake. We need to take him to the hospital.',o:['poisonous','hungry','dirty','slight'],a:0,en:'bitten → poisonous',ar:'سامّ',tr:'لدغه ثعبان سامّ.'},
  {q:"I'm standing right next to you, so you don't have to _______.",o:['shout','laugh','sing','breathe'],a:0,en:'next to you → no shouting',ar:'تصرخ',tr:'أنا بجانبك فلا داعي للصراخ.'},
  {q:'My dad just had a heart attack and the _______ will be here soon.',o:['ambulance','truck','subway','insect'],a:0,en:'heart attack → ambulance',ar:'الإسعاف',tr:'الإسعاف سيصل قريباً.'},
  {q:'That guy is an excellent _______.',o:['salesman','waitress','actress','snake'],a:0,en:'guy → man',ar:'بائع',tr:'ذلك الرجل بائع ممتاز.'},
  {q:"I helped a man at the restaurant. He was _______ on a fish bone he'd accidentally swallowed.",o:['choking','drinking','eating','shouting'],a:0,en:'bone → choking',ar:'يختنق',tr:'كان يختنق بعظمة سمك.'},
  {q:"Don't hesitate to _______ me if you need any help.",o:['call on','check up on','pass out','steal'],a:0,en:'ask for help → call on',ar:'تلجأ إليّ',tr:'لا تتردّد في اللجوء إليّ.'},
  {q:'During a hot summer, people who work outdoors for long hours can _______ from the heat.',o:['pass out','fill up','check in','call on'],a:0,en:'heat → pass out',ar:'يفقدون الوعي',tr:'قد يفقدون الوعي من الحرّ.'},
  {q:"The patient's condition is _______.",o:['critical','slight','poisonous','particular'],a:0,en:'serious → critical',ar:'حرجة',tr:'حالة المريض حرجة.'},
  {q:"It's an emergency! You must report to your barracks _______.",o:['at once','next year','as though','within'],a:0,en:'emergency → at once',ar:'فوراً',tr:'حالة طوارئ! احضر فوراً.'},
  {q:"I don't like _______. I am scared they will bite me.",o:['snakes','favors','objects','ambulances'],a:0,en:'bite → snakes',ar:'الثعابين',tr:'لا أحبّ الثعابين؛ أخاف أن تلدغني.'},
  {q:'Joe sounds _______ nervous.',o:["as though he's",'though he\'s as','as though','if as he\'s'],a:0,en:'as though + subject + verb',ar:'as though + جملة'},
  {q:'Those flowers look _______ plastic.',o:["as if they're","though as they're","if as they're","as they're if"],a:0,en:'as if + clause',ar:'كأنّها بلاستيك'},
  {q:'I _______ I might be getting a cold.',o:['feel as if','as if feel','as feel if','feel if as'],a:0,en:'feel + as if',ar:'أشعر كأنّي'},
  {q:"Are you listening to me? _______ you don't understand me.",o:["It's as though","It seems if","It seems if as","It's though as"],a:0,en:"It's as though",ar:'يبدو كأنّك'},
  {q:'The soldier looked tired. His eyes were red and half-closed. He looked _______ tired.',o:['as if he was','though was he','if as he was','as was he if'],a:0,en:'looked as if he was',ar:'بدا كأنّه'},
  {q:'The soup _______ I forgot to put in some ingredients.',o:['tastes as though','as tastes though','as though tastes','tastes though as'],a:0,en:'tastes as though',ar:'طعمها كأنّي نسيت'},
  {q:'Charlie never _______ anyone\'s advice.',o:['follows','is following','follow','following'],a:0,en:'never → simple present',ar:'never → بسيط'},
  {q:'Our favorite band _______ at the concert hall right now.',o:['is playing','plays','play','played'],a:0,en:'right now → progressive',ar:'الآن → مستمر'},
  {q:"I'm meeting with the recruiter and he _______ me to join the Air Force.",o:['is urging','urges','urge','urging'],a:0,en:'meeting now → progressive',ar:'يحدث الآن'},
  {q:'Could you water the plants while I\'m gone? — _______',o:["Sure, I'll water them every week.","No, I don't have any change.","Okay, I am feeling a little cold, too.","Not much."],a:0,en:'request → offer help',ar:'نعم، سأسقيها',tr:'بالتأكيد، سأسقيها كلّ أسبوع.'},
  {q:'Yesterday I heard a loud crash. I _______ the vehicle and saw that the driver was still conscious.',o:['approached','nominated','swallowed','stole'],a:0,en:'go near → approached',ar:'اقتربت',tr:'اقتربت من السيّارة.'},
  {q:'When he looked at me, his face turned white and he _______.',o:['fainted','breathed','called on','nominated'],a:0,en:'face white → fainted',ar:'أُغمي عليه',tr:'شحب وجهه وأُغمي عليه.'},
],
l2:[
  {q:"Do the police know who committed the crime? — No. They don't have a _______.",o:['suspect','note','voice','entrance'],a:0,en:'who did it → suspect',ar:'مشتبه به',tr:'لا، ليس لديهم مشتبه به.'},
  {q:"Is it easy to set up this computer? — Yes. It's very _______.",o:['simple','complex','reckless','careful'],a:0,en:'easy → simple',ar:'بسيط',tr:'نعم، بسيط جداً.'},
  {q:"Why is the teacher so angry with the students? — He's lost his _______.",o:['patience','snake','lens','keys'],a:0,en:'angry → lost patience',ar:'صبره',tr:'فقد صبره.'},
  {q:"Could you give Pam this note when you see her? — Sure. I'll give her your _______.",o:['message','record','present','homework'],a:0,en:'note → message',ar:'رسالتك',tr:'سأعطيها رسالتك.'},
  {q:"Does that guy look familiar to you? — No. I've never _______.",o:['seen him before','liked that restaurant','bought a car','judged a man'],a:0,en:'familiar → seen before',ar:'رأيته',tr:'لا، لم أره من قبل.'},
  {q:"Can you identify whose signature is on this letter? — No, I don't _______ the person who wrote it.",o:['know','write to','like','talk to'],a:0,en:'identify → know',ar:'أعرف',tr:'لا أعرف من كتبها.'},
  {q:'My opinion _______ a lot from yours.',o:['differs','elects','arrests','spots'],a:0,en:'from → differ',ar:'يختلف',tr:'رأيي يختلف كثيراً عن رأيك.'},
  {q:"Lisa's beautiful hair is her most noticeable _______.",o:['feature','lens','patience','incident'],a:0,en:'noticeable → feature',ar:'ملمح',tr:'شعرها أبرز ملامحها.'},
  {q:'How many _______ US presidents are still living?',o:['former','reckless','simple','huge'],a:0,en:'past presidents → former',ar:'السابقين',tr:'كم رئيساً سابقاً ما زال حيّاً؟'},
  {q:"Beth was _______ of her school's math club.",o:['elected as president','elected be president','who elected the president','elected to president'],a:0,en:'elect + as + noun',ar:'انتُخبت رئيسةً'},
  {q:'The criminal who stole my money belongs in _______.',o:['jail','arrest','suspect','voice'],a:0,en:'criminal → jail',ar:'السجن',tr:'مكانه السجن.'},
  {q:'Glen gets a lot done, _______ he never seems to work hard.',o:['yet','which','because','due to'],a:0,en:'contrast → yet',ar:'ومع ذلك',tr:'ينجز كثيراً ومع ذلك لا يبدو مجهَداً.'},
  {q:"Where's the _______ to this building?",o:['entrance','difference','patience','feature'],a:0,en:'go in → entrance',ar:'المدخل',tr:'أين مدخل المبنى؟'},
  {q:"What's the _______ between British English and American English?",o:['difference','feature','impatience','incident'],a:0,en:'between → difference',ar:'الفرق',tr:'ما الفرق بين الإنجليزية البريطانية والأمريكية؟'},
  {q:'The problem was not complex. It was _______.',o:['simple','complicated','former','reckless'],a:0,en:'not complex → simple',ar:'بسيطة',tr:'لم تكن معقّدة بل بسيطة.'},
  {q:'Parents must be calm and _______ with their children.',o:['patient','reckless','plain','huge'],a:0,en:'calm → patient',ar:'صبورين',tr:'على الوالدين أن يكونوا صبورين.'},
  {q:'Do you prefer to wear glasses or contact _______?',o:['lenses','differences','suspects','notes'],a:0,en:'contact lenses',ar:'عدسات',tr:'نظّارات أم عدسات لاصقة؟'},
  {q:'Stan missed three weeks of class, so it will probably take him a long time to _______ his classmates.',o:['catch up with','run across','pass out','designate'],a:0,en:'behind → catch up with',ar:'يلحق بـ',tr:'سيحتاج وقتاً ليلحق بزملائه.'},
  {q:'Albert was forced to retire from his work _______ his poor health.',o:['due to','instead of','similar to','yet'],a:0,en:'because of → due to',ar:'بسبب',tr:'تقاعد بسبب صحّته.'},
  {q:'We can feel safe now. The police have caught the _______.',o:['suspect','voice','jail','lens'],a:0,en:'caught → suspect',ar:'المشتبه به',tr:'قبضت الشرطة على المشتبه به.'},
  {q:'Students _______ questions can stay after class.',o:['with','who','having with','that with'],a:0,en:'who have → with',ar:'have → with'},
  {q:'Did you receive the note _______ on your desk?',o:['left','was left','that left','leaving'],a:0,en:'that was left → left',ar:'نحذف that was'},
  {q:'Is the woman _______ a professional photographer?',o:['with the camera','who the camera','has the camera','that with the camera'],a:0,en:'who has → with',ar:'التي معها'},
  {q:'Flowers _______ every year are called annuals.',o:['planted','which planted','are planted','planting'],a:0,en:'which are planted → planted',ar:'مجهول مختصر'},
  {q:'The opposite of "arrest" is _______.',o:['release','exit','declare','spot'],a:0,en:'arrest ↔ release',ar:'إطلاق سراح'},
  {q:'"To spot" means _______.',o:['to locate','to appoint a person','to make something known officially','to differ'],a:0,en:'spot → locate',ar:'يرصد'},
  {q:'"To designate someone" means _______.',o:['to appoint a person','to locate','to arrest','to identify'],a:0,en:'designate → appoint',ar:'يعيّن'},
  {q:'"To declare" means _______.',o:['to make something known officially','to locate','to appoint a person','to be guilty'],a:0,en:'declare → announce',ar:'يعلن'},
  {q:'Be careful not to step on the _______ rug.',o:['beautiful new Turkish','Turkish new beautiful','new beautiful Turkish','new Turkish beautiful'],a:0,en:'opinion → age → origin',ar:'رأي ← عمر ← أصل'},
  {q:'_______ clouds are moving slowly towards downtown.',o:['Heavy gray rain','Gray heavy rain','Rain heavy gray','Gray rain heavy'],a:0,en:'heavy gray rain clouds',ar:'ترتيب الصفات'},
  {q:"Jane's _______ ran away and now she's sad.",o:['old black cat','black cat old','old cat black','black old cat'],a:0,en:'age → color',ar:'عمر ← لون'},
  {q:'I lost my _______ earrings. Can you help me find them?',o:['expensive new gold','gold new expensive','new expensive gold','new gold expensive'],a:0,en:'opinion → age → material',ar:'رأي ← عمر ← مادّة'},
  {q:'There are _______ dogs on the other side of that fence.',o:['two black guard','guard black two','two guard black','black two guard'],a:0,en:'number → color → noun-adj',ar:'عدد ← لون ← اسم'},
  {q:'They appointed him _______ of the squadron.',o:['as the senior sergeant','to the senior sergeant','be senior sergeant','is senior sergeant'],a:0,en:'appoint + as',ar:'عيّنوه'},
],
l3:[
  {q:'How did Bill protect his eyes when he used the saw? — He wore _______.',o:['goggles','nails','powder','pliers'],a:0,en:'eyes → goggles',ar:'نظّارات واقية'},
  {q:'How did Sue hold the hammer? — She _______ it tightly.',o:['gripped','swallowed','bored','dropped'],a:0,en:'hold → grip',ar:'قبضت عليها'},
  {q:'What happened after the metal tools were left in the rain? — They became _______.',o:['rusty','poisonous','stationary','huge'],a:0,en:'metal + rain → rust',ar:'صدئة'},
  {q:'What do you use to make wood smoother? — You use _______.',o:['sandpaper','scissors','poison','hammers'],a:0,en:'smooth → sandpaper',ar:'ورق صنفرة'},
  {q:"Why doesn't the knife cut well? — It's too _______.",o:['dull','plain','complex','coarse'],a:0,en:"doesn't cut → dull",ar:'ثلم'},
  {q:"What does a shovel do? — It's used to _______ holes.",o:['dig','bore','drill','join'],a:0,en:'shovel → dig',ar:'تحفر'},
  {q:'People driving on the base must _______ to the speed limit.',o:['adhere','grip','run across','bore'],a:0,en:'follow rules → adhere to',ar:'يلتزموا'},
  {q:"Is this sandpaper fine or coarse? — It's covered with very small pieces, so it's _______.",o:['fine','coarse','plain','blunt'],a:0,en:'small pieces → fine',ar:'ناعمة'},
  {q:'This computer training will _______ us to do a better job.',o:['enable','identify','nominate','adhere'],a:0,en:'make able → enable',ar:'يمكّننا'},
  {q:'The sand is too hot to walk on with _______ feet.',o:['bare','blunt','insulated','coarse'],a:0,en:'no shoes → bare',ar:'حافية'},
  {q:'The blade of this _______ is too dull to cut anything.',o:['saw','bolt','drill','nail'],a:0,en:'blade + cut → saw',ar:'المنشار'},
  {q:'Their _______ is to build their own home someday.',o:['aim','tip','guy','hole'],a:0,en:'goal → aim',ar:'هدفهم'},
  {q:'John used _______ to fasten two boards together.',o:['nails','lenses','drills','goggles'],a:0,en:'fasten boards → nails',ar:'مسامير'},
  {q:'To tighten a screw, turn it in a _______ direction.',o:['clockwise','counterclockwise','back and forth','stationary'],a:0,en:'tighten → clockwise',ar:'مع عقارب الساعة'},
  {q:'The little boy ran _______ between his mother and grandmother.',o:['back and forth','in general','to make sure','clockwise'],a:0,en:'between two → back and forth',ar:'ذهاباً وإياباً'},
  {q:'The natural _______ of flowers always makes me smile.',o:['beauty','device','board','rust'],a:0,en:'flowers → beauty',ar:'جمال'},
  {q:'Join the _______ together so we can build a bookcase.',o:['boards','chairs','goggles','holes'],a:0,en:'bookcase → boards',ar:'الألواح'},
  {q:'Jack has designed a new _______ to bore holes. It\'s called "NuDrill."',o:['device','motion','suspect','entry'],a:0,en:'tool → device',ar:'جهازاً'},
  {q:"The _______ to this room is too narrow. Let's get a carpenter to widen it.",o:['entry','bolt','crash','tip'],a:0,en:'way in → entry',ar:'مدخل'},
  {q:"This object is _______. It isn't moving.",o:['stationary','poisonous','difference','coarse'],a:0,en:'not moving → stationary',ar:'ثابت'},
  {q:"I don't play piano, but I _______ play violin.",o:['do','does','did','am'],a:0,en:'I + present → do',ar:'توكيد بـ do'},
  {q:"You _______ fill the tank, didn't you?",o:['did','do','does','done'],a:0,en:"didn't you → did",ar:'ماضٍ → did'},
  {q:"MSgt Logan doesn't speak Thai, but she _______ speak Spanish.",o:['does','do','did','is'],a:0,en:'she → does',ar:'she → does'},
  {q:"Houses _______ cost a lot, don't they?",o:['do','does','did','are'],a:0,en:'houses (plural) → do',ar:'جمع → do'},
  {q:'Does Karl believe that his wife is a good cook? — _______',o:['Yes, he loves her meals.','They think that the new rules are too tough.','No, in fact, crime has gone down.','They show that our students are doing well.'],a:0,en:'good cook → loves her meals',ar:'نعم، يحبّ طبخها'},
  {q:'Do the numbers show an increase in crime this year? — _______',o:['No, in fact, they suggest that crime has gone down.','Yes, she studied for three hours.','Yes, he loves her meals.','No, it will be cold tonight.'],a:0,en:'numbers → suggest',ar:'الأرقام تشير'},
  {q:'I rested a lot during my vacation. It was _______.',o:['restful','restless','rested','resting'],a:0,en:'full of rest → restful',ar:'مريحة'},
  {q:"The actor wasn't wearing a shirt. He was _______.",o:['shirtless','shirtful','unshirt','shirted'],a:0,en:'without a shirt → ‑less',ar:'عاري الصدر'},
  {q:'We have plenty of food and drinks. They are _______.',o:['plentiful','plentyful','plentiless','plenty'],a:0,en:'plenty → plentiful',ar:'وفيرة'},
  {q:'What is a bolt used for? — It _______ things.',o:['fastens','protects','sticks','digs'],a:0,en:'bolt → fasten',ar:'يثبّت'},
  {q:'What is a drill used for? — It _______ holes.',o:['bores','digs','sticks','grips'],a:0,en:'drill → bore',ar:'يثقب'},
  {q:'What are pliers used for? — They help you _______ things.',o:['grip','join','adhere','bore'],a:0,en:'pliers → grip',ar:'تمسك'},
  {q:'What are goggles used for? — They _______ the eyes.',o:['protect','fasten','adhere','grip'],a:0,en:'goggles → protect',ar:'تحمي'},
  {q:'What is a hammer used for? — It _______.',o:['drives nails','fastens metal','twists wire','cuts paper'],a:0,en:'hammer → drive nails',ar:'تدقّ المسامير'},
  {q:'What are scissors used for? — They _______ things.',o:['cut','grip','bore','dig'],a:0,en:'scissors → cut',ar:'تقصّ'},
  {q:'Select the best summary: "Materials to build a bookcase: hammer — drive nails to fasten boards; nails — 3/8" are best; glue — for wood, non-toxic."',o:['With a hammer, glue, and some nails, you can build a simple bookcase.','The best choice of nails for joining boards is the 3/8 inch nail.',"A hammer and a box of nails are two items you'll need to make a bookcase.",'Glue is the only material you need for a bookcase.'],a:0,en:'covers all three points',ar:'الملخّص الشامل'},
],
l4:[
  {q:'Did the lieutenant arm her soldiers? — Yes, she gave them _______.',o:['weapons','a briefing','instructions','a strategy'],a:0,en:'arm → weapons',ar:'أسلحة'},
  {q:"Do we have adequate supplies? — No, they aren't _______.",o:['sufficient','necessary','electric','technical'],a:0,en:'adequate → sufficient',ar:'كافية'},
  {q:"Was Sergeant Evans born in the US? — Yes, he's a _______.",o:['citizen','carpenter','suspect','troubleshooter'],a:0,en:'born in US → citizen',ar:'مواطن'},
  {q:"Did Beth detect the problem? — No, she didn't _______ it.",o:['find','choose','lose','say'],a:0,en:'detect → find',ar:'تجده'},
  {q:"Did Captain Katz discharge the weapon? — No, he didn't _______.",o:['shoot','clean','sell','borrow'],a:0,en:'discharge → shoot',ar:'يطلق'},
  {q:'Did Ken make sure the door was locked? — Yes, he _______ it.',o:['checked','forgot','avoided','made'],a:0,en:'make sure → check',ar:'تحقّق'},
  {q:'Have you _______ all the items on your list?',o:['checked off','equipped','dug','ignited'],a:0,en:'list → check off',ar:'أشّرت'},
  {q:'Although the cases were heavy, Ed lifted them with _______.',o:['ease','powder','tendency','risk'],a:0,en:'easily → with ease',ar:'بسهولة'},
  {q:"It's _______ that soldiers have firearms training.",o:['essential','particular','stationary','outer'],a:0,en:'necessary → essential',ar:'ضروري'},
  {q:'The plane _______ because of an engine malfunction.',o:['exploded','equipped','interested','tended'],a:0,en:'malfunction → exploded',ar:'انفجرت'},
  {q:'A _______ contains the bullet and gunpowder.',o:['cartridge','chamber','sight','trigger'],a:0,en:'bullet + powder → cartridge',ar:'خرطوشة'},
  {q:'Larry _______ his future when he quit his job.',o:['risked','armed','tended','detected'],a:0,en:'quit → risked',ar:'خاطر'},
  {q:'There are two fences around the jail: an _______ one and an outer one.',o:['inner','essential','adequate','upper'],a:0,en:'outer ↔ inner',ar:'داخلي'},
  {q:'I like history. It _______ me.',o:['interests','discharges','troubleshoots','equips'],a:0,en:'like → interests',ar:'يثير اهتمامي'},
  {q:'Vicky shot her weapon until she ran out of _______.',o:['ammunition','sandpaper','firing pins','sights'],a:0,en:'shoot → ammunition',ar:'الذخيرة'},
  {q:'The mechanic checked everything in the car. He was very _______.',o:['thorough','neutral','reckless','outer'],a:0,en:'everything → thorough',ar:'دقيقاً'},
  {q:'MSgt Bates is being sent to another base to _______ computer problems.',o:['troubleshoot','discharge','check off','ignite'],a:0,en:'fix problems → troubleshoot',ar:'يحلّ الأعطال'},
  {q:'The fine sand on the beach was so soft that it felt like _______.',o:['powder','patience','poison','casing'],a:0,en:'soft fine → powder',ar:'مسحوق'},
  {q:'Many teachers were late for class today _______ the bad weather.',o:['on account of','back and forth','to make sure of','as though'],a:0,en:'because of → on account of',ar:'بسبب'},
  {q:'The _______ of this knife is very sharp.',o:['point','shell','round','stock'],a:0,en:'sharp → point',ar:'رأس'},
  {q:'An M16 is a _______.',o:['firearm','chamber','cartridge','trigger'],a:0,en:'M16 → firearm',ar:'سلاح ناري'},
  {q:"Mary _______ to eat too much when she's unhappy. It's a bad habit.",o:['tends','equips','fires','risks'],a:0,en:'habit → tends',ar:'تميل'},
  {q:'Which gun part does the bullet exit through?',o:['the barrel','the trigger','the magazine','the sight'],a:0,en:'exits through → barrel',ar:'السبطانة'},
  {q:'Which gun part helps you see a target?',o:['the sight','the bolt','the shell','the firing pin'],a:0,en:'see target → sight',ar:'أداة التصويب'},
  {q:'Which gun part holds the ammunition?',o:['the magazine','the barrel','the trigger','the sight'],a:0,en:'holds rounds → magazine',ar:'المخزن'},
  {q:'Which gun part strikes the cartridge?',o:['the firing pin','the magazine','the sight','the stock'],a:0,en:'strikes → firing pin',ar:'إبرة الرمي'},
  {q:'Opal and Paul _______ get married, but she called it off.',o:['were going to','had better','can','was unable to'],a:0,en:'plan cancelled → were going to',ar:'كانا ينويان'},
  {q:'Sally and Terry wanted to learn Arabic, but they _______ find a class.',o:['were unable to','was unable to','had better','can'],a:0,en:'could not → were unable to',ar:'لم يستطيعا'},
  {q:'The students _______ come to class on time, or they will be in trouble.',o:['had better','were going to','was unable to','can'],a:0,en:'advice/warning → had better',ar:'الأفضل أن'},
  {q:'Rob tried to run the 20-kilometer race, but he _______ finish.',o:['was unable to','were unable to','had better','were going to'],a:0,en:'he → was unable to',ar:'لم يستطع'},
  {q:"I hope the US soccer team doesn't _______ in the World Cup.",o:['get beaten','got beaten','can get beaten','getting beaten'],a:0,en:"doesn't + get",ar:'بعد doesn\'t → get'},
  {q:'How often does the newspaper _______?',o:['get delivered','getting delivered','got delivered','gets delivered'],a:0,en:'does + get + V3',ar:'does + get'},
  {q:'Carrie _______ by a car when she was riding her bike.',o:['got hit','gotten hit','get hit','gets hit'],a:0,en:'past → got hit',ar:'ماضٍ → got'},
  {q:'Ken: "Bob, I talked to the Navy recruiter yesterday." → Ken _______ talked to the Navy recruiter the day before.',o:['told Bob he had','said Bob had','if he said Bob','told Bob he has'],a:0,en:'told + person + had',ar:'told Bob + had'},
  {q:'SSgt Smith: "Did the soldiers get their equipment?" → SSgt Smith asked if _______.',o:['the soldiers had gotten their equipment','the soldiers get their equipment','the soldiers getting equipment','had the soldiers gotten their equipment'],a:0,en:'asked if + subject + had V3',ar:'asked if + had'},
  {q:"It's _______ for dogs to fly.",o:['impossible','unpossible','inpossible','nonpossible'],a:0,en:'p → im‑',ar:'قبل p → im'},
  {q:"The date for the party is _______. It will be December 2nd.",o:['definite','indefinite','undefinite','irdefinite'],a:0,en:'fixed date → definite',ar:'محدّد'},
  {q:"My exercise schedule is never the same. It's quite _______.",o:['irregular','regular','inregular','unregular'],a:0,en:'never same → irregular',ar:'غير منتظم'},
  {q:'SSgt Murphy is a _______ officer.',o:['noncommissioned','uncommissioned','incommissioned','imcommissioned'],a:0,en:'NCO → noncommissioned',ar:'ضابط صفّ'},
  {q:'The opposite of "adequate" is _______.',o:['insufficient','incomplete','unimportant','inner'],a:0,en:'adequate ↔ insufficient',ar:'غير كافٍ'},
  {q:'The opposite of "essential" is _______.',o:['unimportant','insufficient','lower','inner'],a:0,en:'essential ↔ unimportant',ar:'غير مهمّ'},
  {q:'The opposite of "upper" is _______.',o:['lower','inner','outer','thorough'],a:0,en:'upper ↔ lower',ar:'سفلي'},
]
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  {q:'City officials have _______ three police officers for an award.',o:['identified','nominated','differed'],a:1,en:'award → nominate',ar:'رشّحوا',tr:'رشّح المسؤولون ثلاثة شرطيين لجائزة.'},
  {q:'What is all this _______ in the back seat of your car?',o:['stuff','beauty','tendency'],a:0,en:'things → stuff',ar:'أغراض',tr:'ما كلّ هذه الأغراض في المقعد الخلفي؟'},
  {q:'How did the police _______ the guy who stole the necklace?',o:['differ','nominate','identify'],a:2,en:'know who → identify',ar:'تتعرّف على',tr:'كيف تعرّفت الشرطة على اللصّ؟'},
  {q:'A drill is a useful _______ for boring holes.',o:['barrel','device','stuff'],a:1,en:'tool → device',ar:'أداة',tr:'المثقاب أداة مفيدة.'},
  {q:'Be careful! The _______ of that gun is very hot!',o:['barrel','beauty','device'],a:0,en:'gun part hot → barrel',ar:'السبطانة',tr:'انتبه، السبطانة ساخنة!'},
  {q:'Mrs. Platzberger has a _______ to talk too much.',o:['device','tendency','stuff'],a:1,en:'habit → tendency',ar:'ميل',tr:'لديها ميل للكلام الكثير.'},
  {q:'This paper will _______ the wall without glue.',o:['adhere to','check off','call on'],a:0,en:'stick → adhere to',ar:'تلتصق',tr:'الورقة ستلتصق بالجدار بلا غراء.'},
  {q:'You\'ll never guess who I _______ last night.',o:['passed out','ran across','caught up'],a:1,en:'met by chance → ran across',ar:'صادفت',tr:'لن تتخيّل من صادفت البارحة.'},
  {q:'If you exercise too much, you could _______.',o:['pass out','call on','check off'],a:0,en:'too much → pass out',ar:'تفقد الوعي',tr:'قد تفقد الوعي.'},
  {q:'I was behind the other runners, but I finally _______.',o:['ran across','caught up','adhered to'],a:1,en:'reach others → caught up',ar:'لحقت بهم',tr:'كنت متأخّراً لكني لحقت بهم.'},
  {q:"Mike's teacher wanted to talk to him _______ his bad grades.",o:['as though','back and forth','on account of'],a:2,en:'because of → on account of',ar:'بسبب',tr:'أراد المعلّم محادثته بسبب درجاته.'},
  {q:'Mr. Green is a _______ policeman. He retired last year.',o:['former','slight','upper'],a:0,en:'past → former',ar:'سابق',tr:'السيّد غرين شرطي سابق.'},
  {q:'Someone is hurt. Could you please call _______?',o:['a carpenter','a chamber','an ambulance'],a:2,en:'hurt → ambulance',ar:'الإسعاف',tr:'هناك مصاب، اتّصل بالإسعاف.'},
  {q:'A college education _______ you to get a good job.',o:['enables','arrests','detects'],a:0,en:'makes possible → enables',ar:'يمكّنك',tr:'التعليم الجامعي يمكّنك من وظيفة جيّدة.'},
  {q:'When you paint a wall, move the brush _______.',o:['as if','back and forth','stationary'],a:1,en:'painting → back and forth',ar:'ذهاباً وإياباً',tr:'حرّك الفرشاة ذهاباً وإياباً.'},
  {q:'A _______ is a part of a rifle or handgun.',o:['drill','board','sight'],a:2,en:'gun part → sight',ar:'أداة التصويب',tr:'أداة التصويب جزء من البندقية.'},
  {q:"I dropped the pliers because I couldn't _______ them.",o:['grip','arm','spot'],a:0,en:'hold → grip',ar:'أمسكها',tr:'أسقطت الكمّاشة لأني لم أُحكم قبضتي.'},
  {q:'This liquid is a _______ that can kill you if you drink it.',o:['clockwise motion','poisonous substance','critical decision'],a:1,en:'kill → poisonous',ar:'مادّة سامّة',tr:'هذا السائل مادّة سامّة.'},
  {q:'A quick _______ of the knob will allow you to open the door.',o:['clockwise motion','car crash','former president'],a:0,en:'turn knob → clockwise motion',ar:'حركة مع عقارب الساعة',tr:'حركة سريعة للمقبض تفتح الباب.'},
  {q:'The roof _______ every time it rains.',o:['is leaking','leaks','leaking'],a:1,en:'every time → simple',ar:'بسيط',tr:'السقف يسرّب كلّما أمطرت.'},
  {q:'The waitress has our bill. She _______ it up right now.',o:['adds','is adding','add'],a:1,en:'right now → progressive',ar:'مستمر',tr:'النادلة تجمع الحساب الآن.'},
  {q:'How many people were injured in the car accident? — Only three people _______.',o:['got hurt','get hurting','were hurting'],a:0,en:'GET passive',ar:'get + V3',tr:'أُصيب ثلاثة فقط.'},
  {q:'What happened to your leg? — I got _______ by a horse.',o:['kick','kicked','kicking'],a:1,en:'got + V3',ar:'got kicked',tr:'رفسني حصان.'},
  {q:'Mike passed out. → He is not _______.',o:['conscious','critical','thorough'],a:0,en:'pass out → not conscious',ar:'واعياً',tr:'فقد الوعي، فهو ليس واعياً.'},
  {q:'Sara wrote her paper for the second time. → Sara _______ her paper.',o:['rewrote','unwrote','miswrote'],a:0,en:'again → re‑',ar:'أعادت كتابة',tr:'أعادت سارة كتابة ورقتها.'},
  {q:'It was not at all difficult for the teacher to saw the boards. → He sawed the boards with _______.',o:['ease','risk','tendency'],a:0,en:'not difficult → with ease',ar:'بسهولة',tr:'نشر الألواح بسهولة.'},
  {q:'Bob cleaned the house completely. → Bob was _______ when he cleaned the house.',o:['reckless','thorough','slight'],a:1,en:'completely → thorough',ar:'دقيقاً',tr:'كان بوب دقيقاً في التنظيف.'},
  {q:'"a reckless man" is the opposite of _______.',o:['a careful guy','a familiar place','a simple subject'],a:0,en:'reckless ↔ careful',ar:'رجل حذر'},
  {q:'"a major problem" is the opposite of _______.',o:['the store entrance','a minor situation','the blunt tip'],a:1,en:'major ↔ minor',ar:'موقف بسيط'},
  {q:'"the blunt tip" is the opposite of _______.',o:['the sharp edge','a complex topic','a particular topic'],a:0,en:'blunt ↔ sharp',ar:'الحافّة الحادّة'},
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — الأبطال',w:[
    {e:'ambulance',a:'سيّارة إسعاف',em:'🚑'},{e:'breathe',a:'يتنفّس',em:'🫁'},{e:'conscious',a:'واعٍ',em:'👁️'},
    {e:'critical',a:'حرج',em:'🚨'},{e:'poisonous',a:'سامّ',em:'🧪'},{e:'swallow',a:'يبلع',em:'😮'},
    {e:'nominate',a:'يرشّح',em:'🗳️'},{e:'approach',a:'يقترب',em:'🚶'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — الشرطة',w:[
    {e:'suspect',a:'مشتبه به',em:'🕵️'},{e:'incident',a:'حادثة',em:'📋'},{e:'patience',a:'صبر',em:'⏳'},
    {e:'entrance',a:'مدخل',em:'🚪'},{e:'identify',a:'يتعرّف على',em:'🪪'},{e:'complicated',a:'معقّد',em:'🌀'},
    {e:'familiar',a:'مألوف',em:'🙂'},{e:'reckless',a:'متهوّر',em:'🏎️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — الأدوات',w:[
    {e:'hammer',a:'مطرقة',em:'🔨'},{e:'scissors',a:'مقصّ',em:'✂️'},{e:'goggles',a:'نظّارات واقية',em:'🥽'},
    {e:'carpenter',a:'نجّار',em:'👷'},{e:'sandpaper',a:'ورق صنفرة',em:'📃'},{e:'clockwise',a:'مع عقارب الساعة',em:'🔃'},
    {e:'stationary',a:'ثابت',em:'🛑'},{e:'device',a:'جهاز',em:'📟'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — الأسلحة',w:[
    {e:'ammunition',a:'ذخيرة',em:'🧰'},{e:'cartridge',a:'خرطوشة',em:'🧨'},{e:'trigger',a:'زناد',em:'☝️'},
    {e:'adequate',a:'كافٍ',em:'👌'},{e:'essential',a:'ضروري',em:'❗'},{e:'thorough',a:'دقيق',em:'🔬'},
    {e:'troubleshoot',a:'يصلح الأعطال',em:'🧑‍🔧'},{e:'explode',a:'ينفجر',em:'💥'},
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
