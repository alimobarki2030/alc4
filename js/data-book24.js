// ═══════════════════════════════════════
// DATA — BOOK 24 (المستوى الرابع)
// Lessons 1–4 + Lesson 5 (Review). Source: ALC Book 24 student text,
// homework (HW) and evaluation exercises (EE). Answers solved from the student text.
// ═══════════════════════════════════════
const BOOK_ID='book24';

const LESSON_META={
  l1:{ico:'🏛️',title:'Lesson 1 — Amazing buildings',sub:'المباني والمعادن · المصدر بـ ing مفعولاً به · اختصار جمل الزمن · الفعل بـ fy و ify'},
  l2:{ico:'✈️',title:'Lesson 2 — Aircraft',sub:'الطائرات وقمرة القيادة · الصيغة الإلزامية It\'s important that he be · السؤال الذيلي · المصدر بـ ing في ثلاثة مواقع'},
  l3:{ico:'🌍',title:'Lesson 3 — Talking about our earth',sub:'البيئة والمناخ · المصدر بـ to مفعولاً به · أربع طرق للمستقبل · الكلام المنقول بالماضي التام'},
  l4:{ico:'🏥',title:'Lesson 4 — A floating hospital',sub:'الطبّ والجسم · something / anyplace / no place · I saw them leave · الصفة بـ ent و ant'}
};
const LESSON_KEYS=Object.keys(LESSON_META);

// ═══════════════════════════════════════
// VOCABULARY (من صفحة What's new in Lesson ?)
// ═══════════════════════════════════════
const VOCAB={
l1:[
  {e:'access',a:'وصول / دخول',em:'🔑'},
  {e:'alloy',a:'سبيكة',em:'⚙️'},
  {e:'architect',a:'مهندس معماري',em:'📐'},
  {e:'brass',a:'نحاس أصفر',em:'🎺'},
  {e:'bronze',a:'برونز',em:'🥉'},
  {e:'cement',a:'إسمنت',em:'🧱'},
  {e:'concrete',a:'خرسانة',em:'🏗️'},
  {e:'mine',a:'منجم',em:'⛏️'},
  {e:'mineral',a:'معدن (من الأرض)',em:'💎'},
  {e:'ore',a:'خام المعدن',em:'🪨'},
  {e:'origin',a:'أصل / منشأ',em:'🌱'},
  {e:'source',a:'مصدر',em:'⛲'},
  {e:'steel',a:'فولاذ',em:'🔩'},
  {e:'construct',a:'يبني / يشيّد',past:'constructed',pa:'شيّد',em:'🏗️'},
  {e:'erect',a:'يقيم / ينصب',past:'erected',pa:'أقام',em:'🏢'},
  {e:'liquefy',a:'يُسيل / يتحوّل لسائل',past:'liquefied',pa:'سال',em:'💧'},
  {e:'mine (v)',a:'يستخرج من المنجم',past:'mined',pa:'استخرج',em:'⛏️'},
  {e:'pour',a:'يصبّ',past:'poured',pa:'صبّ',em:'🫗'},
  {e:'refine',a:'يكرّر / ينقّي',past:'refined',pa:'كرّر',em:'🏭'},
  {e:'solidify',a:'يتصلّب',past:'solidified',pa:'تصلّب',em:'🧊'},
  {e:'turn into',a:'يتحوّل إلى',past:'turned into',pa:'تحوّل',em:'🔄'},
  {e:'utilize',a:'يستخدم / يستغلّ',past:'utilized',pa:'استخدم',em:'🛠️'},
  {e:'vary',a:'يتفاوت / يختلف',past:'varied',pa:'تفاوت',em:'📊'},
  {e:'abundant',a:'وفير',em:'🌾'},
  {e:'actual',a:'فعلي / حقيقي',em:'✔️'},
  {e:'actually',a:'في الواقع / فعلاً',em:'💬'},
  {e:'comparatively',a:'نسبياً (بالمقارنة)',em:'⚖️'},
  {e:'extensive',a:'واسع / شامل',em:'🗺️'},
  {e:'fixed',a:'ثابت / مثبّت',em:'📌'},
  {e:'-fy / -ify',a:'لاحقة الفعل: solidify · clarify',em:'🔤'},
  {e:'overall',a:'عامّ / إجمالي',em:'🌐'},
  {e:'pure',a:'نقي / خالص',em:'💎'},
  {e:'relatively',a:'نسبياً',em:'↔️'},
  {e:'various',a:'متنوّع / مختلف',em:'🎨'},
],
l2:[
  {e:'aircraft',a:'طائرة / طائرات',em:'✈️'},
  {e:'altimeter',a:'مقياس الارتفاع',em:'📏'},
  {e:'attitude',a:'وضع الطائرة / موقف',em:'🛩️'},
  {e:'aviation',a:'طيران',em:'🛫'},
  {e:'cockpit',a:'قمرة القيادة',em:'🧑‍✈️'},
  {e:'compass',a:'بوصلة',em:'🧭'},
  {e:'disaster',a:'كارثة',em:'🌪️'},
  {e:'fear',a:'خوف',em:'😨'},
  {e:'flap',a:'جنيح (قلّاب الجناح)',em:'🪽'},
  {e:'fuselage',a:'جسم الطائرة',em:'🛬'},
  {e:'instrument',a:'جهاز / أداة قياس',em:'🎛️'},
  {e:'maneuver',a:'مناورة',em:'🔀'},
  {e:'mask',a:'قناع',em:'😷'},
  {e:'missile',a:'صاروخ',em:'🚀'},
  {e:'needle',a:'إبرة (المؤشّر)',em:'🧷'},
  {e:'panel',a:'لوحة / لجنة',em:'🖥️'},
  {e:'precaution',a:'احتياط',em:'⚠️'},
  {e:'propeller',a:'مروحة (الطائرة)',em:'🌀'},
  {e:'runway',a:'مدرج',em:'🛣️'},
  {e:'tail',a:'ذيل',em:'🐟'},
  {e:'turbine',a:'توربين',em:'⚙️'},
  {e:'velocity',a:'سرعة (متّجهة)',em:'💨'},
  {e:'windscreen',a:'الزجاج الأمامي',em:'🪟'},
  {e:'wing',a:'جناح',em:'🕊️'},
  {e:'concentrate',a:'يركّز',past:'concentrated',pa:'ركّز',em:'🧠'},
  {e:'cross off',a:'يشطب (من قائمة)',past:'crossed off',pa:'شطب',em:'✔️'},
  {e:'cross out',a:'يشطب (كلمة خاطئة)',past:'crossed out',pa:'شطب',em:'❌'},
  {e:'cross-check',a:'يتحقّق بالمقارنة',past:'cross-checked',pa:'تحقّق',em:'🔁'},
  {e:'dive',a:'يغوص / ينقضّ',past:'dove',pa:'انقضّ',em:'🤿'},
  {e:'ensure',a:'يضمن',past:'ensured',pa:'ضمن',em:'🛡️'},
  {e:'fear (v)',a:'يخاف',past:'feared',pa:'خاف',em:'😰'},
  {e:'go right',a:'يسير على ما يرام',past:'went right',pa:'سار جيّداً',em:'👍'},
  {e:'go wrong',a:'يتعطّل / يسوء',past:'went wrong',pa:'تعطّل',em:'👎'},
  {e:'ignore',a:'يتجاهل',past:'ignored',pa:'تجاهل',em:'🙈'},
  {e:'keep track of',a:'يتابع / يحتفظ بسجلّ',past:'kept track of',pa:'تابع',em:'📒'},
  {e:'lose track of',a:'يفقد أثر / ينسى',past:'lost track of',pa:'فقد أثر',em:'❓'},
  {e:'maneuver (v)',a:'يناور / يقود بمهارة',past:'maneuvered',pa:'ناور',em:'🎮'},
  {e:'navigate',a:'يوجّه / يملّح',past:'navigated',pa:'وجّه',em:'🗺️'},
  {e:'propel',a:'يدفع (للأمام)',past:'propelled',pa:'دفع',em:'🚤'},
  {e:'bumpy',a:'مطبّات / غير مستوٍ',em:'〰️'},
  {e:'co-',a:'بادئة «مشارك»: copilot',em:'👥'},
  {e:'precise',a:'دقيق',em:'🎯'},
],
l3:[
  {e:'environment',a:'البيئة',em:'🌳'},
  {e:'excess',a:'فائض / زيادة',em:'➕'},
  {e:'gravity',a:'الجاذبية',em:'🍎'},
  {e:'moisture',a:'رطوبة',em:'💦'},
  {e:'precipitation',a:'هطول (مطر وثلج)',em:'🌧️'},
  {e:'principle',a:'مبدأ',em:'📜'},
  {e:'reservoir',a:'خزّان مياه',em:'🏞️'},
  {e:'soil',a:'تربة',em:'🟫'},
  {e:'well',a:'بئر',em:'🪣'},
  {e:'windshield',a:'زجاج السيّارة الأمامي',em:'🚗'},
  {e:'accumulate',a:'يتراكم / يجمع',past:'accumulated',pa:'تراكم',em:'📚'},
  {e:'adapt (to)',a:'يتكيّف مع',past:'adapted',pa:'تكيّف',em:'🦎'},
  {e:'condense',a:'يتكثّف',past:'condensed',pa:'تكثّف',em:'🌫️'},
  {e:'discard',a:'يتخلّص من / يرمي',past:'discarded',pa:'رمى',em:'🗑️'},
  {e:'dissolve',a:'يذوب / يذيب',past:'dissolved',pa:'ذاب',em:'🧂'},
  {e:'exceed',a:'يتجاوز',past:'exceeded',pa:'تجاوز',em:'📈'},
  {e:'look into',a:'يبحث في / يتحرّى',past:'looked into',pa:'بحث',em:'🔍'},
  {e:'penetrate',a:'يخترق / ينفذ',past:'penetrated',pa:'اخترق',em:'🎯'},
  {e:'saturate',a:'يشبع / ينقع',past:'saturated',pa:'أشبع',em:'🧽'},
  {e:'vaporize',a:'يتبخّر',past:'vaporized',pa:'تبخّر',em:'♨️'},
  {e:'especially',a:'خصوصاً',em:'⭐'},
  {e:'eventually',a:'في النهاية',em:'🏁'},
  {e:'excessive',a:'مفرط',em:'‼️'},
  {e:'fertile',a:'خصب',em:'🌾'},
  {e:'for instance',a:'على سبيل المثال',em:'👉'},
  {e:'ordinary',a:'عادي',em:'⚪'},
  {e:'principal',a:'رئيسي',em:'🥇'},
  {e:'prior',a:'سابق',em:'⏮️'},
  {e:'prior to',a:'قبل',em:'⏪'},
  {e:'saturated',a:'مشبع',em:'💧'},
  {e:'scientific',a:'علمي',em:'🔬'},
],
l4:[
  {e:'brain',a:'دماغ',em:'🧠'},
  {e:'chart',a:'مخطّط / لوحة',em:'📋'},
  {e:'digestion',a:'هضم',em:'🍽️'},
  {e:'disease',a:'مرض',em:'🦠'},
  {e:'dismissal',a:'صرف / فصل',em:'🚪'},
  {e:'eyesight',a:'البصر',em:'👀'},
  {e:'faith',a:'إيمان / ثقة',em:'🙏'},
  {e:'intestine',a:'أمعاء',em:'🌀'},
  {e:'manner',a:'طريقة / أسلوب',em:'🎩'},
  {e:'organ',a:'عضو (في الجسم)',em:'🫀'},
  {e:'recovery',a:'تعافٍ / شفاء',em:'💚'},
  {e:'skull',a:'جمجمة',em:'💀'},
  {e:'surgeon',a:'جرّاح',em:'🧑‍⚕️'},
  {e:'surgery',a:'جراحة',em:'🏥'},
  {e:'unit',a:'وحدة',em:'🏢'},
  {e:'vision',a:'رؤية / بصر',em:'👁️'},
  {e:'x-ray',a:'أشعّة سينية',em:'🩻'},
  {e:'admit',a:'يُدخل (المستشفى) / يعترف',past:'admitted',pa:'أدخل',em:'🛏️'},
  {e:'assure',a:'يطمئن / يضمن',past:'assured',pa:'طمأن',em:'🤝'},
  {e:'break down',a:'يحلّل / يتعطّل',past:'broke down',pa:'حلّل',em:'🔨'},
  {e:'confine',a:'يحجز / يقصر على',past:'confined',pa:'حجز',em:'🚫'},
  {e:'cure',a:'يشفي / يعالج',past:'cured',pa:'شفى',em:'💊'},
  {e:'digest',a:'يهضم',past:'digested',pa:'هضم',em:'🥗'},
  {e:'dismiss',a:'يصرف / يفصل',past:'dismissed',pa:'صرف',em:'👋'},
  {e:'fluctuate',a:'يتذبذب',past:'fluctuated',pa:'تذبذب',em:'📉'},
  {e:'get over',a:'يتعافى من / يتجاوز',past:'got over',pa:'تعافى',em:'💪'},
  {e:'guard against',a:'يحمي من / يحترس',past:'guarded against',pa:'احترس',em:'🛡️'},
  {e:'inject',a:'يحقن',past:'injected',pa:'حقن',em:'💉'},
  {e:'pull through',a:'ينجو / يتعافى',past:'pulled through',pa:'نجا',em:'🙌'},
  {e:'recover',a:'يتعافى / يسترجع',past:'recovered',pa:'تعافى',em:'🌤️'},
  {e:'undergo',a:'يخضع لـ',past:'underwent',pa:'خضع لـ',em:'🛌'},
  {e:'-ant / -ent',a:'لاحقة الصفة: assistant · different',em:'🔤'},
  {e:'anyplace',a:'أيّ مكان',em:'📍'},
  {e:'digestive',a:'هضمي',em:'🍴'},
  {e:'erratic',a:'متقلّب / غير منتظم',em:'〽️'},
  {e:'human',a:'بشري / إنسان',em:'🧑'},
  {e:'in charge (of)',a:'مسؤول عن',em:'🎖️'},
  {e:'intestinal',a:'معوي',em:'🩺'},
  {e:'mild',a:'معتدل / خفيف',em:'🌤️'},
  {e:'no place',a:'لا مكان',em:'🚷'},
  {e:'someplace',a:'مكان ما',em:'🗺️'},
  {e:'stable',a:'مستقرّ',em:'⚖️'},
  {e:'typical',a:'نموذجي / معتاد',em:'📌'},
]
};

// ═══════════════════════════════════════
// GRAMMAR
// ═══════════════════════════════════════
const GRAMMAR={
l1:[
  {
    title:'Gerunds as direct objects', ar:'المصدر ‑ing مفعولاً به بعد enjoy / suggest / avoid / continue / remember …',
    rule:'بعض الأفعال يأتي بعدها الفعل بصيغة ‑ing: Joe enjoys going to the movies. منها: enjoy, suggest, advise, avoid, finish, keep, mind, practice, consider, deny, remember, continue, start, love. My chief suggested reading a book about leadership. · I don\'t advise touching that snake.',
    parts:[
      {t:'enjoy / love',d:'I love being a pilot because I enjoy flying planes.'},
      {t:'suggest / advise',d:'I don\'t advise drinking that; it\'s poisonous.'},
      {t:'remember / start / continue',d:'I don\'t remember locking the door before leaving. · My computer started having problems.'},
    ],
    check:{q:'My chief suggested _______ about leadership.',o:['reading a book','to read a book','read a book','reads a book'],a:0,en:'suggest + ‑ing',ar:'suggest + ‑ing'},
    formula:[{t:'enjoy / suggest / avoid …',c:'v'},{t:'+',c:'p'},{t:'V‑ing',c:'k'},{t:'+',c:'p'},{t:'(object)',c:'s'}],
    compare:[
      {c1:'Joe enjoys going to the movies.',c2:'Joe enjoys to go ✗',ar:'‑ing فقط'},
      {c1:'I can continue reading.',c2:'I can continue to read.',ar:'continue يقبل الاثنين'},
    ],
    examples:[
      {s:'I don\'t remember locking the door before leaving the house.',tr:'لا أتذكّر أنّي أقفلت الباب.',ar:'remember locking',ok:true},
      {s:'My computer started having problems last week.',tr:'بدأ حاسوبي يتعطّل الأسبوع الماضي.',ar:'started having',ok:true},
      {s:'Joe enjoys to go to the movies.',wrong:'enjoys to go',right:'enjoys going',tr:'بعد enjoy نستخدم ‑ing.',ok:false},
    ]
  },
  {
    title:'Reducing time clauses', ar:'اختصار جملة الزمن: نحذف الفاعل (إذا تطابق) ونستخدم ‑ing',
    rule:'إذا كان فاعل الجملتين واحداً نحذف الفاعل ونحوّل الفعل لـ ‑ing بعد after / before / while / when / since: After I finished my homework → After finishing my homework, I listened to music. · While he was riding his bicycle → While riding his bicycle. ومع BE: You may begin the test when (you are) ready.',
    parts:[
      {t:'after / before + ‑ing',d:'After playing soccer all day, Sarah was too tired to go out.'},
      {t:'while / when + ‑ing',d:'Never talk on your cell phone when filling up your fuel tank.'},
      {t:'since + ‑ing',d:'Since reducing the salt in his diet, my father feels healthier.'},
    ],
    check:{q:'While _______ his bicycle, he listened to music.',o:['riding','ride','rode','he riding'],a:0,en:'while + ‑ing',ar:'while + ‑ing'},
    formula:[{t:'after / before / while / since',c:'k'},{t:'+',c:'p'},{t:'V‑ing',c:'v'},{t:',',c:'p'},{t:'main clause (same subject)',c:'s'}],
    compare:[
      {c1:'After I finished my homework, …',c2:'After finishing my homework, …',ar:'كاملة ↔ مختصرة'},
      {c1:'When I was in the military, …',c2:'When in the military, …',ar:'حذف الفاعل وBE'},
    ],
    examples:[
      {s:'Bill will feel better after undergoing surgery.',tr:'سيتحسّن بيل بعد خضوعه للجراحة.',ar:'after undergoing',ok:true},
      {s:'You may begin the test when ready.',tr:'يمكنك بدء الاختبار متى كنت مستعدّاً.',ar:'when ready',ok:true},
      {s:'After played soccer all day, Sarah was tired.',wrong:'After played',right:'After playing',tr:'بعد أداة الزمن المختصرة ‑ing.',ok:false},
    ]
  },
  {
    title:'Verbs with ‑fy / ‑ify', ar:'تكوين الفعل بـ fy أو ify: clarify · solidify · purify · simplify',
    rule:'نضيف ify / fy لصفة أو اسم لنحصل على فعل بمعنى «يجعله كذا»: clear → clarify · solid → solidify · pure → purify · simple → simplify · beauty → beautify · false → falsify · liquid → liquefy · certificate → certify · quality → qualify. ويتصرّف عادياً: clarified · solidifies.',
    parts:[
      {t:'صفة → فعل',d:'Concrete solidifies when it dries. · The bank simplified its lending process.'},
      {t:'اسم → فعل',d:'The trainees beautified their barracks.'},
      {t:'التصريف',d:'The teacher clarified his point to the students.'},
    ],
    check:{q:'The instructor will _______ the meaning of the word by giving an example sentence.',o:['clarify','clarified','clarification','clear'],a:0,en:'will + base verb',ar:'will + مصدر'},
    formula:[{t:'adjective / noun',c:'s'},{t:'+',c:'p'},{t:'‑ify / ‑fy',c:'k'},{t:'=',c:'p'},{t:'verb',c:'v'}],
    compare:[
      {c1:'pure → purify',c2:'purification',ar:'فعل ↔ اسم'},
      {c1:'solid → solidify',c2:'liquid → liquefy',ar:'ify ↔ efy'},
    ],
    examples:[
      {s:'Sea water can be purified by means of a process that removes salt.',tr:'يمكن تنقية ماء البحر بعملية تزيل الملح.',ar:'purified',ok:true},
      {s:'It\'s illegal to falsify personal information on an application.',tr:'تزوير المعلومات الشخصية مخالف للقانون.',ar:'falsify',ok:true},
      {s:'Concrete solids when it dries.',wrong:'solids',right:'solidifies',tr:'الفعل solidify.',ok:false},
    ]
  }
],
l2:[
  {
    title:'It\'s + adjective + that + base verb', ar:'الصيغة الإلزامية: It\'s important / mandatory / essential that + فاعل + مصدر',
    rule:'بعد صفات الضرورة والأهمّية (important, essential, mandatory, necessary, critical, urgent, required, better) نستخدم المصدر بدون s ولا to: It\'s mandatory that you be on time. · It\'s important that the government increase taxes. · It\'s important that he see a doctor. والنفي: not + مصدر: It\'s better that she not go by herself.',
    parts:[
      {t:'be',d:'It\'s mandatory that you be on time.'},
      {t:'فعل بدون s',d:'It\'s critical that he attend the meeting for new employees.'},
      {t:'not + مصدر',d:'It\'s better that she not go by herself.'},
    ],
    check:{q:'Fred is very sick. It\'s important that he _______ a doctor right away.',o:['see','sees','to see','saw'],a:0,en:'that + base verb',ar:'مصدر بدون s'},
    formula:[{t:"It's important / essential",c:'v'},{t:'+',c:'p'},{t:'that',c:'p'},{t:'subject',c:'s'},{t:'+ base verb',c:'k'}],
    compare:[
      {c1:'He sees a doctor.',c2:'It\'s important that he see a doctor.',ar:'عادي ↔ إلزامي'},
      {c1:"…that she doesn't go ✗",c2:'…that she not go',ar:'النفي'},
    ],
    examples:[
      {s:'It\'s essential that pilots keep track of weather changes before flying.',tr:'من الضروري أن يتابع الطيّارون تغيّرات الطقس.',ar:'keep',ok:true},
      {s:'Is it necessary that Tony attend the meeting?',tr:'هل من الضروري أن يحضر توني؟',ar:'attend',ok:true},
      {s:'It\'s mandatory that a pilot checks his plane.',wrong:'checks',right:'check',tr:'بعد mandatory that مصدر بدون s.',ok:false},
    ]
  },
  {
    title:'Tag questions', ar:'السؤال الذيلي: جملة مثبتة ← ذيل منفي · منفية ← ذيل مثبت',
    rule:'نكرّر المساعد ونعكسه: Jeff has a brother, doesn\'t he? · You\'re ready, aren\'t you? · The ship was propelled by steam, wasn\'t it? · The disaster won\'t increase your fear, will it? والكلمات المنفية (no one, nobody, nothing) تجعل الذيل مثبتاً: No one was worried, were they? · Nobody knows, do they?',
    parts:[
      {t:'مثبت ← منفي',d:'Oxygen masks are stored above the seats, aren\'t they?'},
      {t:'منفي ← مثبت',d:'The disaster won\'t increase your fear of flying, will it?'},
      {t:'no one / nobody ← مثبت + they',d:'Nobody knows what time we\'ll land, do they?'},
    ],
    check:{q:'No one on the plane was worried, _______?',o:['were they','weren\'t they','was he','wasn\'t it'],a:0,en:'no one → positive tag + they',ar:'no one → ذيل مثبت'},
    formula:[{t:'statement (+)',c:'s'},{t:',',c:'p'},{t:"aux + n't + pronoun?",c:'k'},{t:'·',c:'p'},{t:'(−) → aux + pronoun?',c:'v'}],
    compare:[
      {c1:'He has a brother, doesn\'t he?',c2:'He doesn\'t have a car, does he?',ar:'مثبت ↔ منفي'},
      {c1:'I\'m late, aren\'t I?',c2:'Let\'s go, shall we?',ar:'حالات خاصّة'},
    ],
    examples:[
      {s:'The ship was propelled by a steam engine, wasn\'t it?',tr:'السفينة كانت تُدفع بمحرّك بخاري، أليس كذلك؟',ar:"wasn't it",ok:true},
      {s:'You\'re ready for a tag question quiz, aren\'t you?',tr:'أنت مستعدّ للاختبار، صح؟',ar:"aren't you",ok:true},
      {s:'Jeff has a brother, hasn\'t he?',wrong:"hasn't he",right:"doesn't he",tr:'has فعل أساسي هنا فالذيل بـ doesn\'t.',ok:false},
    ]
  },
  {
    title:'Gerunds in three sentence positions', ar:'المصدر ‑ing: فاعلاً · مفعولاً · بعد حرف الجرّ (و It\'s fun doing)',
    rule:'فاعل: Camping is a lot of fun. · Cross-checking the route is the navigator\'s job. مفعول: Martin kept ignoring the teacher. بعد حرف جرّ: Janice thought about taking a vacation. · Thank you for canceling the trip. ويمكن تأخير الفاعل: It\'s a lot of fun camping.',
    parts:[
      {t:'فاعل',d:'Allowing kids to stay up late is an irresponsible thing to do.'},
      {t:'مفعول',d:'Bianca started exercising last week.'},
      {t:'بعد حرف جرّ',d:'It wasn\'t easy concentrating on the lesson with all the noise.'},
    ],
    check:{q:'_______ the route is the navigator\'s job.',o:['Cross-checking','Cross-check','To cross-checking','Cross-checked'],a:0,en:'subject → gerund',ar:'فاعل → ‑ing'},
    formula:[{t:'V‑ing …',c:'k'},{t:'+ verb (subject)',c:'s'},{t:'·',c:'p'},{t:'verb / preposition',c:'v'},{t:'+ V‑ing',c:'k'}],
    compare:[
      {c1:'Camping is a lot of fun.',c2:"It's a lot of fun camping.",ar:'نفس المعنى'},
      {c1:'Thank you for cancel ✗',c2:'Thank you for canceling',ar:'بعد for → ‑ing'},
    ],
    examples:[
      {s:'Janice thought about taking a vacation.',tr:'فكّرت جانيس في أخذ إجازة.',ar:'about taking',ok:true},
      {s:'Martin kept ignoring the teacher until he failed the test.',tr:'ظلّ مارتن يتجاهل المعلّم حتى رسب.',ar:'kept ignoring',ok:true},
      {s:'Thank you for cancel the trip.',wrong:'for cancel',right:'for canceling',tr:'بعد حرف الجرّ ‑ing.',ok:false},
    ]
  }
],
l3:[
  {
    title:'To-infinitive as direct object', ar:'المصدر بـ to مفعولاً به بعد want / plan / refuse / promise / try …',
    rule:'أفعال يتبعها to + مصدر: want, plan, decide, refuse, promise, hope, try, fail, need, agree, learn, be able, prepare, start. Ms. Duff refused to answer the question. · I didn\'t plan to exceed the speed limit. والنفي: promised not to ignore.',
    parts:[
      {t:'refuse / plan / decide',d:'Ms. Duff refused to answer the question.'},
      {t:'try / fail / need',d:'The doctor tried to cure my cold. · Surgeons need to concentrate.'},
      {t:'not + to',d:'Mary promised not to ignore the rules.'},
    ],
    check:{q:'I didn\'t plan _______ the speed limit.',o:['to exceed','exceeding','exceed','exceeded'],a:0,en:'plan + to',ar:'plan + to'},
    formula:[{t:'want / plan / refuse …',c:'v'},{t:'+',c:'p'},{t:'(not) to + base verb',c:'k'}],
    compare:[
      {c1:'enjoy + ‑ing',c2:'want + to',ar:'‑ing ↔ to'},
      {c1:'start to look into',c2:'start looking into',ar:'start يقبل الاثنين'},
    ],
    examples:[
      {s:'Pete wants to accumulate a lot of money.',tr:'بيت يريد أن يجمع مالاً كثيراً.',ar:'wants to',ok:true},
      {s:'The patient is prepared to undergo surgery.',tr:'المريض مستعدّ للخضوع للجراحة.',ar:'prepared to',ok:true},
      {s:'Ms. Duff refused answering the question.',wrong:'refused answering',right:'refused to answer',tr:'بعد refuse نستخدم to.',ok:false},
    ]
  },
  {
    title:'Four ways to express the future', ar:'أربع طرق للمستقبل: will · be going to · المضارع المستمر · المضارع البسيط',
    rule:'will: توقّع أو قرار: You will adapt to the weather eventually. · going to: دليل حاضر أو نيّة: Those dark clouds mean it is going to rain. · المضارع المستمر: خطّة مرتّبة: The students are taking a test next Friday. · المضارع البسيط: جداول ومواعيد: The flight leaves at 9 p.m.',
    parts:[
      {t:'will / going to',d:'The test will begin promptly at 1100. · It is going to rain soon.'},
      {t:'المضارع المستمر',d:'The plane is arriving tonight at 2200.'},
      {t:'المضارع البسيط (جدول)',d:'Capt Ivanova graduates later this afternoon.'},
    ],
    check:{q:'Hurry up! The tour bus _______ in five minutes.',o:['is leaving','leaving','leave','are leaving'],a:0,en:'arranged → is leaving',ar:'مستمر للمستقبل'},
    formula:[{t:'will + V',c:'k'},{t:'·',c:'p'},{t:'be going to + V',c:'v'},{t:'·',c:'p'},{t:'be + V‑ing',c:'s'},{t:'·',c:'p'},{t:'V(s) (schedule)',c:'k'}],
    compare:[
      {c1:'When does the next flight depart?',c2:'It leaves at 9 p.m.',ar:'جدول → بسيط'},
      {c1:'I think it will rain.',c2:'Look at those clouds! It\'s going to rain.',ar:'رأي ↔ دليل'},
    ],
    examples:[
      {s:'The students are taking a test next Friday.',tr:'الطلّاب سيختبرون الجمعة القادمة.',ar:'are taking',ok:true},
      {s:'You will adapt to the hot weather in Texas eventually.',tr:'ستتكيّف مع حرّ تكساس في النهاية.',ar:'will adapt',ok:true},
      {s:'The plane arriving tonight at 2200.',wrong:'The plane arriving',right:'The plane is arriving',tr:'المستمر يحتاج is.',ok:false},
    ]
  },
  {
    title:'Reported speech: past perfect', ar:'الكلام المنقول للماضي التام: يبقى had + V3 كما هو',
    rule:'لما تكون الجملة الأصلية بالماضي التام لا تتغيّر الأزمنة: "I had forgotten to take my coat." → She said (that) she had forgotten to take her coat. · "Had you visited the campus?" → He asked if you had visited the campus. · "Why had you stopped studying?" → She asked me why I had stopped studying.',
    parts:[
      {t:'said + had + V3',d:'Jack said he had eaten before he went to the gym.'},
      {t:'asked if + had + V3',d:'Sam asked if the new library had been built by the end of summer.'},
      {t:'asked wh‑ + had been ‑ing',d:'He asked why Joyce had been complaining about the weather.'},
    ],
    check:{q:'Dan: "Paula, had you visited the campus before you applied?" → He asked Paula _______ the campus before she applied.',o:['if she had visited','had she visited','if she has visited','that she visit'],a:0,en:'asked if + subject + had V3',ar:'if + had + V3'},
    formula:[{t:'said / asked',c:'v'},{t:'+',c:'p'},{t:'(that / if / wh‑) subject',c:'s'},{t:'+',c:'p'},{t:'had + V3 (no change)',c:'k'}],
    compare:[
      {c1:'"I had been visiting my cousins."',c2:'Sue said she had been visiting her cousins.',ar:'لا تغيير في الزمن'},
      {c1:'"Why had you stopped?"',c2:'She asked why I had stopped.',ar:'ترتيب الخبر'},
    ],
    examples:[
      {s:'Mike said that he hadn\'t even driven a mile when he got a flat tire.',tr:'قال مايك إنه لم يقطع ميلاً حين ثُقب الإطار.',ar:"hadn't driven",ok:true},
      {s:'She said she had forgotten to take her coat.',tr:'قالت إنها نسيت أخذ معطفها.',ar:'had forgotten',ok:true},
      {s:'She asked me why had I stopped studying.',wrong:'why had I stopped',right:'why I had stopped',tr:'في السؤال المنقول الفاعل قبل الفعل.',ok:false},
    ]
  }
],
l4:[
  {
    title:'Indefinite words: some‑ · any‑ · no‑', ar:'كلمات غير محدّدة: someplace / something · anyplace / anything · no place / nothing',
    rule:'some‑ في الإثبات وفي العروض: Do you have someplace to go? · David wants to go someplace warm. any‑ في النفي والسؤال أو بمعنى «أيّ»: You didn\'t say anything to anyone, did you? · I\'ll go anyplace you want. no‑ = نفي كامل مع فعل مثبت: There was no place to park. · لا نجمع نفيين: I don\'t want to do anything (وليس nothing).',
    parts:[
      {t:'some‑',d:'I found out from somebody that the game had been cancelled.'},
      {t:'any‑',d:'Alice didn\'t go anywhere because she didn\'t have any money.'},
      {t:'no‑',d:'All the chairs were taken. There was no place to sit.'},
    ],
    check:{q:'Next weekend, I don\'t want to do _______; I just want to relax.',o:['anything','nothing','something','no place'],a:0,en:"don't + any‑",ar:'نفي + any'},
    formula:[{t:'(+) some‑',c:'k'},{t:'·',c:'p'},{t:'(−/?) any‑',c:'v'},{t:'·',c:'p'},{t:'(+ verb) no‑',c:'s'}],
    compare:[
      {c1:"There wasn't any place to park.",c2:'There was no place to park.',ar:'any ↔ no'},
      {c1:"I don't want nothing ✗",c2:"I don't want anything",ar:'لا نفي مزدوج'},
    ],
    examples:[
      {s:'It\'s not important to me where we go. I\'ll go anyplace you want to go.',tr:'لا يهمّني أين نذهب، أذهب لأيّ مكان تريده.',ar:'anyplace',ok:true},
      {s:'David wants to go someplace warm this winter.',tr:'ديفيد يريد الذهاب لمكان دافئ.',ar:'someplace',ok:true},
      {s:"Alice didn't go nowhere this weekend.",wrong:"didn't go nowhere",right:"didn't go anywhere",tr:'لا نجمع نفيين.',ok:false},
    ]
  },
  {
    title:'Verbs of perception + base verb / ‑ing', ar:'أفعال الحواسّ: see / hear / watch / notice / feel + مفعول + مصدر أو ‑ing',
    rule:'بعد see, hear, watch, notice, observe, feel, smell, listen to: المصدر = رأينا الحدث كاملاً: Did you see the cars collide? · I watched the farmers pick the fruit. و ‑ing = رأينا جزءاً منه وهو مستمر: The teacher heard the students talking. · I can smell the cookies baking.',
    parts:[
      {t:'+ مصدر (كامل)',d:'I felt the flu shot penetrate the muscle of my arm.'},
      {t:'+ ‑ing (مستمر)',d:'I saw a man leaving the store with a big bag.'},
      {t:'listen to / smell',d:'I like to sleep late and listen to the birds sing. · I smelled the chicken cooking.'},
    ],
    check:{q:'Major Blake observed the trainees _______ with the weapons.',o:['practice','practices','to practice','practiced'],a:0,en:'observe + object + base verb',ar:'مفعول + مصدر'},
    formula:[{t:'see / hear / watch / feel',c:'v'},{t:'+',c:'p'},{t:'object',c:'s'},{t:'+',c:'p'},{t:'base verb / V‑ing',c:'k'}],
    compare:[
      {c1:'I saw him cross the street. (كاملاً)',c2:'I saw him crossing the street. (أثناءه)',ar:'مصدر ↔ ‑ing'},
      {c1:'hear him leave',c2:'hear him to leave ✗',ar:'بدون to'},
    ],
    examples:[
      {s:'John saw two men helping the elderly man cross the street.',tr:'رأى جون رجلين يساعدان العجوز على عبور الشارع.',ar:'helping … cross',ok:true},
      {s:'Martha heard her son crying as the nurse gave him a shot.',tr:'سمعت مارثا ابنها يبكي أثناء الحقنة.',ar:'crying',ok:true},
      {s:'I felt the rain hits my face.',wrong:'hits',right:'hitting / hit',tr:'بعد feel + مفعول: مصدر أو ‑ing.',ok:false},
    ]
  },
  {
    title:'Adjectives with ‑ent / ‑ant', ar:'تكوين الصفة من الفعل بـ ent أو ant: differ → different · assist → assistant',
    rule:'نضيف ent / ant للفعل لنحصل على صفة (وأحياناً اسم): differ → different · excel → excellent · depend → dependent · insist → insistent · absorb → absorbent · urge → urgent · assist → assistant · resist → resistant · tolerate → tolerant · rely → reliant · please → pleasant · hesitate → hesitant · observe → observant. David is an excellent writer.',
    parts:[
      {t:'‑ent',d:'This paper towel is very absorbent. · This message is urgent!'},
      {t:'‑ant',d:'My rain jacket is water resistant. · He\'s the assistant manager.'},
      {t:'فعل ↔ صفة',d:'Their totals differ. (فعل) · They are different. (صفة)'},
    ],
    check:{q:'Mr. Todd isn\'t the store manager; he\'s the _______ manager.',o:['assistant','assist','assistance','assisted'],a:0,en:'adjective before noun → assistant',ar:'صفة → assistant'},
    formula:[{t:'verb',c:'v'},{t:'+',c:'p'},{t:'‑ent / ‑ant',c:'k'},{t:'=',c:'p'},{t:'adjective',c:'s'}],
    compare:[
      {c1:'I can\'t tolerate loud music. (فعل)',c2:'Are you tolerant of lazy people? (صفة)',ar:'فعل ↔ صفة'},
      {c1:'differ',c2:'different',ar:'ent'},
    ],
    examples:[
      {s:'Jason got a 90 on the test; it was a pleasant surprise.',tr:'حصل جيسون على 90؛ كانت مفاجأة سارّة.',ar:'pleasant',ok:true},
      {s:'The report you wrote was excellent.',tr:'تقريرك كان ممتازاً.',ar:'excellent',ok:true},
      {s:'These two reports are different quite a bit; their totals different.',wrong:'their totals different',right:'their totals differ',tr:'نحتاج الفعل differ هنا.',ok:false},
    ]
  }
]
};

// ═══════════════════════════════════════
// WORD ORDER
// ═══════════════════════════════════════
const WO={
l1:[
  {words:['Joe','enjoys','going','to','the','movies'],ans:'Joe enjoys going to the movies.',tr:'جو يستمتع بالذهاب للسينما.',ar:'enjoy + ‑ing'},
  {words:['You','may','begin','the','test','when','ready'],ans:'You may begin the test when ready.',tr:'ابدأ الاختبار متى كنت جاهزاً.',ar:'reduced clause'},
  {words:['The','teacher','clarified','his','point'],ans:'The teacher clarified his point.',tr:'وضّح المعلّم فكرته.',ar:'clarify'},
  {words:['After','finishing','my','homework','I','listened','to','music'],ans:'After finishing my homework, I listened to music.',tr:'بعد إنهاء واجبي استمعت للموسيقى.',ar:'after + ‑ing'},
  {words:['Concrete','solidifies','when','it','dries'],ans:'Concrete solidifies when it dries.',tr:'الخرسانة تتصلّب حين تجفّ.',ar:'solidify'},
  {words:['El','Morro','was','built','in','1539'],ans:'El Morro was built in 1539.',tr:'بُني إل مورو عام 1539.',ar:'factual information'},
  {words:['Brass','is','an','alloy','of','copper','and','zinc'],ans:'Brass is an alloy of copper and zinc.',tr:'النحاس الأصفر سبيكة من النحاس والزنك.',ar:'alloy'},
],
l2:[
  {words:["It's",'mandatory','that','you','be','on','time'],ans:"It's mandatory that you be on time.",tr:'من الإلزامي أن تحضر في الوقت.',ar:'subjunctive'},
  {words:['Jeff','has','a','brother',"doesn't",'he'],ans:"Jeff has a brother, doesn't he?",tr:'جيف عنده أخ، صح؟',ar:'tag question'},
  {words:['Camping','is','a','lot','of','fun'],ans:'Camping is a lot of fun.',tr:'التخييم ممتع جداً.',ar:'gerund subject'},
  {words:['Janice','thought','about','taking','a','vacation'],ans:'Janice thought about taking a vacation.',tr:'فكّرت جانيس في أخذ إجازة.',ar:'about + ‑ing'},
  {words:['An','altimeter','measures','altitude'],ans:'An altimeter measures altitude.',tr:'مقياس الارتفاع يقيس الارتفاع.',ar:'altimeter'},
  {words:['The','pilot','sits','in','the','cockpit'],ans:'The pilot sits in the cockpit.',tr:'يجلس الطيّار في قمرة القيادة.',ar:'cockpit'},
  {words:["I'm",'afraid','I',"won't",'pass','my','test'],ans:"I'm afraid I won't pass my test.",tr:'أخشى ألّا أنجح في اختباري.',ar:'fear'},
],
l3:[
  {words:['Ms.','Duff','refused','to','answer','the','question'],ans:'Ms. Duff refused to answer the question.',tr:'رفضت السيّدة داف الإجابة.',ar:'refuse + to'},
  {words:['The','students','are','taking','a','test','next','Friday'],ans:'The students are taking a test next Friday.',tr:'الطلّاب سيختبرون الجمعة القادمة.',ar:'future progressive'},
  {words:['The','next','flight','leaves','at','9','p.m.'],ans:'The next flight leaves at 9 p.m.',tr:'الرحلة القادمة تغادر 9 مساءً.',ar:'schedule'},
  {words:['Jack','said','he','had','eaten','before','the','gym'],ans:'Jack said he had eaten before the gym.',tr:'قال جاك إنه أكل قبل النادي.',ar:'had + V3'},
  {words:['Plants','grow','well','in','fertile','soil'],ans:'Plants grow well in fertile soil.',tr:'النباتات تنمو جيّداً في التربة الخصبة.',ar:'fertile'},
  {words:['Gravity','caused','the','apple','to','fall'],ans:'Gravity caused the apple to fall.',tr:'الجاذبية جعلت التفاحة تسقط.',ar:'gravity'},
  {words:['Soldiers','must','adapt','to','changing','conditions'],ans:'Soldiers must adapt to changing conditions.',tr:'يجب أن يتكيّف الجنود مع الظروف.',ar:'adapt'},
],
l4:[
  {words:['Do','you','have','someplace','to','go'],ans:'Do you have someplace to go?',tr:'هل عندك مكان تذهب إليه؟',ar:'someplace'},
  {words:['The','teacher','heard','the','students','talking'],ans:'The teacher heard the students talking.',tr:'سمع المعلّم الطلّاب يتكلّمون.',ar:'hear + ‑ing'},
  {words:['David','is','an','excellent','writer'],ans:'David is an excellent writer.',tr:'ديفيد كاتب ممتاز.',ar:'‑ent'},
  {words:['Did','you','see','the','cars','collide'],ans:'Did you see the cars collide?',tr:'هل رأيت السيّارتين تصطدمان؟',ar:'see + base'},
  {words:['There','was','no','place','to','park'],ans:'There was no place to park.',tr:'لم يكن هناك مكان للوقوف.',ar:'no place'},
  {words:['The','surgeon','assured','us','he','would','pull','through'],ans:'The surgeon assured us he would pull through.',tr:'طمأننا الجرّاح أنه سينجو.',ar:'pull through'},
  {words:['The','doctor','confined','him','to','the','clinic'],ans:'The doctor confined him to the clinic.',tr:'حجزه الطبيب في العيادة.',ar:'confine'},
]
};

// ═══════════════════════════════════════
// EE — «تقييم» (من تمارين التقييم الرسمية Evaluation Exercises)
// ═══════════════════════════════════════
const EE={
l1:[
  {q:'A large quantity of _______ is needed to produce one ounce of pure gold.',o:['ore','oil','liquid','cement'],a:0,en:'raw rock with metal → ore',ar:'خام'},
  {q:'If you stir yellow and red paint together, the mixture will _______ orange paint.',o:['turn into','turn in','turn up','turn off'],a:0,en:'become → turn into',ar:'يتحوّل إلى'},
  {q:'When you _______ oil into your car\'s engine, wear gloves to keep your hands clean.',o:['pour','produce','refine','erect'],a:0,en:'liquid in → pour',ar:'تصبّ'},
  {q:'The weather _______ a lot in this city. Yesterday it was very cold, and today it\'s hot.',o:['varies','averages','utilizes','refines'],a:0,en:'changes → varies',ar:'يتفاوت'},
  {q:'The scientist discovered a three-thousand-year-old cooking pot made of _______.',o:['bronze','nylon','plastic','concrete'],a:0,en:'ancient → bronze',ar:'برونز'},
  {q:'Although there were only three carpenters, they _______ the house in one week.',o:['erected','protected','detected','liquefied'],a:0,en:'built → erected',ar:'شيّدوا'},
  {q:'Oxygen is the most _______ element in a person\'s body.',o:['abundant','fixed','poisonous','pure'],a:0,en:'most plentiful → abundant',ar:'وفرة'},
  {q:'The soldiers _______ hand signals to communicate without talking.',o:['utilized','used up','urged','varied'],a:0,en:'used → utilized',ar:'استخدموا'},
  {q:'The US has a(n) _______ public highway system.',o:['extensive','skilled','immediate','pure'],a:0,en:'large → extensive',ar:'واسع'},
  {q:'Soldiers do physical training frequently to maintain _______ physical fitness.',o:['overall','overseas','incomplete','fixed'],a:0,en:'general → overall',ar:'عامّة'},
  {q:'I\'m not _______ a medical doctor. I haven\'t finished medical school yet.',o:['actually','accidentally','approximately','relatively'],a:0,en:'really → actually',ar:'فعلاً'},
  {q:'I\'m studying to be _______ because I like to design buildings.',o:['an architect','a mechanic','a teacher','a miner'],a:0,en:'design buildings → architect',ar:'مهندساً معمارياً'},
  {q:'The bridge is made of _______ and steel; therefore, it\'s very strong.',o:['concrete','plastic','glass','brass'],a:0,en:'strong bridge → concrete',ar:'خرسانة'},
  {q:'That military truck is covered with thick layers of _______ to protect the people inside.',o:['steel','stone','wood','cement'],a:0,en:'armor → steel',ar:'فولاذ'},
  {q:'After the underground explosion, several workers were rescued from the _______.',o:['mine','mineral','clothing store','ore'],a:0,en:'underground workers → mine',ar:'المنجم'},
  {q:'The _______ of most of Andy\'s family\'s money is their office cleaning business.',o:['source','ore','concrete','alloy'],a:0,en:'where money comes from → source',ar:'مصدر'},
  {q:'"Actual" means _______.',o:['real','many different kinds','the starting point','pure'],a:0,en:'actual → real',ar:'حقيقي'},
  {q:'A copper-zinc alloy is called _______.',o:['brass','bronze','steel','ore'],a:0,en:'copper + zinc → brass',ar:'النحاس الأصفر'},
  {q:'"Origin" means _______.',o:['the starting point of something','to remove unwanted substances','many different kinds','real'],a:0,en:'origin → starting point',ar:'الأصل'},
  {q:'"To refine" means _______.',o:['to remove unwanted substances','to dig from the ground','to build','to vary'],a:0,en:'refine → purify',ar:'ينقّي'},
  {q:'"To mine" means _______.',o:['to dig a substance from the ground','to pour a liquid','to refine','to erect'],a:0,en:'mine → dig',ar:'يستخرج'},
  {q:'_______ his bicycle, he listened to music.',o:['While riding','While ride','While rode','While he riding'],a:0,en:'while + ‑ing',ar:'while + ‑ing'},
  {q:'After _______ soccer all day, Sarah was too tired to go to the movies.',o:['playing','played','play','plays'],a:0,en:'after + ‑ing',ar:'after + ‑ing'},
  {q:'You should never talk on your cell phone when _______ your fuel tank.',o:['filling up','fill up','filled up','to fill up'],a:0,en:'when + ‑ing',ar:'when + ‑ing'},
  {q:'Since _______ the amount of salt in his diet, my father feels healthier.',o:['reducing','reduce','reduced','to reduce'],a:0,en:'since + ‑ing',ar:'since + ‑ing'},
  {q:'I love _______ because I enjoy flying planes.',o:['being a pilot','to being a pilot','be a pilot','been a pilot'],a:0,en:'love + ‑ing',ar:'love + ‑ing'},
  {q:'I don\'t advise _______ because it\'s poisonous.',o:['touching that snake','to touching that snake','touch that snake','touched that snake'],a:0,en:'advise + ‑ing',ar:'advise + ‑ing'},
  {q:'I don\'t remember _______ before leaving the house.',o:['locking the door','lock the door','locked the door','to locking the door'],a:0,en:'remember + ‑ing (past action)',ar:'remember + ‑ing'},
  {q:'Concrete _______ when it dries.',o:['solidifies','solid','solidification','solidly'],a:0,en:'verb → solidifies',ar:'تتصلّب'},
  {q:'He needs a high score on his English test in order to _______ for training.',o:['qualify','quality','qualification','qualified'],a:0,en:'to + base verb → qualify',ar:'يتأهّل'},
  {q:'The bank _______ their money lending process. It\'s now easier to borrow money.',o:['simplified','simplifying','simple','simplicity'],a:0,en:'past verb → simplified',ar:'بسّط'},
  {q:'The trainees _______ their barracks by polishing the floor.',o:['beautified','beauty','beautiful','beautify'],a:0,en:'past → beautified',ar:'جمّلوا'},
  {q:'Sea water can be _______ by means of a process that removes salt and other minerals.',o:['purified','purify','purification','pure'],a:0,en:'can be + V3',ar:'تُنقّى'},
  {q:'The mechanic is _______ by the company to repair the equipment it produces.',o:['certified','certify','certifying','certificate'],a:0,en:'is + V3',ar:'معتمد'},
  {q:'It\'s illegal to _______ personal information on an employment application.',o:['falsify','false','falsification','falsely'],a:0,en:'to + verb → falsify',ar:'تزوّر'},
  {q:'What\'s the topic of the text "Safety First!"?',o:['How to pump gas safely','Accidents at the gas pump','Helping people pump gas','Buying a new car'],a:0,en:'rules to safely pump gas',ar:'كيفية تعبئة الوقود بأمان'},
  {q:'According to "Safety First!", rubbing metal objects together can _______.',o:['create a spark','cause gas to escape','make you drop them','engage the parking brake'],a:0,en:'metal + rub → spark',ar:'شرارة'},
],
l2:[
  {q:'TSgt Munn is taking a basic _______ class.',o:['aviation','velocity','windscreen','runway'],a:0,en:'flying class → aviation',ar:'طيران'},
  {q:'The _______ inside the compass indicates north.',o:['needle','instrument','velocity','flap'],a:0,en:'points north → needle',ar:'الإبرة'},
  {q:'An _______ is an instrument that measures altitude.',o:['altimeter','aircraft','attitude','compass'],a:0,en:'altitude → altimeter',ar:'مقياس الارتفاع'},
  {q:'My mother has a terrible _______ of flying.',o:['fear','source','disaster','panel'],a:0,en:'afraid → fear',ar:'خوف'},
  {q:'The nurse will _______ that my father is comfortable so he can rest.',o:['ensure','propel','maneuver','dive'],a:0,en:'make sure → ensure',ar:'تضمن'},
  {q:'The two police _______ their information about the accident before writing the report.',o:['cross-checked','crossed off','crossed out','dove'],a:0,en:'compare info → cross-checked',ar:'تحقّقا'},
  {q:'The body of the airplane is commonly called the _______.',o:['fuselage','flap','missile','tail'],a:0,en:'body → fuselage',ar:'جسم الطائرة'},
  {q:'I need to _______ all my important documents.',o:['keep track of','turn into','dive into','cross out'],a:0,en:'organize → keep track of',ar:'أتابع'},
  {q:'Something _______ while I was driving, and it made the car stop.',o:['went wrong','crossed out','navigated','went right'],a:0,en:'problem → went wrong',ar:'تعطّل شيء'},
  {q:'Pilots frequently have to navigate the _______ at night.',o:['aircraft','tail','turbine','runway'],a:0,en:'pilots → aircraft',ar:'الطائرة'},
  {q:'What _______ should I take before changing a tire?',o:['precautions','props','runways','missiles'],a:0,en:'safety → precautions',ar:'احتياطات'},
  {q:'I was interviewed by a _______ of five instructors.',o:['panel','mine','cockpit','flap'],a:0,en:'group → panel',ar:'لجنة'},
  {q:'A barometer is an _______ used to measure air pressure.',o:['instrument','alloy','access','attitude'],a:0,en:'measuring device → instrument',ar:'جهاز'},
  {q:'In order to avoid the other airplane, the pilot had to make his plane _______.',o:['dive','concentrate','ensure','ignore'],a:0,en:'go down fast → dive',ar:'تنقضّ'},
  {q:'We can _______ exercise from our list of things to do because we already did PT.',o:['cross off','combine','collapse','cross-check'],a:0,en:'done item → cross off',ar:'نشطب'},
  {q:'The pilot _______ the plane so well that passengers didn\'t realize it had just done an emergency landing.',o:['maneuvered','ignored','varied','feared'],a:0,en:'controlled skillfully → maneuvered',ar:'ناور'},
  {q:'Oxygen masks are stored above the seats, _______?',o:["aren't they",'are they',"don't they","isn't it"],a:0,en:'are → aren\'t they',ar:"aren't they"},
  {q:'The ship was propelled by a steam engine, _______?',o:["wasn't it",'was it',"didn't it","isn't it"],a:0,en:'was → wasn\'t it',ar:"wasn't it"},
  {q:'The disaster won\'t increase your fear of flying, _______?',o:['will it',"won't it",'does it','is it'],a:0,en:"won't → will it",ar:'will it'},
  {q:'Nobody knows what time we\'ll land, _______?',o:['do they',"don't they",'does he',"doesn't it"],a:0,en:'nobody → do they',ar:'do they'},
  {q:'Most airport _______ are 16,000 ft long.',o:['runways','velocities','windscreens','disasters'],a:0,en:'airport + long → runways',ar:'المدارج'},
  {q:'How do you measure the _______ of a moving object?',o:['velocity','runway','windscreen','disaster'],a:0,en:'moving → velocity',ar:'السرعة'},
  {q:'A flood is an example of a natural _______.',o:['disaster','velocity','precaution','instrument'],a:0,en:'flood → disaster',ar:'كارثة'},
  {q:'It\'s very dangerous to _______ any vehicle during a storm.',o:['navigate','fear','ensure','cross off'],a:0,en:'steer → navigate',ar:'تقود'},
  {q:'In the winter, the ice has to be removed from the _______ of the plane before it can take off.',o:['windscreen','runway','needle','panel'],a:0,en:'front glass → windscreen',ar:'الزجاج الأمامي'},
  {q:'Sara has always _______ being alone, so she gets nervous when her husband goes on business trips.',o:['feared','ensured','navigated','ignored'],a:0,en:'afraid → feared',ar:'خافت'},
  {q:'Nothing is _______ today: I lost my keys, spilled coffee, and was late to a meeting.',o:['going right','going wrong','crossing off','diving'],a:0,en:'bad day → nothing going right',ar:'يسير جيّداً'},
  {q:'Pilots must keep their passengers safe. → It\'s essential that they _______ track of weather changes before flying.',o:['keep','keeps','to keep','kept'],a:0,en:'that + base verb',ar:'keep'},
  {q:'Mary has never taken the bus at night. → It\'s better that she _______ by herself.',o:['not go','doesn\'t go','not goes','no go'],a:0,en:'that + not + base',ar:'not go'},
  {q:'Hal wants to learn more about the company that hired him. → It\'s critical that he _______ the meeting for new employees.',o:['attend','attends','to attend','attending'],a:0,en:'that + base verb',ar:'attend'},
  {q:'It wasn\'t easy _______ on the lesson with all the noise outside.',o:['concentrating','concentrate','to concentrating','concentrated'],a:0,en:'It wasn\'t easy + ‑ing',ar:'‑ing'},
  {q:'Martin kept _______ the teacher until he failed the test.',o:['ignoring','ignore','to ignore','ignored'],a:0,en:'keep + ‑ing',ar:'kept + ‑ing'},
  {q:'Thank you for _______ the trip; I had no time to do it myself.',o:['canceling','cancel','to cancel','canceled'],a:0,en:'preposition + ‑ing',ar:'for + ‑ing'},
  {q:'_______ kids to stay up late is an irresponsible thing to do.',o:['Allowing','Allow','Allowed','To allowing'],a:0,en:'subject → ‑ing',ar:'فاعل → ‑ing'},
  {q:'Main idea of "The Fast-Acting Command": _______',o:['The Air Mobility Command has numerous missions to perform.','The Air Mobility Command provides aid to disaster victims.','The Air Mobility Command was formed from two previous air commands.','The Air Mobility Command only refuels aircraft.'],a:0,en:'whole text → many missions',ar:'مهامّ عديدة'},
],
l3:[
  {q:'In addition to his _______ duties, Sean is also the soccer coach for our school.',o:['ordinary','defective','occupied','fertile'],a:0,en:'usual → ordinary',ar:'العادية'},
  {q:'Be very cautious! That fuel filter is _______ with gasoline.',o:['saturated','refined','made','condensed'],a:0,en:'full of liquid → saturated',ar:'مشبع'},
  {q:'If your monthly bills _______ the money you earn, you may have to withdraw from your savings.',o:['exceed','condense','rotate','discard'],a:0,en:'more than → exceed',ar:'تتجاوز'},
  {q:'She is a good leader because she was an enlisted soldier _______ becoming an officer.',o:['prior to','prior','previous','eventually'],a:0,en:'before → prior to',ar:'قبل'},
  {q:'The _______ of equality was discussed in my political science class today.',o:['principle','event','error','principal'],a:0,en:'idea/rule → principle',ar:'مبدأ'},
  {q:'Plants grow well in _______ ground.',o:['fertile','excessive','salty','saturated'],a:0,en:'grow well → fertile',ar:'خصبة'},
  {q:'In battle, soldiers must quickly _______ to changing conditions.',o:['adapt','return','adhere','dissolve'],a:0,en:'adjust → adapt',ar:'يتكيّفوا'},
  {q:'He forgot to put the cover on the fuel tank; as a result, some of the fuel _______.',o:['vaporized','multiplied','varied','condensed'],a:0,en:'open fuel → vaporized',ar:'تبخّر'},
  {q:'During a war, the military must guard _______ to prevent attacks on the water supply.',o:['reservoirs','universities','factories','wells only'],a:0,en:'water supply → reservoirs',ar:'خزّانات المياه'},
  {q:'The farmer had an _______ of wheat, which he sold at the market.',o:['excess','abbreviation','alloy','principle'],a:0,en:'extra → excess',ar:'فائض'},
  {q:'The force of _______ caused the apple to fall from the tree.',o:['gravity','friction','wear and tear','moisture'],a:0,en:'fall → gravity',ar:'الجاذبية'},
  {q:'Don\'t you think that one year in jail is an _______ punishment for failing to stop at a red light?',o:['excessive','academic','atmospheric','ordinary'],a:0,en:'too much → excessive',ar:'مفرطة'},
  {q:'He used soapy water to remove dirt and bugs from his car _______ so he could see while driving.',o:['windshield','tire','radio','reservoir'],a:0,en:'see while driving → windshield',ar:'الزجاج الأمامي'},
  {q:'Water will not _______ that paint; you have to use a special chemical.',o:['dissolve','discard','exceed','penetrate'],a:0,en:'remove paint → dissolve',ar:'يذيب'},
  {q:'There\'s a problem with the hydraulic system. Could you _______ it for me?',o:['look into','go over','forget about','discard'],a:0,en:'investigate → look into',ar:'تتحرّى'},
  {q:'I haven\'t watered the plants yet, but I will _______ get to it.',o:['eventually','especially','excessively','prior'],a:0,en:'later → eventually',ar:'في النهاية'},
  {q:'Those dark clouds mean that it _______ rain soon.',o:['is going to','going to','will to','goes to'],a:0,en:'evidence → is going to',ar:'is going to'},
  {q:'Capt Ivanova _______ later this afternoon.',o:['graduates','graduating','graduate','to graduate'],a:0,en:'schedule → simple present',ar:'مضارع بسيط'},
  {q:'The test _______ promptly at 1100. Please don\'t be late.',o:['will begin','will begun','beginning','will to begin'],a:0,en:'will + base',ar:'will begin'},
  {q:'The plane _______ tonight at 2200.',o:['is arriving','arriving','arrive','are arriving'],a:0,en:'arranged → is arriving',ar:'is arriving'},
  {q:'You _______ to the hot weather in Texas eventually.',o:['will adapt','adapting','adapted to','are adapt'],a:0,en:'prediction → will',ar:'will adapt'},
  {q:'Jan: "I had forgotten to take my coat." → She said (that) she _______ to take her coat.',o:['had forgotten','has forgotten','forgets','had forget'],a:0,en:'past perfect stays',ar:'had forgotten'},
  {q:'Abby: "Why had you stopped studying for the TOEFL?" → She asked me _______ studying for the TOEFL.',o:['why I had stopped','why had I stopped','why I have stopped','why did I stop'],a:0,en:'wh‑ + subject + had',ar:'why I had stopped'},
  {q:'Jeff: "Why had Joyce been complaining about the weather?" → He asked _______ about the weather.',o:['why Joyce had been complaining','why had Joyce been complaining','why Joyce has complained','why Joyce complaining'],a:0,en:'wh‑ + subject + had been',ar:'why Joyce had been'},
  {q:'Sue: "I had been visiting my cousins in Utah." → Sue said (that) she _______ her cousins in Utah.',o:['had been visiting','has been visiting','had visiting','was been visiting'],a:0,en:'stays had been ‑ing',ar:'had been visiting'},
  {q:'Sam: "Had the new library been built by the end of summer?" → He asked _______ by the end of summer.',o:['if the new library had been built','had the new library been built','if the new library has built','that the new library built'],a:0,en:'asked if + subject + had been V3',ar:'if … had been built'},
  {q:'I didn\'t plan _______ the speed limit.',o:['to exceed','exceeding','exceed','exceeded'],a:0,en:'plan + to',ar:'plan + to'},
  {q:'Will Hannah be able _______ to the new school?',o:['to adapt','adapting','adapt','adapted'],a:0,en:'be able + to',ar:'be able to'},
  {q:'It\'s against environmental regulations _______ oil in the river.',o:['to discard','discarding of','discard','discarded'],a:0,en:'It\'s … + to',ar:'to discard'},
  {q:'When does the next flight depart? — _______',o:['It leaves at 9 p.m.','It is leaving yesterday.','It will left at 9.','It leaving at 9.'],a:0,en:'schedule → simple present',ar:'تغادر 9 مساءً'},
],
l4:[
  {q:'Mark has trouble seeing at night; he doesn\'t have good night _______.',o:['vision','chart','gravity','manner'],a:0,en:'seeing → vision',ar:'رؤية'},
  {q:'It\'s not important to me where we go this weekend. I\'ll go _______ you want to go.',o:['anyplace','anything','anyone','no place'],a:0,en:'any location → anyplace',ar:'أيّ مكان'},
  {q:'The doctor _______ the sick trainee to the clinic so he wouldn\'t infect others.',o:['confined','saturated','refined','dismissed'],a:0,en:'keep in place → confined',ar:'حجز'},
  {q:'The poisonous snake used its sharp teeth to _______ a substance into its victim.',o:['inject','reflect','inhale','digest'],a:0,en:'put into body → inject',ar:'يحقن'},
  {q:'He can\'t sleep well nowadays because his work schedule is very _______.',o:['erratic','fixed','abundant','stable'],a:0,en:'irregular → erratic',ar:'متقلّب'},
  {q:'Experts say that listening to classical music while eating is good for your _______.',o:['digestion','promotion','corrosion','vision'],a:0,en:'eating → digestion',ar:'الهضم'},
  {q:'Animal communication is less complex than _______ language.',o:['human','horizontal','subordinate','typical'],a:0,en:'people → human',ar:'البشرية'},
  {q:'The saying "Don\'t worry, be happy!" means you must have _______ that everything will be okay.',o:['faith','doubts','authority','vision'],a:0,en:'trust → faith',ar:'إيمان'},
  {q:'The airport installed an _______ machine to detect illegal devices in baggage.',o:['x-ray','oxygen','carbon dioxide','intestinal'],a:0,en:'see inside bags → x-ray',ar:'أشعّة سينية'},
  {q:'The eye doctor gave her a _______ test by asking her to read letters that got smaller.',o:['vision','hearing','taste','digestion'],a:0,en:'eye → vision',ar:'نظر'},
  {q:'Symptoms of _______ flu include stomachache, fever, and headache.',o:['intestinal','innocent','inflexible','erratic'],a:0,en:'stomach → intestinal',ar:'معوية'},
  {q:'Coffee trees grow well in Hawaii\'s warm, _______ climate.',o:['mild','erratic','freezing','typical of'],a:0,en:'warm gentle → mild',ar:'معتدل'},
  {q:'All the chairs were taken. There was _______ to sit, so we stood.',o:['no place','anyplace','everywhere','someplace'],a:0,en:'none → no place',ar:'لا مكان'},
  {q:'Due to the power failure, the commander authorized early _______ for all personnel.',o:['dismissal','discharge','discussion','recovery'],a:0,en:'let go early → dismissal',ar:'صرف'},
  {q:'Changes in the price of oil cause the price of gasoline to _______.',o:['fluctuate','dissolve','flash','digest'],a:0,en:'go up and down → fluctuate',ar:'يتذبذب'},
  {q:'It is the responsibility of armed forces to _______ security from outside threats.',o:['assure','recover','dismiss','inject'],a:0,en:'guarantee → assure',ar:'تضمن'},
  {q:'This paper towel is very _______ because it picked up all the spilled water.',o:['absorbent','absorbed','absorb','absorbing of'],a:0,en:'soaks up → absorbent',ar:'ماصّ'},
  {q:'These two reports are not the same; their totals _______ quite a bit.',o:['differ','different','difference','differing'],a:0,en:'verb needed → differ',ar:'تختلف'},
  {q:'It\'s not always good to be _______ on machines to get work done.',o:['reliant','rely','reliance','relying'],a:0,en:'be + adjective → reliant',ar:'معتمداً'},
  {q:'I can\'t _______ loud music; it gives me a big headache.',o:['tolerate','tolerant','tolerance','tolerating'],a:0,en:"can't + verb",ar:'أتحمّل'},
  {q:'Sgt Thompson doesn\'t know exactly when he\'ll leave; that will _______ on his orders.',o:['depend','dependent','dependence','depending'],a:0,en:'will + verb',ar:'يعتمد'},
  {q:'My rain jacket is water _______; if it rains, I won\'t get wet.',o:['resistant','resist','resistance','resisting'],a:0,en:'water resistant',ar:'مقاوم'},
  {q:'Jason got a 90 on the test; it was a _______ surprise.',o:['pleasant','pleased','please','pleasure'],a:0,en:'adjective → pleasant',ar:'سارّة'},
  {q:'Allan _______ we go to dinner before the show.',o:['insisted','insistent','insistence','insisting'],a:0,en:'past verb → insisted',ar:'أصرّ'},
  {q:'You didn\'t say _______ to _______, did you?',o:['anything / anyone','something / anyplace','nothing / anybody','something / no one'],a:0,en:"didn't + any‑",ar:'نفي + any'},
  {q:'I found out from _______ that the soccer game had been cancelled.',o:['somebody','anybody','something','no place'],a:0,en:'positive → somebody',ar:'شخص ما'},
  {q:'Alice didn\'t go _______ this weekend because she didn\'t have any money.',o:['anywhere','nowhere','somewhere','no place'],a:0,en:"didn't + anywhere",ar:'أيّ مكان'},
  {q:'David wants to go _______ warm this winter to relax a few days.',o:['someplace','no place','something','anything'],a:0,en:'positive place → someplace',ar:'مكان ما'},
  {q:'Did you notice anyone exit the building? — Yes, I saw a student _______ the building at around 5 p.m.',o:['exit','to exit','exited','exits'],a:0,en:'see + object + base verb',ar:'مصدر'},
  {q:'I can smell the cookies _______.',o:['baking','bake','to bake','baked'],a:0,en:'smell + object + ‑ing',ar:'‑ing'},
  {q:'The dentist observed the student _______ the patient\'s teeth.',o:['clean','to clean','cleans','cleaned'],a:0,en:'observe + object + base',ar:'مصدر'},
  {q:'Did you notice that guy _______ to himself in the mirror?',o:['talking','talks','to talk','talked'],a:0,en:'notice + object + ‑ing',ar:'‑ing'},
  {q:'Martha heard her son _______ as the nurse gave him a shot.',o:['crying','cries','to cry','cried'],a:0,en:'hear + object + ‑ing',ar:'يبكي'},
  {q:'I like to sleep late and listen to the birds _______.',o:['sing','to sing','sang','sings'],a:0,en:'listen to + object + base',ar:'مصدر'},
],
};

// ═══════════════════════════════════════
// REVIEW — الدرس 5 (Review) + أسئلة الواجبات (Homework)
// ═══════════════════════════════════════
const REVIEW=[
  {q:'The _______ of the Nile River is not in Egypt.',o:['concrete','origin','bronze'],a:1,en:'starting point → origin',ar:'منبع',tr:'منبع النيل ليس في مصر.'},
  {q:'They will _______ a new bridge downtown.',o:['erect','vary','actually'],a:0,en:'build → erect',ar:'يشيّدون',tr:'سيشيّدون جسراً جديداً.'},
  {q:'Copper and tin are mixed to make _______, a useful alloy for making tools.',o:['concrete','bronze','origin'],a:1,en:'copper + tin → bronze',ar:'البرونز',tr:'النحاس والقصدير يكوّنان البرونز.'},
  {q:'Frozen snow will liquefy if the temperature increases. (liquefy = ?)',o:['remain','melt','solidify'],a:1,en:'liquefy → melt',ar:'يذوب'},
  {q:'This week\'s book quiz was pretty easy. (pretty = ?)',o:['extremely','relatively','excessively'],a:1,en:'pretty → relatively',ar:'نسبياً'},
  {q:'Gold and silver are found in an unmixed state in the ground. (unmixed = ?)',o:['pure','actual','fixed'],a:0,en:'unmixed → pure',ar:'نقي'},
  {q:'It\'s important that pilots stay informed about the current weather. (stay informed = ?)',o:['cross-check','keep track of','ignore'],a:1,en:'stay informed → keep track of',ar:'يتابعوا'},
  {q:'The road to the river is not smooth. (not smooth = ?)',o:['precise','bumpy','stable'],a:1,en:'not smooth → bumpy',ar:'وعر'},
  {q:'I felt the flu shot _______ the muscle of my arm.',o:['penetrate','penetrated','penetrates'],a:0,en:'feel + object + base',ar:'يخترق'},
  {q:'I smelled the chicken _______ in the oven.',o:['cooks','cooking','cooked'],a:1,en:'smell + object + ‑ing',ar:'يُطهى'},
  {q:'My mom heard the children _______ outside.',o:['have played','playing','plays'],a:1,en:'hear + object + ‑ing',ar:'يلعبون'},
  {q:'We watched the mechanics _______ the plane\'s landing gear.',o:['repair','repaired','repairs'],a:0,en:'watch + object + base',ar:'يصلحون'},
  {q:'Joe will _______ Mark on the team.',o:['assistant','assist','assistance'],a:1,en:'will + verb',ar:'يساعد'},
  {q:'This message is _______!',o:['urge','urgent','urgently'],a:1,en:'is + adjective',ar:'عاجلة'},
  {q:'Carefully _______ how the sergeant cleans his weapon.',o:['observant','observe','observing'],a:1,en:'imperative → observe',ar:'لاحظ'},
  {q:'I\'m _______ about asking for a pay raise.',o:['hesitate','hesitant','hesitation'],a:1,en:'am + adjective',ar:'متردّد'},
  {q:'Do you _______ lazy people?',o:['tolerant','tolerate','tolerance'],a:1,en:'do + verb',ar:'تتحمّل'},
  {q:'The _______ indicated that the fuel tank was almost empty.',o:['compass','needle','flap'],a:1,en:'gauge pointer → needle',ar:'المؤشّر'},
  {q:'I\'ve _______ your phone number. Could you give it to me again?',o:['cross-checked','lost track of','kept track of'],a:1,en:'forgot → lost track of',ar:'أضعت'},
  {q:'Losing her job was a complete _______ for Kelly and her family.',o:['precaution','disaster','maneuver'],a:1,en:'very bad → disaster',ar:'كارثة'},
  {q:'Mr. Jones asked his secretary to _______ his phone messages while he was gone.',o:['propel','keep track of','dive'],a:1,en:'record → keep track of',ar:'تتابع'},
  {q:'Cecilia is taking a very important test tomorrow. → It\'s essential that she _______.',o:['studies','study','studied'],a:1,en:'that + base verb',ar:'study'},
  {q:'The plane\'s flap doesn\'t seem to be working. → It\'s urgent that the plane _______ flown.',o:['not be','isn\'t','not is'],a:0,en:'that + not be',ar:'not be'},
  {q:'When I was in the military, I traveled to many countries. → _______, I traveled to many countries.',o:['When in the military','When was in the military','When being military I'],a:0,en:'reduce: drop I was',ar:'When in the military'},
  {q:'Ever since he cut his hair, Joe feels cooler. → Ever since _______ his hair, Joe feels cooler.',o:['cutting','cut','he cutting'],a:0,en:'since + ‑ing',ar:'since cutting'},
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
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 1 — المباني',w:[
    {e:'architect',a:'مهندس معماري',em:'📐'},{e:'concrete',a:'خرسانة',em:'🏗️'},{e:'mineral',a:'معدن',em:'💎'},
    {e:'abundant',a:'وفير',em:'🌾'},{e:'extensive',a:'واسع',em:'🗺️'},{e:'solidify',a:'يتصلّب',em:'🧊'},
    {e:'construct',a:'يبني',em:'🏗️'},{e:'various',a:'متنوّع',em:'🎨'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 2 — الطائرات',w:[
    {e:'aircraft',a:'طائرة',em:'✈️'},{e:'cockpit',a:'قمرة القيادة',em:'🧑‍✈️'},{e:'fuselage',a:'جسم الطائرة',em:'🛬'},
    {e:'propeller',a:'مروحة',em:'🌀'},{e:'velocity',a:'سرعة',em:'💨'},{e:'precaution',a:'احتياط',em:'⚠️'},
    {e:'navigate',a:'يوجّه',em:'🗺️'},{e:'disaster',a:'كارثة',em:'🌪️'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 3 — الأرض',w:[
    {e:'environment',a:'البيئة',em:'🌳'},{e:'gravity',a:'الجاذبية',em:'🍎'},{e:'moisture',a:'رطوبة',em:'💦'},
    {e:'reservoir',a:'خزّان',em:'🏞️'},{e:'precipitation',a:'هطول',em:'🌧️'},{e:'fertile',a:'خصب',em:'🌾'},
    {e:'eventually',a:'في النهاية',em:'🏁'},{e:'dissolve',a:'يذيب',em:'🧂'},
  ]},
  {t:'<svg class="svgico" aria-hidden="true"><use href="#icon-book"></use></svg> Lesson 4 — المستشفى العائم',w:[
    {e:'surgeon',a:'جرّاح',em:'🧑‍⚕️'},{e:'digestion',a:'هضم',em:'🍽️'},{e:'intestine',a:'أمعاء',em:'🌀'},
    {e:'recovery',a:'تعافٍ',em:'💚'},{e:'disease',a:'مرض',em:'🦠'},{e:'erratic',a:'متقلّب',em:'〽️'},
    {e:'fluctuate',a:'يتذبذب',em:'📉'},{e:'typical',a:'نموذجي',em:'📌'},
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
