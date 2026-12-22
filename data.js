/* Masar — data: real monuments, real coordinates (OpenStreetMap), bilingual stories, UI strings.
   No build step. Everything here is loaded by app.js as window.MASAR. */
(function () {
  "use strict";

  var P = [
    {
      id: "bab-futuh", cat: "gate", ll: [30.05548, 31.26335],
      n: { en: "Bab al-Futuh", ar: "باب الفتوح" },
      s: {
        en: "The northern gate of the Fatimid walls, raised in 1087 by the Armenian architects Badr al-Jamali brought to Cairo. The two round towers and the iron-plated door are original, and the gate opened onto the road out to the desert.",
        ar: "الباب الشمالي لسور القاهرة الفاطمية، بناه مهندسو بدر الجمالي الأرمن سنة ١٠٨٧. البرجان المستديران والباب المكسو بالحديد من الأصل، وكان الباب يفتح على الطريق الخارج إلى الصحراء."
      }
    },
    {
      id: "bab-nasr", cat: "gate", ll: [30.05421, 31.26503],
      n: { en: "Bab al-Nasr", ar: "باب النصر" },
      s: {
        en: "The Gate of Victory, built in 1087 a few steps from Bab al-Futuh. Its square towers are cut with arrow slits, and a stone lion's head taken from an older temple was set into the wall.",
        ar: "باب النصر، بني سنة ١٠٨٧ على بعد خطوات من باب الفتوح. برجاه المربعان مثقوبان بمزاغل السهام، ورأس أسد حجري مأخوذ من معبد أقدم رُكّب في السور."
      }
    },
    {
      id: "hakim", cat: "mosque", ll: [30.05451, 31.26434],
      n: { en: "Al-Hakim Mosque", ar: "جامع الحاكم بأمر الله" },
      s: {
        en: "Begun by the Fatimid caliph al-Hakim in 990 and finished by his successors, this is one of the largest mosques in Cairo. Its two great minarets were rebuilt in the 1980s after the building had stood as a ruin for centuries.",
        ar: "بدأه الخليفة الفاطمي الحاكم بأمر الله سنة ٩٩٠ وأتمّه من جاء بعده، وهو من أكبر جوامع القاهرة. أعيد بناء مئذنتيه الكبيرتين في الثمانينيات بعد قرون من الخراب."
      }
    },
    {
      id: "wikala-qaitbay", cat: "khan", ll: [30.05412, 31.26453],
      n: { en: "Wikala of Qaitbay", ar: "وكالة قايتباي" },
      s: {
        en: "A merchant caravanserai of 1481: five floors of storerooms above shops, wrapped around a courtyard. Traders slept over their goods and the wakala took a share of every sale.",
        ar: "وكالة تجار من سنة ١٤٨١: خمسة أدوار من المخازن فوق الحوانيت حول صحن. كان التجار ينامون فوق بضائعهم، وتأخذ الوكالة نصيبًا من كل بيع."
      }
    },
    {
      id: "suhaymi", cat: "house", ll: [30.05236, 31.26247],
      n: { en: "Bayt al-Suhaymi", ar: "بيت السحيمي" },
      s: {
        en: "A 17th-century merchant's house with a carved wooden courtyard, mashrabiya screens and a qa'a for guests. Restored and open, it shows how a rich Cairene family lived and kept cool.",
        ar: "بيت تاجر من القرن السابع عشر بصحن خشبي محفور ومشربيات وقاعة للضيوف. مرموم ومفتوح للزيارة، ويبيّن كيف عاشت أسرة قاهرية غنية وكيف كانت تتقي الحرارة."
      }
    },
    {
      id: "aqmar", cat: "mosque", ll: [30.05156, 31.26202],
      n: { en: "Al-Aqmar Mosque", ar: "الجامع الأقمر" },
      s: {
        en: "Built in 1125, the first mosque in Cairo whose facade follows the line of the street instead of sitting behind a courtyard. Its stone carving carries a lamp, a sun disc and the names of the Prophet's family.",
        ar: "بني سنة ١١٢٥، وهو أول جامع في القاهرة تتبع واجهته خط الشارع بدل أن تتوارى خلف صحن. في حجارته قنديل وقرص شمس وأسماء آل البيت."
      }
    },
    {
      id: "qalawun", cat: "madrasa", ll: [30.04946, 31.26076],
      n: { en: "Qalawun Complex", ar: "مجموعة قلاوون" },
      s: {
        en: "Sultan Qalawun's foundation of 1285: a hospital, a madrasa and his own mausoleum, under one of the finest domes in Cairo. The hospital was said to treat anyone who came, free, for centuries.",
        ar: "منشأة السلطان قلاوون سنة ١٢٨٥: بيمارستان ومدرسة وضريحه، تحت واحدة من أجمل قباب القاهرة. يقال إن البيمارستان ظل يعالج من يقصده بالمجان قرونًا."
      }
    },
    {
      id: "khan", cat: "bazaar", ll: [30.04805, 31.26122], ticket: { egp: 0 },
      n: { en: "Khan el-Khalili", ar: "خان الخليلي" },
      s: {
        en: "A Mamluk caravanserai of 1382 that swallowed the streets around it and became the bazaar of the city. Copper, spice and lanterns, the Café Fishawy at the heart of it, and lanes still laid out on the old wakala plan.",
        ar: "وكالة مملوكية من سنة ١٣٨٢ ابتلعت الشوارع حولها فصارت بازار القاهرة: نحاس وتوابل وفوانيس، وفي قلبها قهوة الفيشاوي، وحواريها ما زالت على تخطيط الوكالة القديم."
      }
    },
    {
      id: "hussein", cat: "mosque", ll: [30.04786, 31.26322],
      n: { en: "Al-Hussein Mosque", ar: "مسجد الحسين" },
      s: {
        en: "A 19th-century mosque on the site of a Fatimid shrine, a minute from the bazaar. The relics kept here are venerated by Sunnis and Shia alike, and the square outside is the heart of the district after dark.",
        ar: "مسجد من القرن التاسع عشر على موقع مشهد فاطمي، على بعد دقيقة من البازار. ما فيه من آثار يوقّرها السنة والشيعة، والميدان أمامه قلب الحي بعد المغرب."
      }
    },
    {
      id: "azhar", cat: "mosque", ll: [30.04575, 31.26268],
      n: { en: "Al-Azhar Mosque", ar: "الجامع الأزهر" },
      s: {
        en: "Founded in 970 by the Fatimids, the oldest university in continuous use anywhere. Five minarets from five different centuries stand along its facade, each one a different hand.",
        ar: "أسسه الفاطميون سنة ٩٧٠، وهو أقدم جامعة ما زالت تعمل في العالم. على واجهته خمس مآذن من خمسة قرون مختلفة، كل واحدة بيد مختلفة."
      }
    },
    {
      id: "ghuri", cat: "khan", ll: [30.04566, 31.26087],
      n: { en: "Wekalet al-Ghuri", ar: "وكالة الغوري" },
      s: {
        en: "Sultan al-Ghuri's market building of 1505, with a covered courtyard where textile merchants worked under daylight from the roof. Next door stands his sabil-kuttab: a fountain below, a school above.",
        ar: "مبنى تجاري للسلطان الغوري من سنة ١٥٠٥، بصحن مسقوف كان تجار الأقمشة يعملون فيه على ضوء السطوح. وبجانبه سبيله وكتّابه: سبيل في الأسفل ومدرسة في الأعلى."
      }
    },
    {
      id: "muayyad", cat: "mosque", ll: [30.04338, 31.25744],
      n: { en: "Mosque of Sultan al-Mu'ayyad", ar: "مسجد السلطان المؤيد" },
      s: {
        en: "Built in 1421 on the site of the Fatimid prison, pressed right against Bab Zuweila. Its bronze doors and marble facing are among the best work of the Mamluk age.",
        ar: "بني سنة ١٤٢١ على موقع سجن فاطمي، ملاصقًا لباب زويلة. أبوابه النحاسية وكسوته الرخامية من أفضل ما أنتجه عصر المماليك."
      }
    },
    {
      id: "bab-zuweila", cat: "gate", ll: [30.04282, 31.25794], ticket: { egp: 100 },
      n: { en: "Bab Zuweila", ar: "باب زويلة" },
      s: {
        en: "The southern gate of the Fatimid wall, from 1092, with two minarets rising behind it. The heads of rebels were once shown here; today you climb the towers for the best view of the old city.",
        ar: "الباب الجنوبي لسور القاهرة الفاطمية من سنة ١٠٩٢، وخلفه مئذنتان. كانت رؤوس الثائرين تُعرض هنا، واليوم تصعد البرجين لأجمل منظر للمدينة القديمة."
      }
    },
    {
      id: "talai", cat: "mosque", ll: [30.04231, 31.25820],
      n: { en: "Al-Salih Tala'i Mosque", ar: "مسجد الصالح طلائع" },
      s: {
        en: "Built in 1160 by the last Fatimid vizier, and hung above the street on a row of shops whose rent paid for the building. It was the first mosque in Cairo with a projecting entrance portico.",
        ar: "بناه آخر وزراء الفاطميين سنة ١١٦٠، معلّقًا فوق الشارع على صف من الحوانيت كان ريعها ينفق على المسجد. وهو أول جامع في القاهرة بمدخل بارز."
      }
    },
    {
      id: "tentmakers", cat: "bazaar", ll: [30.04218, 31.25774],
      n: { en: "Street of the Tentmakers", ar: "شارع الخيامية" },
      s: {
        en: "A covered lane where khayamiya are still cut and stitched by hand: heavy appliqué tents, wall hangings and cushions in geometric colour. The craft has been in these workshops for centuries.",
        ar: "حارة مسقوفة ما زال الخيّامون يقصّون فيها ويخيطون بأيديهم: خيام وأغطية جدران ووسائد بزخارف هندسية ملوّنة. الصنعة في هذه الورش من قرون."
      }
    },
    {
      id: "sultan-hassan", cat: "madrasa", ll: [30.03240, 31.25624], ticket: { egp: 220, note: { en: "combined ticket with Al-Rifa'i", ar: "تذكرة مشتركة مع الرفاعي" } },
      n: { en: "Sultan Hassan Mosque", ar: "مسجد السلطان حسن" },
      s: {
        en: "A vast Mamluk madrasa of 1363 with four iwans, one for each school of law. Its stone vaults and the tall portal set the standard for Cairene building for a century after.",
        ar: "مدرسة مملوكية ضخمة سنة ١٣٦٣ بأربعة إيوانات، واحد لكل مذهب. عقوده الحجرية ومدخله العالي صارا مقياسًا لعمارة القاهرة بعدها بقرن."
      }
    },
    {
      id: "rifai", cat: "mosque", ll: [30.03284, 31.25710],
      n: { en: "Al-Rifa'i Mosque", ar: "مسجد الرفاعي" },
      s: {
        en: "Built between 1869 and 1911 for the royal family, directly facing Sultan Hassan and deliberately in the old Mamluk manner. Kings and queens of Egypt are buried inside.",
        ar: "بني بين ١٨٦٩ و١٩١١ للأسرة المالكة، مقابل السلطان حسن تمامًا، وعلى الطراز المملوكي عن قصد. فيه قبور ملوك مصر وملكاتها."
      }
    },
    {
      id: "citadel", cat: "fortress", ll: [30.02930, 31.26158], ticket: { egp: 550 },
      n: { en: "Cairo Citadel", ar: "قلعة صلاح الدين" },
      s: {
        en: "Saladin's fortress, begun in 1176, which held the rulers of Egypt for almost 700 years. From the walls you see the whole of historic Cairo, the minarets, and the desert beyond.",
        ar: "قلعة صلاح الدين، بدأها سنة ١١٧٦ وظلّت مقر حكام مصر نحو سبعة قرون. من أسوارها ترى القاهرة التاريخية كلها بمآذنها والصحراء وراءها."
      }
    },
    {
      id: "muhammad-ali", cat: "mosque", ll: [30.02907, 31.25983],
      n: { en: "Muhammad Ali Mosque", ar: "مسجد محمد علي" },
      s: {
        en: "The alabaster mosque of 1857, on the highest point inside the Citadel. Its twin minarets and great dome are what you are looking at from almost anywhere in the city.",
        ar: "مسجد المرمر سنة ١٨٥٧، على أعلى نقطة داخل القلعة. مئذنتاه التوأم وقبته الكبيرة هما ما تراه من أي مكان في المدينة تقريبًا."
      }
    },
    {
      id: "ibn-tulun", cat: "mosque", ll: [30.02871, 31.25025], ticket: { egp: 100, note: { en: "with the Gayer-Anderson Museum", ar: "مع متحف جاير أندرسون" } },
      n: { en: "Mosque of Ibn Tulun", ar: "مسجد ابن طولون" },
      s: {
        en: "The oldest mosque in Cairo still in its original form, built between 876 and 879, with a spiral minaret modelled on the one at Samarra. Its arcades wrap one of the largest courtyards in the world.",
        ar: "أقدم جامع في القاهرة ما زال على حاله الأصلية، بني بين ٨٧٦ و٨٧٩، بمئذنة حلزونية على غرار مئذنة سامراء. أروقته تحيط بصحن من أكبر صحون الدنيا."
      }
    },
    {
      id: "gayer-anderson", cat: "museum", ll: [30.02838, 31.25073],
      n: { en: "Gayer-Anderson Museum", ar: "متحف جاير أندرسون" },
      s: {
        en: "Two 16th-century houses joined by a bridge over the street, filled with the collection of a British major who lived here in the 1930s. Damascus tiles, Persian carpets, Ottoman furniture, room after room.",
        ar: "بيتان من القرن السادس عشر يربطهما جسر فوق الشارع، ملآن بمجموعة ضابط بريطاني عاش هنا في الثلاثينيات: بلاط شامي وسجاد فارسي وأثاث عثماني، غرفة بعد غرفة."
      }
    },
    {
      id: "azhar-park", cat: "park", ll: [30.04010, 31.26408], ticket: { egp: 40 },
      n: { en: "Al-Azhar Park", ar: "حديقة الأزهر" },
      s: {
        en: "Thirty hectares of garden opened in 2005 on a mound of rubbish beside the Ayyubid wall. Its terraces look straight over the Citadel and the forest of minarets in the old city.",
        ar: "ثلاثون هكتارًا من الحدائق افتُتحت سنة ٢٠٠٥ على تلّ من الزبالة بجوار السور الأيوبي. مصاطبها تطل مباشرة على القلعة وغابة المآذن في المدينة القديمة."
      }
    }
  ];

  var UI = {
    en: {
      markSub: "a walk in historic Cairo",
      locate: "Find me",
      locating: "Locating…",
      heroKick: "Self-building heritage walk",
      heroTitle: "Historic Cairo, a hundred metres at a time",
      heroLede: "Stand somewhere in the old city and Masar tells you what is within a hundred metres, gives each one its story, and rebuilds your route whenever a place fills up, shuts, or the heat makes the next leg too much.",
      whereReal: "You are standing here",
      whereDemo: "Demo position",
      whereUnknown: "Position unknown",
      nearNow: "at the monument",
      subReal: "Live GPS position, accuracy about {acc} m.",
      subDemo: "You are not being tracked. Masar is walking a stand-in visitor around the old city so the demo always works.",
      subDenied: "Your browser blocked location. Nothing is lost: the walk runs on a stand-in position until you allow it.",
      subFar: "You are about {km} km from historic Cairo, so there is nothing within a hundred metres. The walk is running on a stand-in position inside the old city.",
      countNear: "places within {r} m",
      countNearSub: "Each one below, nearest first.",
      countNone: "Nothing within {r} m",
      countNoneSub: "The nearest monument is {name}, {m} m away.",
      btnGeo: "Use my location",
      btnDemo: "Demo walk",
      btnAdvance: "Walk 60 m",
      btnAuto: "Auto walk",
      btnAutoOn: "Stop auto walk",
      btnChange: "Simulate a crowd surge",
      nearbyKick: "Within a hundred metres",
      nearbyTitle: "Around you right now",
      routeKick: "The route builds itself",
      routeTitle: "Your walk",
      routeMeta: "{n} stops · {m} m · about {min} min",
      routeEmpty: "No open stops left near you. Move a little, or wait for the crowd to clear.",
      stopNext: "next",
      stopNow: "you are here",
      dashKick: "Anonymous, on this device",
      dashTitle: "Which sites nobody reaches",
      dashLede: "Every place you come within {v} m of is counted here, once per visit, by place only. No name, no location history, nothing leaves this browser. The red ones have not been reached yet, in this browser.",
      dashVisits: "{n} visits recorded",
      dashNever: "{n} never reached",
      dashReset: "Erase local data",
      dashZero: "never reached",
      dashTimes: "{n}×",
      liveKick: "The live layer",
      liveTitle: "Crowd, closures and heat",
      liveSim: "Simulated demo signal",
      liveNote: "There is no public feed for how busy a monument is, whether it is shut today, or the temperature at the gate. Masar generates those three signals in your browser, marks every one of them “sim”, and uses them to reroute. They are not today's conditions anywhere.",
      temp: "Heat",
      crowd: "Crowd",
      open: "Open",
      closed: "Closed",
      quiet: "Quiet",
      busy: "Busy",
      packed: "Packed",
      hot: "Hot",
      rerouteClosed: "<b>{name}</b> is closed, so your walk skips it.",
      rerouteCrowd: "<b>{name}</b> is packed right now, so your walk skips it.",
      rerouteHeat: "It is {t}°C and the next leg was {m} m, so your walk takes a shorter one.",
      rerouteGone: "You moved. The walk rebuilt itself around you.",
      rerouteNothing: "Nothing open nearby, so the walk holds here.",
      routeNew: "Rebuilt: {n} stops, {m} m.",
      legendYou: "you",
      legendPlace: "a monument",
      legendRing: "{r} m ring",
      north: "N",
      visited: "reached",
      ticket: "Ticket {egp}",
      ticketNote: "{note}",
      ticketFree: "Free",
      ticketOffice: "ticket office",
      hours: "{h}",
      cat_gate: "Gate", cat_mosque: "Mosque", cat_house: "House", cat_bazaar: "Bazaar",
      cat_khan: "Caravanserai", cat_madrasa: "Madrasa", cat_museum: "Museum",
      cat_park: "Garden", cat_fortress: "Fortress",
      dockNext: "Next stop",
      dockNear: "Nearest",
      dockSee: "See it",
      dockAdvance: "Walk 60 m",
      a11yRoute: "Route updates",
      of: "of",
      m: "m",
      km: "km",
      min: "min"
    },
    ar: {
      markSub: "مشي في القاهرة التاريخية",
      locate: "حدّد موقعي",
      locating: "بيحدّد…",
      heroKick: "مسار يبني نفسه",
      heroTitle: "القاهرة التاريخية، مية متر كل مرة",
      heroLede: "قف في أي مكان في المدينة القديمة، يقول لك «مسار» إيه اللي في حدود مية متر منك، ويحكي قصة كل أثر، ويعيد بناء طريقك أول ما مكان يزحم أو يقفل أو الحرّ يخلي المشوار اللي بعده كتير.",
      whereReal: "أنت واقف هنا",
      whereDemo: "موقع تجريبي",
      whereUnknown: "الموقع غير معروف",
      nearNow: "عند الأثر",
      subReal: "موقع GPS مباشر، دقته حوالي {acc} متر.",
      subDemo: "مفيش تتبع ليك. «مسار» بيمشي زائر افتراضي في المدينة القديمة عشان العرض يشتغل دايمًا.",
      subDenied: "المتصفح منع الموقع. مفيش حاجة ضاعت: المشي شغال على موقع افتراضي لحد ما تسمح.",
      subFar: "أنت على بعد {km} كم من القاهرة التاريخية، فمفيش حاجة في حدود مية متر. المشي شغال على موقع افتراضي جوه المدينة القديمة.",
      countNear: "أماكن في حدود {r} متر",
      countNearSub: "كل واحد تحت، الأقرب الأول.",
      countNone: "مفيش حاجة في حدود {r} متر",
      countNoneSub: "أقرب أثر هو {name}، على بعد {m} متر.",
      btnGeo: "استخدم موقعي",
      btnDemo: "مشي تجريبي",
      btnAdvance: "امشِ ٦٠ متر",
      btnAuto: "مشي تلقائي",
      btnAutoOn: "أوقف المشي التلقائي",
      btnChange: "مثّل زحمة مفاجئة",
      nearbyKick: "في حدود مية متر",
      nearbyTitle: "حواليك الآن",
      routeKick: "المسار بيبني نفسه",
      routeTitle: "مسارك",
      routeMeta: "{n} محطات · {m} متر · حوالي {min} دقيقة",
      routeEmpty: "مفيش محطات مفتوحة قريبة. اتحرك شوية أو استنى الزحمة تخف.",
      stopNext: "التالي",
      stopNow: "أنت هنا",
      dashKick: "مجهول، على الجهاز ده",
      dashTitle: "الأماكن اللي محدش يوصلها",
      dashLede: "كل مكان تقرب منه {v} متر بيتحسب هنا، مرة كل زيارة، بالمكان بس. مفيش اسم ولا سجل مواقع، ومفيش حاجة بتطلع من المتصفح. اللي بالأحمر محدش وصله لسه، في المتصفح ده.",
      dashVisits: "{n} زيارة مسجلة",
      dashNever: "{n} محدش وصلها",
      dashReset: "امسح البيانات المحلية",
      dashZero: "محدش وصلها",
      dashTimes: "{n}×",
      liveKick: "الطبقة الحية",
      liveTitle: "الزحمة والإغلاق والحرّ",
      liveSim: "إشارة تجريبية محاكاة",
      liveNote: "مفيش مصدر عام يقول لك الأثر زحم كام، ولا إذا كان مقفول النهاردة، ولا درجة الحرارة عند الباب. «مسار» بيولّد التلات إشارات دول في متصفحك، وبيعلّم على كل واحدة بكلمة «تجريبي»، وبيستخدمهم في تغيير الطريق. مش حالة النهاردة في أي مكان.",
      temp: "الحرّ",
      crowd: "الزحمة",
      open: "مفتوح",
      closed: "مقفول",
      quiet: "هادي",
      busy: "زحم",
      packed: "مزحوم جدًا",
      hot: "حرّ",
      rerouteClosed: "<b>{name}</b> مقفول، فالمسار بيتخطاه.",
      rerouteCrowd: "<b>{name}</b> مزحوم جدًا دلوقتي، فالمسار بيتخطاه.",
      rerouteHeat: "الحرارة {t}° والوصلة اللي بعدها كانت {m} متر، فالمسار بياخد وصلة أقصر.",
      rerouteGone: "اتحركت. المسار اتبنى من جديد حواليك.",
      rerouteNothing: "مفيش حاجة مفتوحة قريبة، فالمسار واقف هنا.",
      routeNew: "اتبنى من جديد: {n} محطات، {m} متر.",
      legendYou: "أنت",
      legendPlace: "أثر",
      legendRing: "دايرة {r} متر",
      north: "ش",
      visited: "وصلتها",
      ticket: "التذكرة {egp}",
      ticketNote: "{note}",
      ticketFree: "مجانًا",
      ticketOffice: "شباك التذاكر",
      hours: "{h}",
      cat_gate: "باب", cat_mosque: "جامع", cat_house: "بيت", cat_bazaar: "بازار",
      cat_khan: "وكالة", cat_madrasa: "مدرسة", cat_museum: "متحف",
      cat_park: "حديقة", cat_fortress: "قلعة",
      dockNext: "المحطة التالية",
      dockNear: "الأقرب",
      dockSee: "شوفه",
      dockAdvance: "امشِ ٦٠ متر",
      a11yRoute: "تحديثات المسار",
      of: "من",
      m: "م",
      km: "كم",
      min: "دقيقة"
    }
  };

  window.MASAR = {
    places: P,
    ui: UI,
    radius: 100,          // metres: the "within a hundred metres" ring
    visitRadius: 40,      // metres: counts as reached
    speedKmh: 4.5,        // walking pace used for the time estimate
    demoStart: [30.04270, 31.25790],  // Bab Zuweila, a dense knot of monuments
    sim: { tickMs: 9000, baseTemp: 33.5, heatLimit: 38, surgeEvery: 3 },
    statsKey: "masar.stats.v1",
    langKey: "masar.lang"
  };
})();
