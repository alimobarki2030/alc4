// ═══════════════════════════════════════
// DATA — BOOK 16 (المستوى الثالث)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 16 instructor text
// (student pages with answers), homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book16';

const LESSON_META={
  l1:{ico:'🏃',title:'Lesson 1 — Fit for life',sub:'اللياقة والصحّة · تركيب It\'s … to · النصيحة بـ Why not · had better · الماضي التام'},
  l2:{ico:'🎖️',title:'Lesson 2 — US Military customs and courtesies',sub:'التقاليد العسكرية ورتب الضبّاط الكبار · المبني للمجهول في المضارع · have got to · الماضي التام المستمر'},
  l3:{ico:'🎭',title:"Lesson 3 — Let's go to the theater",sub:'المسرح والموسيقى · التفضيل بـ prefer و would rather · الكفاية بـ enough'},
  l4:{ico:'💻',title:'Lesson 4 — Using computers',sub:'الكمبيوتر وقطعه · عدم القدرة be unable to · too much / too many · تحويل الفعل لاسم'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  // — الصحّة واللياقة —
  {e:'health',a:'صحّة',em:'❤️'},
  {e:'fitness',a:'لياقة',em:'🏋️'},
  {e:'energy',a:'طاقة',em:'⚡'},
  {e:'activity',a:'نشاط',em:'🚴'},
  {e:'equipment',a:'معدّات',em:'🧰'},
  {e:'weights',a:'أثقال',em:'🏋️‍♂️'},
  {e:'swimming pool',a:'مسبح',em:'🏊'},
  {e:'lap',a:'دورة / شوط (في المسبح أو المضمار)',em:'🔁'},
  {e:'sleep',a:'نوم',em:'😴'},
  {e:'nap',a:'قيلولة',em:'💤'},
  {e:'relaxation',a:'استرخاء',em:'🧘'},
  {e:'suggestion',a:'اقتراح',em:'💡'},
  // — أفعال —
  {e:'avoid',a:'يتجنّب',past:'avoided',pa:'تجنّب',em:'🚫'},
  {e:'jog',a:'يهرول',past:'jogged',pa:'هرول',em:'🏃'},
  {e:'skip',a:'يفوّت / يتخطّى',past:'skipped',pa:'فوّت',em:'⏭️'},
  {e:'nap (v)',a:'يأخذ قيلولة',past:'napped',pa:'أخذ قيلولة',em:'🛌'},
  {e:'check out',a:'يستعير (من المكتبة)',past:'checked out',pa:'استعار',em:'📚'},
  {e:'cut down (on)',a:'يقلّل من',past:'cut down on',pa:'قلّل من',em:'📉'},
  {e:'cut out',a:'يتوقّف عن / يقطع',past:'cut out',pa:'توقّف عن',em:'✂️'},
  {e:'take part in',a:'يشارك في',past:'took part in',pa:'شارك في',em:'🙋'},
  {e:'take up',a:'يبدأ (هواية أو رياضة)',past:'took up',pa:'بدأ',em:'🎾'},
  {e:'try out',a:'يجرّب',past:'tried out',pa:'جرّب',em:'🧪'},
  {e:'look after',a:'يعتني بـ',past:'looked after',pa:'اعتنى بـ',em:'👶'},
  {e:'had better',a:'من الأفضل أن (نصيحة قويّة)',em:'☝️'},
  // — صفات وظروف —
  {e:'active',a:'نشيط',em:'🤸'},
  {e:'fit',a:'لائق بدنياً',em:'💪'},
  {e:'closed',a:'مغلق',em:'🔒'},
  {e:'open',a:'مفتوح',em:'🔓'},
  {e:'convenient',a:'مناسب / مريح',em:'👌'},
  {e:'doubtful',a:'مشكوك فيه',em:'🤨'},
  {e:'possible',a:'ممكن',em:'✅'},
  {e:'possibly',a:'ربما / من الممكن',em:'🤔'},
  {e:'impossible',a:'مستحيل',em:'⛔'},
  {e:'necessary',a:'ضروري',em:'❗'},
  {e:'unnecessary',a:'غير ضروري',em:'➖'},
  {e:'proper',a:'مناسب / صحيح',em:'👔'},
  {e:'properly',a:'بشكل صحيح',em:'✔️'},
  {e:'gradual',a:'تدريجي',em:'📶'},
  {e:'gradually',a:'تدريجياً',em:'🪜'},
  {e:'little by little',a:'شيئاً فشيئاً',em:'🐢'},
  {e:'regularly',a:'بانتظام',em:'📅'},
  {e:'even',a:'حتى',em:'➕'},
],
l2:[
  // — التقاليد والمجاملات —
  {e:'custom',a:'عادة / تقليد',em:'🏮'},
  {e:'courtesy',a:'مجاملة / لباقة',em:'🤝'},
  {e:'respect',a:'احترام',em:'🙇'},
  {e:'honor',a:'شرف / تكريم',em:'🏅'},
  {e:'loyalty',a:'ولاء',em:'🫡'},
  {e:'belief',a:'معتقد',em:'💭'},
  {e:'salute',a:'تحيّة عسكرية',em:'🫡'},
  {e:'behavior',a:'سلوك',em:'🧍'},
  {e:'sense',a:'حسّ / شعور',em:'🧭'},
  // — السلطة والنظام —
  {e:'authority',a:'سلطة / صلاحية',em:'⚖️'},
  {e:'chain of command',a:'التسلسل القيادي',em:'🔗'},
  {e:'commissioned officer',a:'ضابط (مُعيَّن)',em:'⭐'},
  {e:'subordinate',a:'مرؤوس',em:'👤'},
  {e:'seniority',a:'الأقدمية',em:'📈'},
  {e:'regulation',a:'لائحة / نظام',em:'📜'},
  {e:'responsibility',a:'مسؤولية',em:'🎒'},
  {e:'right',a:'حقّ',em:'🗽'},
  {e:'privilege',a:'امتياز',em:'🎟️'},
  {e:'installation',a:'منشأة عسكرية / قاعدة',em:'🏰'},
  // — أفعال —
  {e:'behave',a:'يتصرّف (بأدب)',past:'behaved',pa:'تصرّف',em:'😇'},
  {e:'have got to',a:'يجب عليه',em:'❗'},
  {e:'honor (v)',a:'يكرّم',past:'honored',pa:'كرّم',em:'🎖️'},
  {e:'observe',a:'يلتزم بـ / يحتفل بـ / يلاحظ',past:'observed',pa:'التزم',em:'👁️'},
  {e:'render',a:'يؤدّي (التحيّة)',past:'rendered',pa:'أدّى',em:'🫡'},
  {e:'respect (v)',a:'يحترم',past:'respected',pa:'احترم',em:'🙏'},
  {e:'take advantage of',a:'يستغلّ / ينتهز',past:'took advantage of',pa:'انتهز',em:'🎯'},
  // — صفات —
  {e:'against',a:'ضدّ',em:'🙅'},
  {e:'compulsory',a:'إلزامي',em:'📌'},
  {e:'honorable',a:'مشرّف / نبيل',em:'🏆'},
  {e:'junior',a:'أدنى رتبة / صغير',em:'🔽'},
  {e:'senior',a:'أعلى رتبة / كبير',em:'🔼'},
  {e:'loyal',a:'مخلص / وفيّ',em:'🐕'},
  {e:'subordinate (adj)',a:'تابع / أدنى',em:'⬇️'},
  // — رتب الضبّاط الكبار —
  {e:'general',a:'فريق أول (لواء بأربع نجوم)',em:'⭐'},
  {e:'lieutenant general',a:'فريق',em:'🎖️'},
  {e:'major general',a:'لواء',em:'🎖️'},
  {e:'brigadier general',a:'عميد',em:'🎖️'},
  {e:'admiral',a:'أدميرال (فريق أول بحري)',em:'⚓'},
  {e:'vice admiral',a:'نائب أدميرال (فريق بحري)',em:'⚓'},
  {e:'rear admiral',a:'لواء بحري / عميد بحري',em:'⚓'},
],
l3:[
  // — الترفيه —
  {e:'theater',a:'مسرح',em:'🎭'},
  {e:'play',a:'مسرحية',em:'🎭'},
  {e:'stage',a:'خشبة المسرح',em:'🎪'},
  {e:'row',a:'صفّ (مقاعد)',em:'💺'},
  {e:'performance',a:'أداء / عرض',em:'🎬'},
  {e:'actor',a:'ممثّل',em:'🧑‍🎤'},
  {e:'actress',a:'ممثّلة',em:'👩‍🎤'},
  {e:'role',a:'دور',em:'🎭'},
  {e:'talent',a:'موهبة',em:'🌟'},
  {e:'award',a:'جائزة',em:'🏆'},
  {e:'comedy',a:'كوميديا',em:'😂'},
  {e:'drama',a:'دراما',em:'🎞️'},
  {e:'adventure',a:'مغامرة',em:'🧗'},
  {e:'humor',a:'فكاهة',em:'😄'},
  {e:'musical',a:'مسرحية موسيقية',em:'🎶'},
  {e:'opera',a:'أوبرا',em:'🎼'},
  {e:'ballet',a:'باليه',em:'🩰'},
  {e:'concert',a:'حفلة موسيقية',em:'🎤'},
  {e:'symphony',a:'سيمفونية',em:'🎻'},
  {e:'orchestra',a:'أوركسترا',em:'🎺'},
  {e:'musician',a:'موسيقي',em:'🎸'},
  {e:'instrument',a:'آلة موسيقية',em:'🎹'},
  {e:'piano',a:'بيانو',em:'🎹'},
  {e:'guitar',a:'غيتار',em:'🎸'},
  {e:'violin',a:'كمان',em:'🎻'},
  {e:'drums',a:'طبول',em:'🥁'},
  {e:'preference',a:'تفضيل',em:'👍'},
  {e:'type (of)',a:'نوع',em:'🗂️'},
  // — أفعال —
  {e:'act',a:'يمثّل / يتصرّف',past:'acted',pa:'مثّل',em:'🎭'},
  {e:'perform',a:'يؤدّي / يعرض',past:'performed',pa:'أدّى',em:'🎤'},
  {e:'play (v)',a:'يعزف / يؤدّي دوراً',past:'played',pa:'عزف',em:'🎵'},
  {e:'award (v)',a:'يمنح جائزة',past:'awarded',pa:'منح',em:'🥇'},
  {e:'prefer (to)',a:'يفضّل (على)',past:'preferred',pa:'فضّل',em:'👍'},
  {e:'would rather',a:'يفضّل أن',em:'🤗'},
  {e:'dislike',a:'لا يحبّ',past:'disliked',pa:'لم يحبّ',em:'👎'},
  {e:'hate',a:'يكره',past:'hated',pa:'كره',em:'😠'},
  {e:"can't stand",a:'لا يطيق',em:'😖'},
  {e:'quit',a:'يترك / يتوقّف عن',past:'quit',pa:'ترك',em:'🛑'},
  // — أخرى —
  {e:'antique',a:'أثري / قديم',em:'🏺'},
  {e:'classical',a:'كلاسيكي',em:'🎼'},
  {e:'modern',a:'حديث',em:'🏙️'},
  {e:'humorous',a:'مضحك / فكاهي',em:'🤣'},
  {e:'serious',a:'جادّ / خطير',em:'😐'},
  {e:'scary',a:'مخيف',em:'👻'},
  {e:'kind',a:'لطيف',em:'🤗'},
  {e:'close (to)',a:'قريب (من)',em:'📍'},
  {e:'enough',a:'كافٍ / بما يكفي',em:'✅'},
  {e:'either',a:'أيّ منهما',em:'↔️'},
  {e:'neither',a:'ولا واحد منهما',em:'🚫'},
  {e:'rather than',a:'بدلاً من',em:'🔄'},
  {e:'likewise',a:'كذلك / بالمثل',em:'🟰'},
  {e:'furthermore',a:'علاوة على ذلك',em:'➕'},
],
l4:[
  // — الكمبيوتر —
  {e:'hardware',a:'العتاد (الأجهزة)',em:'🖥️'},
  {e:'software',a:'البرمجيات',em:'💿'},
  {e:'program',a:'برنامج',em:'📟'},
  {e:'component',a:'قطعة / مكوّن',em:'🧩'},
  {e:'monitor',a:'شاشة العرض',em:'🖥️'},
  {e:'screen',a:'شاشة',em:'📺'},
  {e:'keyboard',a:'لوحة المفاتيح',em:'⌨️'},
  {e:'mouse',a:'فأرة',em:'🖱️'},
  {e:'printer',a:'طابعة',em:'🖨️'},
  {e:'hard drive',a:'القرص الصلب',em:'💽'},
  {e:'data',a:'بيانات',em:'📊'},
  {e:'copy',a:'نسخة',em:'📄'},
  {e:'typewriter',a:'آلة كاتبة',em:'⌨️'},
  {e:'air conditioner',a:'مكيّف',em:'❄️'},
  {e:'installation (setup)',a:'تركيب',em:'🔧'},
  {e:'ability',a:'قدرة',em:'💪'},
  {e:'experience',a:'خبرة',em:'🧓'},
  // — أفعال —
  {e:'install',a:'يركّب / يثبّت',past:'installed',pa:'ركّب',em:'🔧'},
  {e:'assemble',a:'يجمّع (القطع)',past:'assembled',pa:'جمّع',em:'🧩'},
  {e:'put together',a:'يركّب / يجمّع',past:'put together',pa:'ركّب',em:'🛠️'},
  {e:'take apart',a:'يفكّك',past:'took apart',pa:'فكّك',em:'🪛'},
  {e:'adjust',a:'يضبط / يعدّل',past:'adjusted',pa:'ضبط',em:'🎚️'},
  {e:'figure out',a:'يحلّ / يكتشف',past:'figured out',pa:'حلّ',em:'🧠'},
  {e:'handle',a:'يتعامل مع / يتولّى',past:'handled',pa:'تعامل مع',em:'🤲'},
  {e:'organize',a:'ينظّم',past:'organized',pa:'نظّم',em:'🗂️'},
  {e:'print',a:'يطبع',past:'printed',pa:'طبع',em:'🖨️'},
  {e:'copy (v)',a:'ينسخ',past:'copied',pa:'نسخ',em:'📑'},
  {e:'enter',a:'يُدخل (بيانات)',past:'entered',pa:'أدخل',em:'⌨️'},
  {e:'load',a:'يحمّل',past:'loaded',pa:'حمّل',em:'⏳'},
  {e:'burn (a CD)',a:'ينسخ على قرص',past:'burned',pa:'نسخ',em:'💿'},
  {e:'replace',a:'يستبدل',past:'replaced',pa:'استبدل',em:'🔄'},
  {e:'shut down',a:'يُطفئ (الجهاز)',past:'shut down',pa:'أطفأ',em:'⏻'},
  {e:'shut off',a:'يُغلق / يُطفئ',past:'shut off',pa:'أغلق',em:'📴'},
  {e:'lend a hand',a:'يمدّ يد العون',past:'lent a hand',pa:'ساعد',em:'🤝'},
  {e:'be unable to',a:'غير قادر على',em:'🚫'},
  // — صفات —
  {e:'capable',a:'قادر / كفء',em:'💪'},
  {e:'incapable',a:'غير قادر',em:'🙅'},
  {e:'intelligent',a:'ذكي',em:'🧠'},
  {e:'smart',a:'ذكي',em:'🤓'},
  {e:'for example',a:'على سبيل المثال',em:'👉'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'It + be + adjective/noun + to-infinitive', ar:'It + be + صفة / اسم + to + الفعل',
    rule:'بدل ما نبدأ الجملة بفعل، نبدأ بـ It ثم be ثم صفة أو اسم ثم to + الفعل: It\'s expensive to take a taxi. · It\'s not a good idea to skip meals. وهي نفس معنى: Skipping meals is not a good idea.',
    parts:[
      {t:'It + is + صفة + to',d:'It is possible to get a new ID card.'},
      {t:'It + is + اسم + to',d:"It's a mistake to talk on a cell phone at the movies."},
      {t:'النفي والأزمنة',d:"It isn't healthy to skip meals. · It was exciting to go overseas last year."},
    ],
    check:{q:"It's difficult _______ overseas for the first time.",o:['to go','go','to going','will go'],a:0,en:'It + be + adj + to-infinitive',ar:'بعد الصفة: to + الفعل'},
    formula:[{t:'It',c:'s'},{t:'+',c:'p'},{t:'be (not)',c:'v'},{t:'+',c:'p'},{t:'adjective / noun + to + verb',c:'k'}],
    compare:[
      {c1:'Spending time with your children is important.',c2:"It's important to spend time with your children.",ar:'‑ing فاعل ↔ It … to'},
      {c1:"It's a good idea to …",c2:"It's not a good idea to …",ar:'إثبات ↔ نفي'},
    ],
    examples:[
      {s:"It will be interesting to meet Colonel Jones at tomorrow's reception.",tr:'سيكون من الممتع مقابلة العقيد جونز في حفل الغد.',ar:'It will be … to',ok:true},
      {s:"Usually it's a bad idea to skip meals because you eat more later.",tr:'عادة من الخطأ تفويت الوجبات لأنك تأكل أكثر لاحقاً.',ar:"it's a bad idea to",ok:true},
      {s:"It's hard learn a new language.",wrong:'hard learn',right:'hard to learn',tr:'بعد الصفة لازم to.',ok:false},
    ]
  },
  {
    title:"Why don't you … ? / Why not … ?", ar:"النصيحة والاقتراح: Why don't you + فعل؟ · Why not + فعل؟",
    rule:"نقدّم اقتراحاً أو نصيحة بسؤال: Why don't you / we + الفعل الأصلي؟ أو Why not + الفعل الأصلي مباشرة: I'm hungry. — Why don't you eat something? / Why not eat something?",
    parts:[
      {t:"Why don't you …?",d:"I have awful flu symptoms. — Why don't you go to the doctor?"},
      {t:"Why don't we …?",d:"We have a big test tomorrow. — Why don't we study together?"},
      {t:'Why not + فعل؟',d:"I can't find my dictionary. — Why not borrow mine?"},
    ],
    check:{q:'I have a bad headache. — Why not _______ an aspirin?',o:['take','to take','taking','you take'],a:0,en:'Why not + base verb',ar:'Why not + الفعل الأصلي'},
    formula:[{t:"Why don't you / we",c:'v'},{t:'·',c:'p'},{t:'Why not',c:'s'},{t:'+',c:'p'},{t:'base verb …?',c:'k'}],
    compare:[
      {c1:"Why don't you take up jogging?",c2:'Why not take up jogging?',ar:'نفس المعنى'},
      {c1:'Why not take a walk? ✓',c2:'Why not to take a walk? ✗',ar:'بدون to'},
    ],
    examples:[
      {s:"I think I work too hard. — Why don't you take a vacation?",tr:'أظنّ أني أعمل كثيراً. — لماذا لا تأخذ إجازة؟',ar:"Why don't you",ok:true},
      {s:"I don't like pizza. — Why not order something else?",tr:'لا أحبّ البيتزا. — لماذا لا تطلب شيئاً آخر؟',ar:'Why not',ok:true},
      {s:"I'm gaining too much weight. — Why not starting jogging?",wrong:'Why not starting',right:'Why not start',tr:'بعد Why not الفعل الأصلي.',ok:false},
    ]
  },
  {
    title:'had better (not)', ar:"النصيحة القويّة: had better (not) = 'd better",
    rule:"نستخدم had better + الفعل الأصلي لنصيحة قويّة، ومعناها أنّ شيئاً سيّئاً قد يحدث لو ما سوّيته: You'd better not forget your passport! وغالباً تأتي بعدها or + النتيجة السيّئة.",
    parts:[
      {t:"'d better + فعل",d:"You'd better get to class on time."},
      {t:"'d better not + فعل",d:"You'd better not be late."},
      {t:'… , or + نتيجة',d:"We'd better obey the rules, or we'll get in trouble."},
    ],
    check:{q:"If you skip today's class, you won't know the new words. → You'd better _______ today's class.",o:['not skip','not to skip','no skip',"don't skip"],a:0,en:"'d better not + base verb",ar:'better not + الفعل الأصلي'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:"had ('d) better (not)",c:'v'},{t:'+',c:'p'},{t:'base verb',c:'k'}],
    compare:[
      {c1:'You should see a doctor. (نصيحة)',c2:"You'd better see a doctor. (نصيحة قويّة/تحذير)",ar:'should ↔ had better'},
      {c1:"You'd better leave.",c2:"You'd better not leave.",ar:'إثبات ↔ نفي'},
    ],
    examples:[
      {s:'Mary had better take an aspirin, or her headache won\'t stop.',tr:'من الأفضل أن تأخذ ماري أسبرين وإلّا لن يتوقّف صداعها.',ar:'had better',ok:true},
      {s:"They'd better not drive on the ice, or they'll have an accident.",tr:'من الأفضل ألّا يقودوا على الجليد وإلّا سيحدث لهم حادث.',ar:"'d better not",ok:true},
      {s:"You had better to study tonight.",wrong:'better to study',right:'better study',tr:'بعد had better الفعل بدون to.',ok:false},
    ]
  },
  {
    title:'Past perfect (had + past participle)', ar:'الماضي التام: had + التصريف الثالث',
    rule:'نستخدمه لحدث تمّ قبل حدث آخر في الماضي: I had already eaten breakfast when class started. الحدث الأقدم بالماضي التام، والأحدث بالماضي البسيط. وكلمات تساعد: by the time · before · already · never … before.',
    parts:[
      {t:'had + V3',d:'By the time they got to the airport, their plane had already taken off.'},
      {t:'النفي',d:"Before I came to work, I hadn't watched the news."},
      {t:'السؤال',d:'Had Mark ever shot a weapon before he joined the army?'},
    ],
    check:{q:'By the time I found the right room, class _______.',o:['had started','starts','has started','is started'],a:0,en:'earlier past → had + V3',ar:'الحدث الأقدم → had + V3'},
    formula:[{t:'had (not)',c:'v'},{t:'+',c:'p'},{t:'past participle',c:'k'},{t:'·',c:'p'},{t:'+ simple past',c:'s'}],
    compare:[
      {c1:'The light had turned red (أولاً)',c2:'by the time I reached the intersection. (ثانياً)',ar:'الأقدم ↔ الأحدث'},
      {c1:'When I arrived, he left. (بعد وصولي)',c2:'When I arrived, he had left. (قبل وصولي)',ar:'فرق المعنى'},
    ],
    examples:[
      {s:'Danielle had lived in Paris for 12 years before she moved to Texas.',tr:'عاشت دانييل في باريس 12 سنة قبل أن تنتقل إلى تكساس.',ar:'had lived',ok:true},
      {s:'Harry had never marched before he joined the army.',tr:'لم يسبق لهاري أن سار عسكرياً قبل التحاقه بالجيش.',ar:'had never',ok:true},
      {s:'Steve had left the meeting before it ending.',wrong:'before it ending',right:'before it ended',tr:'الحدث الثاني بالماضي البسيط.',ok:false},
    ]
  }
],
l2:[
  {
    title:'Present passive (am/is/are + past participle)', ar:'المبني للمجهول في المضارع: am / is / are + التصريف الثالث',
    rule:'نستخدمه لما يكون المهمّ هو الفعل أو المفعول وليس من قام به: The general\'s letters are typed by the secretary. التركيب: is / are + V3 (+ by …). ويُستخدم للعادات والأمور المتكرّرة في الحاضر.',
    parts:[
      {t:'is / are + V3',d:'Flag officers are given special privileges.'},
      {t:'النفي',d:"Checks aren't cashed at the snack bar."},
      {t:'السؤال',d:'Is my brother invited to the barbecue?'},
    ],
    check:{q:'Most accidents _______ by bad drivers.',o:['are caused','caused','is caused','are cause'],a:0,en:'plural + are + V3',ar:'جمع → are + V3'},
    formula:[{t:'Object → Subject',c:'s'},{t:'+',c:'p'},{t:'am / is / are',c:'v'},{t:'+',c:'p'},{t:'past participle (+ by …)',c:'k'}],
    compare:[
      {c1:'Drill sergeants teach recruits how to salute. (معلوم)',c2:'Recruits are taught how to salute. (مجهول)',ar:'معلوم ↔ مجهول'},
      {c1:'The gym is cleaned at night.',c2:'The gates are closed at night.',ar:'is ↔ are'},
    ],
    examples:[
      {s:'Respect is earned by honorable behavior.',tr:'الاحترام يُكتسب بالسلوك المشرّف.',ar:'is earned',ok:true},
      {s:'Patients are seen by a doctor.',tr:'يُعاين المرضى من قِبل طبيب.',ar:'are seen',ok:true},
      {s:'Bread isn\'t make here.',wrong:"isn't make",right:"isn't made",tr:'في المجهول نستخدم التصريف الثالث.',ok:false},
    ]
  },
  {
    title:'have got to (obligation)', ar:"الإلزام: have / has got to = must ('ve got to / 's got to)",
    rule:"have got to + الفعل الأصلي تعني «لازم / يجب» مثل have to و must، وتُستخدم كثيراً في الكلام بالاختصار: I've got to go. · Jim's got to finish this assignment by tomorrow morning.",
    parts:[
      {t:"I / you / we / they + 've got to",d:"We've got to make some more coffee."},
      {t:"he / she / it + 's got to",d:"Linda's got to buy more milk at the store."},
      {t:'بدون اختصار',d:'Junior officers have got to salute senior officers.'},
    ],
    check:{q:'Jane _______ study.',o:['has got to','have got to','got to','has gotten'],a:0,en:'she → has got to',ar:'هي → has got to'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:"have / has ('ve / 's) got to",c:'v'},{t:'+',c:'p'},{t:'base verb',c:'k'}],
    compare:[
      {c1:'I have to pick up my records.',c2:"I've got to pick up my records.",ar:'نفس المعنى'},
      {c1:'Soldiers have got to …',c2:"Jack's got to …",ar:'have ↔ has'},
    ],
    examples:[
      {s:"You've got to go to work early tomorrow.",tr:'لازم تروح للعمل مبكراً غداً.',ar:"'ve got to",ok:true},
      {s:"PVT Cole's got to study so he can pass the test.",tr:'لازم الجندي كول يذاكر حتى ينجح.',ar:"'s got to",ok:true},
      {s:'Jack have got to report to the personnel office.',wrong:'Jack have got',right:"Jack has got / Jack's got",tr:'مع المفرد الغائب نستخدم has.',ok:false},
    ]
  },
  {
    title:'Past perfect progressive (had been + -ing)', ar:'الماضي التام المستمر: had been + فعل‑ing',
    rule:'نستخدمه لحدث كان مستمراً لفترة قبل حدث آخر في الماضي: He had been driving for ten years before he got a ticket. · Carl had been playing soccer for 30 minutes when he fell.',
    parts:[
      {t:'had been + ‑ing',d:'Before the bus arrived, Kim had been waiting at the bus stop for 20 minutes.'},
      {t:'النفي',d:"Gary hadn't been studying for very long before he took a break."},
      {t:'السؤال',d:'How long had you been running before you hurt your foot?'},
    ],
    check:{q:'Linda\'s eyes were red because she _______ earlier.',o:["'d been crying","'s been crying",'was cry','had crying'],a:0,en:'had been + -ing',ar:'had been + ‑ing'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'had (not) been',c:'v'},{t:'+',c:'p'},{t:'verb‑ing (+ before / when …)',c:'k'}],
    compare:[
      {c1:'I had worked on my car. (انتهى)',c2:'I had been working on my car for three days. (مدّة مستمرّة)',ar:'تام ↔ تام مستمر'},
      {c1:'She had been swimming,',c2:'so her hair was wet in class.',ar:'السبب ↔ النتيجة'},
    ],
    examples:[
      {s:'By the time the theater opened its doors, the people had been standing in line for a long time.',tr:'عندما فتح المسرح أبوابه كان الناس واقفين في الطابور منذ مدّة طويلة.',ar:'had been standing',ok:true},
      {s:"They'd been marching for hours before they took their first rest.",tr:'كانوا يسيرون لساعات قبل أن يأخذوا أوّل استراحة.',ar:"'d been marching",ok:true},
      {s:'Magda had been read her book for an hour.',wrong:'had been read',right:'had been reading',tr:'بعد had been يأتي الفعل بـ ‑ing.',ok:false},
    ]
  }
],
l3:[
  {
    title:'would rather (than)', ar:"التفضيل: would rather + فعل (than …) = 'd rather",
    rule:"would rather + الفعل الأصلي تعني «أفضّل أن»، ونقارن بـ than: I'd rather see a comedy than a drama. · Would you rather take the train than the bus? وللنفي: I'd rather not.",
    parts:[
      {t:"'d rather + فعل",d:"I'd rather watch the basketball game on TV."},
      {t:'… than …',d:'Paul would rather take the train than the bus.'},
      {t:'السؤال / النفي',d:"Would you rather go to the movies or watch TV? — I'd rather not."},
    ],
    check:{q:'Katie would rather _______ than walk.',o:['jog','jogging','to jog','jogged'],a:0,en:'would rather + base verb',ar:'would rather + الفعل الأصلي'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:"would ('d) rather (not)",c:'v'},{t:'+',c:'p'},{t:'base verb (+ than …)',c:'k'}],
    compare:[
      {c1:"I'd rather ski than swim.",c2:'I prefer skiing to swimming.',ar:'would rather ↔ prefer'},
      {c1:"I'd rather go. ✓",c2:"I'd rather to go. ✗",ar:'بدون to'},
    ],
    examples:[
      {s:'Some people would rather eat at a restaurant than at home.',tr:'بعض الناس يفضّلون الأكل في المطعم على البيت.',ar:'would rather … than',ok:true},
      {s:'We would rather go home than to the store.',tr:'نفضّل الذهاب للبيت على المتجر.',ar:'than',ok:true},
      {s:'Would he rather listening to music?',wrong:'rather listening',right:'rather listen',tr:'بعد would rather الفعل الأصلي.',ok:false},
    ]
  },
  {
    title:'prefer … to / rather than', ar:'التفضيل بـ prefer: prefer A to B · prefer to + فعل rather than + فعل',
    rule:'prefer + اسم/‑ing + to + اسم/‑ing: I prefer tea to coffee. · I prefer walking to driving. أو prefer + to + فعل + rather than + فعل أصلي: I prefer to swim rather than (to) run.',
    parts:[
      {t:'prefer + اسم + to',d:'Do you prefer the train to the bus?'},
      {t:'prefer + ‑ing + to + ‑ing',d:'I prefer swimming to jogging.'},
      {t:'prefer to + فعل + rather than',d:'The recruits prefer to march rather than run.'},
    ],
    check:{q:'I prefer drinking coffee _______ tea.',o:['to drinking','to drink','than drinking','rather to'],a:0,en:'-ing … to -ing',ar:'‑ing … to ‑ing'},
    formula:[{t:'prefer',c:'v'},{t:'+',c:'p'},{t:'noun / ‑ing',c:'s'},{t:'+',c:'p'},{t:'to + noun / ‑ing',c:'k'}],
    compare:[
      {c1:'I prefer walking to running.',c2:'I prefer to walk rather than run.',ar:'‑ing to ↔ to … rather than'},
      {c1:'Which do you prefer, the train or the bus?',c2:'I prefer the bus to the train.',ar:'سؤال ↔ جواب'},
    ],
    examples:[
      {s:'My mother prefers classical music to modern music.',tr:'أمّي تفضّل الموسيقى الكلاسيكية على الحديثة.',ar:'prefers … to',ok:true},
      {s:'Jim prefers to jog rather than swim.',tr:'جيم يفضّل الهرولة على السباحة.',ar:'prefers to … rather than',ok:true},
      {s:'I prefer walking than running.',wrong:'than running',right:'to running',tr:'مع prefer + ‑ing نستخدم to وليس than.',ok:false},
    ]
  },
  {
    title:'adjective / adverb + enough (+ to)', ar:'الكفاية: صفة / حال + enough (+ to + فعل)',
    rule:'enough تأتي بعد الصفة أو الحال: Is he old enough to join? · Paul didn\'t study enough to pass the test. · Mary speaks well enough to give a speech.',
    parts:[
      {t:'صفة + enough',d:"No thanks, I'm not hungry enough to eat yet."},
      {t:'حال + enough',d:'In rainy weather, people must drive cautiously enough to avoid an accident.'},
      {t:'فعل + enough',d:"Paul didn't study enough to pass the test."},
    ],
    check:{q:'Is the knife _______ to cut the meat?',o:['sharp enough','enough sharp','sharp too','enough sharply'],a:0,en:'adjective + enough',ar:'الصفة ثم enough'},
    formula:[{t:'adjective / adverb',c:'s'},{t:'+',c:'p'},{t:'enough',c:'v'},{t:'+',c:'p'},{t:'(to + verb)',c:'k'}],
    compare:[
      {c1:"She's old enough to drive. ✓",c2:"She's enough old to drive. ✗",ar:'enough بعد الصفة'},
      {c1:'The table isn\'t old enough to be an antique.',c2:"That movie isn't funny enough to make me laugh.",ar:'نفي'},
    ],
    examples:[
      {s:'Tom answered the questions quickly enough to finish the test early.',tr:'أجاب توم بسرعة كافية لينهي الاختبار مبكراً.',ar:'quickly enough',ok:true},
      {s:"It's pleasant enough outside to go on a picnic.",tr:'الجوّ لطيف بما يكفي للنزهة.',ar:'pleasant enough',ok:true},
      {s:"Mary isn't enough old to attend school.",wrong:'enough old',right:'old enough',tr:'enough تأتي بعد الصفة.',ok:false},
    ]
  }
],
l4:[
  {
    title:'be unable to', ar:'عدم القدرة: am / is / are / was / will be unable to + فعل',
    rule:"be unable to + الفعل الأصلي = لا يستطيع، وهي أرسمية من can't، وتنفع مع كلّ الأزمنة: We're unable to take your call right now. · She was unable to attend. · I've been unable to talk to him. · He'll be unable to come.",
    parts:[
      {t:'الحاضر',d:"Tom's in the hospital, so he's unable to go to the reception."},
      {t:'الماضي',d:'Sara was sick yesterday, so she was unable to attend the reception.'},
      {t:'المستقبل / التام',d:"He'll be unable to install the new hardware. · I've been unable to talk to him."},
    ],
    check:{q:'My brother didn\'t have a license last year. He _______ drive last year.',o:['was unable to','is unable to','unable to','was unable'],a:0,en:'past → was unable to',ar:'الماضي → was unable to'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'be (any tense) unable to',c:'v'},{t:'+',c:'p'},{t:'base verb',c:'k'}],
    compare:[
      {c1:"I can't fix it.",c2:"I'm unable to fix it. (رسمي)",ar:"can't ↔ be unable to"},
      {c1:"They were unable to …",c2:"They'll be unable to …",ar:'ماضٍ ↔ مستقبل'},
    ],
    examples:[
      {s:'I missed my appointment because I was unable to locate the doctor\'s office.',tr:'فاتني موعدي لأني لم أستطع إيجاد عيادة الطبيب.',ar:'was unable to',ok:true},
      {s:'The police have been unable to find the missing car.',tr:'لم تتمكّن الشرطة من العثور على السيّارة المفقودة.',ar:'have been unable to',ok:true},
      {s:'The baby is unable walk.',wrong:'unable walk',right:'unable to walk',tr:'لا بدّ من to بعد unable.',ok:false},
    ]
  },
  {
    title:'too much / too many', ar:'أكثر من اللازم: too much (غير معدود) · too many (معدود)',
    rule:'too much + اسم غير معدود: too much work, too much sugar, too much data. و too many + اسم جمع معدود: too many reports, too many cars, too many people. وكلاهما يعني «أكثر من اللازم» (معنى سلبي).',
    parts:[
      {t:'too much + غير معدود',d:'They have too much work. · Bobby ate too much ice cream.'},
      {t:'too many + جمع',d:'They have too many reports to write. · Betty has too many shoes.'},
      {t:'بعد الفعل',d:'It costs too much. · I talk too much.'},
    ],
    check:{q:'Are there _______ passengers in the taxi?',o:['too many','too much','too','many too'],a:0,en:'passengers (countable) → too many',ar:'معدود → too many'},
    formula:[{t:'too much',c:'v'},{t:'+',c:'p'},{t:'uncountable',c:'s'},{t:'·',c:'p'},{t:'too many + plural',c:'k'}],
    compare:[
      {c1:'too much information',c2:'too many monitors',ar:'غير معدود ↔ معدود'},
      {c1:'too much energy',c2:'too many actors',ar:'أمثلة'},
    ],
    examples:[
      {s:'Does the teacher give too much homework?',tr:'هل يعطي المعلّم واجبات أكثر من اللازم؟',ar:'too much',ok:true},
      {s:'The room looks crowded. There are too many pictures on the walls.',tr:'الغرفة مزدحمة، فيها صور كثيرة جداً.',ar:'too many',ok:true},
      {s:'San Antonio has had too many rain this year.',wrong:'too many rain',right:'too much rain',tr:'rain غير معدود → too much.',ok:false},
    ]
  },
  {
    title:'Verbs → nouns with -tion / -sion', ar:'تحويل الفعل إلى اسم بـ ‑tion / ‑sion',
    rule:'كثير من الأفعال تصير أسماء بإضافة ‑tion أو ‑sion مع تغيير بسيط في الإملاء: expect → expectation · invite → invitation · apply → application · satisfy → satisfaction · solve → solution · decide → decision · divide → division.',
    parts:[
      {t:'+ ation',d:'observe → observation · prepare → preparation · examine → examination'},
      {t:'تغيير في الإملاء',d:'apply → application · satisfy → satisfaction · repeat → repetition'},
      {t:'‑sion',d:'decide → decision · divide → division · confuse → confusion'},
    ],
    check:{q:'The problem had an easy _______.',o:['solution','solving','solved','solves'],a:0,en:'an + noun → solution',ar:'بعد an easy → اسم'},
    formula:[{t:'verb',c:'v'},{t:'+',c:'p'},{t:'‑tion / ‑sion',c:'k'},{t:'=',c:'p'},{t:'noun',c:'s'}],
    compare:[
      {c1:'The commander observed our training. (فعل)',c2:'He wrote an observation. (اسم)',ar:'فعل ↔ اسم'},
      {c1:'decide → decision',c2:'install → installation',ar:'‑sion ↔ ‑tion'},
    ],
    examples:[
      {s:'Tom filled out an application before he started his new job.',tr:'عبّأ توم طلباً قبل أن يبدأ عمله الجديد.',ar:'application',ok:true},
      {s:'The best decision I ever made was to join the military.',tr:'أفضل قرار اتّخذته هو الالتحاق بالجيش.',ar:'decision',ok:true},
      {s:'I get a lot of satisfy from learning English.',wrong:'satisfy',right:'satisfaction',tr:'بعد a lot of نحتاج اسماً.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WO — رتّب الجملة (word order)
// ═══════════════════════════════════════
const WO={
l1:[
  {words:["It's",'expensive','to','take','a','taxi'],ans:"It's expensive to take a taxi.",tr:'ركوب التاكسي مكلف.',ar:'It + be + to'},
  {words:["It's",'not','a','good','idea','to','skip','meals'],ans:"It's not a good idea to skip meals.",tr:'ليس من الجيّد تفويت الوجبات.',ar:'It + be + to'},
  {words:["You'd",'better','get','to','class','on','time'],ans:"You'd better get to class on time.",tr:'من الأفضل أن تصل للفصل في الوقت.',ar:'had better'},
  {words:["You'd",'better','not','be','late'],ans:"You'd better not be late.",tr:'من الأفضل ألّا تتأخّر.',ar:'had better not'},
  {words:['Why',"don't",'you','take','up','jogging'],ans:"Why don't you take up jogging?",tr:'لماذا لا تبدأ رياضة الهرولة؟',ar:"Why don't you"},
  {words:['Why','not','take','a','walk','during','your','break'],ans:'Why not take a walk during your break?',tr:'لماذا لا تتمشّى في استراحتك؟',ar:'Why not'},
  {words:['When','I','met','him','he','had','already','joined','our','class'],ans:'When I met him, he had already joined our class.',tr:'عندما قابلته كان قد انضمّ لفصلنا.',ar:'past perfect'},
],
l2:[
  {words:["The","general's",'letters','are','typed','by','the','secretary'],ans:"The general's letters are typed by the secretary.",tr:'رسائل الجنرال تطبعها السكرتيرة.',ar:'passive'},
  {words:['Flag','officers','are','given','special','privileges'],ans:'Flag officers are given special privileges.',tr:'يُمنح الضبّاط الكبار امتيازات خاصّة.',ar:'passive'},
  {words:['Jim','has','got','to','finish','this','assignment'],ans:'Jim has got to finish this assignment.',tr:'لازم جيم ينهي هذه المهمّة.',ar:'has got to'},
  {words:["I've",'got','to','pick','up','my','medical','records'],ans:"I've got to pick up my medical records.",tr:'لازم أستلم ملفّاتي الطبّية.',ar:"'ve got to"},
  {words:['He','had','been','driving','for','ten','years','before','he','got','a','ticket'],ans:'He had been driving for ten years before he got a ticket.',tr:'كان يقود منذ عشر سنوات قبل أن يأخذ مخالفة.',ar:'had been ‑ing'},
  {words:['How','long','had','you','been','running'],ans:'How long had you been running?',tr:'منذ متى كنت تركض؟',ar:'had been ‑ing'},
  {words:['Enlisted','personnel','salute','officers'],ans:'Enlisted personnel salute officers.',tr:'الأفراد يؤدّون التحيّة للضبّاط.',ar:'salute'},
],
l3:[
  {words:["I'd",'rather','see','a','comedy','than','a','drama'],ans:"I'd rather see a comedy than a drama.",tr:'أفضّل مشاهدة كوميديا على الدراما.',ar:'would rather … than'},
  {words:['Paul','would','rather','take','the','train','than','the','bus'],ans:'Paul would rather take the train than the bus.',tr:'بول يفضّل القطار على الحافلة.',ar:'would rather'},
  {words:['Would','Tom','rather','read','a','book','than','a','newspaper'],ans:'Would Tom rather read a book than a newspaper?',tr:'هل يفضّل توم قراءة كتاب على جريدة؟',ar:'Would … rather'},
  {words:['I','prefer','swimming','to','jogging'],ans:'I prefer swimming to jogging.',tr:'أفضّل السباحة على الهرولة.',ar:'prefer … to'},
  {words:['The','recruits','prefer','to','march','rather','than','run'],ans:'The recruits prefer to march rather than run.',tr:'المجنّدون يفضّلون السير على الركض.',ar:'prefer … rather than'},
  {words:['Is','he','old','enough','to','join'],ans:'Is he old enough to join?',tr:'هل عمره يكفي للالتحاق؟',ar:'enough'},
  {words:['Paul',"didn't",'study','enough','to','pass','the','test'],ans:"Paul didn't study enough to pass the test.",tr:'لم يذاكر بول بما يكفي لينجح.',ar:'enough'},
],
l4:[
  {words:["We're",'unable','to','take','your','call','right','now'],ans:"We're unable to take your call right now.",tr:'لا نستطيع الردّ على مكالمتك الآن.',ar:'be unable to'},
  {words:['Sara','was','unable','to','attend','the','reception'],ans:'Sara was unable to attend the reception.',tr:'لم تتمكّن سارة من حضور الحفل.',ar:'was unable to'},
  {words:['They','have','too','many','reports','to','write'],ans:'They have too many reports to write.',tr:'عندهم تقارير كثيرة جداً للكتابة.',ar:'too many'},
  {words:['They','have','too','much','work'],ans:'They have too much work.',tr:'عندهم عمل كثير جداً.',ar:'too much'},
  {words:['Our','secretary','will','make','the','cancellation'],ans:'Our secretary will make the cancellation.',tr:'سكرتيرتنا ستقوم بالإلغاء.',ar:'‑tion'},
  {words:['We','must','take','the','machine','apart'],ans:'We must take the machine apart.',tr:'يجب أن نفكّك الآلة.',ar:'take apart'},
  {words:['Can','you','lend','me','a','hand'],ans:'Can you lend me a hand?',tr:'هل تمدّ لي يد العون؟',ar:'lend a hand'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  // Exercise A — اختر الأفضل
  {q:"Amy likes to play basketball. She's going to _______ a match on Sunday.",o:['take part in','cut out','check out','look after'],a:0,en:'play a match → take part in',ar:'تشارك في',tr:'آيمي تحبّ كرة السلّة، ستشارك في مباراة الأحد.'},
  {q:"The train left the bus terminal three hours late. It's _______ that it'll arrive on time.",o:['doubtful','positive','proper','convenient'],a:0,en:'late → doubtful',ar:'مشكوك فيه',tr:'تأخّر القطار ثلاث ساعات، من المشكوك أن يصل في الوقت.'},
  {q:"Lori needs to lose weight. She's decided to _______ eating snacks.",o:['cut down on','take up','look after','try out'],a:0,en:'lose weight → cut down on',ar:'تقلّل من',tr:'لوري تحتاج تخسر وزناً، قرّرت تقلّل الوجبات الخفيفة.'},
  {q:"The Johnsons really enjoy swimming, so they're getting their own _______.",o:['pool','weights','sleep','lap'],a:0,en:'swimming → pool',ar:'مسبح',tr:'عائلة جونسون يحبّون السباحة، فسيبنون مسبحاً.'},
  {q:"The banks in this town are _______ on Sundays; they don't open again until Monday.",o:['closed','impossible','doubtful','proper'],a:0,en:"don't open → closed",ar:'مغلقة',tr:'البنوك مغلقة يوم الأحد.'},
  {q:"I took my friend's _______ and bought some new tires for my car.",o:['suggestion','energy','relaxation','equipment'],a:0,en:'took advice → suggestion',ar:'اقتراح',tr:'أخذت باقتراح صديقي واشتريت إطارات جديدة.'},
  {q:"I'm tired because I was awake all night. I need to get some _______.",o:['sleep','activity','health','equipment'],a:0,en:'tired → sleep',ar:'نوم',tr:'أنا متعب لأني سهرت، أحتاج للنوم.'},
  {q:'My sister will _______ my children while I go to the dentist.',o:['look after','check out','take up','cut out'],a:0,en:'take care of → look after',ar:'تعتني بـ',tr:'أختي ستعتني بأطفالي وأنا عند طبيب الأسنان.'},
  {q:"It's _______ to study for the book quiz.",o:['necessary','doubtful','active','closed'],a:0,en:'must study → necessary',ar:'ضروري',tr:'من الضروري المذاكرة لاختبار الكتاب.'},
  {q:'The lake _______ filled with water during the spring rains.',o:['gradually','properly','proudly','regularly'],a:0,en:'slowly → gradually',ar:'تدريجياً',tr:'امتلأت البحيرة تدريجياً بأمطار الربيع.'},
  {q:"The snack bar is downstairs. It's really _______.",o:['convenient','unnecessary','possible','doubtful'],a:0,en:'close by → convenient',ar:'مريح / قريب',tr:'المقصف في الطابق السفلي، مريح جداً.'},
  {q:'Harry needs to _______ three books from the library.',o:['check out','take part in','try out','cut down on'],a:0,en:'library → check out',ar:'يستعير',tr:'يحتاج هاري أن يستعير ثلاثة كتب.'},
  {q:'I take walks for _______.',o:['relaxation','suggestion','sleep','equipment'],a:0,en:'walks → relaxation',ar:'استرخاء',tr:'أتمشّى للاسترخاء.'},
  {q:'Ted got a new computer game for his birthday. Can we _______?',o:['try it out','take part in it','cut down on it','look after it'],a:0,en:'new game → try it out',ar:'نجرّبها',tr:'حصل تِد على لعبة جديدة، هل نجرّبها؟'},
  // Exercise B — الجواب المناسب
  {q:'Why am I so tired after I exercise? — You use a lot of _______.',o:['energy','lap','sleep','equipment'],a:0,en:'tired → energy',ar:'طاقة',tr:'لماذا أتعب بعد التمرين؟ تستهلك طاقة كبيرة.'},
  {q:'Is Helen an active person?',o:["Yes, she's always doing something.",'Yes, she must sign in.',"No, she's not going to the wedding.","No, she doesn't need a passport."],a:0,en:'active → always doing something',ar:'نشيطة',tr:'هل هيلين نشيطة؟ نعم، دائماً تعمل شيئاً.'},
  {q:"Can you run a mile in 3 minutes? — No, it's _______.",o:['impossible','convenient','necessary','possible'],a:0,en:'3 minutes → impossible',ar:'مستحيل',tr:'هل تركض ميلاً في 3 دقائق؟ لا، مستحيل.'},
  {q:'Does Sgt Smith always wear his PT uniform correctly? — Yes, he _______.',o:['dresses properly','plans all our activities','thinks about his health','exercises regularly'],a:0,en:'correctly → properly',ar:'بشكل صحيح',tr:'هل يلبس الرقيب سميث زيّه صحيحاً؟ نعم.'},
  {q:"Debbie always eats well and exercises regularly. What is she doing? — She's taking care of her _______.",o:['health','job','car','family'],a:0,en:'eat well, exercise → health',ar:'صحّتها',tr:'ديبي تأكل جيّداً وتتمرّن، تعتني بصحّتها.'},
  {q:'Did you skip Number 3? — No, I _______ it.',o:['answered','ate','felt','washed'],a:0,en:"didn't skip → answered",ar:'أجبته',tr:'هل تخطّيت السؤال 3؟ لا، أجبته.'},
  // Exercise E — الماضي التام
  {q:'The light _______ red by the time I reached the intersection.',o:['had turned','turned','has turned','turns'],a:0,en:'by the time → had + V3',ar:'by the time → الماضي التام',tr:'كانت الإشارة قد احمرّت عندما وصلت التقاطع.'},
  {q:"Before I came to work, I _______ the news, so I didn't see the big fire.",o:["hadn't watched","haven't watched","didn't watched","not watched"],a:0,en:"hadn't + V3",ar:"hadn't + V3",tr:'قبل أن آتي للعمل لم أكن شاهدت الأخبار.'},
  {q:'Danielle _______ in Paris for 12 years before she moved to Texas.',o:['had lived','has lived','lives','was live'],a:0,en:'earlier → had lived',ar:'الأقدم → had lived',tr:'عاشت دانييل 12 سنة في باريس قبل انتقالها.'},
  {q:'By the time the student finished the exercise, the teacher _______ explaining the next one.',o:['had already started','already starts','has already start','already starting'],a:0,en:'had already + V3',ar:'had already + V3',tr:'عندما أنهى الطالب التمرين كان المعلّم قد بدأ شرح التالي.'},
  {q:'Mike _______ at the grocery store for several years before he received his promotion.',o:['had worked','has worked','works','had work'],a:0,en:'had + V3',ar:'had + V3',tr:'عمل مايك في البقالة سنوات قبل ترقيته.'},
  // Exercise F — اختر الأفضل
  {q:'Steve had left the business meeting before it _______.',o:['ended','ends','ending','is ended'],a:0,en:'second event → simple past',ar:'الحدث الثاني → ماضٍ بسيط',tr:'غادر ستيف الاجتماع قبل أن ينتهي.'},
  {q:'A good way to lose weight is to _______ eating candy.',o:['cut down on','take part in','take it up','try out'],a:0,en:'lose weight → cut down on',ar:'تقلّل من',tr:'طريقة جيّدة لخسارة الوزن تقليل الحلوى.'},
  {q:'By the time I found the right room, class _______.',o:['had started','starts','has started','is started'],a:0,en:'by the time → had started',ar:'had started',tr:'عندما وجدت الغرفة كان الدرس قد بدأ.'},
  {q:'Harry _______ marched before he joined the army.',o:['had never','has never','will have','is never'],a:0,en:'before → had never',ar:'had never',tr:'لم يسبق لهاري السير العسكري قبل الجيش.'},
  {q:"I'm buying 12 apples. I might _______ buy 24 because I really like them.",o:['even','properly','gradually','regular'],a:0,en:'more → even',ar:'حتى',tr:'سأشتري 12 تفّاحة، وربما حتى 24.'},
  {q:"We don't need to make reservations for that restaurant. It's _______.",o:['unnecessary','impossible','necessary','proper'],a:0,en:"don't need → unnecessary",ar:'غير ضروري',tr:'لا نحتاج حجزاً، هذا غير ضروري.'},
  // Exercise G — It + be + to
  {q:"It will be interesting _______ Colonel Jones at tomorrow's reception.",o:['to meet','meet','to meeting','will meet'],a:0,en:'It + be + adj + to',ar:'to + الفعل',tr:'سيكون ممتعاً مقابلة العقيد جونز.'},
  {q:"Usually it's a bad idea _______ meals because you eat more later.",o:['to skip','skipped','skip','to skipping'],a:0,en:'a bad idea + to',ar:'to + الفعل',tr:'عادة من الخطأ تفويت الوجبات.'},
  {q:'_______ tiring to take that big test tomorrow.',o:["It'll be",'I am','You are','It has'],a:0,en:'It + be',ar:"It'll be",tr:'سيكون متعباً أداء الاختبار الكبير غداً.'},
  {q:"I think it's _______ to complete this course in five months.",o:['reasonable','reasonably','reasons','reason'],a:0,en:'be + adjective',ar:'بعد be صفة',tr:'أظنّ أنه معقول إنهاء الدورة في خمسة أشهر.'},
  {q:'_______ hard to learn a new language.',o:["It's",'Are you','It has',"There's"],a:0,en:"It's + adj + to",ar:"It's",tr:'تعلّم لغة جديدة صعب.'},
  {q:"It's difficult _______ overseas for the first time.",o:['to go','go','to going','will go'],a:0,en:'to + base verb',ar:'to + الفعل',tr:'صعب السفر للخارج أوّل مرّة.'},
],
l2:[
  // Exercise A — الجواب المناسب
  {q:'Are these regulations compulsory?',o:['Yes, all military personnel have got to observe the rules.','Yes, they should have responsibilities.','Yes, they have different ranks.','Yes, they live in barracks.'],a:0,en:'compulsory → have got to',ar:'إلزامية',tr:'هل هذه اللوائح إلزامية؟ نعم، الجميع ملزم.'},
  {q:"General Jackson has a brother who has the same rank, but he's in the navy. His brother's _______.",o:['an admiral','a general','a vice admiral','a commander'],a:0,en:'general (4 stars) = admiral (navy)',ar:'الرتبة نفسها في البحرية',tr:'أخو الجنرال بنفس الرتبة في البحرية: أدميرال.'},
  {q:"John will remain your friend in good times and bad times. John's _______ to his friends.",o:['loyal','convenient','closed','subordinate'],a:0,en:'always friend → loyal',ar:'وفيّ',tr:'جون وفيّ لأصدقائه.'},
  {q:"Only Lt Gen Smith can change Col Bell's order. Only he has the _______.",o:['authority','briefing','behavior','record'],a:0,en:'can change orders → authority',ar:'الصلاحية',tr:'فقط الفريق سميث يملك الصلاحية.'},
  // Exercise B — اختر الأفضل
  {q:'A US Army officer who wears four stars on his uniform is _______.',o:['a general','a vice admiral','a lieutenant','a major'],a:0,en:'four stars (army) → general',ar:'جنرال',tr:'ضابط الجيش بأربع نجوم: جنرال.'},
  {q:'How did the children _______ in school today?',o:['behave','render','honor','salute'],a:0,en:'children in school → behave',ar:'يتصرّفون',tr:'كيف تصرّف الأطفال في المدرسة اليوم؟'},
  {q:"The admiral was proud of the sailors' _______ during the emergency.",o:['behavior','custom','privilege','seniority'],a:0,en:'proud of actions → behavior',ar:'سلوك',tr:'فخر الأدميرال بسلوك البحّارة.'},
  {q:'Receiving an award from the base commander is a great _______.',o:['honor','custom','behavior','regulation'],a:0,en:'award → honor',ar:'شرف',tr:'تلقّي جائزة من القائد شرف كبير.'},
  {q:'An army post is a military _______.',o:['installation','salute','privilege','courtesy'],a:0,en:'post → installation',ar:'منشأة',tr:'الموقع العسكري منشأة عسكرية.'},
  {q:'An admiral is _______ to a captain.',o:['senior','junior','subordinate','loyal'],a:0,en:'higher rank → senior',ar:'أعلى رتبة',tr:'الأدميرال أعلى رتبة من النقيب البحري.'},
  {q:"It's a _______ for a man to open the door for a woman.",o:['courtesy','right','regulation','seniority'],a:0,en:'polite act → courtesy',ar:'لباقة',tr:'من اللباقة أن يفتح الرجل الباب للمرأة.'},
  {q:'People who have a _______ of duty always try to do their job well.',o:['sense','custom','seniority','salute'],a:0,en:'sense of duty',ar:'حسّ الواجب',tr:'أصحاب حسّ الواجب يتقنون عملهم.'},
  {q:'Each year on July 4th, Americans _______ the "birthday" of the United States.',o:['observe','render','behave','salute'],a:0,en:'celebrate → observe',ar:'يحتفلون',tr:'يحتفل الأمريكيون بذكرى استقلالهم في 4 يوليو.'},
  {q:'An O-9 in the US Navy is _______.',o:['a vice admiral','a rear admiral','an admiral','a captain'],a:0,en:'O-9 navy → vice admiral',ar:'نائب أدميرال',tr:'O-9 في البحرية: نائب أدميرال.'},
  {q:'Most accidents _______ by bad drivers.',o:['are caused','caused','is caused','are cause'],a:0,en:'plural passive → are caused',ar:'are + V3',tr:'معظم الحوادث يسبّبها السائقون السيّئون.'},
  {q:'Jane _______ study.',o:['has got to','got to','has gotten','have got to'],a:0,en:'she → has got to',ar:'has got to',tr:'لازم جين تذاكر.'},
  {q:'My mother is against the idea of a mall near our farm. She _______ it.',o:["doesn't like",'likes',"doesn't think about",'wants'],a:0,en:"against → doesn't like",ar:'لا تحبّه',tr:'أمّي ضدّ فكرة السوق، لا تحبّها.'},
  {q:'My friends and I study most days after class. We _______ study after class.',o:['usually','seldom','sometimes','never'],a:0,en:'most days → usually',ar:'عادةً',tr:'ندرس معظم الأيام، أي عادةً.'},
  // Exercise C — الماضي التام المستمر
  {q:'I _______ on my car for three days before I could start it.',o:['had been working','have been working','had work','was been working'],a:0,en:'had been + -ing',ar:'had been + ‑ing',tr:'كنت أصلح سيّارتي ثلاثة أيام قبل أن تشتغل.'},
  {q:'Bob _______ dinner when the meat caught on fire.',o:['had been preparing','has been preparing','had prepare','is preparing'],a:0,en:'had been + -ing',ar:'had been + ‑ing',tr:'كان بوب يحضّر العشاء عندما اشتعل اللحم.'},
  {q:'Before the bus arrived, Kim _______ at the bus stop for 20 minutes.',o:['had been waiting','has been waiting','had waiting','was been waiting'],a:0,en:'had been + -ing',ar:'had been + ‑ing',tr:'كانت كيم تنتظر 20 دقيقة قبل وصول الحافلة.'},
  {q:'Magda _______ her book for an hour before she fell asleep.',o:['had been reading','had been read','has reading','had reading'],a:0,en:'had been + -ing',ar:'had been + ‑ing',tr:'كانت ماغدا تقرأ ساعة قبل أن تنام.'},
  // Exercise D — have got to
  {q:'Linda _______ buy more milk at the store.',o:["'s got to","'ve got to",'got','have got'],a:0,en:"she → 's got to",ar:"هي → 's got to",tr:'لازم ليندا تشتري حليباً.'},
  {q:'Junior officers _______ salute senior officers.',o:['have got to','has got to','got','having got to'],a:0,en:'plural → have got to',ar:'جمع → have got to',tr:'يجب على الضبّاط الأدنى تحيّة الأعلى رتبة.'},
  {q:'We _______ stop eating a lot of ice cream.',o:["'ve got to","'s got to",'got to have','has got'],a:0,en:"we → 've got to",ar:"نحن → 've got to",tr:'لازم نوقف أكل الآيسكريم الكثير.'},
  // Exercise G/H — المبني للمجهول
  {q:'Active or passive? "Gifts are given at weddings."',o:['passive','active'],a:0,en:'are + V3 → passive',ar:'مبني للمجهول',tr:'الهدايا تُعطى في الأعراس.'},
  {q:'Active or passive? "The general gives the orders."',o:['active','passive'],a:0,en:'subject does action → active',ar:'مبني للمعلوم',tr:'الجنرال يعطي الأوامر.'},
  {q:'Bread _______ here. We only sell cakes.',o:["isn't made","isn't make","doesn't made","not made"],a:0,en:"isn't + V3",ar:"isn't + V3",tr:'الخبز لا يُصنع هنا.'},
  {q:'The equipment _______ by everyone.',o:['is used','are used','is use','uses'],a:0,en:'singular → is used',ar:'is + V3',tr:'المعدّات يستخدمها الجميع.'},
  {q:"Usually the general's visit _______ with a ceremony.",o:['is honored','are honored','honors','is honor'],a:0,en:'is + V3',ar:'is + V3',tr:'عادة تُكرّم زيارة الجنرال بحفل.'},
  {q:'_______ my wife allowed to enter the base?',o:['Is','Are','Does','Has'],a:0,en:'Is + subject + V3',ar:'سؤال المجهول',tr:'هل يُسمح لزوجتي بدخول القاعدة؟'},
  {q:'Exams _______ at the clinic on Mondays.',o:["aren't given","isn't given","aren't give","don't given"],a:0,en:"plural → aren't + V3",ar:"aren't + V3",tr:'لا تُجرى الفحوصات في العيادة أيام الإثنين.'},
  // Exercise I — الجواب المناسب
  {q:'Does Mike have the most seniority?',o:["Yes. He's worked here the longest.",'Of course.','Your boss.','Free medical care.'],a:0,en:'seniority → longest',ar:'الأقدم',tr:'هل مايك الأقدم؟ نعم، عمل هنا أطول مدّة.'},
  {q:'Do NCOs render a salute to commissioned officers?',o:['Of course.','Your boss.','Free medical care.',"He's worked here the longest."],a:0,en:'salute officers → of course',ar:'بالتأكيد',tr:'هل يؤدّي ضبّاط الصفّ التحيّة للضبّاط؟ بالتأكيد.'},
  {q:"I'm against the new regulation. When can I talk to the colonel?",o:['First, talk to your chain of command.','Free medical care.','Of course.',"He's worked here the longest."],a:0,en:'chain of command',ar:'التسلسل القيادي',tr:'أنا ضدّ اللائحة. تكلّم أولاً مع تسلسلك القيادي.'},
  {q:'Which military privilege do you appreciate the most?',o:['Free medical care.','Your boss.','Of course.','Your chain of command.'],a:0,en:'privilege → medical care',ar:'رعاية طبّية مجانية',tr:'أيّ امتياز تقدّره أكثر؟ الرعاية الطبّية المجانية.'},
  {q:'Who has the authority to recommend me for a promotion?',o:['Your boss.','Free medical care.','Of course.',"He's worked here the longest."],a:0,en:'authority → boss',ar:'مديرك',tr:'من يملك صلاحية ترشيحي للترقية؟ مديرك.'},
],
l3:[
  // Exercise A — اختر الأفضل
  {q:"We bought tickets for Friday's show at the _______.",o:['theater','row','seat','stage'],a:0,en:'show → theater',ar:'مسرح',tr:'اشترينا تذاكر عرض الجمعة في المسرح.'},
  {q:"I want to go to the eight o'clock _______.",o:['performance','preference','actress','humor'],a:0,en:'show time → performance',ar:'عرض',tr:'أريد حضور عرض الساعة الثامنة.'},
  {q:'The city _______ has about 80 _______.',o:['orchestra, musicians','instrument, ballets','musical, plays','actor, rows'],a:0,en:'orchestra → musicians',ar:'أوركسترا وموسيقيون',tr:'أوركسترا المدينة فيها 80 موسيقياً.'},
  {q:"I don't think any of Bob's stories are funny. I don't find any _______ in them.",o:['humor','stage','opera','talent'],a:0,en:'funny → humor',ar:'فكاهة',tr:'لا أجد أيّ فكاهة في قصص بوب.'},
  {q:"We're going to a country music _______.",o:['concert','row','stage','actor'],a:0,en:'music → concert',ar:'حفلة موسيقية',tr:'سنذهب لحفلة موسيقى ريفية.'},
  {q:'Does Linda _______ the piano?',o:['play','act','render','behave'],a:0,en:'piano → play',ar:'تعزف',tr:'هل تعزف ليندا البيانو؟'},
  {q:'My mother prefers _______ music to modern music.',o:['classical','antique','scary','humorous'],a:0,en:'opposite of modern → classical',ar:'كلاسيكية',tr:'أمّي تفضّل الموسيقى الكلاسيكية على الحديثة.'},
  {q:"Thanks for giving me a ride to work. You're very _______.",o:['kind','antique','classical','comfortable'],a:0,en:'helpful → kind',ar:'لطيف',tr:'شكراً لتوصيلي، أنت لطيف جداً.'},
  {q:'Let\'s sit in the first _______. I want to see and hear the actors better.',o:['row','apartment','musical','stage'],a:0,en:'first row',ar:'الصفّ الأوّل',tr:'لنجلس في الصفّ الأوّل.'},
  {q:'Which play do you want to see, Little Bob or My Friend Manfred? — Tom: _______ play is fine with me.',o:['Either','Usual','Both','All'],a:0,en:'one of two → either',ar:'أيّ منهما',tr:'أيّ مسرحية منهما تناسبني.'},
  {q:"Betty can sing and dance. She also plays the guitar. She's a very _______ person.",o:['musical','serious','scary','antique'],a:0,en:'sing, guitar → musical',ar:'موسيقية',tr:'بيتي شخصية موسيقية.'},
  {q:'The armed forces use many _______ of weapons.',o:['types','weights','screens','rows'],a:0,en:'kinds → types',ar:'أنواع',tr:'تستخدم القوّات المسلّحة أنواعاً كثيرة من الأسلحة.'},
  // Exercise B — الجواب المناسب
  {q:'Is Bob a serious person? — Yes, he _______.',o:['rarely laughs','likes funny stories','has many friends','often enjoys himself'],a:0,en:'serious → rarely laughs',ar:'نادراً يضحك',tr:'هل بوب جادّ؟ نعم، نادراً ما يضحك.'},
  {q:'Does Jack have the ability to sing? — Yes, he _______.',o:['does it well','failed once','never started','believes you'],a:0,en:'ability → does it well',ar:'يجيده',tr:'هل يستطيع جاك الغناء؟ نعم، يجيده.'},
  {q:"Is your friend performing tonight? — Yes, Jane's _______.",o:['in the play','sick','asleep','by the bookcase'],a:0,en:'performing → in the play',ar:'في المسرحية',tr:'هل صديقتك تمثّل الليلة؟ نعم، هي في المسرحية.'},
  {q:'Is the hotel close to the airport? — No, you have to _______.',o:['drive','walk','turn','stop'],a:0,en:'not close → drive',ar:'تقود',tr:'هل الفندق قريب من المطار؟ لا، تحتاج سيّارة.'},
  {q:"Is the new movie a comedy? — Yes, it's very _______.",o:['funny','sad','late','long'],a:0,en:'comedy → funny',ar:'مضحك',tr:'هل الفيلم كوميدي؟ نعم، مضحك جداً.'},
  {q:'I love antique things. Do you? — Yes, I like _______ things, too.',o:['old','dark','cheap','large'],a:0,en:'antique = old',ar:'قديمة',tr:'أحبّ الأشياء الأثرية. وأنا أحبّ القديمة أيضاً.'},
  // Exercise C — enough
  {q:'Tom answered the questions quickly enough _______.',o:['to finish the test early.','to cut the meat.','to be an antique.','to make me laugh.'],a:0,en:'quickly → finish early',ar:'لينهي مبكراً',tr:'أجاب توم بسرعة كافية لينهي الاختبار مبكراً.'},
  {q:"It's pleasant enough outside _______.",o:['to go on a picnic.','to cut the meat?','to be an antique.','to hear the music?'],a:0,en:'pleasant → picnic',ar:'للنزهة',tr:'الجوّ لطيف بما يكفي للنزهة.'},
  {q:'Is the knife sharp enough _______',o:['to cut the meat?','to go on a picnic.','to make me laugh.','to eat lunch now?'],a:0,en:'sharp → cut',ar:'ليقطع',tr:'هل السكّين حادّة بما يكفي لتقطع اللحم؟'},
  {q:'Are you hungry enough _______',o:['to eat lunch now?','to cut the meat?','to be an antique.','to hear the music?'],a:0,en:'hungry → eat',ar:'لتأكل',tr:'هل أنت جائع بما يكفي لتتغدّى الآن؟'},
  {q:"That movie isn't funny enough _______.",o:['to make me laugh.','to eat lunch now?','to cut the meat?','to stay in shape?'],a:0,en:'funny → laugh',ar:'ليضحكني',tr:'الفيلم ليس مضحكاً بما يكفي ليضحكني.'},
  {q:'Is the volume turned up high enough _______',o:['to hear the music?','to be an antique.','to go on a picnic.','to cut the meat?'],a:0,en:'volume → hear',ar:'لتسمع',tr:'هل الصوت عالٍ بما يكفي لسماع الموسيقى؟'},
  {q:"The table isn't old enough _______.",o:['to be an antique.','to make me laugh.','to hear the music?','to eat lunch now?'],a:0,en:'old → antique',ar:'لتكون أثرية',tr:'الطاولة ليست قديمة بما يكفي لتكون أثرية.'},
  {q:'Do you exercise regularly enough _______',o:['to stay in shape?','to be an antique.','to cut the meat?','to make me laugh.'],a:0,en:'exercise → stay in shape',ar:'لتبقى لائقاً',tr:'هل تتمرّن بانتظام كافٍ لتبقى لائقاً؟'},
  // Exercise E — would rather
  {q:'Choose the correct sentence. (Paul / train / bus)',o:['Paul would rather take the train than the bus.','Paul would rather than take the train the bus.','Paul rather would take the train than the bus.','Paul would take rather the train than the bus.'],a:0,en:'would rather + verb + than',ar:'would rather … than',tr:'بول يفضّل القطار على الحافلة.'},
  {q:'Choose the correct question. (SGT Miller / tennis / soccer)',o:['Would SGT Miller rather play tennis than soccer?','Would rather SGT Miller play tennis than soccer?','SGT Miller would rather play tennis than soccer?','Would SGT Miller play rather tennis than soccer?'],a:0,en:'Would + subject + rather',ar:'Would + الفاعل + rather',tr:'هل يفضّل الرقيب ميلر التنس على الكرة؟'},
  // Exercise F — prefer / would rather
  {q:'Jim prefers to jog _______.',o:['rather than swim','to swim','than swimming','than going'],a:0,en:'prefer to + verb + rather than',ar:'prefer to … rather than',tr:'جيم يفضّل الهرولة على السباحة.'},
  {q:'Would he _______?',o:['rather listen to music','rather listening to music','rather than listen to music','rather to listen to music'],a:0,en:'would rather + base verb',ar:'would rather + الفعل',tr:'هل يفضّل الاستماع للموسيقى؟'},
  {q:'We would rather go home _______ to the store.',o:['than','rather','to','that'],a:0,en:'would rather … than',ar:'than',tr:'نفضّل البيت على المتجر.'},
  {q:'Which city would Mark _______ visit?',o:['rather','prefers','rather than','prefer to'],a:0,en:'would rather',ar:'would rather',tr:'أيّ مدينة يفضّل مارك زيارتها؟'},
  {q:'The baby _______ juice to milk.',o:['prefers','would rather','prefer','rather'],a:0,en:'prefers A to B',ar:'prefers … to',tr:'الطفل يفضّل العصير على الحليب.'},
  {q:'I prefer drinking coffee _______ tea.',o:['to drinking','to drink','rather to','than drink'],a:0,en:'-ing to -ing',ar:'‑ing to ‑ing',tr:'أفضّل شرب القهوة على الشاي.'},
  // Exercise G — الجواب المناسب
  {q:'When did you stop smoking?',o:['I quit six months ago.','He went to a drama school.',"She's a famous actress.",'Because it has stories that are very humorous.'],a:0,en:'stop → quit',ar:'تركت',tr:'متى تركت التدخين؟ قبل ستّة أشهر.'},
  {q:'Where did Bob go to college?',o:['He went to a drama school. He wants to be an actor.','I quit six months ago.',"She's a famous actress.",'Because it has humorous stories.'],a:0,en:'college → drama school',ar:'مدرسة دراما',tr:'أين درس بوب؟ في مدرسة دراما.'},
  {q:'Why did you buy that book?',o:['Because it has stories that are very humorous.','I quit six months ago.','He went to a drama school.',"She's a famous actress."],a:0,en:'why → because',ar:'لأنّ',tr:'لماذا اشتريت الكتاب؟ لأنّ قصصه مضحكة.'},
  {q:"Who's Anita Long?",o:["She's a famous actress.",'I quit six months ago.','He went to a drama school.','Because it has humorous stories.'],a:0,en:'who → actress',ar:'ممثّلة مشهورة',tr:'من أنيتا لونغ؟ ممثّلة مشهورة.'},
],
l4:[
  // Exercise A — الجواب المناسب
  {q:'Jerry just bought new software for his computer. What must he do next? — He must _______ it.',o:['install','shut','handle','take up'],a:0,en:'software → install',ar:'يثبّته',tr:'اشترى جيري برنامجاً، يجب أن يثبّته.'},
  {q:'Can you please help me carry these boxes? — Certainly, I can _______.',o:['lend a hand','take a chance','help myself','take advantage of it'],a:0,en:'help → lend a hand',ar:'أساعد',tr:'هل تساعدني بحمل الصناديق؟ بالتأكيد.'},
  {q:"Paul needs your report. Can you give it to him? — Yes, I'll give him a _______.",o:['copy','monitor','printer','computer'],a:0,en:'report → copy',ar:'نسخة',tr:'بول يحتاج تقريرك. سأعطيه نسخة.'},
  {q:'Will Captain Adams be a good boss? — Yes, I think he has a lot of _______ for the job.',o:['experience','hardware','copy','tools'],a:0,en:'good boss → experience',ar:'خبرة',tr:'هل سيكون النقيب آدامز مديراً جيّداً؟ لديه خبرة.'},
  {q:'Can you turn on the air conditioner? — Sure, _______.',o:["it's hot in here",'play the violin',"he's a junior officer","I'm feeling cold"],a:0,en:'AC → hot',ar:'الجوّ حارّ',tr:'هل تشغّل المكيّف؟ أكيد، الجوّ حارّ.'},
  {q:'Did you shut down the computer? — Yes, I _______.',o:['turned it off','shampooed my hair','studied at the library','assembled it'],a:0,en:'shut down = turn off',ar:'أطفأته',tr:'هل أطفأت الكمبيوتر؟ نعم.'},
  // Exercise B — اختر الأفضل
  {q:'The _______ of computers and typewriters are similar.',o:['keyboards','batteries','screens','loyalty'],a:0,en:'both have keys → keyboards',ar:'لوحات المفاتيح',tr:'لوحات مفاتيح الكمبيوتر والآلة الكاتبة متشابهة.'},
  {q:'Which two words are synonyms? (computers)',o:['data, information','ability, health','install, give','mouse, copy'],a:0,en:'data = information',ar:'بيانات = معلومات',tr:'أيّ كلمتين مترادفتان؟'},
  {q:'We must _______ the machine to find the problem.',o:['take apart','take up','cut down on','cut out'],a:0,en:'find problem → take apart',ar:'نفكّك',tr:'يجب أن نفكّك الآلة لنجد المشكلة.'},
  {q:"We need to _______ the volume on the radio. It's too loud.",o:['adjust','handle','observe','play'],a:0,en:'too loud → adjust',ar:'نضبط',tr:'نحتاج ضبط صوت الراديو، عالٍ جداً.'},
  {q:'Which two words are antonyms?',o:['capable, incapable','handle, operate','stop, cut out','smart, intelligent'],a:0,en:'capable ↔ incapable',ar:'قادر ↔ غير قادر',tr:'أيّ كلمتين متضادّتان؟'},
  {q:'My boss needs a copy of my report, so I need to _______ another one.',o:['print','organize','install','replace'],a:0,en:'copy → print',ar:'أطبع',tr:'مديري يحتاج نسخة، سأطبع واحدة أخرى.'},
  {q:'Cindy: Do you think Mike can help me with my math homework? Linda: Yes, he can _______ difficult math problems.',o:['figure out','burn','load','skip'],a:0,en:'solve → figure out',ar:'يحلّ',tr:'نعم، يستطيع حلّ المسائل الصعبة.'},
  {q:"Mary: My computer doesn't work very well. Bob: You may need to replace the _______.",o:['hardware','air conditioner','installation','stage'],a:0,en:'computer → hardware',ar:'القطع',tr:'قد تحتاجين لاستبدال قطع الجهاز.'},
  {q:'Which words are synonyms? (assemble)',o:['put together, assemble','jog, rest','gradually, quickly','closed, open'],a:0,en:'put together = assemble',ar:'يركّب = يجمّع',tr:'أيّ كلمتين مترادفتان؟'},
  {q:'Kate: How many schedules did you _______ to hand out? Carl: Twenty.',o:['print','install','skip','perform'],a:0,en:'schedules → print',ar:'تطبع',tr:'كم جدولاً طبعت للتوزيع؟ عشرين.'},
  {q:"Paul's job is to _______ numbers into a computer.",o:['enter','award','burn','turn'],a:0,en:'into a computer → enter',ar:'يُدخل',tr:'وظيفة بول إدخال الأرقام في الكمبيوتر.'},
  {q:'Col Smith is a very good commander. He can _______ any problem.',o:['handle','assemble','observe','replace'],a:0,en:'problem → handle',ar:'يتعامل مع',tr:'العقيد سميث قائد ممتاز، يتعامل مع أيّ مشكلة.'},
  // Exercise C — be unable to
  {q:"Tom's in the hospital, so he _______ go to the reception tonight.",o:["'s unable to",'was unable','unable to',"'s unable"],a:0,en:"now → 's unable to",ar:'الحاضر',tr:'توم في المستشفى، لا يستطيع حضور الحفل.'},
  {q:'Sara was sick yesterday, so she _______ the reception.',o:['was unable to attend','is unable to attend','was unable attend','unable to attended'],a:0,en:'past → was unable to',ar:'الماضي',tr:'كانت سارة مريضة فلم تحضر.'},
  {q:"I've been calling the doctor all morning, but I _______ talk to him.",o:["'ve been unable to","'m unable","was unable",'unable to'],a:0,en:"present perfect → 've been unable to",ar:'التامّ',tr:'أتّصل بالطبيب منذ الصباح ولم أتمكّن من محادثته.'},
  {q:"Dave doesn't know a lot about computers. He _______ install the new hardware tomorrow.",o:["'ll be unable to","was unable to","'s been unable",'unable'],a:0,en:"tomorrow → 'll be unable to",ar:'المستقبل',tr:'لن يستطيع ديف تركيب القطع غداً.'},
  {q:"The problem is too difficult. I'm unable to _______.",o:['figure it out','figure out it','figuring it out','figured it out'],a:0,en:'unable to + base verb',ar:'unable to + الفعل',tr:'المسألة صعبة جداً، لا أستطيع حلّها.'},
  // Exercise E — ‑tion / ‑sion
  {q:'My grandfather has a wonderful _______ of international postage stamps.',o:['collection','collecting','collector','collects'],a:0,en:'a + noun → collection',ar:'مجموعة',tr:'جدّي عنده مجموعة رائعة من الطوابع.'},
  {q:'The trainee went to sick call for a physical _______.',o:['examination','examines','examiner','examined'],a:0,en:'physical examination',ar:'فحص',tr:'ذهب المتدرّب للعيادة لفحص بدني.'},
  {q:'What is your _______?',o:['profession','professional','professionally','professors'],a:0,en:'your + noun → profession',ar:'مهنتك',tr:'ما مهنتك؟'},
  {q:"I didn't understand what to do. I need to read the _______ carefully again.",o:['instructions','instructor','instructing','instructed'],a:0,en:'read the → instructions',ar:'التعليمات',tr:'لم أفهم، أحتاج قراءة التعليمات مجدّداً.'},
  {q:"The hospital's new _______ allows the doctors to help more people.",o:['addition','add','added','adding'],a:0,en:'new + noun → addition',ar:'إضافة',tr:'الجناح الجديد يتيح للأطبّاء مساعدة المزيد.'},
  // Exercise F — too much / too many
  {q:'Does the teacher give _______ homework?',o:['too much','too many','too','many'],a:0,en:'homework (uncountable)',ar:'غير معدود → too much',tr:'هل يعطي المعلّم واجبات كثيرة جداً؟'},
  {q:'Has the child eaten _______ candy?',o:['too much','too many','to much','much too'],a:0,en:'candy (uncountable)',ar:'غير معدود',tr:'هل أكل الطفل حلوى كثيرة جداً؟'},
  {q:'Does John put _______ sugar in his tea?',o:['too much','too many','to many','much'],a:0,en:'sugar (uncountable)',ar:'غير معدود',tr:'هل يضع جون سكّراً كثيراً في شايه؟'},
  {q:"I'm always tired at night. Have I been jogging _______ miles?",o:['too many','too much','to much','much'],a:0,en:'miles (countable)',ar:'معدود → too many',tr:'هل أهرول أميالاً كثيرة جداً؟'},
  {q:'Does Betty have _______ shoes in her closet?',o:['too many','too much','much','to many'],a:0,en:'shoes (countable)',ar:'معدود',tr:'هل عند بيتي أحذية كثيرة جداً؟'},
  {q:'Am I sending _______ e-mails to my friends?',o:['too many','too much','to much','much too'],a:0,en:'e-mails (countable)',ar:'معدود',tr:'هل أرسل رسائل كثيرة جداً لأصدقائي؟'},
]
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  // — Lesson 5 · Exercise A —
  {q:"It's very hot in this room. Please turn on the _______.",o:['screen','monitor','air conditioner'],a:2,en:'hot → air conditioner',ar:'مكيّف',tr:'الغرفة حارّة، شغّل المكيّف.'},
  {q:'The new TV comedy will make you _______.',o:['cry','laugh','yell'],a:1,en:'comedy → laugh',ar:'تضحك',tr:'المسلسل الكوميدي سيضحكك.'},
  {q:'People use a lot of _______ when they are exercising.',o:['energy','sleep','equipment'],a:0,en:'exercise → energy',ar:'طاقة',tr:'يستهلك الناس طاقة كبيرة في التمرين.'},
  {q:"My grandmother can't _______ loud music.",o:['stand','prefer','perform'],a:0,en:"can't stand",ar:'لا تطيق',tr:'جدّتي لا تطيق الموسيقى العالية.'},
  {q:'The teacher was pleased because her students behaved very _______.',o:['early','fast','well'],a:2,en:'behave well',ar:'تصرّفوا جيّداً',tr:'سُرّت المعلّمة لأنّ طلابها تصرّفوا جيّداً.'},
  {q:'Babies learn to walk _______.',o:['evenly','gradually','possibly'],a:1,en:'little by little → gradually',ar:'تدريجياً',tr:'يتعلّم الأطفال المشي تدريجياً.'},
  {q:'You can lose weight by _______ every day.',o:['jogging','napping','copying'],a:0,en:'lose weight → jogging',ar:'الهرولة',tr:'تخسر الوزن بالهرولة يومياً.'},
  {q:"Diana helps everybody. She's so _______.",o:['kind','modern','musical'],a:0,en:'helps → kind',ar:'لطيفة',tr:'ديانا تساعد الجميع، لطيفة جداً.'},
  {q:"Drive carefully. It's a good way to _______ accidents.",o:['respect','avoid','stand'],a:1,en:'carefully → avoid',ar:'تتجنّب',tr:'قُد بحذر لتتجنّب الحوادث.'},
  {q:'His injuries from the accident were very _______.',o:['classical','proper','serious'],a:2,en:'injuries → serious',ar:'خطيرة',tr:'إصاباته من الحادث كانت خطيرة.'},
  {q:'Tom dislikes pork. He _______ orders it.',o:['only','usually','never'],a:2,en:'dislikes → never',ar:'أبداً',tr:'توم لا يحبّ لحم الخنزير، لا يطلبه أبداً.'},
  {q:'Enlisted personnel must always _______ officers.',o:['salute','replace','skip'],a:0,en:'officers → salute',ar:'يؤدّون التحيّة',tr:'يجب على الأفراد تحيّة الضبّاط دائماً.'},
  {q:"Mary can't go to the party, and _______ can I. We have to work.",o:['either','neither','both'],a:1,en:'and neither can I',ar:'ولا أنا',tr:'ماري لا تستطيع الذهاب، ولا أنا.'},
  {q:'Americans have the _______ to read any type of book that they like.',o:['right','regulation','courtesy'],a:0,en:'freedom → right',ar:'حقّ',tr:'للأمريكيين الحقّ في قراءة أيّ كتاب.'},
  {q:"It's quite an _______ to jump from a plane.",o:['comedy','adventure','stage'],a:1,en:'exciting → adventure',ar:'مغامرة',tr:'القفز من طائرة مغامرة حقيقية.'},
  {q:"Susan: The wheel on my bicycle is loose. Steve: Don't worry, I'll _______ it for you.",o:['install','copy','adjust'],a:2,en:'loose → adjust',ar:'أضبطها',tr:'لا تقلقي، سأضبطها لك.'},
  {q:'Ben _______ beef rather than chicken.',o:['prefers','dislikes','performs'],a:0,en:'rather than → prefers',ar:'يفضّل',tr:'بن يفضّل اللحم على الدجاج.'},
  {q:'All countries observe their _______ differently.',o:['flags','holidays','land'],a:1,en:'observe → holidays',ar:'أعيادها',tr:'كلّ الدول تحتفل بأعيادها بطرق مختلفة.'},
  {q:'The clinic is _______ from 1100 to 1200 for lunch.',o:['capable','convenient','closed'],a:2,en:'lunch break → closed',ar:'مغلقة',tr:'العيادة مغلقة من 11 إلى 12 للغداء.'},
  {q:'John got the computer job because he has a lot of _______ in that field.',o:['suggestions','installations','experience'],a:2,en:'job → experience',ar:'خبرة',tr:'حصل جون على الوظيفة لخبرته.'},
  {q:"I need a new _______ for my computer. Right now, I can't type anything.",o:['keyboard','mouse','printer'],a:0,en:'type → keyboard',ar:'لوحة مفاتيح',tr:'أحتاج لوحة مفاتيح جديدة، لا أستطيع الكتابة.'},
  // — Lesson 5 · Exercise D —
  {q:'Lt Col Smith has more _______ than Lt Col Dole.',o:['seniority','loyalty','respect'],a:0,en:'same rank, promoted first → seniority',ar:'أقدمية',tr:'المقدّم سميث أقدم من المقدّم دول.'},
  {q:"We must follow the order. It's _______.",o:['compulsory','humorous','doubtful'],a:0,en:'must → compulsory',ar:'إلزامي',tr:'يجب أن نتبع الأمر، إنه إلزامي.'},
  {q:'My furniture is new and very _______.',o:['modern','antique','classical'],a:0,en:'new → modern',ar:'حديث',tr:'أثاثي جديد وحديث.'},
  {q:'This book is humorous. It makes me laugh. (humorous = ?)',o:['funny','serious'],a:0,en:'humorous = funny',ar:'مضحك',tr:'هذا الكتاب مضحك.'},
  {q:'Mike plays the drums. = ?',o:["He's a musician.","He's a pilot."],a:0,en:'drums → musician',ar:'موسيقي',tr:'مايك يعزف الطبول، إنه موسيقي.'},
  {q:'The highest officer rank in the US Army is _______.',o:['general','admiral'],a:0,en:'army → general',ar:'جنرال',tr:'أعلى رتبة في الجيش: جنرال.'},
  {q:"Military personnel have _______ that civilian personnel don't have.",o:['privileges','behaviors'],a:0,en:'special benefits → privileges',ar:'امتيازات',tr:'للعسكريين امتيازات ليست للمدنيين.'},
  {q:'Generals are _______ officers.',o:['senior','junior'],a:0,en:'high rank → senior',ar:'كبار',tr:'الجنرالات ضبّاط كبار.'},
  {q:'I hate the summers in Texas. (hate = ?)',o:['greatly dislike','appreciate'],a:0,en:'hate = greatly dislike',ar:'يكره',tr:'أكره صيف تكساس.'},
  // — Lesson 5 · Exercise E (المعنى) —
  {q:'shut down = ?',o:['stop the operation of something','begin to do or study','test first'],a:0,en:'shut down',ar:'يُطفئ',tr:'shut down: إيقاف تشغيل شيء.'},
  {q:'put together = ?',o:['assemble','decrease in amount','help'],a:0,en:'put together',ar:'يركّب',tr:'put together = assemble.'},
  {q:'cut down (on) = ?',o:['decrease in amount','stop doing something','test first'],a:0,en:'cut down on',ar:'يقلّل',tr:'cut down on: يقلّل الكمّية.'},
  {q:'look after = ?',o:['take care of something or someone','begin to do or study','assemble'],a:0,en:'look after',ar:'يعتني',tr:'look after: يعتني بـ.'},
  {q:'cut out = ?',o:['stop doing something','decrease in amount','help'],a:0,en:'cut out',ar:'يتوقّف عن',tr:'cut out: يتوقّف عن شيء.'},
  {q:'little by little = ?',o:['gradually','quickly','regularly'],a:0,en:'little by little',ar:'تدريجياً',tr:'little by little = gradually.'},
  {q:'take up = ?',o:['begin to do or study','test first','stop doing something'],a:0,en:'take up',ar:'يبدأ',tr:'take up: يبدأ هواية أو دراسة.'},
  {q:'try out = ?',o:['test first','help','assemble'],a:0,en:'try out',ar:'يجرّب',tr:'try out: يجرّب أوّلاً.'},
  {q:'lend a hand = ?',o:['help','stop the operation','test first'],a:0,en:'lend a hand',ar:'يساعد',tr:'lend a hand: يساعد.'},
  // — Lesson 5 · Synonyms (S) or antonyms (A) —
  {q:'look after / take care of → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same meaning',ar:'مترادفتان',tr:'يعتني = يعتني.'},
  {q:'had better / ought to → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'both advice',ar:'مترادفتان',tr:'كلاهما للنصيحة.'},
  {q:'jog / rest → synonyms or antonyms?',o:['synonyms','antonyms'],a:1,en:'opposite',ar:'متضادّتان',tr:'يهرول ↔ يرتاح.'},
  {q:'render / give → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same meaning',ar:'مترادفتان',tr:'يؤدّي = يعطي.'},
  {q:'senior / junior → synonyms or antonyms?',o:['synonyms','antonyms'],a:1,en:'opposite',ar:'متضادّتان',tr:'أعلى ↔ أدنى.'},
  {q:'put together / take apart → synonyms or antonyms?',o:['synonyms','antonyms'],a:1,en:'opposite',ar:'متضادّتان',tr:'يركّب ↔ يفكّك.'},
  {q:'gradually / slowly → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same meaning',ar:'مترادفتان',tr:'تدريجياً = ببطء.'},
  {q:'open / closed → synonyms or antonyms?',o:['synonyms','antonyms'],a:1,en:'opposite',ar:'متضادّتان',tr:'مفتوح ↔ مغلق.'},
  // — Lesson 5 · Similar meaning —
  {q:'Which word has a similar meaning to "close to"?',o:['near','through','around','across'],a:0,en:'close to = near',ar:'قريب',tr:'close to = near.'},
  {q:'Which word has a similar meaning to "perform"?',o:['act','allow','complain','yield'],a:0,en:'perform = act',ar:'يؤدّي = يمثّل',tr:'perform = act.'},
  {q:'Which word has a similar meaning to "vice admiral"?',o:['O-9','O-10','E-8','O-7'],a:0,en:'vice admiral = O-9',ar:'O-9',tr:'نائب الأدميرال = O-9.'},
  {q:'Which word has a similar meaning to "scary"?',o:['frightening','confusing','tiring','boring'],a:0,en:'scary = frightening',ar:'مخيف',tr:'scary = frightening.'},
  // — Lesson 5 · Exercise Q (Active / Passive) —
  {q:'Rice is grown in China. → active or passive?',o:['active','passive'],a:1,en:'is + V3',ar:'مجهول',tr:'يُزرع الأرز في الصين.'},
  {q:'Farmers harvest wheat every fall. → active or passive?',o:['active','passive'],a:0,en:'subject does action',ar:'معلوم',tr:'يحصد المزارعون القمح.'},
  {q:'Plays are performed at the new theater. → active or passive?',o:['active','passive'],a:1,en:'are + V3',ar:'مجهول',tr:'تُعرض المسرحيات في المسرح الجديد.'},
  {q:'Doctors examine sick people. → active or passive?',o:['active','passive'],a:0,en:'subject does action',ar:'معلوم',tr:'الأطبّاء يفحصون المرضى.'},
  // — Lesson 5 · ‑tion / ‑sion —
  {q:'observe → noun?',o:['observation','observion','observement'],a:0,en:'+ ation',ar:'observation',tr:'ملاحظة.'},
  {q:'cancel → noun?',o:['cancellation','cancelsion','cancelment'],a:0,en:'+ lation',ar:'cancellation',tr:'إلغاء.'},
  {q:'divide → noun?',o:['division','dividation','divideion'],a:0,en:'-de → -sion',ar:'division',tr:'قسمة / قسم.'},
  {q:'repeat → noun?',o:['repetition','repeation','repeatsion'],a:0,en:'spelling change',ar:'repetition',tr:'تكرار.'},
  {q:'satisfy → noun?',o:['satisfaction','satisfation','satisfysion'],a:0,en:'-fy → -faction',ar:'satisfaction',tr:'رضا.'},
  {q:'multiply → noun?',o:['multiplication','multiplysion','multiplation'],a:0,en:'-ply → -plication',ar:'multiplication',tr:'ضرب.'},
];

// — واجب الدرس 1 (Homework · Select the best answer) —
REVIEW.push(
  {q:"You can use the big dictionaries here, but you can't _______.",o:['try them out','check them out','cut them out'],a:1,en:'library → check out',ar:'تستعيرها',tr:'تستطيع استخدام القواميس هنا لكن لا تستعيرها.'},
  {q:"Don't let the baby _______ too long. She might not sleep tonight.",o:['nap','look after','skip'],a:0,en:'sleep in day → nap',ar:'قيلولة',tr:'لا تدع الطفلة تنام طويلاً نهاراً.'},
  {q:'Some kind of physical _______ is important for people who sit at work all day.',o:['equipment','health','activity'],a:2,en:'physical activity',ar:'نشاط بدني',tr:'النشاط البدني مهمّ لمن يجلس طوال اليوم.'},
  {q:"It's important to get a good night's _______.",o:['sleep','nap','energy'],a:0,en:"good night's sleep",ar:'نوم',tr:'مهمّ أن تنام نوماً جيّداً ليلاً.'},
  {q:'Please come and see me when it is _______ for you.',o:['convenient','gradual','fit'],a:0,en:'good time → convenient',ar:'مناسب',tr:'تعال حين يناسبك.'},
  {q:"The gym will lend you a towel. It's not _______ to bring one.",o:['open','necessary','impossible'],a:1,en:'lend → not necessary',ar:'ضروري',tr:'ليس ضرورياً إحضار منشفة.'},
  {q:'All soldiers must wear the _______ uniform to the promotion ceremony.',o:['unnecessary','possible','proper'],a:2,en:'correct → proper',ar:'المناسب',tr:'يجب لبس الزيّ المناسب لحفل الترقية.'},
  {q:"Jim likes to run. He's going to _______ a race on Saturday.",o:['avoid','skip','take part in'],a:2,en:'race → take part in',ar:'يشارك',tr:'جيم سيشارك في سباق السبت.'},
  {q:"Their plane was late leaving Chicago. It's _______ they'll arrive on time.",o:['proper','doubtful','unnecessary'],a:1,en:'late → doubtful',ar:'مشكوك',tr:'من المشكوك أن يصلوا في الوقت.'},
  {q:"Lori needs to lose weight. She's decided to _______ the amount of candy she eats.",o:['cut out','take up','cut down on'],a:2,en:'amount → cut down on',ar:'تقلّل',tr:'قرّرت لوري تقليل كمّية الحلوى.'},
  {q:"Joan's sister is going to _______ the kids while we go out to dinner.",o:['check out','look after','take up'],a:1,en:'kids → look after',ar:'تعتني',tr:'ستعتني أخت جوان بالأطفال.'},
  {q:"The doctor told me not to _______ meals on my new diet. He said to eat three meals a day.",o:['take part in','skip','avoid'],a:1,en:'three meals → not skip',ar:'تفوّت',tr:'قال الطبيب ألّا أفوّت الوجبات.'},
  {q:"I took Betty's _______ and left ten minutes earlier. It was a good idea; I missed all the heavy traffic.",o:['relaxation','suggestion','equipment'],a:1,en:'good idea → suggestion',ar:'اقتراح',tr:'أخذت باقتراح بيتي وتجنّبت الزحمة.'}
);

// — واجب الدرس 2 (Homework · Select the best answer) —
REVIEW.push(
  {q:"If you've lost your driver's license, you _______ get a new one soon because you can't drive anywhere without one.",o:['are able to','have got to','might'],a:1,en:'necessary → have got to',ar:'يجب',tr:'إذا أضعت رخصتك فلازم تستخرج جديدة.'},
  {q:'A senior officer always sits or walks on the right side of a junior officer because the right side is the place of _______.',o:['honor','salute','loyalty'],a:0,en:'place of honor',ar:'شرف',tr:'الجهة اليمنى مكان الشرف.'},
  {q:'When I don\'t know how to eat something properly at a dinner party, I observe the other guests. (observe = ?)',o:['show','watch','tell'],a:1,en:'observe = watch',ar:'أراقب',tr:'أراقب الضيوف لأتعلّم.'},
  {q:'Before Dora became a vice admiral, she was _______.',o:['a rear admiral upper-half','an admiral','a rear admiral lower-half'],a:0,en:'rank below vice admiral',ar:'الرتبة الأدنى مباشرة',tr:'قبل نائب أدميرال كانت عميداً بحرياً (النصف الأعلى).'},
  {q:'Mr. McDonald is against the idea of a shopping center near his farm and has told everyone that he _______.',o:['hopes it opens soon','wants to shop there',"doesn't want it to open"],a:2,en:"against → doesn't want",ar:'لا يريده',tr:'هو ضدّ الفكرة، لا يريد افتتاحه.'},
  {q:'When Mr. Masters says something in a meeting, all _______ say, "Yes, sir."',o:['the bosses','his subordinates','the generals'],a:1,en:'yes sir → subordinates',ar:'مرؤوسوه',tr:'كلّ مرؤوسيه يقولون: نعم سيّدي.'},
  {q:'Mr. Joseph B. Low has more seniority than anyone else in the company because he _______ than everyone else.',o:['is more loyal','has worked there longer','has earned more money'],a:1,en:'seniority → worked longer',ar:'عمل أطول',tr:'هو الأقدم لأنه عمل أطول مدّة.'},
  {q:'It was a _______ to serve under General Westfield.',o:['privilege','right','authority'],a:0,en:'honor → privilege',ar:'شرف / امتياز',tr:'كان شرفاً الخدمة تحت قيادة الجنرال.'},
  {q:'In some countries, military service is compulsory, so you _______ join.',o:["can't",'never','have got to'],a:2,en:'compulsory → have got to',ar:'لازم',tr:'الخدمة إلزامية فلازم تلتحق.'},
  {q:'This _______ has 50 dormitories and 1,000 houses available for military personnel.',o:['regulation','installation','subordinate'],a:1,en:'base → installation',ar:'منشأة',tr:'هذه المنشأة فيها 50 سكناً و1000 بيت.'},
  {q:'Saying please and thank you are common _______.',o:['courtesies','rights','salutes'],a:0,en:'polite words → courtesies',ar:'مجاملات',tr:'من فضلك وشكراً من المجاملات الشائعة.'},
  {q:'Customs are things that people _______ do.',o:['usually','seldom','never'],a:0,en:'custom → usually',ar:'عادة',tr:'العادات أشياء يفعلها الناس عادة.'}
);

// — واجب الدرس 3 (Homework · Choose the best answer) —
REVIEW.push(
  {q:'We have to quit practicing at noon. (quit = ?)',o:['stop','continue'],a:0,en:'quit = stop',ar:'نتوقّف',tr:'يجب أن نتوقّف عن التدريب ظهراً.'},
  {q:'The colonel tells humorous stories at his meetings. (humorous = ?)',o:['long','funny'],a:1,en:'humorous = funny',ar:'مضحكة',tr:'العقيد يروي قصصاً مضحكة.'},
  {q:"Tom said the flight was scary. He isn't going to fly for a while. (scary = ?)",o:['honorable','frightening'],a:1,en:'scary = frightening',ar:'مخيفة',tr:'قال توم إنّ الرحلة كانت مخيفة.'},
  {q:'Tom is famous for his roles in movies. = ?',o:["He's an actor.","He's a musician."],a:0,en:'roles → actor',ar:'ممثّل',tr:'توم مشهور بأدواره، إنه ممثّل.'},
  {q:"I can't stand cold weather. = ?",o:['I like cold weather.',"I don't like cold weather."],a:1,en:"can't stand = don't like",ar:'لا أطيق',tr:'لا أطيق الطقس البارد.'},
  {q:'Sam will go to the library today. Bill will do likewise. (likewise = ?)',o:['similarly','differently'],a:0,en:'likewise = similarly',ar:'بالمثل',tr:'سيذهب سام للمكتبة، وكذلك بيل.'},
  {q:'My daughter is studying drama. She likes performing. = ?',o:['She wants to be an actress.','She wants to be a teacher.'],a:0,en:'drama → actress',ar:'ممثّلة',tr:'ابنتي تدرس الدراما، تريد أن تصبح ممثّلة.'},
  {q:"I don't like vanilla or chocolate. I don't like _______ one.",o:['either','serious','neither'],a:0,en:"don't … either",ar:'أيّ منهما (مع النفي)',tr:'لا أحبّ أيّاً منهما.'},
  {q:'A promotion depends on your job _______.',o:['acting','performance','quit'],a:1,en:'job performance',ar:'أداء',tr:'الترقية تعتمد على أدائك.'},
  {q:'Pat and I sat in the fifth _______ at the theater.',o:['act','row','stage'],a:1,en:'seats → row',ar:'صفّ',tr:'جلسنا في الصفّ الخامس.'},
  {q:"My son _______ fish. He won't eat it.",o:['hates','loves','prefers'],a:0,en:"won't eat → hates",ar:'يكره',tr:'ابني يكره السمك.'},
  {q:"Which house do you like? — _______. I want to keep looking.",o:['Either','Neither','Both'],a:1,en:'none → neither',ar:'ولا واحد',tr:'أيّ بيت يعجبك؟ ولا واحد.'},
  {q:"The theater isn't far. It's _______ my house. Let's walk there.",o:['close to','close','closed'],a:0,en:'near → close to',ar:'قريب من',tr:'المسرح قريب من بيتي.'},
  {q:'Living in another country can be _______.',o:['an adventure','a performance','a role'],a:0,en:'new experience → adventure',ar:'مغامرة',tr:'العيش في بلد آخر مغامرة.'},
  {q:'Actors and actresses _______ in plays and movies.',o:['prefer','perform','promote'],a:1,en:'actors → perform',ar:'يؤدّون',tr:'الممثّلون يؤدّون في المسرحيات والأفلام.'},
  {q:'Actors perform on the _______.',o:['row','stage','play'],a:1,en:'perform on the stage',ar:'خشبة المسرح',tr:'يؤدّي الممثّلون على الخشبة.'},
  {q:"Don't smoke in class. _______, don't eat at your desk.",o:['Would rather','Prefer to','Furthermore'],a:2,en:'in addition → furthermore',ar:'علاوة على ذلك',tr:'لا تدخّن في الفصل، وعلاوة على ذلك لا تأكل.'},
  {q:"Bill plays the guitar. He's _______.",o:['a trainee','an actress','a musician'],a:2,en:'guitar → musician',ar:'موسيقي',tr:'بيل يعزف الغيتار، إنه موسيقي.'},
  {q:"Mary's a wonderful actress. She just gave an excellent _______.",o:['sleep','award','performance'],a:2,en:'actress → performance',ar:'أداء',tr:'ماري قدّمت أداءً ممتازاً.'},
  {q:'Mr. Burke received an award for his _______ in the movie Good Morning, Paris.',o:['seat','musical','role','theater'],a:2,en:'movie → role',ar:'دوره',tr:'نال السيّد بيرك جائزة عن دوره في الفيلم.'},
  {q:"What's your _______, Chinese or Mexican food?",o:['preference','comedy','instrument','adventure'],a:0,en:'which do you prefer → preference',ar:'تفضيلك',tr:'ما تفضيلك، الأكل الصيني أم المكسيكي؟'},
  {q:'He likes singing. He prefers _______.',o:['to sing rather than dance','to singing than to dance','sing to dance','singing rather dancing'],a:0,en:'prefer to … rather than',ar:'prefer to … rather than',tr:'يفضّل الغناء على الرقص.'},
  {q:'We prefer _______.',o:['walking to running','rather walk to run','walk than run','walking to run'],a:0,en:'-ing to -ing',ar:'‑ing to ‑ing',tr:'نفضّل المشي على الركض.'},
  {q:"It's hot enough _______.",o:['to go swimming','to swimming','swimming','swims'],a:0,en:'enough + to-infinitive',ar:'enough + to',tr:'الجوّ حارّ بما يكفي للسباحة.'},
  {q:'Please _______ for me to understand you.',o:['speak slowly enough','slowly enough speak','enough slowly speak'],a:0,en:'verb + adverb + enough',ar:'الفعل ثم الحال ثم enough',tr:'تكلّم ببطء كافٍ لأفهمك.'},
  {q:'Mary _______ to attend elementary school yet.',o:["isn't old enough","isn't enough old",'old enough isn\'t'],a:0,en:'adjective + enough',ar:'الصفة ثم enough',tr:'ماري ليست كبيرة بما يكفي للمدرسة.'}
);

// — واجب الدرس 4 (Homework · Choose the question it answers) —
REVIEW.push(
  {q:'"Yes. You need to adjust it a little." — This answers: _______',o:['Is the picture too dark?','Is the TV too large?','Is the show on tonight?'],a:0,en:'adjust → picture',ar:'ضبط الصورة',tr:'نعم، تحتاج ضبطها قليلاً.'},
  {q:'"Mrs. Jones is the most capable French teacher." — This answers: _______',o:['Who can teach French the best?',"Who's been to France?",'Do you like French fries?'],a:0,en:'capable → teach best',ar:'الأكفأ',tr:'السيّدة جونز أكفأ معلّمة فرنسية.'},
  {q:'"I have 25 years of experience." — This answers: _______',o:['Why should I give you this job?','Who needs this job?','When does the job start?'],a:0,en:'experience → job',ar:'الخبرة للوظيفة',tr:'عندي خبرة 25 سنة.'},
  {q:'"She can only handle six." — This answers: _______',o:['How many children will Cindy look after?','How many books is John carrying?',"How many rooms does Lora's house have?"],a:0,en:'handle → look after',ar:'تتولّى',tr:'تستطيع رعاية ستّة فقط.'},
  {q:'"It\'s part of the hardware." — This answers: _______',o:["What's the keyboard?",'How do you fix it?','When did you buy it?'],a:0,en:'hardware → keyboard',ar:'لوحة المفاتيح',tr:'إنها جزء من العتاد.'},
  {q:'"We can lend you a hand." — This answers: _______',o:['Can somebody help me?','Is anybody in here?','Will somebody lend me a pen?'],a:0,en:'lend a hand = help',ar:'المساعدة',tr:'نستطيع مساعدتك.'},
  {q:'"No. They decided that he was incapable of doing that job." — This answers: _______',o:['Did John get a promotion?','Did Paul finish his homework?','Did Bob quit today?'],a:0,en:'incapable → no promotion',ar:'لم يترقَّ',tr:'لا، قرّروا أنه غير قادر على الوظيفة.'},
  {q:'"No. I always shut them off." — This answers: _______',o:['Did you leave the lights on?','Did you leave early?','Are those new lamps?'],a:0,en:'shut off → lights',ar:'الأنوار',tr:'لا، دائماً أطفئها.'},
  {q:'"No. He replaced it with a new one." — This answers: _______',o:['Does your brother still have his old computer?',"Is Mrs. Smith's computer on her desk?",'Is Jim looking at new computers?'],a:0,en:'replaced → old computer',ar:'استبدله',tr:'لا، استبدله بجديد.'},
  {q:'"Yes. He needs to organize his ideas." — This answers: _______',o:["Is Bill's paragraph hard to read?",'Will Steve take his book quiz tomorrow?','Can Bob join the students after class?'],a:0,en:'organize ideas → paragraph',ar:'تنظيم الأفكار',tr:'نعم، يحتاج تنظيم أفكاره.'},
  {q:'Tom filled out an _______ before he started his new job.',o:['application','apply','applying'],a:0,en:'an + noun',ar:'طلب',tr:'عبّأ توم طلب توظيف.'},
  {q:'I get a lot of _______ from learning English.',o:['satisfaction','satisfy','satisfied'],a:0,en:'a lot of + noun',ar:'رضا',tr:'أشعر برضا كبير من تعلّم الإنجليزية.'},
  {q:'The best _______ I ever made was to join the military.',o:['decision','decided','decide'],a:0,en:'the best + noun',ar:'قرار',tr:'أفضل قرار اتّخذته الالتحاق بالجيش.'},
  {q:'They hope to _______ the number of car accidents.',o:['reduce','reduction','reducing'],a:0,en:'to + verb',ar:'to + فعل',tr:'يأملون تقليل عدد الحوادث.'},
  {q:'Hal has been sneezing all morning. He has a low fever and a cough. He probably has _______.',o:['a bad cold','a headache','a backache','an earache'],a:0,en:'sneeze, fever, cough → cold',ar:'زكام',tr:'هال يعطس ويسعل، على الأرجح مصاب بزكام.'}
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — اللياقة',w:[
    {e:'health',a:'صحّة',em:'❤️'},{e:'fitness',a:'لياقة',em:'🏋️'},{e:'energy',a:'طاقة',em:'⚡'},
    {e:'equipment',a:'معدّات',em:'🧰'},{e:'suggestion',a:'اقتراح',em:'💡'},{e:'convenient',a:'مناسب',em:'👌'},
    {e:'necessary',a:'ضروري',em:'❗'},{e:'gradually',a:'تدريجياً',em:'🪜'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — التقاليد العسكرية',w:[
    {e:'authority',a:'سلطة',em:'⚖️'},{e:'courtesy',a:'مجاملة',em:'🤝'},{e:'privilege',a:'امتياز',em:'🎟️'},
    {e:'regulation',a:'لائحة',em:'📜'},{e:'seniority',a:'أقدمية',em:'📈'},{e:'compulsory',a:'إلزامي',em:'📌'},
    {e:'subordinate',a:'مرؤوس',em:'👤'},{e:'behavior',a:'سلوك',em:'🧍'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — المسرح',w:[
    {e:'theater',a:'مسرح',em:'🎭'},{e:'performance',a:'أداء',em:'🎬'},{e:'adventure',a:'مغامرة',em:'🧗'},
    {e:'musician',a:'موسيقي',em:'🎸'},{e:'instrument',a:'آلة موسيقية',em:'🎹'},{e:'preference',a:'تفضيل',em:'👍'},
    {e:'humorous',a:'مضحك',em:'🤣'},{e:'furthermore',a:'علاوة على ذلك',em:'➕'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — الكمبيوتر',w:[
    {e:'keyboard',a:'لوحة المفاتيح',em:'⌨️'},{e:'software',a:'برمجيات',em:'💿'},{e:'experience',a:'خبرة',em:'🧓'},
    {e:'assemble',a:'يجمّع',em:'🧩'},{e:'install',a:'يركّب',em:'🔧'},{e:'organize',a:'ينظّم',em:'🗂️'},
    {e:'capable',a:'قادر',em:'💪'},{e:'intelligent',a:'ذكي',em:'🧠'},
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
