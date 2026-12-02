// ═══════════════════════════════════════
// DATA — BOOK 19 (المستوى الرابع)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 19 instructor text
// (student pages with answers), homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book19';

const LESSON_META={
  l1:{ico:'🌳',title:'Lesson 1 — The family tree',sub:'العائلة والعلاقات · ضمائر الملكية mine / yours · الأفعال المركّبة غير القابلة للفصل'},
  l2:{ico:'🚒',title:'Lesson 2 — First responders',sub:'الإنقاذ والسلامة · الاحتمال في الماضي may have / must have · السببية have / make / get · few و little'},
  l3:{ico:'🎖️',title:'Lesson 3 — A call to duty',sub:'التدريب والإنجاز · السببية المجهولة have it done · الشرط في الماضي If I had … · تكوين الصفة بـ able'},
  l4:{ico:'🗽',title:'Lesson 4 — Coming to America',sub:'الغربة والندم · التمنّي في الماضي wish I had · too و very · الكلام المنقول'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  {e:'culture',a:'ثقافة',em:'🌍'},
  {e:'relationship',a:'علاقة',em:'🤝'},
  {e:'divorce',a:'طلاق',em:'💔'},
  {e:'divorce (v)',a:'يطلّق',past:'divorced',pa:'طلّق',em:'📄'},
  {e:'spouse',a:'زوج / زوجة',em:'💑'},
  {e:'in-law',a:'قريب بالمصاهرة',em:'👨‍👩‍👦'},
  {e:'grandchild',a:'حفيد',em:'👶'},
  {e:'grandchildren',a:'أحفاد',em:'👧'},
  {e:'grandson',a:'حفيد (ذكر)',em:'👦'},
  {e:'granddaughter',a:'حفيدة',em:'👧'},
  {e:'great-',a:'جدّ أكبر (great-grandfather)',em:'👴'},
  {e:'ex-',a:'سابق (ex-wife)',em:'↩️'},
  {e:'male',a:'ذكر',em:'♂️'},
  {e:'female',a:'أنثى',em:'♀️'},
  {e:'sex',a:'الجنس (ذكر/أنثى)',em:'⚧'},
  {e:'knowledge',a:'معرفة',em:'📚'},
  {e:'tolerance',a:'تسامح / تحمّل',em:'🕊️'},
  {e:'tolerant',a:'متسامح',em:'😌'},
  {e:'tolerate',a:'يتحمّل',past:'tolerated',pa:'تحمّل',em:'🙏'},
  {e:'file',a:'ملف',em:'📁'},
  {e:'link',a:'رابط',em:'🔗'},
  {e:'click (on)',a:'ينقر على',past:'clicked',pa:'نقر',em:'🖱️'},
  {e:'attract',a:'يجذب',past:'attracted',pa:'جذب',em:'🧲'},
  {e:'end up',a:'ينتهي به الأمر',past:'ended up',pa:'انتهى به',em:'🏁'},
  {e:'get along (with)',a:'يتوافق مع',past:'got along',pa:'توافق',em:'😊'},
  {e:'get along (in)',a:'يتقدّم / يسير جيّداً في',past:'got along',pa:'تقدّم',em:'📈'},
  {e:'inquire (about)',a:'يستفسر عن',past:'inquired',pa:'استفسر',em:'❓'},
  {e:'neglect (to)',a:'يهمل',past:'neglected',pa:'أهمل',em:'🙈'},
  {e:'put up with',a:'يتحمّل / يصبر على',past:'put up with',pa:'تحمّل',em:'😤'},
  {e:'all at once',a:'فجأة / دفعة واحدة',em:'⚡'},
  {e:'along with',a:'مع / إضافةً إلى',em:'➕'},
  {e:'alongside (of)',a:'بجانب',em:'↔️'},
  {e:'certain',a:'معيّن / متأكّد',em:'✔️'},
  {e:'complete',a:'كامل',em:'✅'},
  {e:'incomplete',a:'ناقص',em:'⭕'},
  {e:'consequently',a:'بالتالي',em:'➡️'},
  {e:'eager',a:'متشوّق / متلهّف',em:'🤩'},
  {e:'general',a:'عامّ',em:'🌐'},
  {e:'specific',a:'محدّد',em:'🎯'},
  {e:'in addition',a:'بالإضافة',em:'➕'},
  {e:'once in a while',a:'من حين لآخر',em:'🔁'},
  {e:'someday',a:'يوماً ما',em:'🌅'},
  {e:'while',a:'بينما',em:'⏳'},
],
l2:[
  {e:'assistance',a:'مساعدة',em:'🤲'},
  {e:'assist',a:'يساعد',past:'assisted',pa:'ساعد',em:'🫱'},
  {e:'rescue',a:'ينقذ',past:'rescued',pa:'أنقذ',em:'🛟'},
  {e:'respond',a:'يستجيب',past:'responded',pa:'استجاب',em:'🚨'},
  {e:'prevent',a:'يمنع',past:'prevented',pa:'منع',em:'🛑'},
  {e:'inspect',a:'يفتّش / يفحص',past:'inspected',pa:'فتّش',em:'🔍'},
  {e:'search',a:'يبحث',past:'searched',pa:'بحث',em:'🔦'},
  {e:'drown',a:'يغرق',past:'drowned',pa:'غرق',em:'🌊'},
  {e:'bite',a:'قضمة / عضّة',em:'🦷'},
  {e:'bite (v)',a:'يعضّ',past:'bit',pa:'عضّ',em:'🐕'},
  {e:'chemical',a:'مادّة كيميائية',em:'🧪'},
  {e:'department',a:'قسم / إدارة',em:'🏢'},
  {e:'fuel',a:'وقود',em:'⛽'},
  {e:'helmet',a:'خوذة',em:'⛑️'},
  {e:'method',a:'طريقة',em:'🛠️'},
  {e:'rest',a:'الباقي / راحة',em:'🛌'},
  {e:'arrange',a:'يرتّب / ينظّم',past:'arranged',pa:'رتّب',em:'🗂️'},
  {e:'drop off',a:'يوصل / يسلّم',past:'dropped off',pa:'أوصل',em:'📦'},
  {e:'misplace',a:'يضيّع (في مكان)',past:'misplaced',pa:'ضيّع',em:'🔑'},
  {e:'insist (on)',a:'يصرّ على',past:'insisted',pa:'أصرّ',em:'✊'},
  {e:'keep away (from)',a:'يُبعد عن',past:'kept away',pa:'أبعد',em:'🚷'},
  {e:'stay away (from)',a:'يبتعد عن',past:'stayed away',pa:'ابتعد',em:'🙅'},
  {e:'get through to',a:'يصل إلى (شخص)',past:'got through to',pa:'وصل',em:'📞'},
  {e:'get through with',a:'ينتهي من',past:'got through with',pa:'انتهى',em:'✅'},
  {e:'run across',a:'يصادف / يجد بالصدفة',past:'ran across',pa:'صادف',em:'👀'},
  {e:'use up',a:'يستهلك كلّه',past:'used up',pa:'استهلك',em:'🪫'},
  {e:'may have',a:'ربما (في الماضي)',em:'🤔'},
  {e:'might have',a:'ربما (في الماضي)',em:'🤷'},
  {e:'must have',a:'لا بدّ أنه (في الماضي)',em:'💡'},
  {e:"couldn't have",a:'مستحيل أنه (في الماضي)',em:'🚫'},
  {e:'absolutely',a:'تماماً / بالتأكيد',em:'💯'},
  {e:'according to',a:'وفقاً لـ',em:'📜'},
  {e:'at least',a:'على الأقلّ',em:'⬆️'},
  {e:'convinced',a:'مقتنع',em:'👍'},
  {e:'convincing',a:'مقنع',em:'🗣️'},
  {e:'entire',a:'كامل',em:'🌕'},
  {e:'fatal',a:'قاتل / مميت',em:'☠️'},
  {e:'few',a:'قليل (معدود)',em:'🔢'},
  {e:'little',a:'قليل (غير معدود)',em:'🤏'},
  {e:'in place of',a:'بدلاً من',em:'🔄'},
  {e:'otherwise',a:'وإلّا',em:'⚠️'},
  {e:'preventable',a:'يمكن منعه',em:'🛡️'},
],
l3:[
  {e:'attendance',a:'حضور',em:'📋'},
  {e:'capability',a:'قدرة',em:'💪'},
  {e:'confidence',a:'ثقة',em:'😎'},
  {e:'self-confidence',a:'ثقة بالنفس',em:'🦁'},
  {e:'confident',a:'واثق',em:'😌'},
  {e:'guidance',a:'إرشاد',em:'🧭'},
  {e:'mission',a:'مهمّة',em:'🎯'},
  {e:'routine',a:'روتين / روتيني',em:'🔁'},
  {e:'skill',a:'مهارة',em:'🛠️'},
  {e:'success',a:'نجاح',em:'🏆'},
  {e:'successful',a:'ناجح',em:'🥇'},
  {e:'technique',a:'أسلوب / تقنية',em:'⚙️'},
  {e:'accomplish',a:'ينجز',past:'accomplished',pa:'أنجز',em:'✅'},
  {e:'account for',a:'يبرّر / يفسّر',past:'accounted for',pa:'برّر',em:'📝'},
  {e:'achieve',a:'يحقّق',past:'achieved',pa:'حقّق',em:'🏅'},
  {e:'adjust (to)',a:'يتأقلم مع',past:'adjusted',pa:'تأقلم',em:'🔧'},
  {e:'assume responsibility',a:'يتحمّل المسؤولية',past:'assumed responsibility',pa:'تحمّل',em:'🎒'},
  {e:'congratulate',a:'يهنّئ',past:'congratulated',pa:'هنّأ',em:'🎉'},
  {e:'develop',a:'يطوّر',past:'developed',pa:'طوّر',em:'📈'},
  {e:'guide',a:'يرشد / يوجّه',past:'guided',pa:'أرشد',em:'🧑‍✈️'},
  {e:'make sense',a:'يكون منطقياً',past:'made sense',pa:'كان منطقياً',em:'💡'},
  {e:'object (to)',a:'يعترض على',past:'objected',pa:'اعترض',em:'✋'},
  {e:'obtain',a:'يحصل على',past:'obtained',pa:'حصل',em:'📥'},
  {e:'succeed',a:'ينجح',past:'succeeded',pa:'نجح',em:'🚀'},
  {e:'educational',a:'تعليمي',em:'🎓'},
  {e:'once',a:'بمجرّد أن',em:'1️⃣'},
  {e:'quite a few',a:'عدد كبير',em:'👥'},
  {e:'sensible',a:'عاقل / معقول',em:'🧠'},
  {e:'sufficient',a:'كافٍ',em:'✔️'},
  {e:'achievable',a:'يمكن تحقيقه',em:'🎯'},
  {e:'believable',a:'يُصدَّق',em:'🤝'},
  {e:'manageable',a:'يمكن التعامل معه',em:'👌'},
  {e:'likable',a:'محبوب',em:'😊'},
],
l4:[
  {e:'attention',a:'انتباه',em:'👀'},
  {e:'lack (of)',a:'نقص',em:'📉'},
  {e:'lack (v)',a:'ينقصه',past:'lacked',pa:'نقصه',em:'🕳️'},
  {e:'regret',a:'ندم',em:'😔'},
  {e:'regret (v)',a:'يندم',past:'regretted',pa:'ندم',em:'😞'},
  {e:'rush',a:'عجلة / زحمة',em:'🏃'},
  {e:'rush (v)',a:'يستعجل',past:'rushed',pa:'استعجل',em:'⏩'},
  {e:'volunteer',a:'متطوّع',em:'🙋'},
  {e:'volunteer (v)',a:'يتطوّع',past:'volunteered',pa:'تطوّع',em:'🤝'},
  {e:'annoy',a:'يزعج',past:'annoyed',pa:'أزعج',em:'😠'},
  {e:'disappoint',a:'يخيّب الأمل',past:'disappointed',pa:'خيّب',em:'😞'},
  {e:'drop out of',a:'ينسحب / يترك (الدراسة)',past:'dropped out of',pa:'ترك',em:'🚪'},
  {e:'hand in',a:'يسلّم',past:'handed in',pa:'سلّم',em:'📤'},
  {e:'turn in',a:'يسلّم',past:'turned in',pa:'سلّم',em:'📨'},
  {e:'start out (on)',a:'يبدأ',past:'started out',pa:'بدأ',em:'🚦'},
  {e:'stay up',a:'يسهر',past:'stayed up',pa:'سهر',em:'🌙'},
  {e:'take off',a:'يأخذ إجازة',past:'took off',pa:'أخذ إجازة',em:'🏖️'},
  {e:'waste',a:'يضيّع / يهدر',past:'wasted',pa:'أهدر',em:'🗑️'},
  {e:'annoyed',a:'منزعج',em:'😒'},
  {e:'annoying',a:'مزعج',em:'🦟'},
  {e:'disappointed',a:'خائب الأمل',em:'😞'},
  {e:'disappointing',a:'مخيّب للأمل',em:'👎'},
  {e:'guilty',a:'مذنب / يشعر بالذنب',em:'😣'},
  {e:'helpful',a:'مفيد / متعاون',em:'🤗'},
  {e:'helpless',a:'عاجز',em:'😩'},
  {e:'lenient',a:'متساهل',em:'😇'},
  {e:'strict',a:'صارم',em:'😠'},
  {e:'stupid',a:'غبي',em:'🤦'},
  {e:'as well as',a:'وكذلك',em:'➕'},
  {e:'learn a lesson',a:'يتعلّم درساً',em:'📘'},
  {e:"lose one's temper",a:'يفقد أعصابه',em:'🤬'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:"Possessive 's and s'", ar:"الملكية: 's للمفرد و s' للجمع المنتهي بـ s",
    rule:"للمفرد نضيف 's: Mr. Glass's car · Kendra's new car. للجمع المنتهي بـ s نضيف ' فقط: All of the groups' ideas are good. والجمع الشاذّ (لا ينتهي بـ s) نضيف 's: the women's class · the children's teacher · the salesmen's boss.",
    parts:[
      {t:"مفرد + 's",d:"The company's new president has 20 years of experience."},
      {t:"جمع بـ s + '",d:"The students' books are on the table."},
      {t:"جمع شاذّ + 's",d:"The women's exercise class started 30 minutes ago."},
    ],
    check:{q:'Our _______ new teacher is Ms. Oliver.',o:["children's","childrens'","children'","childs'"],a:0,en:"irregular plural + 's",ar:"جمع شاذّ + 's"},
    formula:[{t:'owner',c:'s'},{t:'+',c:'p'},{t:"'s / '",c:'k'},{t:'+',c:'p'},{t:'thing',c:'v'}],
    compare:[
      {c1:"the boy's toys (ولد واحد)",c2:"the boys' toys (أولاد)",ar:"'s ↔ s'"},
      {c1:"women's",c2:"womens' ✗",ar:'الجمع الشاذّ'},
    ],
    examples:[
      {s:"London's famous sights include Big Ben.",tr:'من معالم لندن الشهيرة ساعة بيغ بن.',ar:"London's",ok:true},
      {s:"Sam's great-grandfather's watch is very important to him.",tr:'ساعة جدّ سام الأكبر مهمّة له.',ar:"'s 's",ok:true},
      {s:"The womens' class started late.",wrong:"womens'",right:"women's",tr:"women جمع شاذّ → women's.",ok:false},
    ]
  },
  {
    title:'Possessive adjectives & pronouns', ar:'صفات الملكية (my / your …) وضمائر الملكية (mine / yours …)',
    rule:'صفة الملكية تأتي قبل الاسم: my car · our house. وضمير الملكية يقوم مقام الاسم ولا يأتي بعده اسم: Their house is blue. Ours is white. · Matt\'s car is new. Mine isn\'t. الضمائر: mine · yours · his · hers · its · ours · theirs.',
    parts:[
      {t:'قبل الاسم',d:'my · your · his · her · its · our · their + noun'},
      {t:'بدل الاسم',d:'mine · yours · his · hers · ours · theirs'},
      {t:'مثال',d:'His car is parked outside. Hers is in the garage.'},
    ],
    check:{q:'Your food is getting cold. I already ate _______.',o:['mine','my','me','my food mine'],a:0,en:'no noun → mine',ar:'بدون اسم → mine'},
    formula:[{t:'my / your / our …',c:'s'},{t:'+ noun',c:'v'},{t:'·',c:'p'},{t:'mine / yours / ours …',c:'k'},{t:'(no noun)',c:'p'}],
    compare:[
      {c1:'This is my book.',c2:'This book is mine.',ar:'صفة ↔ ضمير'},
      {c1:'The blue house is ours.',c2:'The red house is theirs.',ar:'أمثلة'},
    ],
    examples:[
      {s:'They spent their money. But I saved mine.',tr:'صرفوا فلوسهم، أمّا أنا فادّخرت فلوسي.',ar:'their / mine',ok:true},
      {s:'Her room is messy. His is very clean.',tr:'غرفتها فوضوية، غرفته نظيفة جداً.',ar:'her / his',ok:true},
      {s:'Our math class is tough. Is your\'s?',wrong:"your's",right:'yours',tr:'ضمائر الملكية بدون فاصلة علوية.',ok:false},
    ]
  },
  {
    title:'Inseparable phrasal verbs', ar:'الأفعال المركّبة غير القابلة للفصل: run into · get along with · look forward to',
    rule:'بعض الأفعال المركّبة لا نفصل بينها وبين المفعول، فيأتي المفعول بعدها كاملة: Bob ran into an old friend. · I\'m looking forward to my vacation. · Does Alice get along with her mother-in-law? ومنها: put up with · run out of · get together with · go back to · inquire about.',
    parts:[
      {t:'run into / run out of',d:'We are going to run out of gas.'},
      {t:'get along with / put up with',d:'How can you put up with neighbors who make so much noise?'},
      {t:'look forward to + ‑ing / اسم',d:"I'm looking forward to seeing my cousin."},
    ],
    check:{q:"I'm really looking forward to seeing my cousin. We really _______ well.",o:['get along','put up with','click on','run out'],a:0,en:'friendly → get along',ar:'نتوافق'},
    formula:[{t:'verb',c:'v'},{t:'+',c:'p'},{t:'particle (+ prep)',c:'k'},{t:'+',c:'p'},{t:'object',c:'s'}],
    compare:[
      {c1:'I ran into Bob. ✓',c2:'I ran Bob into. ✗',ar:'لا يُفصل'},
      {c1:'put up with',c2:'get along with',ar:'تحمّل ↔ توافق'},
    ],
    examples:[
      {s:'We got together with the Johnsons last weekend.',tr:'اجتمعنا مع عائلة جونسون نهاية الأسبوع.',ar:'got together with',ok:true},
      {s:'People who are unemployed can inquire about a job at the employment office.',tr:'العاطلون يستطيعون الاستفسار عن عمل.',ar:'inquire about',ok:true},
      {s:'I\'m looking forward to my vacation to.',wrong:'my vacation to',right:'to my vacation',tr:'المفعول بعد الفعل المركّب كاملاً.',ok:false},
    ]
  }
],
l2:[
  {
    title:'Past possibility: may / might / could have + V3', ar:'الاحتمال في الماضي: may have · might have · could have + التصريف الثالث',
    rule:'نستخدمها لما لا نكون متأكّدين ماذا حدث في الماضي: Where are my keys? — You may / might / could have left them at home. (ربما)',
    parts:[
      {t:'may have + V3',d:'He may have missed the bus.'},
      {t:'might have + V3',d:'You might have left them in the car.'},
      {t:'could have + V3',d:'Hannah could have left early.'},
    ],
    check:{q:'Where are my keys? — You _______ them at home.',o:['might have left','might left','might have leave','might leaving'],a:0,en:'might have + V3',ar:'might have + V3'},
    formula:[{t:'may / might / could',c:'v'},{t:'+',c:'p'},{t:'have',c:'k'},{t:'+',c:'p'},{t:'past participle',c:'s'}],
    compare:[
      {c1:'He may be at home. (الآن)',c2:'He may have been at home. (في الماضي)',ar:'حاضر ↔ ماضٍ'},
      {c1:'may have',c2:'might have / could have',ar:'نفس المعنى تقريباً'},
    ],
    examples:[
      {s:'The doctor could have gotten the illness from his patients.',tr:'ربما أصيب الطبيب من مرضاه.',ar:'could have gotten',ok:true},
      {s:'Mr. Sanders could have bought the wrong ticket.',tr:'ربما اشترى السيّد ساندرز التذكرة الخطأ.',ar:'could have bought',ok:true},
      {s:'She might has forgotten.',wrong:'might has',right:'might have',tr:'بعد might دائماً have.',ok:false},
    ]
  },
  {
    title:"Past deduction: must have / couldn't have", ar:"الاستنتاج في الماضي: must have (متأكّد نعم) · couldn't have (متأكّد لا)",
    rule:"must have + V3 = متأكّد 95% أنه حدث: The grass was wet. It must have rained last night. · couldn't have + V3 = مستحيل أنه حدث: She couldn't have been sick. I talked to her last night and she felt great.",
    parts:[
      {t:'must have + V3',d:'Jim must have taken the last cookie.'},
      {t:"couldn't have + V3",d:"A cigarette couldn't have caused the fire. My neighbor doesn't smoke."},
      {t:'must have been',d:'The concert must have been very popular.'},
    ],
    check:{q:'The grass was wet this morning. It _______ last night.',o:['must have rained','must rained','must have rain','couldn\'t have rained'],a:0,en:'evidence → must have + V3',ar:'دليل → must have'},
    formula:[{t:"must / couldn't",c:'v'},{t:'+',c:'p'},{t:'have',c:'k'},{t:'+',c:'p'},{t:'past participle',c:'s'}],
    compare:[
      {c1:'He must have left. (متأكّد غادر)',c2:"He couldn't have left. (مستحيل غادر)",ar:"must ↔ couldn't"},
      {c1:'must be (الآن)',c2:'must have been (الماضي)',ar:'حاضر ↔ ماضٍ'},
    ],
    examples:[
      {s:'I was in a car accident yesterday. I feel fine today. The accident couldn\'t have been serious.',tr:'الحادث لا يمكن أن يكون خطيراً.',ar:"couldn't have been",ok:true},
      {s:'They played their best. They couldn\'t have played any better.',tr:'لعبوا أفضل ما عندهم، لا يمكن أفضل من ذلك.',ar:"couldn't have played",ok:true},
      {s:'It must rained last night.',wrong:'must rained',right:'must have rained',tr:'نحتاج have قبل التصريف الثالث.',ok:false},
    ]
  },
  {
    title:'Causative: have / make / get someone do', ar:'السببية: have / make + شخص + فعل · get + شخص + to + فعل',
    rule:'make = يجبر: Mrs. Lee made her son wash the dishes. · have = يكلّف: Gloria is having her husband sweep the floor. · get + to = يقنع: Diane will get her son to cut the grass. لاحظ: get يحتاج to، أمّا make و have بدون to.',
    parts:[
      {t:'make + شخص + فعل',d:'The teacher made the students write a paragraph.'},
      {t:'have + شخص + فعل',d:"I'm having them build a house for me."},
      {t:'get + شخص + to + فعل',d:'The students can get the teacher to give them a break.'},
    ],
    check:{q:'What will Diane get her son to do? — Diane will get her son _______ the grass.',o:['to cut','cut','cutting','cuts'],a:0,en:'get + object + to',ar:'get + to'},
    formula:[{t:'make / have',c:'v'},{t:'+ person +',c:'s'},{t:'base verb',c:'k'},{t:'·',c:'p'},{t:'get + person + to + verb',c:'v'}],
    compare:[
      {c1:'made him wash ✓',c2:'made him to wash ✗',ar:'make بدون to'},
      {c1:'got him to wash ✓',c2:'got him wash ✗',ar:'get مع to'},
    ],
    examples:[
      {s:'The police officer made the man put his hands in the air.',tr:'أجبر الشرطي الرجل على رفع يديه.',ar:'made … put',ok:true},
      {s:'Gloria is having her husband sweep the floor.',tr:'غلوريا تخلّي زوجها يكنس الأرض.',ar:'having … sweep',ok:true},
      {s:'The teacher made the students to write a paragraph.',wrong:'made … to write',right:'made … write',tr:'بعد make لا نستخدم to.',ok:false},
    ]
  },
  {
    title:'few / little vs a few / a little', ar:'few و little (قليل جداً = تقريباً لا شيء) · a few و a little (بعض)',
    rule:'few + معدود و little + غير معدود بمعنى «تقريباً لا يوجد» (سلبي): Nicole has few friends and little free time. أمّا a few و a little فمعناها «بعض» (إيجابي): I have a few good friends. · Can we get a little cool air?',
    parts:[
      {t:'few + جمع (سلبي)',d:'Not many people really knew him well. = Few people knew him.'},
      {t:'little + غير معدود (سلبي)',d:'Little is known about life in the deepest part of the ocean.'},
      {t:'a few / a little (إيجابي)',d:"I've been here over a year, so I have a little experience."},
    ],
    check:{q:'The teacher has almost no respect for lazy students. = She has _______ respect for them.',o:['little','a little','few','a few'],a:0,en:'almost no + uncountable → little',ar:'غير معدود سلبي → little'},
    formula:[{t:'few / a few',c:'s'},{t:'+ countable',c:'v'},{t:'·',c:'p'},{t:'little / a little',c:'k'},{t:'+ uncountable',c:'v'}],
    compare:[
      {c1:'I have few friends. (حزين)',c2:'I have a few friends. (عندي بعض)',ar:'سلبي ↔ إيجابي'},
      {c1:'little time',c2:'few friends',ar:'غير معدود ↔ معدود'},
    ],
    examples:[
      {s:"I'm lucky to have a few good friends I can talk to.",tr:'أنا محظوظ بأنّ عندي بعض الأصدقاء.',ar:'a few',ok:true},
      {s:"A serious student has little time for parties.",tr:'الطالب الجادّ وقته قليل للحفلات.',ar:'little',ok:true},
      {s:'Few is known about the ocean floor.',wrong:'Few is known',right:'Little is known',tr:'المعرفة غير معدودة → little.',ok:false},
    ]
  }
],
l3:[
  {
    title:'Passive causative: have / get something done', ar:'السببية المجهولة: have / get + شيء + التصريف الثالث',
    rule:'لما يسوّي شخص آخر الشغل لك (مقابل خدمة غالباً): Josh had his car repaired. (الميكانيكي صلّحها) · Brenda got her silver rings polished. التركيب: have / get + الشيء + V3.',
    parts:[
      {t:'have + شيء + V3',d:'Jeremy had his picture taken.'},
      {t:'get + شيء + V3',d:'Al needs to get his computer fixed.'},
      {t:'بالأزمنة',d:"Carl will have his house painted. · Louise is having her uniform cleaned."},
    ],
    check:{q:"I'm going to have _______ this summer.",o:['my house painted','my house to paint','painted my house','him painted my house'],a:0,en:'have + object + V3',ar:'have + الشيء + V3'},
    formula:[{t:'have / get',c:'v'},{t:'+',c:'p'},{t:'object',c:'s'},{t:'+',c:'p'},{t:'past participle',c:'k'}],
    compare:[
      {c1:'I repaired my car. (بنفسي)',c2:'I had my car repaired. (غيري صلّحها)',ar:'بنفسي ↔ غيري'},
      {c1:'have it done',c2:'get it done',ar:'نفس المعنى'},
    ],
    examples:[
      {s:'Mike is getting his tooth pulled.',tr:'مايك يخلع ضرسه (عند الطبيب).',ar:'getting … pulled',ok:true},
      {s:'I got the oil in my car checked.',tr:'فحصت زيت سيّارتي (في المحطّة).',ar:'got … checked',ok:true},
      {s:'Did you know you can get your pictures developing at the supermarket?',wrong:'pictures developing',right:'pictures developed',tr:'بعد get + الشيء التصريف الثالث.',ok:false},
    ]
  },
  {
    title:'Past unreal conditional', ar:'الشرط في الماضي غير الواقعي: If + had + V3، would / could / might have + V3',
    rule:'نتكلّم عن شيء لم يحدث في الماضي ونتيجته المتخيّلة: If I had known, I would have helped you. (ما كنت أعرف) · If I had come earlier, I could have bought tickets.',
    parts:[
      {t:'If + had + V3',d:'If James had studied, he might have passed his test.'},
      {t:"If + hadn't + V3",d:"If I hadn't neglected to water my plant, it wouldn't have died."},
      {t:'الجواب أوّلاً',d:"He wouldn't have gotten a bad seat if he hadn't waited so long."},
    ],
    check:{q:'I would have gone to the picnic if the weather _______ better.',o:['had been','been','is','have been'],a:0,en:'If + had + V3',ar:'If + had + V3'},
    formula:[{t:'If + had (not) + V3',c:'k'},{t:',',c:'p'},{t:'subject',c:'s'},{t:'+',c:'p'},{t:'would / could / might have + V3',c:'v'}],
    compare:[
      {c1:'If I had money, I would buy it. (الآن)',c2:'If I had had money, I would have bought it. (الماضي)',ar:'حاضر ↔ ماضٍ'},
      {c1:'Cathy forgot her wallet.',c2:"She could have bought shoes if she hadn't forgotten it.",ar:'الواقع ↔ الخيال'},
    ],
    examples:[
      {s:"If he hadn't driven so fast, he wouldn't have gotten a ticket.",tr:'لو ما سرع ما أخذ مخالفة.',ar:"If he hadn't driven",ok:true},
      {s:'If you had taken precautions, nobody would have gotten hurt.',tr:'لو احتطت ما تأذّى أحد.',ar:'would have gotten',ok:true},
      {s:'If James studies, he might have passed.',wrong:'If James studies',right:'If James had studied',tr:'في الشرط الماضي نستخدم had + V3.',ok:false},
    ]
  },
  {
    title:'Adjectives with -able / -ible', ar:'تكوين الصفة بـ ‑able / ‑ible: achieve → achievable',
    rule:'نضيف ‑able (أو ‑ible) للفعل أو الاسم لنصنع صفة بمعنى «يمكن …»: achieve → achievable · believe → believable · manage → manageable · like → likable · rely → reliable · respect → respectable · understand → understandable · tax → taxable.',
    parts:[
      {t:'فعل + able',d:'I achieved my goal. The goal was achievable.'},
      {t:'تغيير الإملاء',d:'rely → reliable · like → likable'},
      {t:'الاستخدام',d:'Your cousin is really nice. Everyone says he\'s very likable.'},
    ],
    check:{q:'Do you think that completing this work in two weeks is _______?',o:['manageable','manage','manageably','managing'],a:0,en:'be + adjective',ar:'صفة → manageable'},
    formula:[{t:'verb / noun',c:'v'},{t:'+',c:'p'},{t:'‑able / ‑ible',c:'k'},{t:'=',c:'p'},{t:'adjective',c:'s'}],
    compare:[
      {c1:"I can't afford it. (فعل)",c2:"It's affordable. (صفة)",ar:'فعل ↔ صفة'},
      {c1:'believe',c2:'believable',ar:'يصدّق ↔ يُصدَّق'},
    ],
    examples:[
      {s:"Mike's story about the police isn't really believable.",tr:'قصّة مايك عن الشرطة غير قابلة للتصديق.',ar:'believable',ok:true},
      {s:'In some states, food and clothes aren\'t taxable.',tr:'في بعض الولايات الطعام والملابس معفاة من الضريبة.',ar:'taxable',ok:true},
      {s:'Most of the French isn\'t understand for me.',wrong:'understand',right:'understandable',tr:'بعد be نحتاج صفة.',ok:false},
    ]
  }
],
l4:[
  {
    title:'wish + past perfect', ar:'التمنّي عن الماضي (الندم): wish + had + التصريف الثالث',
    rule:'نستخدم wish + had (not) + V3 للندم على شيء حدث أو لم يحدث في الماضي: Greg wishes that he had gone to college. (ما راح) · I wish I hadn\'t stayed up so late. (سهرت)',
    parts:[
      {t:'wish + had + V3',d:'I wish that I had gone to college when I was a young man.'},
      {t:"wish + hadn't + V3",d:"I wish I hadn't blamed my son for breaking the window."},
      {t:'wish + could have + V3',d:'They wish they could have convinced their parents.'},
    ],
    check:{q:'Do you ever wish that you _______ born in a different country?',o:['had been','are','have been','were be'],a:0,en:'past wish → had been',ar:'wish + had + V3'},
    formula:[{t:'Subject',c:'s'},{t:'+',c:'p'},{t:'wish(es)',c:'v'},{t:'+',c:'p'},{t:"subject + had (n't) + V3",c:'k'}],
    compare:[
      {c1:'I wish I had a car. (الآن)',c2:'I wish I had bought a car. (الماضي)',ar:'حاضر ↔ ماضٍ'},
      {c1:'I regret not studying.',c2:'I wish I had studied.',ar:'regret ↔ wish'},
    ],
    examples:[
      {s:'Cindy wishes she hadn\'t hired Paul.',tr:'سيندي تتمنّى لو ما وظّفت بول.',ar:"wishes … hadn't hired",ok:true},
      {s:'Jim wishes he had gotten off work in time.',tr:'جيم يتمنّى لو خرج من العمل في الوقت.',ar:'had gotten',ok:true},
      {s:'I wish that I have gone to college.',wrong:'have gone',right:'had gone',tr:'للماضي بعد wish نستخدم had + V3.',ok:false},
    ]
  },
  {
    title:'too vs very', ar:'too (أكثر من اللازم = مشكلة) · very (جداً)',
    rule:'too + صفة تعني «زيادة عن اللزوم» ونتيجتها سلبية، وغالباً بعدها to + فعل: The tea is too hot to drink. أمّا very فتقوّي الصفة فقط بدون مشكلة: Learning a language is very difficult, but I can do it.',
    parts:[
      {t:'too + صفة + to',d:"I'm really too tired to go shopping."},
      {t:'too (مشكلة)',d:"I can't wear these pants anymore. They're too small."},
      {t:'very (تقوية)',d:"It's very important. · His illness is very serious, but he'll be all right."},
    ],
    check:{q:"Bob needs to wait another year to get a job. He's still _______ young.",o:['too','very','much','so much'],a:0,en:"can't → too",ar:'مشكلة → too'},
    formula:[{t:'too + adjective',c:'k'},{t:'+',c:'p'},{t:'(to + verb)',c:'v'},{t:'·',c:'p'},{t:'very + adjective',c:'s'}],
    compare:[
      {c1:"It's very hot, but I'll drink it.",c2:"It's too hot to drink.",ar:'very ↔ too'},
      {c1:'too quickly (خطأ)',c2:'very quickly (سريع فقط)',ar:'سلبي ↔ عادي'},
    ],
    examples:[
      {s:'She made a lot of mistakes. She did the work too quickly.',tr:'أخطأت كثيراً لأنها استعجلت زيادة.',ar:'too quickly',ok:true},
      {s:"Why are you three hours late? I've been very worried about you.",tr:'لماذا تأخّرت؟ كنت قلقاً جداً.',ar:'very worried',ok:true},
      {s:"I'm very tired to play soccer.",wrong:'very tired to',right:'too tired to',tr:'مع to + فعل (لا أستطيع) نستخدم too.',ok:false},
    ]
  },
  {
    title:'Reported speech (review)', ar:'الكلام المنقول (مراجعة): said (that) … · asked if / wh- …',
    rule:'لما ننقل الكلام بفعل ماضٍ (said, asked) نرجع الزمن خطوة: "I am watching TV." → Jim said he was watching TV. وفي السؤال المنقول نستخدم if أو أداة الاستفهام مع ترتيب الجملة الخبرية: Lucy asked us how often we wrote reports.',
    parts:[
      {t:'said (that)',d:'Lou said that Bob Blackwood was leading the election.'},
      {t:'asked if',d:'Pamela asked if we were having guests over for the holidays.'},
      {t:'asked + wh-',d:'Mr. Franks asked where he should apply for a hunting license.'},
    ],
    check:{q:'"When will you install the air conditioner?" → Alicia asked me when _______ install the air conditioner.',o:['I would','would I','would you','will I'],a:0,en:'subject + would',ar:'الفاعل قبل الفعل + would'},
    formula:[{t:'said / asked',c:'v'},{t:'+',c:'p'},{t:'(that / if / wh-)',c:'k'},{t:'+',c:'p'},{t:'subject + past verb',c:'s'}],
    compare:[
      {c1:'"You don\'t have to practice."',c2:"He said that I didn't have to practice.",ar:"don't → didn't"},
      {c1:'"How often do you write?"',c2:'She asked how often we wrote.',ar:'do you write → we wrote'},
    ],
    examples:[
      {s:'Victor asked Cynthia why she wanted to change jobs.',tr:'سأل فيكتور سينثيا لماذا تريد تغيير عملها.',ar:'why she wanted',ok:true},
      {s:'Arnold said that he would be back.',tr:'قال أرنولد إنه سيعود.',ar:'said that he would',ok:true},
      {s:'Lucy asked us how often do we write reports.',wrong:'do we write',right:'we wrote',tr:'في السؤال المنقول لا نستخدم do ونرجع الزمن.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WO — رتّب الجملة (word order)
// ═══════════════════════════════════════
const WO={
l1:[
  {words:["I'm",'looking','forward','to','my','vacation'],ans:"I'm looking forward to my vacation.",tr:'أتطلّع لإجازتي.',ar:'look forward to'},
  {words:["Let's",'go','out','for','dinner','tonight'],ans:"Let's go out for dinner tonight.",tr:'لنخرج للعشاء الليلة.',ar:'go out'},
  {words:['We','are','going','to','run','out','of','gas'],ans:'We are going to run out of gas.',tr:'سينفد منّا البنزين.',ar:'run out of'},
  {words:['Does','Alice','get','along','with','her','mother-in-law'],ans:'Does Alice get along with her mother-in-law?',tr:'هل تتوافق أليس مع حماتها؟',ar:'get along with'},
  {words:['Their','house','is','blue','Ours','is','white'],ans:'Their house is blue. Ours is white.',tr:'بيتهم أزرق، وبيتنا أبيض.',ar:'ours'},
  {words:["The","salesmen's",'boss','left','early'],ans:"The salesmen's boss left early.",tr:'مدير البائعين غادر مبكراً.',ar:"'s"},
  {words:['Bob','ran','into','an','old','friend'],ans:'Bob ran into an old friend.',tr:'صادف بوب صديقاً قديماً.',ar:'run into'},
],
l2:[
  {words:['Jim','must','have','taken','the','last','cookie'],ans:'Jim must have taken the last cookie.',tr:'لا بدّ أنّ جيم أخذ آخر بسكويتة.',ar:'must have'},
  {words:['It','must','have','rained','last','night'],ans:'It must have rained last night.',tr:'لا بدّ أنها أمطرت البارحة.',ar:'must have'},
  {words:['She',"couldn't",'have','been','sick','today'],ans:"She couldn't have been sick today.",tr:'لا يمكن أن تكون مريضة اليوم.',ar:"couldn't have"},
  {words:['Hannah','could','have','left','early'],ans:'Hannah could have left early.',tr:'ربما غادرت هانا مبكراً.',ar:'could have'},
  {words:['Mrs.','Lee','made','her','son','wash','the','dishes'],ans:'Mrs. Lee made her son wash the dishes.',tr:'أجبرت السيّدة لي ابنها على غسل الصحون.',ar:'make + verb'},
  {words:['Diane','will','get','her','son','to','cut','the','grass'],ans:'Diane will get her son to cut the grass.',tr:'ستقنع ديان ابنها بقصّ العشب.',ar:'get + to'},
  {words:['Nicole','has','little','free','time','and','few','friends'],ans:'Nicole has little free time and few friends.',tr:'نيكول وقتها قليل وأصدقاؤها قلّة.',ar:'few / little'},
],
l3:[
  {words:['Josh','had','his','car','repaired'],ans:'Josh had his car repaired.',tr:'صلّح جوش سيّارته (عند الميكانيكي).',ar:'have something done'},
  {words:['Brenda','got','her','silver','rings','polished'],ans:'Brenda got her silver rings polished.',tr:'لمّعت بريندا خواتمها الفضّية.',ar:'get something done'},
  {words:['Al','needs','to','get','his','computer','fixed'],ans:'Al needs to get his computer fixed.',tr:'آل يحتاج يصلّح كمبيوتره.',ar:'get … fixed'},
  {words:['If','I','had','come','earlier','I','could','have','bought','tickets'],ans:'If I had come earlier, I could have bought tickets.',tr:'لو جيت أبكر لاشتريت تذاكر.',ar:'past conditional'},
  {words:['If','I','had','known','I','would','have','helped','you'],ans:'If I had known, I would have helped you.',tr:'لو كنت أعرف لساعدتك.',ar:'past conditional'},
  {words:['The','goal','was','achievable'],ans:'The goal was achievable.',tr:'الهدف كان قابلاً للتحقيق.',ar:'‑able'},
  {words:['It','requires','a','great','deal','of','skill'],ans:'It requires a great deal of skill.',tr:'يتطلّب مهارة كبيرة.',ar:'skill'},
],
l4:[
  {words:['Greg','wishes','that','he','had','gone','to','college'],ans:'Greg wishes that he had gone to college.',tr:'غريغ يتمنّى لو دخل الجامعة.',ar:'wish + had'},
  {words:['I','wish','I',"hadn't",'stayed','up','so','late'],ans:"I wish I hadn't stayed up so late.",tr:'أتمنّى لو ما سهرت لهذا الوقت.',ar:"wish + hadn't"},
  {words:['The','tea','is','too','hot','to','drink'],ans:'The tea is too hot to drink.',tr:'الشاي حارّ جداً لا يُشرب.',ar:'too … to'},
  {words:['Jim','said','he','was','watching','TV'],ans:'Jim said he was watching TV.',tr:'قال جيم إنه كان يشاهد التلفاز.',ar:'reported speech'},
  {words:['I','regret','not','studying','for','the','quiz'],ans:'I regret not studying for the quiz.',tr:'أندم أني ما ذاكرت للاختبار.',ar:'regret'},
  {words:['Sam','and','Luke','always','stay','up','late'],ans:'Sam and Luke always stay up late.',tr:'سام ولوك دائماً يسهران.',ar:'stay up'},
  {words:['I','need','to','turn','in','my','assignment'],ans:'I need to turn in my assignment.',tr:'أحتاج أن أسلّم واجبي.',ar:'turn in'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  {q:'Why is Alex attracted to sports cars? — Because he _______.',o:['likes the way they look','prefers traveling by plane',"doesn't have enough money",'needs to wash his car'],a:0,en:'attracted → likes',ar:'يعجبه شكلها',tr:'لماذا تجذبه السيّارات الرياضية؟ يعجبه شكلها.'},
  {q:"Do boys also attend Maria's school? — No, only _______ can attend.",o:['females','couples','males','spouses'],a:0,en:'not boys → females',ar:'الإناث',tr:'لا، الإناث فقط.'},
  {q:"Does your new roommate get upset with you easily? — No, he doesn't. He's really _______.",o:['tolerant','worried','eager','certain'],a:0,en:'not upset → tolerant',ar:'متسامح',tr:'زميلي متسامح جداً.'},
  {q:"When did the Johnsons' marriage end? — They _______ three years ago.",o:['divorced','had grandchildren','met each other','completed it'],a:0,en:'marriage end → divorced',ar:'تطلّقا',tr:'تطلّقا قبل ثلاث سنوات.'},
  {q:'I need someone to help with this economics project. — Really? Mark has _______.',o:['a lot of knowledge in that area','ended up well','two ex-wives','four great-grandchildren'],a:0,en:'help → knowledge',ar:'معرفة',tr:'مارك عنده معرفة في هذا المجال.'},
  {q:'How can you sleep with neighbors who make so much noise? — Well, I guess I just _______ it.',o:['put up with','believe in','inquire about','click on'],a:0,en:'tolerate → put up with',ar:'أتحمّله',tr:'أظنّني أتحمّله فقط.'},
  {q:'The new computer is incomplete. It has _______.',o:['no power cord','all of its components','excellent software','a new keyboard'],a:0,en:'incomplete → missing',ar:'ناقص',tr:'الكمبيوتر ناقص، ما فيه سلك.'},
  {q:"If you neglect your work, you'll _______.",o:['get fired','be promoted','retire','succeed'],a:0,en:'neglect → fired',ar:'تُفصل',tr:'إذا أهملت عملك ستُفصل.'},
  {q:'Paul can increase his knowledge by _______.',o:['reading','sleeping','working out','eating'],a:0,en:'knowledge → reading',ar:'القراءة',tr:'يزيد بول معرفته بالقراءة.'},
  {q:'Jane told me which neighborhood she lives in, but I need her _______ street address.',o:['specific','incomplete','general','tolerant'],a:0,en:'exact → specific',ar:'المحدّد',tr:'أحتاج عنوانها المحدّد.'},
  {q:"Russell hasn't failed any exams, so he's _______ well in school.",o:['getting along','neglecting','attracting','ending up'],a:0,en:'doing well → getting along',ar:'يتقدّم',tr:'راسل يتقدّم جيّداً في الدراسة.'},
  {q:'Dan and his wife never argue. They have an excellent _______.',o:['relationship','culture','spouse','link'],a:0,en:'never argue → relationship',ar:'علاقة',tr:'علاقتهما ممتازة.'},
  {q:'The general opinion is that the test was too hard. _______ students agree that it was.',o:['Most','Not many','None','Few'],a:0,en:'general opinion → most',ar:'معظم',tr:'معظم الطلاب يرون أنّ الاختبار صعب.'},
  {q:'The runner was supposed to win the race, but he _______ in third place.',o:['ended up','set aside','got along','put up'],a:0,en:'final result → ended up',ar:'انتهى به',tr:'انتهى به في المركز الثالث.'},
  {q:'Doing 100 push-ups without stopping requires a _______ amount of strength.',o:['certain','incomplete','tolerant','eager'],a:0,en:'certain amount',ar:'قدر معيّن',tr:'100 ضغطة تتطلّب قدراً معيّناً من القوّة.'},
  {q:'Jacqueline was eager to start her new job. She was _______ it.',o:['ready to do','cautious about','tired of','bored with'],a:0,en:'eager → ready',ar:'متشوّقة',tr:'كانت متشوّقة لوظيفتها.'},
  {q:"I'm very interested in traveling to foreign countries and learning about different _______.",o:['cultures','links','files','spouses'],a:0,en:'countries → cultures',ar:'ثقافات',tr:'أحبّ التعرّف على الثقافات المختلفة.'},
  {q:'It can be difficult to tell the sex of some animals. The _______ look alike.',o:['males and females','young and old','safe and dangerous','big and small'],a:0,en:'sex → males and females',ar:'الذكور والإناث',tr:'الذكور والإناث متشابهون.'},
  {q:'We usually eat chicken _______ rice and vegetables.',o:['along with','in addition','such as','alongside'],a:0,en:'together → along with',ar:'مع',tr:'نأكل الدجاج مع الأرز والخضار.'},
  {q:"These are _______ chairs. Those are yours. (we)",o:['our','ours','we','us'],a:0,en:'+ noun → our',ar:'our + اسم',tr:'هذه كراسينا.'},
  {q:'His car is parked outside. _______ is in the garage. (she)',o:['Hers','Her','She','Her\'s'],a:0,en:'no noun → hers',ar:'بدون اسم → hers',tr:'سيّارته بالخارج وسيّارتها في الكراج.'},
  {q:'The blue house is ours. The red house is _______. (they)',o:['theirs','their','them','their\'s'],a:0,en:'no noun → theirs',ar:'theirs',tr:'البيت الأحمر بيتهم.'},
  {q:'The company has a new president. The _______ new president has 20 years of experience.',o:["company's","company'","companys'",'companies'],a:0,en:"singular + 's",ar:"مفرد + 's",tr:'رئيس الشركة الجديد خبرته 20 سنة.'},
  {q:"Kendra has a new car. _______ new car is a sports car.",o:["Kendra's","Kendra'","Kendras'",'Kendras'],a:0,en:"name + 's",ar:"اسم + 's",tr:'سيّارة كندرا رياضية.'},
  {q:'The women have an exercise class. The _______ exercise class started 30 minutes ago.',o:["women's","womens'","women'",'womens'],a:0,en:"irregular plural + 's",ar:"جمع شاذّ + 's",tr:'حصّة النساء بدأت قبل 30 دقيقة.'},
  {q:"London has many famous sights. _______ famous sights include Big Ben.",o:["London's","Londons'","London'",'Londons'],a:0,en:"name + 's",ar:"London's",tr:'معالم لندن الشهيرة.'},
  {q:'Choose the correct sentence. (forward)',o:["I'm looking forward to my vacation.","I'm looking to forward my vacation.","I'm forward looking to my vacation.","I'm looking my vacation forward to."],a:0,en:'look forward to + noun',ar:'look forward to',tr:'أتطلّع لإجازتي.'},
  {q:'Choose the correct sentence. (along)',o:['Does Alice get along with her mother-in-law?','Does Alice get with along her mother-in-law?','Does Alice along get with her mother-in-law?','Does Alice get her mother-in-law along with?'],a:0,en:'get along with',ar:'get along with',tr:'هل تتوافق أليس مع حماتها؟'},
],
l2:[
  {q:"Did you return David's book? — Yes, yesterday. I _______.",o:['dropped it off','ran across it','insisted on it','stayed away'],a:0,en:'return → dropped off',ar:'أوصلته',tr:'هل أرجعت كتاب ديفيد؟ نعم، أوصلته أمس.'},
  {q:'What did Jill say about that new restaurant on the corner? — She said to _______ it.',o:['keep away from','get through with','click on','arrange'],a:0,en:'bad restaurant → keep away',ar:'نبتعد عنه',tr:'قالت أن نبتعد عنه.'},
  {q:'Jim will be too ill to speak at the meeting. — Then Tom can speak _______ Jim.',o:['in place of','according to','along with','responding to'],a:0,en:'instead → in place of',ar:'بدلاً من',tr:'إذن يتكلّم توم بدلاً من جيم.'},
  {q:'Does the colonel want all officers to attend the briefing? — Yes, he absolutely _______.',o:['insists on it','assists them','inspects it','keeps away'],a:0,en:'want strongly → insists',ar:'يصرّ',tr:'نعم، يصرّ على ذلك.'},
  {q:'What did the dog do now? — It _______ a child.',o:['bit','blamed','advised','misplaced'],a:0,en:'dog → bit',ar:'عضّ',tr:'عضّ الكلب طفلاً.'},
  {q:"Why did you move all of the furniture? — We're going to _______ differently.",o:['arrange it','assist them','inspect it','search them'],a:0,en:'furniture → arrange',ar:'نرتّبه',tr:'سنرتّب الأثاث بشكل مختلف.'},
  {q:'Wearing seat belts prevents _______.',o:['injuries','engines','control','fuel'],a:0,en:'seat belts → injuries',ar:'الإصابات',tr:'حزام الأمان يمنع الإصابات.'},
  {q:'The flag ceremony was performed perfectly according to the _______.',o:['regulation','appointment','forecast','helmet'],a:0,en:'according to → regulation',ar:'اللوائح',tr:'أُدّيت مراسم العلم وفق اللوائح.'},
  {q:'We need to arrange _______.',o:['the wedding','my brother','some toothpaste','the helmet'],a:0,en:'arrange → event',ar:'العرس',tr:'نحتاج أن نرتّب للعرس.'},
  {q:'Although a tornado destroyed the building, rescue workers were able to _______ the injured people.',o:['get through to','keep away from','drop off','use up'],a:0,en:'reach → get through to',ar:'يصلوا إلى',tr:'استطاع المسعفون الوصول للمصابين.'},
  {q:"I can offer you a bite if you're _______.",o:['hungry','tired','angry','sick'],a:0,en:'bite → hungry',ar:'جائع',tr:'أقدر أعطيك لقمة إذا كنت جائعاً.'},
  {q:'My computer had a fatal error. I think I _______.',o:['need to buy a new one','can lend it to you','will use it tomorrow','fixed it'],a:0,en:'fatal → new one',ar:'جهاز جديد',tr:'الخطأ قاتل، أحتاج جهازاً جديداً.'},
  {q:'Ms. Dupree, I could use your _______ with this report.',o:['assistance','chemical','helmet','fuel'],a:0,en:'help → assistance',ar:'مساعدتك',tr:'أحتاج مساعدتك في التقرير.'},
  {q:'I like my coffee sweet. I need _______ three spoons of sugar.',o:['at least','otherwise','consequently','in place of'],a:0,en:'minimum → at least',ar:'على الأقلّ',tr:'أحتاج ثلاث ملاعق سكّر على الأقلّ.'},
  {q:'What special _______ do you use to study vocabulary so thoroughly?',o:['method','department','culture','fuel'],a:0,en:'way → method',ar:'طريقة',tr:'ما طريقتك في دراسة المفردات؟'},
  {q:'Not setting up barricades around the flood was _______ mistake.',o:['a fatal','a trim','an entire','a convinced'],a:0,en:'deadly → fatal',ar:'قاتل',tr:'عدم وضع حواجز كان خطأً قاتلاً.'},
  {q:'He drowned because he _______.',o:["couldn't swim",'was bummed','has an illness','was hungry'],a:0,en:'drowned → swim',ar:'لم يستطع السباحة',tr:'غرق لأنه لا يعرف السباحة.'},
  {q:'Fuel is used for _______.',o:['powering vehicles','washing dishes','designing planes','cooking rice'],a:0,en:'fuel → vehicles',ar:'تشغيل المركبات',tr:'الوقود يُستخدم لتشغيل المركبات.'},
  {q:'Hey! Look at this half-eaten cookie. Who took a _______ out of it?',o:['bite','rest','wish','method'],a:0,en:'half-eaten → bite',ar:'قضمة',tr:'من قضم البسكويتة؟'},
  {q:"He's very convincing. He can _______.",o:['make you change your mind','help you study','invite you to a party','drive you home'],a:0,en:'convincing → change mind',ar:'يغيّر رأيك',tr:'هو مقنع جداً، يغيّر رأيك.'},
  {q:'The teacher has almost no respect for lazy students. → _______',o:['little','a little','few','a few'],a:0,en:'almost no + uncountable',ar:'little',tr:'المعلّم لا يحترم الكسالى تقريباً.'},
  {q:'Not many people who take piano lessons become professional musicians. → _______',o:['few','a few','little','a little'],a:0,en:'not many → few',ar:'few',tr:'قليلون يصبحون محترفين.'},
  {q:"I'm very lucky to have 3 or 4 good friends. → _______",o:['a few','few','little','a little'],a:0,en:'some (positive) → a few',ar:'a few',tr:'عندي بعض الأصدقاء الجيّدين.'},
  {q:"Can we open the window and get some cool air in here? → _______",o:['a little','little','a few','few'],a:0,en:'some + uncountable → a little',ar:'a little',tr:'نفتح النافذة لبعض الهواء.'},
  {q:'What did the teacher make the students do? — The teacher made the students _______ a paragraph.',o:['write','to write','writing','wrote'],a:0,en:'make + base verb',ar:'make + الفعل الأصلي',tr:'جعل المعلّم الطلاب يكتبون فقرة.'},
  {q:'What is Gloria having her husband do? — Gloria is having her husband _______ the floor.',o:['sweep','to sweep','swept','sweeping'],a:0,en:'have + base verb',ar:'have + الفعل الأصلي',tr:'غلوريا تخلّي زوجها يكنس.'},
  {q:'What can the students get the teacher to do? — The students can get the teacher _______ them a break.',o:['to give','give','giving','gave'],a:0,en:'get + to',ar:'get + to',tr:'يقدر الطلاب يقنعون المعلّم يعطيهم استراحة.'},
  {q:"There are no more cookies on the plate, but there's a cookie on Jim's desk. → Jim _______ the last cookie.",o:['must have taken','must take','could take','must have take'],a:0,en:'evidence → must have + V3',ar:'must have taken',tr:'لا بدّ أنّ جيم أخذ آخر بسكويتة.'},
  {q:'There were a lot of people at the concert. → The concert _______ very popular.',o:['must have been','must be been','must has been',"couldn't have been"],a:0,en:'must have been',ar:'must have been',tr:'لا بدّ أنّ الحفل كان مشهوراً.'},
  {q:"The fireman said a cigarette caused the fire, but my neighbor doesn't smoke. → A cigarette _______ the fire.",o:["couldn't have caused",'must have caused',"couldn't caused",'may cause'],a:0,en:"impossible → couldn't have",ar:"couldn't have",tr:'مستحيل أن تكون سيجارة سبّبت الحريق.'},
],
l3:[
  {q:'Did you know that Jane was promoted? — No, I need to _______ her.',o:['congratulate','get through to','keep away from','persuade'],a:0,en:'promoted → congratulate',ar:'أهنّئها',tr:'لم أعرف، يجب أن أهنّئها.'},
  {q:'Did you ever miss a day of school? — No, I had perfect _______.',o:['attendance','confidence','capability','guidance'],a:0,en:'never missed → attendance',ar:'حضور',tr:'لا، حضوري كامل.'},
  {q:'Is the information a secret? — That\'s correct. You cannot _______ it.',o:['obtain','achieve','prevent','operate'],a:0,en:'secret → cannot obtain',ar:'تحصل عليها',tr:'صحيح، لا تستطيع الحصول عليها.'},
  {q:'Did the company do well this year? — Yes, the company _______.',o:['accomplished its goals','ended up with no money','neglected to hire anyone','is next to the bank'],a:0,en:'did well → accomplished',ar:'حقّقت أهدافها',tr:'نعم، حقّقت الشركة أهدافها.'},
  {q:"Are you certain that your team will win the game? — Yes, I'm very _______.",o:['confident','tolerant','sensible','cautious'],a:0,en:'certain → confident',ar:'واثق',tr:'نعم، أنا واثق جداً.'},
  {q:"Was the meeting educational? — No, I didn't _______.",o:['learn anything','get rid of it','gather on time','see anyone there'],a:0,en:'educational → learn',ar:'أتعلّم شيئاً',tr:'لا، لم أتعلّم شيئاً.'},
  {q:'Were there lots of people at your party? — Yes, _______ people came.',o:['quite a few','a couple of','no','several'],a:0,en:'lots → quite a few',ar:'عدد كبير',tr:'نعم، جاء عدد كبير.'},
  {q:"I'm very tired because I didn't get _______ sleep last night.",o:['sufficient','general','tolerant','routine'],a:0,en:'enough → sufficient',ar:'كافٍ',tr:'متعب لأني ما نمت كفاية.'},
  {q:'1st Lt Andrews succeeded in becoming a pilot, so he _______.',o:['was very happy','tried again','asked for advice','dropped out'],a:0,en:'succeeded → happy',ar:'سعيد',tr:'نجح فكان سعيداً جداً.'},
  {q:'The air traffic controller _______ the pilot to a safe landing.',o:['guided','canceled','divorced','objected'],a:0,en:'controller → guided',ar:'أرشد',tr:'أرشد المراقب الطيّار لهبوط آمن.'},
  {q:'Arnold has a lot of self-confidence because he _______.',o:['does many things well','spent too much money','sleeps late each morning','failed his test'],a:0,en:'confidence → does well',ar:'يجيد أشياء كثيرة',tr:'ثقته بنفسه عالية لأنه يجيد الكثير.'},
  {q:"Can you explain this report to me? It doesn't _______.",o:['make sense','have time','need help','succeed'],a:0,en:'explain → make sense',ar:'ليس منطقياً',tr:'التقرير غير مفهوم.'},
  {q:'You can _______ this technique to change the oil in your car.',o:['use','wash','fire','object'],a:0,en:'technique → use',ar:'تستخدم',tr:'تستخدم هذه الطريقة لتغيير الزيت.'},
  {q:"It's important to achieve _______.",o:['good grades','lunch and dinner','a new car','a rest'],a:0,en:'achieve → grades',ar:'درجات جيّدة',tr:'من المهمّ تحقيق درجات جيّدة.'},
  {q:'Dr. Macy _______ a new way to treat the flu.',o:['developed','drowned','furnished','objected'],a:0,en:'new way → developed',ar:'طوّر',tr:'طوّر الدكتور ميسي علاجاً جديداً للإنفلونزا.'},
  {q:'You can only graduate _______ you pass all your classes.',o:['once','before','until','unless'],a:0,en:'after → once',ar:'بمجرّد أن',tr:'تتخرّج بمجرّد أن تنجح في كلّ المواد.'},
  {q:'New college graduates often need guidance about how to _______.',o:['find jobs','take classes','retire','sleep'],a:0,en:'graduates → jobs',ar:'إيجاد وظائف',tr:'الخرّيجون يحتاجون إرشاداً لإيجاد عمل.'},
  {q:"The employees objected to the boss's plan to _______.",o:['decrease their pay','consider their needs','promote them','give them a bonus'],a:0,en:'objected → bad plan',ar:'تخفيض رواتبهم',tr:'اعترض الموظّفون على خطّة تخفيض الرواتب.'},
  {q:'The recruits had a difficult time _______ the new schedule.',o:['adjusting to','running across','shutting down','objecting'],a:0,en:'new schedule → adjust to',ar:'التأقلم مع',tr:'صعب على المجنّدين التأقلم مع الجدول.'},
  {q:'I have a routine _______ tomorrow.',o:['physical','fire','emergency','mission'],a:0,en:'routine physical (checkup)',ar:'فحص روتيني',tr:'عندي فحص طبّي روتيني غداً.'},
  {q:"The unit's mission is _______.",o:['to guard the base','green and brown','to sleep late','a technique'],a:0,en:'mission → task',ar:'حراسة القاعدة',tr:'مهمّة الوحدة حراسة القاعدة.'},
  {q:'It requires a great deal of _______ to become a pilot.',o:['skill','routine','attendance','guidance'],a:0,en:'pilot → skill',ar:'مهارة',tr:'تحتاج مهارة كبيرة لتصبح طيّاراً.'},
  {q:"James didn't study. He didn't pass his test. → _______",o:['If James had studied, he might have passed his test.','If James studies, he might have passed his test.','If James is studying, he might pass his test.','If James studied, he passes his test.'],a:0,en:'past unreal',ar:'If + had + V3',tr:'لو ذاكر جيمس لربما نجح.'},
  {q:"Cathy forgot her wallet. She couldn't buy shoes. → _______",o:["Cathy could have bought shoes if she hadn't forgotten her wallet.",'Cathy buys shoes if she hadn\'t forgotten her wallet.','Cathy could have bought shoes if she were forgetting her wallet.','Cathy can buy shoes if she forgets her wallet.'],a:0,en:"could have + if hadn't",ar:'الشرط الماضي',tr:'لو ما نسيت محفظتها لاشترت أحذية.'},
  {q:'I neglected to water my plant. It died. → _______',o:["If I hadn't neglected to water my plant, it wouldn't have died.",'If I have neglected to water my plant, it wouldn\'t have died.',"If I hadn't neglected to water my plant, it isn't dying.","If I don't neglect my plant, it won't die."],a:0,en:"If + hadn't, wouldn't have",ar:'الشرط الماضي',tr:'لو ما أهملت النبتة ما ماتت.'},
  {q:'There was a thunderstorm. Our flight left two hours late. → _______',o:["Our flight wouldn't have left two hours late if there hadn't been a thunderstorm.","Our flight isn't leaving two hours late if there hadn't been a thunderstorm.","Our flight hadn't left two hours late if there hadn't been a thunderstorm.","Our flight won't leave late if there isn't a storm."],a:0,en:"wouldn't have + if hadn't",ar:'الشرط الماضي',tr:'لولا العاصفة ما تأخّرت الرحلة.'},
  {q:"I can't _______ to eat out in restaurants every night.",o:['afford','affordable','affording','afforded'],a:0,en:"can't + verb",ar:'فعل',tr:'لا أقدر على الأكل في المطاعم كلّ ليلة.'},
  {q:'It\'s important for children to show _______ to their parents.',o:['respect','respectable','respecting','respected'],a:0,en:'show + noun',ar:'اسم',tr:'مهمّ أن يُظهر الأطفال الاحترام لوالديهم.'},
  {q:"It's important to have friends you can _______ on.",o:['rely','reliable','reliably','relying'],a:0,en:'can + verb',ar:'فعل',tr:'مهمّ أن يكون لك أصدقاء تعتمد عليهم.'},
  {q:'What did Jeremy have done? — Jeremy had his picture _______.',o:['taken','take','taking','to take'],a:0,en:'have + object + V3',ar:'V3',tr:'جيريمي التقط صورته (عند مصوّر).'},
  {q:'What will Carl have done to his house? — Carl will have his house _______.',o:['painted','paint','painting','to paint'],a:0,en:'have + object + V3',ar:'V3',tr:'كارل سيدهن بيته (عند عمّال).'},
  {q:'If you had taken precautions, nobody _______ hurt.',o:['would have gotten','will get','could gotten','would have get'],a:0,en:'would have + V3',ar:'would have gotten',tr:'لو احتطت ما تأذّى أحد.'},
  {q:'Did you know that you can get _______ at the supermarket?',o:['your pictures developed','developed your pictures','your pictures developing','to developed your pictures'],a:0,en:'get + object + V3',ar:'get + الشيء + V3',tr:'تقدر تطبع صورك في السوبرماركت.'},
  {q:'Your cousin is really nice. Everyone says he\'s very _______.',o:['likable','like','liking','to like'],a:0,en:'very + adjective',ar:'محبوب',tr:'ابن عمّك لطيف، الكلّ يقول إنه محبوب.'},
],
l4:[
  {q:'Are you sorry you bought that old car? — Yes. I _______.',o:['regret my decision','handed in my paper','accomplished a lot','learned nothing'],a:0,en:'sorry → regret',ar:'أندم',tr:'هل أنت نادم؟ نعم، أندم على قراري.'},
  {q:"Is that boy bothering you? — Yes, he's really _______.",o:['annoying','lenient','helpful','disappointing'],a:0,en:'bothering → annoying',ar:'مزعج',tr:'نعم، مزعج جداً.'},
  {q:"Will you stay at that cheap hotel again? — No, I've _______.",o:['learned my lesson','lost my temper','assumed responsibility','taken off work'],a:0,en:'never again → learned lesson',ar:'تعلّمت الدرس',tr:'لا، تعلّمت الدرس.'},
  {q:'Why is everyone leaving work early? — They are _______.',o:['rushing to get home before the snowstorm','losing their tempers','staying up late','turning in their assignments'],a:0,en:'leaving early → rushing',ar:'مستعجلين',tr:'يستعجلون للبيت قبل العاصفة.'},
  {q:'Do you think there is a lack of discipline in this unit? — No. I think that the soldiers _______.',o:['work very hard','are on leave next week','have an exercise tomorrow','are happy with the barracks'],a:0,en:'no lack → work hard',ar:'يعملون بجدّ',tr:'لا، الجنود يعملون بجدّ.'},
  {q:'Does Mike feel guilty about what he did? — Yes, he feels _______.',o:['sorry','tired','excited','bored'],a:0,en:'guilty → sorry',ar:'نادم',tr:'نعم، يشعر بالأسف.'},
  {q:'Young people who drop out of school are likely to be _______ in the future.',o:['unemployed','successful','comfortable','lenient'],a:0,en:'drop out → unemployed',ar:'عاطلين',tr:'من يترك الدراسة غالباً يكون عاطلاً.'},
  {q:'I have to turn in my _______ tomorrow.',o:['assignment to my teacher','vacation to my brother','present to my friend','temper'],a:0,en:'turn in → assignment',ar:'الواجب',tr:'أسلّم واجبي للمعلّم غداً.'},
  {q:'Ben felt stupid because he _______.',o:['locked his keys in his car','increased his confidence','received an award','helped a friend'],a:0,en:'stupid → mistake',ar:'خطأ',tr:'شعر بن بالغباء لأنه قفل مفاتيحه في السيّارة.'},
  {q:'Jerry likes to drink tea _______ coffee.',o:['as well as','as soon as','alongside of','in place'],a:0,en:'and also → as well as',ar:'وكذلك',tr:'جيري يحبّ الشاي والقهوة.'},
  {q:'Mr. Smith was annoyed when I _______.',o:['arrived to work late','finished the work on time','helped him','called him'],a:0,en:'annoyed → late',ar:'تأخّرت',tr:'انزعج السيّد سميث لأني تأخّرت.'},
  {q:'This city lacks _______.',o:['entertainment','danger','hazards','traffic'],a:0,en:'lacks → something good',ar:'الترفيه',tr:'هذه المدينة ينقصها الترفيه.'},
  {q:'I feel helpless when I _______.',o:["can't solve a problem","don't have enough work to do",'adjust the volume','win a game'],a:0,en:'helpless → can\'t solve',ar:'لا أستطيع الحلّ',tr:'أشعر بالعجز عندما لا أحلّ المشكلة.'},
  {q:'Does Sam have any _______ about his trip to New York City?',o:['regrets','chemicals','missions','attentions'],a:0,en:'trip → regrets',ar:'ندم',tr:'هل سام نادم على رحلته؟'},
  {q:'I need to take off _______ Tuesday morning for a dentist appointment.',o:['from work','my boss','your teeth','my homework'],a:0,en:'take off from work',ar:'من العمل',tr:'أحتاج إجازة من العمل صباح الثلاثاء.'},
  {q:"The coach is very strict with the players. He doesn't let them _______.",o:['skip practices','work hard','help each other','win'],a:0,en:'strict → no skipping',ar:'يتغيّبون',tr:'المدرّب صارم، لا يسمح بالغياب.'},
  {q:'When traffic is heavy, be careful not to _______ with the other drivers.',o:['lose your temper','start out','learn a lesson','stay up'],a:0,en:'traffic → lose temper',ar:'تفقد أعصابك',tr:'لا تفقد أعصابك في الزحمة.'},
  {q:"Class, I'd like someone to _______ to read the next paragraph.",o:['volunteer','waste','regret','rush'],a:0,en:'someone offers → volunteer',ar:'يتطوّع',tr:'أريد متطوّعاً لقراءة الفقرة.'},
  {q:'Sam and Luke always _______ late before a test.',o:['stay up','rush','tolerate','hand in'],a:0,en:'late → stay up',ar:'يسهران',tr:'سام ولوك يسهران قبل الاختبار.'},
  {q:'Sam always wastes his _______.',o:['money','homework','childhood','attention'],a:0,en:'waste money',ar:'ماله',tr:'سام دائماً يهدر ماله.'},
  {q:'Your speeding ticket has come to the _______ of the commander.',o:['attention','regret','attendance','lack'],a:0,en:'come to the attention',ar:'علم / انتباه',tr:'مخالفتك وصلت لعلم القائد.'},
  {q:"I can't wear these pants anymore. They're _______ small for me.",o:['too','very','much','so much'],a:0,en:'problem → too',ar:'too',tr:'البنطلون صغير جداً عليّ.'},
  {q:"We need to find the right person to do this assignment. It's _______ important.",o:['very','too','much','enough'],a:0,en:'emphasis → very',ar:'very',tr:'هذه المهمّة مهمّة جداً.'},
  {q:"I'm really _______ tired to go shopping. I'll do it tomorrow.",o:['too','very','so much','enough'],a:0,en:'too … to',ar:'too',tr:'متعب جداً لا أقدر أتسوّق.'},
  {q:"Learning another language is _______ difficult, but I'm confident I can do it.",o:['very','too','enough','so much'],a:0,en:'but I can → very',ar:'very',tr:'تعلّم لغة صعب جداً لكني أقدر.'},
  {q:"Pamela: Are you having guests over? → Pamela asked _______ we were having guests over.",o:['if','that if','that','what'],a:0,en:'yes/no → if',ar:'if',tr:'سألت باميلا إن كان عندنا ضيوف.'},
  {q:'Mr. Franks: Where should I apply for a hunting license? → Mr. Franks asked where _______ for a hunting license.',o:['he should apply','I should apply','should he apply','he should applied'],a:0,en:'subject + should',ar:'he should',tr:'سأل أين يقدّم على رخصة صيد.'},
  {q:'Lucy: How often do you write reports? → Lucy asked us how often _______ reports.',o:['we wrote','do we write','do you write','we write'],a:0,en:'do you write → we wrote',ar:'we wrote',tr:'سألتنا لوسي كم مرّة نكتب تقارير.'},
  {q:"Piano instructor: You don't have to practice. → The piano instructor said that _______ have to practice.",o:["I didn't","don't you","if I didn't","I don't"],a:0,en:"don't → didn't",ar:"I didn't",tr:'قال المدرّب إني لا أحتاج للتمرين.'},
  {q:'Lou: Bob Blackwood is leading the election. → Lou said that _______ the election.',o:['Bob Blackwood was leading','is Bob Blackwood leading','which Bob Blackwood was leading','Bob Blackwood is leaded'],a:0,en:'is → was',ar:'was leading',tr:'قال لو إنّ بوب يتصدّر الانتخابات.'},
  {q:'I wish that I _______ to college when I was a young man.',o:['had gone','have gone','went','go'],a:0,en:'wish + had + V3',ar:'had gone',tr:'أتمنّى لو دخلت الجامعة وأنا شاب.'},
  {q:"I think that it's _______ to learn a new language in two weeks.",o:['too difficult','to difficult','difficult too','very difficult to'],a:0,en:'too + adj + to',ar:'too difficult',tr:'صعب جداً تعلّم لغة في أسبوعين.'},
  {q:'I sometimes wish that I _______ in another time.',o:['could have lived','can have live','will have lived','could live have'],a:0,en:'wish + could have + V3',ar:'could have lived',tr:'أحياناً أتمنّى لو عشت في زمن آخر.'},
],
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  {q:'Lt Houser guided _______.',o:['the plane to a safe landing','his money in the bank','the chemicals in the bottle'],a:0,en:'guide → plane',ar:'الطائرة',tr:'أرشد الملازم الطائرة لهبوط آمن.'},
  {q:'The soldiers provided assistance by _______.',o:['eating a great dinner','taking leave for two weeks','cleaning up after the flood'],a:2,en:'help → cleaning up',ar:'التنظيف',tr:'ساعد الجنود بالتنظيف بعد الفيضان.'},
  {q:'Fuel has many uses, such as _______.',o:['volunteering for missions','washing dishes','powering vehicles'],a:2,en:'fuel → vehicles',ar:'تشغيل المركبات',tr:'للوقود استخدامات كتشغيل المركبات.'},
  {q:'I was really disappointed when I _______.',o:['got a promotion','failed the test','won the game'],a:1,en:'disappointed → failed',ar:'رسبت',tr:'خاب أملي عندما رسبت.'},
  {q:'I have an appointment, so as soon as class is over I need to _______.',o:['take off','hand in','insist on'],a:0,en:'leave → take off',ar:'أغادر',tr:'عندي موعد، يجب أن أغادر بعد الحصّة.'},
  {q:'The police _______ different kinds of emergencies.',o:['drop out of','insist on','respond to'],a:2,en:'emergencies → respond to',ar:'تستجيب',tr:'الشرطة تستجيب لأنواع الطوارئ.'},
  {q:'My boss _______ that we wear jackets and ties to work.',o:['inquires','insists','obtains'],a:1,en:'requires → insists',ar:'يصرّ',tr:'مديري يصرّ أن نلبس جاكيت وربطة.'},
  {q:'I disappointed my father when I _______.',o:['bought him a present','got divorced','won the game'],a:1,en:'disappointed → divorced',ar:'تطلّقت',tr:'خيّبت أمل أبي عندما تطلّقت.'},
  {q:'Thanks for showing me where everything is on base. That was really _______.',o:['fatal','strict','helpful'],a:2,en:'thanks → helpful',ar:'مفيد',tr:'شكراً، كان ذلك مفيداً جداً.'},
  {q:'Before holidays, there is usually a great _______ at the supermarket.',o:['rush','bite','file'],a:0,en:'busy → rush',ar:'زحمة',tr:'قبل الأعياد زحمة كبيرة في السوق.'},
  {q:'You had better be able to _______ the missing documents.',o:['account for','respond to','neglect to'],a:0,en:'explain → account for',ar:'تبرّر',tr:'من الأفضل أن تبرّر فقدان الوثائق.'},
  {q:'His story was very convincing. Everyone _______ it.',o:['heard','believed','knew'],a:1,en:'convincing → believed',ar:'صدّقوها',tr:'قصّته مقنعة، الكلّ صدّقها.'},
  {q:"It's _______ expensive to buy a plane ticket.",o:['much','too','too much'],a:1,en:'too + adjective',ar:'too',tr:'تذكرة الطيران غالية جداً.'},
  {q:'The teacher speaks _______ understand.',o:['too quickly to','very quickly','quickly too'],a:0,en:'too + adv + to',ar:'too … to',tr:'المعلّم يتكلّم بسرعة لا أفهم.'},
  {q:"I'm _______ tired to play soccer.",o:['much','too much','too'],a:2,en:'too + adj + to',ar:'too',tr:'متعب جداً لألعب.'},
  {q:'Victor asked Cynthia why _______ to change jobs.',o:['she wanted','did she want','that she wanted'],a:0,en:'wh + subject + verb',ar:'she wanted',tr:'سأل فيكتور لماذا تريد تغيير عملها.'},
  {q:'The Colonel asked us _______ participating in the exercise.',o:['whether were we','that we were','whether we were'],a:2,en:'whether + subject + verb',ar:'whether we were',tr:'سألنا العقيد إن كنّا مشاركين.'},
  {q:'Arnold said _______ be back.',o:['would he','that he would','whether that would'],a:1,en:'said that + subject',ar:'that he would',tr:'قال أرنولد إنه سيعود.'},
  {q:'Mike has a great personality. He is really _______.',o:['like','liking','likable'],a:2,en:'adjective → likable',ar:'محبوب',tr:'مايك شخصيته رائعة، محبوب.'},
  {q:'_______ and respect are important in the military.',o:['Honored','Honorable','Honor'],a:2,en:'noun → honor',ar:'الشرف',tr:'الشرف والاحترام مهمّان في الجيش.'},
  {q:"In some states, food and clothes aren't _______.",o:['taxable','taxes','tax'],a:0,en:'be + adjective',ar:'خاضع للضريبة',tr:'الطعام والملابس معفاة من الضريبة.'},
  {q:'If I had come to your house, would _______ me with my homework?',o:['help','you helped','you have helped'],a:2,en:'would + you + have + V3',ar:'you have helped',tr:'لو جيتك، كنت ستساعدني؟'},
  {q:"I'm going to make my son _______ the garage.",o:['clean','cleaning','to clean'],a:0,en:'make + base verb',ar:'clean',tr:'سأخلّي ابني ينظّف الكراج.'},
  {q:'I need to buy a specific kind of coffee. = ?',o:['I know exactly which coffee I want.','I can buy any type of coffee.'],a:0,en:'specific = exact',ar:'محدّد',tr:'أعرف بالضبط القهوة التي أريد.'},
  {q:"I can't tolerate people who speak too loudly in public. = ?",o:['They annoy me.','I can accept them.'],a:0,en:"can't tolerate → annoy",ar:'يزعجونني',tr:'لا أتحمّلهم، يزعجونني.'},
  {q:'We were eating dinner when, all at once, my son started crying. = ?',o:['He quickly began to cry.','He slowly started to cry.'],a:0,en:'all at once = suddenly',ar:'فجأة',tr:'فجأة بدأ ابني يبكي.'},
  {q:'We live alongside of the South Fork River. = ?',o:['Our house is next to the river.','Our house is at the end of the river.'],a:0,en:'alongside = next to',ar:'بجانب',tr:'بيتنا بجانب النهر.'},
  {q:"Dave and Sue aren't my parents. They are my in-laws. = ?",o:["They're my wife's mother and father.","They're my son's children."],a:0,en:'in-laws → wife\'s parents',ar:'أهل الزوجة',tr:'هم أهل زوجتي.'},
  {q:'I\'m very sorry to tell you that Mike Spitz drowned last week. = ?',o:['He died.',"He's very sick."],a:0,en:'drowned → died',ar:'مات غرقاً',tr:'مايك غرق ومات.'},
];

// — واجب الدرس 4 (Homework) —
REVIEW.push(
  {q:"Chris: I don't want to waste electricity, so what should I do? Mike: You should _______.",o:['turn off the lights and TV in your room','assist your neighbor every day','not forget to put gas in your car'],a:0,en:'waste electricity → turn off',ar:'أطفئ الأنوار',tr:'أطفئ الأنوار والتلفاز.'},
  {q:'Sue: Why did Ellen drop out of her computer course? Tom: She _______.',o:["wasn't getting good grades",'really liked the subject','needed the class to get her degree'],a:0,en:'drop out → bad grades',ar:'درجاتها سيّئة',tr:'تركت الدورة لأنّ درجاتها ضعيفة.'},
  {q:'Gary: I found this ID card in the parking lot. Eric: You should _______.',o:['turn it in to the police','put up with it a little more','click on it again'],a:0,en:'found → turn in',ar:'سلّمها',tr:'سلّمها للشرطة.'},
  {q:'Allen: Rob got a ticket for speeding near a school. That was really a _______ thing to do.',o:['stupid','tolerant','careful'],a:0,en:'speeding near school → stupid',ar:'غبي',tr:'كان تصرّفاً غبياً.'},
  {q:"Ben: How long will Sam be on vacation? Kim: He's _______.",o:['taking two weeks off','staying up for three days','volunteering on the weekend'],a:0,en:'vacation → taking off',ar:'إجازة أسبوعين',tr:'يأخذ إجازة أسبوعين.'},
  {q:"Linda: Didn't you get sick after you ate at Pierre's? Ryan: Yes, I'll never eat there again. I've _______.",o:['learned my lesson','dropped it off','assumed responsibility'],a:0,en:'never again → learned lesson',ar:'تعلّمت الدرس',tr:'لن آكل هناك، تعلّمت الدرس.'},
  {q:"If you're sharing an apartment, it's a good idea to _______ by being friends with the person.",o:['start out','lose your temper','annoy'],a:0,en:'begin → start out',ar:'تبدأ',tr:'ابدأ بأن تكون صديقاً له.'},
  {q:"You don't want to live with a person who often _______.",o:['loses his temper','is lenient','volunteers'],a:0,en:'bad roommate → loses temper',ar:'يفقد أعصابه',tr:'لا تسكن مع شخص يفقد أعصابه.'},
  {q:"If you lack respect for one another, you'll definitely _______ it later.",o:['regret','waste','hand in'],a:0,en:'bad decision → regret',ar:'تندم',tr:'إذا غاب الاحترام ستندم لاحقاً.'}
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — العائلة',w:[
    {e:'relationship',a:'علاقة',em:'🤝'},{e:'knowledge',a:'معرفة',em:'📚'},{e:'divorce',a:'طلاق',em:'💔'},
    {e:'tolerant',a:'متسامح',em:'😌'},{e:'specific',a:'محدّد',em:'🎯'},{e:'eager',a:'متشوّق',em:'🤩'},
    {e:'consequently',a:'بالتالي',em:'➡️'},{e:'incomplete',a:'ناقص',em:'⭕'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — المسعفون',w:[
    {e:'assistance',a:'مساعدة',em:'🤲'},{e:'chemical',a:'مادّة كيميائية',em:'🧪'},{e:'helmet',a:'خوذة',em:'⛑️'},
    {e:'rescue',a:'ينقذ',em:'🛟'},{e:'prevent',a:'يمنع',em:'🛑'},{e:'fatal',a:'قاتل',em:'☠️'},
    {e:'absolutely',a:'تماماً',em:'💯'},{e:'otherwise',a:'وإلّا',em:'⚠️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — الواجب',w:[
    {e:'attendance',a:'حضور',em:'📋'},{e:'confidence',a:'ثقة',em:'😎'},{e:'guidance',a:'إرشاد',em:'🧭'},
    {e:'technique',a:'أسلوب',em:'⚙️'},{e:'accomplish',a:'ينجز',em:'✅'},{e:'achieve',a:'يحقّق',em:'🏅'},
    {e:'congratulate',a:'يهنّئ',em:'🎉'},{e:'sufficient',a:'كافٍ',em:'✔️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — أمريكا',w:[
    {e:'attention',a:'انتباه',em:'👀'},{e:'regret',a:'ندم',em:'😔'},{e:'volunteer',a:'متطوّع',em:'🙋'},
    {e:'disappointed',a:'خائب الأمل',em:'😞'},{e:'annoying',a:'مزعج',em:'🦟'},{e:'lenient',a:'متساهل',em:'😇'},
    {e:'guilty',a:'مذنب',em:'😣'},{e:'helpless',a:'عاجز',em:'😩'},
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
