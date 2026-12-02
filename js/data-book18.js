// ═══════════════════════════════════════
// DATA — BOOK 18 (المستوى الثالث)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 18 instructor text
// (student pages with answers), homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book18';

const LESSON_META={
  l1:{ico:'🏛️',title:'Lesson 1 — US Presidents',sub:'الرؤساء والعلوم والدراسة · تركيب It\'s likely that · أدوات الربط المزدوجة both … and · السؤال المنقول'},
  l2:{ico:'🌪️',title:'Lesson 2 — Weather',sub:'الطقس والتحذيرات · الشرط غير الواقعي If I had … I would · التمنّي بـ wish · التعوّد be used to'},
  l3:{ico:'💼',title:'Lesson 3 — Employment',sub:'الوظيفة والاتّفاق · الأسئلة المنفية Don\'t you … ? · الاستحالة بـ can\'t be · تكوين الاسم بـ ness و ment'},
  l4:{ico:'📖',title:'Lesson 4 — Memories and story telling',sub:'الذكريات والإعاقة · الأفعال الناقصة التامّة should have · جمل الصفة who / which / that · فعل + مفعول + to'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  // — الرئاسة والسياسة —
  {e:'president',a:'رئيس',em:'🏛️'},
  {e:'leader',a:'قائد',em:'🧭'},
  {e:'leadership',a:'قيادة',em:'🎖️'},
  {e:'candidate',a:'مرشّح',em:'🗳️'},
  {e:'campaign',a:'حملة (انتخابية)',em:'📣'},
  {e:'appointment',a:'تعيين / موعد',em:'📅'},
  {e:'appointee',a:'شخص معيَّن (في منصب)',em:'🧑‍💼'},
  {e:'strategy',a:'استراتيجية / خطّة',em:'♟️'},
  {e:'qualification',a:'مؤهّل',em:'📜'},
  {e:'political',a:'سياسي',em:'🏛️'},
  {e:'eligible',a:'مؤهَّل / يحقّ له',em:'✅'},
  {e:'ineligible',a:'غير مؤهَّل',em:'⛔'},
  {e:'qualified',a:'مؤهَّل (كفء)',em:'🎓'},
  {e:'motivated',a:'متحمّس / لديه دافع',em:'🔥'},
  {e:'current',a:'حالي',em:'🕒'},
  {e:'primary',a:'رئيسي / أساسي',em:'1️⃣'},
  // — الدراسة والعلوم —
  {e:'academy',a:'أكاديمية',em:'🏫'},
  {e:'academic',a:'أكاديمي',em:'🎓'},
  {e:'graduate',a:'خرّيج',em:'👩‍🎓'},
  {e:'semester',a:'فصل دراسي',em:'📆'},
  {e:'program',a:'برنامج',em:'📋'},
  {e:'science',a:'علم / علوم',em:'🔬'},
  {e:'scientist',a:'عالِم',em:'👨‍🔬'},
  {e:'social science',a:'العلوم الاجتماعية',em:'👥'},
  {e:'social',a:'اجتماعي',em:'🤝'},
  {e:'anthropology',a:'علم الإنسان (الأنثروبولوجيا)',em:'🗿'},
  {e:'sociology',a:'علم الاجتماع',em:'👪'},
  {e:'economics',a:'الاقتصاد',em:'💹'},
  {e:'biology',a:'الأحياء',em:'🧬'},
  {e:'chemistry',a:'الكيمياء',em:'⚗️'},
  {e:'physics',a:'الفيزياء',em:'🧲'},
  {e:'engineering',a:'الهندسة',em:'🏗️'},
  {e:'engineer',a:'مهندس',em:'👷'},
  {e:'design',a:'تصميم',em:'📐'},
  // — أفعال —
  {e:'acquire',a:'يكتسب',past:'acquired',pa:'اكتسب',em:'🧺'},
  {e:'appoint',a:'يعيّن',past:'appointed',pa:'عيّن',em:'👉'},
  {e:'design (v)',a:'يصمّم',past:'designed',pa:'صمّم',em:'✏️'},
  {e:'elect',a:'ينتخب',past:'elected',pa:'انتخب',em:'🗳️'},
  {e:'vote',a:'يصوّت',past:'voted',pa:'صوّت',em:'☑️'},
  {e:'establish',a:'يؤسّس',past:'established',pa:'أسّس',em:'🏗️'},
  {e:'lead',a:'يقود',past:'led',pa:'قاد',em:'🚩'},
  {e:'motivate',a:'يحفّز',past:'motivated',pa:'حفّز',em:'💪'},
  {e:'name',a:'يسمّي / يعيّن',past:'named',pa:'سمّى',em:'🏷️'},
  {e:'qualify',a:'يتأهّل',past:'qualified',pa:'تأهّل',em:'🎯'},
  {e:'reach',a:'يصل إلى / يحقّق',past:'reached',pa:'وصل',em:'🏁'},
  // — أدوات الربط —
  {e:'both … and',a:'كلٌّ من … و',em:'➕'},
  {e:'either … or',a:'إمّا … أو',em:'↔️'},
  {e:'neither … nor',a:'لا … ولا',em:'🚫'},
  {e:'not only … but also',a:'ليس فقط … بل أيضاً',em:'✨'},
  {e:'as',a:'بصفته / كـ',em:'🪪'},
],
l2:[
  // — الطقس —
  {e:'weatherman',a:'مذيع النشرة الجوّية',em:'🧑‍💼'},
  {e:'forecast',a:'توقّعات / نشرة جوّية',em:'📺'},
  {e:'condition',a:'حالة / ظروف',em:'🌡️'},
  {e:'visibility',a:'مدى الرؤية',em:'👁️'},
  {e:'fog',a:'ضباب',em:'🌫️'},
  {e:'drizzle',a:'رذاذ',em:'🌦️'},
  {e:'hail',a:'برَد',em:'🧊'},
  {e:'sleet',a:'مطر متجمّد',em:'🌨️'},
  {e:'thunder',a:'رعد',em:'🔊'},
  {e:'lightning',a:'برق',em:'⚡'},
  {e:'flash',a:'وميض',em:'💥'},
  {e:'flood',a:'فيضان',em:'🌊'},
  {e:'hurricane',a:'إعصار (بحري)',em:'🌀'},
  {e:'tornado',a:'إعصار (قمعي)',em:'🌪️'},
  {e:'force (of wind)',a:'قوّة (الرياح)',em:'💨'},
  {e:'coast',a:'ساحل',em:'🏖️'},
  // — الخطر والتحذير —
  {e:'danger',a:'خطر',em:'⚠️'},
  {e:'hazard',a:'خطر / مصدر خطر',em:'☢️'},
  {e:'damage',a:'ضرر',em:'💔'},
  {e:'warning',a:'تحذير',em:'🚨'},
  {e:'barricade',a:'حاجز',em:'🚧'},
  {e:'evacuation',a:'إخلاء',em:'🏃'},
  {e:'fact',a:'حقيقة',em:'📌'},
  // — أفعال —
  {e:'warn',a:'يحذّر',past:'warned',pa:'حذّر',em:'☝️'},
  {e:'watch out (for)',a:'ينتبه (من)',past:'watched out',pa:'انتبه',em:'👀'},
  {e:'look out (for)',a:'يحترس (من)',past:'looked out',pa:'احترس',em:'🔭'},
  {e:'take precautions',a:'يتّخذ الاحتياطات',past:'took precautions',pa:'احتاط',em:'🦺'},
  {e:'evacuate',a:'يُخلي',past:'evacuated',pa:'أخلى',em:'🚪'},
  {e:'barricade (v)',a:'يغلق بحاجز',past:'barricaded',pa:'أغلق',em:'🚧'},
  {e:'set up',a:'ينصب / يُعدّ',past:'set up',pa:'نصب',em:'🏗️'},
  {e:'flood (v)',a:'يغمر / يفيض',past:'flooded',pa:'فاض',em:'🌊'},
  {e:'forecast (v)',a:'يتوقّع (الطقس)',past:'forecast',pa:'توقّع',em:'📡'},
  {e:'rise',a:'يشرق / يرتفع',past:'rose',pa:'أشرق',em:'🌅'},
  {e:'strike',a:'يضرب',past:'struck',pa:'ضرب',em:'⚡'},
  {e:'run into',a:'يصادف / يصطدم بـ',past:'ran into',pa:'صادف',em:'💥'},
  {e:'wish',a:'يتمنّى',past:'wished',pa:'تمنّى',em:'🌠'},
  {e:'be used to',a:'معتاد على',em:'🔁'},
  {e:'be accustomed to',a:'متعوّد على',em:'🔄'},
  // — صفات —
  {e:'foggy',a:'ضبابي',em:'🌁'},
  {e:'severe',a:'شديد / قاسٍ',em:'🔴'},
  {e:'severely',a:'بشدّة',em:'❗'},
  {e:'hazardous',a:'خطِر',em:'☣️'},
  {e:'favorable',a:'مواتٍ / جيّد',em:'👍'},
  {e:'unfavorable',a:'غير مواتٍ',em:'👎'},
  {e:'visible',a:'مرئي',em:'👓'},
  {e:'invisible',a:'غير مرئي',em:'🫥'},
  {e:'likely',a:'محتمل',em:'📈'},
  {e:'unlikely',a:'غير محتمل',em:'📉'},
  {e:'probable',a:'مرجّح',em:'🎲'},
],
l3:[
  // — العمل —
  {e:'employment',a:'توظيف / عمل',em:'💼'},
  {e:'unemployment',a:'البطالة',em:'📉'},
  {e:'employer',a:'صاحب العمل',em:'🏢'},
  {e:'employee',a:'موظّف',em:'🧑‍💼'},
  {e:'supervisor',a:'مشرف',em:'👔'},
  {e:'chief',a:'رئيس / قائد',em:'🎩'},
  {e:'head',a:'رئيس (قسم)',em:'🧠'},
  {e:'policy',a:'سياسة / لائحة',em:'📜'},
  {e:'benefit',a:'ميزة / فائدة',em:'🎁'},
  {e:'agreement',a:'اتّفاق',em:'🤝'},
  {e:'disagreement',a:'خلاف',em:'🙅'},
  {e:'concern',a:'قلق / اهتمام',em:'😟'},
  {e:'point',a:'نقطة / فكرة',em:'👉'},
  // — أفعال —
  {e:'employ',a:'يوظّف',past:'employed',pa:'وظّف',em:'🧾'},
  {e:'hire',a:'يعيّن (موظّفاً)',past:'hired',pa:'عيّن',em:'✅'},
  {e:'fire',a:'يفصل (من العمل)',past:'fired',pa:'فصل',em:'🚪'},
  {e:'supervise',a:'يشرف على',past:'supervised',pa:'أشرف',em:'👀'},
  {e:'advise',a:'ينصح',past:'advised',pa:'نصح',em:'💬'},
  {e:'agree',a:'يوافق',past:'agreed',pa:'وافق',em:'👍'},
  {e:'disagree',a:'يخالف الرأي',past:'disagreed',pa:'خالف',em:'👎'},
  {e:'convince',a:'يقنع',past:'convinced',pa:'أقنع',em:'🗣️'},
  {e:'benefit (v)',a:'يفيد',past:'benefited',pa:'أفاد',em:'📈'},
  {e:'permit',a:'يسمح',past:'permitted',pa:'سمح',em:'🆗'},
  {e:'point out',a:'يشير إلى / يبيّن',past:'pointed out',pa:'أشار',em:'☝️'},
  {e:'get off',a:'ينتهي من العمل / ينزل',past:'got off',pa:'انتهى',em:'🕔'},
  {e:'get rid of',a:'يتخلّص من',past:'got rid of',pa:'تخلّص',em:'🗑️'},
  {e:"can't be",a:'مستحيل أن يكون',em:'❌'},
  {e:"couldn't be",a:'لا يمكن أن يكون',em:'🚫'},
  // — صفات —
  {e:'chiefly',a:'بشكل رئيسي',em:'🎯'},
  {e:'main',a:'رئيسي',em:'⭐'},
  {e:'concerned',a:'قلق / مهتمّ',em:'😟'},
  {e:'definite',a:'مؤكّد / محدّد',em:'✔️'},
  {e:'indefinite',a:'غير محدّد',em:'❔'},
  {e:'excellent',a:'ممتاز',em:'🌟'},
  {e:'personal',a:'شخصي',em:'🙋'},
  {e:'personally',a:'شخصياً',em:'🧑'},
  {e:'unemployed',a:'عاطل عن العمل',em:'🪑'},
  {e:'now (that)',a:'بما أنّ … الآن',em:'⏱️'},
  // — تعابير —
  {e:'get the point',a:'يفهم المقصود',em:'💡'},
  {e:'on the one hand / on the other hand',a:'من جهة / من جهة أخرى',em:'⚖️'},
  {e:'point of view',a:'وجهة نظر',em:'👁️'},
  {e:'to tell you the truth',a:'بصراحة',em:'🗨️'},
],
l4:[
  // — الذكريات —
  {e:'childhood',a:'الطفولة',em:'🧸'},
  {e:'memory',a:'ذكرى / ذاكرة',em:'🧠'},
  {e:'detail',a:'تفصيل',em:'🔍'},
  {e:'share',a:'حصّة / نصيب',em:'🍰'},
  {e:'consideration',a:'مراعاة / اعتبار',em:'🤔'},
  {e:'control',a:'سيطرة',em:'🎛️'},
  {e:'force',a:'قوّة',em:'💪'},
  {e:'disability',a:'إعاقة',em:'♿'},
  // — أفعال —
  {e:'blame',a:'يلوم',past:'blamed',pa:'لام',em:'👉'},
  {e:'blind (v)',a:'يُعمي',past:'blinded',pa:'أعمى',em:'🙈'},
  {e:'bring back',a:'يعيد (الذكريات)',past:'brought back',pa:'أعاد',em:'🔙'},
  {e:'carry',a:'يحمل',past:'carried',pa:'حمل',em:'🎒'},
  {e:'communicate',a:'يتواصل',past:'communicated',pa:'تواصل',em:'📞'},
  {e:'control (v)',a:'يسيطر على',past:'controlled',pa:'سيطر',em:'🕹️'},
  {e:'force (v)',a:'يُجبر / يفتح بالقوّة',past:'forced',pa:'أجبر',em:'🔨'},
  {e:'look after',a:'يعتني بـ',past:'looked after',pa:'اعتنى',em:'🐕'},
  {e:'persuade',a:'يقنع',past:'persuaded',pa:'أقنع',em:'🗣️'},
  {e:'remind',a:'يذكّر',past:'reminded',pa:'ذكّر',em:'⏰'},
  {e:'set aside',a:'يدّخر / يخصّص',past:'set aside',pa:'ادّخر',em:'🐷'},
  {e:'spoil',a:'يفسد / يدلّل',past:'spoiled',pa:'أفسد',em:'🍌'},
  {e:'should have',a:'كان يجب أن',em:'🤦'},
  {e:'should not have',a:'ما كان يجب أن',em:'🙅'},
  {e:'could have',a:'كان بإمكانه أن',em:'🤷'},
  {e:'ought to have',a:'كان ينبغي أن',em:'☝️'},
  // — صفات وأخرى —
  {e:'blind',a:'أعمى',em:'🦯'},
  {e:'deaf',a:'أصمّ',em:'🧏'},
  {e:'disabled',a:'من ذوي الإعاقة',em:'♿'},
  {e:'sudden',a:'مفاجئ',em:'⚡'},
  {e:'all of a sudden',a:'فجأة',em:'💥'},
  {e:'along',a:'على طول / معاً',em:'➡️'},
  {e:'such as',a:'مثل',em:'📋'},
  {e:'however',a:'ومع ذلك / لكن',em:'↩️'},
  {e:'therefore',a:'لذلك',em:'∴'},
  {e:'take for granted',a:'يعتبره أمراً مسلّماً به',em:'🙃'},
  {e:'take into consideration',a:'يأخذ بعين الاعتبار',em:'⚖️'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'It + be + adjective + (that) clause', ar:'It is likely / unlikely / doubtful / possible / clear + that …',
    rule:'نستخدم It + be + صفة + (that) + جملة لنعبّر عن احتمال أو رأي: It\'s likely that it will rain this afternoon. · It\'s possible that we\'ll have a test tomorrow. ومن الصفات: likely · unlikely · doubtful · possible · probable · clear · true.',
    parts:[
      {t:'احتمال كبير',d:"It's likely that he'll be promoted soon."},
      {t:'احتمال ضعيف',d:"It's doubtful that my team will win the game tomorrow."},
      {t:'حقيقة',d:"It's true that the rain is good for the plants."},
    ],
    check:{q:"Mitch doesn't know anything about computers. It's _______ he'll be able to fix your hard drive.",o:['unlikely','likely','clear','true'],a:0,en:"doesn't know → unlikely",ar:'لا يعرف → unlikely'},
    formula:[{t:'It',c:'s'},{t:'+',c:'p'},{t:'be',c:'v'},{t:'+',c:'p'},{t:'adjective + (that) + clause',c:'k'}],
    compare:[
      {c1:"It's likely that it will rain.",c2:"It's unlikely that it will rain.",ar:'محتمل ↔ غير محتمل'},
      {c1:"It's doubtful that …",c2:"It's clear that …",ar:'شكّ ↔ وضوح'},
    ],
    examples:[
      {s:"It's likely that it will rain this afternoon.",tr:'من المحتمل أن تمطر بعد الظهر.',ar:"It's likely that",ok:true},
      {s:"It's unlikely that Ronaldo will arrive before 1400.",tr:'من غير المحتمل أن يصل رونالدو قبل الثانية.',ar:"It's unlikely that",ok:true},
      {s:'It doubtful that my team will win.',wrong:'It doubtful',right:"It's doubtful",tr:'لا بدّ من is بعد It.',ok:false},
    ]
  },
  {
    title:'Correlative conjunctions', ar:'أدوات الربط المزدوجة: both … and · either … or · neither … nor · not only … but also',
    rule:'تربط بين كلمتين من نفس النوع (اسمين، فعلين، صفتين): Justin\'s studying both Russian and English. · Larry wants to attend either West Point or the Air Force Academy. · Neither the doctor nor the nurses have been there. · Jill is not only kind but also beautiful.',
    parts:[
      {t:'both … and (الاثنين)',d:'Amy likes to play both soccer and basketball.'},
      {t:'either … or (واحد منهما)',d:'Either John or Steve is coming.'},
      {t:'neither … nor (ولا واحد)',d:'Brian likes neither coffee nor tea.'},
    ],
    check:{q:"Brian doesn't drink either coffee or tea. Brian likes _______.",o:['neither coffee nor tea','both coffee and tea','coffee but not tea','either coffee nor tea'],a:0,en:"doesn't drink either → neither … nor",ar:'لا هذا ولا ذاك'},
    formula:[{t:'both / either / neither / not only',c:'k'},{t:'+',c:'p'},{t:'A',c:'s'},{t:'+',c:'p'},{t:'and / or / nor / but also + B',c:'v'}],
    compare:[
      {c1:'Bob is both tall and handsome. ✓',c2:'Bob is both smart and a teacher. ✗',ar:'نفس النوع (صفة + صفة)'},
      {c1:'either … or',c2:'neither … nor',ar:'أحدهما ↔ لا أحد'},
    ],
    examples:[
      {s:'We need to not only repair but also paint the door.',tr:'نحتاج ليس فقط إصلاح الباب بل دهانه أيضاً.',ar:'not only … but also',ok:true},
      {s:'Neither Kim nor Sally was told about the party.',tr:'لم يُخبَر لا كيم ولا سالي عن الحفلة.',ar:'neither … nor',ok:true},
      {s:'Either John and Steve is coming.',wrong:'Either … and',right:'Either … or',tr:'either تأتي مع or.',ok:false},
    ]
  },
  {
    title:'Reported questions', ar:'السؤال المنقول: asked if … / asked where …',
    rule:'لما ننقل سؤالاً نستخدم asked + (شخص) + if للسؤال بنعم/لا، أو أداة الاستفهام، ثم ترتيب الجملة الخبرية ونرجع الزمن خطوة للماضي: "Are you in the military?" → Bob asked Steve if he was in the military. · "Where do you work?" → Sue asked Dan where he worked.',
    parts:[
      {t:'نعم / لا → if',d:'Jody asked if Capt Johnson was in the parade.'},
      {t:'أداة الاستفهام',d:'Kay asked Lt Ray when the parade started.'},
      {t:'تغيير الزمن',d:'"What time will the luncheon be?" → Mike asked what time the luncheon would be.'},
    ],
    check:{q:'"Where do you work?" → Sue asked Dan _______.',o:['where he worked','where did he work','where does he work','if he worked where'],a:0,en:'wh + subject + past verb',ar:'الأداة + الفاعل + الماضي'},
    formula:[{t:'asked (+ person)',c:'v'},{t:'+',c:'p'},{t:'if / wh-word',c:'k'},{t:'+',c:'p'},{t:'subject + past verb',c:'s'}],
    compare:[
      {c1:'"Can the children help?"',c2:'She asked if the children could help.',ar:'can → could'},
      {c1:'"How many children do you have?"',c2:'Pat asked Paul how many children he had.',ar:'do you have → he had'},
    ],
    examples:[
      {s:'Brett asked Sandy if the car had a full tank of gasoline.',tr:'سأل بريت ساندي إن كان خزّان السيّارة ممتلئاً.',ar:'asked if',ok:true},
      {s:'Chris asked Dave if he was going to find a new job.',tr:'سأل كريس ديف إن كان سيبحث عن عمل جديد.',ar:'asked if',ok:true},
      {s:'She asked me was I single.',wrong:'asked me was I single',right:'asked me if I was single',tr:'في السؤال المنقول نستخدم if ولا نقلب الترتيب.',ok:false},
    ]
  }
],
l2:[
  {
    title:'Present unreal conditional', ar:'الشرط غير الواقعي في الحاضر: If + ماضٍ، would / could / might + فعل',
    rule:'لحالة غير حقيقية الآن أو خيالية: If I had money, I would buy a ticket to the game. (معناها: ما عندي فلوس). ومع be نستخدم were لكلّ الضمائر: If I were you, I would go to the gym.',
    parts:[
      {t:'If + ماضٍ بسيط',d:'If I had a map, I could find the museum.'},
      {t:'If + were',d:'Tina might be a teacher if she weren\'t in the Navy.'},
      {t:'would / could / might',d:"She would go to the beach if the weather were nicer."},
    ],
    check:{q:'If I _______ a map, I could find the museum.',o:['had','have','would have','will have'],a:0,en:'unreal present → past',ar:'غير واقعي → الماضي'},
    formula:[{t:'If + past',c:'k'},{t:',',c:'p'},{t:'subject',c:'s'},{t:'+',c:'p'},{t:'would / could / might + verb',c:'v'}],
    compare:[
      {c1:'If I have time, I will help. (ممكن)',c2:'If I had time, I would help. (غير واقعي)',ar:'حقيقي ↔ خيالي'},
      {c1:'If I was you ✗',c2:'If I were you ✓',ar:'were لكلّ الضمائر'},
    ],
    examples:[
      {s:'Lisa could graduate if she took classes in the summer.',tr:'كانت ليزا ستتخرّج لو درست في الصيف.',ar:'if she took',ok:true},
      {s:"If I didn't have any friends, I might be sad and lonely.",tr:'لو لم يكن لديّ أصدقاء، ربما كنت حزيناً.',ar:"If I didn't have",ok:true},
      {s:'If I would have a map, I can find the museum.',wrong:'If I would have … I can',right:'If I had … I could',tr:'بعد If الماضي، وفي الجواب could.',ok:false},
    ]
  },
  {
    title:'wish + past', ar:'التمنّي في الحاضر: wish + ماضٍ بسيط',
    rule:'نستخدم wish + الماضي لنتمنّى شيئاً غير حقيقي الآن: I wish I had money to buy a ticket. (ما عندي) · I wish I were a sports champion. (لست بطلاً) · Ms. Brown wishes she had a new car.',
    parts:[
      {t:'wish + ماضٍ',d:'I wish I had more time to study for my test tomorrow.'},
      {t:'wish + were',d:'I wish I were a sports champion.'},
      {t:'wish + could',d:'The recruit wishes her family could visit her.'},
    ],
    check:{q:'_______ how to ride a horse.',o:['I wish I knew','I wish I know','I wish I would know','I wish I am knowing'],a:0,en:'wish + past',ar:'wish + الماضي'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'wish(es)',c:'v'},{t:'+',c:'p'},{t:'subject + past (were / could)',c:'k'}],
    compare:[
      {c1:"I don't have a car.",c2:'I wish I had a car.',ar:'الواقع ↔ التمنّي'},
      {c1:"I'm not tall.",c2:'I wish I were tall.',ar:'were'},
    ],
    examples:[
      {s:'Does Rhonda wish she made more money at her job?',tr:'هل تتمنّى روندا أن تكسب أكثر في عملها؟',ar:'wish she made',ok:true},
      {s:"I'm tired of all this rain. I wish it would stop.",tr:'تعبت من المطر، أتمنّى أن يتوقّف.',ar:'wish it would',ok:true},
      {s:'I wish I know how to swim.',wrong:'wish I know',right:'wish I knew',tr:'بعد wish نستخدم الماضي.',ok:false},
    ]
  },
  {
    title:'be used to / be accustomed to + -ing', ar:'التعوّد: be used to / be accustomed to + اسم أو فعل‑ing',
    rule:'تعني «معتاد على» شيء، وبعدها اسم أو فعل‑ing (وليس الفعل الأصلي): Mike is used to waking up early for class. · John isn\'t used to getting up at 6 a.m. لا تخلطها مع used to + فعل (كان يفعل في الماضي).',
    parts:[
      {t:'be used to + ‑ing',d:'Sue is a truck driver. She is used to driving long distances.'},
      {t:'be accustomed to + ‑ing',d:'Mike is accustomed to speaking three languages.'},
      {t:'النفي',d:"Jim isn't used to playing tennis. His arms are sore."},
    ],
    check:{q:"We aren't _______ studying much.",o:['used to','use to','used','using to'],a:0,en:'be used to + -ing',ar:'be used to + ‑ing'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'be (not) used to / accustomed to',c:'v'},{t:'+',c:'p'},{t:'noun / verb‑ing',c:'k'}],
    compare:[
      {c1:'I used to smoke. (كنت أدخّن)',c2:"I'm used to getting up early. (معتاد)",ar:'used to + فعل ↔ be used to + ‑ing'},
      {c1:'be used to',c2:'be accustomed to',ar:'نفس المعنى'},
    ],
    examples:[
      {s:'Mike is used to waking up early for class.',tr:'مايك معتاد على الاستيقاظ مبكراً.',ar:'is used to waking',ok:true},
      {s:"Steve isn't accustomed to driving on the left side of the road.",tr:'ستيف غير متعوّد على القيادة يساراً.',ar:"isn't accustomed to",ok:true},
      {s:"John isn't used to get up at 6 a.m.",wrong:'used to get',right:'used to getting',tr:'بعد be used to نستخدم ‑ing.',ok:false},
    ]
  }
],
l3:[
  {
    title:'Negative questions', ar:"الأسئلة المنفية: Isn't he … ? · Didn't you … ? · Why can't we … ?",
    rule:"نستخدم السؤال المنفي لنتأكّد من شيء نتوقّعه أو للتعجّب: Didn't he tell us to wear our seat belts? (أظنّه قال) · ومع why لنسأل عن السبب أو نقترح: Why can't we take the test tomorrow?",
    parts:[
      {t:"Isn't / Aren't …?",d:"Isn't Tom leaving for his vacation tomorrow?"},
      {t:"Didn't / Doesn't …?",d:"Didn't they eat all the pie? · Doesn't your flight leave in one hour?"},
      {t:"Why + negative",d:"Why doesn't Amy eat breakfast? · Why hasn't Mark finished his homework?"},
    ],
    check:{q:'_______ he a vice admiral?',o:["Isn't",'Is not','Not is',"Doesn't"],a:0,en:"negative question → Isn't",ar:"Isn't"},
    formula:[{t:"(Why +) aux + n't",c:'v'},{t:'+',c:'p'},{t:'subject',c:'s'},{t:'+',c:'p'},{t:'verb …?',c:'k'}],
    compare:[
      {c1:'Did you go to the mall? (سؤال عادي)',c2:"Didn't you go to the mall? (أتوقّع أنك ذهبت)",ar:'عادي ↔ منفي'},
      {c1:'You should call a mechanic.',c2:"Shouldn't you call a mechanic?",ar:'خبر ↔ سؤال منفي'},
    ],
    examples:[
      {s:"Haven't you flown in an airplane?",tr:'ألم تسافر بالطائرة من قبل؟',ar:"Haven't you",ok:true},
      {s:"Why didn't Mr. Smith finish his lunch?",tr:'لماذا لم ينهِ السيّد سميث غداءه؟',ar:"Why didn't",ok:true},
      {s:'Not is he a vice admiral?',wrong:'Not is he',right:"Isn't he",tr:"نستخدم الاختصار Isn't في البداية.",ok:false},
    ]
  },
  {
    title:"can't be / couldn't be (impossibility)", ar:"الاستحالة: can't be / couldn't be (مستحيل يكون)",
    rule:"نستخدمها لما نكون متأكّدين أنّ الشيء غير صحيح بناءً على دليل: The car can't be out of gas! I just filled it. · We can't be landing already. The plane just took off.",
    parts:[
      {t:"can't be + صفة",d:"I emptied the trash can yesterday. It can't be full already."},
      {t:"couldn't be + اسم",d:"That man looks very young. He couldn't be a grandfather."},
      {t:"can't be + ‑ing",d:"It's hot in here. The air conditioner can't be working."},
    ],
    check:{q:"Sue doesn't have a car. These _______ her car keys.",o:["couldn't be",'will be',"can't",'must be'],a:0,en:"impossible → couldn't be",ar:"مستحيل → couldn't be"},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:"can't / couldn't",c:'v'},{t:'+',c:'p'},{t:'be + adj / noun / ‑ing',c:'k'}],
    compare:[
      {c1:'He must be home. (متأكّد نعم)',c2:"He can't be home. (متأكّد لا)",ar:"must ↔ can't"},
      {c1:"It can't be true.",c2:"It couldn't be true.",ar:'نفس المعنى'},
    ],
    examples:[
      {s:"Ken's birthday can't be on February 30 because February doesn't have 30 days.",tr:'مستحيل يكون عيد ميلاد كِن 30 فبراير.',ar:"can't be",ok:true},
      {s:"I saw Andrea at work today. She can't be on vacation.",tr:'رأيت أندريا في العمل، مستحيل تكون في إجازة.',ar:"can't be",ok:true},
      {s:"Paul left two days ago. He can't is home yet.",wrong:"can't is",right:"can't be",tr:"بعد can't الفعل الأصلي be.",ok:false},
    ]
  },
  {
    title:'Nouns with -ness and -ment', ar:'تكوين الاسم: صفة + ‑ness · فعل + ‑ment',
    rule:'نضيف ‑ness للصفة لتصير اسماً: happy → happiness · kind → kindness · dark → darkness · polite → politeness · ill → illness. ونضيف ‑ment للفعل: agree → agreement · employ → employment · argue → argument · attach → attachment.',
    parts:[
      {t:'صفة + ness',d:'John is really happy. His happiness is good to see.'},
      {t:'فعل + ment',d:'Pat and Mike agreed that the agreement was good for both of them.'},
      {t:'تغيير الإملاء',d:'happy → happiness (y → i) · argue → argument (حذف e)'},
    ],
    check:{q:'People like him for his _______.',o:['kindness','kind','kindly','kinds'],a:0,en:'his + noun → kindness',ar:'بعد his → اسم'},
    formula:[{t:'adjective + ‑ness',c:'s'},{t:'·',c:'p'},{t:'verb + ‑ment',c:'v'},{t:'=',c:'p'},{t:'noun',c:'k'}],
    compare:[
      {c1:'It was very dark. (صفة)',c2:'under the cover of darkness (اسم)',ar:'صفة ↔ اسم'},
      {c1:'postpone (فعل)',c2:'postponement (اسم)',ar:'فعل ↔ اسم'},
    ],
    examples:[
      {s:'Sam had to go home due to a sudden illness.',tr:'اضطرّ سام للعودة بسبب مرض مفاجئ.',ar:'illness',ok:true},
      {s:'He will get a new assignment soon.',tr:'سيحصل على مهمّة جديدة قريباً.',ar:'assignment',ok:true},
      {s:'Customers expect to be treated with polite.',wrong:'with polite',right:'with politeness',tr:'بعد with نحتاج اسماً.',ok:false},
    ]
  }
],
l4:[
  {
    title:'Perfect modals (should have / could have + V3)', ar:'الأفعال الناقصة التامّة: should have · could have · ought to have + التصريف الثالث',
    rule:'نتكلّم عن الماضي: should have / ought to have + V3 = كان يجب (لكنه ما صار) · shouldn\'t have + V3 = ما كان يجب (لكنه صار) · could have + V3 = كان ممكن. You should have studied for the book quiz.',
    parts:[
      {t:'should have + V3 (ندم)',d:'I was late for work today. I should have woken up earlier.'},
      {t:"shouldn't have + V3",d:"The two players shouldn't have argued about the decision."},
      {t:'could have + V3 (إمكانية)',d:"I could have gone to college, but I didn't."},
    ],
    check:{q:'I _______ the police when I had the car accident.',o:['should have called','could call','ought to have call','should called'],a:0,en:'past regret → should have + V3',ar:'ندم ماضٍ → should have + V3'},
    formula:[{t:'should / could / ought to',c:'v'},{t:'+',c:'p'},{t:'(not) have',c:'k'},{t:'+',c:'p'},{t:'past participle',c:'s'}],
    compare:[
      {c1:'You should study. (الآن)',c2:'You should have studied. (فات الأوان)',ar:'حاضر ↔ ماضٍ'},
      {c1:'should have gone',c2:'could have gone',ar:'واجب ↔ إمكانية'},
    ],
    examples:[
      {s:'Pat could have become a doctor, but she decided to be an engineer.',tr:'كان بإمكان بات أن تصبح طبيبة لكنها اختارت الهندسة.',ar:'could have become',ok:true},
      {s:'She ought to have hidden her wallet better.',tr:'كان ينبغي أن تخفي محفظتها جيّداً.',ar:'ought to have hidden',ok:true},
      {s:'Jim should have fix the problem.',wrong:'should have fix',right:'should have fixed',tr:'بعد have التصريف الثالث.',ok:false},
    ]
  },
  {
    title:'Restrictive adjective clauses', ar:'جمل الصفة: who · whom · which · that (ويمكن حذفها إذا كانت مفعولاً)',
    rule:'جملة تصف الاسم وتحدّده: The car that we bought was blue. · What is the name of the base that David will train at? who / whom للأشخاص، which للأشياء، و that للاثنين. وإذا كانت الأداة مفعولاً نقدر نحذفها: The money (that) I left on the table.',
    parts:[
      {t:'who(m) / that للأشخاص',d:'The woman (whom) I sit next to in class is very intelligent.'},
      {t:'which / that للأشياء',d:'The club (which) I belong to has tennis and golf.'},
      {t:'حذف الأداة',d:'Tony made me an offer I couldn\'t refuse.'},
    ],
    check:{q:'Have you seen the money _______?',o:['I left on the table','that left on the table','which left on the table','who I left on the table'],a:0,en:'object clause → pronoun can drop',ar:'الأداة محذوفة + فاعل + فعل'},
    formula:[{t:'noun',c:'s'},{t:'+',c:'p'},{t:'(who / whom / which / that)',c:'k'},{t:'+',c:'p'},{t:'subject + verb',c:'v'}],
    compare:[
      {c1:'The salesman whom she spoke to was rude.',c2:'The salesman she spoke to was rude.',ar:'مع الأداة ↔ بدونها'},
      {c1:'who (أشخاص)',c2:'which (أشياء)',ar:'who ↔ which'},
    ],
    examples:[
      {s:'The hotel (that) we stayed at on our vacation was wonderful.',tr:'الفندق اللي نزلنا فيه في الإجازة كان رائعاً.',ar:'that we stayed at',ok:true},
      {s:'The candidate (whom) I didn\'t vote for won the election.',tr:'المرشّح اللي ما صوّت له فاز.',ar:'whom I didn\'t vote for',ok:true},
      {s:'Trisha was a girl who knew in high school.',wrong:'who knew',right:'(whom) I knew',tr:'نحتاج فاعلاً بعد الأداة: whom I knew.',ok:false},
    ]
  },
  {
    title:'Verb + object + to-infinitive', ar:'فعل + مفعول + to + فعل: ask / tell / want / expect / allow / warn … someone to do',
    rule:'بعض الأفعال يأتي بعدها شخص ثم to + الفعل: John advised me to speak with the boss. · The pilot instructed the passengers to keep their seat belts on. ومن هذه الأفعال: ask, tell, want, expect, allow, warn, advise, instruct, remind, persuade, teach, require. وللنفي: not to + فعل.',
    parts:[
      {t:'want / expect + مفعول + to',d:'My teacher wants me to study more. · Our teacher expects us to do two hours of homework.'},
      {t:'allow / ask + مفعول + to',d:"The supervisor doesn't allow us to leave early on Fridays."},
      {t:'not to',d:'My mother warned me not to drive during a flash flood.'},
    ],
    check:{q:'The drill sergeant is teaching us _______ a rifle.',o:['to use','use','using','to using'],a:0,en:'teach + object + to',ar:'teach + مفعول + to'},
    formula:[{t:'verb',c:'v'},{t:'+',c:'p'},{t:'object',c:'s'},{t:'+',c:'p'},{t:'(not) to + base verb',c:'k'}],
    compare:[
      {c1:'He wants to cut the grass. (هو)',c2:'He wants me to cut the grass. (أنا)',ar:'بدون مفعول ↔ مع مفعول'},
      {c1:'warned me to drive ✗ (للتحذير)',c2:'warned me not to drive ✓',ar:'النفي: not to'},
    ],
    examples:[
      {s:'That university requires you to study a foreign language.',tr:'تلك الجامعة تشترط أن تدرس لغة أجنبية.',ar:'requires you to',ok:true},
      {s:'Bill asked me to go to the movie with him.',tr:'طلب منّي بيل الذهاب للسينما معه.',ar:'asked me to',ok:true},
      {s:'My boss asked me working on Saturday again.',wrong:'asked me working',right:'asked me to work',tr:'بعد asked + مفعول نستخدم to + الفعل.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WO — رتّب الجملة (word order)
// ═══════════════════════════════════════
const WO={
l1:[
  {words:["It's",'likely','that','it','will','rain','this','afternoon'],ans:"It's likely that it will rain this afternoon.",tr:'من المحتمل أن تمطر بعد الظهر.',ar:"It's likely that"},
  {words:['Larry','wants','to','attend','either','West','Point','or','the','Air','Force','Academy'],ans:'Larry wants to attend either West Point or the Air Force Academy.',tr:'لاري يريد الالتحاق إمّا بويست بوينت أو أكاديمية سلاح الجو.',ar:'either … or'},
  {words:['Both','Jim','and','Diane','are','going','to','Houston'],ans:'Both Jim and Diane are going to Houston.',tr:'جيم وديان كلاهما ذاهبان إلى هيوستن.',ar:'both … and'},
  {words:['Jill','is','not','only','kind','but','also','beautiful'],ans:'Jill is not only kind but also beautiful.',tr:'جيل ليست لطيفة فقط بل جميلة أيضاً.',ar:'not only … but also'},
  {words:['That','dog','is','neither','friendly','nor','well-trained'],ans:'That dog is neither friendly nor well-trained.',tr:'ذلك الكلب لا ودود ولا مدرّب.',ar:'neither … nor'},
  {words:['Kay','asked','Lt','Ray','when','the','parade','started'],ans:'Kay asked Lt Ray when the parade started.',tr:'سألت كاي الملازم راي متى بدأ الاستعراض.',ar:'reported question'},
  {words:['Bob','asked','Steve','if','he','was','in','the','military'],ans:'Bob asked Steve if he was in the military.',tr:'سأل بوب ستيف إن كان في الجيش.',ar:'asked if'},
],
l2:[
  {words:['If','I','had','money','I','would','buy','a','ticket'],ans:'If I had money, I would buy a ticket.',tr:'لو عندي فلوس لاشتريت تذكرة.',ar:'unreal conditional'},
  {words:['If','I','were','you','I','would','go','to','the','gym'],ans:'If I were you, I would go to the gym.',tr:'لو كنت مكانك لذهبت للنادي.',ar:'If I were you'},
  {words:['I','wish','I','were','a','sports','champion'],ans:'I wish I were a sports champion.',tr:'أتمنّى لو كنت بطلاً رياضياً.',ar:'wish'},
  {words:['I','wish','I','knew','how','to','ride','a','horse'],ans:'I wish I knew how to ride a horse.',tr:'أتمنّى لو أعرف ركوب الخيل.',ar:'wish + past'},
  {words:['Mike','is','used','to','waking','up','early'],ans:'Mike is used to waking up early.',tr:'مايك معتاد على الاستيقاظ مبكراً.',ar:'be used to + ‑ing'},
  {words:['John',"isn't",'used','to','getting','up','at','6','a.m.'],ans:"John isn't used to getting up at 6 a.m.",tr:'جون غير معتاد على الاستيقاظ السادسة.',ar:"isn't used to"},
  {words:['Watch','out','That','truck','is','going','to','run','the','red','light'],ans:'Watch out! That truck is going to run the red light.',tr:'انتبه! تلك الشاحنة ستقطع الإشارة.',ar:'warning'},
],
l3:[
  {words:["Didn't",'he','tell','us','to','wear','our','seat','belts'],ans:"Didn't he tell us to wear our seat belts?",tr:'ألم يقل لنا أن نربط الأحزمة؟',ar:'negative question'},
  {words:['Why',"can't",'we','take','the','test','tomorrow'],ans:"Why can't we take the test tomorrow?",tr:'لماذا لا نستطيع أداء الاختبار غداً؟',ar:"Why can't"},
  {words:['The','library',"can't",'be','closed','today'],ans:"The library can't be closed today.",tr:'مستحيل تكون المكتبة مغلقة اليوم.',ar:"can't be"},
  {words:['She',"couldn't",'be','a','general'],ans:"She couldn't be a general.",tr:'لا يمكن أن تكون جنرالاً.',ar:"couldn't be"},
  {words:['To','tell','you','the','truth','I','like','lemons'],ans:'To tell you the truth, I like lemons.',tr:'بصراحة، أحبّ الليمون.',ar:'to tell you the truth'},
  {words:['His','happiness','is','good','to','see'],ans:'His happiness is good to see.',tr:'سعادته جميلة للرؤية.',ar:'‑ness'},
  {words:['Pat','and','Mike','reached','an','agreement'],ans:'Pat and Mike reached an agreement.',tr:'توصّل بات ومايك إلى اتّفاق.',ar:'‑ment'},
],
l4:[
  {words:['You','should','have','studied','for','the','book','quiz'],ans:'You should have studied for the book quiz.',tr:'كان يجب أن تذاكر لاختبار الكتاب.',ar:'should have'},
  {words:['I','could','have','gone','to','college','but','I',"didn't"],ans:"I could have gone to college, but I didn't.",tr:'كان بإمكاني الذهاب للجامعة لكني لم أذهب.',ar:'could have'},
  {words:['The','car','that','we','bought','was','blue'],ans:'The car that we bought was blue.',tr:'السيّارة اللي اشتريناها كانت زرقاء.',ar:'that'},
  {words:['The','club','I','belong','to','has','tennis','and','golf'],ans:'The club I belong to has tennis and golf.',tr:'النادي اللي أنتمي له فيه تنس وغولف.',ar:'adjective clause'},
  {words:['The','pilot','instructed','the','passengers','to','keep','their','seat','belts','on'],ans:'The pilot instructed the passengers to keep their seat belts on.',tr:'طلب الطيّار من الركّاب إبقاء الأحزمة مربوطة.',ar:'verb + object + to'},
  {words:['My','mother','warned','me','not','to','drive'],ans:'My mother warned me not to drive.',tr:'حذّرتني أمّي من القيادة.',ar:'not to'},
  {words:['All','of','a','sudden','a','man','ran','in','front','of','my','car'],ans:'All of a sudden, a man ran in front of my car.',tr:'فجأة ركض رجل أمام سيّارتي.',ar:'all of a sudden'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  // Exercise A — اختر الأفضل
  {q:"Calvin's looking for a job as an airline pilot. He's already _______ the necessary experience and pilot's license.",o:['acquired','appointed','designed','voted'],a:0,en:'got → acquired',ar:'اكتسب',tr:'كالفن اكتسب الخبرة ورخصة الطيران.'},
  {q:"Ed has completed all of the required training in automobile repair. Now, he's _______ mechanic.",o:['a qualified','an ineligible','a political','a current'],a:0,en:'completed training → qualified',ar:'مؤهَّل',tr:'أكمل إد التدريب، فهو ميكانيكي مؤهَّل.'},
  {q:"Dave's interested in designing and building machines. He'll probably get a degree in _______.",o:['engineering','biology','chemistry','sociology'],a:0,en:'machines → engineering',ar:'الهندسة',tr:'ديف يهتمّ بتصميم الآلات، سيدرس الهندسة.'},
  {q:'Delia occasionally writes magazine articles, but her _______ occupation is managing a travel agency.',o:['primary','social','academic','eligible'],a:0,en:'main job → primary',ar:'الرئيسي',tr:'عملها الرئيسي إدارة وكالة سفر.'},
  {q:'The Air Force Academy is the newest US Service Academy. It was _______ in 1954.',o:['established','voted','motivated','elected'],a:0,en:'founded → established',ar:'أُسّست',tr:'أُسّست أكاديمية سلاح الجو عام 1954.'},
  {q:'The President of the United States has the authority to _______ people to some government positions.',o:['name','design','reach','vote'],a:0,en:'appoint → name',ar:'يعيّن',tr:'للرئيس صلاحية تعيين أشخاص في مناصب.'},
  {q:"Sam attended one year of college, but he didn't receive a degree. He's not a college _______.",o:['graduate','leader','candidate','scientist'],a:0,en:'degree → graduate',ar:'خرّيج',tr:'سام ليس خرّيج جامعة.'},
  {q:'Students in officer training programs must take courses in military _______.',o:['science','biology','anthropology','economics'],a:0,en:'military science',ar:'العلوم العسكرية',tr:'يدرس طلاب الضبّاط العلوم العسكرية.'},
  {q:"Jan doesn't study as much as she should. She's smart, but she just isn't _______.",o:['motivated','eligible','current','qualified'],a:0,en:"doesn't study → not motivated",ar:'متحمّسة',tr:'جان ذكية لكنها غير متحمّسة.'},
  {q:"Chris loves _______, so he'll probably study economics.",o:['money','animals','people','plants'],a:0,en:'economics → money',ar:'المال',tr:'كريس يحبّ المال، سيدرس الاقتصاد.'},
  {q:"The coach is important, but it's also important to have one player who's the team _______.",o:['leader','appointee','candidate','program'],a:0,en:'team leader',ar:'قائد الفريق',tr:'مهمّ وجود لاعب قائد للفريق.'},
  {q:"This class doesn't last all year. It only lasts for one _______.",o:['semester','appointment','program','campaign'],a:0,en:'part of year → semester',ar:'فصل دراسي',tr:'هذا المقرّر فصل دراسي واحد فقط.'},
  {q:"Mike would like to teach at a university. He'd like to have _______ position.",o:['an academic','a political','a current','a primary'],a:0,en:'university → academic',ar:'أكاديمي',tr:'مايك يريد منصباً أكاديمياً.'},
  // Exercise B — الجواب المناسب
  {q:"Did Julie get the job? — No, she didn't have all of the necessary _______.",o:['qualifications','academies','programs','strategies'],a:0,en:'job → qualifications',ar:'مؤهّلات',tr:'لم تحصل جولي على الوظيفة لنقص المؤهّلات.'},
  {q:"Where will Brian go to school next year? — He'll _______.",o:['attend the academy','take one semester','be qualified','make an appointment'],a:0,en:'school → attend the academy',ar:'يلتحق بالأكاديمية',tr:'سيلتحق بالأكاديمية.'},
  {q:'Did your parents miss their plane? — No, they _______ on time.',o:['reached the airport','named the person','designed the house','established a business'],a:0,en:'arrive → reached',ar:'وصلوا',tr:'لا، وصلوا المطار في الوقت.'},
  {q:"What are you studying in your biology class? — I'm studying _______.",o:['plants','weapons','history','uniforms'],a:0,en:'biology → plants',ar:'النباتات',tr:'ماذا تدرس في الأحياء؟ النباتات.'},
  {q:"What is a coach's job? — He has to _______ the team.",o:['motivate','elect','vote','acquire'],a:0,en:'coach → motivate',ar:'يحفّز',tr:'المدرّب يحفّز الفريق.'},
  {q:"Do you think General Smith's plan is good? — Yes, it's a good _______.",o:['strategy','leader','semester','qualification'],a:0,en:'plan → strategy',ar:'استراتيجية',tr:'نعم، استراتيجية جيّدة.'},
  // Exercise C — أدوات الربط المزدوجة
  {q:'Amy likes to play both soccer and _______.',o:['basketball','swimming','to run','running'],a:0,en:'parallel: noun + noun',ar:'نفس النوع',tr:'آيمي تحبّ كرة القدم والسلّة.'},
  {q:"Brian doesn't drink either coffee or tea. Brian likes _______.",o:['neither coffee nor tea','both coffee and tea','coffee but not tea','either coffee nor tea'],a:0,en:'neither … nor',ar:'لا … ولا',tr:'براين لا يحبّ القهوة ولا الشاي.'},
  {q:'Neither the doctor nor the nurses _______ been to the new hospital.',o:['have','has','to have','having'],a:0,en:'nearest subject (nurses) → have',ar:'الفعل حسب الأقرب',tr:'لا الطبيب ولا الممرّضات زاروا المستشفى الجديد.'},
  {q:'We need to not only repair but also paint the door. We need to _______.',o:['both paint and repair','neither paint nor repair','paint but not repair','either paint or repair'],a:0,en:'not only … but also = both',ar:'الاثنين',tr:'نحتاج الإصلاح والدهان معاً.'},
  // Exercise D — الجملة الصحيحة
  {q:'Which sentence is correct? (Bob)',o:['Bob is both tall and handsome.','Bob is both smart and a teacher.','Bob is both eating dinner and ice cream.','Bob is both tall or handsome.'],a:0,en:'parallel adjectives',ar:'صفتان',tr:'بوب طويل ووسيم.'},
  {q:'Which sentence is correct? (John / Steve)',o:['Either John or Steve is coming.','Either John or Steve are coming.','Either John and Steve is coming.','Neither John or Steve is coming.'],a:0,en:'either … or + singular',ar:'either … or',tr:'إمّا جون أو ستيف قادم.'},
  {q:'Which sentence is correct? (single)',o:['She asked me if I was single.','She asked me if whether I was single.','She asked me was I single.','She asked me if was I single.'],a:0,en:'asked + if + statement',ar:'asked if',tr:'سألتني إن كنت أعزب.'},
  {q:'Which sentence is correct? (team)',o:["It's doubtful that my team will win the game tomorrow.",'It doubtful that win the game tomorrow my team.',"It's doubtful will win my team tomorrow the game.","It's doubtful that will my team win."],a:0,en:"It's + adj + that + clause",ar:"It's … that",tr:'من المشكوك أن يفوز فريقي.'},
  // Exercise E — likely / doubtful
  {q:"PFC Marley is one of the best soldiers in his unit. It's _______ that he'll be promoted soon.",o:['likely','doubtful','unlikely','impossible'],a:0,en:'best soldier → likely',ar:'محتمل',tr:'من المحتمل أن يُرقّى قريباً.'},
  {q:"Every time Carla eats strawberries, her throat gets swollen. It's _______ that she's allergic to strawberries.",o:['likely','unlikely','doubtful','false'],a:0,en:'swollen → likely',ar:'محتمل',tr:'من المحتمل أنّ عندها حساسية من الفراولة.'},
  {q:"Bob's football team has lost every game this season. It's _______ that they're not very good.",o:['clear','doubtful','unlikely','impossible'],a:0,en:'lost every game → clear',ar:'واضح',tr:'من الواضح أنّ فريقهم ليس جيّداً.'},
  // Exercise G — السؤال المنقول
  {q:'"Are you in the military?" → Bob asked Steve _______.',o:['if he was in the military','if was he in the military','are you in the military','if he is in the military?'],a:0,en:'if + subject + past',ar:'if + فاعل + ماضٍ',tr:'سأل بوب ستيف إن كان في الجيش.'},
  {q:'"How many children do you have?" → Pat asked Paul _______.',o:['how many children he had','how many children did he have','how many children he has had','how many children do you have'],a:0,en:'wh + subject + past',ar:'الأداة + فاعل + ماضٍ',tr:'سأل بات بول كم طفلاً عنده.'},
  {q:'"What time will the luncheon be tomorrow?" → Mike asked Jill what time the luncheon _______ tomorrow.',o:['would be','will be','was be','is'],a:0,en:'will → would',ar:'will → would',tr:'سأل مايك جيل متى سيكون الغداء.'},
  {q:'"Can the children help clean up?" → She asked him _______ help clean up.',o:['if the children could','if could the children','can the children','if the children can to'],a:0,en:'can → could',ar:'can → could',tr:'سألته إن كان الأطفال يستطيعون المساعدة.'},
  {q:'"Does the car have a full tank?" → Brett asked Sandy _______ a full tank.',o:['if the car had','if does the car have','does the car have','if the car has had'],a:0,en:'does … have → had',ar:'does have → had',tr:'سأل بريت ساندي إن كان الخزّان ممتلئاً.'},
],
l2:[
  // Exercise A — اختر الأفضل
  {q:"Let's drive to the _______ and go swimming in the ocean.",o:['coast','flood','barricade','hazard'],a:0,en:'ocean → coast',ar:'الساحل',tr:'لنذهب للساحل ونسبح.'},
  {q:'The accident caused a lot of _______ to my car.',o:['damage','hazard','danger','warning'],a:0,en:'accident → damage',ar:'ضرر',tr:'الحادث سبّب ضرراً كبيراً لسيّارتي.'},
  {q:'The sun _______ in the east and goes down in the west.',o:['rises','flashes','strikes','floods'],a:0,en:'sun → rises',ar:'تشرق',tr:'تشرق الشمس من الشرق.'},
  {q:'My father _______ us not to play near the road.',o:['warned','wished','barricaded','forecast'],a:0,en:'not to → warned',ar:'حذّرنا',tr:'حذّرنا أبي من اللعب قرب الطريق.'},
  {q:'The police are _______ barricades on the flooded streets.',o:['setting up','warning','flashing','striking'],a:0,en:'barricades → set up',ar:'ينصبون',tr:'الشرطة تنصب حواجز في الشوارع المغمورة.'},
  {q:'Robert is a weatherman. He _______.',o:['reports the daily conditions','repairs damaged buildings','teaches biology','sets up barricades'],a:0,en:'weatherman → reports',ar:'ينقل حالة الطقس',tr:'روبرت مذيع نشرة جوّية.'},
  {q:'Two days of heavy rain caused _______ in the downtown area.',o:['flooding','sleeting','hailing','drizzling'],a:0,en:'heavy rain → flooding',ar:'فيضانات',tr:'يومان من المطر الغزير سبّبا فيضانات.'},
  {q:"The _______ may change to heavy rain. You'd better take an umbrella.",o:['drizzle','evacuation','flash','barricade'],a:0,en:'light rain → drizzle',ar:'الرذاذ',tr:'الرذاذ قد يتحوّل لمطر غزير.'},
  {q:'The _______ conditions make it dangerous to drive.',o:['foggy','likely','visible','favorable'],a:0,en:'dangerous → foggy',ar:'ضبابية',tr:'الأجواء الضبابية تجعل القيادة خطرة.'},
  {q:'The police set up _______ to block the road.',o:['a barricade','an evacuation','a hazard','a forecast'],a:0,en:'block → barricade',ar:'حاجز',tr:'نصبت الشرطة حاجزاً لإغلاق الطريق.'},
  {q:'Watch the _______ if you want to know what the weather will be like tomorrow.',o:['forecast','hurricane','drizzle','barricade'],a:0,en:'tomorrow weather → forecast',ar:'النشرة الجوّية',tr:'شاهد النشرة الجوّية لتعرف طقس الغد.'},
  {q:'We _______ the Rooney family at the movie theater last night.',o:['ran into','set up','got used to','took precautions'],a:0,en:'met by chance → ran into',ar:'صادفنا',tr:'صادفنا عائلة روني في السينما.'},
  {q:"It's _______ that Ronaldo will arrive before 1400.",o:['unlikely','hazardous','visible','foggy'],a:0,en:"It's + adj + that",ar:'غير محتمل',tr:'من غير المحتمل أن يصل قبل الثانية.'},
  {q:'The child was frightened by the sound of _______.',o:['thunder','lightning','fog','drizzle'],a:0,en:'sound → thunder',ar:'الرعد',tr:'خاف الطفل من صوت الرعد.'},
  {q:"It's a _______ that Mr. Brown works for the government.",o:['fact','forecast','wish','hazard'],a:0,en:'true → fact',ar:'حقيقة',tr:'من الحقائق أنّ السيّد براون يعمل للحكومة.'},
  // Exercise B — الجواب المناسب
  {q:'The whole city is visible from the top of the mountain. — You can _______.',o:['see it','hear it','visit it','touch it'],a:0,en:'visible → see',ar:'تراها',tr:'المدينة كلّها مرئية من قمّة الجبل.'},
  {q:"Do you hear the fire alarm? — Yes, we'd better _______ the building.",o:['evacuate','strike','set up','barricade'],a:0,en:'fire alarm → evacuate',ar:'نخلي',tr:'هل تسمع إنذار الحريق؟ نعم، يجب أن نخلي المبنى.'},
  {q:"It's sunny and warm without a cloud in the sky! — I know. The conditions are very _______ today.",o:['favorable','severe','invisible','hazardous'],a:0,en:'sunny → favorable',ar:'مواتية',tr:'الأجواء ممتازة اليوم.'},
  {q:"I just heard a tornado warning on the radio. — We'd better _______.",o:['move to a safe place','call them tomorrow','eat dinner soon','set up a barbecue'],a:0,en:'warning → safe place',ar:'نذهب لمكان آمن',tr:'سمعت تحذير إعصار، لنذهب لمكان آمن.'},
  {q:"It looks like your car struck a tree. — It did, and there's a lot of _______.",o:['damage','thunder','fog','drizzle'],a:0,en:'struck → damage',ar:'ضرر',tr:'يبدو أنّ سيّارتك ضربت شجرة. نعم، والضرر كبير.'},
  {q:'When did you set up the training program? — We _______ it in 1972.',o:['established','bought','repaired','evacuated'],a:0,en:'set up = established',ar:'أسّسناه',tr:'متى أسّستم البرنامج؟ عام 1972.'},
  // Exercise D — الجملة الصحيحة
  {q:'Which sentence is correct? (horse)',o:['I wish I knew how to ride a horse.','I wish I know how to ride a horse.','I wish I would know how to ride a horse.','I wish I knowing how to ride a horse.'],a:0,en:'wish + past',ar:'wish + الماضي',tr:'أتمنّى لو أعرف ركوب الخيل.'},
  {q:'Which sentence is correct? (studying)',o:["We aren't used to studying much.","We aren't use to studying much.","We aren't used studying much.","We aren't used to study much."],a:0,en:'be used to + -ing',ar:'used to + ‑ing',tr:'لسنا معتادين على المذاكرة كثيراً.'},
  {q:'Which sentence is correct? (beach)',o:['She would go to the beach if the weather were nicer.','She will go to the beach if the weather was nicer.','She can go to the beach if the weather would be nicer.','She would go to the beach if the weather is nicer.'],a:0,en:'would … if + were',ar:'would + if were',tr:'كانت ستذهب للشاطئ لو كان الطقس أجمل.'},
  {q:'Which sentence is correct? (map)',o:['If I had a map, I could find the museum.','If I would have a map, I can find the museum.','If I have a map, I would find the museum.','If I had a map, I can find the museum.'],a:0,en:'If + past, could',ar:'If + ماضٍ، could',tr:'لو كانت معي خريطة لوجدت المتحف.'},
  // Exercise E — صح / خطأ
  {q:'"If I had a pen, I could write down your address." — Do I have a pen?',o:['No','Yes'],a:0,en:'unreal → no pen',ar:'لا (غير واقعي)',tr:'لو معي قلم… يعني ما معي قلم.'},
  {q:'"He would be on television if he were an actor." — Is he an actor?',o:['No','Yes'],a:0,en:'unreal → not an actor',ar:'ليس ممثّلاً',tr:'هو ليس ممثّلاً.'},
  {q:'"Ms. Brown wishes she had a new car." — Does she have a new car?',o:['No','Yes'],a:0,en:'wish → no',ar:'لا',tr:'السيّدة براون تتمنّى سيّارة جديدة، إذن ليس عندها.'},
  // Exercise F — الفعل الصحيح
  {q:'If I _______ you, I would go to the gym and eat healthier food. (be)',o:['were','am','was being','be'],a:0,en:'If I were you',ar:'were',tr:'لو كنت مكانك لذهبت للنادي.'},
  {q:'Lisa could graduate if she _______ classes in the summer. (take)',o:['took','takes','would take','take'],a:0,en:'If + past',ar:'الماضي',tr:'كانت ليزا ستتخرّج لو درست صيفاً.'},
  {q:'What would you do if you _______ a fly in your soup? (find)',o:['found','find','would find','finding'],a:0,en:'If + past',ar:'الماضي',tr:'ماذا ستفعل لو وجدت ذبابة في حسائك؟'},
  {q:'I wish I _______ more time to study for my test tomorrow. (have)',o:['had','have','would had','having'],a:0,en:'wish + past',ar:'wish + الماضي',tr:'أتمنّى لو عندي وقت أكثر للمذاكرة.'},
  {q:'Chad might get a promotion if he _______ more training. (get)',o:['got','gets','would get','getting'],a:0,en:'If + past',ar:'الماضي',tr:'ربما يترقّى تشاد لو تلقّى تدريباً أكثر.'},
  {q:'Tina might be a teacher if she _______ in the Navy. (not be)',o:["weren't","isn't","wasn't being",'not were'],a:0,en:"If + weren't",ar:"weren't",tr:'ربما كانت تينا معلّمة لو لم تكن في البحرية.'},
],
l3:[
  // Exercise A — اختر الأفضل
  {q:'This computer training will really _______ you in your job.',o:['benefit','concern','agree','fire'],a:0,en:'help → benefit',ar:'يفيدك',tr:'هذا التدريب سيفيدك في عملك.'},
  {q:"Do you know the company's _______ on taking long vacations?",o:['policy','behavior','employer','point'],a:0,en:'rule → policy',ar:'سياسة',tr:'هل تعرف سياسة الشركة في الإجازات الطويلة؟'},
  {q:'You can buy a new car _______ you have a good job.',o:['now that','all of a sudden','on the other hand','such as'],a:0,en:'because now → now that',ar:'بما أنّ',tr:'تستطيع شراء سيّارة بما أنّ عندك وظيفة جيّدة.'},
  {q:"One of a manager's jobs is to _______ employees about their careers.",o:['advise','fire','observe','hire'],a:0,en:'help with careers → advise',ar:'ينصح',tr:'من مهامّ المدير نصح الموظّفين.'},
  {q:'Ken is opening his own business. He needs to _______ several employees.',o:['hire','point out','get rid of','fire'],a:0,en:'new business → hire',ar:'يوظّف',tr:'كِن يفتح مشروعاً، يحتاج توظيف موظّفين.'},
  {q:"Let's go to Mason's Restaurant. The food is great and the service is _______.",o:['excellent','definite','sudden','unemployed'],a:0,en:'great → excellent',ar:'ممتازة',tr:'الطعام رائع والخدمة ممتازة.'},
  {q:'Now we are sure. The wedding will _______ take place in May.',o:['definitely','mainly','personally','chiefly'],a:0,en:'sure → definitely',ar:'بالتأكيد',tr:'الآن متأكّدون، العرس بالتأكيد في مايو.'},
  {q:'The furniture store is the biggest _______ in town.',o:['employer','supervisor','unemployment','employee'],a:0,en:'gives jobs → employer',ar:'صاحب عمل',tr:'متجر الأثاث أكبر جهة توظيف في المدينة.'},
  {q:'Lisa and I both think that our supervisor is great. We _______ with each other.',o:['agree','supervise','convince','disagree'],a:0,en:'both think → agree',ar:'نتّفق',tr:'ليزا وأنا متّفقتان.'},
  {q:'The teacher gave many examples to explain the grammar _______.',o:['point','benefit','head','policy'],a:0,en:'grammar point',ar:'النقطة',tr:'أعطى المعلّم أمثلة لشرح النقطة النحوية.'},
  {q:'I like my new job, but I have _______ about my salary.',o:['concerns','policies','employee','benefits'],a:0,en:'worry → concerns',ar:'مخاوف',tr:'أحبّ عملي لكن لديّ مخاوف بشأن الراتب.'},
  {q:"The owner of the company doesn't need to buy a plane ticket. He has a _______ airplane.",o:['personal','main','definite','chief'],a:0,en:'his own → personal',ar:'خاصّة',tr:'صاحب الشركة عنده طائرة خاصّة.'},
  {q:'My friends think John is the best candidate. _______, I disagree.',o:['Personally','Definite','Likely','Mainly'],a:0,en:'my opinion → personally',ar:'شخصياً',tr:'شخصياً، أنا لا أتّفق.'},
  {q:"John lost his job. He's very unhappy about being _______.",o:['unemployed','definite','personal','employed'],a:0,en:'lost job → unemployed',ar:'عاطل',tr:'جون فقد وظيفته، حزين لكونه عاطلاً.'},
  // Exercise B — الجواب المناسب
  {q:"I'm new here. Can you point out the cafeteria? — Yes, I _______.",o:['can show you where it is','can call it for you','might take the test','will be back later'],a:0,en:'point out = show',ar:'أريك مكانه',tr:'هل تريني الكافتيريا؟ نعم.'},
  {q:"Are we allowed to use the telephone in the classroom? — No, we aren't _______.",o:['permitted','concerned','convinced','employed'],a:0,en:'allowed = permitted',ar:'مسموح',tr:'لا، غير مسموح.'},
  {q:"Are there many people without jobs in this part of the country? — No, _______ isn't a problem.",o:['unemployment','the policy','the supervisor','our agreement'],a:0,en:'without jobs → unemployment',ar:'البطالة',tr:'البطالة ليست مشكلة هنا.'},
  {q:"Have the officials finished meeting? — Yes. They've reached _______.",o:['an agreement','a benefit','a hazard','an electrician'],a:0,en:'reach an agreement',ar:'اتّفاق',tr:'نعم، توصّلوا لاتّفاق.'},
  {q:'Has Sandra bought her plane tickets? — No, her vacation plans are still _______.',o:['indefinite','excellent','definite','correct'],a:0,en:'not decided → indefinite',ar:'غير محدّدة',tr:'خططها ما زالت غير محدّدة.'},
  {q:"Scott and Mark don't agree on how to solve the problem. — They each have a different _______.",o:['point of view','disagreement','employer','appointment'],a:0,en:"don't agree → point of view",ar:'وجهة نظر',tr:'لكلّ واحد وجهة نظر مختلفة.'},
  // Exercise C — ‑ment
  {q:'A: Did Sally and Brenda argue about something yesterday? B: Yes, I think their _______ was over the project.',o:['argument','arguement','arguing','argue'],a:0,en:'argue → argument (drop e)',ar:'argument',tr:'نعم، كان خلافهما حول المشروع.'},
  {q:'A: I heard you might postpone your wedding. B: Yes, a _______ is needed to give us more time to plan.',o:['postponement','postpone','postponing','postponed'],a:0,en:'postpone → postponement',ar:'تأجيل',tr:'نعم، نحتاج تأجيلاً لنخطّط أكثر.'},
  {q:"A: Did you attach my orders to the e-mail? B: Sorry. I forgot the _______.",o:['attachment','attach','attaching','attached'],a:0,en:'attach → attachment',ar:'المرفق',tr:'آسف، نسيت المرفق.'},
  {q:'A: Didn\'t you advertise your new business? B: Yes, but the newspaper _______ was incorrect.',o:['advertisement','advertise','advertising','advertised'],a:0,en:'advertise → advertisement',ar:'الإعلان',tr:'نعم، لكن إعلان الجريدة كان خاطئاً.'},
  // Exercise D — ‑ness أو صفة
  {q:"The enemy couldn't see the soldiers because they were moving under the cover of _______.",o:['darkness','dark','darkly','darken'],a:0,en:'of + noun',ar:'الظلام',tr:'لم يرَ العدوّ الجنود لأنهم تحرّكوا تحت الظلام.'},
  {q:'Holding the door for older people is very _______.',o:['polite','politeness','politely','politer'],a:0,en:'very + adjective',ar:'مهذّب',tr:'فتح الباب لكبار السنّ تصرّف مهذّب.'},
  {q:'His wonderful family brings him a lot of _______.',o:['happiness','happy','happily','happier'],a:0,en:'a lot of + noun',ar:'سعادة',tr:'عائلته تجلب له سعادة كبيرة.'},
  {q:'Mr. Green has been _______ for two weeks. He should see a doctor.',o:['ill','illness','illy','ills'],a:0,en:'be + adjective',ar:'مريض',tr:'السيّد غرين مريض منذ أسبوعين.'},
  {q:'Customers expect to be treated with _______ by the hotel employees.',o:['politeness','polite','politely','politer'],a:0,en:'with + noun',ar:'أدب',tr:'يتوقّع الزبائن معاملتهم بأدب.'},
  // Exercise E — السؤال المنفي
  {q:'Tom is leaving for his vacation tomorrow. → _______ for his vacation tomorrow?',o:["Isn't Tom leaving","Doesn't Tom leaving","Tom isn't leaving","Not is Tom leaving"],a:0,en:"is → Isn't",ar:"Isn't",tr:'أليس توم مسافراً غداً؟'},
  {q:'They ate all the pie. → _______ all the pie?',o:["Didn't they eat","Didn't they ate","Weren't they eat","Don't they ate"],a:0,en:"ate → Didn't + base",ar:"Didn't + الفعل الأصلي",tr:'ألم يأكلوا كلّ الفطيرة؟'},
  {q:'You should call a mechanic. → _______ a mechanic?',o:["Shouldn't you call","Don't you should call","Should you not to call","Shouldn't you to call"],a:0,en:"should → Shouldn't",ar:"Shouldn't",tr:'ألا يجب أن تتّصل بميكانيكي؟'},
  {q:"Amy doesn't eat breakfast. (Why) → _______ breakfast?",o:["Why doesn't Amy eat","Why Amy doesn't eat","Why don't Amy eats","Why doesn't Amy eats"],a:0,en:"Why + doesn't + subject + base",ar:"Why doesn't",tr:'لماذا لا تفطر آيمي؟'},
  // Exercise F — اختر الأفضل
  {q:'_______ he a vice admiral?',o:["Isn't",'Is not','Not is',"Doesn't"],a:0,en:"Isn't",ar:"Isn't",tr:'أليس هو نائب أدميرال؟'},
  {q:'People like him for his _______.',o:['kindness','kind','kindly','kinds'],a:0,en:'his + noun',ar:'لطفه',tr:'يحبّه الناس للطفه.'},
  {q:"Sue doesn't have a car. These _______ her car keys.",o:["couldn't be",'will be',"can't",'must be'],a:0,en:"impossible → couldn't be",ar:"couldn't be",tr:'لا يمكن أن تكون مفاتيحها.'},
  {q:'He will get a new _______ soon.',o:['assignment','assigned','assign','assigning'],a:0,en:'a + noun',ar:'مهمّة',tr:'سيحصل على مهمّة جديدة قريباً.'},
  {q:'I saw Andrea at work today. She _______ be on vacation.',o:["can't","wouldn't",'not could','must'],a:0,en:"impossible → can't",ar:"can't",tr:'رأيت أندريا في العمل، مستحيل تكون في إجازة.'},
  {q:'_______ go to the mall last night?',o:["Didn't you","Don't you","Weren't you","Haven't you"],a:0,en:"last night → Didn't",ar:"Didn't",tr:'ألم تذهب للسوق البارحة؟'},
  // Exercise G — can't be (السبب)
  {q:"The bank says there's no money in my account, but that couldn't be true because I _______.",o:['deposited my paycheck this morning','spent all my money on car repairs','just bought a new house','lost my job'],a:0,en:'deposited → impossible',ar:'أودعت راتبي',tr:'مستحيل، لأني أودعت راتبي صباحاً.'},
  {q:"That boy who is playing basketball can't be Paul's son because _______.",o:['Paul only has daughters','Paul has several sons',"Paul's son loves sports",'Paul is tall'],a:0,en:'only daughters → impossible',ar:'عنده بنات فقط',tr:'مستحيل يكون ابنه، بول عنده بنات فقط.'},
  {q:"The boys couldn't be playing soccer because _______.",o:["they don't have a ball","it's their favorite sport",'they are only 12 years old','it is sunny'],a:0,en:'no ball → impossible',ar:'ما عندهم كرة',tr:'مستحيل يلعبون، ما عندهم كرة.'},
],
l4:[
  // Exercise A — اختر الأفضل
  {q:'A good teacher must be able to _______ the students in the class.',o:['control','spoil','remind','blame'],a:0,en:'class → control',ar:'يسيطر على',tr:'المعلّم الجيّد يسيطر على الفصل.'},
  {q:'The door handle was stuck, but I was able to _______ it open.',o:['force','fire','attach','carry'],a:0,en:'stuck → force',ar:'أفتحه بالقوّة',tr:'مقبض الباب عالق لكني فتحته بالقوّة.'},
  {q:'After they sell the business, each of the three owners will get a _______ of the money.',o:['share','point','detail','memory'],a:0,en:'part → share',ar:'حصّة',tr:'كلّ مالك سيأخذ حصّة من المال.'},
  {q:"Ralph uses a wheelchair because he's _______.",o:['disabled','ineligible','personal','deaf'],a:0,en:'wheelchair → disabled',ar:'من ذوي الإعاقة',tr:'رالف يستخدم كرسيّاً متحرّكاً.'},
  {q:'Kim: Jan and Ben only knew each other for a week before they got married. Sue: Wow. That was _______.',o:['sudden','blind','deaf','along'],a:0,en:'one week → sudden',ar:'مفاجئ',tr:'تزوّجا بعد أسبوع فقط، هذا مفاجئ.'},
  {q:'We walked along _______.',o:['the street','exercise','the tree','the memory'],a:0,en:'walk along the street',ar:'على طول الشارع',tr:'مشينا على طول الشارع.'},
  {q:"You're not allowed to _______ any weapons on an airplane.",o:['carry','persuade','remind','spoil'],a:0,en:'weapons → carry',ar:'تحمل',tr:'لا يُسمح بحمل أسلحة في الطائرة.'},
  {q:"Don't try to _______ me to do something that I don't want to do.",o:['persuade','blame','remind','spoil'],a:0,en:'convince → persuade',ar:'تقنعني',tr:'لا تحاول إقناعي بما لا أريده.'},
  {q:'There are many great places to visit here, _______ the museum or the park.',o:['such as','however','along','therefore'],a:0,en:'examples → such as',ar:'مثل',tr:'أماكن كثيرة مثل المتحف والحديقة.'},
  {q:'I have great _______ of my vacation in Spain.',o:['memories','consideration','disability','details'],a:0,en:'past vacation → memories',ar:'ذكريات',tr:'عندي ذكريات رائعة عن إجازتي في إسبانيا.'},
  {q:"Mike _______ me for breaking the window, but it wasn't my fault.",o:['blamed','spoiled','forced','reminded'],a:0,en:"not my fault → blamed",ar:'لامني',tr:'لامني مايك على كسر النافذة.'},
  {q:'A commander should always have _______ of his men.',o:['control','length','point','share'],a:0,en:'commander → control',ar:'سيطرة',tr:'يجب أن يسيطر القائد على رجاله.'},
  {q:'Living in a big city can be fun; however, _______.',o:['it can sometimes be dangerous','there are many restaurants','you can go to the ballet','it has many parks'],a:0,en:'however → contrast',ar:'لكن (تضادّ)',tr:'العيش في المدينة ممتع، لكنه قد يكون خطراً.'},
  {q:'Alice: Do you know sign language? Dan: Yes. I learned it because _______.',o:['my sister is deaf','I need a new passport','my parents speak Spanish','I like music'],a:0,en:'sign language → deaf',ar:'أختي صمّاء',tr:'تعلّمت لغة الإشارة لأنّ أختي صمّاء.'},
  // Exercise B — الجواب المناسب
  {q:'When do you need to return this book to the library? — I need to _______ today.',o:['take it back','set it aside','persuade him','look after it'],a:0,en:'return → take back',ar:'أعيده',tr:'متى تعيد الكتاب؟ اليوم.'},
  {q:"How do you communicate with your family when you're in another country? — I _______ them.",o:['write to','walk with','think about','worry about'],a:0,en:'communicate → write to',ar:'أكتب لهم',tr:'كيف تتواصل مع عائلتك؟ أكتب لهم.'},
  {q:"Will you think about my offer? — Sure, I'll _______.",o:['take it into consideration','communicate with you','take it for granted','set it aside'],a:0,en:'think about → take into consideration',ar:'آخذه بعين الاعتبار',tr:'هل ستفكّر في عرضي؟ أكيد.'},
  {q:'I need to know everything that happened. — Do you mean you want all the _______?',o:['details','blame','shares','consideration'],a:0,en:'everything → details',ar:'التفاصيل',tr:'تقصد تريد كلّ التفاصيل؟'},
  {q:"Who will take care of your dog while you're on vacation? — My neighbor is going to _______ him.",o:['look after','control','persuade','remind'],a:0,en:'take care → look after',ar:'يعتني به',tr:'جاري سيعتني بكلبي.'},
  // Exercise C — الأفعال الناقصة التامّة
  {q:'The doctor _______ the illness from his patients. (could, get)',o:['could have gotten','could got','could have get','could getting'],a:0,en:'could have + V3',ar:'could have + V3',tr:'ربما أصيب الطبيب بالمرض من مرضاه.'},
  {q:'You _______ a better retirement plan. (should, choose)',o:['should have chosen','should have choose','should chose','should has chosen'],a:0,en:'should have + V3',ar:'should have + V3',tr:'كان يجب أن تختار خطّة تقاعد أفضل.'},
  {q:"I _______ you lied. I'm sorry I was impolite. (should not, say)",o:["shouldn't have said","shouldn't said","shouldn't have say","should have not saying"],a:0,en:"shouldn't have + V3",ar:"shouldn't have + V3",tr:'ما كان يجب أن أقول إنك كذبت.'},
  {q:'Jim _______ something to fix the problem. (ought to, do)',o:['ought to have done','ought have done','ought to have did','ought to done'],a:0,en:'ought to have + V3',ar:'ought to have + V3',tr:'كان ينبغي أن يفعل جيم شيئاً.'},
  {q:'The two players _______ about the decision. (should not, argue)',o:["shouldn't have argued","shouldn't argued","shouldn't have argue","not should have argued"],a:0,en:"shouldn't have + V3",ar:"shouldn't have + V3",tr:'ما كان يجب أن يتجادل اللاعبان.'},
  // Exercise D — فعل + مفعول + to
  {q:'What did Bill ask you to do?',o:['He wants me to cut the grass.','She won\'t allow me to use her car.','He\'s teaching me how to drive.','They want me to study more.'],a:0,en:'ask → wants me to',ar:'يريدني أن',tr:'ماذا طلب منك بيل؟ أن أقصّ العشب.'},
  {q:'What did your mother say?',o:["She won't allow me to use her car.",'He wants me to cut the grass.','He expects the recruits to obey.','Yes, I called them yesterday.'],a:0,en:"say → won't allow",ar:'لن تسمح لي',tr:'ماذا قالت أمّك؟ لن تسمح لي باستخدام سيّارتها.'},
  {q:'What does the drill sergeant expect?',o:['He expects the recruits to obey.',"He's teaching me how to drive.",'They want me to study more.','He wants me to cut the grass.'],a:0,en:'expect → expects … to',ar:'يتوقّع من',tr:'المدرّب يتوقّع من المجنّدين الطاعة.'},
  {q:'What do your teachers recommend?',o:['They want me to study more.','He expects the recruits to obey.',"She won't allow me to use her car.",'Yes, I called them yesterday.'],a:0,en:'recommend → want me to',ar:'يريدونني أن',tr:'المعلّمون يريدونني أن أذاكر أكثر.'},
  // Exercise E — جمل الصفة
  {q:'Trisha was a girl _______.',o:['whom I knew in high school','who knew in high school','which I knew in high school','whom knew in high school'],a:0,en:'whom + subject + verb',ar:'whom + فاعل + فعل',tr:'تريشا فتاة عرفتها في الثانوية.'},
  {q:'The magazine _______ was expensive.',o:['he bought at the bookstore','which bought at the bookstore','who he bought','he bought it at the bookstore'],a:0,en:'object clause (pronoun dropped)',ar:'حذف الأداة',tr:'المجلّة اللي اشتراها كانت غالية.'},
  {q:'The salesman _______ was rude.',o:['whom she spoke to','whom spoke to','which she spoke to','she spoke to him'],a:0,en:'whom + subject + verb',ar:'whom she spoke to',tr:'البائع اللي كلّمته كان وقحاً.'},
  {q:'Have you seen the money _______?',o:['I left on the table','that left on the table','who I left on the table','I left it on the table'],a:0,en:'object clause',ar:'حذف الأداة',tr:'هل رأيت المال اللي تركته على الطاولة؟'},
  {q:'Where did you buy the dress _______?',o:['you wore at the party','that wore at the party','who you wore','you wore it at the party'],a:0,en:'object clause',ar:'حذف الأداة',tr:'من أين اشتريت الفستان اللي لبسته في الحفلة؟'},
  // Exercise G — اختر الأفضل
  {q:"The supervisor doesn't allow us _______ early on Fridays.",o:['to leave','leaving','leave','left'],a:0,en:'allow + object + to',ar:'allow + to',tr:'المشرف لا يسمح لنا بالخروج مبكراً.'},
  {q:'I _______ the police when I had the car accident.',o:['should have called','could call','ought to have call','should called'],a:0,en:'should have + V3',ar:'should have called',tr:'كان يجب أن أتّصل بالشرطة.'},
  {q:'The drill sergeant is teaching us _______ a rifle.',o:['to use','use','using','used'],a:0,en:'teach + object + to',ar:'teach + to',tr:'المدرّب يعلّمنا استخدام البندقية.'},
  {q:'My mother warned me _______ during a flash flood.',o:['not to drive','not drive','not driving','to not driving'],a:0,en:'warn + not to',ar:'not to',tr:'حذّرتني أمّي من القيادة أثناء السيول.'},
  {q:'My supervisor _______ us to come in early to work tomorrow.',o:["shouldn't have asked",'could have ask','may asked','should asked'],a:0,en:"shouldn't have + V3",ar:"shouldn't have asked",tr:'ما كان يجب أن يطلب المشرف حضورنا مبكراً.'},
  {q:'My teacher _______ more.',o:['wants me to study','wants to me study','to want to study','want me study'],a:0,en:'want + object + to',ar:'wants me to',tr:'معلّمي يريدني أن أذاكر أكثر.'},
  {q:'This is the book _______ must read if you want to learn about Canadian history.',o:['which you','who you','you that','you which'],a:0,en:'which + subject',ar:'which you',tr:'هذا الكتاب اللي لازم تقرأه.'},
  {q:'Bill asked me _______ to the movie with him.',o:['to go','go','going','gone'],a:0,en:'ask + object + to',ar:'ask + to',tr:'طلب منّي بيل الذهاب معه للسينما.'},
]
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  // — Lesson 5 · Exercise B —
  {q:'The American people _______ a new president every four years.',o:['reach','lead','elect'],a:2,en:'president → elect',ar:'ينتخبون',tr:'ينتخب الأمريكيون رئيساً كلّ أربع سنوات.'},
  {q:'Citizens can _______ in an election to choose a president.',o:['forecast','acquire','vote'],a:2,en:'election → vote',ar:'يصوّتون',tr:'يصوّت المواطنون لاختيار الرئيس.'},
  {q:"The pilot couldn't see anything. The _______ was very low.",o:['thunder','weather','visibility'],a:2,en:"couldn't see → visibility",ar:'الرؤية',tr:'الرؤية كانت ضعيفة جداً.'},
  {q:'The earthquake caused a lot of damage to the house. = ?',o:['We took the house for granted.','The house was furnished.','The windows and doors were broken.'],a:2,en:'damage → broken',ar:'تكسّرت',tr:'الزلزال سبّب ضرراً كبيراً.'},
  {q:"Do you understand John's _______ about saving money for the future?",o:['point','danger','benefit'],a:0,en:'idea → point',ar:'فكرته',tr:'هل فهمت فكرة جون عن الادّخار؟'},
  {q:'Why was the clerk fired from his job?',o:['He listened to customers.','He sold a lot of products.','He was always late.'],a:2,en:'fired → always late',ar:'كان يتأخّر',tr:'لماذا فُصل الموظّف؟ كان يتأخّر دائماً.'},
  {q:"She gave me the main facts, but she didn't tell me all the _______.",o:['details','shares','forecasts'],a:0,en:'main facts vs details',ar:'التفاصيل',tr:'أعطتني الحقائق الرئيسية دون التفاصيل.'},
  // — Lesson 5 · Exercise C —
  {q:'My house was _______ damaged during the tornado.',o:['severely','chief','along'],a:0,en:'adverb → severely',ar:'بشدّة',tr:'تضرّر بيتي بشدّة أثناء الإعصار.'},
  {q:'Mr. Tucker got promoted to _______ of the Personnel Department.',o:['chief','severely','hail'],a:0,en:'head → chief',ar:'رئيس',tr:'تُرقّي السيّد تاكر لرئيس قسم شؤون الموظّفين.'},
  {q:'The news _______ on the screen, and everyone stopped to watch.',o:['flashed','sleeting','hail'],a:0,en:'screen → flashed',ar:'ظهر فجأة',tr:'ظهر الخبر على الشاشة فتوقّف الجميع.'},
  {q:"Can you believe winter has just begun, and it's already _______ outside?",o:['sleeting','flashed','along'],a:0,en:'winter → sleeting',ar:'مطر متجمّد',tr:'الشتاء بدأ للتوّ وهناك مطر متجمّد.'},
  {q:"My supervisor needs to _______ five employees. I hope he doesn't fire me.",o:['get rid of','run into','hail'],a:0,en:'fire → get rid of',ar:'يتخلّص من',tr:'المشرف يحتاج التخلّص من خمسة موظّفين.'},
  {q:"If you don't slow down and drive more carefully, you are going to _______ a tree.",o:['run into','get rid of','flash'],a:0,en:'crash → run into',ar:'تصطدم بـ',tr:'إذا لم تبطئ ستصطدم بشجرة.'},
  {q:'Tom will _______ the discussion about the new benefits.',o:['lead','qualify'],a:0,en:'discussion → lead',ar:'يقود',tr:'سيقود توم النقاش.'},
  {q:'We are going to _______ our son Bud.',o:['name','vote'],a:0,en:'son → name',ar:'نسمّي',tr:'سنسمّي ابننا بَد.'},
  {q:'It can be difficult to _______ your goals.',o:['reach','motivate'],a:0,en:'goals → reach',ar:'تحقّق',tr:'قد يكون من الصعب تحقيق أهدافك.'},
  {q:'My first action _______ supervisor is to fire six people.',o:['as','such'],a:0,en:'in the role → as',ar:'بصفتي',tr:'أوّل عمل لي بصفتي مشرفاً فصل ستّة.'},
  // — Lesson 5 · Exercise E (S/A) —
  {q:'visible / invisible → synonyms or antonyms?',o:['synonyms','antonyms'],a:1,en:'opposite',ar:'متضادّتان',tr:'مرئي ↔ غير مرئي.'},
  {q:'fire / get rid of → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same',ar:'مترادفتان',tr:'يفصل = يتخلّص من.'},
  {q:'likely / probable → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same',ar:'مترادفتان',tr:'محتمل = مرجّح.'},
  {q:'ineligible / eligible → synonyms or antonyms?',o:['synonyms','antonyms'],a:1,en:'opposite',ar:'متضادّتان',tr:'غير مؤهّل ↔ مؤهّل.'},
  {q:'look out for / watch out for → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same',ar:'مترادفتان',tr:'احترس = انتبه.'},
  {q:'danger / hazard → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same',ar:'مترادفتان',tr:'خطر = خطر.'},
  {q:'main / chief → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same',ar:'مترادفتان',tr:'رئيسي = رئيسي.'},
  {q:'head / leader → synonyms or antonyms?',o:['synonyms','antonyms'],a:0,en:'same',ar:'مترادفتان',tr:'رئيس = قائد.'},
  {q:'agree / disagree → synonyms or antonyms?',o:['synonyms','antonyms'],a:1,en:'opposite',ar:'متضادّتان',tr:'يوافق ↔ يخالف.'},
  {q:'unfavorable / favorable → synonyms or antonyms?',o:['synonyms','antonyms'],a:1,en:'opposite',ar:'متضادّتان',tr:'غير مواتٍ ↔ مواتٍ.'},
  // — Lesson 5 · Exercise H (verb + object + to) —
  {q:'That university _______ a foreign language.',o:['requires you to study','requires to study you','requires you study'],a:0,en:'require + object + to',ar:'require + مفعول + to',tr:'تلك الجامعة تشترط دراسة لغة أجنبية.'},
  {q:'What kind of pizza _______?',o:['do you want us to order','do you want to us order','you want us to order'],a:0,en:'want + object + to',ar:'want + مفعول + to',tr:'أيّ بيتزا تريدنا أن نطلب؟'},
  {q:'Our teacher _______ two hours of homework every night.',o:['expects us to do','expects to do us','expects us do'],a:0,en:'expect + object + to',ar:'expect + مفعول + to',tr:'معلّمنا يتوقّع منّا ساعتين واجبات كلّ ليلة.'},
  // — Lesson 5 · Exercise I (correlatives) —
  {q:'Choose the correct sentence. (chicken / steak)',o:['We are going to have both chicken and steak for dinner.','We are going to have both chicken or steak for dinner.','We are going to have chicken both and steak.'],a:0,en:'both … and',ar:'both … and',tr:'سنتعشّى دجاجاً ولحماً.'},
  {q:'Choose the correct sentence. (Kim / Sally)',o:['Neither Kim nor Sally was told about the party.','Neither Kim or Sally was told about the party.','Either Kim nor Sally was told about the party.'],a:0,en:'neither … nor',ar:'neither … nor',tr:'لا كيم ولا سالي أُخبرتا.'},
  {q:'Choose the correct sentence. (meat)',o:['This meat is not only dry but also too salty.','This meat is not only dry and also too salty.','This meat is only not dry but also salty.'],a:0,en:'not only … but also',ar:'not only … but also',tr:'اللحم ليس جافاً فقط بل مالح أيضاً.'},
  // — Lesson 5 · Exercise L (can't be) —
  {q:"I emptied the trash can yesterday. It _______ full already.",o:["can't be",'must be','should be'],a:0,en:'impossible',ar:"can't be",tr:'أفرغت السلّة أمس، مستحيل تكون ممتلئة.'},
  {q:"Paul left for basic training two days ago. He _______ home yet.",o:["can't be",'must be','will be'],a:0,en:'impossible',ar:"can't be",tr:'بول غادر قبل يومين، مستحيل يكون في البيت.'},
  {q:"The soccer player _______ injured. He's playing in the game.",o:["can't be",'must be','might be'],a:0,en:'playing → not injured',ar:"can't be",tr:'مستحيل يكون مصاباً، هو يلعب.'},
  {q:"That man looks very young. He _______ a grandfather.",o:["couldn't be",'must be','should be'],a:0,en:'young → impossible',ar:"couldn't be",tr:'يبدو صغيراً جداً، لا يمكن يكون جدّاً.'},
  // — Lesson 5 · Exercise N/O —
  {q:'The bread _______ smells delicious.',o:['my mother baked','which baked my mother','who my mother baked'],a:0,en:'object clause',ar:'حذف الأداة',tr:'الخبز اللي خبزته أمّي رائحته لذيذة.'},
  {q:'The people _______ last night own a farm.',o:['we had dinner with','which we had dinner with','we had dinner with them'],a:0,en:'object clause',ar:'حذف الأداة',tr:'الناس اللي تعشّينا معهم عندهم مزرعة.'},
  {q:'Mr. Livingston has seven children. → _______ seven children?',o:["Doesn't Mr. Livingston have","Hasn't Mr. Livingston has","Doesn't Mr. Livingston has"],a:0,en:"Doesn't + subject + base",ar:"Doesn't … have",tr:'أليس عند السيّد ليفينغستون سبعة أطفال؟'},
  {q:'You have flown in an airplane. → _______ in an airplane?',o:["Haven't you flown","Didn't you flown","Haven't you fly"],a:0,en:"Haven't + V3",ar:"Haven't you flown",tr:'ألم تسافر بالطائرة؟'},
  {q:'We can postpone the meeting. (Why) → _______ the meeting until next week?',o:["Why can't we postpone","Why we can't postpone","Why can't we to postpone"],a:0,en:"Why + can't + subject",ar:"Why can't we",tr:'لماذا لا نؤجّل الاجتماع؟'},
  // — Lesson 5 · Exercise S (perfect modals) —
  {q:'Mr. Sanders flew to Australia when he was supposed to fly to Austria. He _______ the wrong ticket.',o:['could have bought','could buy','should buy'],a:0,en:'past possibility',ar:'ربما اشترى',tr:'ربما اشترى التذكرة الخطأ.'},
  {q:'A soldier shot someone in his own group by accident. He _______ more careful.',o:['ought to have been','ought to be','ought have been'],a:0,en:'past regret',ar:'كان ينبغي',tr:'كان ينبغي أن يكون أكثر حذراً.'},
  {q:'Sam drove to work even though there was a bad snowstorm. He _______ for work.',o:["shouldn't have left","shouldn't leave","didn't should leave"],a:0,en:"shouldn't have + V3",ar:"shouldn't have left",tr:'ما كان يجب أن يخرج للعمل.'},
  {q:'I was late for work today. I _______ earlier.',o:['should have woken up','should wake up','should have wake up'],a:0,en:'should have + V3',ar:'should have woken',tr:'كان يجب أن أستيقظ مبكراً.'},
  // — Lesson 5 · Exercise T —
  {q:'I _______ with your decision to buy a new car.',o:['agree','agreement'],a:0,en:'subject + verb',ar:'فعل',tr:'أتّفق مع قرارك.'},
  {q:'Mr. Arnold plans to move to Florida after his _______.',o:['retire','retirement'],a:1,en:'his + noun',ar:'اسم',tr:'سينتقل بعد تقاعده.'},
  {q:'The people in this city are famous for their _______.',o:['friendly','friendliness'],a:1,en:'their + noun',ar:'اسم',tr:'أهل المدينة مشهورون بودّهم.'},
  {q:'Was the tea a little too _______ for you?',o:['bitter','bitterness'],a:0,en:'too + adjective',ar:'صفة',tr:'هل كان الشاي مرّاً قليلاً؟'},
  // — Lesson 5 · Exercise X —
  {q:"You can't wear jeans to work. It's against _______.",o:['company policy','childhood memories','social science'],a:0,en:'rule → company policy',ar:'سياسة الشركة',tr:'لا تلبس الجينز في العمل، مخالف لسياسة الشركة.'},
  {q:'He was almost asleep when a _______ woke him up.',o:['sudden noise','personal opinion','company policy'],a:0,en:'woke → sudden noise',ar:'صوت مفاجئ',tr:'أيقظه صوت مفاجئ.'},
  {q:"A hurricane can produce _______, so it's important to be prepared.",o:['hazardous conditions','childhood memories','personal opinion'],a:0,en:'hurricane → hazardous',ar:'ظروف خطرة',tr:'الإعصار قد يسبّب ظروفاً خطرة.'},
];

// — واجب الدرس 1 (Homework · Select the best answer) —
REVIEW.push(
  {q:"Mike is interested in how families are organized in different countries. He's going to study _______.",o:['physics','anthropology','economics'],a:1,en:'families, cultures → anthropology',ar:'علم الإنسان',tr:'مايك سيدرس علم الإنسان.'},
  {q:'This magazine is old. Do you have the _______ one?',o:['eligible','primary','current'],a:2,en:'new → current',ar:'الحالي',tr:'هذه المجلّة قديمة، عندك العدد الحالي؟'},
  {q:'Arnold is planning a new _______ for the kitchen.',o:['design','engineer','academy'],a:0,en:'kitchen → design',ar:'تصميم',tr:'أرنولد يخطّط تصميماً جديداً للمطبخ.'},
  {q:'We are learning about what different materials are made of in our _______ class.',o:['chemistry','sociology','social science'],a:0,en:'materials → chemistry',ar:'الكيمياء',tr:'نتعلّم مكوّنات المواد في الكيمياء.'},
  {q:'I have to read this book about famous presidents for my _______ science class.',o:['political','biology','engineering'],a:0,en:'presidents → political science',ar:'العلوم السياسية',tr:'أقرأ كتاباً عن الرؤساء لمادّة العلوم السياسية.'},
  {q:'I am going to study either physics or biology in college. I want to be _______.',o:['a program','a scientist','an appointee'],a:1,en:'physics, biology → scientist',ar:'عالِم',tr:'أريد أن أصبح عالِماً.'},
  {q:'My brother is an engineer. He _______.',o:['teaches school children','works in a clothing store','designs airplanes'],a:2,en:'engineer → designs',ar:'يصمّم',tr:'أخي مهندس يصمّم الطائرات.'}
);

// — واجب الدرس 2 (Homework · Select the best answer) —
REVIEW.push(
  {q:'Is the visibility good today?',o:["Yes, it's clear and there are no clouds in the sky.","Yes, it'll rain with lightning and thunder.",'No, the roads are barricaded.'],a:0,en:'visibility → clear',ar:'صافٍ',tr:'هل الرؤية جيّدة؟ نعم، صافٍ.'},
  {q:"I've never sung in front of a large group before. Do you have any advice?",o:['Sure, just relax and you will be fine.','No, I think it will snow.',"Yes, I'll get accustomed to it."],a:0,en:'advice → relax',ar:'استرخِ',tr:'عندك نصيحة؟ استرخِ وستكون بخير.'},
  {q:'I heard you were in an accident. Are you okay?',o:["Yes, my injuries weren't severe.",'Yes, I broke both legs.','No, it was favorable.'],a:0,en:'okay → not severe',ar:'ليست خطيرة',tr:'نعم، إصاباتي ليست خطيرة.'},
  {q:'What did the weatherman forecast?',o:['sleet and hail','a barricade','tomorrow at 0800'],a:0,en:'forecast → weather',ar:'مطر متجمّد وبرد',tr:'ماذا توقّع المذيع؟ مطراً متجمّداً وبرداً.'},
  {q:'Do you think Mike Googins will become the next president?',o:["It's very likely.","No, he'll evacuate.",'I ran into him last night.'],a:0,en:'opinion → likely',ar:'محتمل جداً',tr:'هل سيصبح رئيساً؟ محتمل جداً.'},
  {q:'In a storm, what do we call the flashes of light in the sky?',o:['lightning','thunder','hurricane'],a:0,en:'light → lightning',ar:'البرق',tr:'وميض الضوء في العاصفة هو البرق.'}
);

// — واجب الدرس 4 (Homework · Choose the best answer) —
REVIEW.push(
  {q:"I'm going to _______ some money each month for my vacation.",o:['blame','set aside','look after'],a:1,en:'save → set aside',ar:'أدّخر',tr:'سأدّخر مالاً كلّ شهر لإجازتي.'},
  {q:"Paul only cares for himself. He doesn't have any _______ for others.",o:['memory','disability','consideration'],a:2,en:'cares → consideration',ar:'مراعاة',tr:'بول لا يراعي الآخرين.'},
  {q:'You have a very good argument; _______, I disagree with you.',o:['however','therefore','rather than'],a:0,en:'contrast → however',ar:'ومع ذلك',tr:'حجّتك جيّدة، ومع ذلك لا أتّفق.'},
  {q:"Don't forget to put the meat in the refrigerator. It'll _______.",o:['carry','share','spoil'],a:2,en:'meat → spoil',ar:'يفسد',tr:'ضع اللحم في الثلاجة وإلّا فسد.'},
  {q:'Would you like to come _______ with us to the movies?',o:['along','during','such as'],a:0,en:'come along',ar:'معنا',tr:'هل تأتي معنا للسينما؟'},
  {q:'The police officer used _______ to stop the man from hurting anyone.',o:['force','memory','childhood'],a:0,en:'stop → force',ar:'القوّة',tr:'استخدم الشرطي القوّة لإيقاف الرجل.'},
  {q:'I was driving down the street when, _______, a man ran in front of my car.',o:['all of a sudden','therefore','frequently'],a:0,en:'suddenly',ar:'فجأة',tr:'فجأة ركض رجل أمام سيّارتي.'},
  {q:'James and Mike have been best friends since _______.',o:['memories','childhood','consideration'],a:1,en:'since childhood',ar:'الطفولة',tr:'صديقان منذ الطفولة.'},
  {q:"You're going to _______ your son if you give him everything he wants all the time.",o:['spoil','set aside','control'],a:0,en:'give everything → spoil',ar:'تدلّل / تفسد',tr:'ستفسد ابنك إذا أعطيته كلّ ما يريد.'},
  {q:'Some people are born _______, but others lose their ability to hear over time.',o:['deaf','blind','dizzy'],a:0,en:'hear → deaf',ar:'صمّ',tr:'بعض الناس يولدون صُمّاً.'},
  {q:"Ronald's son is blind. He can't _______.",o:['hear','speak','see'],a:2,en:'blind → see',ar:'يرى',tr:'ابن رونالد كفيف، لا يرى.'},
  {q:'We have to wake up very early tomorrow. Therefore, _______.',o:["we'd better go to bed now",'I want to watch a movie',"let's take the train"],a:0,en:'therefore → result',ar:'لذلك',tr:'سنستيقظ مبكراً، لذلك لننم الآن.'},
  {q:'Going to the beach _______ memories of my childhood.',o:['brings back','sets aside','takes into consideration'],a:0,en:'memories → brings back',ar:'يعيد',tr:'الذهاب للشاطئ يعيد ذكريات طفولتي.'},
  {q:'The university offers many interesting classes, _______ cooking, painting, and acting.',o:['such as','for granted','all of a sudden'],a:0,en:'examples → such as',ar:'مثل',tr:'الجامعة تقدّم مقرّرات مثل الطبخ والرسم.'},
  {q:'There are special laws that protect people with _______.',o:['disabilities','memories','considerations'],a:0,en:'protect → disabilities',ar:'إعاقات',tr:'هناك قوانين تحمي ذوي الإعاقة.'},
  {q:"That teacher doesn't allow us _______ any food in the classroom.",o:['to eat','eating'],a:0,en:'allow + object + to',ar:'to eat',tr:'المعلّم لا يسمح لنا بالأكل.'},
  {q:'The drill instructor expects all soldiers _______ at 0500 for PT.',o:['to get up','getting up'],a:0,en:'expect + object + to',ar:'to get up',tr:'المدرّب يتوقّع استيقاظ الجنود الخامسة.'},
  {q:"I can't believe that my boss asked me _______ on Saturday again.",o:['to work','working'],a:0,en:'ask + object + to',ar:'to work',tr:'لا أصدّق أنّ مديري طلب منّي العمل السبت.'}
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — الرؤساء',w:[
    {e:'president',a:'رئيس',em:'🏛️'},{e:'candidate',a:'مرشّح',em:'🗳️'},{e:'leadership',a:'قيادة',em:'🎖️'},
    {e:'qualification',a:'مؤهّل',em:'📜'},{e:'engineering',a:'الهندسة',em:'🏗️'},{e:'chemistry',a:'الكيمياء',em:'⚗️'},
    {e:'establish',a:'يؤسّس',em:'🏗️'},{e:'political',a:'سياسي',em:'🏛️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — الطقس',w:[
    {e:'weatherman',a:'مذيع النشرة',em:'🧑‍💼'},{e:'lightning',a:'برق',em:'⚡'},{e:'thunder',a:'رعد',em:'🔊'},
    {e:'hurricane',a:'إعصار',em:'🌀'},{e:'visibility',a:'الرؤية',em:'👁️'},{e:'evacuate',a:'يُخلي',em:'🚪'},
    {e:'hazardous',a:'خطِر',em:'☣️'},{e:'favorable',a:'مواتٍ',em:'👍'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — الوظيفة',w:[
    {e:'employment',a:'توظيف',em:'💼'},{e:'supervisor',a:'مشرف',em:'👔'},{e:'agreement',a:'اتّفاق',em:'🤝'},
    {e:'policy',a:'سياسة',em:'📜'},{e:'benefit',a:'ميزة',em:'🎁'},{e:'unemployed',a:'عاطل',em:'🪑'},
    {e:'definite',a:'مؤكّد',em:'✔️'},{e:'personally',a:'شخصياً',em:'🧑'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — الذكريات',w:[
    {e:'childhood',a:'الطفولة',em:'🧸'},{e:'memory',a:'ذكرى',em:'🧠'},{e:'disability',a:'إعاقة',em:'♿'},
    {e:'consideration',a:'مراعاة',em:'🤔'},{e:'communicate',a:'يتواصل',em:'📞'},{e:'persuade',a:'يقنع',em:'🗣️'},
    {e:'however',a:'ومع ذلك',em:'↩️'},{e:'therefore',a:'لذلك',em:'∴'},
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
