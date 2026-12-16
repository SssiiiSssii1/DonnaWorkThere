/* ============================================================================
   Egypt Tech Companies Intelligence Platform — dataset
   ----------------------------------------------------------------------------
   All numbers on the page come from one source: the private Facebook group
   "Don't work there (Tech ONLY)". The published sample is 621 posts and
   1,967 comments collected between 8 Feb 2025 and 15 Dec 2026.

   This file is data only. Nothing here depends on the DOM. Update the numbers
   here and the page re-renders; all behaviour lives in app.js.

   companies      one entry per mentioned company. `posts` is the number of
                  distinct posts that mention it. Optional fields: comments,
                  dims (topic hits in comments), recency, conf, note.
                  Companies under 5 mentions intentionally carry `posts` only.
   arabicNames    Arabic display name for each company.
   searchAliases  other spellings people type, used by the search.
   dimLabels      Arabic labels for the five topic dimensions.
   quarters       economic-mention share per quarter. `thin` marks quarters
                  with fewer than 100 posts (shown hatched, not as a trend).
   postThemes, interview, roles
                  topic counts plus the base n used for percentages.
   ============================================================================ */

window.APP_DATA = {
  companies: [
 {name:"Wuzzuf", posts:13, comments:76, conf:"weak", confLabel:"غير كافية للاتجاه",
  note:"دي منصة توظيف، فأغلب الذكر عن استخدام المنصة مش تجربة شغل جواها.",
  dims:{compensation:6,workLifeBalance:4,growth:4,environment:1,management:1},
  recency:{last6m:4,"6to12m":6,older:3}},
 {name:"Google", posts:12, comments:26, conf:"weak", confLabel:"غير كافية للاتجاه",
  note:"الذكر أغلبه أسئلة وكلام عام على الأرجح، ومشاعر كومنتاتها مش معروضة لأن تصنيف المشاعر بالكلمات غير قابل للنشر.",
  dims:{management:1,growth:1},
  recency:{last6m:6,"6to12m":4,older:1}},
 {name:"VOIS", posts:9, comments:35, conf:"weak", confLabel:"غير كافية للاتجاه",
  note:"من أكتر الشركات ذكرًا في العينة حسب التصنيف، ومشاعر كومنتاتها مش معروضة لأن تصنيف المشاعر بالكلمات غير قابل للنشر.",
  dims:{compensation:2,workLifeBalance:1},
  recency:{last6m:2,"6to12m":5,older:2}},
 {name:"Talabat", posts:7, comments:8, conf:"weak", confLabel:"غير كافية للاتجاه",
  note:"كومنتات قليلة جدًا، فالصورة ناقصة مهما بدت واضحة.",
  dims:{growth:1},
  recency:{last6m:3,"6to12m":3,older:1}},
 {name:"Vodafone", posts:6, comments:20, conf:"weak", confLabel:"غير كافية للاتجاه",
  note:"مفيش أبعاد فرعية ظهرت في الكومنتات لحد دلوقتي.",
  dims:{},
  recency:{last6m:1,"6to12m":2,older:3}},
 {name:"Etisalat", posts:6, conf:"weak", confLabel:"غير كافية للاتجاه",
  note:"6 مرات ذكر بعد إضافة الذكر بالعربي («اتصالات») — لسه أقل بكتير من عتبة الاتجاه، وتفصيلة الكومنتات والأبعاد مش متاحة هنا."},
 {name:"Noon", posts:5, comments:22, conf:"weak", confLabel:"غير كافية للاتجاه",
  note:"5 مرات ذكر بس — لسه أقل بكتير من اللي يسمح باتجاه أو حكم.",
  dims:{compensation:2,workLifeBalance:1},
  recency:{last6m:2,"6to12m":2,older:1}},
 {name:"PwC", posts:4},
 {name:"NIX", posts:4},
 {name:"Oracle", posts:3},
 {name:"Microsoft", posts:3},
 {name:"CIB", posts:3},
 {name:"IBM", posts:3},
 {name:"THIQAH", posts:3},
 {name:"Siemens", posts:3},
 {name:"Advansys", posts:3},
 {name:"Banque Misr", posts:3},
 {name:"HP", posts:3},
 {name:"WE", posts:3},
 {name:"Instabug", posts:3},
 {name:"Capgemini", posts:2},
 {name:"Halan", posts:2},
 {name:"SAP", posts:2},
 {name:"Deloitte", posts:2},
 {name:"Paymob", posts:2},
 {name:"EPL House", posts:2},
 {name:"Amazon", posts:2},
 {name:"Cyshield", posts:2},
 {name:"ISchool", posts:2},
 {name:"Flaketech", posts:2},
 {name:"Kony", posts:2},
 {name:"Egabi FSI", posts:1},
 {name:"Digital Hub", posts:1},
 {name:"Ericsson", posts:1},
 {name:"SWVL", posts:1},
 {name:"Teleperformance", posts:1},
 {name:"Fawry", posts:1},
 {name:"Fixed Solutions", posts:1},
 {name:"Vezeeta", posts:1},
 {name:"Careem", posts:1},
 {name:"Preply", posts:1},
 {name:"Uber", posts:1},
 {name:"Giza Systems", posts:1},
 {name:"Valeo", posts:1},
 {name:"Otlob", posts:1},
 {name:"QNB", posts:1},
 {name:"ITS", posts:1},
 {name:"Samsung", posts:1},
 {name:"Huawei", posts:1},
 {name:"Tqnia", posts:1},
 {name:"EIM", posts:1},
 {name:"ABG", posts:1},
 {name:"Orion Digital Solutions", posts:1},
 {name:"Classera", posts:1},
 {name:"Grand Minds Technology", posts:1},
 {name:"Agility", posts:1},
 {name:"BVS", posts:1},
 {name:"STC Bank", posts:1},
 {name:"Suiiz App", posts:1},
 {name:"Innovation Team", posts:1},
 {name:"Tailorline", posts:1},
 {name:"Route", posts:1},
 {name:"EVA Pharma", posts:1},
 {name:"EVA Cosmetics", posts:1},
 {name:"Boutiqaat", posts:1},
 {name:"SwiftAct", posts:1},
 {name:"Megamind IT Solutions", posts:1},
 {name:"Rasan", posts:1},
 {name:"Triangle Z", posts:1},
 {name:"Prime Source", posts:1},
 {name:"Digital Defense Group", posts:1},
 {name:"Bayzat", posts:1},
 {name:"Flairs Tech", posts:1},
 {name:"ZAmerican English", posts:1},
 {name:"Innovers", posts:1},
 {name:"Vertex", posts:1},
 {name:"Appgain.io", posts:1},
 {name:"Orderking", posts:1},
 {name:"Tempo", posts:1},
 {name:"Cellula Technologies", posts:1},
 {name:"Technoraft", posts:1},
 {name:"Itech Pro", posts:1},
 {name:"Elaraby Group", posts:1},
 {name:"Talaat Moustafa", posts:1},
 {name:"NTG Egypt", posts:1},
 {name:"B-Yond Digital Technologies", posts:1},
 {name:"A1softech", posts:1},
 {name:"Tech Pioneers Hub", posts:1},
 {name:"Xerox", posts:1}
],

  arabicNames: {
 "Wuzzuf":"وظف","Google":"جوجل","VOIS":"فويس","Talabat":"طلبات","Vodafone":"فودافون",
 "Etisalat":"اتصالات","Noon":"نون","PwC":"بي دبليو سي","NIX":"نيكس","Oracle":"أوراكل",
 "Microsoft":"مايكروسوفت","CIB":"البنك التجاري الدولي","IBM":"آي بي إم","THIQAH":"ثقة",
 "Siemens":"سيمنز","Advansys":"أدفانسيس","Banque Misr":"بنك مصر","HP":"إتش بي",
 "WE":"وي","Instabug":"انستابج","Capgemini":"كابجيميني","Halan":"حالا","SAP":"ساب",
 "Deloitte":"ديلويت","Paymob":"باي موب","EPL House":"إي بي إل هاوس","Amazon":"أمازون",
 "Cyshield":"ساي شيلد","ISchool":"آي سكول","Flaketech":"فليك تك","Kony":"كوني",
 "Egabi FSI":"إيجابي إف إس آي","Digital Hub":"ديجيتال هب","Ericsson":"إريكسون",
 "SWVL":"سويفل","Teleperformance":"تيلي بيرفورمانس","Fawry":"فوري",
 "Fixed Solutions":"فيكسد سوليوشنز","Vezeeta":"فيزيتا","Careem":"كريم","Preply":"بريبلي",
 "Uber":"أوبر","Giza Systems":"جيزة سيستمز","Valeo":"فاليو","Otlob":"اطلب",
 "QNB":"بنك قطر الوطني","ITS":"آي تي إس","Samsung":"سامسونج","Huawei":"هواوي",
 "Tqnia":"تقنية","EIM":"إي آي إم","ABG":"إيه بي جي",
 "Orion Digital Solutions":"أوريون ديجيتال سوليوشنز","Classera":"كلاسيرا",
 "Grand Minds Technology":"جراند مايندز تكنولوجي","Agility":"أجيليتي","BVS":"بي في إس",
 "STC Bank":"بنك إس تي سي","Suiiz App":"سويز","Innovation Team":"إنوفيشن تيم",
 "Tailorline":"تيلورلاين","Route":"روت","EVA Pharma":"إيفا فارما",
 "EVA Cosmetics":"إيفا كوزمتيكس","Boutiqaat":"بوتيقات","SwiftAct":"سويفت أكت",
 "Megamind IT Solutions":"ميجا مايند آي تي سوليوشنز","Rasan":"رسن",
 "Triangle Z":"تراينجل زد","Prime Source":"برايم سورس",
 "Digital Defense Group":"ديجيتال ديفينس جروب","Bayzat":"بيزات","Flairs Tech":"فليرز تك",
 "ZAmerican English":"زد أمريكان إنجليش","Innovers":"إنوفرز","Vertex":"فيرتكس",
 "Appgain.io":"آب جين","Orderking":"أوردر كينج","Tempo":"تيمبو",
 "Cellula Technologies":"سيلولا تكنولوجيز","Technoraft":"تكنورافت","Itech Pro":"آي تك برو",
 "Elaraby Group":"مجموعة العربي","Talaat Moustafa":"طلعت مصطفى","NTG Egypt":"إن تي جي مصر",
 "B-Yond Digital Technologies":"بي يوند ديجيتال تكنولوجيز","A1softech":"إيه ون سوفتك",
 "Tech Pioneers Hub":"تك بايونيرز هب","Xerox":"زيروكس"
},

  searchAliases: {
 "Wuzzuf":["وظف دوت كوم"],"Google":["غوغل"],"VOIS":["فويز"],
 "Vodafone":["فودافون مصر"],"Etisalat":["اتصالات مصر","إتصالات"],"PwC":["برايس ووترهاوس كوبرز"],
 "CIB":["سي آي بي"],"WE":["المصرية للاتصالات"],"Instabug":["إنستابج","انستابغ","إنستابغ"],
 "SAP":["إس إيه بي"],"Paymob":["بايموب"],"Amazon":["امازون مصر"],
 "Giza Systems":["الجيزة للأنظمة"],"Otlob":["أطلب"],"QNB":["كيو إن بي"],
 "STC Bank":["إس تي سي بنك"],"Elaraby Group":["العربي جروب","العربي"],
 "Talaat Moustafa":["مجموعة طلعت مصطفى"],"Appgain.io":["آبجين"]
},

  dimLabels: {growth:"نمو وتعلم",compensation:"مرتب ومقابل",workLifeBalance:"توازن شغل وحياة",
  environment:"بيئة وثقافة",management:"إدارة"},

  quarters: [
 {q:"2025-Q1",posts:72,comments:378,econ:9,pct:12.5,thin:true,detail:"تسريح 2 · هجرة/ريموت دولار 3 · فريلانس 2 · عملة 2"},
 {q:"2025-Q2",posts:113,comments:502,econ:12,pct:10.6,thin:false,detail:"تسريح 6 · هجرة/ريموت دولار 4 · فريلانس 2 · عملة 1"},
 {q:"2025-Q3",posts:60,comments:107,econ:8,pct:13.3,thin:true,detail:"تسريح 3 · هجرة/ريموت دولار 3 · فريلانس 1 · عملة 1"},
 {q:"2025-Q4",posts:26,comments:90,econ:2,pct:7.7,thin:true,detail:"تسريح 1 · هجرة/ريموت دولار 1"},
 {q:"2026-Q1",posts:67,comments:191,econ:9,pct:13.4,thin:true,detail:"تسريح 5 · عملة 3 · هجرة/ريموت دولار 2 · فريلانس 1"},
 {q:"2026-Q2",posts:90,comments:219,econ:11,pct:12.2,thin:true,detail:"تسريح 7 · هجرة/ريموت دولار 2 · فريلانس 2 · غلاء 1"},
 {q:"2026-Q3",posts:145,comments:334,econ:21,pct:14.5,thin:false,detail:"هجرة/ريموت دولار 8 · تسريح 7 · فريلانس 5 · عملة 3"},
 {q:"2026-Q4",posts:48,comments:146,econ:3,pct:6.2,thin:true,detail:"تسريح 3"}
],

  postThemes: [
 ["تعلم ونمو",121],["مرتب ومقابل",107],["CV وبورتفوليو",93],["تدريب Internship",81],
 ["انترفيو وGhosting",74],["ريموت وهايبرد",33],["بيئة وثقافة",29],["Referral",28],
 ["إدارة",28],["تسريح وأمان وظيفي",24],["عقود وتأمينات",17],["ضغط وشغل إضافي",5],["تحذيرات",4]
],

  interview: [
 ["مرحلة HR",26],["مرحلة Offer",25],["رفض",10],["Task / Assessment",7],["انتظار ومواعيد",4]
],

  roles: [
 ["Data / AI",79],["Junior",66],["Backend",57],["Senior",48],["Frontend",44],
 ["Mobile",35],["Full-stack",29],["DevOps / Cloud",19],["QA",18],["Product / Design",16]
]
};
