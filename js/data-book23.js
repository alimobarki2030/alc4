// ═══════════════════════════════════════
// DATA — BOOK 23 (المستوى الرابع)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 23 student text,
// instructor text, homework (HW) and evaluation exercises (EE).
// ═══════════════════════════════════════
const BOOK_ID='book23';

const LESSON_META={
  l1:{ico:'⚛️',title:'Lesson 1 — Topics in science',sub:'المادّة والغلاف الجوّي · اسم الفاعل والمفعول كصفة · مراجعة أسئلة الاستفهام'},
  l2:{ico:'🩹',title:'Lesson 2 — First aid',sub:'الإسعافات الأوّلية · أدوات الربط الزمنية · الاسم المركّب drinking water · الأمر لإعطاء التعليمات'},
  l3:{ico:'🧭',title:'Lesson 3 — Using maps',sub:'الخرائط والاتّجاهات · اللاحقة ern و ward · حروف المكان والاتّجاه · الكلام المنقول بالماضي التام المستمر'},
  l4:{ico:'💣',title:'Lesson 4 — Infantry and Field Artillery',sub:'المشاة والمدفعية · should للتوقّع · الاسم بـ ance و ence · ظروف الدرجة awfully'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  {e:'altitude',a:'ارتفاع (عن سطح البحر)',em:'⛰️'},
  {e:'atmosphere',a:'الغلاف الجوّي',em:'🌍'},
  {e:'atom',a:'ذرّة',em:'⚛️'},
  {e:'barometer',a:'بارومتر (مقياس الضغط الجوّي)',em:'🌡️'},
  {e:'carbon dioxide',a:'ثاني أكسيد الكربون',em:'💨'},
  {e:'element',a:'عنصر',em:'🧪'},
  {e:'form',a:'شكل / هيئة',em:'🔷'},
  {e:'gas',a:'غاز',em:'🎈'},
  {e:'hydrogen',a:'هيدروجين',em:'🫧'},
  {e:'layer',a:'طبقة',em:'🥞'},
  {e:'matter',a:'مادّة',em:'🧱'},
  {e:'molecule',a:'جزيء',em:'🔬'},
  {e:'nitrogen',a:'نيتروجين',em:'🅽'},
  {e:'oxygen',a:'أكسجين',em:'🫁'},
  {e:'particle',a:'جُسيم',em:'✨'},
  {e:'sea level',a:'مستوى سطح البحر',em:'🌊'},
  {e:'solid',a:'صلب / مادّة صلبة',em:'🧊'},
  {e:'space',a:'مساحة / فضاء',em:'🌌'},
  {e:'state',a:'حالة (المادّة)',em:'💧'},
  {e:'steam',a:'بخار (ماء مغلي)',em:'♨️'},
  {e:'vacuum',a:'فراغ (بلا هواء)',em:'🕳️'},
  {e:'vapor',a:'بخار',em:'🌫️'},
  {e:'volume',a:'حجم',em:'📦'},
  {e:'be composed of',a:'يتكوّن من',past:'was composed of',pa:'تكوّن من',em:'🧩'},
  {e:'consist of',a:'يتألّف من',past:'consisted of',pa:'تألّف من',em:'📋'},
  {e:'convert',a:'يحوّل / يتحوّل',past:'converted',pa:'حوّل',em:'🔄'},
  {e:'evaporate',a:'يتبخّر',past:'evaporated',pa:'تبخّر',em:'☁️'},
  {e:'exert',a:'يبذل / يمارس (ضغطاً)',past:'exerted',pa:'بذل',em:'💪'},
  {e:'exhale',a:'يزفر',past:'exhaled',pa:'زفر',em:'😮‍💨'},
  {e:'exist',a:'يوجد',past:'existed',pa:'وُجد',em:'🌱'},
  {e:'expand',a:'يتمدّد / يوسّع',past:'expanded',pa:'تمدّد',em:'↔️'},
  {e:'inhale',a:'يستنشق',past:'inhaled',pa:'استنشق',em:'👃'},
  {e:'melt',a:'يذوب / ينصهر',past:'melted',pa:'ذاب',em:'🫠'},
  {e:'occupy',a:'يشغل (مكاناً)',past:'occupied',pa:'شغل',em:'🪑'},
  {e:'press',a:'يضغط',past:'pressed',pa:'ضغط',em:'👇'},
  {e:'surround',a:'يحيط بـ',past:'surrounded',pa:'أحاط',em:'⭕'},
  {e:'atmospheric',a:'جوّي',em:'🌤️'},
  {e:'tiny',a:'صغير جدّاً',em:'🤏'},
],
l2:[
  {e:'artery',a:'شريان',em:'❤️'},
  {e:'bandage',a:'ضمادة',em:'🩹'},
  {e:'collision',a:'تصادم',em:'💥'},
  {e:'first aid',a:'إسعافات أوّلية',em:'⛑️'},
  {e:'fracture',a:'كسر (في العظم)',em:'🦴'},
  {e:'infection',a:'عدوى / التهاب',em:'🦠'},
  {e:'lung',a:'رئة',em:'🫁'},
  {e:'procedure',a:'إجراء',em:'📑'},
  {e:'safety',a:'سلامة',em:'🦺'},
  {e:'sequence',a:'تسلسل / ترتيب',em:'🔢'},
  {e:'series',a:'سلسلة',em:'⛓️'},
  {e:'step',a:'خطوة',em:'👣'},
  {e:'vein',a:'وريد',em:'💉'},
  {e:'victim',a:'ضحيّة / مصاب',em:'🤕'},
  {e:'wound',a:'جرح',em:'🩸'},
  {e:'administer',a:'يعطي (علاجاً) / يدير',past:'administered',pa:'أعطى',em:'💊'},
  {e:'apply',a:'يضع / يطبّق',past:'applied',pa:'وضع',em:'🖐️'},
  {e:'carry on',a:'يواصل',past:'carried on',pa:'واصل',em:'▶️'},
  {e:'carry out',a:'ينفّذ',past:'carried out',pa:'نفّذ',em:'✅'},
  {e:'collapse',a:'ينهار / يسقط',past:'collapsed',pa:'انهار',em:'😵'},
  {e:'collide',a:'يصطدم',past:'collided',pa:'اصطدم',em:'🚗'},
  {e:'crush',a:'يسحق',past:'crushed',pa:'سحق',em:'🗜️'},
  {e:'elevate',a:'يرفع',past:'elevated',pa:'رفع',em:'⬆️'},
  {e:'evaluate',a:'يقيّم',past:'evaluated',pa:'قيّم',em:'📊'},
  {e:'expose',a:'يكشف / يعرّض',past:'exposed',pa:'كشف',em:'👁️'},
  {e:'proceed',a:'يتابع / يمضي',past:'proceeded',pa:'تابع',em:'➡️'},
  {e:'restrict',a:'يقيّد / يحدّ',past:'restricted',pa:'قيّد',em:'⛔'},
  {e:'wound (v)',a:'يجرح',past:'wounded',pa:'جرح',em:'🗡️'},
  {e:'aware',a:'مدرك / واعٍ',em:'💡'},
  {e:'continuous',a:'مستمرّ',em:'🔁'},
  {e:'during the time (that)',a:'خلال الوقت الذي',em:'⏳'},
  {e:'firm',a:'ثابت / حازم',em:'🧱'},
  {e:'first of all',a:'أوّلاً',em:'1️⃣'},
  {e:'initial',a:'أوّلي / مبدئي',em:'🔰'},
  {e:'somewhat',a:'نوعاً ما',em:'〰️'},
  {e:'steady',a:'ثابت / مستقرّ',em:'🎯'},
  {e:'unconscious',a:'فاقد الوعي',em:'😴'},
  {e:'whenever',a:'كلّما / متى ما',em:'🔂'},
],
l3:[
  {e:'arrow',a:'سهم',em:'➡️'},
  {e:'destination',a:'وجهة',em:'🏁'},
  {e:'means',a:'وسيلة',em:'🚌'},
  {e:'northeast',a:'شمال شرق',em:'↗️'},
  {e:'northwest',a:'شمال غرب',em:'↖️'},
  {e:'route',a:'طريق / مسار',em:'🛣️'},
  {e:'southeast',a:'جنوب شرق',em:'↘️'},
  {e:'southwest',a:'جنوب غرب',em:'↙️'},
  {e:'converge',a:'يلتقي / يتقارب',past:'converged',pa:'التقى',em:'🔀'},
  {e:'correspond',a:'يتطابق / يراسل',past:'corresponded',pa:'تطابق',em:'🔗'},
  {e:'direct',a:'يرشد / يوجّه',past:'directed',pa:'أرشد',em:'👉'},
  {e:'distribute',a:'يوزّع',past:'distributed',pa:'وزّع',em:'📤'},
  {e:'fold',a:'يطوي',past:'folded',pa:'طوى',em:'🗺️'},
  {e:'go over',a:'يراجع',past:'went over',pa:'راجع',em:'🔍'},
  {e:'intersect',a:'يتقاطع',past:'intersected',pa:'تقاطع',em:'✖️'},
  {e:'transport',a:'ينقل',past:'transported',pa:'نقل',em:'🚚'},
  {e:'beneath',a:'تحت / أسفل',em:'⬇️'},
  {e:'by means of',a:'بواسطة',em:'🛠️'},
  {e:'by way of',a:'عن طريق / مروراً بـ',em:'🛤️'},
  {e:'-ern',a:'لاحقة الجهة: northern · western',em:'🧭'},
  {e:'forward',a:'إلى الأمام',em:'⏩'},
  {e:'in the meantime',a:'في هذه الأثناء',em:'⏸️'},
  {e:'on top of',a:'فوق',em:'🔝'},
  {e:'opposite',a:'مقابل / عكس',em:'🔁'},
  {e:'previous',a:'سابق',em:'⏮️'},
  {e:'run short of',a:'يوشك أن ينفد منه',em:'🪫'},
  {e:'secondary',a:'ثانوي / فرعي',em:'2️⃣'},
  {e:'throughout',a:'في كلّ أنحاء / طوال',em:'🌐'},
  {e:'-ward',a:'لاحقة الاتّجاه: northward · backward',em:'➡️'},
],
l4:[
  {e:'accuracy',a:'دقّة',em:'🎯'},
  {e:'artillery',a:'مدفعية',em:'💣'},
  {e:'effort',a:'جهد',em:'💪'},
  {e:'event',a:'حدث / مناسبة',em:'🎉'},
  {e:'expert',a:'خبير',em:'🧑‍🏫'},
  {e:'failure',a:'فشل',em:'❌'},
  {e:'infantry',a:'مشاة',em:'🪖'},
  {e:'level',a:'مستوى',em:'📶'},
  {e:'marksman',a:'رامٍ ماهر (قنّاص)',em:'🎯'},
  {e:'marksmanship',a:'مهارة الرماية',em:'🏹'},
  {e:'phase',a:'مرحلة',em:'🌓'},
  {e:'progress',a:'تقدّم',em:'📈'},
  {e:'squad',a:'حضيرة / فرقة صغيرة',em:'👥'},
  {e:'target',a:'هدف',em:'🎯'},
  {e:'advance',a:'يتقدّم',past:'advanced',pa:'تقدّم',em:'⏩'},
  {e:'aim',a:'يصوّب',past:'aimed',pa:'صوّب',em:'🔫'},
  {e:'demonstrate',a:'يشرح عملياً / يبيّن',past:'demonstrated',pa:'بيّن',em:'👨‍🏫'},
  {e:'depress',a:'يخفض (فوهة المدفع)',past:'depressed',pa:'خفض',em:'⬇️'},
  {e:'give out',a:'يوزّع',past:'gave out',pa:'وزّع',em:'📄'},
  {e:'give up',a:'يستسلم / يترك',past:'gave up',pa:'استسلم',em:'🏳️'},
  {e:'go on with',a:'يواصل',past:'went on with',pa:'واصل',em:'▶️'},
  {e:'improve',a:'يحسّن / يتحسّن',past:'improved',pa:'حسّن',em:'📈'},
  {e:'interfere',a:'يتدخّل / يعيق',past:'interfered',pa:'تدخّل',em:'🚧'},
  {e:'ought to',a:'ينبغي / يُتوقّع أن',em:'☝️'},
  {e:'progress (v)',a:'يتقدّم / يحرز تقدّماً',past:'progressed',pa:'تقدّم',em:'🚀'},
  {e:'should',a:'ينبغي / يُفترض أن',em:'👉'},
  {e:'should have',a:'كان ينبغي أن',em:'⏪'},
  {e:'accurate',a:'دقيق',em:'✔️'},
  {e:'awfully',a:'جدّاً (للتأكيد)',em:'‼️'},
  {e:'barely',a:'بالكاد',em:'🤏'},
  {e:'elementary',a:'مبتدئ / ابتدائي',em:'🔰'},
  {e:'expert (adj)',a:'خبير / ماهر',em:'🏅'},
  {e:'immediate',a:'فوري',em:'⚡'},
  {e:'intermediate',a:'متوسّط',em:'📊'},
  {e:'level (adj)',a:'مستوٍ / أفقي',em:'📏'},
  {e:'satisfactory',a:'مُرضٍ',em:'🙂'},
  {e:'skilled',a:'ماهر',em:'🛠️'},
  {e:'-ance / -ence',a:'لاحقة الاسم: assistance · difference',em:'🔤'},
  {e:'pre-',a:'بادئة «قبل»: preview · precooked',em:'⏮️'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'Present and past participles as adjectives', ar:'اسم الفاعل (‑ing) واسم المفعول (V3) كصفة',
    rule:'‑ing = يفعل الشيء بنفسه (نشط / مستمر): a falling tree · a crying child · an increasing amount. V3 = وقع عليه الفعل: broken glass · a written request · an injured player. وقد تأتي بعد الاسم مع تكملة: a weapon hidden in a man\'s suitcase.',
    parts:[
      {t:'‑ing قبل الاسم',d:'There\'s a falling tree blocking the road. · She left some boiling soup on the stove.'},
      {t:'V3 قبل الاسم',d:'Please report any broken office equipment. · Air that has been compressed is called compressed air.'},
      {t:'بعد الاسم',d:'The guards discovered a weapon hidden in a man\'s suitcase. · The sergeant caught the private sleeping on watch.'},
    ],
    check:{q:'Watch your step. There\'s some _______ glass on the floor.',o:['broken','breaking','break','breaks'],a:0,en:'glass was broken → V3',ar:'وقع عليه الكسر → V3'},
    formula:[{t:'V‑ing (active)',c:'k'},{t:'/',c:'p'},{t:'V3 (passive)',c:'v'},{t:'+',c:'p'},{t:'noun',c:'s'}],
    compare:[
      {c1:'a falling tree (يسقط)',c2:'a fallen tree (سقط)',ar:'‑ing ↔ V3'},
      {c1:'a crying child',c2:'an injured player',ar:'فاعل ↔ مفعول'},
    ],
    examples:[
      {s:'The Smiths took a guided tour of Italy.',tr:'أخذت عائلة سميث جولة بمرشد في إيطاليا.',ar:'guided',ok:true},
      {s:'There\'s been an increasing amount of time-off requests.',tr:'زادت طلبات الإجازة.',ar:'increasing',ok:true},
      {s:'Did you receive Mark\'s writing request for leave?',wrong:'writing request',right:'written request',tr:'الطلب مكتوب → V3.',ok:false},
    ]
  },
  {
    title:'Information questions (review)', ar:'مراجعة أسئلة الاستفهام: wh‑ + مساعد + فاعل + فعل',
    rule:'كلمة الاستفهام ثمّ الفعل المساعد ثمّ الفاعل: Where was she born? · What did she study? · How long did you stay? · Why were you late? · Which row should we sit in? · وفي الحديث: نغمة الصوت تنخفض في آخر سؤال wh‑ وترتفع في سؤال نعم/لا.',
    parts:[
      {t:'What / Where / When',d:'What does Jim\'s daughter want to bake? · When did you move to San Antonio?'},
      {t:'How long / Why',d:'How long have Frank and Ted been best friends? · Why were you late?'},
      {t:'Which',d:'Which row should we sit in?'},
    ],
    check:{q:'What _______?',o:['time is it','it time is','is it time','time it is'],a:0,en:'What time + is + it',ar:'What time is it'},
    formula:[{t:'Wh‑ word',c:'k'},{t:'+',c:'p'},{t:'aux / BE',c:'v'},{t:'+',c:'p'},{t:'subject + verb …?',c:'s'}],
    compare:[
      {c1:'Did you enjoy your trip? ↗',c2:'How long did you stay? ↘',ar:'نعم/لا ↔ wh‑'},
      {c1:'Where was she born?',c2:'She was born in Ohio.',ar:'سؤال ↔ جواب'},
    ],
    examples:[
      {s:'Where does Kathy want to go on vacation?',tr:'أين تريد كاثي أن تقضي إجازتها؟',ar:'Where does',ok:true},
      {s:'Had you been there before?',tr:'هل زرته من قبل؟',ar:'نعم/لا',ok:true},
      {s:'Where she was born?',wrong:'Where she was',right:'Where was she',tr:'المساعد قبل الفاعل في السؤال.',ok:false},
    ]
  }
],
l2:[
  {
    title:'Conjunctions of time', ar:'أدوات الربط الزمنية: as soon as · whenever · now that · while · before · during the time (that)',
    rule:'تربط جملتين زمنياً: As soon as the game started, they scored the first goal. · Whenever I go out with my friends, I always have fun. · Now that the water is boiling, add the potatoes. · The bus passed by while Timothy was running. ولا نستخدم will بعد أداة الزمن للمستقبل: As soon as you wash your hands, we can eat.',
    parts:[
      {t:'as soon as / now that',d:'As soon as they announce the new supervisor, I will let you know.'},
      {t:'whenever / while',d:'Whenever he feels disappointed, he goes for a walk.'},
      {t:'before / after / during the time',d:'The election took place during the time we were in Spain.'},
    ],
    check:{q:'Please put your name on your homework _______ you turn it in.',o:['before','now','during','whenever'],a:0,en:'name first → before',ar:'قبل التسليم'},
    formula:[{t:'as soon as / whenever / while …',c:'k'},{t:'+',c:'p'},{t:'clause',c:'s'},{t:',',c:'p'},{t:'main clause',c:'v'}],
    compare:[
      {c1:'during + noun (during the game)',c2:'during the time (that) + clause',ar:'اسم ↔ جملة'},
      {c1:'As soon as you arrive, call me.',c2:'As soon as you will arrive ✗',ar:'لا will بعد أداة الزمن'},
    ],
    examples:[
      {s:'Now that the water is boiling, add the potatoes.',tr:'بما أنّ الماء يغلي، أضف البطاطس.',ar:'now that',ok:true},
      {s:'You decide what item you want before you push the button.',tr:'تختار ما تريد قبل أن تضغط الزرّ.',ar:'before',ok:true},
      {s:'As soon as you will wash your hands, we can eat.',wrong:'will wash',right:'wash',tr:'بعد as soon as مضارع بسيط.',ok:false},
    ]
  },
  {
    title:'Gerund + noun combinations', ar:'اسم مركّب من فعل‑ing + اسم: drinking water · sleeping bag',
    rule:'الـ ing هنا تبيّن الغرض من الاسم (للـ…): drinking water = ماء للشرب · a sleeping bag = كيس للنوم · a washing machine · a bathing suit · chewing gum · wrapping paper · a speeding ticket · a smoking section. النبرة على الكلمة الأولى: SLEEPing bag.',
    parts:[
      {t:'الغرض',d:'Be sure to bring your sleeping bag and some drinking water.'},
      {t:'أجهزة وأماكن',d:'I use the washing machine. · Airplanes no longer have a smoking section.'},
      {t:'أشياء يومية',d:'wrapping paper · chewing gum · cooking shows'},
    ],
    check:{q:'I can\'t go swimming today because I don\'t have a _______ suit.',o:['bathing','bath','bathe','bathed'],a:0,en:'suit for bathing',ar:'ملابس سباحة'},
    formula:[{t:'V‑ing (purpose)',c:'k'},{t:'+',c:'p'},{t:'noun',c:'s'}],
    compare:[
      {c1:'a sleeping bag (للنوم)',c2:'a sleeping baby (نائم)',ar:'غرض ↔ صفة'},
      {c1:'a speeding ticket',c2:'a commanding officer',ar:'أمثلة'},
    ],
    examples:[
      {s:'He gave me a speeding ticket.',tr:'أعطاني مخالفة سرعة.',ar:'speeding ticket',ok:true},
      {s:'I like to watch cooking shows.',tr:'أحبّ برامج الطبخ.',ar:'cooking shows',ok:true},
      {s:'She forgot the wrap paper.',wrong:'wrap paper',right:'wrapping paper',tr:'ورق التغليف wrapping paper.',ok:false},
    ]
  },
  {
    title:'Giving instructions with the imperative', ar:'الأمر لإعطاء تعليمات متسلسلة (بدون فاعل)',
    rule:'نبدأ بالفعل المجرّد: Have your ID card ready. · Slow down as you approach the gate. · Lower your window, and hand the guard your card. والنفي: Don\'t miss any classes. ونرتّب الخطوات بـ first of all · then · next · after that · finally.',
    parts:[
      {t:'أمر إيجابي',d:'Cover the wound with a bandage.'},
      {t:'أمر منفي',d:'Don\'t move the victim.'},
      {t:'تسلسل',d:'First of all, check the victim. Then, apply pressure. Finally, elevate the leg.'},
    ],
    check:{q:'It\'s very hot in this room. → _______',o:['Turn on the fan!','You turning on the fan.','To turn on the fan.','Turns on the fan!'],a:0,en:'imperative = base verb',ar:'فعل الأمر = المجرّد'},
    formula:[{t:'(Don\'t)',c:'p'},{t:'base verb',c:'k'},{t:'+',c:'p'},{t:'object / rest',c:'s'}],
    compare:[
      {c1:'You should cover it.',c2:'Cover it.',ar:'نصيحة ↔ أمر'},
      {c1:'Be quiet!',c2:"Don't shout!",ar:'إيجاب ↔ نفي'},
    ],
    examples:[
      {s:'To prepare for a test, take notes and don\'t miss any classes.',tr:'للاستعداد للاختبار دوّن الملاحظات ولا تغب.',ar:'take / don\'t miss',ok:true},
      {s:'Tell them to be quiet!',tr:'قل لهم أن يهدؤوا!',ar:'Tell',ok:true},
      {s:'Not move the patient during the x-ray.',wrong:'Not move',right:"Don't move",tr:'النفي في الأمر بـ Don\'t.',ok:false},
    ]
  }
],
l3:[
  {
    title:'‑ern and ‑ward(s)', ar:'ern للمكان (صفة: northern) · ward للحركة (اتّجاه: northward)',
    rule:'ern تحوّل الجهة لصفة مكان: north → northern · southwest → southwestern: Jack is from a northern state. · California is a western state. أمّا ward(s) فتصف اتّجاه الحركة: The river flows eastward. · The plane is flying northward. · forward / backward.',
    parts:[
      {t:'‑ern (أين؟)',d:'Florida is in the southeastern part of the US.'},
      {t:'‑ward (إلى أين؟)',d:'The storm clouds are moving eastward.'},
      {t:'forward / backward',d:'That car is not going forward; it\'s rolling backward.'},
    ],
    check:{q:'The river flows _______ to the Atlantic Ocean.',o:['eastward','eastern','easterner','east of'],a:0,en:'movement → ‑ward',ar:'حركة → ward'},
    formula:[{t:'direction',c:'s'},{t:'+ ‑ern',c:'k'},{t:'= location',c:'p'},{t:'·',c:'p'},{t:'+ ‑ward',c:'v'},{t:'= movement',c:'p'}],
    compare:[
      {c1:'a western state',c2:'travel westward',ar:'مكان ↔ حركة'},
      {c1:'northeastern cities',c2:'flying northeastward',ar:'صفة ↔ ظرف'},
    ],
    examples:[
      {s:'Boston is a northeastern city.',tr:'بوسطن مدينة في الشمال الشرقي.',ar:'northeastern',ok:true},
      {s:'If you go to Iowa from Ohio, you travel westward.',tr:'من أوهايو إلى آيوا تتّجه غرباً.',ar:'westward',ok:true},
      {s:'California is a westward state.',wrong:'westward state',right:'western state',tr:'للمكان نستخدم ern.',ok:false},
    ]
  },
  {
    title:'Prepositions of place and direction', ar:'حروف المكان والاتّجاه: across from · between · beneath · on top of · towards · throughout',
    rule:'المكان: across from (مقابل) · between (بين) · beneath (تحت) · on top of (فوق) · in front of · opposite · throughout (في كلّ أنحاء). الاتّجاه: towards (نحو) · by way of (مروراً بـ) · forward. There\'s a fire in the building across from the high school.',
    parts:[
      {t:'between / across from',d:'Tim sits between Joe and Mary. · The bank is across from the post office.'},
      {t:'beneath / on top of',d:'The shoes were beneath the bed. · You placed your car keys on top of the table.'},
      {t:'towards / by way of',d:'They are driving towards the lake. · Go by way of Highway 90.'},
    ],
    check:{q:'If you go _______ Highway 90, you can get to the airport in 15 minutes.',o:['by way of','forward','throughout','beneath'],a:0,en:'route → by way of',ar:'مروراً بـ'},
    formula:[{t:'place: between / beneath / on top of',c:'k'},{t:'·',c:'p'},{t:'direction: towards / by way of',c:'v'}],
    compare:[
      {c1:'beneath',c2:'on top of',ar:'تحت ↔ فوق'},
      {c1:'throughout the city',c2:'in one place',ar:'في كلّ مكان ↔ مكان واحد'},
    ],
    examples:[
      {s:'The teacher\'s scarf is under the table, beside the shoe.',tr:'وشاح المعلّمة تحت الطاولة بجانب الحذاء.',ar:'under / beside',ok:true},
      {s:'Room 730 is on the western side of the hotel.',tr:'الغرفة 730 في الجهة الغربية من الفندق.',ar:'on the … side',ok:true},
      {s:'Tim sits among Joe and Mary.',wrong:'among',right:'between',tr:'لشخصين نستخدم between.',ok:false},
    ]
  },
  {
    title:'Reported speech: present perfect progressive → past perfect progressive', ar:'الكلام المنقول: has / have been ‑ing → had been ‑ing',
    rule:'"I\'ve been working at my father\'s company." → Ben said (that) he had been working at his father\'s company. وفي السؤال: "What have you been doing?" → Joe asked what Ben had been doing. · "Have the police been investigating?" → He asked if the police had been investigating.',
    parts:[
      {t:'said / told + had been ‑ing',d:'Captain Black told the men they had been doing a good job.'},
      {t:'asked if / whether',d:'Joe asked if Ben and his father had been getting along.'},
      {t:'asked + wh‑',d:'Lt Rosas asked the sergeant how they had been transporting the artillery.'},
    ],
    check:{q:'Maj Morris asked the airman _______ been keeping up with her assignments.',o:['if she had','if she has','if had she','had she'],a:0,en:'asked if + subject + had been',ar:'if + فاعل + had been'},
    formula:[{t:'said / told / asked',c:'v'},{t:'+',c:'p'},{t:'(that / if / wh‑) subject',c:'s'},{t:'+',c:'p'},{t:'had been + ‑ing',c:'k'}],
    compare:[
      {c1:'"I\'ve been trying to get a job."',c2:'Joe said he had been trying to get a job.',ar:'مباشر ↔ منقول'},
      {c1:'"Who\'s been inspecting the materials?"',c2:'He asked who had been inspecting the materials.',ar:'سؤال wh‑'},
    ],
    examples:[
      {s:'She told me she had been working on her computer when the electricity went out.',tr:'قالت إنها كانت تعمل على الحاسب حين انقطعت الكهرباء.',ar:'had been working',ok:true},
      {s:'The sergeant asked Airman Harris what he had been reading.',tr:'سأل الرقيب ماذا كان يقرأ.',ar:'what he had been',ok:true},
      {s:'He asked what had he been reading.',wrong:'what had he been',right:'what he had been',tr:'في السؤال المنقول الفاعل قبل الفعل.',ok:false},
    ]
  }
],
l4:[
  {
    title:'should / ought to: expectation', ar:'should و ought to للتوقّع · should have + V3 لما كان متوقّعاً ولم يحدث',
    rule:'نستخدم should / ought to لما نتوقّع حدوثه بناءً على معلومات: According to the forecast, it should snow tomorrow. · She ought to bring the books back today. والنفي shouldn\'t: He never calls on Monday, so he shouldn\'t call today. وللماضي غير المتحقّق: should have + V3: He should have been home an hour ago.',
    parts:[
      {t:'should + مصدر',d:'Our friends\' flight just arrived, so they should be getting off the plane soon.'},
      {t:'ought to + مصدر',d:'I think I ought to know by the end of this week.'},
      {t:'should have + V3',d:'I should have gotten a better grade with all the studying I did.'},
    ],
    check:{q:'Major Ney never calls on Monday. This is Monday, so he _______ call today.',o:["shouldn't",'should','ought','should have'],a:0,en:'not expected → shouldn\'t',ar:'غير متوقّع → shouldn\'t'},
    formula:[{t:'should / ought to',c:'k'},{t:'+',c:'p'},{t:'base verb',c:'v'},{t:'·',c:'p'},{t:'should have + V3',c:'k'}],
    compare:[
      {c1:'He should be home now. (متوقّع)',c2:'He should have been home an hour ago. (لم يحدث)',ar:'حاضر ↔ ماضٍ'},
      {c1:'should',c2:'ought to',ar:'نفس المعنى'},
    ],
    examples:[
      {s:'The secretary e-mails the reports on Friday morning, so the e-mail should be here before lunch.',tr:'السكرتيرة ترسل التقارير صباح الجمعة فالمفترض أن تصل قبل الغداء.',ar:'should be',ok:true},
      {s:'I should start the artillery training in a week or two.',tr:'المفترض أن أبدأ تدريب المدفعية خلال أسبوع أو أسبوعين.',ar:'should start',ok:true},
      {s:'She ought bring the books back today.',wrong:'ought bring',right:'ought to bring',tr:'ought يحتاج to.',ok:false},
    ]
  },
  {
    title:'Nouns with ‑ance and ‑ence', ar:'تكوين الاسم من الفعل بـ ance و ence',
    rule:'نضيف ance أو ence للفعل لنحصل على اسم: assist → assistance · attend → attendance · appear → appearance · insure → insurance · interfere → interference · differ → difference · depend → dependence · prefer → preference. Thanks for your assistance. · Attendance at the meeting is mandatory.',
    parts:[
      {t:'‑ance',d:'accept → acceptance · tolerate → tolerance · clear → clearance'},
      {t:'‑ence',d:'differ → difference · depend → dependence · prefer → preference'},
      {t:'حذف e',d:'assure → assurance · insure → insurance'},
    ],
    check:{q:'I can\'t concentrate with all of this _______.',o:['interference','interferance','interfering','interfere'],a:0,en:'interfere → interference',ar:'interference'},
    formula:[{t:'verb',c:'v'},{t:'+',c:'p'},{t:'‑ance / ‑ence',c:'k'},{t:'=',c:'p'},{t:'noun',c:'s'}],
    compare:[
      {c1:'appear',c2:'appearance',ar:'فعل ↔ اسم'},
      {c1:'differ',c2:'difference',ar:'ence'},
    ],
    examples:[
      {s:'Color blind people cannot see any difference between colors.',tr:'المصابون بعمى الألوان لا يرون الفرق.',ar:'difference',ok:true},
      {s:'The police were confused by the sudden disappearance of the suspect.',tr:'حيّر الشرطة اختفاء المشتبه به.',ar:'disappearance',ok:true},
      {s:'Thanks for your assistence.',wrong:'assistence',right:'assistance',tr:'assist → assistance.',ok:false},
    ]
  },
  {
    title:'Adverbs of degree', ar:'ظروف الدرجة قبل الصفة: extremely · awfully · very · quite · rather · fairly · somewhat · barely',
    rule:'توضع قبل الصفة أو الحال لتقوية المعنى أو تخفيفه: extremely / awfully (جدّاً جدّاً) > very > quite / rather > fairly > somewhat (نوعاً ما) > barely (بالكاد). The food is awfully good. · I\'m awfully sorry I missed your wedding. · I was somewhat bored.',
    parts:[
      {t:'قويّة',d:'His hands were extremely steady when he was applying first aid.'},
      {t:'متوسّطة',d:'The student made fairly good progress. · It\'s a rather complicated procedure.'},
      {t:'ضعيفة',d:'I was somewhat bored. · We barely finished on time.'},
    ],
    check:{q:'I\'m _______ sorry I missed your wedding.',o:['awfully','barely','somewhat awful','awful'],a:0,en:'strong → awfully',ar:'جدّاً → awfully'},
    formula:[{t:'adverb of degree',c:'k'},{t:'+',c:'p'},{t:'adjective / adverb',c:'v'}],
    compare:[
      {c1:'extremely good',c2:'fairly good',ar:'قويّ ↔ متوسّط'},
      {c1:'awful (صفة سلبية)',c2:'awfully good (جدّاً)',ar:'صفة ↔ ظرف درجة'},
    ],
    examples:[
      {s:'The marksmen look quite tired.',tr:'الرماة يبدون متعبين جدّاً.',ar:'quite',ok:true},
      {s:'They carried out the orders very quickly.',tr:'نفّذوا الأوامر بسرعة كبيرة.',ar:'very',ok:true},
      {s:'The food is awful good.',wrong:'awful good',right:'awfully good',tr:'قبل الصفة نستخدم الظرف awfully.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WORD ORDER
// ═══════════════════════════════════════
const WO={
l1:[
  {words:['Please','report','any','broken','office','equipment'],ans:'Please report any broken office equipment.',tr:'أبلغ عن أيّ أجهزة مكتبية معطّلة.',ar:'past participle'},
  {words:['There\'s','a','falling','tree','blocking','the','road'],ans:"There's a falling tree blocking the road.",tr:'شجرة ساقطة تسدّ الطريق.',ar:'present participle'},
  {words:['Where','was','she','born'],ans:'Where was she born?',tr:'أين وُلدت؟',ar:'wh‑ question'},
  {words:['How','long','did','you','stay'],ans:'How long did you stay?',tr:'كم بقيت؟',ar:'How long'},
  {words:['The','atmosphere','surrounds','the','earth'],ans:'The atmosphere surrounds the earth.',tr:'الغلاف الجوّي يحيط بالأرض.',ar:'surround'},
  {words:['We','exhale','carbon','dioxide','when','we','breathe','out'],ans:'We exhale carbon dioxide when we breathe out.',tr:'نزفر ثاني أكسيد الكربون.',ar:'exhale'},
  {words:['A','barometer','measures','atmospheric','pressure'],ans:'A barometer measures atmospheric pressure.',tr:'البارومتر يقيس الضغط الجوّي.',ar:'barometer'},
],
l2:[
  {words:['As','soon','as','the','game','started','they','scored'],ans:'As soon as the game started, they scored.',tr:'بمجرّد بدء المباراة سجّلوا.',ar:'as soon as'},
  {words:['Be','sure','to','bring','your','sleeping','bag'],ans:'Be sure to bring your sleeping bag.',tr:'تأكّد من إحضار كيس النوم.',ar:'sleeping bag'},
  {words:['Cover','the','wound','with','a','bandage'],ans:'Cover the wound with a bandage.',tr:'غطِّ الجرح بضمادة.',ar:'imperative'},
  {words:['Whenever','I','hear','that','song','I','smile'],ans:'Whenever I hear that song, I smile.',tr:'كلّما سمعت تلك الأغنية ابتسمت.',ar:'whenever'},
  {words:['The','victim','was','still','unconscious'],ans:'The victim was still unconscious.',tr:'كان المصاب لا يزال فاقد الوعي.',ar:'unconscious'},
  {words:['Two','cars','collided','on','the','highway'],ans:'Two cars collided on the highway.',tr:'اصطدمت سيّارتان على الطريق السريع.',ar:'collide'},
  {words:['Elevate','the','injured','leg'],ans:'Elevate the injured leg.',tr:'ارفع الساق المصابة.',ar:'elevate'},
],
l3:[
  {words:['Jack','is','from','a','northern','state'],ans:'Jack is from a northern state.',tr:'جاك من ولاية شمالية.',ar:'‑ern'},
  {words:['The','river','flows','eastward'],ans:'The river flows eastward.',tr:'النهر يجري شرقاً.',ar:'‑ward'},
  {words:['Tim','sits','between','Joe','and','Mary'],ans:'Tim sits between Joe and Mary.',tr:'يجلس تيم بين جو وماري.',ar:'between'},
  {words:['The','shoes','were','beneath','the','bed'],ans:'The shoes were beneath the bed.',tr:'كان الحذاء تحت السرير.',ar:'beneath'},
  {words:['He','said','he','had','been','working','all','summer'],ans:'He said he had been working all summer.',tr:'قال إنه كان يعمل طوال الصيف.',ar:'had been ‑ing'},
  {words:['Can','you','distribute','these','forms','to','your','class'],ans:'Can you distribute these forms to your class?',tr:'هل توزّع هذه النماذج على فصلك؟',ar:'distribute'},
  {words:['These','streets','intersect','south','of','the','bridge'],ans:'These streets intersect south of the bridge.',tr:'هذه الشوارع تتقاطع جنوب الجسر.',ar:'intersect'},
],
l4:[
  {words:['It','should','snow','tomorrow'],ans:'It should snow tomorrow.',tr:'يُتوقّع أن تثلج غداً.',ar:'should'},
  {words:['Attendance','at','the','meeting','is','mandatory'],ans:'Attendance at the meeting is mandatory.',tr:'حضور الاجتماع إلزامي.',ar:'‑ance'},
  {words:['The','food','is','awfully','good'],ans:'The food is awfully good.',tr:'الطعام لذيذ جدّاً.',ar:'awfully'},
  {words:['Thanks','for','your','assistance'],ans:'Thanks for your assistance.',tr:'شكراً على مساعدتك.',ar:'assistance'},
  {words:['He','should','have','been','home','an','hour','ago'],ans:'He should have been home an hour ago.',tr:'كان يُفترض أن يكون في البيت قبل ساعة.',ar:'should have'},
  {words:['John','can','hit','the','target','with','great','accuracy'],ans:'John can hit the target with great accuracy.',tr:'جون يصيب الهدف بدقّة عالية.',ar:'accuracy'},
  {words:["Don't",'give','up','keep','on','trying'],ans:"Don't give up; keep on trying.",tr:'لا تستسلم، واصل المحاولة.',ar:'give up'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  {q:'The instructor kept the students _______ a long time for their grades.',o:['waiting','waited','wait','waits'],a:0,en:'keep + object + ‑ing',ar:'kept … waiting'},
  {q:'Air that has been compressed is called _______ air.',o:['compressed','compressing','compress','compresses'],a:0,en:'passive meaning → V3',ar:'مضغوط → V3'},
  {q:'A device used for measuring atmospheric pressure is called a _______.',o:['barometer','thermometer','molecule','vacuum'],a:0,en:'pressure → barometer',ar:'بارومتر'},
  {q:'Hydrogen is a kind of _______.',o:['gas','volume','space','layer'],a:0,en:'hydrogen → gas',ar:'غاز'},
  {q:'We _______ carbon dioxide when we breathe out.',o:['exhale','inhale','expand','melt'],a:0,en:'breathe out → exhale',ar:'نزفر'},
  {q:'My class _______ students from all over the world.',o:['is composed of','converts','surrounds','exerts'],a:0,en:'made up of → is composed of',ar:'يتكوّن من'},
  {q:'The sergeant caught the private _______ on watch.',o:['sleeping','slept','sleep','sleeps'],a:0,en:'caught + object + ‑ing',ar:'نائماً'},
  {q:'They found a _______ package on the table.',o:['wrapped','wrapping','wrap','wraps'],a:0,en:'package was wrapped → V3',ar:'مغلّف'},
  {q:'There is no air inside of _______.',o:['a vacuum','the atmosphere','a volume','a layer'],a:0,en:'no air → vacuum',ar:'فراغ'},
  {q:'She left some _______ soup on the stove.',o:['boiling','boil','boils','boiled'],a:0,en:'soup is boiling → ‑ing',ar:'يغلي'},
  {q:'Water _______ is a gas.',o:['vapor','state','molecule','solid'],a:0,en:'water as gas → vapor',ar:'بخار الماء'},
  {q:'All things are made of _______.',o:['matter','states','forms','layers'],a:0,en:'everything → matter',ar:'مادّة'},
  {q:'When water _______ from the seas, clouds are formed.',o:['evaporates','melts','occupies','exhales'],a:0,en:'water → vapor → clouds',ar:'يتبخّر'},
  {q:'The atmosphere _______ pressure on every living thing.',o:['exerts','expands','exhales','converts'],a:0,en:'pressure → exert',ar:'يمارس ضغطاً'},
  {q:'The best route to my house is marked on the _______ map.',o:['attached','attaches','attach','attaching'],a:0,en:'map is attached → V3',ar:'المرفقة'},
  {q:'We breathe in oxygen and exhale _______.',o:['carbon dioxide','nitrogen','hydrogen','vapor'],a:0,en:'breathe out → CO₂',ar:'ثاني أكسيد الكربون'},
  {q:'The elevator will come if you _______ the button.',o:['press','occupy','exert','surround'],a:0,en:'button → press',ar:'تضغط'},
  {q:'Put your things in that empty _______ in the corner.',o:['space','volume','layer','vacuum'],a:0,en:'empty place → space',ar:'مساحة'},
  {q:'How many people can _______ this elevator?',o:['occupy','press','consist of','convert'],a:0,en:'fill space → occupy',ar:'يشغل'},
  {q:'You should dress in _______ when it\'s cold outside.',o:['layers','volumes','particles','states'],a:0,en:'cold → layers',ar:'طبقات'},
  {q:'My cookie recipe _______ flour, sugar, eggs, and butter.',o:['consists of','presses','surrounds','evaporates'],a:0,en:'ingredients → consists of',ar:'تتألّف من'},
  {q:'To calculate the _______ of a box, multiply the height, length, and width.',o:['volume','altitude','layer','form'],a:0,en:'h × l × w → volume',ar:'الحجم'},
  {q:'"To convert" means _______.',o:['to change','to use strength','to breathe in','to surround'],a:0,en:'convert → change',ar:'يحوّل'},
  {q:'Altitude refers to _______.',o:['how high above sea level something is','how heavy something is','the shape of something','a kind of gas'],a:0,en:'altitude → height',ar:'الارتفاع'},
  {q:'"To exert" means to _______.',o:['use strength','change','melt','exist'],a:0,en:'exert → use strength',ar:'يبذل قوّة'},
  {q:'A city at sea level has a _______ altitude.',o:['low','high','tiny','solid'],a:0,en:'sea level → low',ar:'منخفض'},
  {q:'When water freezes, it becomes a _______.',o:['solid','gas','vapor','vacuum'],a:0,en:'freeze → solid',ar:'صلب'},
  {q:"There's a _______ tree blocking the road ahead.",o:['fallen','fall','fell','falls'],a:0,en:'the tree has fallen → fallen',ar:'ساقطة'},
  {q:'The _______ player was disappointed that he couldn\'t continue the match.',o:['injured','injuring','injure','injures'],a:0,en:'was injured → V3',ar:'المصاب'},
  {q:"Amelia's baby caught the _______ ball on his first try.",o:['bouncing','bounced','bounce','bounces'],a:0,en:'ball is bouncing → ‑ing',ar:'الكرة المرتدّة'},
  {q:'The man picked up his _______ child and told him everything would be okay.',o:['crying','cried','cry','cries'],a:0,en:'child is crying → ‑ing',ar:'الباكي'},
  {q:'Someone found a diamond ring _______ in the garbage.',o:['thrown','throwing','throw','threw'],a:0,en:'ring was thrown → V3',ar:'مرمياً'},
  {q:"Don't leave the car engine _______ for too long.",o:['running','run','ran','runs'],a:0,en:'leave + object + ‑ing',ar:'يعمل'},
  {q:'Keep your boss _______ of all the work you\'re doing.',o:['informed','informing','inform','informs'],a:0,en:'keep someone informed',ar:'على اطّلاع'},
  {q:'_______ was Jim late? — Because he got stuck in traffic.',o:['Why','When','Which','How long'],a:0,en:'because → Why',ar:'لماذا'},
  {q:'_______ have Frank and Ted been best friends? — Since kindergarten.',o:['How long','When','Why','Which'],a:0,en:'since → How long',ar:'منذ متى'},
],
l2:[
  {q:'Please put your name on your homework _______ you turn it in.',o:['before','now','after','whenever'],a:0,en:'before turning in',ar:'قبل'},
  {q:'The teacher is _______ of your absence.',o:['aware','initial','unconscious','steady'],a:0,en:'knows → aware',ar:'على علم'},
  {q:'The doctor needs to _______ your injury.',o:['evaluate','expand','eliminate','collide'],a:0,en:'examine → evaluate',ar:'يقيّم'},
  {q:'When changing a tire, you must follow this _______ of actions.',o:['sequence','collision','step','artery'],a:0,en:'order of actions → sequence',ar:'تسلسل'},
  {q:'Two cars _______ on the highway.',o:['collided','crushed','elevated','restricted'],a:0,en:'cars hit → collided',ar:'اصطدمتا'},
  {q:'The police are _______ with the investigation.',o:['proceeding','restricting','converging','collapsing'],a:0,en:'continue → proceed with',ar:'يتابعون'},
  {q:'The _______ of the car crash survived.',o:['victim','doctor','wound','bandage'],a:0,en:'hurt person → victim',ar:'المصاب'},
  {q:"When Jan's fever got very high, she _______.",o:['collapsed','collided','elevated','exposed'],a:0,en:'fell down → collapsed',ar:'انهارت'},
  {q:'_______ carry blood throughout the body.',o:['Veins','Wounds','First aid','Lungs'],a:0,en:'blood → veins',ar:'الأوردة'},
  {q:'A bone in his arm is broken. He has _______.',o:['a fracture','an artery','a victim','an infection'],a:0,en:'broken bone → fracture',ar:'كسر'},
  {q:"The wound got an _______ because he didn't clean it properly.",o:['infection','evaporation','application','procedure'],a:0,en:'not clean → infection',ar:'التهاب'},
  {q:'The election took place _______ we were in Spain.',o:['during the time','by the time','initially','first of all'],a:0,en:'while → during the time',ar:'خلال الوقت الذي'},
  {q:'Completing the application was only the _______.',o:['initial step','continuous action','first of all','firm sequence'],a:0,en:'first → initial step',ar:'الخطوة الأولى'},
  {q:"I can't go swimming today because I don't have a _______ suit.",o:['bathing','bath','bathe','bathed'],a:0,en:'bathing suit',ar:'ملابس سباحة'},
  {q:'He seems _______ tired today.',o:['somewhat','continuous','whenever','firm'],a:0,en:'a little → somewhat',ar:'نوعاً ما'},
  {q:'Airplanes no longer have a _______ section.',o:['smoking','smoked','smoke','smokes'],a:0,en:'smoking section',ar:'قسم التدخين'},
  {q:'reaction · step · idea → which word goes with all three?',o:['initial','safety','first aid','steady'],a:0,en:'initial reaction / step / idea',ar:'initial'},
  {q:'hat · goggles · briefing → which word goes with all three?',o:['safety','initial','apply','restricted'],a:0,en:'safety hat / goggles / briefing',ar:'safety'},
  {q:'kit · procedure · certification → which word goes with all three?',o:['first aid','steady','apply','initial'],a:0,en:'first aid kit / procedure',ar:'first aid'},
  {q:'a bandage · pressure · glue → which verb goes with all three?',o:['apply','restrict','steady','evaluate'],a:0,en:'apply a bandage / pressure / glue',ar:'apply'},
  {q:'area · diet · information → which word goes with all three?',o:['restricted','steady','initial','safety'],a:0,en:'restricted area / diet / information',ar:'restricted'},
  {q:"Capt Smith's main concern is his soldiers' _______.",o:['safety','sequence','series','procedure'],a:0,en:'concern → safety',ar:'سلامة'},
  {q:'_______ I go out with my friends, I always have fun.',o:['Whenever','Since','During','Initially'],a:0,en:'every time → whenever',ar:'كلّما'},
  {q:"It is very hard to _______ anything when you're very tired.",o:['carry out','proceed','carry on with','collapse'],a:0,en:'do a task → carry out',ar:'تنفّذ'},
  {q:'A _______ of problems caused a 30-vehicle accident on the foggy highway.',o:['series','steps','sequence','procedure'],a:0,en:'many problems → series',ar:'سلسلة'},
  {q:'What appliance do you use to do the laundry? — I use the _______.',o:['washing machine','wash machine','washed machine','machine washing'],a:0,en:'washing machine',ar:'الغسّالة'},
  {q:'Was the victim unconscious when you found her? — No, she was still very _______ of what was happening.',o:['aware','unaware','initial','continuous'],a:0,en:'not unconscious → aware',ar:'واعية'},
  {q:'Are you nervous about the exam tomorrow? — Just _______, because I\'ve been studying a lot.',o:['somewhat','firmly','continuous','whenever'],a:0,en:'a little → somewhat',ar:'قليلاً'},
  {q:'Do you have anything to snack on? — No, I\'m sorry. I only have _______.',o:['chewing gum','chew gum','chewed gum','gum chewing'],a:0,en:'chewing gum',ar:'علكة'},
  {q:"We're going camping next month, so he got me a new _______.",o:['sleeping bag','sleep bag','slept bag','bag sleeping'],a:0,en:'sleeping bag',ar:'كيس نوم'},
  {q:"Who will decide your next assignment in the Army? — Usually, it's the _______ who decides.",o:['commanding officer','command officer','commanded officer','officer commanding'],a:0,en:'commanding officer',ar:'الضابط القائد'},
  {q:'Why did the policeman stop you this morning? — He gave me a _______.',o:['speeding ticket','speed ticket','sped ticket','ticket speeding'],a:0,en:'speeding ticket',ar:'مخالفة سرعة'},
  {q:'_______ the water is boiling, add the potatoes.',o:['Now that','Before','During','Until'],a:0,en:'because now → now that',ar:'بما أنّ'},
  {q:'_______ you wash your hands, we can eat dinner.',o:['As soon as','During','While that','Now'],a:0,en:'immediately after → as soon as',ar:'بمجرّد أن'},
  {q:'The bus passed by _______ Timothy was running towards the bus stop.',o:['while','during','as soon','before of'],a:0,en:'at the same time → while',ar:'بينما'},
  {q:'The nurse needs the patient to remain still during an x-ray. → _______',o:["Don't move!",'Not moving!','You no move.','To not move!'],a:0,en:"negative imperative → Don't",ar:'لا تتحرّك!'},
],
l3:[
  {q:'Tim sits _______ Joe and Mary.',o:['between','forward','toward','throughout'],a:0,en:'two people → between',ar:'بين'},
  {q:'The shoes were _______ the bed.',o:['beneath','between','throughout','towards'],a:0,en:'under → beneath',ar:'تحت'},
  {q:'They are driving _______ the lake.',o:['towards','on top of','under','beneath'],a:0,en:'direction → towards',ar:'نحو'},
  {q:'The sergeant asked Airman Harris what _______ been reading.',o:['he had','had he','has he','he has'],a:0,en:'reported question → subject + had',ar:'he had'},
  {q:'Maj Morris asked the airman _______ been keeping up with her assignments.',o:['if she had','if she has','if had she','had she'],a:0,en:'asked if + had been',ar:'if she had'},
  {q:'California is a _______ state.',o:['western','westward','west','westerner'],a:0,en:'location → ‑ern',ar:'غربية'},
  {q:'The river flows _______ to the Atlantic Ocean.',o:['eastward','easterner','eastern','east of'],a:0,en:'movement → ‑ward',ar:'شرقاً'},
  {q:'Frank: Do these streets _______? — Doris: Yes, they cross just south of the bridge.',o:['intersect','correspond','direct','distribute'],a:0,en:'cross → intersect',ar:'تتقاطع'},
  {q:'Can you _______ these forms to your class?',o:['distribute','converge','look in on','intersect'],a:0,en:'give out → distribute',ar:'توزّع'},
  {q:'If you go _______ Highway 90, you can get to the airport in 15 minutes.',o:['by way of','forward','throughout','beneath'],a:0,en:'via → by way of',ar:'مروراً بـ'},
  {q:'The mail is _______ by truck and by plane.',o:['transported','folded','directed','converged'],a:0,en:'carried → transported',ar:'يُنقل'},
  {q:'Before the quiz, I hope the teacher can _______ the grammar one last time.',o:['go over','direct','converge','fold'],a:0,en:'review → go over',ar:'يراجع'},
  {q:'If you change your _______ to work, you can make your trip more interesting.',o:['route','means','destination','arrow'],a:0,en:'way → route',ar:'طريقك'},
  {q:'Tell me about your _______ job. What kind of work did you do?',o:['previous','opposite','southeast','secondary'],a:0,en:'did → previous',ar:'السابقة'},
  {q:"The main road is closed, so we're going to have to take the _______ one.",o:['secondary','destination','route','previous'],a:0,en:'not main → secondary',ar:'الفرعي'},
  {q:"Don't forget that you've placed your car keys _______ the table.",o:['on top of','toward','between','throughout'],a:0,en:'on the table → on top of',ar:'فوق'},
  {q:'The opposite of "to distribute" is _______.',o:['to collect','to transport','to direct','to fold'],a:0,en:'distribute ↔ collect',ar:'يجمع'},
  {q:'The opposite of "beneath" is _______.',o:['on top of','backward','throughout','between'],a:0,en:'beneath ↔ on top of',ar:'فوق'},
  {q:'The opposite of "forward" is _______.',o:['backward','beneath','northward','on top of'],a:0,en:'forward ↔ backward',ar:'للخلف'},
  {q:'The opposite of "secondary" is _______.',o:['primary','previous','opposite','initial step'],a:0,en:'secondary ↔ primary',ar:'رئيسي'},
  {q:'The opposite of "throughout" is _______.',o:['in one place','on top of','backward','south'],a:0,en:'everywhere ↔ in one place',ar:'في مكان واحد'},
  {q:'The opposite of "southwest" is _______.',o:['northeast','northwest','southeast','south'],a:0,en:'southwest ↔ northeast',ar:'شمال شرق'},
  {q:"Texas' northern border is with _______.",o:['Oklahoma','Arizona','Florida','Nevada'],a:0,en:'north of Texas → Oklahoma',ar:'أوكلاهوما'},
  {q:'If you are going to Colorado from Texas, you are traveling _______.',o:['northwestward','northeastward','southward','eastward'],a:0,en:'Colorado is NW of Texas',ar:'شمالاً غرباً'},
  {q:'Montana is in the _______ part of the US.',o:['northwestern','southwestern','southeastern','eastern'],a:0,en:'Montana → northwestern',ar:'الشمالي الغربي'},
  {q:'Florida is in the _______ part of the US.',o:['southeastern','northwestern','western','northern'],a:0,en:'Florida → southeastern',ar:'الجنوبي الشرقي'},
  {q:'Ben: "I\'ve been working at my father\'s company." → Ben said he _______ at his father\'s company.',o:['had been working','has been working','was been working','had working'],a:0,en:'have been ‑ing → had been ‑ing',ar:'had been working'},
  {q:'Joe: "Have you and your father been getting along?" → Joe asked _______ getting along.',o:['if Ben and his father had been','had Ben and his father been','if Ben and his father have','that Ben and his father had been'],a:0,en:'asked if + subject + had been',ar:'if … had been'},
  {q:'Ben: "Everything has been going fine." → Ben told Joe that everything _______ fine.',o:['had been going','has been going','was going been','had going'],a:0,en:'has been → had been',ar:'had been going'},
  {q:'Joe: "I\'ve been doing a lot of reading." → He told Ben that he _______ a lot of reading.',o:['had been doing','has been doing','had doing','was been doing'],a:0,en:'had been doing',ar:'had been doing'},
  {q:'Could you tell me where Room 730 is located? — Take the middle elevator to the seventh floor. It\'s on the _______ side of the hotel.',o:['western','westward','west of','westerly of'],a:0,en:'location → ‑ern',ar:'الغربي'},
],
l4:[
  {q:'You should start studying a language with the _______ level.',o:['elementary','intermediate','advanced','expert'],a:0,en:'start → elementary',ar:'المبتدئ'},
  {q:'Right before the advanced level comes the _______ level.',o:['intermediate','elementary','advanced','expert'],a:0,en:'before advanced → intermediate',ar:'المتوسّط'},
  {q:'The troops cannot _______ until the artillery fire has stopped.',o:['advance','depress','demonstrate','interfere'],a:0,en:'move forward → advance',ar:'تتقدّم'},
  {q:"The students didn't stop taking the test when the bell rang; they _______ the test.",o:['went on with','gave up','gave out','depressed'],a:0,en:'continued → went on with',ar:'واصلوا'},
  {q:'John made _______ rather quickly and moved on to the next level.',o:['progress','accuracy','pressure','failure'],a:0,en:'next level → progress',ar:'تقدّماً'},
  {q:'It takes a great deal of _______ to learn a new language.',o:['effort','failure','level','phase'],a:0,en:'hard work → effort',ar:'جهد'},
  {q:'After many hours of practice, John became _______ marksman.',o:['a skilled','an awful','a female','an elementary'],a:0,en:'practice → skilled',ar:'رامياً ماهراً'},
  {q:'John can hit the _______ with almost 100% accuracy.',o:['target','progress','expert','squad'],a:0,en:'hit → target',ar:'الهدف'},
  {q:'The instructor _______ how to handle a gun.',o:['demonstrated','depressed','inspected','interfered'],a:0,en:'showed → demonstrated',ar:'بيّن عملياً'},
  {q:"_______ the artillery barrel until it's in the proper position.",o:['Depress','Demonstrate','Inspect','Advance'],a:0,en:'lower the barrel → depress',ar:'اخفض'},
  {q:'You can _______ your language skills by communicating with others frequently.',o:['improve','progress','lose','give out'],a:0,en:'get better → improve',ar:'تحسّن'},
  {q:'After the instructor _______ the test papers, you may begin the test.',o:['gives out','gives up','aims','goes on with'],a:0,en:'distribute → give out',ar:'يوزّع'},
  {q:'Who has the most knowledge in this field at your college? — Probably Dr. Stephenson; he is the _______.',o:['expert','target','student','squad'],a:0,en:'most knowledge → expert',ar:'الخبير'},
  {q:"She doesn't make many mistakes. She's usually _______.",o:['accurate','intermediate','elementary','awfully'],a:0,en:'few mistakes → accurate',ar:'دقيقة'},
  {q:"Their wedding was truly a wonderful _______, wasn't it?",o:['event','inspection','appearance','phase'],a:0,en:'wedding → event',ar:'مناسبة'},
  {q:"Don't let a failure force you to _______; keep on trying.",o:['give up','go on with','give out','advance'],a:0,en:'stop trying → give up',ar:'تستسلم'},
  {q:'We received the commander\'s _______ that we would be safe.',o:['assurance','assurence','assuring','assure'],a:0,en:'assure → assurance',ar:'تأكيد'},
  {q:'Some children show too much _______ on their parents.',o:['dependence','dependance','depending','depend'],a:0,en:'depend → dependence',ar:'اعتماد'},
  {q:'The police were confused by the sudden _______ of the suspect.',o:['disappearance','disappearence','disappearing','disappear'],a:0,en:'disappear → disappearance',ar:'اختفاء'},
  {q:'The store held a _______ sale to remove old items from the shelves.',o:['clearance','clearence','clearing','clear'],a:0,en:'clear → clearance',ar:'تصفية'},
  {q:"Good friends usually show _______ of their friends' habits.",o:['tolerance','tolerence','tolerating','tolerate'],a:0,en:'tolerate → tolerance',ar:'تسامح'},
  {q:'When she rented the car, she purchased additional _______.',o:['insurance','insurence','insuring','insure'],a:0,en:'insure → insurance',ar:'تأمين'},
  {q:'The sergeant major was very careful about his physical _______.',o:['appearance','appearence','appearing','appear'],a:0,en:'appear → appearance',ar:'مظهره'},
  {q:'These soldiers fight on foot and are often organized in squads. They are _______.',o:['infantry','field artillery','marksmen','experts'],a:0,en:'on foot → infantry',ar:'المشاة'},
  {q:'These soldiers operate large guns to provide indirect fire. They are _______.',o:['field artillery','infantry','marksmen','squads'],a:0,en:'large guns → artillery',ar:'المدفعية'},
  {q:'Which branch is called the "King of Battle"?',o:['Field Artillery','Infantry','Navy','Air Force'],a:0,en:'King of Battle → artillery',ar:'المدفعية'},
  {q:'Which branch is called the "Queen of Battle"?',o:['Infantry','Field Artillery','Marines','Navy'],a:0,en:'Queen of Battle → infantry',ar:'المشاة'},
  {q:'To aim at a target, the shooter uses the front and rear _______ of a rifle.',o:['sights','magazines','triggers','barrels'],a:0,en:'aim → sights',ar:'أداتي التصويب'},
  {q:'Intermediate marksmen are more advanced than _______ marksmen.',o:['elementary','expert','skilled','advanced'],a:0,en:'below intermediate → elementary',ar:'المبتدئين'},
  {q:'Seatbelts prevent _______.',o:['serious injuries','the barracks','coming attractions','the race'],a:0,en:'prevent injuries',ar:'إصابات خطيرة'},
  {q:'He ran every day in _______ for the race.',o:['preparation','prevention','preview','premium'],a:0,en:'get ready → preparation',ar:'استعداداً'},
  {q:'We arrived early to watch the _______ of coming attractions.',o:['previews','prevention','premiums','preparation'],a:0,en:'coming attractions → previews',ar:'الإعلانات المسبقة'},
  {q:'The following program has been _______.',o:['prerecorded','prevented','prepared to','preview'],a:0,en:'recorded before → prerecorded',ar:'مسجّل مسبقاً'},
  {q:'Tina is leaving tomorrow on a tour of Europe, but she _______ be home this afternoon.',o:['should','shouldn\'t','should have','ought'],a:0,en:'expected → should',ar:'يُفترض أن تكون'},
  {q:"Our friends' flight just arrived, so they _______ be getting off the plane soon.",o:['should','shouldn\'t','should have','ought'],a:0,en:'expected → should',ar:'يُتوقّع'},
  {q:'Did you expect the grade that you got on the quiz? — I _______ a better grade with all the studying I did.',o:['should have gotten','should get','ought getting','should had got'],a:0,en:'past unmet expectation → should have + V3',ar:'كان يُفترض'},
],
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  {q:'They carried out the orders quickly. (very) → They carried out the orders _______.',o:['very quickly','quickly very','very quick'],a:0,en:'very + adverb',ar:'very quickly'},
  {q:'It\'s a _______ procedure to replace an engine. (rather)',o:['complicated rather','rather complicated','rather complicate'],a:1,en:'rather + adjective',ar:'rather complicated'},
  {q:'Boston is in the Northeast of the US. It\'s a _______ city.',o:['northeastward','northeastern','northeast of'],a:1,en:'location → ‑ern',ar:'northeastern'},
  {q:"That car is not going forward. It's coming back towards us. It's rolling _______.",o:['backward','forward','eastward'],a:0,en:'back → backward',ar:'للخلف'},
  {q:'Are you prepared to _______ first aid if necessary?',o:['give up','carry out','run short of'],a:1,en:'do first aid → carry out',ar:'تنفّذ'},
  {q:'Do you know that they are _______ free tickets to the game tonight?',o:['giving out','giving up','carrying on'],a:0,en:'distributing → giving out',ar:'يوزّعون'},
  {q:"Why did you _______? The game wasn't over yet!",o:['go over','give up','carry out'],a:1,en:'quit → give up',ar:'تستسلم'},
  {q:'After the collision, a woman offered to assist the victims. Her _______ helped save their lives.',o:['assistance','assistence','assisting'],a:0,en:'assist → assistance',ar:'مساعدتها'},
  {q:'I attended the first aid training. My supervisor told me _______ was mandatory.',o:['attendence','attendance','attending'],a:1,en:'attend → attendance',ar:'الحضور'},
  {q:"I like all flavors, so I don't really have a _______.",o:['preference','preferance','preferring'],a:0,en:'prefer → preference',ar:'تفضيل'},
  {q:'When will Mary return the books? — She _______ bring them back today.',o:['ought to','ought','should to'],a:0,en:'expectation → ought to',ar:'يُتوقّع'},
  {q:'Do you think your brother is home by now? — Yes, he _______ home an hour ago.',o:['should be','should have been','ought be'],a:1,en:'past expectation → should have been',ar:'كان يُفترض'},
  {q:'Captain Black: "You have been doing a good job." → Captain Black told the men they _______ a good job.',o:['had been doing','have been doing','had doing'],a:0,en:'have been → had been',ar:'had been doing'},
  {q:'Lt Rosas: "How have they been transporting the artillery?" → Lt Rosas asked the sergeant _______ the artillery.',o:['how had they been transporting','how they had been transporting','how they have transporting'],a:1,en:'wh‑ + subject + had been',ar:'how they had been'},
  {q:"Don't forget to _______ while you're exercising.",o:['inhale','interfere','collide'],a:0,en:'breathe → inhale',ar:'تتنفّس'},
  {q:'We were so tired after the long walk that we _______ on the sofa and fell asleep.',o:['collided','collapsed','converged'],a:1,en:'fell down → collapsed',ar:'ارتمينا'},
  {q:'We have a _______ of books that we must read in order to graduate.',o:['series','sequence','steps'],a:0,en:'set of books → series',ar:'سلسلة'},
  {q:'Alcohol _______ more quickly than water.',o:['evaluates','evaporates','elevates'],a:1,en:'becomes gas → evaporates',ar:'يتبخّر'},
  {q:'After many failed attempts at baking the cake, she _______ and bought one.',o:['gave up','given up','gave out'],a:0,en:'past → gave up',ar:'استسلمت'},
  {q:'Matter is anything that _______ space.',o:['takes up','gives up','carries out'],a:0,en:'occupies → takes up',ar:'يشغل'},
  {q:'If something is _______, it\'s going to happen right now.',o:['immediate','previous','secondary'],a:0,en:'now → immediate',ar:'فوري'},
  {q:'What should I do to the wound? — _______',o:['Cover it with a bandage.','Take the northward one.','Use the black one.'],a:0,en:'wound → bandage',ar:'غطِّه بضمادة'},
  {q:'Which route is the best? — _______',o:['Put it under the bed.','Take the northward one.','Tell them to be quiet!'],a:1,en:'route → northward one',ar:'خذ الشمالي'},
  {q:'The collision was so severe _______.',o:['that the mechanic was not able to repair his car','because he got the job','whenever I hear that song'],a:0,en:'so … that',ar:'لدرجة أنّ'},
  {q:'My foot hurt a lot, but _______.',o:['I didn\'t know it was fractured until I got to the hospital','someone else was hired','I could only run half a mile'],a:0,en:'foot → fractured',ar:'لم أعرف أنها مكسورة'},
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — العلوم',w:[
    {e:'atmosphere',a:'الغلاف الجوّي',em:'🌍'},{e:'molecule',a:'جزيء',em:'🔬'},{e:'barometer',a:'بارومتر',em:'🌡️'},
    {e:'evaporate',a:'يتبخّر',em:'☁️'},{e:'oxygen',a:'أكسجين',em:'🫁'},{e:'altitude',a:'ارتفاع',em:'⛰️'},
    {e:'particle',a:'جُسيم',em:'✨'},{e:'surround',a:'يحيط',em:'⭕'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — الإسعافات',w:[
    {e:'bandage',a:'ضمادة',em:'🩹'},{e:'fracture',a:'كسر',em:'🦴'},{e:'infection',a:'التهاب',em:'🦠'},
    {e:'collision',a:'تصادم',em:'💥'},{e:'unconscious',a:'فاقد الوعي',em:'😴'},{e:'victim',a:'ضحيّة',em:'🤕'},
    {e:'sequence',a:'تسلسل',em:'🔢'},{e:'evaluate',a:'يقيّم',em:'📊'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — الخرائط',w:[
    {e:'destination',a:'وجهة',em:'🏁'},{e:'route',a:'طريق',em:'🛣️'},{e:'intersect',a:'يتقاطع',em:'✖️'},
    {e:'distribute',a:'يوزّع',em:'📤'},{e:'beneath',a:'تحت',em:'⬇️'},{e:'throughout',a:'في كلّ أنحاء',em:'🌐'},
    {e:'secondary',a:'ثانوي',em:'2️⃣'},{e:'previous',a:'سابق',em:'⏮️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — المشاة والمدفعية',w:[
    {e:'artillery',a:'مدفعية',em:'💣'},{e:'infantry',a:'مشاة',em:'🪖'},{e:'accuracy',a:'دقّة',em:'🎯'},
    {e:'marksman',a:'رامٍ ماهر',em:'🏹'},{e:'intermediate',a:'متوسّط',em:'📊'},{e:'satisfactory',a:'مُرضٍ',em:'🙂'},
    {e:'demonstrate',a:'يبيّن',em:'👨‍🏫'},{e:'immediate',a:'فوري',em:'⚡'},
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
