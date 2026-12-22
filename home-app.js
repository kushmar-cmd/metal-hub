
const GDT_DATA=[
  {sym:"⏤",name:"ישרות",en:"Straightness",cat:"צורה",anim:"straightness",detail:"מגדיר את חריגת קו/ציר מקו ישר מדויק. ללא Datum. נמדד במד גלגולים.\n\nשימוש: ציר מוט, שפה של כיסוי לחיץ.\n\nטיפ: ישרות על ציר מגבילה את כפיפת הציר תחת עומס."},
  {sym:"⏥",name:"שטחיות",en:"Flatness",cat:"צורה",anim:"flatness",detail:"כל נקודות המשטח חייבות להיות בין שני מישורים מקבילים. ללא Datum.\n\nשימוש: משטחי אבנית, דלתות הרמטיות, פלנגים.\n\nנמדד עם: CMM, מד גלגולים על מישור גרניט."},
  {sym:"○",name:"עגוליות",en:"Circularity",cat:"צורה",anim:"circularity",detail:"כל נקודות חתך עגול חייבות להיות בין שני עיגולים מרוכזים. ללא Datum.\n\nשימוש: אטמי O-ring, גלגול ציר, אטימה בלחץ.\n\nלא מגדיר ישרות — גל יכול להיות עקום אך עגול בחתך!"},
  {sym:"⌭",name:"גליליות",en:"Cylindricity",cat:"צורה",anim:"cylindricity",detail:"שילוב של ישרות + עגוליות + מקביליות — מגדיר תחום גלילי מושלם. הנדיר ביותר.\n\nשימוש: גלילי הידראוליקה מדויקים, ספינדל.\n\nנמדד עם CMM בלבד — יקר למדידה!"},
  {sym:"∥",name:"מקביליות",en:"Parallelism",cat:"כיוון",anim:"parallelism",detail:"מגדיר טיית משטח/ציר ביחס ל-Datum מקביל. Datum חובה!\n\nשימוש: שולי חלק מקבילים לבסיס, ציר ביחס למישור.\n\nשים לב: לא מגדיר מיקום — רק כיוון!"},
  {sym:"⊥",name:"ניצבות",en:"Perpendicularity",cat:"כיוון",anim:"perpendicularity",detail:"מגדיר סטייה מ-90° ביחס ל-Datum. Datum חובה!\n\nשימוש: חורים ניצבים לבסיס, כנפיים, תמכים.\n\nנמדד עם: זווית מדויקת + מד גלגולים, או CMM."},
  {sym:"∠",name:"זוויתיות",en:"Angularity",cat:"כיוון",anim:"angularity",detail:"מגדיר סטייה מזווית נומינלית (לא 0° ולא 90°). Datum חובה.\n\nשימוש: משטחים משופעים, זרועות בזווית, צלעות פרפר.\n\nמגדיר אזור סובלנות מקביל לזווית הנדרשת."},
  {sym:"⌖",name:"מיקום",en:"Position",cat:"מיקום",anim:"position",detail:"הסמל הנפוץ ביותר ב-GD&T! מגדיר מיקום תלת-ממדי של חור/ציר ביחס ל-Datum.\n\nשימוש: תבניות חורים, מרכזי נגד, חורי הברגה.\n\nעם MMC Ⓜ: שיטת 'בונוס' סובלנות = חסכוני בייצור."},
  {sym:"◎",name:"ריכוזיות",en:"Concentricity",cat:"הוסר",anim:"concentricity",detail:"מרכז חתך חייב להיות בסובלנות ביחס ל-Datum. קשה מאוד למדידה!\n\nשימוש: גלגלי שיניים, חלקים מסתובבים דורשי איזון.\n\nהוסרה מ-ASME Y14.5-2018 (נספח A-8.4). במקומה משתמשים ב-Runout, ב-Position או ב-Profile, לפי מה שחשוב לתפקוד. עדיין מופיעה בשרטוטים ישנים, וב-ISO 1101 היא קיימת."},
  {sym:"⌯",name:"סימטריה",en:"Symmetry",cat:"הוסר",anim:"symmetry",detail:"מגדיר שהמישור החציוני של מאפיין (חריץ, לשון) חייב להיות בתוך אזור סובלנות סביב מישור החציוני של ה-Datum. Datum חובה.\n\nשימוש: חריצי מפתח (Keyway) מרכזיים, לשונות סימטריות, חלקים דו-צדדיים.\n\nהוסר מ-ASME Y14.5-2018 (קשה למדידה — נקודות אמצע, לא פני שטח) — הוחלף ב-Position על מישור חציוני. עדיין נפוץ בשרטוטים ישנים, וב-ISO 1101 הוא קיים."},
  {sym:"⌒",name:"פרופיל קו",en:"Profile of a Line",cat:"פרופיל",anim:"profile",detail:"מגדיר סובלנות על צורת קו חופשי 2D. עם Datum — מגביל גם מיקום.\n\nשימוש: פרופיל כנף, קמה, חריצים מעוגלים, עקומות NACA.\n\nנמדד עם: CMM, מחוון פרופיל, מסכה (template)."},
  {sym:"⌓",name:"פרופיל משטח",en:"Profile of a Surface",cat:"פרופיל",anim:"surfaceprofile",detail:"כמו פרופיל קו אך בתלת-ממד — מגדיר סובלנות על צורת משטח שלם, לא רק חתך בודד.\n\nשימוש: משטחים אווירודינמיים, תבניות יציקה, צורות חופשיות (Free-form).\n\nנמדד עם: CMM אופטי/מגע, השוואה למודל CAD נומינלי."},
  {sym:"⌰",name:"זריקה כוללת",en:"Total Runout",cat:"זריקה",anim:"totalrunout",detail:"מגדיר סטייה כוללת בסיבוב שלם: ישרות + עגוליות + ריכוזיות. Datum חובה.\n\nשימוש: ציר ראשי מנוע, גלגל שיניים מדויק.\n\nמחמיר יותר מ-Runout רגיל — דורש מדידה בכל הגליל."},
  {sym:"↗",name:"זריקה",en:"Runout",cat:"זריקה",anim:"runout",detail:"מגדיר נדנוד מרבי בחתך יחיד בסיבוב. Datum חובה.\n\nשימוש: גל מנוע, ספינדל, גלגל שיניים.\n\nמדידה פשוטה: מד גלגולים על ציר המסתובב."},
];
let GLOSSARY=[];
fetch('data/glossary.json?v=18').then(r=>r.json()).then(d=>{GLOSSARY=d;if(document.getElementById('sec-glossary')&&document.getElementById('sec-glossary').classList.contains('active')){filterG();}}).catch(e=>console.error('glossary load failed',e));
GLOSSARY.sort((a,b)=>a.he.localeCompare(b.he,'he'));
const PITCHES={3:.5,4:.7,5:.8,6:1,8:1.25,10:1.5,12:1.75,14:2,16:2,20:2.5,24:3,27:3,30:3.5,33:3.5,36:4,39:4,42:4.5,45:4.5,48:5,52:5,56:5.5,60:5.5,64:6};
const MATS=[
{id:'1018',name:'AISI 1018',group:'פלדת פחמן נמוכה',color:'#adb5bd',props:{RM:'400 MPa',Rp0:'220 MPa',HB:'126',E:'200 GPa',A:'25%',ρ:'7.87'},
mach:'78%',weld:'מצוינת',
equiv:{EN:"C15 (קרוב)"},stds:'ASTM A108 / SAE J403',forms:'חוט · מוט · לוח · צינור',makers:'Nucor · CMC Steel · SSAB',
det:'<b>הרכב:</b> 0.15-0.20%C · 0.6-0.9%Mn<br><b>שימוש:</b> חלקי מבנה כלליים, ציוד חקלאי, ציר לא קריטי.<br><b>עיבוד:</b> מצוין. חריטה בקרביד: Vc=200-330 m/min.<br><b>ריתוך:</b> E6013/E7018. ללא preheat.<br><b>ט"ח:</b> Case Hardening → HRC 55-60.'},
{id:'1045',name:'AISI 1045',group:'פלדת פחמן בינונית',color:'#adb5bd',props:{RM:'570–700 MPa',Rp0:'310–450 MPa',HB:'170–210',E:'200 GPa',A:'16%',ρ:'7.85'},
mach:'57%',weld:'בינונית',
equiv:{EN:"C45",DIN:"Ck45",JIS:"S45C"},stds:'ASTM A29 / SAE J403 / EN 10083-2',forms:'מוט · לוח · חוט',makers:'Ovako · Böhler · Villares',
det:'<b>הרכב:</b> 0.42-0.50%C · 0.6-0.9%Mn<br><b>שימוש:</b> גלי הנעה, ציר, תמיכות.<br><b>ריתוך:</b> preheat 100°C.<br><b>ט"ח:</b> Q&T → HRC 25-55. Induction → HRC 55-60.'},
{id:'1095',name:'AISI 1095',group:'פלדת פחמן גבוהה',color:'#adb5bd',props:{RM:'830–1050 MPa',Rp0:'480–620 MPa',HB:'260–320',E:'200 GPa',A:'10%',rho:'7.84'},
mach:'45%',weld:'קשה — Preheat 250C',
equiv:{EN:"C100S (קרוב)",DIN:"Ck101"},stds:'ASTM A29 / SAE J403',forms:'רצועה · לוח · מוט',makers:'Ovako · Sandvik · TimkenSteel',
det:'<b>הרכב:</b> 0.90-1.03%C. פלדת פחמן גבוה.<br><b>שימוש:</b> קפיצי ציפורן, כלי חיתוך פשוטים, מסורים, סכינים.<br><b>ט"ח:</b> Quench מים → HRC 65-67. שביר מאוד — Temper חובה!'},{id:'1020',name:'AISI 1020',group:'פלדת פחמן נמוכה',color:'#adb5bd',
props:{RM:'395 MPa',Rp0:'205 MPa',HB:'111',E:'200 GPa',A:'36%',rho:'7.87 g/cm3'},
mach:'72%',weld:'מצוינת',
equiv:{EN:"C22",DIN:"Ck22",JIS:"S20C"},stds:'ASTM A29 / SAE J403',forms:'מוט · לוח · צינור · חוט',makers:'Nucor · CMC Steel · ArcelorMittal · Ovako',
det:'<b>הרכב:</b> 0.18-0.23%C · 0.30-0.60%Mn<br><b>שימוש:</b> חלקי מבנה כלליים, בוכנות קטנות, ציוד חקלאי. ↑ גמישות מ-1018.<br><b>ט"ח:</b> Carburizing → HRC 58-62.'},
{id:'1040',name:'AISI 1040',group:'פלדת פחמן בינונית',color:'#adb5bd',
props:{RM:'620 MPa',Rp0:'415 MPa',HB:'179',E:'200 GPa',A:'25%',rho:'7.85 g/cm3'},
mach:'60%',weld:'טובה — Preheat 100C לעובי 25mm+',
equiv:{EN:"C40",DIN:"Ck40",JIS:"S40C"},stds:'ASTM A29 / SAE J403 / EN 10083-2',forms:'מוט · לוח · פורג׳',makers:'TimkenSteel · Ovako · ArcelorMittal',
det:'<b>הרכב:</b> 0.37-0.44%C · 0.60-0.90%Mn<br><b>שימוש:</b> גלי הנעה, ציר, ברגים בינוניים, גלגלי שיניים<br><b>ט"ח:</b> Q+T → HRC 25-45. Induction Hardening למשטח.'},
{id:'1060',name:'AISI 1060',group:'פלדת פחמן גבוהה',color:'#adb5bd',
props:{RM:'813 MPa',Rp0:'485 MPa',HB:'229',E:'200 GPa',A:'17%',rho:'7.85 g/cm3'},
mach:'50%',weld:'קשה — Preheat 200C',
equiv:{EN:"C60",DIN:"Ck60",JIS:"S58C"},stds:'ASTM A29 / SAE J403',forms:'מוט · רצועה · לוח',makers:'Ovako · TimkenSteel · Nucor',
det:'<b>הרכב:</b> 0.55-0.65%C · 0.60-0.90%Mn<br><b>שימוש:</b> קפיצי עלים, מסילות רכבת, כלי חיתוך פשוטים<br><b>ט"ח:</b> Quench מים/שמן → HRC 60-63. Temper 200-300C.'},
{id:'1080',name:'AISI 1080',group:'פלדת פחמן גבוהה',color:'#adb5bd',
props:{RM:'965 MPa',Rp0:'585 MPa',HB:'293',E:'200 GPa',A:'12%',rho:'7.85 g/cm3'},
mach:'45%',weld:'קשה — Preheat 250C',
equiv:{EN:"C80",JIS:"S80C"},stds:'ASTM A29 / SAE J403',forms:'רצועה · מוט · חוט',makers:'Ovako · Sanyo Special Steel · TimkenSteel',
det:'<b>הרכב:</b> 0.75-0.88%C · 0.60-0.90%Mn<br><b>שימוש:</b> קפיצי סליל ועלה, מסילות, ידיות כלים<br><b>ט"ח:</b> HRC 62-65 max. Oil Quench. Temper 150-200C.'},
{id:'12l14',name:'AISI 12L14 — עיבוד חופשי',group:'פלדת פחמן — Free Machining',color:'#adb5bd',
props:{RM:'540 MPa',Rp0:'415 MPa',HB:'163',E:'200 GPa',A:'10%',rho:'7.83 g/cm3'},
mach:'170%! (Pb+S)',weld:'גרוע — Pb גורם Hot Crack',
equiv:{EN:"11SMnPb37 (קרוב)",JIS:"SUM24L"},stds:'ASTM A108 / SAE J403',forms:'מוט · פרופיל',makers:'Nucor · TimkenSteel · Ovako',
det:'<b>הרכב:</b> 0.15%C · Mn 0.85-1.15% · Pb 0.26-0.35% · S 0.26-0.35%<br><b>Pb+S:</b> שוברי שבב מיידיים → 170% עיבודיות!<br><b>שימוש:</b> ברגים, אומות ב-Screw Machine — כמויות גדולות<br><b>⚠️</b> Pb = מסרטן! REACH. לא למגע מזון.'},
{id:'1144',name:'AISI 1144 Stressproof',group:'פלדת פחמן — Free Machining',color:'#adb5bd',
props:{RM:'703 MPa',Rp0:'586 MPa',HB:'212',E:'200 GPa',A:'16%',rho:'7.85 g/cm3'},
mach:'83%',weld:'בינונית — S גורם נקבוביות',
equiv:{EN:"44SMn28 (קרוב)",JIS:"SUM43"},stds:'ASTM A29 / SAE J1392',forms:'מוט (Cold Drawn)',makers:'Nucor · TimkenSteel · US Steel',
det:'<b>הרכב:</b> 0.40-0.48%C · Mn 1.35-1.65% · S 0.24-0.33%<br><b>Cold Drawn + Stress Relieved:</b> Rp0 גבוה ללא ט"ח!<br><b>שימוש:</b> ברגים מסוגלים, גלי הנעה קטנים, חלקי מדויק.'},

{id:'4130',name:'AISI 4130',group:'פלדה Cr-Mo',color:'#ffa657',props:{RM:'560–1000 MPa',Rp0:'360–910 MPa',HB:'156–293',E:'205 GPa',A:'21%',ρ:'7.85'},
mach:'72%',weld:'טובה — E80S-D2',
equiv:{EN:"25CrMo4",DIN:"1.7218",JIS:"SCM430"},stds:'ASTM A322 / AMS 6370 / EN 10083-3',forms:'צינור · מוט · לוח',makers:'TimkenSteel · Ovako · Böhler',
det:'<b>הרכב:</b> 0.28-0.33%C · 0.8-1.1%Cr · 0.15-0.25%Mo<br><b>שימוש:</b> מסגרות מטוסים, צינורות לחץ, רכב מירוצים. גרסה קלה מ-4140.<br><b>ריתוך:</b> preheat 150°C. ER80S-D2.<br><b>ט"ח:</b> Q&T → HRC 22-40.'},
{id:'4140',name:'AISI 4140',group:'פלדה Cr-Mo',color:'#ffa657',props:{RM:'655–1000 MPa',Rp0:'415–835 MPa',HB:'197–302',E:'205 GPa',A:'17–22%',ρ:'7.85'},
mach:'65%',weld:'בינונית, חימום מוקדם ⁦204–316°C⁩',
equiv:{EN:"42CrMo4",DIN:"1.7225",JIS:"SCM440"},stds:'ASTM A322 / EN 10083-3',forms:'מוט · לוח · פורג׳ · צינור',makers:'TimkenSteel · Ovako · Diehl',
det:'<b>הרכב:</b> 0.38-0.43%C · 0.8-1.1%Cr · 0.15-0.25%Mo<br><b>שימוש:</b> ציר, גלגל שיניים, חלקים ביטחוניים — workhorse של התעשייה.<br><b>ריתוך:</b> חימום מוקדם ⁦204–316°C⁩ לפי העובי, חומר מילוי דל מימן, ואז ⁦PWHT⁩.<br><b>ט"ח:</b> Q&T → HRC 28-42. Nitriding → HV 900.'},
{id:'31crmov9',name:'EN 31CrMoV9',group:'פלדת ניטרוד Cr-Mo-V',color:'#ffa657',props:{RM:'1000–1200 MPa (QT, טיפוסי)',Rp0:'≥800 MPa (QT, טיפוסי)',HB:'≤248 (מחושל)',E:'210 GPa',A:'≥10%',ρ:'7.85'},
mach:'55%',weld:'קשה — חימום מוקדם ו-PWHT',
equiv:{DIN:"1.8519"},stds:'EN 10085',forms:'מוט · פורג׳',makers:'Saarstahl · Deutsche Edelstahlwerke',
det:'<b>הרכב:</b> 0.27–0.34%C · 2.30–2.70%Cr · 0.15–0.25%Mo · 0.10–0.20%V<br><b>שימוש:</b> צירים, גלגלי שיניים וחלקים מדויקים שמקבלים ניטרוד — שכבה קשה מאוד כמעט בלי עיוות.<br><b>ט״ח:</b> הקשיה ושחרור (QT), עיבוד סופי, ואז ניטרוד ~500–530°C.'},
{id:'4340',name:'AISI 4340',group:'פלדה Cr-Ni-Mo',color:'#ffa657',props:{RM:'1080–1470 MPa',Rp0:'970–1380 MPa',HB:'220–430',E:'205 GPa',A:'12%',ρ:'7.85'},
mach:'50%',weld:'קשה — Preheat 200C',
equiv:{EN:"34CrNiMo6 / 36CrNiMo4 (קרוב)",DIN:"1.6511",JIS:"SNCM439"},stds:'ASTM A322 / AMS 6414 / EN 10083-3',forms:'מוט · פורג׳ · לוח',makers:'TimkenSteel · Böhler · Villares',
det:'<b>הרכב:</b> 0.38-0.43%C · 1.65-2.0%Ni · 0.7-0.9%Cr · 0.2-0.3%Mo<br><b>שימוש:</b> גלגלי שיניים לטנקים ולמטוסים, ציר כוח גבוה. Endurance~760 MPa.<br><b>ט"ח:</b> Q&T → HRC 30-56.'},
{id:'8620',name:'AISI 8620',group:'פלדה Ni-Cr-Mo',color:'#ffa657',props:{RM:'530–620 MPa',Rp0:'385–415 MPa',HB:'149–179',E:'205 GPa',A:'21%',ρ:'7.85'},
mach:'66%',weld:'טובה',
equiv:{EN:"20NiCrMo2-2",DIN:"1.6523",JIS:"SNCM220"},stds:'ASTM A322 / AMS 6274',forms:'מוט · חוט · פורג׳',makers:'Ovako · TimkenSteel · Schmolz',
det:'<b>שימוש:</b> גלגלי שיניים case hardening — ליבה גמישה + שכבה קשה.<br><b>ט"ח:</b> Carburize 900°C → שכבה HRC 58-63, ליבה HRC 28-33.'},
{id:'16mncr5',name:'EN 16MnCr5',group:'פלדת חיסום Mn-Cr',color:'#ffa657',props:{RM:'800–1100 MPa (ליבה, טיפוסי)',Rp0:'≥590 MPa (ליבה, טיפוסי)',HB:'≤207 (מחושל)',E:'210 GPa',A:'≥10%',ρ:'7.85'},
mach:'65%',weld:'טובה — לפני חיסום',
equiv:{DIN:"1.7131",SAE:"5115 (קרוב)",BS:"527M17"},stds:'EN 10084 / ISO 683-3',forms:'מוט · פורג׳ · פח',makers:'Ovako · thyssenkrupp',
det:'<b>הרכב:</b> 0.14–0.19%C · 1.00–1.30%Mn · 0.80–1.10%Cr<br><b>שימוש:</b> גלגלי שיניים, צירים וחלקי תמסורת — פלדת החיסום הנפוצה באירופה.<br><b>ט״ח:</b> פחמון ~900°C → הקשיה ושחרור נמוך: שכבה HRC 58–62, ליבה קשיחה.'},
{id:'20mncr5',name:'EN 20MnCr5',group:'פלדת חיסום Mn-Cr',color:'#ffa657',props:{RM:'≥960 MPa (ליבה, טיפוסי)',Rp0:'≥645 MPa (ליבה, טיפוסי)',HB:'≤217 (מחושל)',E:'210 GPa',A:'≥8%',ρ:'7.85'},
mach:'62%',weld:'טובה — לפני חיסום',
equiv:{DIN:"1.7147",SAE:"5120 (קרוב)",JIS:"SMnC420H"},stds:'EN 10084 / ISO 683-3',forms:'מוט · פורג׳ · פח',makers:'Ovako · thyssenkrupp',
det:'<b>הרכב:</b> 0.17–0.22%C · 1.10–1.40%Mn · 1.00–1.30%Cr<br><b>שימוש:</b> גלגלי שיניים וצירים בחתכים גדולים מ-16MnCr5 — יותר פחמן וכרום, הקשיות טובה יותר.<br><b>ט״ח:</b> פחמון → הקשיה ושחרור נמוך: שכבה HRC 58–62.'},
{id:'18crnimo76',name:'EN 18CrNiMo7-6',group:'פלדת חיסום Cr-Ni-Mo',color:'#ffa657',props:{RM:'1080–1320 MPa (ליבה, טיפוסי)',Rp0:'≥785 MPa (ליבה, טיפוסי)',HB:'≤229 (מחושל)',E:'210 GPa',A:'≥8%',ρ:'7.85'},
mach:'58%',weld:'בינונית — לפני חיסום, עם חימום מוקדם',
equiv:{DIN:"1.6587",BS:"820A16"},stds:'EN 10084 / ISO 683-3',forms:'מוט · פורג׳',makers:'Ovako · Saarstahl',
det:'<b>הרכב:</b> 0.15–0.21%C · 1.50–1.80%Cr · 1.40–1.70%Ni · 0.25–0.35%Mo<br><b>שימוש:</b> גלגלי שיניים כבדים (תיבות הילוכים תעשייתיות, טורבינות רוח) — ליבה קשיחה מאוד בחתכים גדולים. שם ישן: 17CrNiMo6.<br><b>ט״ח:</b> פחמון → הקשיה ושחרור נמוך: שכבה HRC 58–62.'},
{id:'9310',name:'AISI 9310',group:'פלדה תעופה Ni-Cr-Mo',color:'#ffa657',props:{RM:'1035–1380 MPa',Rp0:'795–1100 MPa',HB:'295–390',E:'203 GPa',A:'12%',ρ:'7.85'},
mach:'57%',weld:'טובה',
equiv:{EN:"14NiCrMo13-4 (קרוב)",DIN:"1.6657",JIS:"SNCM815"},stds:'ASTM A322 / AMS 6260',forms:'מוט · פורג׳',makers:'Carpenter · TimkenSteel',
det:'<b>שימוש:</b> גלגלי שיניים תעופה (landing gear). AMS 6260.<br><b>ט"ח:</b> Carburize 920°C → Double Quench → שכבה HRC 58-62.'},
{id:'4150',name:'AISI 4150',group:'פלדה Cr-Mo פחמן גבוה',color:'#ffa657',props:{RM:'1100–1550 MPa',Rp0:'950–1400 MPa',HB:'320–450',E:'205 GPa',A:'10%',ρ:'7.85'},
mach:'42%',weld:'קשה — Preheat 260°C',
equiv:{EN:"50CrMo4",DIN:"1.7228"},stds:'ASTM A29 / ASTM A322',forms:'מוט · פורג׳',makers:'TimkenSteel · Böhler · Ovako',
det:'<b>הרכב:</b> כמו 4140 עם פחמן גבוה יותר (0.50%) — חוזק מרבי גבוה יותר לאחר הקשיה.<br><b>שימוש:</b> קני נשק, צירים בעומס קיצוני, כלי עבודה בעומס הלם.<br><b>ט"ח:</b> Austenitize 845°C → Quench שמן → Temper לפי דרישת חוזק.'},
{id:'6150',name:'AISI 6150 — פלדת קפיצים Cr-V',group:'פלדה Cr-V קפיצים',color:'#ffa657',props:{RM:'1000–1300 MPa',Rp0:'860–1150 MPa',HB:'280–380',E:'205 GPa',A:'12%',ρ:'7.85'},
mach:'50%',weld:'קשה',
equiv:{EN:"50CrV4",DIN:"1.8159",JIS:"SUP10"},stds:'ASTM A231 / EN 10089',forms:'מוט · חוט · רצועה',makers:'Ovako · Ugitech · Kobe Steel',
det:'<b>הרכב:</b> Cr-V — ואנדיום מעדן גרגר ומשפר עמידות עייפות.<br><b>שימוש:</b> קפיצי מנוע (Valve Springs), קפיצי מתלה רכב, מפתחות וכלים בעומס.<br><b>יתרון:</b> עמידות עייפות מעולה — הבחירה הקלאסית לקפיצים איכותיים לפני עידן הסגסוגות המודרניות.'},
{id:'o1',name:'O1 Tool Steel',group:'פלדת כלים שמן',color:'#d29922',props:{RM:'—',Rp0:'—',HB:'195 → HRC 60-62',E:'210 GPa',A:'—',ρ:'7.85'},
mach:'90%',weld:'לא מומלץ',
equiv:{EN:"100MnCrW4 (1.2510)",JIS:"SKS3"},stds:'ASTM A681 / ISO 4957',forms:'מוט · לוח · חוט',makers:'Böhler K460 · Uddeholm DF3 · Valbruna',
det:'<b>שימוש:</b> כלי חיתוך, gauges, להבים.<br><b>ט"ח:</b> 790°C → Oil Quench → Temper 175°C → HRC 60-62.'},
{id:'a2',name:'A2 Tool Steel',group:'פלדת כלים אוויר',color:'#d29922',props:{RM:'—',Rp0:'—',HB:'200 → HRC 57-62',E:'210 GPa',A:'—',ρ:'7.86'},
mach:'70%',weld:'לא מומלץ',
equiv:{EN:"X100CrMoV5 (1.2363)",JIS:"SKD12"},stds:'ASTM A681 / ISO 4957',forms:'מוט · לוח',makers:'Böhler K305 · Uddeholm Rigor · Valbruna',
det:'<b>שימוש:</b> כלי מכבש דיוק — עיוות מינימלי.<br><b>ט"ח:</b> 955°C → Air Quench → Double Temper → HRC 57-62.'},
{id:'a7',name:'AISI A7',group:'פלדת כלים מוקשית באוויר',color:'#d29922',props:{RM:'—',Rp0:'—',HB:'→ HRC 60-66',E:'210 GPa',A:'—',ρ:'7.66'},
mach:'30%',weld:'לא מומלץ',
equiv:{UNS:"T30107"},stds:'ASTM A681',forms:'מוט · לוח · פלח',makers:'Bethlehem · Latrobe',
det:'<b>הרכב:</b> 2.00–2.85%C · 5.00–5.75%Cr · 3.90–5.15%V · 0.90–1.40%Mo · 0.50–1.50%W<br><b>שימוש:</b> כלים לשחיקה קיצונית: תבניות ללבנים וקרמיקה, כלי עיצוב — הוונדיום הגבוה יוצר קרבידים קשים מאוד.<br><b>ט״ח:</b> הקשיה באוויר.'},
{id:'d2',name:'D2 Tool Steel',group:'פלדת כלים Cr גבוה',color:'#d29922',props:{RM:'800 MPa anneal',Rp0:'—',HB:'217 → HRC 60-62',E:'210 GPa',A:'—',ρ:'7.70'},
mach:'45%',weld:'לא מומלץ',
equiv:{EN:"X153CrMoV12 (1.2379)",JIS:"SKD11"},stds:'ASTM A681 / ISO 4957',forms:'מוט · לוח',makers:'Böhler K110 · Uddeholm Sverker 21 · Valbruna',
det:'<b>שימוש:</b> חותכי גיליון, כלי כבישה קרה — עמידות בלאי קיצונית.<br><b>ט"ח:</b> 1010°C → Air Quench → HRC 58-62.'},
{id:'d3',name:'AISI D3',group:'פלדת כלים Cr גבוה',color:'#d29922',props:{RM:'—',Rp0:'—',HB:'≤255 → HRC 58-64',E:'210 GPa',A:'—',ρ:'7.70'},
mach:'35%',weld:'לא מומלץ',
equiv:{DIN:"1.2080 (X210Cr12)",UNS:"T30403"},stds:'ASTM A681 / ISO 4957',forms:'מוט · לוח · פלח',makers:'Böhler · Uddeholm · Thyssen',
det:'<b>הרכב:</b> 2.00–2.35%C · 11.00–13.50%Cr<br><b>שימוש:</b> מבלטים וסכיני חיתוך לפח, תבניות כבישה, כלים לשחיקה גבוהה — עמידה לשחיקה יותר מ-D2, קשיחה פחות.<br><b>ט״ח:</b> הקשיה בשמן ~950°C → HRC 58–64.'},
{id:'h13',name:'H13 Tool Steel',group:'פלדת כלים חמה',color:'#d29922',props:{RM:'1200-1900 MPa',Rp0:'—',HB:'150 → HRC 44-52',E:'213 GPa',A:'—',ρ:'7.76'},
mach:'45%',weld:'קשה — Preheat 350C',
equiv:{EN:"X40CrMoV5-1 (1.2344)",JIS:"SKD61"},stds:'ASTM A681 / ISO 4957',forms:'מוט · לוח · תבנית',makers:'Böhler W302 · Uddeholm Orvar · Hitachi DAC · Valbruna',
det:'<b>שימוש:</b> תבניות Die Casting Al/Mg, כלי פורג\'ינג חם.<br><b>ט"ח:</b> 1010°C → Air Quench → Double Temper 550-620°C → HRC 44-52.'},
{id:'m2',name:'M2 HSS',group:'פלדת עבודה מהירה',color:'#d29922',props:{RM:'—',Rp0:'—',HB:'207 → HRC 62-65',E:'235 GPa',A:'—',ρ:'8.16'},
mach:'25%',weld:'לא מומלץ',
equiv:{EN:"HS6-5-2 (1.3343)",JIS:"SKH51"},stds:'ASTM A600 / ISO 4957',forms:'מוט · לוח · ביטים',makers:'Böhler S600 · Uddeholm Supermax · Hitachi · Valbruna',
det:'<b>הרכב:</b> 0.78-0.88%C · 4%Cr · 5%Mo · 6.35%W · 2%V. Tmax~600°C.<br><b>ט"ח:</b> 1200°C → Triple Temper 550°C → HRC 62-65.'},
{id:'m7',name:'AISI M7',group:'פלדת מהירות',color:'#d29922',props:{RM:'—',Rp0:'—',HB:'→ HRC 63-66',E:'210 GPa',A:'—',ρ:'7.95'},
mach:'25%',weld:'לא מומלץ',
equiv:{JIS:"SKH58",UNS:"T11307"},stds:'ASTM A600',forms:'מוט · לוח · פלח',makers:'Carpenter · Latrobe',
det:'<b>הרכב:</b> 0.97–1.05%C · 8.20–9.20%Mo · 1.40–2.10%W · 1.75–2.25%V · 3.50–4.00%Cr<br><b>שימוש:</b> מקדחים, כרסומים ומשחלות — פלדת מהירות מוליבדנית עם פחמן גבוה, קשה יותר מ-M2.<br><b>ט״ח:</b> הקשיה מטמפרטורה גבוהה + שחרור כפול → HRC 63–66.'},
{id:'p20',name:'P20 Mold Steel',group:'פלדת תבניות',color:'#d29922',props:{RM:'965 MPa',Rp0:'827 MPa',HB:'280-320 pre-hard',E:'205 GPa',A:'16%',ρ:'7.85'},
mach:'68%',weld:'בינונית',
equiv:{EN:"40CrMnMo7 (1.2311, קרוב)"},stds:'ASTM A681 / DIN 17350',forms:'לוח · מוט · בלוק',makers:'Böhler M238 · Uddeholm Impax · Thyssen · Valbruna',
det:'<b>שימוש:</b> תבניות הזרקה פלסטיק — מגיע pre-hardened HRC 28-34. חריטה בקרביד: Vc=120-200 m/min.'},
{id:'a36',name:'A36 / S235',group:'פלדה מבנה כללית',color:'#868e96',props:{RM:'400–550 MPa',Rp0:'250 MPa',HB:'120–163',E:'200 GPa',A:'23%',ρ:'7.85'},
mach:'72%',weld:'מצוינת',
equiv:{EN:"S235JR (קרוב)",DIN:"St37-2 (קרוב)",JIS:"SS400 (קרוב)"},stds:'ASTM A36',forms:'לוח · פרופיל · מוט · צינור',makers:'Nucor · ArcelorMittal · SSAB',
det:'<b>שימוש:</b> קורות פלדה, גשרים, מסגרות מבניות — הנפוץ ביותר.<br><b>ריתוך:</b> E6013/E7018. ללא preheat.'},
{id:'s355',name:'S355 / A572 Gr.50',group:'פלדה מבנה גבוהה',color:'#868e96',props:{RM:'470–630 MPa',Rp0:'355 MPa',HB:'140–200',E:'210 GPa',A:'20%',ρ:'7.85'},
mach:'60%',weld:'טובה',
equiv:{EN:"S355JR / J0 / J2 / K2",DIN:"St52-3 (ישן)",ASTM:"A572 Gr.50 (קרוב)",JIS:"SM490 (קרוב)"},stds:'EN 10025-2',forms:'לוח · פרופיל · מוט · צינור',makers:'ArcelorMittal · SSAB · Nucor',
det:'<b>שימוש:</b> גשרים, מנוף, מכלים — כוח גבוה ב-40% מ-A36.<br><b>ריתוך:</b> preheat 75°C ל->25mm.'},
{id:'201',name:'AISI 201',group:'נירוסטה Mn-אוסטניטית',color:'#3fb950',props:{RM:'515–760 MPa',Rp0:'275–380 MPa',HB:'160–220',E:'197 GPa',A:'40%',ρ:'7.83'},
mach:'45%',weld:'טובה',
equiv:{EN:"1.4372",DIN:"X12CrMnNiN17-7-5",JIS:"SUS201"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · סרט · מוט',makers:'Outokumpu · Acerinox · POSCO · Valbruna',
det:'<b>הרכב:</b> 16-18%Cr · 3.5-5.5%Ni · 5.5-7.5%Mn — Mn במקום Ni! זול יותר.<br><b>שימוש:</b> ציוד מזון, כלים, מכשירי בית. חלופה זולה ל-304.<br><b>חיסרון:</b> עמידות קורוזיה נמוכה מ-304!'},
{id:'301',name:'AISI 301',group:'נירוסטה אוסטניטית',color:'#3fb950',props:{RM:'515–1275 MPa',Rp0:'205–965 MPa',HB:'150–400',E:'193 GPa',A:'40–7%',ρ:'7.93'},
mach:'45%',weld:'טובה',
equiv:{EN:"1.4310",DIN:"X10CrNi18-8",JIS:"SUS301"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · סרט · קפיצים',makers:'Outokumpu · Aperam · Acerinox · Valbruna',
det:'<b>הרכב:</b> 16-18%Cr · 6-8%Ni · 0.15%C max<br><b>שימוש:</b> קפיצי SS, וושרים, רצועות — Full Hard = 1275 MPa!<br><b>ריתוך:</b> TIG עם 308L.'},
{id:'303',name:'AISI 303',group:'נירוסטה עיבוד-חופשי',color:'#3fb950',props:{RM:'515–620 MPa',Rp0:'205–310 MPa',HB:'160–190',E:'193 GPa',A:'40%',ρ:'7.93'},
mach:'85%',weld:'גרוע — S גורם Hot Crack',equiv:{EN:"1.4305",DIN:"X8CrNiS18-9",JIS:"SUS303"},stds:'ASTM A582 / EN 10088-3',forms:'מוט · חוט',makers:'Outokumpu · Carpenter · Sandvik · Valbruna',
det:'<b>הרכב:</b> 17-19%Cr · 8-10%Ni · 0.15%S min<br><b>שימוש:</b> ברגים, ציר — הכי נוח לעיבוד בין SS. חריטה בקרביד: Vc=130-220 m/min.<br><b>ריתוך:</b> לא! S → סדיקה.'},
{id:'304',name:'AISI 304 / 304L',group:'נירוסטה אוסטניטית',color:'#3fb950',props:{RM:'515–620 MPa',Rp0:'205–310 MPa',HB:'129–201',E:'200 GPa',A:'40%',ρ:'7.93'},
mach:'45%',weld:'טובה — ER308L',
equiv:{EN:"1.4301 / 1.4307",DIN:"X5CrNi18-10 / X2CrNi18-9",JIS:"SUS304"},stds:'ASTM A240 / EN 10088-2 / JIS G4305',forms:'לוח · מוט · צינור · פרופיל',makers:'Outokumpu · Acerinox · Aperam · POSCO · Valbruna',
det:'<b>הרכב:</b> 17-19%Cr · 8-10.5%Ni · 0.08%C (304L: 0.03%C)<br><b>שימוש:</b> מזון, ריפואי, בנייה. הנפוץ ביותר! לא לכלוריד גבוה.<br><b>עיבוד:</b> קשה. חריטה בקרביד: Vc=130-220 m/min.'},
{id:'304h',name:'AISI 304H',group:'נירוסטה C גבוה',color:'#3fb950',props:{RM:'515–620 MPa',Rp0:'205–310 MPa',HB:'—',E:'200 GPa',A:'40%',ρ:'7.93'},
mach:'40%',weld:'טובה',
equiv:{EN:"1.4948",DIN:"X6CrNi18-10",JIS:"SUS304H"},stds:'ASTM A240 / ASME SA-240',forms:'לוח · צינור',makers:'Outokumpu · Aperam · Valbruna',
det:'<b>שימוש:</b> מיכלים בטמפ\' גבוהה >425°C. C גבוה מונע Sensitization. לא מתחת ל-425°C!'},
{id:'309',name:'AISI 309 / 309S',group:'נירוסטה חום גבוה',color:'#3fb950',props:{RM:'515–620 MPa',Rp0:'205–310 MPa',HB:'150–190',E:'200 GPa',A:'40%',ρ:'7.90'},
mach:'45%',weld:'מצוינת — ER309L',
equiv:{EN:"1.4833",DIN:"X12CrNi23-13",JIS:"SUS309S"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · חוט ריתוך',makers:'Outokumpu · Aperam · Valbruna',
det:'<b>הרכב:</b> 22-24%Cr · 12-15%Ni<br><b>שימוש:</b> תנורים עד 1095°C, חוט ריתוך 309 לחיבור SS על פלדה רגילה!'},
{id:'310',name:'AISI 310 / 310S',group:'נירוסטה חום קיצוני',color:'#3fb950',props:{RM:'515–620 MPa',Rp0:'205–310 MPa',HB:'150–190',E:'200 GPa',A:'40%',ρ:'7.98'},
mach:'35%',weld:'טובה — ER310',
equiv:{EN:"1.4845",DIN:"X8CrNi25-21",JIS:"SUS310S"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · מוט · צינור',makers:'Outokumpu · Aperam · VDM · Valbruna',
det:'<b>הרכב:</b> 24-26%Cr · 19-22%Ni<br><b>שימוש:</b> תנורים עד 1150°C, עמיד Carburization.<br><b>עיבוד:</b> קשה מאוד. '},
{id:'316',name:'AISI 316 / 316L',group:'נירוסטה Mo-אוסטניטית',color:'#3fb950',props:{RM:'485–620 MPa',Rp0:'170–310 MPa',HB:'129–217',E:'200 GPa',A:'40%',ρ:'7.99'},
mach:'40%',weld:'מצוינת — ER316L',
equiv:{EN:"1.4401 / 1.4404",DIN:"X5CrNiMo17-12-2 / X2CrNiMo17-12-2",JIS:"SUS316 / SUS316L"},stds:'ASTM A240 / EN 10088-2 / ISO 15510',forms:'לוח · מוט · צינור · פיטינגים',makers:'Outokumpu · Acerinox · Aperam · POSCO · Valbruna',
det:'<b>הרכב:</b> 16-18%Cr · 10-14%Ni · 2-3%Mo · 0.03%C (316L)<br><b>שימוש:</b> ים, כימיה, רפואה — עדיף על 304 בסביבות אגרסיביות.<br><b>ריתוך:</b> חוט 316L.'},
{id:'316ti',name:'AISI 316Ti',group:'נירוסטה Ti-stabilized',color:'#3fb950',props:{RM:'485–620 MPa',Rp0:'170–310 MPa',HB:'140–200',E:'200 GPa',A:'40%',ρ:'8.00'},
mach:'40%',weld:'מצוינת',
equiv:{EN:"1.4571",DIN:"X6CrNiMoTi17-12-2",JIS:"SUS316Ti"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · צינור',makers:'Outokumpu · Aperam · ThyssenKrupp · Valbruna',
det:'<b>הרכב:</b> 316 + Ti — מייצב מול IGC<br><b>שימוש:</b> מיכלים כימיים בטמפ\' גבוהה. ריתוך מרובה ללא PWHT.'},
{id:'317l',name:'AISI 317L',group:'נירוסטה Mo גבוה',color:'#3fb950',props:{RM:'515–620 MPa',Rp0:'205–310 MPa',HB:'145–190',E:'200 GPa',A:'40%',ρ:'8.00'},
mach:'40%',weld:'טובה',
equiv:{EN:"1.4438",DIN:"X2CrNiMo18-15-4",JIS:"SUS317L"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · מוט',makers:'Outokumpu · Aperam · Valbruna',
det:'<b>הרכב:</b> 18-20%Cr · 11-15%Ni · 3-4%Mo — Mo גבוה מ-316<br><b>שימוש:</b> עיסת נייר, מגדלי שחרור, חומצה.'},
{id:'321',name:'AISI 321',group:'נירוסטה Ti-stabilized',color:'#3fb950',props:{RM:'515–620 MPa',Rp0:'205–310 MPa',HB:'160–190',E:'200 GPa',A:'40%',ρ:'7.92'},
mach:'42%',weld:'מצוינת — Ti Stabilized',
equiv:{EN:"1.4541",DIN:"X6CrNiTi18-10",JIS:"SUS321"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · צינור · מוט',makers:'Outokumpu · Aperam · ATI · Valbruna',
det:'<b>הרכב:</b> 17-19%Cr · 9-12%Ni · 0.7%Ti min<br><b>שימוש:</b> מחליפי חום עד 870°C. Ti מונע IGC.'},
{id:'347',name:'AISI 347',group:'נירוסטה Nb-stabilized',color:'#3fb950',props:{RM:'515–620 MPa',Rp0:'205–310 MPa',HB:'160–190',E:'200 GPa',A:'40%',ρ:'7.96'},
mach:'42%',weld:'מצוינת — Nb Stabilized',
equiv:{EN:"1.4550",DIN:"X6CrNiNb18-10",JIS:"SUS347"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · צינור',makers:'Outokumpu · Aperam · ThyssenKrupp · Valbruna',
det:'<b>הרכב:</b> 17-19%Cr · 9-13%Ni · Nb<br><b>שימוש:</b> תעופה, מיכלי גרעין. Nb מייצב. חוט 347. מועדף ל-321 בתעופה.'},
{id:'410',name:'AISI 410',group:'נירוסטה מרטנסיטית',color:'#2ea44f',props:{RM:'480–830 MPa',Rp0:'275–620 MPa',HB:'147–262',E:'200 GPa',A:'20%',ρ:'7.75'},
mach:'55%',weld:'בינונית — Preheat',
equiv:{EN:"1.4006",DIN:"X12Cr13",JIS:"SUS410"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · מוט · צינור',makers:'Outokumpu · AK Steel · Valbruna',
det:'<b>הרכב:</b> 11.5-13.5%Cr · 0.15%C max · מגנטי<br><b>שימוש:</b> שסתומים, גלי משאבות — SS ניתן להקשחה!<br><b>ט"ח:</b> 980°C → Oil/Air Quench → Temper → HRC 25-45.'},
{id:'416',name:'AISI 416',group:'נירוסטה מרטנסיטית עיבוד-חופשי',color:'#2ea44f',props:{RM:'515–800 MPa',Rp0:'275–620 MPa',HB:'155–255',E:'200 GPa',A:'20%',ρ:'7.75'},
mach:'85%',weld:'גרוע',
equiv:{EN:"1.4005",DIN:"X12CrS13",JIS:"SUS416"},stds:'ASTM A582 / EN 10088-3',forms:'מוט בלבד',makers:'Outokumpu · Carpenter · Valbruna',
det:'<b>הרכב:</b> 12-14%Cr · 0.15%C · 0.15%S min<br><b>שימוש:</b> בורגי SS, ציר — הכי קל לעיבוד מרטנסיטי SS. <br><b>ריתוך:</b> לא! S → סדיקה.'},
{id:'420',name:'AISI 420',group:'נירוסטה מרטנסיטית',color:'#2ea44f',props:{RM:'586–1900 MPa',Rp0:'414–1650 MPa',HB:'195 → HRC 50-56',E:'200 GPa',A:'25–8%',ρ:'7.73'},
mach:'65%',weld:'קשה — Preheat 200C',
equiv:{EN:"1.4021 (ולפי הפחמן גם 1.4028 / 1.4034)",DIN:"X20Cr13",JIS:"SUS420J1"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · מוט',makers:'Outokumpu · Aperam · Valbruna',
det:'<b>הרכב:</b> 12-14%Cr · 0.15-0.45%C<br><b>שימוש:</b> סכינים, כלים כירורגיים.<br><b>ט"ח:</b> 980°C → Oil Quench → Temper → HRC 50-56.'},
{id:'440a',name:'AISI 440A',group:'נירוסטה מרטנסיטית',color:'#2ea44f',props:{RM:'725–1790 MPa',Rp0:'415–1650 MPa',HB:'220 → HRC 55-57',E:'200 GPa',A:'20%',ρ:'7.68'},
mach:'55%',weld:'קשה',
equiv:{EN:"1.4109",JIS:"SUS440A"},stds:'ASTM A240',forms:'לוח · מוט',makers:'Carpenter · Böhler · Valbruna',
det:'<b>הרכב:</b> 16-18%Cr · 0.60-0.75%C<br><b>שימוש:</b> סכינים ניתנים לחד — פשרה בין 420 ל-440C.'},
{id:'440c',name:'AISI 440C',group:'נירוסטה מרטנסיטית קשה',color:'#2ea44f',props:{RM:'760–1900 MPa',Rp0:'450–1860 MPa',HB:'269 → HRC 58-60',E:'200 GPa',A:'14%',ρ:'7.65'},
mach:'50%',weld:'לא מומלץ',
equiv:{EN:"1.4125",DIN:"X105CrMo17",JIS:"SUS440C"},stds:'ASTM A240 / AMS 5630',forms:'מוט · לוח',makers:'Carpenter · Böhler N695 · Sandvik · Valbruna',
det:'<b>הרכב:</b> 16-18%Cr · 0.95-1.20%C — הקשיח ביותר מבין SS<br><b>שימוש:</b> מסבי גלילים SS, להבי סכינים.<br><b>ט"ח:</b> 1010°C → Quench → Temper 150°C → HRC 58-60.'},
{id:'431',name:'AISI 431',group:'נירוסטה מרטנסיטית',color:'#2ea44f',props:{RM:'860–1035 MPa',Rp0:'655–760 MPa',HB:'260–310',E:'200 GPa',A:'15%',ρ:'7.70'},
mach:'45%',weld:'קשה — Preheat 150-260°C',
equiv:{EN:"1.4057",DIN:"X17CrNi16-2",JIS:"SUS431"},stds:'ASTM A276 / AMS 5628',forms:'מוט · פורג׳',makers:'Carpenter · Böhler · Villares',
det:'<b>הרכב:</b> 16%Cr-2%Ni — ניקל מוסיף עמידות קורוזיה + קשיחות על 410/420.<br><b>שימוש:</b> צירי משאבות ימיות, בורגי מדחפים, ציוד ימי בעומס — חוזק גבוה + עמידות סבירה במים מלוחים.<br><b>ט"ח:</b> Austenitize 980°C → Quench שמן → Temper 550-600°C → HRC 30-35 (מבנה שירות).'},
{id:'174ph',name:'17-4 PH (630)',group:'נירוסטה PH מרטנסיטי',color:'#1a7f37',props:{RM:'930–1310 MPa',Rp0:'725–1170 MPa',HB:'293–415',E:'197 GPa',A:'6–17%',ρ:'7.78'},
mach:'50%',weld:'מצוינת',
equiv:{EN:"1.4542",DIN:"X5CrNiCuNb16-4",JIS:"SUS630"},stds:'ASTM A564 / AMS 5604 / EN 10088-3',forms:'לוח · מוט · פורג׳',makers:'Carpenter · Outokumpu · ATI · Valbruna',
det:'<b>הרכב:</b> 15-17.5%Cr · 3-5%Ni · 3-5%Cu · Nb<br><b>שימוש:</b> תעופה, ים, רפואה. חוזק גבוה + עמידות קורוזיה.<br><b>ט"ח:</b> H900: 480°C/1h → HRC 44. H1150: 620°C/4h → HRC 33.'},
{id:'a286',name:'A286 (S66286)',group:'סגסוגת-על על בסיס ברזל',color:'#1a7f37',props:{RM:'≥895 MPa (A453 Gr. 660)',Rp0:'≥585 MPa (A453 Gr. 660)',E:'201 GPa',A:'≥15%',ρ:'7.94'},
mach:'35%',weld:'בינונית — רגישה לסדיקה',
equiv:{UNS:"S66286",ASTM:"A453 Gr. 660"},stds:'ASTM A453 Gr. 660',forms:'מוט · חוט · פח · פורג׳',makers:'Carpenter · ATI · VDM',
det:'<b>הרכב:</b> 15%Cr · 25.5%Ni · 1.2%Mo · 2.1%Ti · 0.30%V · 0.006%B (נומינלי)<br><b>שימוש:</b> ברגים ומחברים בתעופה, חלקי מנועי סילון עד ~700°C — לא מגנטית.<br><b>ט״ח:</b> המסה ~980°C + הזדקנות ~720°C.'},
{id:'155ph',name:'15-5 PH',group:'נירוסטה PH מרטנסיטי',color:'#1a7f37',props:{RM:'1000–1310 MPa',Rp0:'790–1170 MPa',HB:'293–415',E:'197 GPa',A:'8–16%',ρ:'7.78'},
mach:'50%',weld:'מצוינת',
equiv:{EN:"1.4545"},stds:'ASTM A564 / AMS 5659',forms:'לוח · מוט',makers:'Carpenter · ATI · Valbruna',
det:'<b>שימוש:</b> כמו 17-4PH אבל עמידות Impact טובה יותר. תעופה, שמן/גז.'},
{id:'138ph',name:'13-8 PH / XM-13',group:'נירוסטה PH מרטנסיטי',color:'#1a7f37',props:{RM:'1000–1450 MPa',Rp0:'930–1380 MPa',HB:'295–430',E:'200 GPa',A:'6–12%',ρ:'7.78'},
mach:'45%',weld:'מצוינת',
equiv:{EN:"1.4534",DIN:"X3CrNiMoAl13-8-2"},stds:'AMS 5629 / ASTM A564',forms:'לוח · מוט',makers:'Carpenter Custom 465 · ATI',
det:'<b>שימוש:</b> תעופה קריטי — חוזק הגבוה ביותר בין SS PH. Landing gear.<br><b>ט"ח:</b> H950: 510°C/4h → HRC 47.'},
{id:'ph157mo',name:'PH 15-7Mo',group:'נירוסטה PH חצי-אוסטניטי',color:'#1a7f37',props:{RM:'860–1650 MPa',Rp0:'520–1520 MPa',HB:'220–450',E:'200 GPa',A:'3–20%',ρ:'7.78'},
mach:'45%',weld:'טובה',
equiv:{EN:"1.4532"},stds:'AMS 5520 / ASTM A693',forms:'רצועה · לוח',makers:'Outokumpu · Aperam · ATI',
det:'<b>שימוש:</b> קפיצי SS חוזק גבוה, מסננים — Semi-Austenitic. ניתן לגלגל ואז לייצב.'},
{id:'2205',name:'2205 Duplex',group:'נירוסטה דופלקס',color:'#1a7f37',props:{RM:'620–880 MPa',Rp0:'450–620 MPa',HB:'270–290',E:'200 GPa',A:'25%',ρ:'7.82'},
mach:'40%',weld:'טובה — ER2209',
equiv:{EN:"1.4462",DIN:"X2CrNiMoN22-5-3",JIS:"SUS329J3L"},stds:'ASTM A240 / EN 10088-2 / NACE MR0175',forms:'לוח · מוט · צינור',makers:'Outokumpu · Sandvik SAF 2205 · Acerinox · Valbruna',
det:'<b>הרכב:</b> 21-23%Cr · 4.5-6.5%Ni · 2.5-3.5%Mo · N<br><b>שימוש:</b> נפט/גז, כימיה — כוח פי 2 מ-304 + עמידות SCC.'},
{id:'2507',name:'2507 Super Duplex',group:'נירוסטה סופר-דופלקס',color:'#1a7f37',props:{RM:'795–900 MPa',Rp0:'550–680 MPa',HB:'310–320',E:'200 GPa',A:'15–25%',ρ:'7.82'},
mach:'30%',weld:'טובה — ER2594',
equiv:{EN:"1.4410",DIN:"X2CrNiMoN25-7-4"},stds:'ASTM A240 / EN 10088-2 / NACE',forms:'לוח · מוט · צינור',makers:'Outokumpu · Sandvik SAF 2507 · Acerinox · Valbruna',
det:'<b>שימוש:</b> ים עמוק, תנאים קשים ביותר. PREN>40.'},
{id:'904l',name:'904L Super Austenitic',group:'נירוסטה סופר-אוסטניטי',color:'#1a7f37',props:{RM:'490–690 MPa',Rp0:'220–350 MPa',HB:'140–200',E:'200 GPa',A:'35%',ρ:'7.95'},
mach:'35%',weld:'טובה',equiv:{EN:"1.4539",DIN:"X1NiCrMoCu25-20-5",JIS:"SUS890L"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · צינור',makers:'Outokumpu · Aperam · Valbruna',
det:'<b>הרכב:</b> 19-23%Cr · 23-28%Ni · 4-5%Mo · Cu — Ni גבוה מאוד!<br><b>שימוש:</b> חומצה גפריתנית, זרחנית, ים קיצוני.'},
{id:'al1100',name:'AL 1100-H14',group:'אלומיניום טהור 99%+',color:'#58a6ff',props:{RM:'110–145 MPa',Rp0:'95–105 MPa',HB:'32',E:'69 GPa',A:'12%',ρ:'2.71'},
mach:'85%',weld:'מצוינת',
equiv:{EN:"EN AW-1100 (Al99.0Cu)",JIS:"A1100"},stds:'ASTM B209 / EN 485-2',forms:'לוח · פויל · צינור',makers:'Novelis · Constellium · Aleris · Alcoa · Kaiser',
det:'<b>שימוש:</b> כלי מזון, מחליפי חום, מוליכים. IACS 101%.<br><b>עיבוד:</b> מצוין. חריטה בקרביד: Vc=300-800 m/min.'},
{id:'al2011',name:'AL 2011-T3',group:'אלומיניום Cu עיבוד-חופשי',color:'#58a6ff',props:{RM:'370–405 MPa',Rp0:'295–310 MPa',HB:'95–100',E:'70 GPa',A:'15%',ρ:'2.83'},
mach:'85%',weld:'לא מומלץ',
equiv:{EN:"3.1655",DIN:"AlCu6BiPb",JIS:"A2011"},stds:'ASTM B210 / EN 573-3',forms:'מוט · פרופיל (גריזה בלבד)',makers:'Aleris · Constellium · Hydro · Alcoa',
det:'<b>שימוש:</b> חלקי מחרטה — ה-Al הכי קל לעיבוד! חריטה בקרביד: Vc=300-800 m/min. שבבים מתפוררים.'},
{id:'al2024',name:'AL 2024-T4',group:'אלומיניום Cu-Mg תעופה',color:'#58a6ff',props:{RM:'470–480 MPa',Rp0:'325–345 MPa',HB:'120',E:'73.1 GPa',A:'18%',ρ:'2.78'},
mach:'75%',weld:'לא מומלץ — Hot Cracking',
equiv:{EN:"3.1355",DIN:"AlCuMg2",JIS:"A2024"},stds:'ASTM B209 / AMS 2770 / EN 485-2',forms:'לוח · מוט · פרופיל',makers:'Alcoa · Novelis · Constellium · Kaiser',
det:'<b>שימוש:</b> גוף מטוסים (fuselage skin, wing upper surface).<br><b>ריתוך:</b> לא! סדיקה חמה. ריבוט!'},
{id:'al3003',name:'AL 3003-H14',group:'אלומיניום Mn כללי',color:'#58a6ff',props:{RM:'150–180 MPa',Rp0:'115–145 MPa',HB:'40–47',E:'69 GPa',A:'8%',ρ:'2.73'},
mach:'75%',weld:'מצוינת',
equiv:{EN:"3.0517",DIN:"AlMn1Cu",JIS:"A3003"},stds:'ASTM B209 / EN 485-2',forms:'לוח · צינור',makers:'Novelis · Aleris · Hydro · Alcoa · Kaiser',
det:'<b>שימוש:</b> כיסויים, תכולות מזון, צינורות. זול וגמיש.<br><b>ריתוך:</b> TIG/MIG עם 1100.'},
{id:'al5005',name:'AL 5005-H34',group:'אלומיניום Mg קל',color:'#58a6ff',props:{RM:'130–185 MPa',Rp0:'95–160 MPa',HB:'36–51',E:'69 GPa',A:'8%',ρ:'2.70'},
mach:'70%',weld:'מצוינת',
equiv:{EN:"3.3315",DIN:"AlMg1",JIS:"A5005"},stds:'ASTM B209 / EN 485-2',forms:'לוח · פרופיל',makers:'Novelis · Hydro · Alcoa · Kaiser',
det:'<b>שימוש:</b> חזיתות ארכיטקטוניות. אנודיזציה נקייה מאוד! עדיף על 6063 למראה.'},
{id:'al5052',name:'AL 5052-H32',group:'אלומיניום Mg ים',color:'#58a6ff',props:{RM:'230–260 MPa',Rp0:'195–210 MPa',HB:'60',E:'70.3 GPa',A:'12%',ρ:'2.68'},
mach:'60%',weld:'טובה',
equiv:{EN:"3.3523",DIN:"AlMg2.5",JIS:"A5052"},stds:'ASTM B209 / EN 485-2',forms:'לוח · רצועה',makers:'Novelis · Aleris · UACJ · Alcoa · Kaiser',
det:'<b>שימוש:</b> סירות, ים, מיכלי לחץ. עמידות קורוזיה מצוינת.<br><b>ריתוך:</b> TIG/MIG עם 5356.'},
{id:'al5083',name:'AL 5083-H111',group:'אלומיניום Mg ים גבוה',color:'#58a6ff',props:{RM:'275–350 MPa',Rp0:'125–200 MPa',HB:'75',E:'70.3 GPa',A:'16%',ρ:'2.66'},
mach:'45%',weld:'מצוינת — ER5356',
equiv:{EN:"3.3547",DIN:"AlMg4.5Mn",JIS:"A5083"},stds:'ASTM B209 / EN 485-2',forms:'לוח · מוט · מבנה ים',makers:'Hydro · Novelis · Aleris · UACJ · Alcoa · Kaiser',
det:'<b>שימוש:</b> ספינות, רכבות, מיכלי LNG קריוגני — החזק ביותר מ-5xxx.<br><b>ריתוך:</b> TIG/MIG עם 5183.'},
{id:'al5086',name:'AL 5086-H112',group:'אלומיניום Mg ים בינוני',color:'#58a6ff',props:{RM:'240–290 MPa',Rp0:'95–205 MPa',HB:'65–75',E:'71 GPa',A:'14%',ρ:'2.66'},
mach:'50%',weld:'מצוינת',
equiv:{EN:"3.3545",DIN:"AlMg4",JIS:"A5086"},stds:'ASTM B209 / EN 485-2',forms:'לוח · צינור',makers:'Hydro · Novelis · Alcoa · Kaiser',
det:'<b>שימוש:</b> ספינות, מאגרי לחץ ים — בין 5052 ל-5083 בחוזק.'},
{id:'al6061',name:'AL 6061-T6',group:'אלומיניום Al-Mg-Si',color:'#58a6ff',props:{RM:'310 MPa',Rp0:'276 MPa',HB:'95',E:'68.9 GPa',A:'12%',ρ:'2.71'},
mach:'90%',weld:'טובה — ER4043',
equiv:{EN:"3.3211",DIN:"AlMg1SiCu",JIS:"A6061"},stds:'ASTM B209 / EN 485-2 / AMS 2770',forms:'לוח · מוט · פרופיל · צינור',makers:'Novelis · Aleris · Constellium · Hydro · Alcoa · Kaiser',
det:'<b>שימוש:</b> מבנים, שלדות, פרופילים — הנפוץ ביותר.<br><b>עיבוד:</b> מצוין! חריטה בקרביד: Vc=300-800 m/min.'},
{id:'al6063',name:'AL 6063-T6',group:'אלומיניום פרופילים',color:'#58a6ff',props:{RM:'205–240 MPa',Rp0:'170–190 MPa',HB:'60–73',E:'69.3 GPa',A:'12%',ρ:'2.70'},
mach:'95%',weld:'טובה — ER4043',
equiv:{EN:"3.3206",DIN:"AlMgSi0.5",JIS:"A6063"},stds:'ASTM B221 / EN 755-2',forms:'פרופיל דחיסה · צינור',makers:'Hydro · Constellium · Aleris · Norsk · Alcoa · Kaiser',
det:'<b>שימוש:</b> פרופילים ארכיטקטוניים, חלונות. אנודיזציה מצוינת!'},
{id:'al6082',name:'AL 6082-T6',group:'אלומיניום Si-Mg-Mn',color:'#58a6ff',props:{RM:'310 MPa',Rp0:'260 MPa',HB:'95',E:'70 GPa',A:'10%',ρ:'2.71'},
mach:'80%',weld:'טובה — ER4043',
equiv:{EN:"3.2315",DIN:"AlSi1MgMn"},stds:'EN 485-2 / EN 755-2',forms:'לוח · פרופיל · מוט · צינור',makers:'Hydro · Constellium · Aleris · Alcoa · Kaiser',
det:'<b>שימוש:</b> פרופילים מבניים (EU) — חוזק גבוה מ-6061 מעט. גשרים, רצפות.'},
{id:'al7050',name:'AL 7050-T7451',group:'אלומיניום לוחות עבים',color:'#58a6ff',props:{RM:'496–531 MPa',Rp0:'434–469 MPa',HB:'143',E:'71 GPa',A:'11%',ρ:'2.83'},
mach:'60%',weld:'לא מומלץ',
equiv:{EN:"3.4144",ASTM:"7050",AMS:"4342"},stds:'ASTM B209 / AMS 4342',forms:'לוח · מוט',makers:'Alcoa · Constellium · VSMPO · Kaiser',
det:'<b>שימוש:</b> לוחות עבים (50-150mm) תעופה — עמידות SCC עדיפה על 7075.'},
{id:'al7068',name:'AL 7068-T6511',group:'אלומיניום Al-Zn חזק ביותר',color:'#58a6ff',props:{RM:'710 MPa',Rp0:'683 MPa',HB:'185',E:'72 GPa',A:'9%',ρ:'2.85'},
mach:'55%',weld:'לא מומלץ',
equiv:{ASTM:"7068",AMS:"4331"},stds:'AMS 4331',forms:'מוט · פורג׳',makers:'Alcoa · Constellium',
det:'<b>שימוש:</b> ביטחוני ותעופה — RM>680 MPa! החזק ביותר מבין Al הנגיש.'},
{id:'al7075',name:'AL 7075-T6',group:'אלומיניום Al-Zn תעופה',color:'#58a6ff',props:{RM:'503–572 MPa',Rp0:'434–503 MPa',HB:'150',E:'71.7 GPa',A:'11%',ρ:'2.81'},
mach:'70%',weld:'לא מומלץ — FSW',
equiv:{EN:"3.4365",DIN:"AlZnMgCu1.5",JIS:"A7075"},stds:'ASTM B209 / AMS 2770 / EN 485-2',forms:'לוח · מוט · פרופיל',makers:'Alcoa · Novelis · Constellium · UACJ · Kaiser',
det:'<b>שימוש:</b> תעופה קריטי, ביטחון — חוזק/משקל מצוין.<br><b>ריתוך:</b> לא! SCC + Hot Cracking.'},
{id:'c110',name:'C110 נחושת ETP',group:'נחושת טהורה',color:'#e8894f',props:{RM:'220–275 MPa',Rp0:'70–145 MPa',HB:'40–90',E:'120 GPa',A:'25–50%',ρ:'8.96'},
mach:'20%',weld:'טובה — Silicon Bronze',
equiv:{EN:"CW004A",DIN:"E-Cu58",JIS:"C1100"},stds:'ASTM B152 / EN 1652 / ISO 197',forms:'לוח · רצועה · חוט · מוט',makers:'Aurubis · Wieland · Mitsubishi Materials',
det:'<b>שימוש:</b> מוליכים חשמליים, PCB, מחזירי חום. IACS 101%.<br><b>ריתוך:</b> preheat 300-400°C!'},
{id:'c145',name:'C14500 (CW118C) נחושת-טלוריום',group:'נחושת לעיבוד שבבי',color:'#e8894f',props:{RM:'240–330 MPa (לפי מצב)',E:'115 GPa',ρ:'8.94'},
mach:'85%',weld:'בינונית',
equiv:{EN:"CW118C (CuTeP)",UNS:"C14500"},stds:'ASTM B124 / ASTM B301',forms:'מוט · פרופיל',makers:'Wieland · Concast · KME',
det:'<b>הרכב:</b> 0.40–0.7%Te · 0.004–0.012%P · Cu+Te≥99.90<br><b>שימוש:</b> מחברים חשמליים, טרמינלים, חלקי ריתוך ומוליכים מעובדים — מוליכות גבוהה עם עיבוד שבבי טוב.<br><b>עיבוד:</b> דירוג 85% (לעומת כ-20% בנחושת טהורה).'},
{id:'c220',name:'C220 ברונזה מסחרית 90/10',group:'נחושת-אבץ',color:'#e8894f',props:{RM:'275–480 MPa',Rp0:'70–380 MPa',HB:'55–145',E:'115 GPa',A:'6–45%',ρ:'8.80'},
mach:'30%',weld:'בינונית',
equiv:{EN:"CW502L",DIN:"CuZn10",JIS:"C2200"},stds:'ASTM B36 / EN 1652',forms:'לוח · רצועה',makers:'Wieland · Aurubis · Olin Brass',
det:'<b>שימוש:</b> תכשיטים, מדליות, עיצוב — צבע זהב-ורדרד.'},
{id:'c260',name:'C260 פליז Cartridge 70/30',group:'פליז',color:'#e8894f',props:{RM:'300–550 MPa',Rp0:'75–420 MPa',HB:'60–170',E:'110 GPa',A:'10–66%',ρ:'8.53'},
mach:'30%',weld:'בינונית',
equiv:{EN:"CW505L",DIN:"CuZn30",JIS:"C2600"},stds:'ASTM B36 / EN 1652',forms:'לוח · רצועה · צינור',makers:'Wieland · Aurubis · Olin',
det:'<b>שימוש:</b> תרמילי כדורים, חלקים עיבוד קר. '},
{id:'c280',name:'C280 Muntz Metal 60/40',group:'פליז',color:'#e8894f',props:{RM:'370–510 MPa',Rp0:'145–415 MPa',HB:'85–100',E:'100 GPa',A:'15–45%',ρ:'8.39'},
mach:'40%',weld:'בינונית',
equiv:{EN:"CW509L (CuZn40)",DIN:"CuZn40",JIS:"C2800"},stds:'ASTM B36 / EN 1652',forms:'לוח · רצועה',makers:'Wieland · Aurubis',
det:'<b>שימוש:</b> חיפוי ספינות (Anti-fouling), צינורות תעשייתיים.'},
{id:'c360',name:'C360 פליז עיבוד-חופשי',group:'פליז',color:'#e8894f',props:{RM:'340–420 MPa',Rp0:'125–310 MPa',HB:'78–98',E:'97 GPa',A:'18–25%',ρ:'8.50'},
mach:'100% (baseline)',weld:'גרוע — Pb',equiv:{EN:"CW603N (CuZn36Pb3)"},stds:'ASTM B16 / EN 12164',forms:'מוט · פרופיל · חוט',makers:'Wieland · Aurubis · Mueller',
det:'<b>שימוש:</b> ברגים, אומים, ברזים — הכי קל לעיבוד! חריטה בקרביד: Vc=250-500 m/min.'},
{id:'c377',name:'C37700 פליז לחישול',group:'פליז',color:'#e8894f',props:{RM:'—',ρ:'8.44'},
mach:'80%',weld:'גרוע — Pb',
equiv:{UNS:"C37700",EN:"CW617N (CuZn40Pb2, קרוב)"},stds:'ASTM B124 / ASTM B283',forms:'מוט לחישול · חלקים מחושלים',makers:'Wieland · Mueller · Chase',
det:'<b>הרכב:</b> 58.0–61.0%Cu · 1.5–2.5%Pb · Fe≤0.30 · Zn יתרה<br><b>שימוש:</b> חלקים מחושלים בחום: ברזים, שסתומים לגז ולמים, אביזרי אינסטלציה — הפליז הסטנדרטי לחישול.<br><b>מבנה:</b> אלפא+בטא, נוח מאוד לחישול חם.'},
{id:'cuzn39pb3',name:'CuZn39Pb3 (CW614N) פליז עיבוד-חופשי',group:'פליז',color:'#e8894f',props:{RM:'380–500 MPa',Rp0:'160–390 MPa',E:'96 GPa',ρ:'8.47'},
mach:'100%',weld:'גרוע — Pb',
equiv:{DIN:"2.0401",BS:"CZ121",ASTM:"C38500 (קרוב)"},stds:'EN 12164 / EN 12165',forms:'מוט · פרופיל · חוט',makers:'Wieland · Aurubis · KME',
det:'<b>הרכב:</b> 57.0–59.0%Cu · 2.5–3.5%Pb · Zn יתרה (נקרא גם MS58)<br><b>שימוש:</b> חלקים מעובדים במחרטות אוטומטיות, אביזרי אינסטלציה, מנעולים — הפליז הנפוץ ביותר לעיבוד באירופה.<br><b>מבנה:</b> אלפא+בטא, נוח לחישול חם.'},
{id:'c464',name:'C464 Naval Brass',group:'פליז ימי',color:'#e8894f',props:{RM:'370–580 MPa',Rp0:'170–440 MPa',HB:'87–170',E:'103 GPa',A:'15–40%',ρ:'8.41'},
mach:'40%',weld:'בינונית',
equiv:{EN:"CW712R (CuZn36Sn1Pb)",JIS:"C4640"},stds:'ASTM B171 / EN 12163',forms:'לוח · מוט',makers:'Wieland · Olin',
det:'<b>שימוש:</b> צינורות ים, ציוד ימי — Sn מגן מ-Dezincification.'},
{id:'c510',name:'C510 ברונזה זרחן 5%',group:'ברונזה Phosphor',color:'#e8894f',props:{RM:'330–690 MPa',Rp0:'130–550 MPa',HB:'65–185',E:'110 GPa',A:'10–64%',ρ:'8.86'},
mach:'20%',weld:'בינונית',
equiv:{EN:"CW451K (CuSn5)",DIN:"CuSn5"},stds:'ASTM B103 / EN 1652',forms:'לוח · רצועה · מוט',makers:'Wieland · Aurubis · Diehl',
det:'<b>שימוש:</b> קפיצים חשמליים, מגעים, מסבי מחוון.'},
{id:'c521',name:'C521 ברונזה זרחן 8%',group:'ברונזה Phosphor',color:'#e8894f',props:{RM:'400–760 MPa',Rp0:'170–620 MPa',HB:'80–210',E:'110 GPa',A:'6–55%',ρ:'8.80'},
mach:'20%',weld:'בינונית',
equiv:{EN:"CW453K",DIN:"CuSn8"},stds:'ASTM B103 / EN 1652',forms:'לוח · רצועה · קפיצים',makers:'Wieland · Aurubis · Diehl',
det:'<b>שימוש:</b> קפיצים חוזק גבוה, מגעים בתדר. Sn גבוה = קשיות גבוהה.'},
{id:'c614',name:'C614 ברונזה אלומיניום D',group:'ברונזה אלומיניום',color:'#e8894f',props:{RM:'550–600 MPa',Rp0:'280 MPa',HB:'159–170',E:'117 GPa',A:'18%',ρ:'7.89'},
mach:'60%',weld:'מצוינת',
equiv:{EN:"CW303G (CuAl8Fe3, קרוב)"},stds:'ASTM B169 / EN 1652',forms:'לוח · מוט · פורג׳',makers:'Wieland · Lebronze · KME',
det:'<b>שימוש:</b> גלגלי שיניים, ברגי הנעה — עמידות בלאי + קורוזיה ים + לא מגנטי!'},
{id:'c630',name:'C630 Nickel Al Bronze',group:'ברונזה אלומיניום',color:'#e8894f',props:{RM:'620–720 MPa',Rp0:'280–380 MPa',HB:'170–195',E:'114 GPa',A:'12%',ρ:'7.45'},
mach:'50%',weld:'מצוינת',
equiv:{EN:"CW307G",DIN:"CuAl10Ni5Fe4"},stds:'ASTM B150 / AMS 4640',forms:'מוט · פורג׳ · מסב',makers:'Diehl · Lebronze · Columbia Metals',
det:'<b>שימוש:</b> אימפלרים ימיים, שסתומים תת-ים — עמידות קורוזיה ים + Erosion מעולה!'},
{id:'c655',name:'C655 ברונזה סיליקון',group:'ברונזה Silicon',color:'#e8894f',props:{RM:'370–650 MPa',Rp0:'105–490 MPa',HB:'75–180',E:'100 GPa',A:'3–60%',ρ:'8.53'},
mach:'30%',weld:'מצוינת',
equiv:{EN:"CW116C",DIN:"CuSi3Mn1",JIS:"C6561"},stds:'ASTM B98 / EN 12163',forms:'מוט · חוט · ריתוך',makers:'Wieland · Diehl',
det:'<b>שימוש:</b> ריתוך ברונזה, מיכלי לחץ. ריתוך TIG מצוין!'},
{id:'c932',name:'C932 ברונזה מסבים SAE660',group:'ברונזה Bearing',color:'#e8894f',props:{RM:'250–310 MPa',Rp0:'125–170 MPa',HB:'55–65',E:'83 GPa',A:'20%',ρ:'8.93'},
mach:'70%',weld:'בינונית',
equiv:{EN:"CC493K (CuSn7Zn4Pb7, קרוב)",DIN:"CuSn7ZnPb (ישן)"},stds:'ASTM B584 / ASTM B505 / SAE 660',forms:'יציקה · מסב',makers:'National Bronze · Bunting · Atlas Bronze',
det:'<b>שימוש:</b> בוש מסבים — Self-lubricating (Pb מספק סיכה).'},
{id:'c954',name:'C954 ברונזה Al C',group:'ברונזה אלומיניום',color:'#e8894f',props:{RM:'552–690 MPa',Rp0:'241–379 MPa',HB:'163–195',E:'110 GPa',A:'12%',ρ:'7.64'},
mach:'60%',weld:'מצוינת',
equiv:{EN:"CC331G (CuAl10Fe2-C, קרוב)"},stds:'ASTM B148 / ASTM B505 / AMS 4870',forms:'יציקה · מסב',makers:'National Bronze · Concast · Bunting',
det:'<b>שימוש:</b> בוש מסבים כבדים, גלגל שיניים. עמידות בלאי גבוהה, ניתן ליציקה.'},
{id:'c955',name:'C95500 ברונזת NAB יצוקה',group:'ברונזת אלומיניום',color:'#e8894f',props:{RM:'≥620 MPa (B148)',Rp0:'≥275 MPa (B148)',HB:'≈195',A:'≥6%',ρ:'7.53'},
mach:'50%',weld:'טובה — לא בגז-חמצן',
equiv:{UNS:"C95500"},stds:'ASTM B148 / ASTM B505 / ASTM B271',forms:'יציקה · מוט יצוק רציף · תותב',makers:'Concast · National Bronze · Aviva',
det:'<b>הרכב:</b> 10.0–11.5%Al · 3.0–5.0%Fe · 3.0–5.5%Ni · Mn≤3.5 · Cu≥78<br><b>שימוש:</b> תותבים ומסבים בעומס כבד, גלגלי שיניים, מושבי שסתומים, חלקי נחיתה — חזקה מאוד, ניתנת לטיפול תרמי.<br><b>ט״ח:</b> TQ50 מעלה חוזק (כ-760 MPa).'},
{id:'c958',name:'C95800 ברונזת NAB יצוקה (ימית)',group:'ברונזת אלומיניום',color:'#e8894f',props:{RM:'≥585 MPa (B148)',Rp0:'≥240 MPa (B148)',A:'≥15%',ρ:'7.64'},
mach:'50%',weld:'טובה',
equiv:{UNS:"C95800"},stds:'ASTM B148 / ASTM B505 / ASTM B271',forms:'יציקה · מוט יצוק רציף',makers:'Concast · National Bronze',
det:'<b>הרכב:</b> 8.5–9.5%Al · 3.5–4.5%Fe · 4.0–5.0%Ni · 0.8–1.5%Mn · Cu≥79<br><b>שימוש:</b> מדחפים, משאבות ושסתומים למי ים, חלקים ימיים — עמידות מצוינת לקורוזיה ולקוויטציה במי ים.<br><b>מול C955:</b> פחות אלומיניום — משיכה יותר, חזקה פחות.'},
{id:'ti1',name:'Titanium Grade 1 CP',group:'טיטניום טהור α',color:'#bc8cff',props:{RM:'240 MPa',Rp0:'170 MPa',HB:'80',E:'103 GPa',A:'24%',ρ:'4.51'},
mach:'55%',weld:'מצוינת — ERTi-1',
equiv:{ASTM:"Grade 1",EN:"3.7025"},stds:'ASTM B265 / ASTM B348',forms:'לוח · מוט · צינור · פויל',makers:'TIMET · ATI · Kobe Steel',
det:'<b>שימוש:</b> ציוד ריפואי, כימיה, כיפוף — הטהור ביותר, ביו-compatible מקסימלי.'},
{id:'ti2',name:'Titanium Grade 2 CP',group:'טיטניום טהור α',color:'#bc8cff',props:{RM:'340–440 MPa',Rp0:'275–375 MPa',HB:'120',E:'103 GPa',A:'20%',ρ:'4.51'},
mach:'55%',weld:'מצוינת — ERTi-2',
equiv:{ASTM:"Grade 2",EN:"3.7035"},stds:'ASTM B265 / AMS 4902 / ISO 5832-2',forms:'לוח · מוט · צינור',makers:'TIMET · ATI · VSMPO-AVISMA · Valbruna',
det:'<b>שימוש:</b> שתלים רפואיים, ציוד כימי. ביו-compatible!<br><b>עיבוד:</b> קירור שוטף.'},
{id:'tigr7',name:'Ti Grade 7 (Ti-0.2Pd)',group:'טיטניום טהור + Pd',color:'#bc8cff',props:{RM:'≥345 MPa',Rp0:'≥275 MPa',E:'103 GPa',A:'≥20%',ρ:'4.51'},
mach:'55%',weld:'מצוינת',
equiv:{ASTM:"Grade 7",DIN:"3.7235",UNS:"R52400"},stds:'ASTM B348 / ASTM B265 / ASTM B338',forms:'מוט · לוח · צינור',makers:'TIMET · VSMPO',
det:'<b>הרכב:</b> טיטניום Grade 2 + ‏0.12–0.25%Pd<br><b>שימוש:</b> ציוד כימי בחומצות מחזרות (הידרוכלורית, גופרתית), מחליפי חום — הפלדיום משפר מאוד את העמידות לקורוזיה.<br><b>מכני:</b> כמו Grade 2.'},
{id:'tigr12',name:'Ti Grade 12 (Ti-0.3Mo-0.8Ni)',group:'טיטניום מסוגסג קל',color:'#bc8cff',props:{RM:'≥483 MPa',Rp0:'≥345 MPa',E:'103 GPa',A:'≥18%',ρ:'4.51'},
mach:'50%',weld:'מצוינת',
equiv:{ASTM:"Grade 12",DIN:"3.7105",UNS:"R53400"},stds:'ASTM B348 / ASTM B265 / ASTM B338',forms:'מוט · לוח · צינור',makers:'TIMET · VSMPO',
det:'<b>הרכב:</b> 0.2–0.4%Mo · 0.6–0.9%Ni<br><b>שימוש:</b> מחליפי חום ומכלים בתעשייה הכימית, מי מלח חמים — חזק מ-Grade 2 ועמיד לקורוזיה בסדקים, זול מ-Grade 7.<br><b>יתרון:</b> חלופה זולה לטיטניום עם פלדיום.'},
{id:'ti64',name:'Ti-6Al-4V Grade 5',group:'טיטניום α+β',color:'#bc8cff',props:{RM:'950–1100 MPa',Rp0:'880 MPa',HB:'328',E:'113.8 GPa',A:'14%',ρ:'4.43'},
mach:'30%',weld:'טובה — ERTi-5',equiv:{EN:"3.7165",DIN:"Ti6Al4V",ASTM:"Grade 5"},stds:'ASTM B265 / AMS 4928 / ISO 5832-3',forms:'לוח · מוט · פורג׳ · צינור',makers:'TIMET · ATI · VSMPO-AVISMA · Valbruna',
det:'<b>שימוש:</b> תעופה, רפואה, חלל, ביטחון — חוזק/משקל פנומנלי.<br><b>עיבוד:</b> קשה מאוד! חריטה בקרביד: Vc=35-60 m/min. קירור חובה.'},
{id:'ti64eli',name:'Ti-6Al-4V ELI Grade 23',group:'טיטניום רפואי',color:'#bc8cff',props:{RM:'860 MPa',Rp0:'760 MPa',HB:'290',E:'114 GPa',A:'15%',ρ:'4.43'},
mach:'28%',weld:'מצוינת',equiv:{EN:"3.7165 ELI",ASTM:"Grade 23"},stds:'ASTM F136 / ASTM B265 Grade 23',forms:'לוח · מוט · פורג׳',makers:'TIMET · ATI · Carpenter',
det:'<b>שימוש:</b> שתלים אורתופדיים, לבבות מלאכותיים. ISO 5832-3, ASTM F136.'},
{id:'ti67nb',name:'Ti-6Al-7Nb (R56700)',group:'טיטניום α+β רפואי',color:'#bc8cff',props:{RM:'≥900 MPa',Rp0:'≥800 MPa',E:'≈105–110 GPa',A:'≥10%',ρ:'4.52'},
mach:'30%',weld:'טובה — בהגנה מלאה',
equiv:{UNS:"R56700",ISO:"5832-11"},stds:'ASTM F1295 / ISO 5832-11',forms:'מוט · לוח · צינור',makers:'Bibus (S+D) · ATI',
det:'<b>הרכב:</b> 5.50–6.50%Al · 6.50–7.50%Nb · Ta≤0.50<br><b>שימוש:</b> שתלים אורתופדיים, ברגי עצם ולוחות, שתלי שיניים — ניוביום במקום ונדיום, לתאימות ביולוגית טובה יותר.<br><b>מכני:</b> דומה ל-Ti-6Al-4V.'},
{id:'ti325',name:'Ti-3Al-2.5V Grade 9',group:'טיטניום α+β',color:'#bc8cff',props:{RM:'620–690 MPa',Rp0:'485–550 MPa',HB:'180',E:'103 GPa',A:'15%',ρ:'4.48'},
mach:'50%',weld:'מצוינת',
equiv:{ASTM:"Grade 9",EN:"3.7195"},stds:'ASTM B265 / AMS 4943',forms:'צינור · מוט',makers:'TIMET · ATI · Sandvik',
det:'<b>שימוש:</b> צינורות הידראוליקה תעופה — גמיש יותר מ-Ti64 לכיפוף.'},
{id:'inconel625',name:'Inconel 625',group:'סגסוגת ניקל Ni-Cr-Mo',color:'#9b59b6',props:{RM:'827–1034 MPa',Rp0:'414–758 MPa',HB:'180–280',E:'207 GPa',A:'30%',ρ:'8.44'},
mach:'20%',weld:'מצוינת — ERNiCrMo-3',
equiv:{EN:"2.4856",DIN:"NiCr22Mo9Nb",JIS:"NCF625"},stds:'ASTM B443 / AMS 5599 / ISO 6208',forms:'לוח · מוט · צינור · חוט ריתוך',makers:'Special Metals · Haynes Int. · VDM · Valbruna',
det:'<b>שימוש:</b> מיכלים כימיים, עיגוני ים עמוק, חוט ריתוך.<br><b>עיבוד:</b> קשה מאוד. חריטה בקרביד: Vc=25-45 m/min.'},
{id:'inconel718',name:'Inconel 718',group:'סגסוגת ניקל PH',color:'#9b59b6',props:{RM:'1240–1380 MPa',Rp0:'1035–1170 MPa',HB:'330–400',E:'200 GPa',A:'12%',ρ:'8.22'},
mach:'20%',weld:'טובה — ERNiFeCr-2',
equiv:{EN:"2.4668",DIN:"NiCr19Fe19Nb5Mo3",JIS:"NCF718"},stds:'ASTM B637 / AMS 5596 / EN 10269',forms:'לוח · מוט · פורג׳ · צינור',makers:'Special Metals · ATI · VDM · Allegheny · Valbruna',
det:'<b>שימוש:</b> מנועי סילון, גנרטורים גז — ביצועים עד 650°C.<br><b>עיבוד:</b> קשה מאוד. חריטה בקרביד: Vc=25-45 m/min.'},
{id:'inconelX750',name:'Inconel X-750 (N07750)',group:'סגסוגת ניקל PH',color:'#9b59b6',props:{RM:'≈1200 MPa (מוזדקן, טיפוסי)',Rp0:'≈850 MPa (מוזדקן, טיפוסי)',E:'214 GPa',A:'≈20%',ρ:'8.28'},
mach:'25%',weld:'קשה — רגישה לסדיקה',
equiv:{DIN:"2.4669",UNS:"N07750"},stds:'ASTM B637 / AMS 5698',forms:'מוט · חוט · פח · פורג׳',makers:'Special Metals · VDM',
det:'<b>הרכב:</b> Ni≥70 · 14–17%Cr · 5–9%Fe · 2.25–2.75%Ti · 0.40–1.00%Al · 0.70–1.20%Nb+Ta<br><b>שימוש:</b> קפיצים ומחברים מתת-אפס ועד ~650°C, חלקי טורבינות גז, אטמים מתכתיים, חלקים בכורים.<br><b>ט״ח:</b> מוקשית בהזדקנות (γ׳).'},
{id:'hast',name:'Hastelloy C-276',group:'סגסוגת ניקל כימיה',color:'#9b59b6',props:{RM:'690–800 MPa',Rp0:'280–420 MPa',HB:'185–240',E:'205 GPa',A:'40%',ρ:'8.89'},
mach:'15%',weld:'מצוינת — ERNiCrMo-4',
equiv:{EN:"2.4819",ASTM:"B575",UNS:"N10276"},stds:'ASTM B575 / ASTM B574 / ASTM B622',forms:'לוח · מוט · צינור',makers:'Haynes International · VDM · Special Metals',
det:'<b>שימוש:</b> מיכלי חומצה/כלוריד — עמידות קורוזיה הטובה ביותר.<br><b>עיבוד:</b> קשה מאוד. '},
{id:'monel',name:'Monel 400',group:'סגסוגת ניקל-נחושת',color:'#9b59b6',props:{RM:'480–550 MPa',Rp0:'170–345 MPa',HB:'110–149',E:'180 GPa',A:'35–40%',ρ:'8.80'},
mach:'35%',weld:'טובה',equiv:{EN:"2.4360",DIN:"NiCu30Fe"},stds:'ASTM B127 / AMS 4544',forms:'לוח · מוט · צינור',makers:'Special Metals · VDM · Haynes',
det:'<b>שימוש:</b> ציוד ים, מיכלי HF — עמיד חומצה הידרופלואורית!'},
{id:'nickel200',name:'Nickel 200 (N02200)',group:'ניקל טהור מסחרית',color:'#9b59b6',props:{RM:'≈380 MPa (מחושל)',Rp0:'≈105 MPa (מחושל)',E:'204 GPa',A:'≈40%',ρ:'8.89'},
mach:'45%',weld:'טובה — TIG/MIG עם תיל ניקל',
equiv:{UNS:"N02200"},stds:'ASTM B160 / ASTM B162',forms:'מוט · לוח · פח · צינור',makers:'Special Metals · VDM',
det:'<b>הרכב:</b> Ni≥99.0% · Fe≤0.40 · Cu≤0.25 · C≤0.15<br><b>שימוש:</b> ציוד לסודה קאוסטית וכימיקלים, תעשיית המזון, רכיבים חשמליים ואלקטרוניים.<br><b>הערה:</b> מעל ~315°C משתמשים ב-Nickel 201 (פחמן נמוך).'},
{id:'gci',name:'יצוק ברזל אפור GCI',group:'Gray Cast Iron',color:'#8b949e',props:{RM:'150–400 MPa',Rp0:'98–250 MPa',HB:'160–300',E:'100–170 GPa',A:'<1%',ρ:'7.15'},
mach:'55%',weld:'קשה — Ni Rod',
equiv:{EN:"EN-GJL-250",DIN:"GG-25 (ישן)",JIS:"FC250",ASTM:"A48 Class 35/40 (קרוב)"},stds:'ASTM A48 / EN 1561',forms:'יציקה בלבד',makers:'Waupaca Foundry · Georg Fischer · Grede',
det:'<b>שימוש:</b> בסיסי מכונות, גוף משאבות. ספיגת רטט!<br><b>עיבוד:</b> קל! חריטה בקרביד: Vc=200-340 m/min. ניתן יבש.'},
{id:'dci',name:'יצוק ברזל ניתן DCI',group:'Ductile Cast Iron',color:'#8b949e',props:{RM:'414–825 MPa',Rp0:'276–621 MPa',HB:'140–300',E:'168 GPa',A:'18–1%',ρ:'7.10'},
mach:'55%',weld:'בינונית — Ni Rod',
equiv:{EN:"EN-GJS-500-7",DIN:"GGG-50 (ישן)",JIS:"FCD500",ASTM:"A536 70-50-05 (קרוב)"},stds:'ASTM A536 / EN 1563 / ISO 1083',forms:'יציקה בלבד',makers:'Waupaca Foundry · Georg Fischer · American Cast Iron',
det:'<b>שימוש:</b> גלי הנעה, גלגל שיניים, מנפחות. גמיש יותר מ-GCI.'},
{id:'az31',name:'AZ31B מגנזיום',group:'מגנזיום Al-Zn',color:'#74c0fc',props:{RM:'255–280 MPa',Rp0:'200 MPa',HB:'49',E:'45 GPa',A:'15%',ρ:'1.77'},
mach:'50%',weld:'טובה בגז Ar',
equiv:{ASTM:"B90",EN:"3.5312 (MgAl3Zn)"},stds:'ASTM B90 / ASTM B107 / AMS 4375–4377',forms:'לוח · מוט · פרופיל',makers:'Magnesium Elektron · Dead Sea Magnesium · POSCO',
det:'<b>שימוש:</b> תעופה, רכב, אלקטרוניקה — הכי קל! 1.77g/cm³. שבבים ניצתים!'},
{id:'az91',name:'AZ91D מגנזיום Die Cast',group:'מגנזיום יציקה',color:'#74c0fc',props:{RM:'230 MPa',Rp0:'160 MPa',HB:'65',E:'45 GPa',A:'3%',ρ:'1.81'},
mach:'55% (Die Cast)',weld:'קשה — פגיע ל-crack',
equiv:{ASTM:"B94"},stds:'ASTM B94',forms:'יציקת לחץ (HPDC)',makers:'Magnesium Elektron · Meridian · Dead Sea Magnesium',
det:'<b>שימוש:</b> Die Casting — בית של תיבת הילוכים, כיסויי מנוע.'},
{id:'az61',name:'AZ61A מגנזיום',group:'מגנזיום Al-Zn חישול',color:'#74c0fc',props:{RM:'305–340 MPa',Rp0:'200–230 MPa',HB:'60',E:'45 GPa',A:'12%',ρ:'1.80'},
mach:'50%',weld:'טובה בגז Ar',
equiv:{ASTM:"B107",EN:"3.5612 (MgAl6Zn)"},stds:'ASTM B107 / ASTM B91 / AMS 4350',forms:'מוט חישול · פרופיל',makers:'Magnesium Elektron · POSCO',
det:'<b>שימוש:</b> חלקי מבנה חשולים בעומס בינוני — כלים, ציוד ספורט, תושבות.<br><b>יתרון:</b> חוזק גבוה מ-AZ31 עם עיבודיות דומה.'},
{id:'az80',name:'AZ80A מגנזיום',group:'מגנזיום Al-Zn חוזק גבוה',color:'#74c0fc',props:{RM:'340–380 MPa',Rp0:'250–275 MPa',HB:'70',E:'45 GPa',A:'7%',ρ:'1.80'},
mach:'48%',weld:'קשה — סדיקה',
equiv:{ASTM:"B91",EN:"3.5812 (MgAl8Zn)"},stds:'ASTM B91 / ASTM B107',forms:'מוט חישול · פרופיל',makers:'Magnesium Elektron · Meridian',
det:'<b>שימוש:</b> גלגלי מסוק (Rotor Hubs), חלקי מבנה תעופתיים בעומס גבוה.<br><b>מיוחד:</b> החזק ביותר בחישולי Mg מסחריים — ניתן להזדקנות (T5).'},
{id:'zk60',name:'ZK60A מגנזיום תעופה',group:'מגנזיום Zn-Zr תעופה',color:'#74c0fc',props:{RM:'350–365 MPa',Rp0:'280–305 MPa',HB:'75',E:'45 GPa',A:'11%',ρ:'1.83'},
mach:'50%',weld:'לא מומלץ',
equiv:{ASTM:"B107 ZK60A"},stds:'ASTM B107 / ASTM B91 / AMS 4352',forms:'מוט חישול · פורג׳',makers:'Magnesium Elektron',
det:'<b>הרכב:</b> Mg-Zn-Zr — Zr מעדן גרגר = חוזק גבוה יחסית למשקל.<br><b>שימוש:</b> גלגלי מסוק, תושבות תעופה, גלגלי שיניים קלים.<br><b>יתרון:</b> החוזק/משקל הטוב ביותר בין סגסוגות Mg מסחריות סטנדרטיות.'},
{id:'we43',name:'WE43 מגנזיום נדיר-ארץ',group:'מגנזיום נדיר-ארץ תעופה/רפואי',color:'#74c0fc',props:{RM:'250–280 MPa',Rp0:'165–195 MPa',HB:'75',E:'44 GPa',A:'4%',ρ:'1.84'},
mach:'45%',weld:'טובה',
equiv:{ASTM:"B80 WE43"},stds:'ASTM B80',forms:'יציקה · חישול · פורג׳',makers:'Magnesium Elektron',
det:'<b>הרכב:</b> Mg-Y-Nd (נדירי-ארץ) — עמידות טמפ׳ וזחילה יוצאת דופן ל-Mg (עד 300°C).<br><b>שימוש:</b> תיבות הילוכים למסוקים (Bell/Airbus), שתלים ביו-מתכלים (Cardiovascular Stents).<br><b>מיוחד:</b> עמידות קורוזיה הטובה ביותר בין סגסוגות Mg — מתאים גם לשימוש רפואי (מתכלה בגוף).'},

// ===== פלסטיים ופולימרים =====
{id:'peek',name:'PEEK',group:'פולימר הנדסי גבוה',color:'#f59f00',props:{RM:'100 MPa',E:'3.6 GPa',A:'50%',ρ:'1.32 g/cm³',Tmax:'260°C',HDT:'160°C'},
mach:'55%',weld:'Ultrasonic / Laser',
equiv:{ISO:"PEEK",ASTM:"D8033"},stds:'ASTM D8033 / ASTM F2026 (רפואי)',forms:'לוח · מוט · גרנולות · צינור',makers:'Victrex PEEK · Solvay KetaSpire · Evonik Vestakeep',
det:'<b>הרכב:</b> Polyether Ether Ketone — פולימר גבישי חצי-גבישי<br><b>שימוש:</b> תעופה, רפואה, שמן/גז — המלך של הפלסטיקים ההנדסיים. עמיד כימיה + חום + בלאי!<br><b>עיבוד:</b> CNC מצוין. כלים HSS/קרביד.<br><b>ריתוך:</b> לא מסורתי. ייצור בהזרקה, FDM (Filament 3D).<br><b>ציפוי:</b> לרוב לא נדרש. ניתן לצבוע עם ציפויים מיוחדים.'},
{id:'pekk',name:'PEKK',group:'פולימר הנדסי גבוה',color:'#f59f00',props:{RM:'≈95–110 MPa',E:'3.0–3.6 GPa',ρ:'1.29',Tmax:'≈240–260°C'},
mach:'55%',weld:'אולטרסוני / לייזר',
equiv:{ISO:"PEKK"},stds:'מפרט יצרן (Arkema Kepstan)',forms:'לוח · מוט · גרגרים',makers:'Arkema (Kepstan) · Solvay',
det:'<b>מבנה:</b> PAEK עם יותר קבוצות קטון מ-PEEK: ‏Tg כ-160°C, ‏Tm כ-305–358°C לפי יחס T/I.<br><b>שימוש:</b> חלקי תעופה וחלל, הדפסת FDM וחומרים מרוכבים — עמידות כימית ובעירה מצוינות.<br><b>יתרון:</b> בדרגות איטיות-גיבוש אפשר לעצב בחום כחומר אמורפי.'},
{id:'pom',name:'POM (Delrin / Acetal)',group:'פולימר הנדסי',color:'#f59f00',props:{RM:'70 MPa',E:'3.1 GPa',A:'25%',ρ:'1.41 g/cm³',Tmax:'90°C',HDT:'110°C'},
mach:'85%',weld:'Ultrasonic',
equiv:{ISO:"POM",ASTM:"D6778"},stds:'ASTM D6778',forms:'לוח · מוט · גרנולות',makers:'DuPont Delrin · Celanese Hostaform · BASF Ultraform',
det:'<b>הרכב:</b> Polyoxymethylene — Homopolymer (Delrin) / Copolymer<br><b>שימוש:</b> גלגלי שיניים, בוש, ידיות — Self-lubricating! עמיד בלאי + דיוק ממדי מצוין.<br><b>עיבוד:</b> מצוין! שבבים נקיים. דיוק ±0.05mm אפשרי.<br><b>ריתוך:</b> לא מומלץ. הזרקה/כרסום.<br><b>⚠️</b> לא ניתן לציפוי קל. נותן עשן חומצה פורמית בחיתוך — אוורור!'},
{id:'pa6',name:'PA6 / PA66 (Nylon)',group:'פולימר הנדסי',color:'#f59f00',props:{RM:'75–80 MPa',E:'2.7–2.9 GPa',A:'30–50%',ρ:'1.14 g/cm³',Tmax:'100–120°C',HDT:'180°C (GF30)'},
mach:'75%',weld:'Ultrasonic',equiv:{ISO:"PA6",ASTM:"D6779"},stds:'ASTM D6779 / ASTM D4066',forms:'לוח · מוט · גרנולות',makers:'BASF Ultramid · Lanxess · DSM Akulon',
det:'<b>הרכב:</b> Polyamide 6 / Polyamide 66 — ניתן לחיזוק GF30%<br><b>שימוש:</b> גלגלי שיניים קלים, בוש, צינרות — קל משקל, עמיד. PA66-GF30 הנפוץ מאוד!<br><b>עיבוד:</b> טוב. נוטה לספוג לחות → ממדים משתנים!<br><b>⚠️</b> Water Absorption גבוה! RA עד 2.5% לחות. יבש: מחשב ממדים ב-dry condition.'},
{id:'ptfe',name:'PTFE (Teflon)',group:'פולימר פלואורי',color:'#f59f00',props:{RM:'25 MPa',E:'0.5 GPa',A:'200%',ρ:'2.20 g/cm³',Tmax:'260°C',HDT:'—'},
mach:'60%',weld:'Sintering בלבד',equiv:{ASTM:"D4895"},stds:'ASTM D4894 / ASTM D4895',forms:'לוח · מוט · צינור · Tape',makers:'Chemours Teflon · Daikin · AGC',
det:'<b>הרכב:</b> Polytetrafluoroethylene — CF₂-CF₂<br><b>שימוש:</b> אטמים, כוסות מחוון, ציפוי אנטי-הדבקה, חבלים כימיים — μ=0.04 הנמוך ביותר!<br><b>עיבוד:</b> מורכב. זורם בעיבוד. כלים חדים, מהירות איטית. Cold Flow תחת עומס!<br><b>⚠️</b> Cold Flow — זורח תחת עומס. אל תשתמש כמושב-O-ring ללחץ גבוה ללא תמיכה.'},
{id:'pfa',name:'PFA',group:'פלואורופולימר',color:'#f59f00',props:{RM:'25–35 MPa',ρ:'2.15',Tmax:'260°C'},
mach:'60%',weld:'ריתוך חם',
equiv:{ASTM:"D3307"},stds:'ASTM D3307',forms:'לוח · מוט · גרגרים',makers:'Chemours (Teflon PFA) · Daikin',
det:'<b>מבנה:</b> פלואורופולימר מלא שניתן להתכה: Tm כ-305°C.<br><b>שימוש:</b> צנרת ואביזרים לכימיקלים בטוהר גבוה, ציוד לתעשיית השבבים, ציפוי מכלים — עמידות כימית ושירות של PTFE, אבל נוצק ומוחדר.<br><b>שירות:</b> עד 260°C.'},
{id:'fep',name:'FEP',group:'פלואורופולימר',color:'#f59f00',props:{RM:'20–30 MPa',ρ:'2.15',Tmax:'200°C'},
mach:'60%',weld:'ריתוך חם',
equiv:{ASTM:"D2116"},stds:'ASTM D2116',forms:'לוח · מוט · גרגרים',makers:'Chemours (Teflon FEP) · Daikin',
det:'<b>מבנה:</b> פלואורופולימר מלא שניתן להתכה: Tm כ-260°C.<br><b>שימוש:</b> בידוד כבלים, צינורות שקופים, ציפוי לאטמים (O-ring עם ליבת סיליקון), יריעות — זול מ-PFA.<br><b>שירות:</b> עד 200°C.'},
{id:'pctfe',name:'PCTFE (Kel-F)',group:'פלואורופולימר',color:'#f59f00',props:{RM:'34–41 MPa',ρ:'2.10',Tmax:'≈120–150°C'},
mach:'75%',weld:'—',
equiv:{ASTM:"D1430"},stds:'ASTM D1430',forms:'לוח · מוט · גרגרים',makers:'Daikin (Neoflon) · Honeywell',
det:'<b>מבנה:</b> פוליכלורוטריפלואורואתילן: Tm כ-210°C, קשיח ויציב מידות מ-PTFE.<br><b>שימוש:</b> מושבי שסתומים ואטמים לטמפרטורות קריוגניות (חמצן ומימן נוזליים), ציוד מעבדה — זחילה נמוכה וחדירות גזים נמוכה מאוד.<br><b>עיבוד:</b> מתעבד היטב לטולרנסים צפופים.'},
{id:'pc',name:'PC (Polycarbonate)',group:'פולימר הנדסי',color:'#f59f00',props:{RM:'65 MPa',E:'2.4 GPa',A:'110%',ρ:'1.20 g/cm³',Tmax:'120°C',HDT:'135°C'},
mach:'80%',weld:'Ultrasonic',equiv:{ASTM:"D3935"},stds:'ASTM D3935',forms:'לוח · מוט · גרנולות',makers:'Covestro Makrolon · SABIC Lexan',
det:'<b>הרכב:</b> Polycarbonate — שקוף אופטית<br><b>שימוש:</b> כיסויים שקופים, לחפי מגן, עדשות, ציוד רפואי. Impact resistance גבוה מאוד!<br><b>עיבוד:</b> טוב. ניתן כיפוף חם. הזרקה נפוצה.<br><b>⚠️</b> רגיש לממסים! אצטון → סדקים. לא לשמן מכונות רגיל.'},
{id:'abs',name:'ABS',group:'פולימר כללי',color:'#f59f00',props:{RM:'45 MPa',E:'2.1 GPa',A:'30%',ρ:'1.05 g/cm³',Tmax:'85°C',HDT:'95°C'},
mach:'85%',weld:'Ultrasonic',equiv:{ASTM:"D4673"},stds:'ASTM D4673',forms:'לוח · גרנולות',makers:'SABIC · LG Chem · Trinseo',
det:'<b>הרכב:</b> Acrylonitrile Butadiene Styrene — Terpolymer<br><b>שימוש:</b> דיור אלקטרוניקה, לוחות רכב, צעצועים, 3D Printing. הנפוץ ביותר לאב-טיפוס!<br><b>עיבוד:</b> מצוין. ניתן הדבקה וצביעה בקלות.<br><b>ריתוך:</b> ניתן בחום/אדים. FDM 3D Printing: 230°C.'},
{id:'uhmwpe',name:'UHMWPE',group:'פולימר ביצועים',color:'#f59f00',props:{RM:'35 MPa',E:'0.7 GPa',A:'350%',ρ:'0.94 g/cm³',Tmax:'90°C',HDT:'85°C'},
mach:'60%',weld:'לא ניתן',
equiv:{ISO:"UHMWPE",ASTM:"D4020 / F648"},stds:'ASTM D4020 / ASTM D6712 / ASTM F648 (שתלים)',forms:'לוח · מוט · צינור',makers:'Ticona GUR · DSM Enduramid · Quadrant',
det:'<b>הרכב:</b> Ultra High Molecular Weight Polyethylene — מ"מ >3,500,000 g/mol<br><b>שימוש:</b> מסלולים, ניתוחי ירכיים (כוס פלסטי), שריון גוף, ציוד ים — עמידות בלאי יוצאת דופן!<br><b>עיבוד:</b> מורכב — זורח, נמס ולא שוטף. Ram Extrusion / CNC מיוחד.<br><b>מיוחד:</b> Self-lubricating · IZOD Impact = לא נשבר בניסוי!'},
{id:'pvdf',name:'PVDF (Kynar)',group:'פולימר פלואורי',color:'#f59f00',props:{RM:'50 MPa',E:'2.0 GPa',A:'50%',ρ:'1.78 g/cm³',Tmax:'150°C',HDT:'145°C'},
mach:'55%',weld:'Hot Gas / Ultrasonic',
equiv:{ISO:"PVDF",ASTM:"D3222"},stds:'ASTM D3222',forms:'לוח · מוט · צינור · גרנולות',makers:'Arkema Kynar · Solvay Solef · 3M Dyneon',
det:'<b>הרכב:</b> Polyvinylidene Fluoride — עמיד UV + כימיה<br><b>שימוש:</b> צנרת כימיה, ציוד רפואי, חיפוי מבנים (קיר וחיצוני) — עמידות כימית מעולה.<br><b>עיבוד:</b> טוב. הזרקה וכרסום.<br><b>מיוחד:</b> פיזואלקטרי! משמש בחיישנים ובאולטרא-סאונד.'},
{id:'etfe',name:'ETFE (Tefzel)',group:'פלואורופולימר',color:'#f59f00',props:{RM:'38–48 MPa',ρ:'1.70–1.76',Tmax:'150°C'},
mach:'60%',weld:'ריתוך חם',
equiv:{ASTM:"D3159"},stds:'ASTM D3159',forms:'לוח · מוט · גרגרים',makers:'Chemours (Tefzel) · AGC (Fluon)',
det:'<b>מבנה:</b> קופולימר אתילן-טטרפלואורואתילן: Tm כ-270°C.<br><b>שימוש:</b> בידוד כבלים בתעופה ובחלל, ציפוי צנרת כימית, יריעות לגגות שקופים — החזק והקשיח מבין הפלואורופולימרים, עמיד לקרינה.<br><b>שירות:</b> עד כ-150°C.'},
{id:'pei',name:'PEI (Ultem)',group:'פולימר הנדסי גבוה',color:'#f59f00',props:{RM:'105 MPa',E:'3.0 GPa',A:'60%',ρ:'1.27 g/cm³',Tmax:'170°C',HDT:'210°C'},
mach:'50%',weld:'Ultrasonic',
equiv:{ISO:"PEI",ASTM:"D5205"},stds:'ASTM D5205',forms:'לוח · מוט · גרנולות',makers:'SABIC Ultem · RTP Company',
det:'<b>הרכב:</b> Polyetherimide — Sabic Ultem 1010/9085<br><b>שימוש:</b> תעופה (Ultem 9085 מאושר FAA), ריפואי, אלקטרוניקה. FDM תעשייתי!<br><b>עיבוד:</b> CNC טוב. FDM בטמפ. 360°C (מדפסות תעשייתיות).<br><b>⚠️</b> Ultem 9085 = V0 flame rating. אחד מהבודדים שמותר בתעופה ל-FDM.'},
{id:'psu',name:'PSU (Polysulfone)',group:'פולימר הנדסי גבוה',color:'#f59f00',props:{RM:'70 MPa',E:'2.5 GPa',A:'50%',ρ:'1.24 g/cm³',Tmax:'150°C',HDT:'174°C'},
mach:'55%',weld:'Ultrasonic',
equiv:{ISO:"PSU",ASTM:"D6394"},stds:'ASTM D6394',forms:'לוח · מוט · גרנולות',makers:'Solvay Udel · BASF Ultrason',
det:'<b>הרכב:</b> Polysulfone — שקוף עמבר<br><b>שימוש:</b> ציוד רפואי (עמיד עיקור!), מסנני ממברנה, ציוד מזון תעשייתי. עמיד Steam Autoclave!<br><b>עיבוד:</b> טוב. <br><b>מיוחד:</b> עמיד עיקור חוזר (Autoclave 134°C). מחליף PC בסביבה ריפואית.'},
{id:'ppsu',name:'PPSU (Radel)',group:'פולימר אמורפי הנדסי',color:'#f59f00',props:{RM:'—',ρ:'1.29',HDT:'207°C'},
mach:'55%',weld:'אולטרסוני',
equiv:{ISO:"PPSU",ASTM:"D6394"},stds:'ASTM D6394',forms:'לוח · מוט · גרגרים',makers:'Solvay (Radel) · BASF (Ultrason P)',
det:'<b>מבנה:</b> פוליפנילסולפון אמורפי: Tg ‏220°C, ‏HDT ‏207°C.<br><b>שימוש:</b> מכשירים ומגשים רפואיים שעוברים אלפי מחזורי עיקור באדים, ציוד מזון וחלב, חלקי מטוסים — קשיח ועמיד להלם יותר מ-PSU.<br><b>יתרון:</b> מעל 1,000 מחזורי אוטוקלב בלי סדיקה.'},
{id:'pmma',name:'PMMA (Acrylic / Plexiglass)',group:'פולימר אופטי',color:'#f59f00',props:{RM:'72 MPa',E:'3.2 GPa',A:'5%',ρ:'1.19 g/cm³',Tmax:'90°C',HDT:'100°C'},
mach:'80%',weld:'Solvent / Ultrasonic',
equiv:{ISO:"PMMA",ASTM:"D788"},stds:'ASTM D788',forms:'לוח · מוט · גרנולות',makers:'Röhm Plexiglas · Arkema Altuglas · Mitsubishi Shinkolite',
det:'<b>הרכב:</b> Polymethyl Methacrylate — שקיפות אופטית 92%<br><b>שימוש:</b> לוחות שקופים, עדשות, תאורה, תצוגות — שקוף יותר מזכוכית! עמיד UV.<br><b>עיבוד:</b> טוב אך שביר! פיצוץ קצוות. ניתן לכיפוף חם 160°C. ⚠️ שביר! Impact נמוך. ניצתת בקלות.'},
{id:'hdpe',name:'HDPE / LDPE',group:'פולימר כללי',color:'#f59f00',props:{RM:'20–30 MPa',E:'0.7–1.0 GPa',A:'200–500%',ρ:'0.94–0.97 g/cm³',Tmax:'80°C',HDT:'80°C'},
mach:'75%',weld:'Hot Gas / Butt Fusion',
equiv:{ISO:"HDPE",ASTM:"D4976"},stds:'ASTM D4976',forms:'לוח · מוט · צינור · גרנולות',makers:'LyondellBasell · Dow · SABIC',
det:'<b>הרכב:</b> High/Low Density Polyethylene<br><b>שימוש:</b> מיכלים, צינרות, שקיות, חיפוי — הפלסטיק הנפוץ ביותר בעולם!<br><b>עיבוד:</b> הזרקה, פיצוץ, גלגול. CNC ניתן אך לא נפוץ.<br><b>⚠️</b> לא ניתן לציפוי/הדבקה ללא טיפול פלזמה/קורונה קודם.'},
{id:'pp',name:'PP (Polypropylene)',group:'פולימר כללי',color:'#f59f00',props:{RM:'30–40 MPa',E:'1.5–2.0 GPa',A:'100–600%',ρ:'0.91 g/cm³',Tmax:'100°C',HDT:'105°C'},
mach:'75%',weld:'Hot Gas / Ultrasonic',
equiv:{ISO:"PP",ASTM:"D4101"},stds:'ASTM D4101',forms:'לוח · מוט · גרנולות · צינור',makers:'LyondellBasell · Borealis · SABIC',
det:'<b>הרכב:</b> Polypropylene — קל משקל, עמיד כימיה<br><b>שימוש:</b> צינרות, מיכלים כימיים, חלקי רכב, ציוד רפואי חד-פעמי. Living Hinge!<br><b>עיבוד:</b> הזרקה, גלגול. CNC אפשרי.<br><b>מיוחד:</b> Living Hinge — ניתן לקיפוף חוזר אינסוף פעמים! ρ=0.91 הקל ביותר מבין תרמופלסטיקים נפוצים.'},
// ===== חומרים מורכבים (Composites) =====
{id:'cfrp-ud',name:'CFRP — UD 0° (פחמן חד-כיווני)',group:'מרוכב פחמן-אפוקסי',color:'#495057',props:{RM:'1500 MPa',E:'135 GPa',A:'1.2%',ρ:'1.55 g/cm³',σ_C:'1200 MPa',ILSS:'80 MPa'},
mach:'Diamond בלבד',weld:'לא ניתן',equiv:{ASTM:"D3039 (בדיקת מתיחה)"},stds:'שיטות בדיקה: ASTM D3039 / D3410 / D2344',forms:'פרפריג · Filament Wind',makers:'Toray · Hexcel · Solvay',
det:'<b>הרכב:</b> Carbon Fiber 60% vol + Epoxy Matrix. סיבים חד-כיווניים (0°).<br><b>שימוש:</b> אלמנטים מבניים תעופה, מוטות, כנפיים, גוף מטוסים. חוזק/משקל הטוב ביותר!<br><b>עיבוד:</b> לא ניתן לעיבוד שבבי רגיל. נגרות CNC ייחודית עם כלי PCD. קידוח: יהלום/קרביד.<br><b>ייצור:</b> Prepreg + Autoclave / Infusion (VARTM) / Pultrusion.<br><b>⚠️</b> מוליך חשמל! גלוונית עם Al → קורוזיה. חייב שכבת Glass barrier.'},
{id:'cfrp-qi',name:'CFRP — Quasi-Isotropic [0/±45/90]',group:'מרוכב פחמן-אפוקסי',color:'#495057',props:{RM:'600 MPa',E:'55 GPa',A:'1.2%',ρ:'1.55 g/cm³',σ_C:'550 MPa',ILSS:'65 MPa'},
mach:'—',weld:'לא ניתן',
equiv:{ASTM:"D3039 (בדיקת מתיחה)"},stds:'שיטות בדיקה: ASTM D3039 / D3410 / D2344',forms:'Prepreg · Layup · RTM',makers:'Toray · Hexcel · Solvay Cytec',
det:'<b>הרכב:</b> Carbon Fiber 60% + Epoxy. שכבות [0/±45/90]s.<br><b>שימוש:</b> לוחות מבניים, כיסויים, מחיצות — תכונות כמעט שוות בכל כיוון.<br><b>ייצור:</b> Layup ידני / Automated Fiber Placement (AFP).<br><b>מיוחד:</b> E=55 GPa ≈ פלדה, ρ=1.55 ≈ 20% מפלדה. משקל מקסימלי חסכוני.'},
{id:'gfrp-ud',name:'GFRP — זכוכית UD (E-Glass)',group:'מרוכב זכוכית-אפוקסי',color:'#495057',props:{RM:'1000 MPa',E:'40 GPa',A:'2.5%',ρ:'1.90 g/cm³',σ_C:'600 MPa',ILSS:'50 MPa'},
mach:'Carbide בלבד',weld:'לא ניתן',equiv:{},stds:'שיטות בדיקה: ASTM D3039 / D3410 / D2344',forms:'פרפריג · Filament Wind',makers:'Owens Corning · AGY',
det:'<b>הרכב:</b> E-Glass Fiber 60% + Epoxy. סיבים חד-כיווניים.<br><b>שימוש:</b> גופי סירות, להבי טורבינת רוח, צינרות, מיכלים — זול מ-CFRP, לא מוליך חשמל.<br><b>עיבוד:</b> נגרות עם כלי קרביד. אבק גירני — הגנה!<br><b>ייצור:</b> Filament Winding, Hand Lay-up, RTM, Pultrusion.'},
{id:'gfrp-woven',name:'GFRP — Woven (זכוכית ארוגה)',group:'מרוכב זכוכית-אפוקסי',color:'#495057',props:{RM:'350 MPa',E:'18 GPa',A:'2.5%',ρ:'1.80 g/cm³',σ_C:'300 MPa',ILSS:'40 MPa'},
mach:'—',weld:'לא ניתן',
equiv:{},stds:'שיטות בדיקה: ASTM D3039 / D790; פרופילים: EN 13706',forms:'Prepreg · Winding · Pultrusion',makers:'Owens Corning · Vetrotex · PPG Fiber Glass',
det:'<b>הרכב:</b> E-Glass Woven Fabric + Polyester / Vinyl Ester / Epoxy.<br><b>שימוש:</b> גופי רכב, ציוד ספורט, חלקי ים. זול וגמיש בעיצוב. SMC/BMC לייצור המוני.<br><b>ייצור:</b> Hand Lay-up, Spray-up, Compression Molding.'},
{id:'g10fr4',name:'G-10 / FR-4 (למינט זכוכית-אפוקסי)',group:'למינט תעשייתי',color:'#495057',props:{RM:'≈275 MPa (לאורך)',ρ:'1.85',Tmax:'≈130–140°C (מכני)'},
mach:'כלי קרביד/יהלום — אבק זכוכית',weld:'לא — חיבור מכני/הדבקה',
equiv:{NEMA:"G-10 / FR-4",MIL:"MIL-I-24768/2 (GEE), /27 (GEE-F)"},stds:'NEMA LI 1 / MIL-I-24768/2 / MIL-I-24768/27',forms:'לוח · מוט · צינור',makers:'Isola · Acculam · Röchling',
det:'<b>מבנה:</b> בד זכוכית ארוג + שרף אפוקסי. FR-4 = G-10 מעכב בעירה.<br><b>שימוש:</b> מבודדים חשמליים, חלקים מכניים מבודדים, מצעי מעגלים מודפסים, מתקנים וג׳יגים.<br><b>תכונות:</b> ספיגת מים נמוכה (פחות מ-0.10%), יציבות מידות טובה.'},
{id:'phenolic',name:'למינט פנולי (נייר / קנבס / פשתן)',group:'למינט תעשייתי',color:'#495057',props:{RM:'65–140 MPa (לפי הדרגה)'},
mach:'טובה — אבק, יניקה',weld:'לא — חיבור מכני',
equiv:{NEMA:"X, XX, XXX, C, CE, L, LE",MIL:"MIL-I-24768/10–16"},stds:'NEMA LI 1 / MIL-I-24768',forms:'לוח · מוט · צינור',makers:'Tufnol · Röchling · Norplex-Micarta',
det:'<b>מבנה:</b> שכבות נייר (X/XX/XXX), קנבס כותנה (C/CE) או פשתן (L/LE) בשרף פנולי. ידוע גם כ-"בקליט", Tufnol, Micarta.<br><b>שימוש:</b> גלגלי שיניים שקטים, תותבים, מבודדים, לוחות בסיס ותבניות.<br><b>הערה:</b> סופג לחות יותר מ-G-10.'},
{id:'aramid',name:'Kevlar / Aramid UD',group:'מרוכב ארמיד-אפוקסי',color:'#495057',props:{RM:'1300 MPa',E:'80 GPa',A:'2.8%',ρ:'1.38 g/cm³',σ_C:'290 MPa',ILSS:'50 MPa'},
mach:'—',weld:'לא ניתן',
equiv:{},stds:'שיטות בדיקה: ASTM D3039; לחוטים: ASTM D885',forms:'Prepreg · Fabric · UD Tape',makers:'DuPont Kevlar · Teijin Twaron · Honeywell Spectra',
det:'<b>הרכב:</b> Aramid Fiber (Kevlar 49/149) + Epoxy. ρ=1.38 g/cm³.<br><b>שימוש:</b> שריון, הגנה עצמית, גופי סירות, ציוד תת-ים — חוזק מתח גבוה + עמידות Impact!<br><b>⚠️</b> חלש בלחיצה! σ_C נמוך. קשה לחיתוך — ניצות ולא נחתך. דורש כלים מיוחדים.'},
{id:'ccarbon',name:'C/C — פחמן/פחמן',group:'מרוכב פחמן-פחמן',color:'#495057',props:{RM:'300 MPa',E:'50 GPa',A:'0.5%',ρ:'1.80 g/cm³',Tmax:'3000°C!',ILSS:'20 MPa'},
mach:'0% — EDM/Grinding',weld:'לא ניתן',
equiv:{},stds:'שיטת בדיקה: ASTM C695 (לחיצה)',forms:'לוח · מוט · יציקה',makers:'SGL Carbon · Toyo Tanso · Mersen',
det:'<b>הרכב:</b> Carbon Fiber + Carbon Matrix. ייצור ב-CVD.<br><b>שימוש:</b> בלמי מטוסים (Airbus, Boeing), מנועי רקטות, מגיני חום. Tmax=3000°C!<br><b>ייצור:</b> 6-8 מחזורי CVI/CVD. זמן ייצור: שנים! יקר מאוד.<br><b>⚠️</b> מתחמצן מעל 400°C בסביבת O₂ → ציפוי SiC הגנה.'},
{id:'honeycomb-al',name:'מבנה תא-דבש — Al Honeycomb',group:'מרוכב Sandwich',color:'#495057',props:{RM:'—',E:'—',A:'—',ρ:'0.03–0.1 g/cm³',σ_C:'1–5 MPa',τ:'0.5–3 MPa'},
mach:'—',weld:'ריתוך מבני — לא ה-core',
equiv:'—',stds:'MIL-C-7438; שיטות בדיקה: ASTM C393 / C365',forms:'פאנל sandwich · Core',makers:'Hexcel · Plascore · Alucoil',
det:'<b>הרכב:</b> גרעין אלומיניום תא-דבש + פנלים CFRP/Al. t_core=10-50mm.<br><b>שימוש:</b> רצפות מטוסים, קירות חלל, לוחות תעופה — קשיחות ספציפית הגבוהה ביותר!<br><b>⚠️</b> לא ניתן לאטם מים — קורוזיה פנימית! חובה איטום קצוות (potting).'},
{id:'honeycomb-nomex',name:'מבנה תא-דבש — Nomex',group:'מרוכב Sandwich',color:'#495057',props:{RM:'—',E:'—',A:'—',ρ:'0.02–0.08 g/cm³',σ_C:'0.5–3 MPa',τ:'0.3–2 MPa'},
mach:'—',weld:'לא ניתן',
equiv:'—',stds:'שיטות בדיקה: ASTM C363 / C365 / C393',forms:'פאנל sandwich · Core',makers:'Hexcel HRH · DuPont Nomex · Euro Composites',
det:'<b>הרכב:</b> גרעין Nomex (Aramid Paper) + פנלים GFRP/CFRP.<br><b>שימוש:</b> פנלים פנים מטוס, תקרות, דלתות, רכיבים לא-מבניים. עמיד אש!<br><b>מיוחד:</b> FST (Flame/Smoke/Toxicity) מצוין. FAR 25.853 מאושר.'},
{id:'mmc-alsic',name:'Al/SiC MMC',group:'מרוכב מתכת-קרמיקה',color:'#495057',props:{RM:'400–500 MPa',E:'100–120 GPa',A:'1–3%',ρ:'2.80 g/cm³',Tmax:'300°C',CTE:'14 μm/m·K'},
mach:'30%',weld:'לא מומלץ',
equiv:{},stds:'מפרט יצרן',forms:'לוח · פרופיל',makers:'Materion · Denka · Boostec',
det:'<b>הרכב:</b> אלומיניום 6061 + 20-40% SiC particles/whiskers.<br><b>שימוש:</b> ציוד תעופה, אלקטרוניקה (heat sink ב-E/E), ספורט. E גבוה מ-Al ב-50%!<br><b>עיבוד:</b> קשה מאוד! SiC שוחק כלים. PCD בלבד.<br><b>מיוחד:</b> CTE נמוך מ-Al → פחות עיוות תרמי.'},
{id:'basalt',name:'Basalt Fiber Composite',group:'מרוכב בזלת',color:'#495057',props:{RM:'1000–1100 MPa',E:'45–50 GPa',A:'2.5%',ρ:'1.90 g/cm³',Tmax:'700°C',ILSS:'45 MPa'},
mach:'—',weld:'לא ניתן',
equiv:{},stds:'מפרט יצרן',forms:'Roving · Fabric · Chopped Strand',makers:'Kamenny Vek · Mafic · Basaltex',
det:'<b>הרכב:</b> Basalt Fiber + Epoxy/Vinyl Ester. סיב טבעי מבזלת.<br><b>שימוש:</b> עמידות חום, כבלי חיזוק, ציוד ים, צינרות. זול מ-CFRP, עמיד יותר מ-GFRP!<br><b>מיוחד:</b> מיוצר מבזלת מותכת. ידידותי סביבה. בישראל: יצרנים מקומיים.'},
// ===== חומרים חדשים =====
// ── פלדות מיוחדות ──
{id:'maraging300',name:'Maraging 300',group:'פלדת Maraging',color:'#d29922',props:{RM:'2050 MPa',Rp0:'2000 MPa',HRC:'54',E:'190 GPa',A:'8%',ρ:'8.00 g/cm³'},
mach:'60%',weld:'מצוינת',
equiv:{EN:"X3NiCoMoTi18-9-5 (1.2709)"},stds:'AMS 6514 / MIL-S-46850',forms:'לוח · מוט · פורג׳',makers:'Carpenter · Böhler W720 · VDM',
det:'<b>הרכב:</b> 18%Ni, 9%Co, 5%Mo, 0.7%Ti — פחמן נמוך מאוד.<br><b>שימוש:</b> תעופה, ביטחון — כנפי טיל, גל טורבינה, כלי אש. RM הגבוה ביותר בפלדות!<br><b>ט"ח:</b> Solution Anneal 820°C → Age 480°C/3h → HRC 54<br><b>יתרון:</b> עיוות קטן בהקשחה (≤0.1%). ריתוך אפשרי לאחר.<br><b>⚠️</b> יקר מאוד. ITAR controlled.'},
{id:'maraging250',name:'Maraging 250 (18Ni)',group:'פלדת מרג׳ינג',color:'#d29922',props:{RM:'≈1750 MPa (מוזדקן)',Rp0:'≈1710 MPa (מוזדקן)',HB:'≈50 HRC (מוזדקן)',E:'186 GPa',A:'≈11%',ρ:'8.0'},
mach:'70% (מחושל, לפני הזדקנות)',weld:'טובה — הזדקנות אחרי ריתוך',
equiv:{DIN:"1.6354 (X2NiCoMo18-9-5)"},stds:'AMS 6512 / MIL-S-46850',forms:'מוט · לוח · פורג׳',makers:'ATI (VascoMax) · Carpenter',
det:'<b>הרכב:</b> 17–19%Ni · 7.0–8.5%Co · 4.6–5.2%Mo · 0.3–0.5%Ti · C≤0.03<br><b>שימוש:</b> חלקי תעופה וטילים, תבניות ליציקה בלחץ — קשיח יותר מ-300.<br><b>ט״ח:</b> מסופק מחושל (~HRC 30–35), עיבוד, ואז הזדקנות ~480°C.'},
{id:'maraging350',name:'Maraging 350 (18Ni)',group:'פלדת מרג׳ינג',color:'#d29922',props:{RM:'≈2360 MPa (מוזדקן)',Rp0:'≈2320 MPa (מוזדקן)',HB:'≈58 HRC (מוזדקן)',E:'200 GPa',A:'≈6%',ρ:'8.0'},
mach:'65% (מחושל, לפני הזדקנות)',weld:'טובה — הזדקנות אחרי ריתוך',
equiv:{},stds:'AMS 6515 / MIL-S-46850',forms:'מוט · לוח · פורג׳',makers:'ATI (VascoMax) · Carpenter',
det:'<b>הרכב:</b> 18–19%Ni · 11.5–12.5%Co · 4.6–5.2%Mo · 1.3–1.6%Ti · C≤0.03<br><b>שימוש:</b> החזקה במשפחה — חלקים בחוזק קיצוני, כלים ומנגנונים.<br><b>ט״ח:</b> מסופק מחושל, עיבוד, ואז הזדקנות ~480–510°C. קשיחות נמוכה מ-250 ו-300.'},
{id:'s7tool',name:'S7 Tool Steel',group:'פלדת כלים מאוד-עמיד',color:'#d29922',props:{RM:'—',Rp0:'—',HRC:'56-58',E:'207 GPa',A:'—',ρ:'7.76 g/cm³'},
mach:'60%',weld:'בינונית',
equiv:{ASTM:"S7"},stds:'ASTM A681',forms:'מוט · לוח',makers:'Carpenter · Universal Stainless',
det:'<b>הרכב:</b> 0.5%C, 0.7%Mn, 3.25%Cr, 1.4%Mo — אוויר/שמן<br><b>שימוש:</b> כלי חיתוך בלם, חרט מסמרות, Die לחץ, פין חיתוך<br><b>ט"ח:</b> Austenite 940°C → Air Quench → Temper 177°C → HRC 56<br><b>יתרון:</b> עמידות Shock מעולה + קשיות טובה. ה-Ni-free בכלי Shock.'},
{id:'s1',name:'AISI S1',group:'פלדת כלים עמידה להלם',color:'#d29922',props:{RM:'—',Rp0:'—',HB:'→ HRC 54-58',E:'207 GPa',A:'—',ρ:'7.88'},
mach:'75%',weld:'לא מומלץ',
equiv:{UNS:"T41901"},stds:'ASTM A681 / ISO 4957',forms:'מוט · לוח · פלח',makers:'Böhler · Carpenter',
det:'<b>הרכב:</b> 0.40–0.55%C · 1.50–3.00%W · 1.00–1.80%Cr · 0.15–0.30%V<br><b>שימוש:</b> אזמלים, מקבות פנאומטיות, מבלטים לחיתוך בהלם, כלי גזירה — קשיחות גבוהה מאוד.<br><b>ט״ח:</b> הקשיה בשמן → HRC 54–58.'},
{id:'invar36',name:'Invar 36 (FeNi36)',group:'סגסוגת אינבר',color:'#8957e5',props:{RM:'485 MPa',Rp0:'275 MPa',HB:'160',E:'141 GPa',A:'30%',ρ:'8.05 g/cm³'},
mach:'40%',weld:'טובה',
equiv:{EN:"1.3912",ASTM:"F1684"},stds:'ASTM F1684 / ASTM B753',forms:'לוח · מוט · חוט',makers:'Carpenter Invar 36 · VDM · Aperam',
det:'<b>הרכב:</b> 64%Fe, 36%Ni — CTE נמוך במיוחד!<br><b>CTE:</b> 1.2 μm/m·K !! (פלדה=12, Al=23)<br><b>שימוש:</b> כלי תבניות CFRP, מדחסים קריוגניים, שעוני דיוק, ריתוח עיניים, לווינים<br><b>⚠️</b> מגנטי, יקר, עיבוד קשה (Work Hardening חזק)'},
{id:'kovar',name:'Kovar (FeNiCo)',group:'סגסוגת Kovar',color:'#8957e5',props:{RM:'517 MPa',Rp0:'310 MPa',HB:'180',E:'138 GPa',A:'30%',ρ:'8.36 g/cm³'},
mach:'45%',weld:'מצוינת',
equiv:{EN:"1.3981",ASTM:"F15"},stds:'ASTM F15 / MIL-I-23011 Class 1',forms:'לוח · מוט · חוט',makers:'Carpenter · VDM',
det:'<b>הרכב:</b> 54%Fe, 29%Ni, 17%Co — CTE = זכוכית Borosilicate!<br><b>CTE:</b> 5.1 μm/m·K → זהה לזכוכית Pyrex<br><b>שימוש:</b> חיתוך זכוכית-מתכת הרמטי, Feedthroughs, דיודות לייזר, חבילות אלקטרוניקה<br><b>מיוחד:</b> היחיד שניתן לאטום ישירות לזכוכית בלי מאמצי חיתוך'},
// ── אלומיניום נוסף ──
{id:'al2219',name:'Al 2219-T87',group:'אלומיניום Cu תעופה',color:'#f59f00',props:{RM:'476 MPa',Rp0:'393 MPa',HB:'130',E:'73 GPa',A:'10%',ρ:'2.84 g/cm³'},
mach:'60%',weld:'טובה — ER2319',
equiv:{EN:"EN AW-2219 (AlCu6Mn)",AMS:"4031",ASTM:"2219"},stds:'ASTM B209 / AMS 4031',forms:'לוח · מוט · פורג׳',makers:'Constellium · Aleris · Alcoa · Kaiser',
det:'<b>הרכב:</b> Al-6.3%Cu-0.2%Mn-0.06%V-0.18%Zr<br><b>שימוש:</b> טנקי דלק רקטות (Saturn V!), מבנה רקטות cryogenic, ריתוך<br><b>יתרון:</b> עמיד קריוגני מצוין. ריתוך נפלא (בניגוד ל-2024)<br><b>ט"ח:</b> T87 = Stretch + Artificial Age'},
{id:'al6013',name:'Al 6013-T6',group:'אלומיניום Si-Mg-Cu',color:'#f59f00',props:{RM:'400 MPa',Rp0:'365 MPa',HB:'115',E:'70 GPa',A:'11%',ρ:'2.71 g/cm³'},
mach:'75%',weld:'טובה',
equiv:{EN:"EN AW-6013 (AlMg1Si0.8CuMn)",ASTM:"6013"},stds:'ASTM B209 / AMS 2770',forms:'לוח',makers:'Alcoa · Constellium · Kaiser',
det:'<b>הרכב:</b> Al-0.8%Mg-0.9%Si-0.7%Cu-0.35%Mn<br><b>שימוש:</b> פאנלים תעופה, תריסים, מבנים. RM גבוה מ-6061 ב-20%!<br><b>יתרון:</b> ניתן לעיצוב + אנודיזציה + גמר מעולה<br><b>עיבוד:</b> חריטה בקרביד: Vc=300-800 m/min. מצוין.'},
{id:'scalmalloy',name:'Scalmalloy (Al-Mg-Sc)',group:'אלומיניום AM מתקדם',color:'#f59f00',props:{RM:'530 MPa',Rp0:'490 MPa',HB:'150',E:'74 GPa',A:'13%',ρ:'2.67 g/cm³'},
mach:'20% — AM בלבד',weld:'לייזר SLM בלבד',
equiv:{APW:"Scalmalloy"},stds:'מפרט היצרן (APWorks)',forms:'אבקת AM בלבד',makers:'APWorks (Airbus) · Heraeus',
det:'<b>הרכב:</b> Al-4.7%Mg-0.66%Sc-0.38%Mn — APWORKS/Airbus<br><b>שימוש:</b> DMLS/SLM בלבד. מבנה תעופה מודפס. RM = כ-2024 עם ρ של 6061!<br><b>יתרון:</b> חוזק ספציפי הגבוה ביותר ל-Al מודפס<br><b>⚠️</b> יקר מאוד. אבקה ל-DMLS בלבד.'},
// ── טיטניום נוסף ──
{id:'ti5553',name:'Ti-5553 (Ti-5Al-5Mo-5V-3Cr)',group:'טיטניום β חזק',color:'#1f6feb',props:{RM:'1200 MPa',Rp0:'1100 MPa',HB:'360',E:'114 GPa',A:'8%',ρ:'4.65 g/cm³'},
mach:'25%',weld:'בינונית',
equiv:{},stds:'מפרטי יצרנים ובוני מטוסים',forms:'לוח · מוט · פורג׳',makers:'TIMET · ATI · VSMPO',
det:'<b>הרכב:</b> Ti-5%Al-5%Mo-5%V-3%Cr — מבנה β<br><b>שימוש:</b> מתלי נחיתה Boeing 787, אביוניקה מבנית, כנפי מטוס<br><b>יתרון:</b> RM>1100 MPa + קשיחות + עמידות Fatigue מצוינת<br><b>עיבוד:</b> קשה מאוד. מקדחות קרביד בלבד.'},
// ── ניקל וסגסוגות נוסף ──
{id:'waspaloy',name:'Waspaloy (Ni-Cr-Co)',group:'סגסוגת ניקל Waspaloy',color:'#d29922',props:{RM:'1275 MPa',Rp0:'790 MPa',HB:'375',E:'213 GPa',A:'25%',ρ:'8.27 g/cm³'},
mach:'15%',weld:'מורכב',
equiv:{EN:"2.4654",DIN:"NiCr19Co14Mo4Ti3Al",UNS:"N07001"},stds:'AMS 5544 / AMS 5706',forms:'לוח · מוט · פורג׳',makers:'Special Metals · ATI · Precision Castparts',
det:'<b>הרכב:</b> Ni-19.5%Cr-13.5%Co-4.3%Mo-3%Ti-1.4%Al<br><b>שימוש:</b> דיסקי טורבינה, להבי קומפרסור, לתנורים 700-900°C<br><b>ט"ח:</b> Solution+Double Age → Gamma Prime strengthening<br><b>⚠️</b> עיבוד קשה מאוד. CBN עדיף.'},
{id:'haynes282',name:'Haynes 282',group:'סגסוגת ניקל חדשה',color:'#d29922',props:{RM:'1017 MPa',Rp0:'700 MPa',HB:'310',E:'213 GPa',A:'25%',ρ:'8.27 g/cm³'},
mach:'15%',weld:'טובה',
equiv:{},stds:'Haynes International (מפרט יצרן)',forms:'לוח · מוט · פורג׳',makers:'Haynes International',
det:'<b>הרכב:</b> Ni-19.5%Cr-10%Mo-8.5%Co-2.1%Ti-1.5%Al<br><b>שימוש:</b> מנועי מטוסים Gen3+, טורבינות גז, קולקטורים פליטה<br><b>יתרון:</b> עיבוד טוב יותר מ-Waspaloy! Tmax=1080°C בחוזק<br><b>מיוחד:</b> פותח ב-2005. הסגסוגת החמה המעניינת ביותר העשור האחרון.'},
// ── מוצאים מיוחדים ──
{id:'wc_co',name:'WC-Co 6% (Tungsten Carbide)',group:'קרביד מלוכד',color:'#495057',props:{RM:'2200 MPa',Rp0:'—',HRA:'92',E:'620 GPa',A:'0%',ρ:'14.9 g/cm³'},
mach:'0% — שחיקה/EDM בלבד',weld:'לא ניתן',
equiv:{ISO:"ISO 513 (K10–K40)"},stds:'ISO 513',forms:'פלטת חיתוך · מוט · תבנית',makers:'Sandvik Coromant · Kennametal · Ceratizit',
det:'<b>הרכב:</b> 94%WC + 6%Co — Cemented Carbide<br><b>שימוש:</b> כלי חיתוך, מות/Die, Wear Parts, כדורי Valve<br><b>E:</b> 620 GPa — פי 3 מפלדה!<br><b>HRA 92</b> = הקשה ביותר בסגסוגות מלוכדות<br><b>⚠️</b> שביר! Kic=8 MPa√m. לא לחבטות.'},
{id:'cermet',name:'סרמט (TiCN-Ni/Co)',group:'חומר לכלי חיתוך',color:'#495057',props:{RM:'—',Rp0:'—',A:'0%'},
mach:'0% — שחיקה/EDM בלבד',weld:'לא ניתן',
equiv:{ISO:"513: HT (לא מצופה), HC (מצופה)"},stds:'ISO 513',forms:'אינסרטים',makers:'Kyocera · Tungaloy · Sandvik',
det:'<b>מבנה:</b> קרבו-ניטריד טיטניום (TiCN) בקושר ניקל-קובלט.<br><b>שימוש:</b> אינסרטים לגמר בפלדה ובנירוסטה במהירות גבוהה — גימור משטח מצוין ועמידות לשחיקה ולהיצמדות.<br><b>מגבלה:</b> קשיח פחות מקרביד — לא לחיתוך מקוטע כבד.'},
{id:'sic',name:'SiC — Silicon Carbide',group:'קרמיקה מבנית',color:'#495057',props:{RM:'410 MPa',Rp0:'—',HV:'2800',E:'410 GPa',A:'0%',ρ:'3.21 g/cm³'},
mach:'0% — שחיקה/EDM בלבד',weld:'לא ניתן',
equiv:{},stds:'מפרט יצרן',forms:'לוח · מוט · יציקה',makers:'Saint-Gobain · CoorsTek · Kyocera',
det:'<b>הרכב:</b> Silicon Carbide — קרמיקה ממדרגה ראשונה<br><b>שימוש:</b> חרצות שחיקה (SiC paper), רשתות עמידות חום, SiC Fibers ב-CMC<br><b>E:</b> 410 GPa. ρ=3.21 (קל מאוד לקשיחות!)<br><b>Tmax:</b> 1600°C! CMC=Ceramic Matrix Composite<br><b>⚠️</b> שביר מאוד. Kic=3 MPa√m.'},
{id:'berylco25',name:'Beryllium Copper C17200',group:'ברונזה בריליום',color:'#f59f00',props:{RM:'1380 MPa',Rp0:'1190 MPa',HRC:'42',E:'131 GPa',A:'2%',ρ:'8.25 g/cm³'},
mach:'30%',weld:'אלקטרון קרן / לייזר',
equiv:{ASTM:"B196 / B197",AMS:"4533",EN:"CW101C (CuBe2)"},stds:'ASTM B196 / ASTM B197 / AMS 4533',forms:'לוח · מוט · רצועה · קפיצים',makers:'Materion · NGK Metals · IBC Advanced Alloys',
det:'<b>הרכב:</b> Cu-2%Be-0.3%Co — הנחושת החזקה ביותר!<br><b>שימוש:</b> קפיצי חשמל, מגעים, כלים אנטי-ניצוץ (נפט/גז)<br><b>מוליכות:</b> 25% IACS (×7 מ-SS). חשמל + כוח!<br><b>⚠️</b> Be = רעיל! עיבוד בציוד הגנה בלבד. OSHA limits.'},
{id:'cucrzr',name:'CuCrZr (CW106C / C18150) נחושת-כרום-זירקון',group:'נחושת מוקשית בהזדקנות',color:'#f59f00',props:{RM:'≥490 MPa (אלקטרודות)',Rp0:'≥430 MPa (אלקטרודות)',E:'≈120–130 GPa',A:'≥15%',ρ:'8.9'},
mach:'בינונית',weld:'לא לריתוך היתוך — מאבד הזדקנות',
equiv:{DIN:"2.1293",UNS:"C18150",ISO:"5182 A2/2",RWMA:"Class 2"},stds:'EN 12163 / EN 12165 / ISO 5182',forms:'מוט · דיסקה · פורג׳ · אלקטרודות',makers:'Wieland · Luvata · KME',
det:'<b>הרכב:</b> 0.5–1.2%Cr · 0.03–0.3%Zr · Cu יתרה<br><b>שימוש:</b> אלקטרודות וכובעונים לריתוך נקודתי, גלגלי ריתוך תפר, מחזיקי אלקטרודות, קירור בתבניות.<br><b>תכונות:</b> מוליכות ≥75–80% IACS, שומרת על קשיות בחום.'},
{id:'glidcop',name:'GlidCop AL-15 (Cu-Al2O3)',group:'נחושת ODS',color:'#f59f00',props:{RM:'440 MPa',Rp0:'400 MPa',HB:'130',E:'128 GPa',A:'14%',ρ:'8.88 g/cm³'},
mach:'20%',weld:'אלקטרון קרן',
equiv:{},stds:'מפרט יצרן (Höganäs)',forms:'מוט · פרופיל',makers:'Materion · CuCrZr alternative',
det:'<b>הרכב:</b> Cu + 0.3%Al₂O₃ נפוץ (ODS — Oxide Dispersion Strengthened)<br><b>שימוש:</b> קירור בגלאי חלקיקים CERN, תרמו-אלקטרי, כלי ריתוך<br><b>יתרון:</b> מוליכות 92% IACS + RM=440 MPa + Tmax=800°C!<br><b>מיוחד:</b> נחושת שמחזיקה חוזק בטמפ. גבוהה — נדיר!'},
{id:'nitinol',name:'Nitinol (TiNi 55/45)',group:'סגסוגת זיכרון צורה',color:'#8957e5',props:{RM:'900 MPa',Rp0:'200 MPa',HB:'230',E:'83 GPa',A:'8%',ρ:'6.45 g/cm³'},
mach:'5%',weld:'לייזר בלבד',
equiv:{ASTM:"F2063"},stds:'ASTM F2063 / ISO 15841',forms:'חוט · פח · צינור',makers:'Nitinol Devices · Fort Wayne Metals · NDC',
det:'<b>הרכב:</b> ~55%Ni + 45%Ti — Shape Memory Alloy (SMA)<br><b>תכונה ייחודית:</b> חוזר לצורתו המקורית כשמחומם מעל Af (Austenite finish temp)!<br><b>שימוש:</b> ניטים SMA בתעופה, stents רפואיים, אנטנות, עגינים ספינות חלל, מחברים<br><b>Super Elastic:</b> עד 8% עיבור אלסטי! (פלדה=0.1%)<br><b>⚠️</b> עיבוד קשה מאוד. EDM/מים בלבד.'},
{id:'steel52100',name:'52100 / 100Cr6 (Bearing Steel)',group:'פלדת מסבים',color:'#d29922',props:{RM:'—',Rp0:'—',HRC:'60-65',E:'210 GPa',A:'—',ρ:'7.83 g/cm³'},
mach:'55%',weld:'לא מומלץ',
equiv:{EN:"100Cr6 (1.3505)",JIS:"SUJ2"},stds:'ASTM A295 / EN ISO 683-17',forms:'מוט · חוט · צינור',makers:'SKF Steel · Ovako · Sanyo Special Steel',
det:'<b>הרכב:</b> 1%C, 1.5%Cr, 0.35%Mn — הסטנדרט העולמי למסבים<br><b>שימוש:</b> גלגלי ומסילות מסבים, כדורים, גלגלי מחרוזת<br><b>ט"ח:</b> Austenite 843°C → Oil Quench → Temper 150°C → HRC 60-65<br><b>מיוחד:</b> ניקיון מטלורגי מרבי (Vacuum Melt). כל WT% חייב בתקן ASTM A295.<br><b>⚠️</b> רגיש לחום — לא לריתוך ולא לחיתוך בחום.'},
{id:'steel5160',name:'5160 — Spring Steel',group:'פלדת קפיצים',color:'#d29922',props:{RM:'1930 MPa',Rp0:'1760 MPa',HRC:'50-54',E:'207 GPa',A:'12%',ρ:'7.85 g/cm³'},
mach:'55%',weld:'קשה',
equiv:{EN:"55Cr3 (1.7176, קרוב)",JIS:"SUP9 (קרוב)"},stds:'SAE J404',forms:'רצועה · מוט',makers:'Ovako · Thyssen',
det:'<b>הרכב:</b> 0.58%C, 0.8%Cr — פלדת קפיצים הנפוצה<br><b>שימוש:</b> קפיצי עלים רכבים, קפיצי לחץ, כלי נשק (להבי חרבות), סכינים<br><b>ט"ח:</b> Oil Quench 843°C → Temper 400°C → HRC 50-54<br><b>מיוחד:</b> עמידות עייפות מצוינת. ניתן לריתוך לאחר Anneal.'},
{id:'aermet100',name:'AerMet 100',group:'פלדת תעופה RM מרבי',color:'#cf222e',props:{RM:'1965 MPa',Rp0:'1725 MPa',HRC:'54',E:'196 GPa',A:'14%',ρ:'7.89 g/cm³'},
mach:'40%',weld:'טובה — ER250 filler',
equiv:{AMS:"6532",UNS:"K92580"},stds:'AMS 6532',forms:'לוח · מוט · פורג׳',makers:'Carpenter Technology',
det:'<b>הרכב:</b> 0.23%C, 3.1%Cr, 11.1%Ni, 1.2%Mo, 0.1%Co (Carpenter)<br><b>שימוש:</b> מתלי נחיתה F/A-18, תותחים, פירים כבדים<br><b>RM:</b> 1965 MPa!! + Kic=126 MPa√m — ייחודי!<br><b>ט"ח:</b> Austenite 885°C → Air Cool → Cryogenic -73°C → Age 482°C/5h<br><b>⚠️</b> ITAR controlled. Carpenter Technology בלבד.'},
{id:'hy80',name:'HY-80 / HY-100 (Naval Steel)',group:'פלדת חיל הים',color:'#1f6feb',props:{RM:'760 MPa',Rp0:'690 MPa',HRC:'28',E:'207 GPa',A:'20%',ρ:'7.85 g/cm³'},
mach:'45%',weld:'קשה — E11018-M',
equiv:{MIL:"S-16216"},stds:'MIL-S-16216',forms:'לוח · פורג׳',makers:'Lukens · Bethlehem Steel',
det:'<b>הרכב:</b> 0.18%C, 2.2%Ni, 1.0%Cr, 0.4%Mo, 0.3%Cu — MIL-S-16216<br><b>שימוש:</b> גוף צוללות (HY-80), נושאות מטוסים (HY-100), גשרים תעופה<br><b>TE:</b> Temper 150°C → ↑Kic → ↓DBTT (ductile-brittle transition)<br><b>מיוחד:</b> מחושק לעמידות פגז. אחד הפלדות הראשונות HY (High-Yield).'},
{id:'ss254smo',name:'SS 254 SMO (6Mo)',group:'נירוסטה Super-Austenitic 6Mo',color:'#1f6feb',props:{RM:'650 MPa',Rp0:'295 MPa',HB:'200',E:'195 GPa',A:'40%',ρ:'7.97 g/cm³'},
mach:'30%',weld:'טובה — ERNiCrMo-3',
equiv:{EN:"1.4547",DIN:"X1CrNiMoCuN20-18-7",JIS:"SUS312L"},stds:'ASTM A240 / EN 10088-2',forms:'לוח · מוט · צינור',makers:'Outokumpu 254 SMO · Valbruna',
det:'<b>הרכב:</b> 20%Cr, 18%Ni, 6%Mo, 0.2%N — PREN=43!<br><b>שימוש:</b> התפלת מים, מחזירי חום ים, תעשיית כלור, כימיה אגרסיבית<br><b>PREN=43</b> → עמיד גם בים החוץ ישראלי (PREN>40 = ים פתוח)<br><b>מיוחד:</b> Super Duplex מחיר+ניקל ↑ — 254 SMO לרוב עדיף<br><b>⚠️</b> לא לטמפ. מעל 300°C (Sensitization).'},
{id:'302',name:'AISI 302',group:'נירוסטה אוסטניטית',color:'#3fb950',props:{RM:'515–720 MPa',Rp0:'205 MPa',HB:'150–190',E:'193 GPa',A:'55%',ρ:'8.00'},
mach:'45%',weld:'טובה — ER308',
equiv:{JIS:"SUS302",ASTM:"302"},stds:'ASTM A240 / A313 (חוט/קפיצים) / EN 10088-2',forms:'לוח · חוט · רצועה',makers:'Outokumpu · Sandvik · Ugitech',
det:'<b>הרכב:</b> 18%Cr-8%Ni — כמו 304 עם פחמן מעט גבוה יותר (0.15% מקס).<br><b>שימוש:</b> קפיצים אוסטניטיים (ASTM A313), רשתות, קפיצי טבעת — מתחזק מצוין ב-Cold Work.<br><b>יתרון:</b> Work Hardening גבוה מ-304 — קפיץ 302 חזק יותר מקפיץ 304 באותו קוטר.'},
{id:'hastelloyX',name:'Hastelloy X (Ni-Cr-Mo)',group:'סגסוגת ניקל חום גבוה',color:'#d29922',props:{RM:'785 MPa',Rp0:'360 MPa',HB:'200',E:'197 GPa',A:'43%',ρ:'8.22 g/cm³'},
mach:'18%',weld:'מצוינת',
equiv:{EN:"2.4665",DIN:"NiCr22Fe18Mo"},stds:'ASTM B435 / AMS 5536',forms:'לוח · מוט · צינור',makers:'Haynes Int. · Special Metals · VDM',
det:'<b>הרכב:</b> Ni-22%Cr-18%Fe-9%Mo-0.6%W<br><b>שימוש:</b> תאי שריפה מנועי מטוסים, צינורות תנור תעשייתי, Tmax=1200°C<br><b>Oxidation resistance:</b> מצוין עד 1200°C — נדיר לסגסוגות!<br><b>מיוחד:</b> שילוב Cr+Mo+W = עמידות קורוזיה + חום ביחד<br><b>⚠️</b> עיבוד: קרביד M35/M40.'},
{id:'al2017',name:'Al 2017-T4 (Duralumin)',group:'אלומיניום Cu-Mg ריוט',color:'#f59f00',props:{RM:'425 MPa',Rp0:'275 MPa',HB:'105',E:'72 GPa',A:'22%',ρ:'2.79 g/cm³'},
mach:'65%',weld:'לא מומלץ',
equiv:{EN:"3.1325",DIN:"AlCuMg1",JIS:"A2017"},stds:'ASTM B209 / EN 573-3',forms:'מוט · לוח',makers:'Constellium · Aleris · Alcoa · Kaiser',
det:'<b>הרכב:</b> Al-3.9%Cu-0.6%Mg-0.6%Mn — ה"דורלומין" המקורי<br><b>שימוש:</b> ניטים תעופה (DD Rivet), חלקים מכאניים, פינים, ברגים Al<br><b>T4:</b> Natural Aging בלבד (ניטים חייבים להיות גמישים!)<br><b>היסטוריה:</b> חומר ה-Junkers Ju 52 ו-DC-3. עדיין בשימוש לניטים.'},

{id:'ti15v3cr',name:'Ti-15V-3Cr-3Sn-3Al',group:'טיטניום β גיל',color:'#1f6feb',props:{RM:'1240 MPa',Rp0:'1175 MPa',HB:'370',E:'96 GPa',A:'10%',ρ:'4.76 g/cm³'},
mach:'30%',weld:'בינונית',
equiv:{AMS:"4914"},stds:'AMS 4914',forms:'לוח · רצועה · קפיצים',makers:'TIMET · ATI · Carpenter',
det:'<b>הרכב:</b> Ti-15%V-3%Cr-3%Sn-3%Al — Beta Titanium<br><b>שימוש:</b> קפיצי תעופה, פרזול מבנה Boeing 777<br><b>יתרון:</b> ניתן לכיפוף קר! אחרי Aging → RM מרבי<br><b>ט"ח:</b> STA: Solution 790°C + Age 510°C/8h → RM 1240 MPa<br><b>⚠️</b> β Metastable — לא לחשיפה מעל 500°C.'},
{id:'tibetac',name:'Beta C (Ti-3Al-8V-6Cr-4Mo-4Zr)',group:'טיטניום β',color:'#1f6feb',props:{RM:'≈1200–1400 MPa (מוזדקן, טיפוסי)',E:'≈105 GPa',ρ:'4.82'},
mach:'20%',weld:'טובה',
equiv:{ASTM:"Grade 19",UNS:"R58640"},stds:'ASTM B348 Grade 19',forms:'מוט · לוח · צינור',makers:'ATI · TIMET',
det:'<b>הרכב:</b> 3.0–4.0%Al · 7.5–8.5%V · 5.5–6.5%Cr · 3.5–4.5%Mo · 3.5–4.5%Zr<br><b>שימוש:</b> קפיצים וברגים בתעופה, ציוד קידוח בנפט וגז — סגסוגת β שנוחה לעיצוב קר במצב מומס ומתחזקת מאוד בהזדקנות.<br><b>ט״ח:</b> המסה + הזדקנות.'},
{id:'za8',name:'ZA-8 Zinc Alloy',group:'סגסוגת אבץ יציקה',color:'#495057',props:{RM:'374 MPa',Rp0:'290 MPa',HB:'100',E:'85 GPa',A:'8%',ρ:'6.30 g/cm³'},
mach:'70%',weld:'בינונית',
equiv:{ASTM:"B86",EN:"ZnAl8Cu1 (ZP8)"},stds:'ASTM B86 / EN 12844',forms:'יציקת לחץ · יציקה כבידה',makers:'Eastern Alloys · Norsk Hydro',
det:'<b>הרכב:</b> Zn-8.4%Al-1%Cu-0.02%Mg — ZAMAK משופר<br><b>שימוש:</b> יציקות Hot Chamber, מסבים Gravity, חלקי דפיסה<br><b>vs Al HPDC:</b> זול יותר, קל לעיבוד, גמר טוב — אך כבד יותר<br><b>מיוחד:</b> ניתן ליציקת Gravity (לא רק HPDC) → ↑דיוק<br><b>⚠️</b> לא לטמפ. מעל 120°C (Creep!).'},
{id:'babbitt',name:'Babbitt — White Metal (SnSbCu)',group:'מתכת לבנה מסבים',color:'#495057',props:{RM:'60 MPa',Rp0:'—',HB:'25',E:'52 GPa',A:'7%',ρ:'7.38 g/cm³'},
mach:'60%',weld:'לא מומלץ',
equiv:{ASTM:"B23"},stds:'ASTM B23 / ISO 4381',forms:'יציקה · עטיפת מסבים',makers:'Babbitt Metal · Glyco · Federal-Mogul',
det:'<b>הרכב:</b> Sn-7.5%Sb-3.4%Cu (Grade 2) — מתכת מסבים רכה<br><b>שימוש:</b> מסבי Sliding Bearings, ציר ראשי של מנועים, גנרטורים<br><b>עיקרון:</b> רכה → מכסה חספוסי ציר. קשיח ← חזק מספיק לנשיאת עומס<br><b>מיוחד:</b> כשציר נוגע → Babbitt נכנע ראשון. לא הציר!<br><b>שמן:</b> חובה תמיד! פסיכה בלי שמן = נזק מיידי.'},
{id:'alumina',name:'Al₂O₃ — Alumina 99.5%',group:'קרמיקה אלומינה',color:'#495057',props:{RM:'380 MPa',Rp0:'—',HV:'1800',E:'380 GPa',A:'0%',ρ:'3.95 g/cm³'},
mach:'0% — שחיקה בלבד',weld:'לא ניתן',
equiv:{ASTM:"F603 (רפואי)",EN:"IEC 60672-3 (C 799)"},stds:'ASTM F603 (שתלים) / IEC 60672-3',forms:'לוח · מוט · כלי חיתוך',makers:'Kyocera · CoorsTek · Saint-Gobain',
det:'<b>הרכב:</b> Al₂O₃ 99.5% — קרמיקה הנפוצה ביותר!<br><b>שימוש:</b> מבדים חשמל, צינורות חום, חוביות, כלי חיתוך (Insert קרמי)<br><b>E=380 GPa</b> — נוקשה יותר מפלדה!<br><b>Tmax:</b> 1700°C. מוליכות חשמל: 0 (מבדה מושלמת)<br><b>⚠️</b> שביר מאוד. Kic=4 MPa√m. לא לחבטות!'},
{id:'aln',name:'אלומיניום ניטריד AlN',group:'קרמיקה מוליכת חום',color:'#495057',props:{RM:'320 MPa',Rp0:'—',HV:'1100',E:'330 GPa',A:'0%',ρ:'3.26 g/cm³'},
mach:'0% — שחיקה בלבד',weld:'לא ניתן',
equiv:{},stds:'מפרט יצרן',forms:'מצע · לוח · חלקים מעובדים',makers:'Kyocera · CoorsTek · Maruwa',
det:'<b>מבנה:</b> ניטריד אלומיניום, קרמיקה קוולנטית.<br><b>שימוש:</b> מצעים ומפזרי חום לאלקטרוניקת הספק ולד, רכיבים בציוד שבבים — מוליכות חום 140–230 W/m·K (פי 5–7 מאלומינה) עם בידוד חשמלי.<br><b>התפשטות:</b> 4.5×10⁻⁶/°C, קרובה לסיליקון.'},
{id:'hbn',name:'בורון ניטריד משושה hBN',group:'קרמיקה הניתנת לעיבוד',color:'#495057',props:{RM:'18–140 MPa',Rp0:'—',E:'14–60 GPa',A:'0%',ρ:'1.9–2.1 g/cm³'},
mach:'90% — עיבוד שבבי רגיל',weld:'לא ניתן',
equiv:{},stds:'מפרט יצרן',forms:'בלוק · מוט · אבקה',makers:'Saint-Gobain (Combat) · 3M · Momentive',
det:'<b>מבנה:</b> בורון ניטריד במבנה שכבות (כמו גרפיט), נכבש בחום.<br><b>שימוש:</b> מבודדים לחום גבוה, חלקים בתנורי ואקום, נחירים ותבניות למתכות מותכות, סיכה מוצקה — רך וניתן לעיבוד שבבי רגיל.<br><b>הערה:</b> התכונות משתנות מאוד בין דרגות ובין כיווני הכבישה.'},
{id:'si3n4',name:'Si₃N₄ — Silicon Nitride',group:'קרמיקה ניטריד סיליקון',color:'#495057',props:{RM:'700 MPa',Rp0:'—',HV:'1600',E:'310 GPa',A:'0%',ρ:'3.25 g/cm³'},
mach:'0% — שחיקה/EDM',weld:'לא ניתן',
equiv:{},stds:'מפרט יצרן',forms:'לוח · מוט · מסבים',makers:'Kyocera · CoorsTek · Coorstek',
det:'<b>הרכב:</b> Si₃N₄ — קרמיקה מבנית גבוהה ביצועים<br><b>שימוש:</b> כדורי מסבים Hybrid (Si₃N₄ על מסילת פלדה!), כלי חיתוך Inconel, רכבי חלל<br><b>יתרון vs Al₂O₃:</b> Kic=7 MPa√m — עמיד פי 2 לשבר!<br><b>Hybrid Bearings:</b> ↑RPM 40%. ↓חום. ↓Lube. ↑חיי מסב.'},
{id:'zro2',name:'ZrO₂ — Zirconia TZP',group:'קרמיקה ציקוניה',color:'#495057',props:{RM:'1200 MPa',Rp0:'—',HV:'1300',E:'210 GPa',A:'0%',ρ:'6.05 g/cm³'},
mach:'0% — שחיקה בלבד',weld:'לא ניתן',
equiv:{EN:"ISO 13356"},stds:'ISO 13356',forms:'לוח · מוט · צינור',makers:'CoorsTek · Kyocera · Saint-Gobain',
det:'<b>הרכב:</b> ZrO₂ + 3%Y₂O₃ (3Y-TZP) — קרמיקה "קשיחה"<br><b>שימוש:</b> שיניים רפואיות, ידיות כלים, מדידי O₂, שסתומי שפשוף<br><b>RM=1220 MPa</b> — חזק כמו פלדה! Kic=10 MPa√m<br><b>מיוחד:</b> Transformation Toughening — גדל כשנסדק → עוצר את הסדק!<br><b>צבע:</b> לבן/שנהב → שיניים מושלמות אסתטית.'},
{id:'pcd',name:'PCD — יהלום פוליקריסטלי',group:'חומר כלי חיתוך עליון',color:'#495057',props:{RM:'—',Rp0:'—',HV:'8000–10000',E:'925 GPa',A:'0%',ρ:'3.9–4.1 g/cm³'},
mach:'0% — לחומרי כלי, אינו מעובד',weld:'לא ניתן',
equiv:{},stds:'ISO 513 (DP)',forms:'טבעת מולחמת על אינסרט קרביד',makers:'Element Six · Sumitomo · US Synthetic',
det:'<b>הרכב:</b> גרגרי יהלום מלוכדים בקובלט/קרמיקה בלחץ-חום קיצוני (HPHT).<br><b>שימוש:</b> חיתוך אלומיניום, נחושת, קומפוזיטים (CFRP), גרפיט — חיי כלי פי 50-100 מקרביד!<br><b>אזהרה:</b> אסור על ברזל! הפחמן מתמוסס בברזל חם (דיפוזיה) — הכלי נשחק מיידית.'},
{id:'pcbn',name:'PCBN — בורון ניטריד פוליקריסטלי',group:'חומר כלי חיתוך לפלדה מוקשית',color:'#495057',props:{RM:'—',Rp0:'—',HV:'4000–5000',E:'675 GPa',A:'0%',ρ:'3.4 g/cm³'},
mach:'0% — לחומרי כלי, אינו מעובד',weld:'לא ניתן',
equiv:{},stds:'ISO 513 (BL / BH)',forms:'טבעת מולחמת על אינסרט קרביד',makers:'Element Six · Sumitomo · Kyocera',
det:'<b>הרכב:</b> Cubic Boron Nitride — השני בקשיות אחרי יהלום, אך יציב כימית מול ברזל!<br><b>שימוש:</b> Hard Turning של פלדות 45-65HRC (במקום שחיקה!), יציקות אפור בקצב גבוה.<br><b>יתרון:</b> מייתר תהליכי שחיקה יקרים — חריטה ישירה של חומר מוקשה בדיוק IT6-7.'},
{id:'b4c',name:'B4C — בורון קרביד',group:'קרמיקה מבנית/שריון',color:'#495057',props:{RM:'350–450 MPa',Rp0:'—',HV:'2800–3200',E:'450 GPa',A:'0%',ρ:'2.52 g/cm³'},
mach:'0% — שחיקת יהלום בלבד',weld:'לא ניתן',
equiv:{},stds:'מפרט יצרן',forms:'לוחות שריון · אבקת שחיקה',makers:'CoorsTek · 3M · ESK Ceramics',
det:'<b>קשיות:</b> שלישית בטבע אחרי יהלום ו-CBN!<br><b>שימוש:</b> שכבות שריון גוף (Body Armor) — קל פי 30% מ-Al2O3 באותה הגנה, זרבובי חול (Sandblast Nozzles), אבקת ליטוש/לאפינג.<br><b>יתרון:</b> יחס קשיות/משקל מהטובים בטבע — שריון אישי קל ויעיל.'},
{id:'molybdenum',name:'Molybdenum (Mo)',group:'מתכת חסינת חום',color:'#8957e5',props:{RM:'700 MPa',Rp0:'560 MPa',HB:'230',E:'329 GPa',A:'25%',ρ:'10.22 g/cm³'},
mach:'25%',weld:'אלקטרון קרן / לייזר',
equiv:{ASTM:"B386"},stds:'ASTM B386 / ASTM B387',forms:'לוח · מוט · חוט',makers:'H.C. Starck · Plansee · Climax Molybdenum',
det:'<b>Tm:</b> 2623°C — שלישי בגבוהי נקודת המסה<br><b>שימוש:</b> אלקטרודות תנורים, Die Casting תבניות, רשתות X-ray, סרנים חלל<br><b>E=329 GPa</b> — נוקשה פי 1.6 מפלדה<br><b>CTE:</b> 5.0 μm/m·K — קרוב ל-Silicon → Package אלקטרוניקה<br><b>⚠️</b> שביר בטמפ. חדר! DBTT ~30°C. עיבוד חם בלבד.'},
{id:'tungsten',name:'Tungsten (W) טונגסטן טהור',group:'מתכת חסינת חום',color:'#8957e5',props:{RM:'980–1510 MPa',Rp0:'760–1170 MPa',HB:'350–450',E:'411 GPa',A:'2–25%',ρ:'19.25 g/cm³'},
mach:'15% — שביר וקשה',weld:'אלקטרון קרן / TIG בזהירות',
equiv:{ASTM:"B760"},stds:'ASTM B760 / ASTM B777 (סגסוגות כבדות)',forms:'מוט · לוח · חוט · אבקה',makers:'Plansee · H.C. Starck · Midwest Tungsten',
det:'<b>Tm:</b> 3422°C — נקודת ההיתוך הגבוהה ביותר מכל מתכת!<br><b>שימוש:</b> אלקטרודות ריתוך TIG, משקולות איזון (צפיפות עצומה), מגני קרינה, כלי חיתוך (בסיס לקרביד).<br><b>אזהרה:</b> שביר בטמפ׳ חדר (DBTT גבוה) — עיבוד דורש חימום או כלים מיוחדים.'},
{id:'wha',name:'סגסוגת טונגסטן כבדה (ASTM B777)',group:'סגסוגת טונגסטן',color:'#8957e5',props:{RM:'≥690–758 MPa (לפי Class)',E:'310–359 GPa',ρ:'16.85–18.85'},
mach:'טובה יחסית — ניתנת לעיבוד',weld:'לא מקובל — הלחמה קשה',
equiv:{ASTM:"B777 Class 1–4"},stds:'ASTM B777',forms:'מוט · לוח · בלוק · חלקים מוגמרים',makers:'Plansee · ATI · Wolfmet',
det:'<b>הרכב:</b> 90–97%W (Class 1–4) עם קושר Ni-Fe או Ni-Cu<br><b>שימוש:</b> משקלות איזון, מיגון קרינה, חלקים מסתובבים, ריסון רעידות.<br><b>הערה:</b> Ni-Fe מגנטית; Ni-Cu לא מגנטית (Class 4 רק מגנטית).'},
{id:'cuw',name:'נחושת-טונגסטן W-Cu 75/25 (ASTM B702)',group:'סגסוגת טונגסטן',color:'#8957e5',props:{RM:'585–654 MPa (Class D)',ρ:'≈14.8'},
mach:'טובה — כלי קרביד',weld:'לא — הלחמה קשה',
equiv:{ASTM:"B702 Class D",RWMA:"Class 11"},stds:'ASTM B702',forms:'מוט · לוח · חלקים מוגמרים',makers:'Plansee · Kefeng · Mi-Tech',
det:'<b>מבנה:</b> שלד טונגסטן מוחדר בנחושת (Class A 50/50 עד Class E 80/20)<br><b>שימוש:</b> אלקטרודות EDM לפלדות קשות וקרביד, אלקטרודות לריתוך בהקרנה ובלחיצה, מגעים חשמליים בזרם גבוה, מפזרי חום.<br><b>תכונות:</b> מוליכות 41–48% IACS (Class D), עמידות לשחיקת קשת.'},
{id:'hiperco50',name:'Hiperco 50 (Fe-49Co-2V)',group:'סגסוגת מגנטית רכה ברזל-קובלט',color:'#8957e5',props:{RM:'—',ρ:'8.12',Bs:'2.4 T'},
mach:'40%',weld:'—',
equiv:{UNS:"R30005",ASTM:"A801 Type 1"},stds:'ASTM A801 Type 1 / MIL-A-47182',forms:'פס · ערימות למינציה',makers:'Carpenter · VAC (Vacoflux)',
det:'<b>הרכב:</b> כ-49%Co · כ-49%Fe · כ-2%V (נומינלי)<br><b>שימוש:</b> למינציות לרוטורים ולסטטורים במנועים וגנרטורים בתעופה, מפעילים, חלקי מגנט — הרוויה המגנטית הגבוהה בחומרים המסחריים (2.4 T).<br><b>ט״ח:</b> חישול סופי בוואקום או באווירה מגינה אחרי החיתוך.'},
{id:'mumetal',name:'Mu-metal (80Ni-Mo)',group:'סגסוגת מגנטית רכה ניקל-ברזל',color:'#8957e5',props:{RM:'—',ρ:'8.7',Bs:'≈0.75–0.8 T (טיפוסי)'},
mach:'60%',weld:'—',
equiv:{},stds:'ASTM A753',forms:'פס · פח · חלקים מעוצבים',makers:'Carpenter (HyMu 80) · VAC · MuShield',
det:'<b>הרכב:</b> כ-80%Ni · כ-4–5%Mo · Fe יתרה (נומינלי)<br><b>שימוש:</b> מיגון מגנטי לחיישנים, לשפופרות ולמכשירים רפואיים, ליבות לשנאים ולחיישנים רגישים — חדירות מגנטית גבוהה מאוד בשדות חלשים.<br><b>ט״ח:</b> חישול במימן אחרי העיצוב — עיבוד או כיפוף אחרי החישול הורסים את החדירות.'},
{id:'ni48',name:'סגסוגת 48% ניקל (Permalloy 50)',group:'סגסוגת מגנטית רכה ניקל-ברזל',color:'#8957e5',props:{RM:'—',ρ:'8.25',Bs:'≈1.5–1.6 T (טיפוסי)'},
mach:'60%',weld:'—',
equiv:{},stds:'ASTM A753',forms:'פס · פח · מוט',makers:'Carpenter (High Permeability 49) · VAC',
det:'<b>הרכב:</b> כ-48%Ni · Fe יתרה (נומינלי)<br><b>שימוש:</b> ליבות לשנאים ולמשרנים, ממסרים, מנועי צעד, חיישנים — פשרה בין רוויה גבוהה (יותר מ-Mu-metal) לחדירות גבוהה.<br><b>ט״ח:</b> חישול במימן אחרי העיצוב.'},
{id:'pureiron',name:'ברזל מגנטי טהור (Armco)',group:'ברזל מגנטי רך',color:'#8957e5',props:{RM:'—',ρ:'7.87',Bs:'≈2.1 T (טיפוסי)'},
mach:'50%',weld:'טובה',
equiv:{},stds:'ASTM A848 / ASTM A1126',forms:'מוט · פח · לוח',makers:'AK Steel (Armco) · Cleveland-Cliffs',
det:'<b>הרכב:</b> ברזל בטוהר גבוה עם פחמן נמוך מאוד (נומינלי, כ-99.8%Fe)<br><b>שימוש:</b> ליבות לאלקטרומגנטים וממסרים בזרם ישר, חלקי קטבים, מיגון מגנטי בשדות חזקים — רוויה גבוהה ומחיר נמוך.<br><b>מגבלה:</b> הפסדים גבוהים בזרם חילופין — לא ללמינציות.'},
{id:'elecsteel',name:'פלדת חשמל (סיליקון)',group:'פלדה מגנטית רכה',color:'#8957e5',props:{RM:'—',ρ:'≈7.65',Bs:'≈2.0 T (טיפוסי)'},
mach:'—',weld:'—',
equiv:{},stds:'ASTM A677 / ASTM A876 / EN 10106 / EN 10107',forms:'פח בגלילים · למינציות',makers:'thyssenkrupp · voestalpine · Nippon Steel',
det:'<b>הרכב:</b> ברזל עם סיליקון (בדרך כלל עד כ-3.5%), פחמן נמוך מאוד<br><b>שימוש:</b> למינציות לשנאים (מכוונת גרעין) ולמנועים וגנרטורים (לא מכוונת) — הסיליקון מעלה את ההתנגדות החשמלית ומקטין הפסדי זרמי ערבולת.<br><b>מסופקת:</b> פח דק עם ציפוי מבודד.'},
{id:'zirconium',name:'Zirconium (Zr) זירקוניום',group:'מתכת ריאקטורים/כימיה',color:'#8957e5',props:{RM:'380–550 MPa',Rp0:'240–380 MPa',HB:'145–200',E:'99 GPa',A:'20–30%',ρ:'6.52 g/cm³'},
mach:'40%',weld:'TIG בגז אינרטי — כמו טיטניום',
equiv:{ASTM:"B551 R60702"},stds:'ASTM B551 / ASME SB-551',forms:'לוח · מוט · צינור',makers:'ATI Wah Chang · Sandvik',
det:'<b>שימוש:</b> כלי לחץ כימיים (עמידות חומצות קיצונית!), צינורות דלק גרעיני (שקוף לנויטרונים!), שתלים רפואיים.<br><b>יתרון:</b> עמידות כימית עולה על טיטניום בחומצות מסוימות (HCl, H2SO4 מדולל).<br><b>אזהרה:</b> אבק Zr נפיץ — כמו טיטניום, זהירות בעיבוד יבש.'},
{id:'beryllium',name:'Beryllium (Be) בריליום',group:'מתכת קלה/אופטיקה',color:'#8957e5',props:{RM:'370–450 MPa',Rp0:'240–330 MPa',HB:'80–110',E:'303 GPa',A:'2–3%',ρ:'1.85 g/cm³'},
mach:'20% — רעיל! אבק מסוכן',weld:'לא מומלץ — Brazing בלבד',
equiv:{},stds:'מפרטי יצרן (למשל Materion)',forms:'לוח · אבקה מוצקת (HIP)',makers:'Materion · IBC Advanced Alloys',
det:'<b>יחס E/ρ:</b> הגבוה ביותר מכל מתכת מבנית! קשיח פי 6 מאלומיניום באותו משקל.<br><b>שימוש:</b> מראות טלסקופ חלל (JWST!), מבני לוויין, חלונות קרינת רנטגן.<br><b>⚠️ סכנה בריאותית חמורה:</b> אבק בריליום גורם למחלת ריאות כרונית (Berylliosis) — עיבוד רק במתקן מוסמך עם שאיבה ובידוד מלא!'},
{id:'tantalum',name:'Tantalum (Ta)',group:'מתכת כימיה',color:'#8957e5',props:{RM:'270 MPa',Rp0:'170 MPa',HB:'60',E:'186 GPa',A:'30%',ρ:'16.69 g/cm³'},
mach:'15%',weld:'אלקטרון קרן',
equiv:{ASTM:"B708"},stds:'ASTM B708',forms:'לוח · מוט · חוט · צינור',makers:'H.C. Starck · Plansee · Cabot',
det:'<b>Tm:</b> 2996°C — עמידות קורוזיה כמו זכוכית!<br><b>שימוש:</b> מיכלי חומצה HCl/H₂SO₄, קבלים Ta, ניתוחים ראש (skull plates)<br><b>ביו-תאימות:</b> מושלמת — גוף לא מזהה כזר!<br><b>Corrosion:</b> עמיד ל-HCl, H₂SO₄, HNO₃ — כמעט הכל<br><b>⚠️</b> יקר מאוד ($150/kg). HF → מסיס! זהירות.'},
{id:'torlon',name:'Torlon PAI (Polyamide-Imide)',group:'פולימר PAI ביצועים מרביים',color:'#2ea44f',props:{RM:'190 MPa',Rp0:'—',HRR:'120',E:'5.0 GPa',A:'7%',ρ:'1.42 g/cm³'},
mach:'35%',weld:'לא מומלץ',
equiv:{ISO:"PAI",ASTM:"D5204"},stds:'ASTM D5204 / ASTM D7292 (צורות)',forms:'מוט · לוח',makers:'Solvay Torlon · Quadrant',
det:'<b>הרכב:</b> Polyamide-Imide — המפלסטיק החזק ביותר בלי מילוי!<br><b>Tmax:</b> 260°C רציף. 300°C קצר<br><b>שימוש:</b> מחברים חלל, שסתומי קומפרסור, מסבים אוויר NASA<br><b>vs PEEK:</b> RM גבוה יותר. Tmax גבוה. אך קשה יותר לעיבוד<br><b>⚠️</b> מאוד יקר. עיבוד: יבש.'},
{id:'pps',name:'PPS — Polyphenylene Sulfide',group:'פולימר PPS חצי-גבישי',color:'#2ea44f',props:{RM:'93 MPa',Rp0:'—',HRR:'125',E:'3.45 GPa',A:'15%',ρ:'1.35 g/cm³'},
mach:'50%',weld:'Ultrasonic',
equiv:{ISO:"PPS",ASTM:"D4067"},stds:'ASTM D4067 / ASTM D6358',forms:'לוח · מוט · גרנולות',makers:'Celanese Fortron · Solvay Ryton · Toray',
det:'<b>הרכב:</b> Polyphenylene Sulfide — Fortron, Ryton<br><b>Tmax:</b> 220°C רציף. עמידות כימית מצוינת!<br><b>שימוש:</b> פלאגים ושקעים, מרכבות משאבות כימיות, קרבורטורים<br><b>יתרון:</b> עמיד לרוב ממסים. גמר מעולה. ↓ Moisture absorption<br><b>מיוחד:</b> UL 94 V-0 ללא תוספות — לא בוער מעצמו!'},
{id:'vespel',name:'Vespel SP-1 (Polyimide)',group:'פולימר PI חלל',color:'#2ea44f',props:{RM:'90 MPa',Rp0:'—',HRR:'45',E:'3.1 GPa',A:'7%',ρ:'1.43 g/cm³'},
mach:'20%',weld:'לא ניתן',
equiv:{ISO:"PI"},stds:'מפרט יצרן (DuPont Vespel)',forms:'מוט · לוח · חלקים יצוקים',makers:'DuPont Vespel · Solvay Torlon-PI',
det:'<b>הרכב:</b> Polyimide — DuPont Vespel<br><b>Tmax:</b> 300°C רציף. 480°C לזמן קצר — ייחודי!<br><b>שימוש:</b> NASA, ESA: בוכנות, מסבים, וושרים במנועי רקטות<br><b>יחס חיכוך:</b> μ=0.2 יבש — מצוין ללא שמן<br><b>⚠️</b> יקר מאוד מאוד ($1000+/kg). DuPont בלבד.'},
{id:'elgiloy',name:'Elgiloy (Co-Cr-Ni-Mo)',group:'סגסוגת קובלט קפיצים',color:'#8957e5',props:{RM:'2070 MPa',Rp0:'1720 MPa',HRC:'50',E:'190 GPa',A:'8%',ρ:'8.30 g/cm³'},
mach:'15%',weld:'Laser / EBW',
equiv:{AMS:"5833 / 5834 / 5876",UNS:"R30003",EN:"2.4711"},stds:'ASTM F1058 / AMS 5833 / AMS 5876 / NACE MR0175',forms:'חוט · רצועה · קפיצים',makers:'Elgiloy Specialty Metals · Fort Wayne Metals',
det:'<b>הרכב:</b> Co 39–41%, Cr 19–21%, Ni 14–16%, Mo 6–8%, Fe יתרה (Co-Cr-Ni-Mo). זו לא L-605<br><b>שימוש:</b> קפיצים עמידים לקורוזיה, חוטים אורתודונטיים ומכשירים רפואיים, רכיבים בבארות נפט וגז<br><b>E≈190 GPa</b>, צפיפות 8.30 g/cm³, לא מגנטית<br><b>Corrosion:</b> עמידה מאוד במי ים ולשבר קורוזיה-מתח (NACE MR0175). לשתלים: ASTM F1058, ISO 5832-7<br><b>מיוחד:</b> עד כ-2275 MPa אחרי עיבוד קר והזדקנות (527 °C, 5 שעות). עבודה עד 454 °C'},
{id:'monelk500',name:'Monel K-500',group:'ניקל-נחושת מוקשה',color:'#8957e5',props:{RM:'1000–1170 MPa',Rp0:'690–830 MPa',HB:'280–330',E:'179 GPa',A:'20%',ρ:'8.44 g/cm³'},
mach:'25%',weld:'קשה — Age לאחר ריתוך',
equiv:{EN:"2.4375",ASTM:"B865",UNS:"N05500"},stds:'ASTM B865 / AMS 4676',forms:'מוט · פורג׳ · חוט',makers:'Special Metals · VDM Metals',
det:'<b>הרכב:</b> Monel 400 + Al-Ti להזדקנות (Age Hardening) — חוזק כפול ממונל רגיל!<br><b>שימוש:</b> ציוד קידוח נפט (לא-מגנטי! Non-Sparking), ברגים ימיים בעומס, צירי משאבות כימיות.<br><b>יתרון:</b> עמידות קורוזיה של מונל + חוזק פלדה סגסוגת — נדיר בשילוב הזה.'},
{id:'hastelloyC22',name:'Hastelloy C-22 (N06022)',group:'סופר-סגסוגת עמידות כימית',color:'#8957e5',props:{RM:'≈690 MPa (מחושל)',Rp0:'≈310 MPa (מחושל)',E:'206 GPa',A:'≈45%',ρ:'8.69'},
mach:'35%',weld:'טובה — תיל תואם (ERNiCrMo-10)',
equiv:{UNS:"N06022"},stds:'ASTM B574 / ASTM B575',forms:'מוט · לוח · פח · צינור',makers:'Haynes International · VDM',
det:'<b>הרכב:</b> 20–22.5%Cr · 12.5–14.5%Mo · 2.5–3.5%W · 2–6%Fe · Ni יתרה<br><b>שימוש:</b> ציוד כימי בסביבות מעורבות (מחמצנות ומחזרות), פירוק פסולת, תרופות — עמידה לקורוזיה מקומית בכלורידים.<br><b>השוואה:</b> יותר כרום מ-C-276, ולכן עדיפה בסביבות מחמצנות.'},
{id:'al1050',name:'Al 1050-H14',group:'אלומיניום 1xxx — טהור',color:'#f59f00',alFam:'1xxx',props:{RM:'105 MPa',Rp0:'85 MPa',HB:'30',E:'69 GPa',A:'8%',rho:'2.71 g/cm3'},
mach:'90%',weld:'מצוינת',
equiv:{EN:"3.0255",DIN:"Al99.5",JIS:"A1050",BS:"1B"},stds:'ASTM B209 / EN 485-2',forms:'לוח · פויל · צינור',makers:'Hydro · Novelis · UACJ · Alcoa',
det:'<b>הרכב:</b> Al 99.5% טהורה. מוליכות חשמל מצוינת.<br><b>שימוש:</b> לוחות מחסום, כלי מטבח, ציוד כימי, אריזות מזון<br><b>מוליכות:</b> 57% IACS. ריתוך מצוין.<br><b>אזהרה:</b> חוזק נמוך — לא לשימוש מבני!'},
{id:'al1350',name:'Al 1350-H19',group:'אלומיניום 1xxx — מוליכות',color:'#f59f00',alFam:'1xxx',props:{RM:'185 MPa',Rp0:'165 MPa',HB:'50',E:'69 GPa',A:'1.5%',rho:'2.71 g/cm3'},
mach:'80%',weld:'מצוינת',
equiv:{EN:"EN AW-1350 (EAl99.5)",ASTM:"1350"},stds:'ASTM B230 / EN 573-3 / IEC 60889',forms:'חוט · מוט · BusBar',makers:'Southwire · Nexans · Prysmian',
det:'<b>הרכב:</b> Al 99.5%+ טוהר גבוה. ASTM B230/B231.<br><b>שימוש:</b> כבלי חשמל, BusBar, קווי מתח גבוה<br><b>מוליכות:</b> 61.8% IACS — הגבוהה בין אלומינים!<br><b>אזהרה:</b> H19 = קשיח מאוד. לא לכיפוף!'},
{id:'al2014',name:'Al 2014-T6',group:'אלומיניום 2xxx — Cu תעופה',color:'#f59f00',alFam:'2xxx',props:{RM:'483 MPa',Rp0:'414 MPa',HB:'135',E:'73 GPa',A:'13%',rho:'2.80 g/cm3'},
mach:'70%',weld:'לא מומלץ',
equiv:{EN:"3.1255",DIN:"AlCuSiMn",JIS:"A2014",AMS:"2770"},stds:'ASTM B209 / AMS 2770',forms:'לוח · מוט · פורג׳',makers:'Alcoa · Constellium · Kaiser',
det:'<b>הרכב:</b> Al-4.4%Cu-0.8%Si-0.8%Mn-0.5%Mg<br><b>שימוש:</b> חישולי תעופה, גלי הנעה כבדים, בתי מנועים<br><b>ט"ח:</b> T6: Solution 502C + Age 160C/18h<br><b>אזהרה:</b> עמידות קורוזיה נמוכה! Alclad נדרש.'},
{id:'al2025',name:'Al 2025-T6',group:'אלומיניום 2xxx — חישול',color:'#f59f00',alFam:'2xxx',props:{RM:'400 MPa',Rp0:'310 MPa',HB:'110',E:'72 GPa',A:'19%',rho:'2.82 g/cm3'},
mach:'60%',weld:'לא מומלץ',
equiv:{ASTM:"2025"},stds:'ASTM B247',forms:'פורג׳ בלבד',makers:'Alcoa · Constellium · Kaiser',
det:'<b>הרכב:</b> Al-4.4%Cu-0.8%Si-0.8%Mn<br><b>שימוש:</b> בורגי מדחס (Propeller Hub), חישולי תעופה<br><b>ריתוך:</b> גרוע. לחישולים בלבד.'},
{id:'al2195',name:'Al 2195 Al-Li',group:'אלומיניום 2xxx — Li חלל',color:'#f59f00',alFam:'2xxx',props:{RM:'590 MPa',Rp0:'530 MPa',HB:'155',E:'79 GPa',A:'12%',rho:'2.71 g/cm3'},
mach:'30%',weld:'לא מומלץ',
equiv:{ASTM:"2195"},stds:'מפרטי AMS ויצרני תעופה וחלל',forms:'לוח · מוט',makers:'Alcoa · Constellium',
det:'<b>הרכב:</b> Al-4.0%Cu-1.0%Li-0.4%Mg-0.4%Ag<br><b>Li:</b> כל 1% Li = -3% צפיפות + +6% E!<br><b>שימוש:</b> טנקי דלק Space Shuttle ET, מבנה Boeing 784<br><b>אזהרה:</b> Li = ריאקטיבי! עיבוד בסביבה יבשה. יקר.'},
{id:'al2618',name:'Al 2618-T651',group:'אלומיניום 2xxx — בוכנות חום',color:'#f59f00',alFam:'2xxx',props:{RM:'440 MPa',Rp0:'370 MPa',HB:'115',E:'73 GPa',A:'10%',rho:'2.76 g/cm3'},
mach:'60%',weld:'לא מומלץ',
equiv:{EN:"EN AW-2618A (AlCu2Mg1.5Ni)",AMS:"4132"},stds:'AMS 4132 / EN 573-3',forms:'מוט · פורג׳',makers:'Alcoa · Constellium · Aleris',
det:'<b>הרכב:</b> Al-2.3%Cu-1.6%Mg-1.1%Fe-1.0%Ni<br><b>Tmax:</b> 200C! (vs 2024 = 125C)<br><b>שימוש:</b> בוכנות מנועי מטוסים ומכוניות ספורט, גלי הנעה חמים<br><b>מיוחד:</b> Fe+Ni = יציבות תרמית גבוהה. Rolls-Royce.'},
{id:'al3004',name:'Al 3004-H19',group:'אלומיניום 3xxx — Mn פחיות',color:'#f59f00',alFam:'3xxx',props:{RM:'215 MPa',Rp0:'195 MPa',HB:'52',E:'70 GPa',A:'2%',rho:'2.72 g/cm3'},
mach:'75%',weld:'מצוינת',
equiv:{EN:"EN AW-3004 (AlMn1Mg1)",JIS:"A3004"},stds:'ASTM B209 / EN 485-2',forms:'לוח · קנקנים · גליל',makers:'Novelis · Aleris · Hydro · Alcoa',
det:'<b>הרכב:</b> Al-1.2%Mn-1.0%Mg<br><b>שימוש:</b> גוף פחיות שתייה! מיליארדים לשנה<br><b>מיוחד:</b> 3004 גוף + 5182 מכסה = פחית שתייה סטנדרטית<br><b>H19:</b> Hard Drawn — דק ועמיד.'},
{id:'al3105',name:'Al 3105-H14',group:'אלומיניום 3xxx — Mn גג',color:'#f59f00',alFam:'3xxx',props:{RM:'150 MPa',Rp0:'130 MPa',HB:'40',E:'69 GPa',A:'5%',rho:'2.72 g/cm3'},
mach:'80%',weld:'מצוינת',
equiv:{EN:"EN AW-3105 (AlMn0.5Mg0.5)",JIS:"A3105"},stds:'ASTM B209 / EN 485-2',forms:'לוח · סרט',makers:'Hydro · Novelis',
det:'<b>הרכב:</b> Al-0.55%Mn-0.5%Mg<br><b>שימוש:</b> לוחות גג, חיפוי חיצוני, Siding, ווילונות<br><b>אנודיזציה:</b> טובה מ-3003.'},
{id:'al4043',name:'Al 4043 (ריתוך)',group:'אלומיניום 4xxx — Si ריתוך',color:'#f59f00',alFam:'4xxx',props:{RM:'145 MPa',Rp0:'70 MPa',HB:'35',E:'69 GPa',A:'8%',rho:'2.69 g/cm3'},
mach:'—',weld:'חוט ריתוך (filler)',
equiv:{EN:"3.2245",AWS:"A5.10 ER4043",ISO:"18273 S Al 4043"},stds:'AWS A5.10 / ISO 18273',forms:'חוט MIG/TIG בלבד',makers:'Hobart · Lincoln · ESAB · Böhler',
det:'<b>הרכב:</b> Al-5.2%Si<br><b>שימוש:</b> חוט/מוט ריתוך MIG/TIG לסגסוגות 6xxx<br><b>יתרון:</b> Si מוריד נקודת מסה, שיפור זרימה<br><b>צבע אנודיזציה:</b> אפור כהה (Si). לא ל-7xxx!'},
{id:'al4047',name:'Al 4047 (Brazing)',group:'אלומיניום 4xxx — Si הלחמה',color:'#f59f00',alFam:'4xxx',props:{RM:'130 MPa',Rp0:'60 MPa',HB:'30',E:'69 GPa',A:'1%',rho:'2.66 g/cm3'},
mach:'—',weld:'Brazing filler בלבד',
equiv:{EN:"3.2585",AWS:"A5.10 ER4047",ISO:"18273"},stds:'AWS A5.10 / ISO 18273',forms:'חוט Brazing',makers:'Hobart · Harris Products · Lucas-Milhaupt',
det:'<b>הרכב:</b> Al-12%Si — קרוב לאוטקטי!<br><b>שימוש:</b> Brazing Alloy, Filler, Clad למחליפי חום<br><b>נקודת מסה:</b> 577C (Eutectic Al-Si) — נמוכה מאוד.'},
{id:'al5182',name:'Al 5182-H19',group:'אלומיניום 5xxx — Mg מכסה',color:'#f59f00',alFam:'5xxx',props:{RM:'421 MPa',Rp0:'395 MPa',HB:'100',E:'71 GPa',A:'5%',rho:'2.65 g/cm3'},
mach:'55%',weld:'מצוינת',
equiv:{EN:"EN AW-5182 (AlMg4.5Mn0.4)",JIS:"A5182"},stds:'ASTM B209 / EN 485-2',forms:'לוח · Can End',makers:'Novelis · Aleris · UACJ · Alcoa · Kaiser',
det:'<b>הרכב:</b> Al-4.5%Mg-0.35%Mn<br><b>שימוש:</b> מכסי פחיות שתייה + כלי רכב<br><b>מיוחד:</b> החזק ביותר ב-5xxx Series. H19=Hard Rolled.'},
{id:'al5657',name:'Al 5657-H25',group:'אלומיניום 5xxx — Mg אנודיזציה',color:'#f59f00',alFam:'5xxx',props:{RM:'160 MPa',Rp0:'145 MPa',HB:'40',E:'69 GPa',A:'12%',rho:'2.69 g/cm3'},
mach:'70%',weld:'מצוינת',
equiv:{ASTM:"5657"},stds:'ASTM B209 / EN 485-2',forms:'לוח · רצועה (Bright Anodize)',makers:'Hydro · Novelis',
det:'<b>הרכב:</b> Al-0.8%Mg — ניקיון מיוחד לאנודיזציה!<br><b>שימוש:</b> חלקי דקורציה, רכב (BMW/Land Rover), ריהוט<br><b>מיוחד:</b> Bright Anodize = מראה כסף/כרום!<br><b>אזהרה:</b> יקר. לאנודיזציה Bright בלבד.'},
{id:'al5754',name:'Al 5754-H22',group:'אלומיניום 5xxx — Mg רכב',color:'#f59f00',alFam:'5xxx',props:{RM:'220 MPa',Rp0:'170 MPa',HB:'58',E:'70 GPa',A:'17%',rho:'2.66 g/cm3'},
mach:'65%',weld:'מצוינת — ER5356',
equiv:{EN:"3.3535",DIN:"AlMg3"},stds:'ASTM B209 / EN 485-2 / EN 573-3',forms:'לוח · רצועה',makers:'ThyssenKrupp · Hydro · Aleris',
det:'<b>הרכב:</b> Al-3.1%Mg-0.5%Mn — EN 573-3<br><b>שימוש:</b> גוף רכב (VW Golf, BMW), פאנלים, ים בינוני<br><b>ריתוך:</b> מצוין עם חוט 5356<br><b>מיוחד:</b> הנפוץ ביותר ב-5xxx לתעשיית הרכב האירופית.'},
{id:'al6005',name:'Al 6005-T5',group:'אלומיניום 6xxx — Mg-Si פרופיל',color:'#f59f00',alFam:'6xxx',props:{RM:'262 MPa',Rp0:'241 MPa',HB:'74',E:'69 GPa',A:'8%',rho:'2.70 g/cm3'},
mach:'85%',weld:'טובה — ER4043',
equiv:{EN:"EN AW-6005 (AlSiMg)"},stds:'ASTM B221 / EN 755-2',forms:'פרופיל דחיסה',makers:'Hydro · Constellium · Aleris · Alcoa · Kaiser',
det:'<b>הרכב:</b> Al-0.8%Mg-0.7%Si<br><b>שימוש:</b> פרופילי מסגרת אוטובוסים ורכבות, מבנה תעשייתי<br><b>vs 6063:</b> RM גבוה יותר. Extrudability נמוך קצת.'},
{id:'al6101',name:'Al 6101-T61',group:'אלומיניום 6xxx — BusBar',color:'#f59f00',alFam:'6xxx',props:{RM:'207 MPa',Rp0:'172 MPa',HB:'60',E:'69 GPa',A:'15%',rho:'2.70 g/cm3'},
mach:'85%',weld:'טובה',
equiv:{EN:"EN AW-6101 (E-AlMgSi)",ASTM:"6101"},stds:'ASTM B317 / EN 573-3',forms:'BusBar · פרופיל דחיסה',makers:'Southwire · Hydro · Aleris · Alcoa',
det:'<b>הרכב:</b> Al-0.6%Mg-0.5%Si — ASTM B317<br><b>שימוש:</b> BusBar תחנות חשמל, רצועות מוליכות<br><b>מוליכות:</b> 55% IACS — שילוב מוליכות+חוזק!<br><b>מיוחד:</b> ה-Al המאושר ל-BusBar חשמלי.'},
{id:'al7085',name:'Al 7085-T7452',group:'אלומיניום 7xxx — Zn לוח עבה',color:'#f59f00',alFam:'7xxx',props:{RM:'483 MPa',Rp0:'421 MPa',HB:'150',E:'72 GPa',A:'10%',rho:'2.85 g/cm3'},
mach:'55%',weld:'לא מומלץ',
equiv:{ASTM:"7085"},stds:'מפרטי AMS ומפרטי יצרני מטוסים',forms:'לוח עבה',makers:'Alcoa · Constellium · Aleris · Kaiser',
det:'<b>הרכב:</b> Al-7.5%Zn-1.6%Mg-1.6%Cu — Alcoa<br><b>שימוש:</b> לוחות אוורון עבים A380/A350, rib/spars<br><b>T7452:</b> Stress-Relieved by Stretch = מתחות שיוריים נמוכים<br><b>מיוחד:</b> Fracture Toughness גבוה vs 7075. AMS 2770.'},
{id:'al7150',name:'Al 7150-T77511',group:'אלומיניום 7xxx — Zn בוינג',color:'#f59f00',alFam:'7xxx',props:{RM:'572 MPa',Rp0:'531 MPa',HB:'158',E:'72 GPa',A:'11%',rho:'2.84 g/cm3'},
mach:'55%',weld:'לא מומלץ',
equiv:{ASTM:"7150"},stds:'מפרטי AMS ומפרטי יצרני מטוסים',forms:'לוח',makers:'Alcoa · Constellium · Kaiser',
det:'<b>הרכב:</b> Al-6.2%Zn-2.3%Mg-2.2%Cu<br><b>שימוש:</b> כנפי Boeing 777 (Upper Wing Skin), קרב<br><b>T77511:</b> RRA Process = SCC resistance<br><b>מיוחד:</b> RM כמו 7075 + עמידות SCC גבוהה.'},
{id:'al7175',name:'Al 7175-T74',group:'אלומיניום 7xxx — Zn חישול',color:'#f59f00',alFam:'7xxx',props:{RM:'490 MPa',Rp0:'420 MPa',HB:'145',E:'72 GPa',A:'11%',rho:'2.80 g/cm3'},
mach:'60%',weld:'לא מומלץ',
equiv:{ASTM:"7175"},stds:'מפרטי AMS ומפרטי יצרני מטוסים',forms:'מוט · פורג׳',makers:'Alcoa · Constellium · VSMPO',
det:'<b>הרכב:</b> Al-5.6%Zn-2.5%Mg-1.6%Cu — גרסת 7075 לחישול<br><b>שימוש:</b> חישולי תעופה, Bulkhead, Wing Spar<br><b>T74:</b> Over-Aged = SCC resistance<br><b>אזהרה:</b> RM נמוך מ-7075 T6 אך SCC טוב יותר.'},
{id:'al8090',name:'Al 8090 Al-Li',group:'אלומיניום 8xxx — Li',color:'#f59f00',alFam:'8xxx',props:{RM:'465 MPa',Rp0:'390 MPa',HB:'130',E:'80 GPa',A:'12%',rho:'2.55 g/cm3'},
mach:'40%',weld:'לא מומלץ',
equiv:{ASTM:"8090"},stds:'מפרטי AMS ויצרני מטוסים',forms:'לוח · מוט',makers:'Alcan (היסטורי) · Constellium · Alcoa',
det:'<b>הרכב:</b> Al-2.5%Li-1.3%Cu-0.9%Mg — Alcan<br><b>צפיפות 2.55!</b> הקל ביותר בסגסוגות Al מסחריות<br><b>E=80 GPa</b> — נוקשה יותר מ-Al רגיל<br><b>שימוש:</b> Eurofighter Typhoon (RAF)<br><b>אזהרה:</b> SCC sensitive. Li ריאקטיבי.'},
{id:'al1060',name:'Al 1060-H14',group:'אלומיניום 1xxx — טהור 99.6%',color:'#f59f00',alFam:'1xxx',props:{RM:'95–115 MPa',Rp0:'75–95 MPa',HB:'26',E:'69 GPa',A:'12%',rho:'2.70 g/cm3'},
mach:'90%',weld:'מצוינת',
equiv:{EN:"EN AW-1060 (Al99.6)",DIN:"Al99.6",JIS:"A1060"},stds:'ASTM B209 / EN 573-3',forms:'לוח · פויל · צינור',makers:'Novelis · Hydro · UACJ',
det:'<b>הרכב:</b> Al 99.6% טוהר גבוה.<br><b>שימוש:</b> תעשייה כימית, מחליפי חום, חשמל (מוליכות 61% IACS)<br><b>עיבוד:</b> רך מאוד — נוטה למריחה (Smearing) על הכלי, קירור וכלי חד חובה.'},
{id:'al1145',name:'Al 1145-H19',group:'אלומיניום 1xxx — פויל',color:'#f59f00',alFam:'1xxx',props:{RM:'150–165 MPa',Rp0:'140 MPa',HB:'35',E:'69 GPa',A:'3%',rho:'2.71 g/cm3'},
mach:'—',weld:'מצוינת',
equiv:{ASTM:"1145"},stds:'ASTM B209',forms:'פויל דק (קבלים, אריזה)',makers:'Novelis · UACJ · Hulamin',
det:'<b>הרכב:</b> Al 99.45%.<br><b>שימוש:</b> פויל קבלים אלקטרוליטיים, אריזת מזון וסיגריות — עובי מיקרונים.<br><b>מיוחד:</b> H19 = Full Hard, המרבי ל-1xxx.'},
{id:'al1200',name:'Al 1200-H14',group:'אלומיניום 1xxx — מסחרי',color:'#f59f00',alFam:'1xxx',props:{RM:'110–140 MPa',Rp0:'90–110 MPa',HB:'30',E:'69 GPa',A:'6%',rho:'2.71 g/cm3'},
mach:'88%',weld:'מצוינת',
equiv:{EN:"EN AW-1200 (Al99.0)",JIS:"A1200"},stds:'EN 573-3 / BS 1470',forms:'לוח · רצועה · פרופיל',makers:'Hindalco · Hydro · Novelis',
det:'<b>הרכב:</b> Al 99.0% מינימום — הכלכלי ביותר במשפחת 1xxx.<br><b>שימוש:</b> כלי מטבח, שלטים, ציפויי בניין, רפלקטורים.<br><b>עיבוד:</b> קל מאוד — זהירות מ-BUE.'},
{id:'al3005',name:'Al 3005-H14',group:'אלומיניום 3xxx — Mn גגות',color:'#f59f00',alFam:'3xxx',props:{RM:'150–195 MPa',Rp0:'130–170 MPa',HB:'40',E:'70 GPa',A:'4%',rho:'2.73 g/cm3'},
mach:'80%',weld:'מצוינת',
equiv:{EN:"EN AW-3005 (AlMn1Mg0.5)",JIS:"A3005"},stds:'ASTM B209 / EN 485-2',forms:'לוח · רצועה · גליל צבוע',makers:'Novelis · Hydro · Constellium',
det:'<b>הרכב:</b> Al-1.2%Mn-0.5%Mg — 3003 עם עמידות טובה יותר.<br><b>שימוש:</b> גגות, מרזבים, ציפוי בניינים (Coil Coating), שילוט.<br><b>יתרון:</b> עמידות קורוזיה טובה, קל לצביעה.'},
{id:'al3104',name:'Al 3104-H19',group:'אלומיניום 3xxx — Mn פחיות מודרני',color:'#f59f00',alFam:'3xxx',props:{RM:'220–260 MPa',Rp0:'200–235 MPa',HB:'55',E:'70 GPa',A:'3%',rho:'2.72 g/cm3'},
mach:'75%',weld:'מצוינת',
equiv:{EN:"EN AW-3104 (AlMn1Mg1Cu)",ASTM:"3104"},stds:'ASTM B209',forms:'לוח לפחיות (Can Body Stock)',makers:'Novelis · Rio Tinto · Constellium',
det:'<b>הרכב:</b> Al-1%Mn-1%Mg-0.1%Cu — פיתוח מודרני של 3004.<br><b>שימוש:</b> גוף פחיות שתייה דור חדש — מאפשר דופן דקה יותר (חיסכון חומר).<br><b>מיוחד:</b> נבחר ע"י יצרני פחיות מובילים לחיסכון משקל.'},
{id:'al4032',name:'Al 4032-T6',group:'אלומיניום 4xxx — Si בוכנות',color:'#f59f00',alFam:'4xxx',props:{RM:'380 MPa',Rp0:'315 MPa',HB:'120',E:'79 GPa',A:'9%',rho:'2.68 g/cm3'},
mach:'55%',weld:'קשה — סדיקה',
equiv:{EN:"EN AW-4032",ASTM:"4032"},stds:'ASTM B211 / ASTM B247',forms:'חישול · מוט',makers:'Alcoa · Wilcox Forge',
det:'<b>הרכב:</b> Al-12.5%Si-1%Mg-1%Cu-0.9%Ni — Hypereutectic!<br><b>שימוש:</b> בוכנות מנוע ביצועים גבוהים (Forged Pistons).<br><b>יתרון:</b> מקדם התפשטות תרמית נמוך + עמידות שחיקה מ-Si.<br><b>עיבוד:</b> ה-Si הקשה שוחק כלים — קרביד/PCD מומלץ.'},
{id:'al4004',name:'Al 4004 (Brazing Clad)',group:'אלומיניום 4xxx — Si הלחמה',color:'#f59f00',alFam:'4xxx',props:{RM:'165 MPa',Rp0:'60 MPa',HB:'45',E:'69 GPa',A:'5%',rho:'2.68 g/cm3'},
mach:'—',weld:'Brazing Clad Core',
equiv:{AWS:"BAlSi-7"},stds:'AWS A5.8',forms:'Clad Sheet לרדיאטורים',makers:'Novelis · Hydro',
det:'<b>הרכב:</b> Al-10%Si-1.5%Mg — שכבת ציפוי (Clad) על ליבת 3003.<br><b>שימוש:</b> רדיאטורי רכב, מחליפי חום Brazed (CAB Process).<br><b>מיוחד:</b> נמס בתנור בלי חומר מילוי נוסף — Self-Brazing.'},
{id:'al5251',name:'Al 5251-H24',group:'אלומיניום 5xxx — Mg רכב/ימי',color:'#f59f00',alFam:'5xxx',props:{RM:'190–230 MPa',Rp0:'140–200 MPa',HB:'50',E:'70 GPa',A:'5%',rho:'2.70 g/cm3'},
mach:'70%',weld:'מצוינת — ER5356',
equiv:{EN:"3.3525",DIN:"AlMg2Mn0.3"},stds:'ASTM B209 / EN 485-2',forms:'לוח · פרופיל',makers:'Hydro · Novelis · Constellium',
det:'<b>הרכב:</b> Al-2%Mg — ביניים בין 5052 ל-5754.<br><b>שימוש:</b> מכסי מנוע רכב, מבני ימי קל, כלי בישול.<br><b>יתרון:</b> עמידות קורוזיה טובה + עיבודיות סבירה.'},
{id:'al5059',name:'Al 5059-H116',group:'אלומיניום 5xxx — Mg שריון',color:'#f59f00',alFam:'5xxx',props:{RM:'380 MPa',Rp0:'260 MPa',HB:'100',E:'70.5 GPa',A:'10%',rho:'2.70 g/cm3'},
mach:'55%',weld:'מצוינת — ER5183',
equiv:{EN:"EN AW-5059",ASTM:"5059"},stds:'EN 573-3 / MIL-DTL-46027',forms:'לוח עבה',makers:'Alcan · Constellium',
det:'<b>הרכב:</b> Al-5.5%Mg-1%Zn — Alcan פיתוח.<br><b>שימוש:</b> כלי רכב משוריינים (APC), ספינות צבאיות (הכי חזק ב-5xxx!).<br><b>יתרון:</b> חוזק/משקל מעולה + ריתוך מצוין ללא טיפול חום.'},
{id:'al6009',name:'Al 6009-T4',group:'אלומיניום 6xxx — רכב Bake-Hard',color:'#f59f00',alFam:'6xxx',props:{RM:'205–235 MPa',Rp0:'105–130 MPa',HB:'60',E:'69 GPa',A:'24%',rho:'2.71 g/cm3'},
mach:'85%',weld:'טובה — ER4043',
equiv:{ASTM:"6009"},stds:'ASTM B209',forms:'לוח דקורטיבי לרכב',makers:'Novelis · Constellium',
det:'<b>הרכב:</b> Al-0.8%Si-0.5%Mg-0.5%Mn — Bake-Hardenable!<br><b>שימוש:</b> פנלי מרכב (מכסה מנוע, דלתות) — יצוק T4 רך לעיצוב.<br><b>מיוחד:</b> מתחזק אוטומטית בתנור צביעה (180°C) → RM עולה ל-290MPa+!'},
{id:'al6111',name:'Al 6111-T4',group:'אלומיניום 6xxx — רכב חיצוני',color:'#f59f00',alFam:'6xxx',props:{RM:'220–250 MPa',Rp0:'120–140 MPa',HB:'65',E:'70 GPa',A:'24%',rho:'2.70 g/cm3'},
mach:'82%',weld:'טובה',
equiv:{ASTM:"6111"},stds:'ASTM B209',forms:'לוח לפנלי חוץ',makers:'Novelis · Alcoa · Constellium',
det:'<b>הרכב:</b> Al-0.75%Si-0.7%Mg-0.7%Cu — חוזק גבוה יותר מ-6009.<br><b>שימוש:</b> פנלי חוץ רכב (מכסה מנוע, דלתות) — GM/Ford/Audi.<br><b>מיוחד:</b> אחרי Paint-Bake: RM~340MPa, Rp0~290MPa — הכי חזק בקבוצת רכב.'},
{id:'al6016',name:'Al 6016-T4',group:'אלומיניום 6xxx — רכב אירופאי',color:'#f59f00',alFam:'6xxx',props:{RM:'190–220 MPa',Rp0:'100–130 MPa',HB:'55',E:'69 GPa',A:'26%',rho:'2.70 g/cm3'},
mach:'86%',weld:'טובה — ER4043',
equiv:{EN:"EN AW-6016 (AlSi1.2Mg0.4)"},stds:'EN 485-2',forms:'לוח לפנלי רכב אירופאי',makers:'Hydro · Novelis · Constellium',
det:'<b>הרכב:</b> Al-1.2%Si-0.4%Mg — הסטנדרט האירופאי לפנלי רכב.<br><b>שימוש:</b> BMW, Mercedes, VW — מכסי מנוע ופנלים חיצוניים.<br><b>יתרון:</b> יחס עיצוב/חוזק מעולה, פני שטח איכותיים לצביעה.'},
{id:'al7003',name:'Al 7003-T6',group:'אלומיניום 7xxx — Zn מבני מרותך',color:'#f59f00',alFam:'7xxx',props:{RM:'380–400 MPa',Rp0:'340–360 MPa',HB:'100',E:'71.7 GPa',A:'13%',rho:'2.78 g/cm3'},
mach:'65%',weld:'מצוינת — ER5356',
equiv:{EN:"EN AW-7003 (AlZn6Mg0.8Zr)"},stds:'EN 755-2',forms:'פרופיל דחיסה',makers:'Hydro · Constellium',
det:'<b>הרכב:</b> Al-5.7%Zn-0.8%Mg — 7xxx הניתן לריתוך הטוב ביותר.<br><b>שימוש:</b> מסגרות אופניים, קרונות רכבת, מבנים מרותכים בעומס.<br><b>יתרון:</b> חוזק 7xxx עם עיבודיות ריתוך של 5xxx.'},
{id:'al8006',name:'Al 8006-H14',group:'אלומיניום 8xxx — Fe-Si כנפי חום',color:'#f59f00',alFam:'8xxx',props:{RM:'150–180 MPa',Rp0:'130–150 MPa',HB:'40',E:'70 GPa',A:'3%',rho:'2.71 g/cm3'},
mach:'75%',weld:'סבירה',
equiv:{ASTM:"8006"},stds:'ASTM B209',forms:'פויל · רצועה דקה',makers:'Novelis · UACJ',
det:'<b>הרכב:</b> Al-1.5%Fe-0.5%Si — חוזק בעובי דק.<br><b>שימוש:</b> כנפי מחליפי חום (HVAC Fin Stock), פחיות עמידות.<br><b>יתרון:</b> חוזק בעובי מיקרונים ללא הקשיה נוספת.'},
{id:'al8079',name:'Al 8079-O',group:'אלומיניום 8xxx — פויל אריזה',color:'#f59f00',alFam:'8xxx',props:{RM:'75–110 MPa',Rp0:'60 MPa',HB:'20',E:'69 GPa',A:'15%',rho:'2.71 g/cm3'},
mach:'—',weld:'לא רלוונטי',
equiv:{ASTM:"8079"},stds:'ASTM B209',forms:'פויל אריזה גמיש',makers:'Novelis · UACJ · Hulamin',
det:'<b>הרכב:</b> Al-1%Fe-0.1%Si — פויל אריזה גמיש.<br><b>שימוש:</b> פויל אלומיניום ביתי/תעשייתי, אריזות פארמה (Blister Pack).<br><b>מיוחד:</b> O-Temper רך במיוחד — קיפול חוזר ללא שבירה.'},
{id:'alclad2024',name:'Alclad 2024-T3',group:'אלומיניום Alclad — מצופה',color:'#f59f00',alFam:'special',props:{RM:'441 MPa',Rp0:'324 MPa',HB:'120',E:'73 GPa',A:'18%',rho:'2.78 g/cm3'},
mach:'70%',weld:'לא מומלץ',
equiv:{AMS:"AMS-QQ-A-250/5, AMS 2770 (טיפול תרמי)",ASTM:"ASTM B209 (Alclad 2024)"},stds:'ASTM B209 / AMS 2770',forms:'לוח בלבד',makers:'Alcoa · Constellium',
det:'<b>מבנה:</b> ליבה 2024 + שכבת 1230 טהורה (2.5% עובי)<br><b>עיקרון:</b> 1230 טהורה = Sacrificial Anodic Protection<br><b>שימוש:</b> עורות כנף, פאנלים מטוסים<br><b>אזהרה:</b> לא לחתוך ללא הגנה — קצה חשוף = קורוזיה!'}
,
{id:'al5356',name:'Al 5356-H321',group:'אלומיניום 5xxx — Mg ריתוך',color:'#f59f00',props:{RM:'276 MPa',Rp0:'206 MPa',HB:'65',E:'71 GPa',A:'17%',rho:'2.64 g/cm3'},
mach:'—',weld:'חוט ריתוך (filler)',
equiv:{EN:"3.3556",AWS:"A5.10 ER5356",ISO:"18273"},stds:'AWS A5.10 / ISO 18273',forms:'חוט MIG/TIG בלבד',makers:'Hobart · Lincoln · ESAB · Böhler',
det:'<b>הרכב:</b> Al-5.0%Mg-0.12%Mn-0.12%Cr — AWS A5.10<br><b>שימוש:</b> חוט ריתוך MIG/TIG לסגסוגות 5xxx, 6xxx, 7xxx — הנפוץ ביותר!<br><b>מיוחד:</b> חוזק הריתוך הגבוה ביותר ב-Al filler wires<br><b>⚠️</b> לא ל-2xxx ול-7xxx SCC-sensitive! משתמשים ב-4043 שם.'},
{id:'al5454',name:'Al 5454-H32',group:'אלומיניום 5xxx — Mg מכלים',color:'#f59f00',props:{RM:'248 MPa',Rp0:'193 MPa',HB:'60',E:'70 GPa',A:'14%',rho:'2.69 g/cm3'},
mach:'60%',weld:'מצוינת',
equiv:{EN:"3.3537",DIN:"AlMg2.7Mn",JIS:"A5454"},stds:'ASTM B209 / ASME Sec.VIII',forms:'לוח · צינור',makers:'Novelis · Hydro · Aleris · Alcoa · Kaiser',
det:'<b>הרכב:</b> Al-2.7%Mg-0.8%Mn-0.12%Cr<br><b>שימוש:</b> מכלי דלק תעבורה, ציוד כימי, ים בינוני<br><b>יתרון:</b> עמיד SCC גם ב-Mg&gt;3% — בניגוד ל-5083!<br><b>אישור:</b> ASME Section VIII (כלי לחץ).'},
{id:'al5456',name:'Al 5456-H321',group:'אלומיניום 5xxx — Mg ים חזק',color:'#f59f00',props:{RM:'317 MPa',Rp0:'228 MPa',HB:'75',E:'71 GPa',A:'16%',rho:'2.66 g/cm3'},
mach:'50%',weld:'מצוינת — ER5556',
equiv:{ASTM:"5456",MIL:"DTL-46027"},stds:'ASTM B209 / MIL-DTL-46027',forms:'לוח · מבנה ים',makers:'Novelis · Aleris · UACJ · Alcoa · Kaiser',
det:'<b>הרכב:</b> Al-5.1%Mg-0.8%Mn-0.12%Cr<br><b>שימוש:</b> מבני ים, שריון קל (גחון כלי רכב קרב), מבנה ימי כבד<br><b>חזק מ-5083!</b> RM=317 vs 5083=290 MPa<br><b>אישור:</b> MIL-DTL-46027 (שריון).'},
{id:'al6060',name:'Al 6060-T6',group:'אלומיניום 6xxx — Mg-Si דחיסה',color:'#f59f00',props:{RM:'215 MPa',Rp0:'170 MPa',HB:'65',E:'69 GPa',A:'8%',rho:'2.70 g/cm3'},
mach:'90%',weld:'טובה',
equiv:{EN:"3.3206",DIN:"AlMgSi0.5"},stds:'EN 755-2 / EN 12020',forms:'פרופיל דחיסה',makers:'Hydro · Aleris · Constellium · Alcoa',
det:'<b>הרכב:</b> Al-0.45%Mg-0.45%Si — ↓Mg+Si vs 6063<br><b>שימוש:</b> פרופילי ארכיטקטורה (חלונות, דלתות, חיפוי), רהיטים<br><b>Extrudability:</b> הגבוהה ביותר! מאפשר פרופילים דקים מאוד<br><b>אנודיזציה:</b> מצוינת. נפוץ מאוד באירופה.'},
{id:'al6262',name:'Al 6262-T9',group:'אלומיניום 6xxx — עיבוד חופשי',color:'#f59f00',props:{RM:'400 MPa',Rp0:'345 MPa',HB:'120',E:'69 GPa',A:'10%',rho:'2.72 g/cm3'},
mach:'85%',weld:'טובה',
equiv:{EN:"EN AW-6262 (AlMg1SiPb)",ASTM:"6262"},stds:'ASTM B221 / EN 573-3',forms:'מוט · פרופיל (גריזה)',makers:'Hydro · Aleris · Alcoa',
det:'<b>הרכב:</b> Al-1.0%Mg-0.6%Si-0.09%Bi-0.06%Pb — Free Machining!<br><b>שימוש:</b> ברגים, מחברים, חלקי מכונה — עיבוד מהיר<br><b>Bi+Pb:</b> שוברי שבב → ↑↑ עיבודיות<br><b>⚠️</b> Pb — REACH הגבלות. החלפה ל-6262 Pb-free מתפתחת.'},
{id:'al6351',name:'Al 6351-T6',group:'אלומיניום 6xxx — Mg-Si-Mn מבנה',color:'#f59f00',props:{RM:'310 MPa',Rp0:'255 MPa',HB:'95',E:'69 GPa',A:'14%',rho:'2.71 g/cm3'},
mach:'80%',weld:'טובה',
equiv:{EN:"EN AW-6351 (AlSi1Mg0.5Mn)",ASTM:"6351"},stds:'ASTM B221 / EN 755-2',forms:'מוט · צינור · פרופיל',makers:'Hydro · Constellium · Alcoa · Kaiser',
det:'<b>הרכב:</b> Al-1.0%Mg-1.0%Si-0.6%Mn<br><b>שימוש:</b> גשרים, מבנה אוטובוסים, צינורות לחץ<br><b>vs 6061:</b> RM דומה, Mn ↑ עמידות קורוזיה<br><b>⚠️</b> SCC בצינורות — בדק ב-QC חובה (תאונות גשרים ידועות).'},
{id:'al7005',name:'Al 7005-T6',group:'אלומיניום 7xxx — Zn אופניים',color:'#f59f00',props:{RM:'350 MPa',Rp0:'290 MPa',HB:'95',E:'72 GPa',A:'12%',rho:'2.78 g/cm3'},
mach:'70%',weld:'מצוינת — ER5356',
equiv:{EN:"EN AW-7005 (AlZn4.5Mg1.5Mn)"},stds:'ASTM B221 / EN 755-2',forms:'פרופיל · מוט · צינור',makers:'Hydro · Constellium · Aleris · Alcoa',
det:'<b>הרכב:</b> Al-4.5%Zn-1.4%Mg-0.45%Mn<br><b>שימוש:</b> מסגרות אופניים (<b>Giant, Trek, Specialized</b>), ציוד ספורט<br><b>יתרון:</b> ניתן לריתוך MIG/TIG — בניגוד ל-7075!<br><b>מיוחד:</b> TIG welded bicycle frames — הסטנדרט התעשייתי.'},
{id:'al7010',name:'Al 7010-T7451',group:'אלומיניום 7xxx — Zn לוח UK',color:'#f59f00',props:{RM:'503 MPa',Rp0:'438 MPa',HB:'150',E:'71 GPa',A:'11%',rho:'2.82 g/cm3'},
mach:'55%',weld:'לא מומלץ',
equiv:{EN:"EN AW-7010"},stds:'מפרטי AMS ומפרטי יצרני מטוסים',forms:'לוח עבה · מוט',makers:'Alcoa · Constellium · Aleris',
det:'<b>הרכב:</b> Al-6.2%Zn-2.2%Mg-1.7%Cu-0.12%Zr — BS L168<br><b>שימוש:</b> לוחות עבים תעופה UK (Airbus, BAE Systems), rib, spar<br><b>T7451:</b> Over-Aged + Stretch = SCC resistance + ↓מתחות<br><b>מיוחד:</b> Zr במקום Cr → ↑Fracture Toughness.'},
{id:'al7020',name:'Al 7020-T651',group:'אלומיניום 7xxx — Zn צבאי',color:'#f59f00',props:{RM:'350 MPa',Rp0:'280 MPa',HB:'100',E:'70 GPa',A:'13%',rho:'2.78 g/cm3'},
mach:'65%',weld:'מצוינת — ER5356',
equiv:{EN:"3.4335",DIN:"AlZn4.5Mg1"},stds:'EN 485-2 / EN 755-2',forms:'לוח · פרופיל · מוט',makers:'Hydro · Aleris · Constellium · Alcoa',
det:'<b>הרכב:</b> Al-4.5%Zn-1.2%Mg-0.3%Mn — EN 573-3<br><b>שימוש:</b> מבנה גשרים ניידים (Mabey), שריון קל, ספינות צבאיות<br><b>ריתוך:</b> ניתן לריתוך — נדיר ב-7xxx!<br><b>מיוחד:</b> Natural Aging לאחר ריתוך = מחזיר חוזק.'},
{id:'al7049',name:'Al 7049-T7352',group:'אלומיניום 7xxx — Zn Toughness',color:'#f59f00',props:{RM:'515 MPa',Rp0:'450 MPa',HB:'150',E:'72 GPa',A:'11%',rho:'2.84 g/cm3'},
mach:'55%',weld:'לא מומלץ',
equiv:{ASTM:"7049"},stds:'מפרטי AMS ומפרטי יצרני מטוסים',forms:'לוח עבה · מוט',makers:'Alcoa · Constellium',
det:'<b>הרכב:</b> Al-7.2%Zn-2.4%Mg-1.6%Cu<br><b>שימוש:</b> לוחות עבים תעופה, Bulkhead, Frame — ↑Toughness<br><b>T7352:</b> Over-Aged → ↑SCC resistance + ↑Fracture Toughness<br><b>vs 7075:</b> Toughness גבוה יותר, RM נמוך מעט.'},
{id:'al7055',name:'Al 7055-T7751',group:'אלומיניום 7xxx — Zn החזק ביותר',color:'#f59f00',props:{RM:'614 MPa',Rp0:'565 MPa',HB:'185',E:'72 GPa',A:'11%',rho:'2.85 g/cm3'},
mach:'50%',weld:'לא מומלץ',
equiv:{ASTM:"7055"},stds:'מפרטי AMS ומפרטי יצרני מטוסים',forms:'לוח',makers:'Alcoa (קניינית)',
det:'<b>הרכב:</b> Al-8.0%Zn-2.3%Mg-2.3%Cu — Alcoa C458<br><b>RM=614 MPa — הגבוה ביותר מסחרית באלומיניום!</b><br><b>שימוש:</b> Upper Wing Skin Boeing 777 (יחד עם 7150)<br><b>T7751:</b> RRA Process → ↑SCC resistance<br><b>⚠️</b> קשה לעיבוד. יקר. Alcoa בלבד.'},
{id:'al7449',name:'Al 7449-T7651',group:'אלומיניום 7xxx — Zn Airbus A380',color:'#f59f00',props:{RM:'560 MPa',Rp0:'510 MPa',HB:'165',E:'72 GPa',A:'11%',rho:'2.84 g/cm3'},
mach:'50%',weld:'לא מומלץ',
equiv:{AMS:"AMS 4305 (T79511)"},stds:'AMS 4305 (פרופילים T79511), ומפרטי יצרני מטוסים',forms:'לוח',makers:'Constellium · Alcoa',
det:'<b>הרכב:</b> Al-8.4%Zn-1.9%Mg-1.4%Cu — Pechiney/Alcan<br><b>שימוש:</b> כנף תחתון Airbus A380 (Lower Wing Skin!)<br><b>T7651:</b> Over-Aged → ↑Corrosion + ↑Toughness<br><b>מיוחד:</b> פותח ספציפית ל-A380. ↑SCC resistance vs 7075.'},
{id:'al2055',name:'Al 2055 Al-Li Gen3',group:'אלומיניום 2xxx — Li דור 3',color:'#f59f00',props:{RM:'593 MPa',Rp0:'559 MPa',HB:'165',E:'80 GPa',A:'11%',rho:'2.70 g/cm3'},
mach:'25%',weld:'לא מומלץ',
equiv:{ASTM:"2055"},stds:'מפרטי AMS ויצרני תעופה וחלל',forms:'לוח',makers:'Alcoa · Constellium',
det:'<b>הרכב:</b> Al-3.7%Cu-0.9%Li-0.4%Mg — Alcoa Gen3 Al-Li<br><b>שימוש:</b> Lower Wing, Wing Rib — Boeing 787<br><b>vs 2024:</b> ρ↓5%, E↑10%! חיסכון דלק ↑<br><b>מיוחד:</b> Gen3 = SCC resistance טוב + Toughness ↑ vs Gen2.'},
{id:'al2060',name:'Al 2060-T8E30',group:'אלומיניום 2xxx — Li דור 3 Airbus',color:'#f59f00',props:{RM:'550 MPa',Rp0:'503 MPa',HB:'155',E:'79 GPa',A:'12%',rho:'2.72 g/cm3'},
mach:'25%',weld:'לא מומלץ',
equiv:{ASTM:"2060"},stds:'מפרטי AMS ויצרני תעופה וחלל',forms:'לוח',makers:'Constellium (קניינית) · Alcoa',
det:'<b>הרכב:</b> Al-3.95%Cu-0.75%Li-0.85%Mg-0.25%Ag — Alcoa<br><b>שימוש:</b> Fuselage skin Airbus A320neo, A350<br><b>vs 2024-T3:</b> ρ↓4%, RM↑20%! Fatigue ↑<br><b>מיוחד:</b> Damage Tolerance מעולה. FAA/EASA approved.'},
{id:'al2099',name:'Al 2099-T83',group:'אלומיניום 2xxx — Li פרופיל',color:'#f59f00',props:{RM:'517 MPa',Rp0:'483 MPa',HB:'145',E:'79 GPa',A:'10%',rho:'2.63 g/cm3'},
mach:'25%',weld:'לא מומלץ',
equiv:{ASTM:"2099"},stds:'מפרטי AMS ויצרני תעופה וחלל',forms:'מוט · פרופיל',makers:'Alcoa (קניינית)',
det:'<b>הרכב:</b> Al-2.4%Cu-1.8%Li-0.7%Zn-0.3%Mg — Alcoa<br><b>שימוש:</b> פרופילי Stringer, Floor Beam — Boeing 787<br><b>ρ=2.63!</b> קל מאוד לפרופיל אקסטרוזן<br><b>מיוחד:</b> Al-Li ניתן לדחיסה — נדיר! חסכון משקל גדול.'},
{id:'al2196',name:'Al 2196-T8511',group:'אלומיניום 2xxx — Li פרופיל Airbus',color:'#f59f00',props:{RM:'550 MPa',Rp0:'510 MPa',HB:'155',E:'80 GPa',A:'10%',rho:'2.63 g/cm3'},
mach:'25%',weld:'לא מומלץ',
equiv:{ASTM:"2196"},stds:'מפרטי AMS ויצרני תעופה וחלל',forms:'לוח',makers:'Constellium (קניינית) · Alcoa',
det:'<b>הרכב:</b> Al-2.8%Cu-1.8%Li-0.5%Mg-0.35%Ag — Constellium<br><b>שימוש:</b> Stringer פרופילי Airbus A380/A350 Fuselage<br><b>מיוחד:</b> Ag מוסיף Strengthening — נדיר!<br><b>T8511:</b> Stretched Extrusion → ↓מתחות שיוריים.'},
{id:'acast380',name:'A380.0 (Al Die Cast)',group:'אלומיניום יציקה — Die Cast',color:'#f59f00',props:{RM:'317 MPa',Rp0:'159 MPa',HB:'80',E:'71 GPa',A:'3.5%',rho:'2.71 g/cm3'},
mach:'75%',weld:'לא ניתן (HPDC)',
equiv:{ASTM:"A380.0 (ASTM B85)",JIS:"ADC10",EN:"EN AC-46500 (AlSi9Cu3(Fe)(Zn))"},stds:'ASTM B85 / EN 1706 / JIS H5302',forms:'יציקת לחץ (HPDC) בלבד',makers:'Alcoa · Ryobi · Intermet',
det:'<b>הרכב:</b> Al-8.5%Si-3.5%Cu-0.5%Fe — ASTM B85<br><b>שימוש:</b> יציקת לחץ (HPDC) — <b>הנפוצה ביותר בעולם!</b> מנועי רכב, תיבות הילוכים, בתי מנועים<br><b>מיוחד:</b> Fluidity מצוינת → חלקים דקים ומורכבים<br><b>⚠️</b> לא ניתן לריתוך ולא לטיפול חום T6.'},
{id:'acast356',name:'A356.0-T6 (Al Sand/PM Cast)',group:'אלומיניום יציקה — כללית',color:'#f59f00',props:{RM:'262 MPa',Rp0:'186 MPa',HB:'70',E:'72 GPa',A:'5%',rho:'2.68 g/cm3'},
mach:'80%',weld:'טובה — ER4043',
equiv:{ASTM:"A356.0 (ASTM B26, B108)",EN:"EN AC-42100 (AlSi7Mg0.3)",JIS:"AC4CH"},stds:'ASTM B26 / ASTM B108 / EN 1706',forms:'יציקת כבידה / Low Pressure',makers:'Alcoa · Nemak · Martinrea Honsel · Kaiser',
det:'<b>הרכב:</b> Al-7%Si-0.35%Mg — ASTM B26<br><b>שימוש:</b> גלגלי רכב (Alloy Wheels!), מנועי מטוסים קלים, מבנה<br><b>T6:</b> ניתן לטיפול חום — ↑↑RM vs as-cast<br><b>מיוחד:</b> ריתוך אפשרי! Fluidity מצוינת. הנפוץ ב-Gravity/Low Pressure.'},
{id:'acast319',name:'319.0 (Al Engine Block)',group:'אלומיניום יציקה — מנוע',color:'#f59f00',props:{RM:'186 MPa',Rp0:'124 MPa',HB:'70',E:'71 GPa',A:'2%',rho:'2.79 g/cm3'},
mach:'70%',weld:'בינונית',
equiv:{ASTM:"319.0 (ASTM B26, B108)",EN:"EN AC-45000 (AlSi6Cu4)",JIS:"AC2B"},stds:'ASTM B26 / EN 1706',forms:'יציקת כבידה / HPDC',makers:'Alcoa · Nemak · Intermet · Kaiser',
det:'<b>הרכב:</b> Al-6%Si-3.5%Cu — ASTM B26<br><b>שימוש:</b> בלוקי מנוע, ראשי צילינדר, מניפולדים — GM, Ford<br><b>מיוחד:</b> Cu ↑ → עמידות חום טובה יותר מ-A356<br><b>⚠️</b> עמידות קורוזיה נמוכה מ-A356. לא לסביבות ים.'},
{id:'acast413',name:'413.0 (Al Hydraulic)',group:'אלומיניום יציקה — הידראוליקה',color:'#f59f00',props:{RM:'290 MPa',Rp0:'145 MPa',HB:'80',E:'71 GPa',A:'2.5%',rho:'2.66 g/cm3'},
mach:'75%',weld:'לא ניתן',
equiv:{ASTM:"413.0 (ASTM B85)",EN:"EN AC-47100 (AlSi12Cu1(Fe))"},stds:'ASTM B85 / EN 1706',forms:'יציקת לחץ (HPDC) בלבד',makers:'Alcoa · Ryobi · Shiloh Industries',
det:'<b>הרכב:</b> Al-12%Si — קרוב לאוטקטי<br><b>שימוש:</b> בתי משאבות הידראוליות, כלי נשק, ציוד רפואי<br><b>מיוחד:</b> Pressure Tightness מרבית! ↓Porosity<br><b>Fluidity:</b> הגבוהה ביותר — ↑חלקים דקים ומורכבים.'},{id:'acast201',name:'201.0-T7 (Al Aerospace Cast)',group:'אלומיניום יציקה — תעופה חוזק גבוה',color:'#f59f00',props:{RM:'460 MPa',Rp0:'345 MPa',HB:'130',E:'71 GPa',A:'8%',rho:'2.80 g/cm3'},
mach:'55%',weld:'מוגבלת — סדיקה',
equiv:{ASTM:"201.0 (ASTM B26)"},stds:'ASTM B26 / AMS 4229 (A201.0-T7)',forms:'יציקת חול/השקעה (Investment)',makers:'Alcoa · Precision Castparts',
det:'<b>הרכב:</b> Al-4.5%Cu-0.7%Ag-0.35%Mg — היציקה החזקה ביותר במשפחת Al מסחרית!<br><b>שימוש:</b> תעופה, חלל, ציוד ביטחוני — מבני עומס קריטיים.<br><b>אזהרה:</b> יקרה, דורשת שליטה תהליכית קפדנית (Ag יקר).'},
{id:'acast242',name:'242.0-T77 (Al High-Temp Engine)',group:'אלומיניום יציקה — טמפ׳ גבוהה',color:'#f59f00',props:{RM:'220 MPa',Rp0:'180 MPa',HB:'85',E:'71 GPa',A:'1%',rho:'2.81 g/cm3'},
mach:'60%',weld:'לא ניתן',
equiv:{ASTM:"242.0 (ASTM B26)"},stds:'ASTM B26',forms:'יציקת חול/כבידה',makers:'Nemak · Mahle',
det:'<b>הרכב:</b> Al-4%Cu-2%Ni-1.5%Mg — יציב בחום גבוה.<br><b>שימוש:</b> ראשי מנוע, בוכנות, אגני שמן — מקום שנחשף לחום מתמשך.<br><b>יתרון:</b> שומר חוזק עד 260°C — עדיף על סגסוגות Al רגילות בטמפרטורה.'},
{id:'acast390',name:'390.0-F (Al Hypereutectic Die Cast)',group:'אלומיניום יציקה — Si גבוה מנועים',color:'#f59f00',props:{RM:'280 MPa',Rp0:'240 MPa',HB:'100',E:'81 GPa',A:'1%',rho:'2.71 g/cm3'},
mach:'40% — Si קשה',weld:'לא ניתן',
equiv:{ASTM:"390.0 / A390.0 (ASTM B85)",JIS:"ADC14"},stds:'ASTM B85',forms:'יציקת לחץ (HPDC)',makers:'Nemak · Ryobi · GM Powertrain',
det:'<b>הרכב:</b> Al-17%Si-4.5%Cu — Hypereutectic, גבישי Si חופשיים!<br><b>שימוש:</b> בלוקי מנוע ללא Liner (Silitec/Alusil — Porsche, Mercedes).<br><b>עיבוד:</b> גבישי Si קשים ביותר — כלי PCD/CBN חובה, שוחק כלים רגילים במהירות.'},
{id:'acast360',name:'360.0-F (Al Die Cast General)',group:'אלומיניום יציקה — לחץ כללי',color:'#f59f00',props:{RM:'320 MPa',Rp0:'170 MPa',HB:'75',E:'71 GPa',A:'3%',rho:'2.63 g/cm3'},
mach:'70%',weld:'לא ניתן',
equiv:{ASTM:"360.0 / A360.0 (ASTM B85)",JIS:"ADC3"},stds:'ASTM B85 / EN 1706',forms:'יציקת לחץ (HPDC)',makers:'Ryobi · Shiloh · Nemak',
det:'<b>הרכב:</b> Al-9.5%Si-0.5%Mg — יציקת הלחץ הכללית הנפוצה ביותר.<br><b>שימוש:</b> בתי מנועים חשמליים, כלי בית, גופי כלים חשמליים.<br><b>יתרון:</b> Fluidity מעולה + עמידות קורוזיה סבירה + חוזק טוב יחסית ליציקה.'}
,{id:'s275',name:'S275 / ST44',group:'פלדת מבנה — Construction',color:'#58a6ff',
props:{RM:'410-560 MPa',Rp0:'275 MPa',HB:'119-170',E:'210 GPa',A:'23%',rho:'7.85 g/cm3'},
mach:'65%',weld:'מצוינת',
equiv:{EN:"S275JR",DIN:"St44-2 (ישן)"},
stds:'EN 10025-2',
forms:'לוח · פרופיל H/I/L · חוט · צינור',
makers:'ArcelorMittal · SSAB · Riva Group · Celsa',
det:'פלדת מבנה בינונית. E=210GPa. נפוצה בגשרים, מבנה תעשייתי, ריהוט מתכת. ריתוך נוח ללא Preheat עד 50mm.'},
{id:'s420',name:'S420 / S460',group:'פלדת מבנה — High Strength',color:'#58a6ff',
props:{RM:'520-680 MPa',Rp0:'420 MPa',HB:'185-210',E:'210 GPa',A:'19%',rho:'7.85 g/cm3'},
mach:'55%',weld:'בינונית — Preheat',
equiv:{EN:"S420ML / S460ML",ASTM:"A572 Gr.65 (קרוב ל-S460)"},
stds:'EN 10025-4',
forms:'לוח · פרופיל · חוט',
makers:'SSAB · ArcelorMittal · Dillinger',
det:'TMCP (Thermo-Mechanical) = ↑חוזק ↓Carbon. S460ML: RM=540-720MPa. נפוץ בגשרים, מנופים, מיכלים. Preheat 50-100°C לעביים >40mm.'},
{id:'s690',name:'S690QL / S960QL',group:'פלדת מבנה — Ultra High Strength',color:'#ff6b6b',
props:{RM:'760-940 MPa',Rp0:'690 MPa',HB:'270-320',E:'210 GPa',A:'14%',rho:'7.85 g/cm3'},
mach:'40%',weld:'קשה — Preheat חובה',
equiv:{EN:"S690QL (1.8928)",DIN:"TStE 690 V (ישן)",ASTM:"A514 (קרוב)",BS:"Weldox 700"},
stds:'EN 10025-6',
forms:'לוח בלבד (בעיקר)',
makers:'SSAB Weldox · Dillinger Dillimax · ArcelorMittal Amstrong',
det:'Q+T = Quenched & Tempered. SSAB Weldox 700/900. נפוץ: ידיות מנופים, דחפורים, שריון קל. Preheat 100-150°C. E11018-M → E12018-M.'},
{id:'api5l_x65',name:'API 5L X65 — צינורות נפט',group:'פלדת צינורות — Pipeline',color:'#ffa657',
props:{RM:'530 MPa min',Rp0:'448 MPa min',HB:'210-240',E:'207 GPa',A:'18%',rho:'7.85 g/cm3'},
mach:'55%',weld:'טובה — Preheat לפי CE',
equiv:{EN:"L450 (ISO 3183)"},
stds:'API 5L / ISO 3183',
forms:'צינור בלבד (seamless/welded)',
makers:'Tenaris · Vallourec · EVRAZ · Nippon Steel',
det:'PSL2 = Product Specification Level 2 = ↑Toughness, ↑HIC, ↑SSC testing. X65 = 65ksi Yield. סביבת H2S: NACE MR0175/ISO 15156. שימוש: קווי נפט/גז בינלאומיים.'},
{id:'a516_70',name:'ASTM A516 Gr.70 — כלי לחץ',group:'פלדת כלי לחץ — Pressure Vessel',color:'#ffa657',
props:{RM:'485-620 MPa',Rp0:'260 MPa',HB:'145-175',E:'207 GPa',A:'17%',rho:'7.85 g/cm3'},
mach:'60%',weld:'מצוינת',
equiv:{ASTM:"A516 Gr.70"},
stds:'ASTM A516 / ASME SA-516',
forms:'לוח בלבד',
makers:'Dillinger · Industeel · Nucor · NLMK',
det:'הנפוץ ביותר לכלי לחץ! ASME BPVC Sec.VIII. Normalized עבור תכונות Charpy טובות. A516 Gr.60=415MPa, Gr.65=450MPa. כולל: מיכלי לחץ, גנרטורי קיטור, עמודי Refinery.'},
{id:'a387_gr22',name:'ASTM A387 Gr.22 — Cr-Mo לחץ חם',group:'פלדת כלי לחץ — Cr-Mo',color:'#ffa657',
props:{RM:'515-690 MPa',Rp0:'310 MPa',HB:'150-210',E:'207 GPa',A:'18%',rho:'7.83 g/cm3'},
mach:'50%',weld:'קשה — PWHT חובה!',
equiv:{EN:"10CrMo9-10 (1.7380)",ASTM:"A387 Gr.22"},
stds:'ASTM A387 / ASME SA-387 / EN 10028-2',
forms:'לוח · צינור (A335 P22)',
makers:'Dillinger · Industeel · Nippon Steel',
det:'2.25Cr-1Mo (Grade 22). עמיד חום עד 580°C. Hydrogen Attack immunity. PWHT 680-720°C חובה! נפוץ: Refinery Reactors, Coal Gasifiers, Steam Generation. P91=9Cr-1Mo = דור חדש.'},
{id:'h11',name:'H11 Tool Steel',group:'פלדת כלים — Hot Work',color:'#f59f00',
props:{RM:'1380-1650 MPa',Rp0:'1200-1450 MPa',HRC:'46-54',E:'215 GPa',A:'10-12%',rho:'7.81 g/cm3'},
mach:'35% (annealed)',weld:'קשה — Preheat 350°C',
equiv:{EN:"X38CrMoV5-1 (1.2343)",ASTM:"H11",JIS:"SKD6"},
stds:'ASTM A681 / ISO 4957',
forms:'חוט · לוח · עמוד · תבנית',
makers:'Böhler W302 · Uddeholm Orvar Sup. · Villares',
det:'5%Cr-1.3%Mo-0.4%V-0.4%C. דומה H13 אך ↑Toughness, ↓Wear. מועדף: Die Casting Dies, Hot Extrusion Tooling. Tmax שירות: 600°C. Double Temper 540-600°C חובה.'},
{id:'m42',name:'M42 HSS — Co Super High Speed',group:'פלדת כלים — HSS Cobalt',color:'#f59f00',
props:{RM:'3800-4100 MPa',Rp0:'—',HRC:'67-70!',E:'220 GPa',A:'—',rho:'8.05 g/cm3'},
mach:'25% (annealed)',weld:'לא מומלץ',
equiv:{EN:"HS2-9-1-8 (1.3247)",ASTM:"M42",JIS:"SKH59"},
stds:'ASTM A600 / ISO 4957',
forms:'חוט · ברים · לוח',
makers:'Böhler S705 · Uddeholm · Hitachi Metals',
det:'8%Co-9%Mo-2%W-1%V-1.08%C. HRC67-70 = הגבוה ביותר ב-HSS! Secondary Hardening 550-560°C. מחרטות CNC לחומרים קשים: SS, Inconel, Ti. 3× מחיר M2.'},
{id:'cpm_s30v',name:'CPM S30V — Powder Steel',group:'פלדת כלים — Powder Metal',color:'#f59f00',
props:{RM:'—',Rp0:'—',HRC:'57-61',E:'200 GPa',A:'—',rho:'7.65 g/cm3'},
mach:'30% (annealed)',weld:'לא מומלץ',
equiv:{},
stds:'Crucible Industries Proprietary / AMS 5934',
forms:'לוח · חוט (סכינאות)',
makers:'Crucible Industries · Böhler M390 (similar)',
det:'4%V-14%Cr-2%Mo-1.45%C. Powder Metallurgy = VC Carbides עדינות = ↑Edge Retention + ↑Toughness. נפוץ: סכינים פרימיום (Spyderco, Benchmade). Böhler M390 = CPM 20CV ≈ ↑Cr.'},
{id:'aisi430',name:'AISI 430 — SS פריטי',group:'נירוסטה פריטי — Ferritic',color:'#2ea043',
props:{RM:'450-600 MPa',Rp0:'275 MPa',HB:'160-185',E:'220 GPa',A:'22%',rho:'7.74 g/cm3'},
mach:'60%',weld:'בינונית — סיכון Grain Growth',
equiv:{EN:"1.4016",DIN:"X6Cr17",ASTM:"430",JIS:"SUS430"},
stds:'ASTM A240 / EN 10088-2 / JIS G4305',
forms:'לוח · רצועה · סרט',
makers:'Outokumpu · Acerinox · Aperam · Valbruna',
det:'17%Cr. לא מגנטי? שגוי — מגנטי! ↓מחיר מ-304 (אין Ni!). גימור בוהק לציוד מטבח, ריהוט, ציפוי רכב. ריתוך: Grain Growth ב-HAZ → ↓Toughness. פתרון: PWHT 650°C או לא לרתך.'},
{id:'aisi409',name:'AISI 409 — SS אגזוז',group:'נירוסטה פריטי — Ferritic',color:'#2ea043',
props:{RM:'380-450 MPa',Rp0:'170-205 MPa',HB:'130-160',E:'200 GPa',A:'20%',rho:'7.75 g/cm3'},
mach:'65%',weld:'טובה',
equiv:{EN:"1.4512",DIN:"X2CrTi12",ASTM:"409",JIS:"SUS409L"},
stds:'ASTM A240 / EN 10088-2 / SAE J405',
forms:'לוח · סרט',
makers:'Outokumpu · JFE Steel · POSCO · Valbruna',
det:'11%Cr + Ti Stabilized. הזול ביותר ב-SS. נפוץ: מערכות אגזוז רכב (Exhaust System). Ti Stabilization = ↓Sensitization. ↓עמידות קורוזיה vs 304 → לא לסביבות לחות.'},
{id:'aisi434',name:'AISI 434 — SS פריטי Mo',group:'נירוסטה פריטי — Ferritic',color:'#2ea043',
props:{RM:'450-620 MPa',Rp0:'275 MPa',HB:'160-190',E:'200 GPa',A:'20%',rho:'7.70 g/cm3'},
mach:'58%',weld:'בינונית — Grain Growth',
equiv:{EN:'1.4113',DIN:'X6CrMo17-1',ASTM:'434',JIS:'SUS434'},
stds:'ASTM A240 / EN 10088-2',
forms:'לוח · רצועה',
makers:'Outokumpu · AK Steel · Aperam',
det:'<b>הרכב:</b> 430 + 1%Mo — עמידות קורוזיה משופרת (מלחי כביש, נצילי חוץ).<br><b>שימוש:</b> חלקי רכב חיצוניים (חישוקי גלגל, אבזור), ציוד חוץ.<br><b>יתרון:</b> Mo מונע Pitting מקומי טוב מ-430.'},
{id:'aisi439',name:'AISI 439 — SS פריטי Ti',group:'נירוסטה פריטי — Ferritic',color:'#2ea043',
props:{RM:'415-565 MPa',Rp0:'245 MPa',HB:'150-180',E:'200 GPa',A:'22%',rho:'7.70 g/cm3'},
mach:'62%',weld:'טובה — Ti מייצב',
equiv:{EN:'1.4510',DIN:'X3CrTi17',ASTM:'439',JIS:'SUS439'},
stds:'ASTM A240 / EN 10088-2',
forms:'לוח · רצועה',
makers:'Outokumpu · ThyssenKrupp · Acerinox',
det:'<b>הרכב:</b> 430 מיוצב ב-Ti — מונע Sensitization בריתוך!<br><b>שימוש:</b> מערכות אגזוז רכב מתקדמות, מחליפי חום — עמידות טרמית גבוהה מ-409.<br><b>יתרון:</b> ריתוך ללא איבוד עמידות קורוזיה בגלל ייצוב Ti.'},
{id:'aisi444',name:'AISI 444 — SS פריטי Super',group:'נירוסטה פריטי — Ferritic',color:'#2ea043',
props:{RM:'415-565 MPa',Rp0:'275 MPa',HB:'170-200',E:'200 GPa',A:'20%',rho:'7.70 g/cm3'},
mach:'55%',weld:'טובה — Ti/Nb מייצב',
equiv:{EN:'1.4521',DIN:'X2CrMoTi18-2',ASTM:'444',JIS:'SUS444'},
stds:'ASTM A240 / EN 10088-2',
forms:'לוח · רצועה · צינור',
makers:'Outokumpu · Aperam · ThyssenKrupp',
det:'<b>הרכב:</b> 18%Cr-2%Mo מיוצב — PREN גבוה למשפחה הפריטית.<br><b>שימוש:</b> דודי מים חמים, מחליפי חום מים מלוחים, ציוד תעשיית מזון עם כלוריד.<br><b>יתרון:</b> עמידות קורוזיה קרובה ל-316 בעלות נמוכה יותר (ללא ניקל).'},
{id:'duplex2304',name:'2304 Lean Duplex',group:'נירוסטה דופלקס — Lean',color:'#2ea043',
props:{RM:'600-750 MPa',Rp0:'400-450 MPa',HB:'220-240',E:'200 GPa',A:'25%',rho:'7.78 g/cm3'},
mach:'45%',weld:'טובה',
equiv:{EN:"1.4362",DIN:"X2CrNiN23-4",ASTM:"UNS S32304"},
stds:'ASTM A240 UNS S32304 / EN 10088-2',
forms:'לוח · מוט · צינור',
makers:'Outokumpu LDX 2101 · Sandvik SAF 2304 · Valbruna',
det:'23%Cr-4%Ni-0.1%N. Lean = ↓Ni vs 2205 → ↓מחיר. RM×2 vs 304L. PREN=26 (2304) vs 35 (2205). נפוץ: מיכלים ימיים, גשרים, ציוד מזון. ↓SCC sensitivity vs Austenitic.'},
{id:'wci',name:'White Cast Iron',group:'ברזל יציקה — לבן',color:'#8b949e',
props:{RM:'140-200 MPa',Rp0:'—',HRC:'55-70!',E:'170 GPa',A:'0%',rho:'7.70 g/cm3'},
mach:'0% — שחיקה בלבד!',weld:'לא ניתן',
equiv:{DIN:"GX300CrMo15-3",ASTM:"A532"},
stds:'ASTM A532 / EN 12513',
forms:'יציקה בלבד',
makers:'Weir Group · Magotteaux · Bradken',
det:'Cementite (Fe3C) = קשה מאוד + שביר ביותר! HRC 55-70 = כמו WC! שחיקה מרבית. שימוש: גלגלי כרייה, Mill Liners, Slurry Pumps. לא ניתן לעיבוד שבבי — שחיקה/EDM בלבד.'},
{id:'malleable_ci',name:'Malleable Cast Iron',group:'ברזל יציקה — נתיך',color:'#8b949e',
props:{RM:'340-550 MPa',Rp0:'200-380 MPa',HB:'130-260',E:'170 GPa',A:'5-12%',rho:'7.30 g/cm3'},
mach:'80%',weld:'קשה',
equiv:{EN:"EN-GJMB / EN-GJMW (EN 1562)",DIN:"GTS / GTW (ישן)",ASTM:"A47/A220"},
stds:'ASTM A47 / ASTM A220 / EN 1562',
forms:'יציקה בלבד',
makers:'Georg Fischer · Waupaca Foundry',
det:'White CI → Anneal → Temper Carbon → Ductility! ↑A% vs Gray CI. ASTM A47 Ferritic: A=10-12%. נפוץ: אביזרי צנרת (Pipe Fittings), תיבות הילוכים קטנות, חלקי רכב ישנים. מוחלף ב-DCI בחלקים חדשים.'},
{id:'adi',name:'ADI — יצוק ברזל אוסטמפר',group:'Austempered Ductile Iron',color:'#8b949e',props:{RM:'850–1600 MPa',Rp0:'550–1300 MPa',HB:'270–450',E:'165 GPa',A:'10–1%',ρ:'7.10'},
mach:'35%',weld:'לא מומלץ',
equiv:{EN:"EN 1564 (EN-GJS-800-10 עד 1400-1)",ASTM:"A897"},stds:'ASTM A897 / EN 1564 / ISO 17804',forms:'יציקה + טיפול Austemper',makers:'Waupaca Foundry · Applied Process · Georg Fischer',
det:'<b>הרכב:</b> יצוק ניתן (Ductile) + Austempering (250-400°C) → מבנה Ausferrite.<br><b>שימוש:</b> גלי ארכובה, גלגלי שיניים, חלקי מתלה — תחליף לפלדה מחושלת בעלות נמוכה!<br><b>יתרון:</b> חוזק פלדה מוקשית + עמידות שחיקה + עמידות עייפות מעולה, במשקל וייצור זולים מיציקה קונבנציונלית.'},
{id:'cgi',name:'CGI — גרפיט קומפקטי',group:'Compacted Graphite Iron',color:'#8b949e',props:{RM:'300–450 MPa',Rp0:'250–350 MPa',HB:'179–255',E:'130–145 GPa',A:'1.5%',ρ:'7.10'},
mach:'40% — קשה משמעותית מ-GCI',weld:'קשה',
equiv:{EN:"EN-GJV-450",ASTM:"A842"},stds:'ASTM A842 / EN 16079',forms:'יציקה בלבד',makers:'Georg Fischer · Nemak · Tupy',
det:'<b>הרכב:</b> ביניים בין Gray ל-Ductile — גרפיט בצורת תולעת (Vermicular).<br><b>שימוש:</b> בלוקי מנוע דיזל מודרניים (Ford Power Stroke, VW), ראשי צילינדר בלחץ שריפה גבוה.<br><b>יתרון:</b> חוזק כפול מ-Gray CI עם הולכת חום דומה — מאפשר דחיסה גבוהה יותר במנוע.<br><b>עיבוד:</b> קשה יותר מ-GCI — דורש כלים וקירור משופרים.'},
{id:'tpu',name:'TPU — Thermoplastic Polyurethane',group:'פולימר — Elastomer',color:'#bc8cff',
props:{RM:'25-55 MPa',Rp0:'—',Shore:'A75-D75',E:'0.01-0.5 GPa',A:'300-600%',rho:'1.20 g/cm3'},
mach:'לא רלוונטי',weld:'Ultrasonic / Hot Gas',
equiv:{ISO:"ISO 16750"},
stds:'מפרט יצרן',
forms:'גרנולות · פרופיל · סרט · Overmold',
makers:'Covestro Desmopan · BASF Elastollan · Lubrizol Estane',
det:'Shore A80-D60. Abrasion Resistance מצוין! Oil & Grease resistant. נפוץ: גלגלי Skateboard, Seals, Overmolding ידיות. ↑Hydrolysis עם זמן. TPC (Polyether based) = ↑Hydro stability.'},
{id:'lcp',name:'LCP — Liquid Crystal Polymer',group:'פולימר — High Performance',color:'#bc8cff',
props:{RM:'135-200 MPa',Rp0:'135 MPa',HB:'—',E:'9-14 GPa',A:'1.5-3.5%',rho:'1.70 g/cm3'},
mach:'50%',weld:'Ultrasonic',
equiv:{ASTM:"D5138"},
stds:'ASTM D5138 / UL 94 V-0',
forms:'גרנולות (injection molding)',
makers:'Celanese Vectra · Solvay Xydar · Toray Siveras',
det:'Liquid Crystal Polymer. Shrinkage=0! → ±0.05mm ממדי. Tmax=315°C. UL94 V-0. Dielectric ↑↑. שימוש: SMT Connectors, Antenna (Fiber/5G), מחברים PCB. Filler=GF/CF → E=14 GPa.'},
{id:'pvc_ind',name:'PVC — Polyvinyl Chloride (תעשייתי)',group:'פולימר — General',color:'#bc8cff',
props:{RM:'40-60 MPa',Rp0:'—',Shore:'D75-80',E:'2.4-4.1 GPa',A:'20-40%',rho:'1.38 g/cm3'},
mach:'70%',weld:'Hot Gas / Spin',
equiv:{ASTM:"D1784"},
stds:'ASTM D1784',
forms:'לוח · צינור · פרופיל · גרנולות',
makers:'Shin-Etsu · Mexichem · Westlake Chemical',
det:'Rigid PVC (RPVC/uPVC) לצינורות/לוחות. cPVC = Chlorinated PVC → Tmax=93°C. נפוץ: צנרת מים, ציוד כימי, ריצוף רצפה, חלונות. UV Stabilizer חובה לחוץ. לא לT>60°C (Standard PVC).'}
,
{id:'1010',name:'AISI 1010',group:'פלדת פחמן נמוכה',color:'#adb5bd',props:{RM:'365 MPa',Rp0:'180 MPa',HB:'105',E:'200 GPa',A:'28%',ρ:'7.87'},
mach:'80%',weld:'מצוינת',
equiv:{EN:"C10",DIN:"Ck10",JIS:"S10C"},stds:'ASTM A29 / SAE J403',forms:'חוט · גיליון · צינור',makers:'Nucor · ArcelorMittal',
det:'<b>הרכב:</b> 0.08-0.13%C · 0.3-0.6%Mn<br><b>שימוש:</b> חוט ריתוך (ER70S-6 בסיס), שרשראות, ציוד כללי, גלוון.<br><b>ריתוך:</b> מצוין — ללא preheat, CE נמוך מאוד.<br><b>ט\"ח:</b> Case Hardening → HRC 55-60 (שכבה דקה). ליבה רכה ושברית.'},
{id:'1050',name:'AISI 1050',group:'פלדת פחמן בינונית',color:'#adb5bd',props:{RM:'640 MPa',Rp0:'365 MPa',HB:'187',E:'200 GPa',A:'15%',ρ:'7.85'},
mach:'50%',weld:'קשה',
equiv:{EN:"C50",DIN:"Ck50",JIS:"S50C"},stds:'ASTM A29 / SAE J403',forms:'מוט · גיליון · חוט',makers:'Ovako · SSAB · TimkenSteel',
det:'<b>הרכב:</b> 0.48-0.55%C · 0.6-0.9%Mn<br><b>שימוש:</b> קפיצים, מפתחות ברגים, להבי מסור, צירים בעומס.<br><b>ריתוך:</b> preheat 200-300°C חובה! CE גבוה.<br><b>ט\"ח:</b> Q&T → HRC 28-58. Induction → HRC 58-62. דומה ל-1045 אך חזק יותר.'},
{id:'1215',name:'AISI 1215',group:'פלדת פחמן — Free Machining',color:'#adb5bd',props:{RM:'415 MPa',Rp0:'230 MPa',HB:'127',E:'200 GPa',A:'25%',ρ:'7.87'},
mach:'136%',weld:'גרועה',
equiv:{EN:"11SMn37 (קרוב)",JIS:"SUM23"},stds:'ASTM A108',forms:'מוט',makers:'Nucor · Gerdau',
det:'<b>הרכב:</b> 0.09%C max · 0.75-1.05%Mn · 0.26-0.35%S · 0.04-0.09%P<br><b>שימוש:</b> חלקי מחרטה בסדרות גדולות — ברגים, אומים, בושים, פינים.<br><b>עיבוד:</b> מצוין! שבב קצר ונקי, Vc גבוה, חיי כלי ארוכים. גופרית מחלישה ריתוך.<br><b>ט\"ח:</b> Case Hardening בלבד. לא לכיפוף (שביר רוחבי!).'},
{id:'300m',name:'300M (AISI 4340 Mod)',group:'פלדת סגסוגת — Ultra-High Strength',color:'#6c757d',props:{RM:'1930 MPa',Rp0:'1690 MPa',HB:'530-570',E:'200 GPa',A:'7%',ρ:'7.83'},
mach:'25%',weld:'קשה מאוד',
equiv:{},stds:'AMS 6417 / MIL-S-8844',forms:'מוט · חישול',makers:'Latrobe · Carpenter · TimkenSteel',
det:'<b>הרכב:</b> 0.4%C · 1.65%Si · 1.8%Ni · 0.8%Cr · 0.4%Mo · 0.08%V<br><b>שימוש:</b> Landing Gear מטוסים, גלי הנעה תעופה, חלקי מבנה קריטיים.<br><b>יתרון:</b> כמו 4340 אבל עם Si גבוה → סובל Temper ב-300°C ללא שבירות (עוקף Temper Embrittlement!).<br><b>ט\"ח:</b> Q&T → HRC 52-56. Shot Peen חובה.'},
{id:'4330v',name:'4330V',group:'פלדת סגסוגת — תעופה',color:'#6c757d',props:{RM:'1170 MPa',Rp0:'1070 MPa',HB:'340',E:'207 GPa',A:'12%',ρ:'7.85'},
mach:'35%',weld:'בינונית',
equiv:{},stds:'AMS 6411',forms:'מוט · חישול · טבעות',makers:'Firth Rixson · Carpenter',
det:'<b>הרכב:</b> 0.30%C · 0.9%Mn · 1.8%Ni · 0.9%Cr · 0.4%Mo · 0.08%V<br><b>שימוש:</b> חלקי מבנה תעופה, צירים כבדים, גלי הנעה, ברגים מוקשים.<br><b>יתרון מול 4340:</b> וונדיום מעדן גרגר = KIC ו-Fatigue טובים יותר.<br><b>ט\"ח:</b> Q&T → HRC 36-42.'},
{id:'4620',name:'AISI 4620',group:'פלדת סגסוגת — Carburizing',color:'#6c757d',props:{RM:'520 MPa',Rp0:'365 MPa',HB:'149',E:'207 GPa',A:'22%',ρ:'7.85'},
mach:'65%',weld:'טובה',
equiv:{},stds:'ASTM A29 / ASTM A322',forms:'מוט · חוט · חישול',makers:'TimkenSteel · Nucor · Gerdau',
det:'<b>הרכב:</b> 0.17-0.22%C · 1.65-2.0%Ni · 0.2-0.3%Mo<br><b>שימוש:</b> גלגלי שיניים Carburized, צירי מסבים, פינים, מוטות חיבור.<br><b>יתרון:</b> ליבה קשיחה (Ni!) עם שכבת שטח קשה HRC 58-62. עדיף על 8620 בהלם.<br><b>ט\"ח:</b> Carburize 925°C → Q&T → HRC 58-62 שטח, HRC 30-40 ליבה.'},
{id:'4142',name:'AISI 4142',group:'פלדת סגסוגת',color:'#6c757d',props:{RM:'1090 MPa',Rp0:'1000 MPa',HB:'320',E:'207 GPa',A:'13%',ρ:'7.85'},
mach:'40%',weld:'קשה',
equiv:{EN:"42CrMo4",DIN:"1.7225",JIS:"SCM440"},stds:'ASTM A29',forms:'מוט',makers:'Ovako · TimkenSteel',
det:'<b>הרכב:</b> 0.40-0.45%C · 0.8-1.1%Cr · 0.15-0.25%Mo<br><b>שימוש:</b> ברגים מוקשים (ASTM A490!), מוטות חיבור, גלי הנעה.<br><b>הבדל מ-4140:</b> פחמן מעט גבוה יותר = חוזק גבוה יותר, עבידות נמוכה יותר.<br><b>ט\"ח:</b> Q&T → HRC 30-45.'},
{id:'w1',name:'W1 — Water Hardening',group:'פלדת כלים',color:'#ffc078',props:{RM:'760 MPa',Rp0:'450 MPa',HB:'212 (ann)',E:'207 GPa',A:'17%',ρ:'7.84'},
mach:'60%',weld:'גרועה',
equiv:{EN:"C105U (קרוב)",DIN:"C105W1",JIS:"SK105 (לשעבר SK3)"},stds:'ASTM A686 / ISO 4957',forms:'מוט · גיליון',makers:'Uddeholm · Böhler',
det:'<b>הרכב:</b> 0.7-1.3%C · 0.25%Mn<br><b>שימוש:</b> סכינים, אזמלים, חותמות, כלי גילוף, פצירות. הפלדה הזולה ביותר שמתקשה.<br><b>ט\"ח:</b> Quench במים (!) → HRC 63-66. Tempering נמוך (150-250°C). שביר מאוד — לא להלם!<br><b>חיסרון:</b> Shallow Hardening — רק 3-6mm עומק.'},
{id:'t15',name:'T15 HSS — Cobalt',group:'פלדת כלים — HSS',color:'#ffc078',props:{RM:'—',Rp0:'—',HB:'277 (ann)',E:'207 GPa',A:'—',ρ:'8.19'},
mach:'30%',weld:'גרועה',
equiv:{EN:"HS12-1-5-5 (1.3202)",JIS:"SKH10"},stds:'ASTM A600',forms:'מוט',makers:'Crucible · Nachi',
det:'<b>הרכב:</b> 1.5%C · 12%W · 5%V · 5%Co<br><b>שימוש:</b> כלי חיתוך לחומרים קשים מאוד, מברזים, כלי שחיקה, מסורים. החזקה ביותר ב-HSS.<br><b>יתרון:</b> קובלט = Red Hardness 600°C+. וונדיום = שחיקה מצוינת.<br><b>ט\"ח:</b> Austenitize 1275°C → HRC 65-67. יקר!'},
{id:'cpm10v',name:'CPM 10V',group:'פלדת כלים — PM',color:'#ffc078',props:{RM:'—',Rp0:'—',HB:'280 (ann)',E:'210 GPa',A:'—',ρ:'7.66'},
mach:'20%',weld:'גרועה',
equiv:{ASTM:"A11 (סיווג AISI)"},stds:'Crucible Spec',forms:'מוט · בלוק',makers:'Crucible Industries',
det:'<b>הרכב:</b> 2.45%C · 5.25%Cr · 1.3%Mo · 9.75%V<br><b>שימוש:</b> סכיני גזירה אברזיביות, תבניות טבליות (פרמה), אקסטרוזיה פלסטיק מלא זכוכית.<br><b>יתרון:</b> Powder Metallurgy = קרבידים עדינים ואחידים. שחיקה פי 10 מ-D2!<br><b>ט\"ח:</b> Austenitize 1065°C → HRC 60-64. Triple Temper.'},
{id:'cpm3v',name:'CPM 3V',group:'פלדת כלים מאבקה (PM)',color:'#ffc078',props:{RM:'—',Rp0:'—',HB:'→ HRC 58-61',E:'207 GPa',A:'—',ρ:'7.75'},
mach:'40%',weld:'לא מומלץ',
equiv:{},stds:'מפרט יצרן (Crucible)',forms:'מוט · לוח · פלח',makers:'Crucible',
det:'<b>הרכב:</b> 0.80%C · 7.50%Cr · 2.75%V · 1.30%Mo (נומינלי)<br><b>שימוש:</b> מבלטים, סכינים תעשייתיות וכלים שנשברים או נסדקים ב-D2 — קשיחות גבוהה מאוד עם עמידות טובה לשחיקה.<br><b>יתרון:</b> בבדיקת C-notch קשיחה פי 3–4 מ-D2 בקשיות דומה.'},
{id:'asp2023',name:'ASP 2023 (PM M3:2)',group:'פלדת מהירות מאבקה (PM)',color:'#ffc078',props:{RM:'—',Rp0:'—',HB:'≈260 → HRC 62-66',E:'230 GPa',A:'—',ρ:'8.0'},
mach:'30%',weld:'לא מומלץ',
equiv:{AISI:"M3:2 (PM)"},stds:'מפרט יצרן (Erasteel)',forms:'מוט · לוח · פלח',makers:'Erasteel · Böhler (S790)',
det:'<b>הרכב:</b> 1.28%C · 4.2%Cr · 5.0%Mo · 6.4%W · 3.1%V (נומינלי)<br><b>שימוש:</b> מבלטים ומטריצות לחיתוך פח, כלי חיתוך, סכינים — פלדת מהירות מאבקה, קשיחה יותר מ-M2 רגילה.<br><b>ידועה גם כ:</b> PM 23, ‏S790.'},
{id:'asp2030',name:'ASP 2030',group:'פלדת מהירות מאבקה עם קובלט',color:'#ffc078',props:{RM:'—',Rp0:'—',HB:'≈290 → HRC 64-67',E:'230 GPa',A:'—',ρ:'8.0'},
mach:'25%',weld:'לא מומלץ',
equiv:{DIN:"1.3294"},stds:'מפרט יצרן (Erasteel)',forms:'מוט · לוח · פלח',makers:'Erasteel',
det:'<b>הרכב:</b> 1.28%C · 4.2%Cr · 5.0%Mo · 6.4%W · 8.5%Co · 3.1%V (נומינלי)<br><b>שימוש:</b> כלי חיתוך בביצועים גבוהים, כרסומי גלגלי שיניים, משחלות — הקובלט מעלה את הקשיות בחום.<br><b>הערה:</b> ASP 2023 עם תוספת קובלט.'},
{id:'h21',name:'H21 Hot Work',group:'פלדת כלים',color:'#ffc078',props:{RM:'—',Rp0:'—',HB:'235 (ann)',E:'210 GPa',A:'—',ρ:'8.28'},
mach:'40%',weld:'בינונית',
equiv:{EN:"X30WCrV9-3 (1.2581)",JIS:"SKD5"},stds:'ASTM A681',forms:'מוט · בלוק',makers:'Böhler · Uddeholm',
det:'<b>הרכב:</b> 0.30%C · 3.5%Cr · 9%W<br><b>שימוש:</b> תבניות חישול כבד, מטריצות אקסטרוזיה נחושת, כלי ניקוב חם.<br><b>יתרון מול H13:</b> טונגסטן = יציבות בחום מעל 550°C (H13 מרכך). לחומרים כבדים שH13 לא מחזיק.<br><b>ט\"ח:</b> Austenitize 1100-1200°C → HRC 36-54.'},
{id:'hardox400',name:'Hardox 400',group:'Anti-Wear Plate',color:'#6c757d',props:{RM:'1250 MPa',Rp0:'1000 MPa',HB:'370-430',E:'210 GPa',A:'10%',ρ:'7.85'},
mach:'30%',weld:'בינונית',
equiv:{},stds:'SSAB (מפרט יצרן)',forms:'לוח 3-130mm',makers:'SSAB',
det:'<b>הרכב:</b> 0.32%C · 1.6%Mn · 0.7%Cr · 0.6%Ni · 0.25%Mo · B<br><b>שימוש:</b> פחי שחיקה: דלי מחפר, ציפוי מכרות, מגלשות, מערבלים. חיים פי 3-5 מפלדה רגילה.<br><b>ריתוך:</b> Preheat 100-200°C, Low-H. CE≈0.45.<br><b>Hardox 500:</b> HB 450-540, חזק יותר ופחות ריתוכי.'},
{id:'a572_50',name:'A572 Gr50',group:'פלדת מבנה HSLA',color:'#6c757d',props:{RM:'450 MPa',Rp0:'345 MPa',HB:'143',E:'200 GPa',A:'21%',ρ:'7.85'},
mach:'70%',weld:'מצוינת',
equiv:{EN:"S355JR (קרוב)",JIS:"SM490 (קרוב)"},stds:'ASTM A572',forms:'לוח · פרופיל',makers:'Nucor · ArcelorMittal · SSAB',
det:'<b>הרכב:</b> 0.23%C max · 1.35%Mn · Nb/V<br><b>שימוש:</b> פלדת המבנה הנפוצה ביותר בארה\'ב — גשרים, בנייני פלדה, מנופים, שלדות. מחליפה A36 כשצריך חוזק.<br><b>יתרון:</b> HSLA — חזקה מ-A36 ב-40% באותו משקל. CE נמוך = ריתוך חופשי.'},
{id:'a514',name:'A514 / T1 Steel',group:'פלדת מבנה Q&T',color:'#6c757d',props:{RM:'760-895 MPa',Rp0:'690 MPa',HB:'235-290',E:'207 GPa',A:'18%',ρ:'7.85'},
mach:'40%',weld:'בינונית',
equiv:{EN:"S690QL (קרוב)"},stds:'ASTM A514',forms:'לוח 6-150mm',makers:'SSAB · ArcelorMittal · Nucor',
det:'<b>הרכב:</b> Low C + Cr+Mo+B (משתנה לפי Grade)<br><b>שימוש:</b> מנופים, ציוד כריה כבד, שלדות מיוחדות — פי 3 חזקה מ-A36!<br><b>ריתוך:</b> Preheat 50-150°C. Low-H חובה (E7018/FCAW). אסור Overheat!<br><b>חיסרון:</b> יקרה, דורשת ניסיון בריתוך.'},
{id:'stellite6',name:'Stellite 6 (Co-Cr-W)',group:'קובלט — Anti-Wear',color:'#c0c0ff',props:{RM:'890 MPa',Rp0:'550 MPa',HB:'39 HRC',E:'210 GPa',A:'1%',ρ:'8.44'},
mach:'15%',weld:'הלחמה/ריתוך ציפוי',
equiv:{UNS:"R30006"},stds:'AMS 5387 / AMS 5788 / AWS A5.21 ERCoCr-A',forms:'מוט · אבקה · אלקטרודה',makers:'Kennametal Stellite · Deloro',
det:'<b>הרכב:</b> Co 60% · Cr 28% · W 4.5% · C 1.2%<br><b>שימוש:</b> ציפוי שחיקה (Hardfacing) על שסתומים, מושבי שסתום, סכיני חיתוך, Bearing Surfaces.<br><b>יתרון:</b> שומר קשיות עד 800°C! עמיד קורוזיה + שחיקה בו-זמנית.<br><b>עיבוד:</b> שחיקה בלבד (CBN/יהלום). יקר מאוד.'},
{id:'inconel600',name:'Inconel 600',group:'ניקל — חום+קורוזיה',color:'#c0c0ff',props:{RM:'550-690 MPa',Rp0:'170-345 MPa',HB:'120-185',E:'214 GPa',A:'30-47%',ρ:'8.47'},
mach:'35%',weld:'טובה',
equiv:{EN:"2.4816 (NiCr15Fe)",JIS:"NCF600"},stds:'ASTM B168 / AMS 5540',forms:'לוח · מוט · צינור',makers:'Special Metals · VDM',
det:'<b>הרכב:</b> Ni 76% · Cr 15.5% · Fe 8%<br><b>שימוש:</b> תנורי טיפול חום, מחליפי חום גרעיניים, ציוד כימי, Thermocouple Sheaths.<br><b>יתרון:</b> עמידות חמצון עד 1100°C. לא מתקשה (Solution Strengthened בלבד).<br><b>מול 625:</b> 600 = זול יותר, חלש יותר. מספיק לחום ללא עומס מכני.'},
{id:'incoloy800',name:'Incoloy 800 (N08800)',group:'סגסוגת ניקל-ברזל-כרום',color:'#c0c0ff',props:{RM:'≥515 MPa (מחושל)',Rp0:'≥205 MPa (מחושל)',HB:'≤192',E:'196 GPa',A:'≥30%',ρ:'7.94'},
mach:'40%',weld:'טובה',
equiv:{DIN:"1.4876",UNS:"N08800"},stds:'ASTM B407 / ASTM B408 / ASTM B409',forms:'מוט · לוח · פח · צינור',makers:'Special Metals · VDM',
det:'<b>הרכב:</b> 30–35%Ni · 19–23%Cr · Fe≥39.5 · 0.15–0.60%Al · 0.15–0.60%Ti<br><b>שימוש:</b> צנרת וציוד בחום, תנורים, מחליפי חום, תעשייה פטרוכימית — עמידות לחמצון ולפחמון.<br><b>גרסאות:</b> 800H ו-800HT לזחילה בחום גבוה.'},
{id:'incoloy825',name:'Incoloy 825 (N08825)',group:'סגסוגת ניקל-ברזל-כרום',color:'#c0c0ff',props:{RM:'≥586 MPa (מחושל)',Rp0:'≥241 MPa (מחושל)',E:'196 GPa',A:'≥30%',ρ:'8.14'},
mach:'40%',weld:'טובה — תיל תואם',
equiv:{DIN:"2.4858",UNS:"N08825"},stds:'ASTM B423 / ASTM B424 / ASTM B425',forms:'מוט · לוח · פח · צינור',makers:'Special Metals · VDM',
det:'<b>הרכב:</b> 38–46%Ni · 19.5–23.5%Cr · 2.5–3.5%Mo · 1.5–3.0%Cu · 0.6–1.2%Ti · Fe≥22<br><b>שימוש:</b> חומצה גופרתית וזרחנית, נפט וגז חמוץ, ציוד ימי — עמידה גם בסביבה מחמצנת וגם במחזרת.<br><b>יתרון:</b> עמידות טובה לסדיקת מאמץ בכלורידים.'},
{id:'rene41',name:'René 41',group:'ניקל — סופר-אלוי',color:'#c0c0ff',props:{RM:'1310 MPa',Rp0:'965 MPa',HB:'37-42 HRC',E:'220 GPa',A:'14%',ρ:'8.25'},
mach:'12%',weld:'קשה',
equiv:{},stds:'AMS 5545 / AMS 5712',forms:'לוח · מוט · חישול',makers:'Haynes · ATI · Special Metals',
det:'<b>הרכב:</b> Ni 55% · Cr 19% · Co 11% · Mo 10% · Ti 3.1% · Al 1.5%<br><b>שימוש:</b> חלקי טורבינה (Combustor, Afterburner), מבני סילון, Exhaust Components.<br><b>יתרון:</b> חזק מ-Waspaloy בטמפרטורות גבוהות (עד 870°C). Precipitation Hardened (γ\').<br><b>עיבוד:</b> קרמיקה/CBN. קשה ביותר!'},
{id:'hastb3',name:'Hastelloy B-3',group:'ניקל — כימי',color:'#c0c0ff',props:{RM:'790 MPa',Rp0:'380 MPa',HB:'95 HRB',E:'216 GPa',A:'60%',ρ:'9.22'},
mach:'30%',weld:'טובה',
equiv:{EN:"2.4600 (NiMo29Cr)"},stds:'ASTM B333',forms:'לוח · מוט · צינור',makers:'Haynes International',
det:'<b>הרכב:</b> Ni 65% · Mo 28.5% · Cr 1.5% · Fe 1.5%<br><b>שימוש:</b> חומצה הידרוכלורית (HCl), חומצה גופרתית (H₂SO₄) רותחת, חומצה זרחנית — סביבות מחזרות (Reducing).<br><b>מול C-276:</b> B-3 = מחזר (אין Cr!). C-276 = מחמצן+מחזר (Cr+Mo). B-3 = יקר יותר, ספציפי.'},
{id:'ti6242',name:'Ti-6Al-2Sn-4Zr-2Mo (Ti-6242)',group:'טיטניום Near-Alpha',color:'#80bfff',props:{RM:'1000 MPa',Rp0:'900 MPa',HB:'340',E:'114 GPa',A:'10%',ρ:'4.54'},
mach:'15%',weld:'טובה',
equiv:{},stds:'AMS 4919 / AMS 4976',forms:'מוט · חישול · לוח',makers:'TIMET · VSMPO · ATI',
det:'<b>הרכב:</b> Ti + 6%Al · 2%Sn · 4%Zr · 2%Mo · 0.08%Si<br><b>שימוש:</b> דיסקי מדחס סילון (שלבים חמים!), להבות, Blisks — עד 540°C רציף.<br><b>יתרון מול Ti-6-4:</b> Creep Resistance עדיפה. Near-Alpha = יציב בחום.<br><b>ט\"ח:</b> Solution + Aging = STA.'},
{id:'ti6246',name:'Ti-6Al-2Sn-4Zr-6Mo (Ti-6246)',group:'טיטניום α+β בחוזק גבוה',color:'#80bfff',props:{RM:'≈1100–1170 MPa (STA)',Rp0:'≈1030–1100 MPa (STA)',E:'≈114 GPa',A:'6–10%',ρ:'4.65'},
mach:'20%',weld:'מוגבלת',
equiv:{},stds:'AMS 4981',forms:'מוט · לוח · צינור',makers:'TIMET · ATI',
det:'<b>הרכב:</b> 5.50–6.50%Al · 1.75–2.25%Sn · 3.5–4.5%Zr · ~6%Mo<br><b>שימוש:</b> דיסקים ומדחסים במנועי סילון, חלקים מבניים בחוזק גבוה בחתכים עבים — הקשיות עמוקה יותר מ-Ti-6Al-4V.<br><b>ט״ח:</b> המסה והזדקנות (STA).'},
{id:'ti10_2_3',name:'Ti-10V-2Fe-3Al (Ti-10-2-3)',group:'טיטניום Beta',color:'#80bfff',props:{RM:'1250 MPa',Rp0:'1100 MPa',HB:'38 HRC',E:'110 GPa',A:'6%',ρ:'4.65'},
mach:'12%',weld:'קשה',
equiv:{},stds:'AMS 4984 / AMS 4986',forms:'חישול',makers:'TIMET · VSMPO',
det:'<b>הרכב:</b> Ti + 10%V · 2%Fe · 3%Al<br><b>שימוש:</b> Landing Gear (Boeing 777!), מתלים כבדים — מחליף 300M/4340 בחיסכון משקל 40%!<br><b>יתרון:</b> Beta Alloy = חוזק אדיר + Forgeability טובה. מתקשה בהזדקנות בלבד.<br><b>ט\"ח:</b> STA → UTS 1250 MPa.'},
{id:'ticp4',name:'Ti CP Grade 4',group:'טיטניום — טהור מסחרי',color:'#80bfff',props:{RM:'550 MPa',Rp0:'480 MPa',HB:'265',E:'104 GPa',A:'15%',ρ:'4.51'},
mach:'30%',weld:'מצוינת',
equiv:{EN:"3.7065"},stds:'ASTM B265 Gr4 / AMS 4901',forms:'לוח · צינור · מוט',makers:'TIMET · VSMPO · Kobe Steel',
det:'<b>הרכב:</b> Ti 99%+ · O 0.40% max · Fe 0.50% max<br><b>שימוש:</b> חום + קורוזיה ללא עומס קיצוני: מחליפי חום, צנרת כימית, שתלים רפואיים.<br><b>יתרון:</b> החזקה ב-CP (חמצן = מחזק!). ריתוך מצוין. Biocompatible.<br><b>מול Ti-6-4:</b> חלש יותר (Sy 480 מול 880), אבל ריתוכי, זול, ומספיק לקורוזיה.'},
{id:'c101',name:'C101 / C10100 OFHC',group:'נחושת טהורה — Ultra Pure',color:'#e8a87c',props:{RM:'220 MPa',Rp0:'70 MPa',HB:'40',E:'117 GPa',A:'55%',ρ:'8.94'},
mach:'20%',weld:'טובה (TIG)',
equiv:{EN:"CW009A (Cu-OFE)",JIS:"C1011"},stds:'ASTM B187 / B170',forms:'מוט · לוח · חוט',makers:'Aurubis · Wieland · KME',
det:'<b>הרכב:</b> Cu 99.99% · O₂ < 5ppm<br><b>שימוש:</b> מוליכי חשמל, אלקטרוניקה HiFi, Superconductor Stabilizers, אנודות, מפזרי חום.<br><b>יתרון:</b> מוליכות 101% IACS! ללא חמצן = אין Hydrogen Embrittlement.<br><b>עיבוד:</b> דביק! כלי חד, Vc גבוה, מקדח יהלום/PCD.'},
{id:'c102',name:'C10200 (OF, CW008A)',group:'נחושת נטולת חמצן',color:'#e8a87c',props:{RM:'220–380 MPa (לפי מצב)',E:'117 GPa',ρ:'8.94'},
mach:'20%',weld:'טובה — ללא סכנת התפרכות במימן',
equiv:{EN:"CW008A (Cu-OF)",UNS:"C10200"},stds:'ASTM B152 / ASTM B187 / EN 13601',forms:'מוט · לוח · פס · צינור',makers:'Wieland · Aurubis · KME',
det:'<b>הרכב:</b> Cu≥99.95 · O מתחת ל-10ppm<br><b>שימוש:</b> מוליכים, רכיבי ואקום, גלי RF, הלחמה בתנור מימן — בלי חמצן, ולכן לא מתפרכת במימן.<br><b>הבדל מ-C101:</b> פחות טהורה (99.95 מול 99.99), זולה יותר.'},
{id:'c706',name:'C706 / CuNi 90/10',group:'נחושת-ניקל ימי',color:'#e8a87c',props:{RM:'315 MPa',Rp0:'125 MPa',HB:'80',E:'135 GPa',A:'35%',ρ:'8.94'},
mach:'25%',weld:'טובה',
equiv:{EN:"CW352H (CuNi10Fe1Mn)",DIN:"2.0872"},stds:'ASTM B171 / MIL-C-15726',forms:'לוח · צינור',makers:'Aurubis · KME · Mueller',
det:'<b>הרכב:</b> Cu 90% · Ni 10% · Fe 1.4% · Mn 0.8%<br><b>שימוש:</b> צנרת מי ים (אוניות, התפלה), מחליפי חום ימיים, מתקני חוף. אנטי-ביו-פאולינג טבעי!<br><b>יתרון:</b> עמידות מי-ים מצוינת ללא הגנה קתודית. 70/30 (C715) = חזק עוד יותר.<br><b>ריתוך:</b> TIG+ERCuNi = מצוין.'},
{id:'c715',name:'C71500 (CW354H) CuNi 70/30',group:'נחושת-ניקל',color:'#e8a87c',props:{RM:'—',ρ:'8.94'},
mach:'20%',weld:'טובה — תיל CuNi 70/30',
equiv:{EN:"CW354H (CuNi30Mn1Fe)",UNS:"C71500"},stds:'ASTM B111 / ASTM B466 / ASTM B122',forms:'צינור · לוח · מוט',makers:'Wieland · KME · Aurubis',
det:'<b>הרכב:</b> 29–33%Ni · 0.40–1.0%Fe · Mn≤1.0 · Cu יתרה<br><b>שימוש:</b> מעבים ומחליפי חום במי ים, צנרת ימית בזרימה מהירה, תחנות כוח וספינות.<br><b>מול 90/10:</b> עמידה יותר בזרימה מהירה ובחום, יקרה יותר.'},
{id:'c752',name:'C75200 (CW409J) כסף-ניקל 65-18',group:'כסף-ניקל',color:'#e8a87c',props:{RM:'—',ρ:'8.73'},
mach:'20%',weld:'טובה',
equiv:{EN:"CW409J (CuNi18Zn20)",UNS:"C75200"},stds:'ASTM B122 / ASTM B151',forms:'פח · מוט · חוט',makers:'Wieland · KME',
det:'<b>הרכב:</b> 63.5–66.5%Cu · 16.5–19.5%Ni · Zn יתרה<br><b>שימוש:</b> מגעים וקפיצים חשמליים, כלי נגינה, מטבעות ותכשיטים, מפתחות, רכיבים אופטיים — מראה כסוף, עמידות לקורוזיה.<br><b>הערה:</b> אין בו כסף — השם בגלל הצבע.'},
{id:'c353',name:'C353 / Clock Brass',group:'פליז — דיוק',color:'#e8a87c',props:{RM:'340 MPa',Rp0:'120 MPa',HB:'55',E:'110 GPa',A:'55%',ρ:'8.50'},
mach:'70%',weld:'הלחמה',
equiv:{EN:"CuZn36Pb2 (קרוב)"},stds:'ASTM B455',forms:'גיליון · רצועה',makers:'Wieland · Olin',
det:'<b>הרכב:</b> Cu 63.5% · Zn 34.5% · Pb 2%<br><b>שימוש:</b> שעונים, מכשירי מדידה, מנגנונים עדינים, גלגלי שיניים מיניאטוריים.<br><b>יתרון:</b> ייצוג מדויק, עיבוד מצוין (עופרת!), יציבות מידות, גמר מבריק.<br><b>עיבוד:</b> חריטה בקרביד: Vc=250-500 m/min. שבב קצר ונקי.'},
{id:'c863',name:'C863 Manganese Bronze',group:'ברונזה — ימי/שחיקה',color:'#cd7f32',props:{RM:'620 MPa',Rp0:'275 MPa',HB:'170',E:'105 GPa',A:'15%',ρ:'7.7'},
mach:'30%',weld:'בינונית',
equiv:{EN:"CC762S (CuZn25Al5Mn4Fe3-C)"},stds:'ASTM B584 / ASTM B505 / AMS 4862',forms:'יציקה · מוט',makers:'National Bronze · Concast',
det:'<b>הרכב:</b> Cu 58% · Zn 25% · Al 5% · Mn 4% · Fe 3%<br><b>שימוש:</b> מדחפי ספינות, גלגלי תולעת (Worm Wheels), בושים ימיים, שסתומים כבדים.<br><b>יתרון:</b> חוזק כמו פלדה בינונית + עמידות מי ים + Anti-Galling מול פלדה.<br><b>עיבוד:</b> אגרסיבי (אלומיניום!).'},
{id:'c544',name:'C544 Phosphor Bronze Free-Cut',group:'ברונזה זרחן — עיבוד חופשי',color:'#cd7f32',props:{RM:'380 MPa',Rp0:'170 MPa',HB:'80',E:'110 GPa',A:'20%',ρ:'8.89'},
mach:'80%',weld:'הלחמה',
equiv:{EN:"CuSn4Pb4Zn3 (קרוב)"},stds:'ASTM B139',forms:'מוט',makers:'National Bronze · Wieland · Bunting',
det:'<b>הרכב:</b> Cu 88% · Sn 4% · Pb 4% · Zn 3%<br><b>שימוש:</b> בושי החלקה (מחרטה CNC!), שסתומים, מחברים, גולשנים — עיבוד מהיר בסדרות.<br><b>יתרון מול C932:</b> עופרת = שבב קצר, Vc גבוה (פי 2!), Ra מצוין. C932 = חזק יותר לעומסים.<br><b>הכלי:</b> בוש מהמדף של כל ספק ברונזה.'},
{id:'ni_resist',name:'Ni-Resist (D2, D5S)',group:'ברזל יציקה אוסטניטי',color:'#aaa',props:{RM:'370-420 MPa',Rp0:'200-210 MPa',HB:'120-170',E:'100 GPa',A:'7-20%',ρ:'7.4'},
mach:'50%',weld:'בינונית',
equiv:{EN:"EN-GJSA-XNiCr20-2 (D-2)",ASTM:"A439 D-2 / D-5S"},stds:'ASTM A436 / ASTM A439 / EN 13835',forms:'יציקה',makers:'Durabar · Wescast',
det:'<b>הרכב:</b> Fe + 18-36%Ni + 1.5-6%Cr + C + Si<br><b>שימוש:</b> משאבות חומצה, שסתומים כימיים, מכסי טורבינה, חלקי פליטה. עמיד חום+קורוזיה.<br><b>יתרון:</b> יציקת ברזל עם Ni גבוה = אוסטניטי = Non-Magnetic + Corrosion Resistant!<br><b>מגבלה:</b> שביר מ-DCI. יקר (ניקל).'},
{id:'ni_hard',name:'Ni-Hard (Type 2, Type 4)',group:'ברזל יציקה — שחיקה',color:'#aaa',props:{RM:'550 MPa',Rp0:'—',HB:'550-700',E:'170 GPa',A:'<1%',ρ:'7.6'},
mach:'שחיקה בלבד',weld:'גרועה',
equiv:{EN:"EN-GJN-HV600 (קרוב)",ASTM:"A532 Class I"},stds:'ASTM A532 Class I',forms:'יציקה',makers:'Bradken · ME Elecmetal',
det:'<b>הרכב:</b> Fe + 4-6%Ni + 1.4-4%Cr + 2.5-3.5%C<br><b>שימוש:</b> כדורי טחנה, ציפוי פנימי של משאבות בוצה, כפות מכרות, גלגלי שחיקה.<br><b>יתרון:</b> שחיקה פי 5-10 מפלדה רגילה! קרבידים ענקיים (M₃C) בכל הנפח.<br><b>חיסרון:</b> שביר לחלוטין — לא ניתן לעיבוד, רק שחיקה/EDM.'},
{id:'am60',name:'AM60B',group:'מגנזיום Die Cast',color:'#98c379',props:{RM:'241 MPa',Rp0:'131 MPa',HB:'65',E:'45 GPa',A:'8%',ρ:'1.80'},
mach:'100%',weld:'בינונית',
equiv:{},stds:'ASTM B94',forms:'יציקת לחץ',makers:'Meridian · Georg Fischer',
det:'<b>הרכב:</b> Mg + 6%Al · 0.3%Mn<br><b>שימוש:</b> חלקי רכב: גלגלי הגה, בתי מרפק, כיסויי מנוע, תומכי מושב.<br><b>יתרון מול AZ91:</b> ארכת (8% מול 3%) = סופג הלם טוב יותר = בטיחות! AM60 = Crash-Safe.<br><b>אזהרה:</b> שבבי Mg = דליקים! סיכה ספציפית, ללא מים!'},
{id:'ez33',name:'EZ33A',group:'מגנזיום High Temp',color:'#98c379',props:{RM:'160 MPa',Rp0:'100 MPa',HB:'50',E:'45 GPa',A:'3%',ρ:'1.83'},
mach:'100%',weld:'טובה',
equiv:{EN:"EN-MC65120"},stds:'ASTM B80 / AMS 4442',forms:'יציקת חול · השקעה',makers:'Luxfer MEL',
det:'<b>הרכב:</b> Mg + 3%Zn · 2.7%RE (Rare Earth) · 0.7%Zr<br><b>שימוש:</b> חלקי מנוע סילון (בית גירבוקס!), טילים, חלקים שדורשים יציבות מידות בחום.<br><b>יתרון:</b> Creep Resistance עד 260°C — Rare Earth מייצב. יציב מידתית (לא גדל בחום).<br><b>מגבלה:</b> חלש בטמפ\' חדר. יקר (RE).'},
{id:'l605',name:'L605 / Haynes 25',group:'קובלט — חום',color:'#c0c0ff',props:{RM:'1000 MPa',Rp0:'460 MPa',HB:'198',E:'225 GPa',A:'50%',ρ:'9.13'},
mach:'15%',weld:'טובה',
equiv:{EN:"2.4964 (CoCr20W15Ni)"},stds:'AMS 5537 / AMS 5759',forms:'לוח · מוט · חוט',makers:'Haynes · VDM',
det:'<b>הרכב:</b> Co 52% · Cr 20% · W 15% · Ni 10%<br><b>שימוש:</b> להבי טורבינה, מצתים, קפיצים בחום, שתלים (לב+שיניים!).<br><b>יתרון:</b> חוזק עד 980°C + ארכת גבוהה (שביר זה לא!). Biocompatible.<br><b>עיבוד:</b> קשה מאוד. מתקשה בעבודה.'},
{id:'niobium',name:'Niobium (Columbium)',group:'מתכות מיוחדות',color:'#d4d4d4',props:{RM:'330 MPa',Rp0:'105 MPa',HB:'60',E:'105 GPa',A:'30%',ρ:'8.57'},
mach:'40%',weld:'טובה (EBW/TIG)',
equiv:{},stds:'ASTM B392 / ASTM B393',forms:'לוח · מוט · צינור · חוט',makers:'CBMM · H.C. Starck · ATI',
det:'<b>הרכב:</b> Nb 99.5%+<br><b>שימוש:</b> סופר-מוליכים (MRI, מאיצי חלקיקים — NbTi), רקטות (C-103 Nozzle!), קבלים, תעשיית גרעין.<br><b>יתרון:</b> Tm=2477°C, סופרמוליך מתחת ל-9.3K, Biocompatible, עמיד חומצות.<br><b>מול טנטלום:</b> Nb = זול בהרבה, דומה כימית.'},
{id:'zamak3',name:'Zamak 3 (ZA-3)',group:'אבץ Die Cast',color:'#d4d4d4',props:{RM:'283 MPa',Rp0:'221 MPa',HB:'82',E:'86 GPa',A:'10%',ρ:'6.60'},
mach:'90%',weld:'הלחמה',
equiv:{EN:"ZnAl4 (ZP3)",DIN:"Z400",JIS:"ZDC2"},stds:'ASTM B86 / EN 12844',forms:'יציקת לחץ',makers:'Nyrstar · Zinc Nacional',
det:'<b>הרכב:</b> Zn + 4%Al · 0.04%Mg<br><b>שימוש:</b> ידיות, מנעולים, רוכסנים, חלקי רכב קטנים, צעצועים — הסגסוגת הנפוצה ביותר ליציקת לחץ!<br><b>יתרון:</b> Tm=380°C = תבנית חיה מיליון+ shots! מידות מדויקות (±0.05mm), ציפוי Chrome מצוין.<br><b>מול Al Die Cast:</b> Zamak = מדויק יותר, זול יותר, כבד יותר.'},
{id:'zamak5',name:'Zamak 5 (ZA-5)',group:'אבץ Die Cast',color:'#d4d4d4',props:{RM:'331 MPa',Rp0:'228 MPa',HB:'91',E:'86 GPa',A:'7%',ρ:'6.60'},
mach:'90%',weld:'הלחמה',
equiv:{EN:"ZnAl4Cu1 (ZP5)",DIN:"Z410",JIS:"ZDC1"},stds:'ASTM B86 / EN 12844',forms:'יציקת לחץ',makers:'Nyrstar',
det:'<b>הרכב:</b> Zn + 4%Al · 1%Cu · 0.04%Mg<br><b>שימוש:</b> חלקים שדורשים חוזק מ-Zamak 3: ידיות הילוכים, תומכי מראות, חלקי רכב מבניים.<br><b>יתרון מול Z3:</b> נחושת = חוזק גבוה יותר + Creep Resistance טובה. גימור/ציפוי זהים.<br><b>חיסרון:</b> פחות יציב מידתית בחום.'},
{id:'pa66',name:'PA66 (Nylon 66)',group:'פולימרים — הנדסי',color:'#56b4e9',props:{RM:'70-85 MPa',Rp0:'—',HB:'R119',E:'2.8 GPa',A:'60%',ρ:'1.14'},
mach:'70%',weld:'אולטרסוני',
equiv:{ASTM:"D6779"},stds:'ASTM D6779 / ASTM D4066',forms:'מוט · לוח · הזרקה',makers:'DuPont Zytel · BASF Ultramid · Lanxess',
det:'<b>שימוש:</b> גלגלי שיניים שקטים, Cable Ties, בושים, מחברים חשמליים. הנפוץ ביותר בהזרקה!<br><b>יתרון מול PA6:</b> Tm גבוה (262 מול 220°C), קשיח יותר, עמידות כימית טובה יותר.<br><b>חיסרון:</b> סופג מים 2.5% = שינוי מידות 0.7%! תכנן Conditioned Dimensions.<br><b>GF30:</b> Sy×2, ספיגת מים ÷2, אניזוטרופי.'},
{id:'pa46',name:'PA46 (Stanyl)',group:'פוליאמיד',color:'#56b4e9',props:{RM:'—',ρ:'1.18',Tmax:'≈150°C'},
mach:'70%',weld:'אולטרסוני / חם',
equiv:{ISO:"PA46",ASTM:"D6779"},stds:'ASTM D6779',forms:'לוח · מוט · גרגרים',makers:'DSM / Envalior (Stanyl)',
det:'<b>מבנה:</b> פוליאמיד חצי-גבישי: Tm כ-295°C, הגבוה בפוליאמידים הנפוצים.<br><b>שימוש:</b> גלגלי שיניים ומפעילים במנוע, חלקים חמים ברכב, מחברים להלחמה — שומר על נוקשות וחיכוך נמוך בחום.<br><b>הערה:</b> סופג מים רבים, כמו כל פוליאמיד.'},
{id:'ppa',name:'PPA (פוליפתלאמיד)',group:'פוליאמיד',color:'#56b4e9',props:{RM:'—',Tmax:'≈150–180°C'},
mach:'60%',weld:'אולטרסוני',
equiv:{ISO:"PPA",ASTM:"D5336"},stds:'ASTM D5336',forms:'לוח · מוט · גרגרים',makers:'Solvay (Amodel) · EMS (Grivory HT)',
det:'<b>מבנה:</b> פוליאמיד חצי-ארומטי: Tm כ-310–325°C לפי הדרגה.<br><b>שימוש:</b> חלקים חמים ברכב (מערכות קירור ודלק), מחברים לאלקטרוניקה, משאבות — סופג מים פחות מ-PA66 ויציב יותר בחום.<br><b>דרגות:</b> כמעט תמיד ממולא סיבי זכוכית.'},
{id:'pa12',name:'PA12 (Nylon 12)',group:'פולימרים — הנדסי',color:'#56b4e9',props:{RM:'50 MPa',Rp0:'—',HB:'R105',E:'1.4 GPa',A:'200%',ρ:'1.02'},
mach:'70%',weld:'לייזר/אולטרסוני',
equiv:{ASTM:"D6779"},stds:'ASTM D6779',forms:'מוט · צינור · SLS Print',makers:'Evonik Vestamid · Arkema',
det:'<b>שימוש:</b> צנרת דלק, צנרת פניאומטיקה, כיסויים גמישים, SLS 3D Printing (הנפוץ ביותר!).<br><b>יתרון מול PA6/66:</b> ספיגת מים 0.7% בלבד! = יציבות מידות מצוינת. גמיש ועמיד הלם.<br><b>SLS:</b> PA12 = חומר ברירת המחדל ל-SLS. שכבה 0.1mm, Density 95%.'},
{id:'pbt',name:'PBT (Polybutylene Terephthalate)',group:'פולימרים — אלקטרוניקה',color:'#56b4e9',props:{RM:'55 MPa',Rp0:'—',HB:'M68',E:'2.5 GPa',A:'50%',ρ:'1.31'},
mach:'60%',weld:'אולטרסוני',
equiv:{ASTM:"D5927"},stds:'ASTM D5927',forms:'הזרקה',makers:'BASF Ultradur · DuPont Crastin · Celanese Celanex',
det:'<b>שימוש:</b> מחברים חשמליים (הנפוץ ביותר!), בתי ממסרים, Sensor Housings, חלקי מנוע רכב.<br><b>יתרון:</b> Crystalline = יציבות מידות, עמידות כימית, בידוד חשמלי, התנגדות Creep. מחזור הזרקה מהיר (Tc=60°C).<br><b>GF30:</b> Sy×2.5, E×3 — סטנדרט באלקטרוניקה.'},
{id:'pet',name:'PET (Ertalyte)',group:'פלסטיק הנדסי',color:'#56b4e9',props:{RM:'—',ρ:'1.39',Tmax:'≈100–110°C'},
mach:'80%',weld:'אולטרסוני',
equiv:{ISO:"PET",ASTM:"D5927"},stds:'ASTM D5927',forms:'לוח · מוט · גרגרים',makers:'Mitsubishi (Ertalyte) · DSM (Arnite A)',
det:'<b>מבנה:</b> פוליאסטר חצי-גבישי: Tm כ-255°C.<br><b>שימוש:</b> חלקים מכניים מדויקים, גלגלים ומובילים, חלקים במגע עם מזון — יציבות מידות מצוינת וספיגת מים נמוכה, חיכוך ובלאי נמוכים.<br><b>מול POM:</b> יציב יותר במידות ובחום, פחות קשיח בהלם.'},
{id:'peek_cf30',name:'PEEK CF30',group:'פולימרים — מתקדם',color:'#56b4e9',props:{RM:'212 MPa',Rp0:'—',HB:'R125',E:'20 GPa',A:'2%',ρ:'1.41'},
mach:'50%',weld:'—',
equiv:{ASTM:"D8033"},stds:'ASTM D8033',forms:'מוט · לוח',makers:'Victrex · Solvay KetaSpire',
det:'<b>שימוש:</b> מסבי החלקה (PV = 300 MPa·m/min!), אטמים, בושים, חלקי רובוטיקה — מחליף מתכת!<br><b>יתרון מול PEEK טהור:</b> סיבי פחמן = Sy×2, E×5, שחיקה ÷10, PV×6. קשיח כמו אלומיניום.<br><b>חיסרון:</b> 800-1200₪/ק\"ג, אניזוטרופי, שביר יותר מ-PEEK טהור.<br><b>עיבוד:</b> כלי יהלום/PCD.'},
{id:'macor',name:'Macor — Machinable Ceramic',group:'קרמיקה — עבידה',color:'#e0e0e0',props:{RM:'94 MPa (כפיפה)',Rp0:'—',HB:'—',E:'67 GPa',A:'0%',ρ:'2.52'},
mach:'כלי קרביד סטנדרטי!',weld:'הדבקה',
equiv:{},stds:'מפרט יצרן (Corning)',forms:'בלוק · מוט · דיסק',makers:'Corning · Accuratus',
det:'<b>הרכב:</b> Fluorphlogopite Mica + Glass Matrix<br><b>שימוש:</b> מבודדים חשמליים, בסיסי UHV Feedthrough, מחזיקי Thermocouple, Prototyping קרמי.<br><b>יתרון ייחודי:</b> הקרמיקה היחידה שניתנת לעיבוד בכלי קרביד סטנדרטי! מקדח, כורסם, חורט — ללא סדקים.<br><b>מגבלה:</b> חלש מאוד (94 MPa). עד 1000°C.'},
{id:'sapphire',name:'Sapphire (Al₂O₃ SC)',group:'קרמיקה — גביש יחיד',color:'#e0e0e0',props:{RM:'400 MPa (כפיפה)',Rp0:'—',HB:'HV 2000',E:'345 GPa',A:'0%',ρ:'3.98'},
mach:'יהלום/לייזר בלבד',weld:'—',
equiv:{},stds:'מפרט יצרן',forms:'חלון · צינור · Wafer',makers:'Kyocera · GT Advanced · Rubicon',
det:'<b>הרכב:</b> Al₂O₃ גביש יחיד (Czochralski / EFG Growth)<br><b>שימוש:</b> חלונות אופטיים (IR/UV), שעוני יוקרה, Wafer בסיס (LED!), מסבי שחיקה, חלונות שריון.<br><b>יתרון:</b> שקיפות UV-IR, קשה שני ליהלום (Mohs 9), עמיד כימית לחלוטין.<br><b>מגבלה:</b> שביר (קרמי!), עיבוד ביהלום/לייזר בלבד. יקר מאוד.'},
{id:'fusedsilica',name:'זכוכית קוורץ (Fused Silica)',group:'זכוכית טכנית',color:'#e0e0e0',props:{RM:'—',Rp0:'—',HV:'600',E:'73 GPa',A:'0%',ρ:'2.20 g/cm³'},
mach:'שחיקה ויהלום בלבד',weld:'ריתוך בלהבה (זכוכית)',
equiv:{},stds:'מפרט יצרן',forms:'צינור · מוט · לוח · אופטיקה',makers:'Heraeus · Momentive · Corning',
det:'<b>מבנה:</b> SiO₂ אמורפי בטוהר 99.99% ומעלה.<br><b>שימוש:</b> צינורות תנורים ונשאי פרוסות בתעשיית השבבים, אופטיקה ל-UV ולייזר, קובטות — התפשטות נמוכה מאוד (0.55×10⁻⁶) ועמידות קיצונית להלם תרמי.<br><b>חום:</b> שירות רציף עד כ-1100°C.'},
{id:'borosilicate',name:'זכוכית בורוסיליקט 3.3',group:'זכוכית טכנית',color:'#e0e0e0',props:{RM:'—',Rp0:'—',HV:'580',E:'63 GPa',A:'0%',ρ:'2.23 g/cm³'},
mach:'שחיקה ויהלום בלבד',weld:'ריתוך בלהבה (זכוכית)',
equiv:{ISO:"3585 (Borosilicate 3.3)"},stds:'ISO 3585',forms:'צינור · לוח · כלי מעבדה',makers:'Schott (Duran, Borofloat) · Corning (Pyrex)',
det:'<b>הרכב:</b> כ-80% SiO₂ · כ-13% B₂O₃ · Na₂O · Al₂O₃<br><b>שימוש:</b> כלי מעבדה, צנרת וציוד לתעשייה הכימית, חלונות תצוגה לחום, תאורה — עמידה כימית ולהלם תרמי בינוני.<br><b>חום:</b> עד כ-450°C לטווח ארוך (לא מחוסמת).'},
{id:'cmc',name:'CMC — Ceramic Matrix Composite',group:'חומרים מורכבים — חום',color:'#dda0dd',props:{RM:'300-400 MPa',Rp0:'—',HB:'—',E:'80-120 GPa',A:'0.5%',ρ:'2.1-2.5'},
mach:'יהלום/לייזר',weld:'—',
equiv:{},stds:'מפרט יצרן',forms:'Panel · Airfoil',makers:'GE Aviation (CMC Shroud) · Safran · COI Ceramics',
det:'<b>הרכב:</b> SiC Fibers in SiC Matrix (SiC/SiC) — או C/C-SiC, Oxide/Oxide<br><b>שימוש:</b> Turbine Shrouds, Nozzle Flaps (F-35!), דיסקי בלמים (F1, מטוס), מגני חום.<br><b>יתרון:</b> עד 1400°C (מעל Ni-Superalloys!) · ⅓ מהמשקל · אין Creep.<br><b>הטכנולוגיה:</b> CVI/PIP/MI — ייצור ארוך ויקר. LEAP Engine = CMC בסדרתי!'},
{id:'kevlar_km2',name:'Kevlar KM2 Fabric',group:'חומרים מורכבים — שריון',color:'#dda0dd',props:{RM:'3400 MPa (סיב)',Rp0:'—',HB:'—',E:'82 GPa',A:'4%',ρ:'1.44'},
mach:'סכין/לייזר/Waterjet',weld:'—',
equiv:{},stds:'מפרט יצרן (DuPont)',forms:'בד ארוג · Prepreg · Panel',makers:'DuPont · Teijin Twaron',
det:'<b>הרכב:</b> Poly-para-phenylene terephthalamide (Aramid)<br><b>שימוש:</b> אפודים קלים, קסדות (ACH/ECH), שריון רכב קל, כבלים (ימי!), Tire Cord.<br><b>יתרון מול CFRP:</b> ספיגת אנרגיה (Ballistic!) — CFRP מתנפץ, Kevlar סופג! ⅕ מהמשקל של פלדה.<br><b>חיסרון:</b> חלש בלחיצה, סופג UV, קשה לחיתוך (סיבים מתפרמים).'},
{id:'nbr',name:'NBR (Buna-N)',group:'אלסטומר',color:'#2f9e44',props:{RM:'15-25 MPa',E:'—',A:'300-500%',ρ:'1.00-1.30',Tmax:'120°C',HDT:'—'},
mach:'חיתוך/יציקה',weld:'—',
equiv:{ASTM:"D1418: NBR / D2000: BG",SAE:"J200",ISO:"1629 NBR"},stds:'ASTM D2000 BG / ASTM D1418',forms:'O-ring · יריעה · חלקים יצוקים בהתאמה אישית',makers:'Parker · Trelleborg · Freudenberg',
det:'<b>הרכב:</b> קופולימר אקרילוניטריל-בוטדיאן<br><b>שימוש:</b> האלסטומר הנפוץ ביותר לאיטום — שמן מינרלי, דלק, נוזל הידראולי, O-rings.<br><b>קשיות:</b> בדרך כלל 40-90 Shore A.<br><b>מגבלה:</b> עמידות גרועה לאוזון/מזג אוויר/UV — לא לשימוש חיצוני ממושך.<br><b>טווח טמפ\':</b> -40 עד +120°C.'},
{id:'hnbr',name:'HNBR (ניטריל מוּמָן)',group:'אלסטומר',color:'#2f9e44',props:{RM:'—',Tmax:'150°C',Shore:'A50–90'},
mach:'יציקה / חיתוך במבלט',weld:'—',
equiv:{ASTM:"D1418: HNBR / D2000: DH"},stds:'ASTM D2000 DH / ASTM D1418',forms:'O-ring · אטם · צינור',makers:'Zeon (Zetpol) · Arlanxeo (Therban)',
det:'<b>מבנה:</b> NBR שעבר מימון — הקשרים הכפולים רוויים.<br><b>שימוש:</b> אטמים בנפט וגז, ברכב, במנועים ובהידראוליקה חמה — כש-NBR כבר לא מספיק.<br><b>טמפרטורה:</b> כ-30- / 40- עד +150°C.'},
{id:'epdm',name:'EPDM',group:'אלסטומר',color:'#2f9e44',props:{RM:'7-20 MPa',E:'—',A:'200-500%',ρ:'0.86-0.87',Tmax:'150°C',HDT:'—'},
mach:'חיתוך/יציקה',weld:'—',
equiv:{ASTM:"D1418: EPDM / D2000: CA / DA",SAE:"J200"},stds:'ASTM D2000 CA / DA / ASTM D1418',forms:'O-ring · אטמים · אטימת מזג אוויר',makers:'Parker · Trelleborg · Cooper Standard',
det:'<b>הרכב:</b> Ethylene Propylene Diene Monomer<br><b>שימוש:</b> אטמי מים/קיטור, אטמי מערכת בלמים, אטימה חיצונית — עמידות מצוינת לאוזון/UV/מזג אוויר.<br><b>מגבלה קריטית:</b> לא תואם לשמן מינרלי או דלק — מתנפח ומתפרק!<br><b>טווח טמפ\':</b> -50 עד +150°C.'},
{id:'cr',name:'CR (Neoprene, כלורופרן)',group:'אלסטומר',color:'#2f9e44',props:{RM:'—',Tmax:'≈100–120°C',Shore:'A40–90'},
mach:'יציקה / חיתוך במבלט',weld:'—',
equiv:{ASTM:"D1418: CR / D2000: BC, BE"},stds:'ASTM D2000 BC/BE / ASTM D1418',forms:'גיליון · אטם · צינור · פרופיל',makers:'Denka · Arlanxeo (Baypren)',
det:'<b>מבנה:</b> פוליכלורופרן — הגומי הסינתטי הראשון (DuPont, 1930).<br><b>שימוש:</b> אטמים ופרופילים בבנייה ובחוץ, צינורות, ריפוד ובידוד, חלקים מעכבי בעירה.<br><b>תכונות:</b> איזון טוב: עמידות בינונית לשמן ולמזג אוויר, כ-40- עד +100/120°C.'},
{id:'fkm',name:'FKM (Viton)',group:'אלסטומר',color:'#2f9e44',props:{RM:'7-17 MPa',E:'—',A:'150-350%',ρ:'1.80-1.85',Tmax:'200°C',HDT:'—'},
mach:'חיתוך/יציקה',weld:'—',
equiv:{ASTM:"D1418: FKM / D2000: HK",DIN:"ISO 1629: FKM"},stds:'ASTM D2000 HK / ASTM D1418 / ISO 1629',forms:'O-ring · אטמים · גסקטים',makers:'Chemours Viton · Daikin · 3M Dyneon',
det:'<b>הרכב:</b> פלואואלסטומר (Viton הוא שם מסחרי של Chemours)<br><b>שימוש:</b> תעופה, מערכות דלק לרכב, תעשייה כימית — עמידות מצוינת לכימיקלים/דלק/חום גבוה.<br><b>טווח טמפ\':</b> -20 עד +200°C (סוגים מיוחדים עד -40°C).<br><b>עלות:</b> יקר משמעותית מ-NBR — לשימוש היכן ש-NBR/EPDM לא שורדים.'},
{id:'ffkm',name:'FFKM (פרפלואורואלסטומר, Kalrez)',group:'אלסטומר',color:'#2f9e44',props:{RM:'—',Tmax:'≈300–327°C (לפי דרגה)',Shore:'A65–90'},
mach:'יציקה',weld:'—',
equiv:{ASTM:"D1418: FFKM"},stds:'ASTM D1418',forms:'O-ring · אטם',makers:'DuPont (Kalrez) · Greene Tweed (Chemraz)',
det:'<b>מבנה:</b> אלסטומר פלואורי מלא — עמידות כימית כמעט כמו PTFE, עם גמישות של גומי.<br><b>שימוש:</b> אטמים בתעשייה הכימית, בשבבים ובתרופות, בחום ובכימיקלים קיצוניים.<br><b>מגבלות:</b> יקר מאוד, גמישות מוגבלת בקור.'},
{id:'silicone',name:'סיליקון (VMQ)',group:'אלסטומר',color:'#2f9e44',props:{RM:'4-10 MPa',E:'—',A:'100-800%',ρ:'1.10-1.60',Tmax:'230°C',HDT:'—'},
mach:'יציקה/אקסטרוזיה',weld:'—',
equiv:{ASTM:"D1418: VMQ / D2000: FC / FE / GE"},stds:'ASTM D2000 FC / FE / GE / ASTM D1418',forms:'O-ring · צינורות · אטמים · חלקים רפואיים',makers:'Dow Silicones · Wacker · Momentive',
det:'<b>הרכב:</b> פוליסילוקסן<br><b>שימוש:</b> אטמים בדרגת מזון/רפואה, טווח הטמפרטורות הרחב ביותר מכל אלסטומר נפוץ.<br><b>מגבלה:</b> חוזק מכני/קריעה גרוע — לא לאטמים דינמיים או בלחץ גבוה.<br><b>טווח טמפ\':</b> -60 עד +230°C.'},
{id:'am_ti64',name:'AM Ti-6Al-4V (Grade 23 ELI)',group:'טיטניום להדפסת AM',color:'#bc8cff',props:{RM:'950-1150 MPa',Rp0:'880-1050 MPa',HB:'—',E:'114 GPa',A:'10-15%',ρ:'4.43'},
mach:'25% (אחרי HIP)',weld:'לא רלוונטי — כפי שהודפס',
equiv:{ASTM:"F2924 / F3001"},stds:'ASTM F2924 (Ti-6Al-4V) / ASTM F3001 (ELI)',forms:'אבקה 15-45μm · הדפסות SLM/EBM',makers:'EOS · Carpenter · AP&C · Praxair',
det:'<b>תהליך:</b> Powder Bed Fusion בלייזר/קרן אלקטרונים (SLM/DMLS/EBM).<br><b>עיבוד לאחר הדפסה:</b> דורש HIP (לחיצה איזוסטטית חמה) + הפגת מתחים לאישור תעופה/רפואה.<br><b>שימוש:</b> שתלים אורתופדיים, תושבות תעופה, גיאומטריה מורכבת שאי אפשר לעבד.<br><b>הערה:</b> תכונות כפי-שהודפס אנאיזוטרופיות (תלויות כיוון) עד ל-HIP.'},
{id:'am_316l',name:'AM 316L אל-חלד',group:'אל-חלד להדפסת AM',color:'#3fb950',props:{RM:'550-650 MPa',Rp0:'450-550 MPa',HB:'—',E:'193 GPa',A:'35-50%',ρ:'7.95'},
mach:'35% (אחרי HIP)',weld:'לא רלוונטי — כפי שהודפס',
equiv:{ASTM:"F3184"},stds:'ASTM F3184',forms:'אבקה 15-45μm · הדפסות SLM',makers:'EOS · Carpenter · Sandvik Osprey',
det:'<b>תהליך:</b> Powder Bed Fusion בלייזר (SLM/DMLS).<br><b>שימוש:</b> מכשור רפואי, רכיבי עיבוד מזון, חומרה ימית.<br><b>הערה:</b> המבנה המיקרוסקופי הדק כפי-שהודפס נותן לרוב חוזק גבוה יותר מ-316L מעובד, במחיר גמישות עד הפגת מתחים.'},
{id:'am_inconel718',name:'AM Inconel 718',group:'סופר-סגסוגת ניקל להדפסת AM',color:'#9b59b6',props:{RM:'1240-1350 MPa',Rp0:'1030-1100 MPa',HB:'—',E:'200 GPa',A:'12-20%',ρ:'8.19'},
mach:'15% (אחרי HIP+הזדקנות)',weld:'לא רלוונטי — כפי שהודפס',
equiv:{ASTM:"F3055"},stds:'ASTM F3055',forms:'אבקה 15-45μm · הדפסות SLM/EBM',makers:'EOS · Carpenter · Praxair · Höganäs',
det:'<b>תהליך:</b> Powder Bed Fusion בלייזר/קרן אלקטרונים.<br><b>עיבוד לאחר הדפסה:</b> חובה טיפול המסה + הזדקנות כפולה לתכונות מלאות — החוזק כפי-שהודפס נמוך משמעותית מהספק.<br><b>שימוש:</b> רכיבי טורבינה, תושבות תעופה הדורשות ביצועי סופר-סגסוגת בגיאומטריה מורכבת.<br><b>צפיפות:</b> מצוינת, בדרך כלל מעל 99.5% כפי-שהודפס.'},
{id:'am_maraging300',name:'AM פלדת מרייג\'ינג (18Ni-300)',group:'פלדת כלים להדפסת AM',color:'#d29922',props:{RM:'1900-2000 MPa (מוזדקן)',Rp0:'1850-1950 MPa (מוזדקן)',HB:'54-56 HRC',E:'190 GPa',A:'2±1% (מוזדקן)',ρ:'8.10'},
mach:'30% (כפי שהודפס, לפני הזדקנות)',weld:'לא רלוונטי — כפי שהודפס',
equiv:{EN:"1.2709 (X3NiCoMoTi18-9-5)"},stds:'EOS MaragingSteel MS1 / ‏1.2709',forms:'אבקה 15-45μm · הדפסות SLM',makers:'EOS · Carpenter · Höganäs',
det:'<b>תהליך:</b> Powder Bed Fusion בלייזר.<br><b>יתרון מרכזי:</b> קל לעיבוד במצב כפי-שהודפס (תמיסה), ואז מזדקן (490°C, 6 שעות) לחוזק גבוה מאוד — זרימת עבודה אידיאלית לכלים.<br><b>שימוש:</b> כלי הזרקה עם תעלות קירור קונפורמיות שאי אפשר לעבד בשיטות קונבנציונליות.'},
{id:'stellite21',name:'Stellite 21 (Co-Cr-Mo)',group:'סגסוגת קובלט עמידה לשחיקה',color:'#c0c0ff',props:{RM:'655 MPa',Rp0:'450 MPa',HB:'30 HRC',E:'210 GPa',A:'9%',ρ:'8.30'},
mach:'18%',weld:'הלחמה קשה / ריתוך ציפוי',
equiv:{ASTM:"F75 (קרוב)"},stds:'מפרט יצרן (Stellite / Kennametal)',forms:'יציקות · אבקה · מוט',makers:'Kennametal Stellite · Deloro',
det:'<b>הרכב:</b> Co-27Cr-5.5Mo<br><b>שימוש:</b> מושבי שסתומים, רכיבי משאבות, שתלים אורתופדיים (דרגה רפואית ASTM F75).<br><b>לעומת Stellite 6:</b> קשיות נמוכה יותר אך קשיחות גבוהה יותר — עדיף היכן שעמידות לזעזוע חשובה יותר מעמידות שחיקה טהורה.<br><b>קורוזיה:</b> מצוינת, בתוספת עמידות טובה להיתפסות (galling).'},
{id:'mp35n',name:'MP35N (Co-Ni-Cr-Mo)',group:'סגסוגת קובלט עמידה לקורוזיה',color:'#c0c0ff',props:{RM:'1795-2070 MPa (קר+מוזדקן)',Rp0:'1480-1795 MPa',HB:'48-52 HRC',E:'233 GPa',A:'8-12%',ρ:'8.43'},
mach:'20%',weld:'התנגדות / לייזר',
equiv:{ASTM:"F562",UNS:"R30035"},stds:'ASTM F562 / AMS 5844',forms:'תיל · מוט · רצועה',makers:'Fort Wayne Metals · Carpenter',
det:'<b>הרכב:</b> Co-35Ni-20Cr-10Mo<br><b>שימוש:</b> שתלים קרדיווסקולריים (סטנטים, תילי הכוונה), חיבורים בחוזק גבוה בסביבה ימית/תעופתית.<br><b>תכונה מרכזית:</b> שילוב יוצא דופן של חוזק + עמידות קורוזיה + ביו-תאימות — מעובד קר ואז מוזדקן לרמות חוזק קיצוניות.'},
{id:'a48_class20',name:'ברזל אפור ASTM A48 Class 20',group:'ברזל יצוק',color:'#8b949e',props:{RM:'140-170 MPa',Rp0:'—',HB:'130-180',E:'66-97 GPa',A:'0%',ρ:'7.10'},
mach:'85%',weld:'קשה — חימום מקדים 200-300°C',
equiv:{EN:"EN-GJL-150",DIN:"GG-15"},stds:'ASTM A48 Class 20',forms:'יציקות חול',makers:'Neenah Foundry · Waupaca Foundry',
det:'<b>שימוש:</b> תופי בלמים, בתי מגן קלים, דרגת ברזל אפור בחוזק הנמוך ביותר.<br><b>יתרון:</b> עיבודיות מצוינת ורטט טוב.<br><b>מגבלה:</b> כמעט אפס גמישות (שביר, נתזי גרפיט) — אין התארכות לפני שבירה.'},
{id:'a48_class30',name:'ברזל אפור ASTM A48 Class 30',group:'ברזל יצוק',color:'#8b949e',props:{RM:'210-240 MPa',Rp0:'—',HB:'170-220',E:'90-113 GPa',A:'0%',ρ:'7.15'},
mach:'80%',weld:'קשה — חימום מקדים 200-300°C',
equiv:{EN:"EN-GJL-200",DIN:"GG-20"},stds:'ASTM A48 Class 30',forms:'יציקות חול',makers:'Neenah Foundry · Waupaca Foundry',
det:'<b>שימוש:</b> הברזל האפור הכללי הנפוץ ביותר — בלוקי מנוע, בסיסי מכונות, בתי משאבות.<br><b>יתרון:</b> ריטוט טוב, עיבודיות אמינה.'},
{id:'a48_class40',name:'ברזל אפור ASTM A48 Class 40',group:'ברזל יצוק',color:'#8b949e',props:{RM:'270-320 MPa',Rp0:'—',HB:'200-260',E:'110-138 GPa',A:'0%',ρ:'7.20'},
mach:'70%',weld:'קשה — חימום מקדים 300°C',
equiv:{EN:"EN-GJL-250",DIN:"GG-25"},stds:'ASTM A48 Class 40',forms:'יציקות חול',makers:'Neenah Foundry · Waupaca Foundry',
det:'<b>שימוש:</b> בסיסי מכונת כלים כבדות, בלוקי צילינדר, דיסקיות בלם בעומס גבוה יותר — צעד למעלה בחוזק לעומת Class 30.'},
{id:'a48_class50',name:'ברזל אפור ASTM A48 Class 50',group:'ברזל יצוק',color:'#8b949e',props:{RM:'320-380 MPa',Rp0:'—',HB:'220-280',E:'130-155 GPa',A:'0%',ρ:'7.25'},
mach:'60%',weld:'קשה מאוד — חימום מקדים 300-400°C',
equiv:{EN:"EN-GJL-350 (קרוב)",DIN:"GG-35 (ישן)"},stds:'ASTM A48 Class 50',forms:'יציקות חול',makers:'Neenah Foundry · Waupaca Foundry',
det:'<b>שימוש:</b> דרגת הברזל האפור הנפוצה הגבוהה ביותר — מסילות מכונת כלים בעומס גבוה, בלוקי מנוע דיזל, קולטני הידראוליקה.'},
{id:'sgi_60_40_18',name:'ברזל כדורי 60-40-18',group:'ברזל כדורי (SG)',color:'#8b949e',props:{RM:'414 MPa',Rp0:'276 MPa',HB:'143-187',E:'165 GPa',A:'18%',ρ:'7.10'},
mach:'65%',weld:'חימום מקדים 150-300°C, מוט ניקל',
equiv:{EN:"EN-GJS-400-18",ISO:"400-18"},stds:'ASTM A536 Grade 60-40-18',forms:'יציקות חול',makers:'Waupaca Foundry · Dotson Iron Castings',
det:'<b>מטריצה:</b> פריטית כפי-שיצוק.<br><b>שימוש:</b> גופי שסתומי לחץ, אביזרי צנרת, יציקות הנדסה כלליות הדורשות עמידות לזעזוע.<br><b>יתרון מרכזי:</b> הדרגה הגמישה/הקשיחה ביותר מבין ברזלי SG הנפוצים — 18% התארכות לעומת 0% בברזל אפור.'},
{id:'sgi_80_55_06',name:'ברזל כדורי 80-55-06',group:'ברזל כדורי (SG)',color:'#8b949e',props:{RM:'552 MPa',Rp0:'379 MPa',HB:'187-255',E:'168 GPa',A:'6%',ρ:'7.10'},
mach:'55%',weld:'קשה — חימום מקדים + PWHT',
equiv:{EN:"EN-GJS-600-3 (קרוב)",ISO:"600-3"},stds:'ASTM A536 Grade 80-55-06',forms:'יציקות חול',makers:'Waupaca Foundry · Dotson Iron Castings',
det:'<b>מטריצה:</b> פריטית-פרליטית.<br><b>שימוש:</b> גלי ארכובה, גלגלי שיניים, חלקי מכונות כלליים.<br><b>איזון:</b> פשרה טובה בין חוזק לגמישות שנותרת.'},
{id:'sgi_100_70_03',name:'ברזל כדורי 100-70-03',group:'ברזל כדורי (SG)',color:'#8b949e',props:{RM:'689 MPa',Rp0:'483 MPa',HB:'241-302',E:'170 GPa',A:'3%',ρ:'7.10'},
mach:'45%',weld:'לא מומלץ',
equiv:{EN:"EN-GJS-700-2",ISO:"700-2"},stds:'ASTM A536 Grade 100-70-03',forms:'יציקות חול',makers:'Waupaca Foundry · Dotson Iron Castings',
det:'<b>מטריצה:</b> פרליטית.<br><b>שימוש:</b> גלגלי שיניים כבדים, גלי פיקה, חלקי מכונות בעומס גבוה.<br><b>הערה:</b> דרגת ברזל ה-SG הנפוצה בחוזק הגבוה ביותר, אך מוגבלת ל-3% התארכות — קרובה לקצה השביר במשפחה הזו.'},
{id:'edm3_graphite',name:'גרפיט EDM-3 (POCO)',group:'גרפיט איזוסטטי לאלקטרודות EDM',color:'#495057',props:{'σ_F':'92 MPa','σ_C':'125 MPa',Shore:'73',ρ:'≈1.8 g/cm³',ρ_el:'15.6 µΩ·m','גרגר':'<5 µm'},
mach:'גבוהה — אבק שוחק, כלי יהלום',weld:'לא רלוונטי',
equiv:{Entegris:"POCO EDM-3"},stds:'מפרט יצרן (Entegris / POCO)',forms:'בלוק · מוט · לוח',makers:'Entegris (POCO) · Toyo Tanso · Mersen · SGL Carbon',
det:'<b>מבנה:</b> גרפיט איזוסטטי בגרגר עדין מאוד (&lt;5 µm)<br><b>שימוש:</b> אלקטרודות EDM לפרטים עדינים, תבניות הזרקה, אלקטרודות להברגה, חיתוך מתכות בתעופה.<br><b>עיבוד:</b> מתעבד מהר, אבל האבק שוחק כלים ודורש יניקה. חוזק כפיפה 92 MPa מאפשר צלעות דקות ועמוקות.<br><b>⚠️</b> אבק גרפיט מוליך ודליק — יניקה טובה ומניעת חדירה למכונות.'},
{id:'mic6',name:'MIC-6 (לוח אלומיניום יצוק לכלים)',group:'אלומיניום יציקה — לוח כלים',color:'#f59f00',props:{RM:'165 MPa',Rp0:'105 MPa',HB:'65',E:'71 GPa',A:'3%',ρ:'2.7'},
mach:'85%',weld:'לא מומלץ בחלקים מדויקים',
equiv:{'דומה':"ATP-5 (לוח יצוק)"},stds:'סגסוגת קניינית — מפרט יצרן (Alcoa)',forms:'לוח מלוטש מ-6.35 מ״מ · חיתוכים לפי מידה',makers:'Alcoa (MIC6)',
det:'<b>הרכב:</b> סגסוגת יציקה Al-Zn-Mg-Cu (דומה לסדרה 7xx), יצוקה ומשוחררת ממאמצים<br><b>שימוש:</b> בסיסי מתקנים, ג׳יגים, שולחנות ואקום, פלטות בסיס למכשור ולאופטיקה — כשהיציבות והשטיחות חשובות מהחוזק.<br><b>עיבוד:</b> מצוין, כמעט בלי עיוות אחרי הסרת חומר. משטחים מלוטשים בשני הצדדים, עובי ±0.13 מ״מ.<br><b>⚠️</b> חוזק נמוך (Rm 165 MPa) — לא לחלקים נושאי עומס.'},
{id:'am_alsi10mg',name:'AM AlSi10Mg',group:'אלומיניום להדפסת AM',color:'#f59f00',props:{RM:'440–470 MPa (כפי שהודפס)',Rp0:'230–270 MPa',HB:'114',E:'≈70 GPa',A:'6–10%',ρ:'2.67'},
mach:'70% (אחרי טיפול תרמי)',weld:'לא רלוונטי — כפי שהודפס',
equiv:{ASTM:"F3318",EN:"EN AC-43000 (AlSi10Mg(a))"},stds:'ASTM F3318 / EN 1706 (EN AC-43000)',forms:'אבקה 25–70 µm · הדפסות PBF בלייזר',makers:'EOS · Nikon SLM Solutions · Renishaw · GKN Additive',
det:'<b>הרכב:</b> Al-9–11%Si-0.2–0.45%Mg<br><b>שימוש:</b> מחליפי חום, בתי רכיבים, תושבות ומבנים קלים בגיאומטריה מורכבת — סגסוגת האלומיניום הנפוצה ביותר בהדפסה.<br><b>טיפול תרמי:</b> שחרור מאמצים (כ-270–300 °C) מוריד חוזק ומעלה מוליכות; T6 של EOS (530 °C + 165 °C) נותן Rm כ-310–320 MPa.<br><b>⚠️</b> כפי שהודפס החוזק גבוה מאשר אחרי טיפול תרמי, והתכונות בכיוון Z נמוכות יותר.'},
{id:'pa6_cast',name:'PA6 יצוק (Cast Nylon 6)',group:'פולימר הנדסי — PA6 יצוק',color:'#f59f00',props:{RM:'85 MPa (יבש)',E:'3.5 GPa (יבש)',A:'25% (יבש)',ρ:'1.15 g/cm³',Tmax:'90°C רציף',HDT:'80°C'},
mach:'80%',weld:'לא מקובל',
equiv:{ASTM:"D5989",'מסחרי':"Ertalon 6PLA · Nylatron MC 907 / MC 901"},stds:'ASTM D5989 (צורות PA יצוק ומשוחל)',forms:'לוח · מוט · צינור · יציקות גדולות',makers:'Mitsubishi Chemical Group (Ertalon / Nylatron) · Ensinger · Röchling',
det:'<b>הרכב:</b> PA6 שמפולמר ישירות בתבנית (Monomer Cast) — גבישיות גבוהה מ-PA6 משוחל<br><b>שימוש:</b> גלגלי שיניים גדולים, גלגלות, מסילות, בושינגים ופלטות שחיקה.<br><b>עיבוד:</b> מצוין. זמין במידות גדולות מאוד.<br><b>⚠️</b> סופג מים: 2.2% בשיווי משקל באוויר (50% לחות) ועד 6.5% ברוויה — המידות והקשיחות משתנות.'},
{id:'ptfe_gf25',name:'PTFE + 25% סיבי זכוכית',group:'פולימר פלואורי ממולא',color:'#f59f00',props:{RM:'18 MPa',A:'200%',ρ:'2.24 g/cm³',Shore:'D64',Tmax:'260°C',Tmin:'-200°C'},
mach:'60%',weld:'לא ניתן — כבישה וסינטור',
equiv:{ASTM:"D4745 (PTFE ממולא)",'מסחרי':"Fibracon PTFE + 25 Glass"},stds:'ASTM D4745 / ASTM D4894',forms:'לוח · מוט · צינור · חלקים מעובדים',makers:'Röchling · Ensinger · Chemours · Daikin',
det:'<b>הרכב:</b> PTFE עם 25% סיבי זכוכית<br><b>שימוש:</b> אטמים וטבעות גיבוי, מושבי שסתומים, טבעות בוכנה, רפידות החלקה.<br><b>יתרון:</b> הזכוכית מקטינה את הזחילה (Cold Flow) והבלאי של PTFE טהור, ושומרת על בידוד חשמלי ועמידות כימית רחבה.<br><b>⚠️</b> הזכוכית שוחקת משטחים רכים, ונפגעת מ-HF ומבסיסים חזקים.'},
{id:'ptfe_bronze',name:'PTFE + 60% ברונזה',group:'פולימר פלואורי ממולא',color:'#f59f00',props:{RM:'>12 MPa',A:'>80%',ρ:'3.8–4.0 g/cm³',Shore:'D60–64',Tmax:'260°C',Tmin:'-200°C'},
mach:'60%',weld:'לא ניתן — כבישה וסינטור',
equiv:{ASTM:"D4745 (PTFE ממולא)",'מסחרי':"Fibracon PTFE + 60 Bronze"},stds:'ASTM D4745 / ASTM D1457',forms:'לוח · מוט · צינור · טבעות',makers:'Röchling · Ensinger · Trelleborg · Parker',
det:'<b>הרכב:</b> PTFE עם 60% אבקת ברונזה (קיים גם 40%)<br><b>שימוש:</b> אטמי בוכנה ומוט בהידראוליקה, טבעות הובלה (Wear Rings), מסבי החלקה.<br><b>יתרון:</b> הזחילה הנמוכה ביותר בין המילויים הנפוצים, והולכת חום טובה שמפנה חום חיכוך.<br><b>⚠️</b> מוליך חשמל, ועמידות כימית מופחתת — חומצות תוקפות את הברונזה.'},
{id:'armox500t',name:'Armox 500T (פלדת שריון)',group:'פלדת שריון בקשיות גבוהה',color:'#6c757d',props:{RM:'1450–1800 MPa',Rp0:'≥1250 MPa',HB:'480–540',E:'≈210 GPa',A:'≥8%',ρ:'7.85'},
mach:'15% — קרביד בלבד',weld:'קשה — לפי הנחיות היצרן',
equiv:{MIL:"MIL-DTL-46100 (קשיות 477–534 HB)",'דומים':"ATI 500-MIL · Industeel MARS 500"},stds:'מפרט יצרן (SSAB) · MIL-DTL-46100',forms:'לוח 3–130 מ״מ',makers:'SSAB',
det:'<b>הרכב (מקס׳):</b> 0.32%C · 1.20%Mn · 1.0%Cr · 1.80%Ni · 0.70%Mo · 0.005%B<br><b>שימוש:</b> שריון לרכבים, מיגון תאי נהג, מיגון מפני מוקשים ורסיסים, מבנים ממוגנים.<br><b>מצב:</b> מרוכך ומחוסם (QT) — לא מיועד לטיפול תרמי נוסף.<br><b>⚠️</b> חיתוך תרמי וריתוך מרככים את הסביבה ומקטינים את ההגנה הבליסטית; חיתוך במים בלחץ לא יוצר אזור מושפע חום.'},
{id:'dyneema_hb',name:'Dyneema HB (UHMWPE בליסטי)',group:'מרוכב שריון — UHMWPE',color:'#dda0dd',props:{RM:'≈3.4 GPa (סיב)',E:'≈113 GPa (סיב)',A:'≈3.5% (סיב)',ρ:'0.97 g/cm³',Tmax:'≈70°C',Tm:'144–152°C'},
mach:'חיתוך בכלים ייעודיים',weld:'לא ניתן',
equiv:{'דומה':"Honeywell Spectra Shield"},stds:'בדיקות בליסטיות: NIJ 0101.06/0101.07 · STANAG 4569',forms:'יריעות UD (HB) · לוחות כבושים · קסדות',makers:'Avient (Dyneema) · Honeywell (Spectra)',
det:'<b>הרכב:</b> סיבי UHMWPE חד-כיווניים בשכבות מוצלבות 0/90, במטריצת פוליאוריתן או גומי<br><b>שימוש:</b> לוחות מגן (לרוב מאחורי שכבת קרמיקה), קסדות, מגנים.<br><b>יתרון:</b> צפיפות מתחת ל-1 — קל יותר מארמיד באותה רמת הגנה.<br><b>⚠️</b> רגיש לחום (סיב נמס ב-144–152 °C), זוחל תחת עומס קבוע וחלש בלחיצה.'},
{id:'ndfeb_n42',name:'NdFeB N42 (מגנט ניאודימיום)',group:'מגנט קבוע — עפרות נדירות',color:'#8957e5',props:{Br:'≥1.28 T',HcJ:'≥955 kA/m',BHmax:'≥318 kJ/m³',Tmax:'80°C',ρ:'7.5 g/cm³',Tc:'310–340°C'},
mach:'0% — השחזה / EDM לפני מגנוט',weld:'לא ניתן',
equiv:{IEC:"60404-8-1",MGOe:"≈40–42"},stds:'IEC 60404-8-1 / MMPA 0100',forms:'בלוק · דיסקה · טבעת · קשת',makers:'Shin-Etsu · Proterial · TDK · VAC · Arnold',
det:'<b>הרכב:</b> Nd₂Fe₁₄B מסונטר (עם Dy/Tb בדרגות לחום)<br><b>שימוש:</b> מנועים ומחוללים, מפעילים, רמקולים, חיישנים, מצמדים מגנטיים — המגנט החזק ביותר המסחרי.<br><b>דרגות:</b> N42 עד 80 °C; ‏N42M/H/SH ל-100/120/150 °C עם כפייה גבוהה יותר.<br><b>⚠️</b> מחליד בלי ציפוי (Ni-Cu-Ni, אבץ, אפוקסי), שביר, ומאבד מגנטיות מעל טמפ׳ העבודה.'},
{id:'smco_2_17',name:'SmCo (Sm₂Co₁₇) מגנט סמריום-קובלט',group:'מגנט קבוע — עפרות נדירות',color:'#8957e5',props:{Br:'1.03–1.15 T',HcJ:'636–1990+ kA/m',BHmax:'207–255 kJ/m³',Tmax:'250–350°C',ρ:'8.3–8.5 g/cm³',Tc:'800–850°C'},
mach:'0% — השחזה / EDM',weld:'לא ניתן',
equiv:{IEC:"60404-8-1",MGOe:"≈26–32"},stds:'IEC 60404-8-1 / MMPA 0100',forms:'בלוק · דיסקה · טבעת · קשת',makers:'Arnold (Recoma) · VAC (Vacomax) · Electron Energy · Shin-Etsu',
det:'<b>הרכב:</b> Sm₂Co₁₇ עם Fe, ‏Cu ו-Zr (דור "2:17")<br><b>שימוש:</b> מנועים וחיישנים בחום, תעופה וביטחון, שפופרות גלים נעים, מצמדים במשאבות.<br><b>יתרון:</b> עבודה עד 250–350 °C לפי דרגה, ומקדם טמפרטורה קטן (Br כ-‎−0.035%/°C) — יציב מאוד.<br><b>⚠️</b> שביר מאוד ונסדק בקלות; יקר בגלל הקובלט והסמריום.'},
{id:'alnico5',name:'Alnico 5 (מגנט יצוק)',group:'מגנט קבוע — Alnico',color:'#8957e5',props:{Br:'1.25 T',Hc:'51 kA/m',BHmax:'≈44 kJ/m³',Tmax:'≈525°C',ρ:'7.31 g/cm³',HRC:'50'},
mach:'0% — השחזה בלבד',weld:'לא ניתן',
equiv:{MGOe:"5.5",IEC:"60404-8-1"},stds:'IEC 60404-8-1 / MMPA 0100',forms:'מוטות · פרסות · בלוקים יצוקים',makers:'Arnold Magnetic Technologies · Electron Energy · Eclipse Magnetics',
det:'<b>הרכב:</b> כ-24%Co · ‏14%Ni · ‏8%Al · ‏3%Cu · יתרת Fe<br><b>שימוש:</b> פיקאפים לגיטרה, חיישנים, מדי מחוגים, ממסרים, יישומים בחום גבוה.<br><b>יתרון:</b> Br גבוה, יציב מאוד בטמפרטורה (‎−0.02%/°C) ועובד עד כ-525 °C.<br><b>⚠️</b> כפייה נמוכה מאוד — מאבד מגנוט בקלות; קשה ושביר, מעבדים רק בהשחזה.'},
{id:'quartz_ce',name:'קוורץ/ציאנאט-אסטר (מרוכב לרדום)',group:'מרוכב שקוף לרדאר',color:'#495057',props:{RM:'≈700–760 MPa',E:'24–26 GPa','σ_C':'≈540 MPa',ρ:'≈1.7 g/cm³',Dk:'3.3',Df:'0.004–0.006'},
mach:'כלי יהלום',weld:'לא ניתן',
equiv:{'סיב':"Astroquartz · Quartzel",'שרף':"Toray EX-1515 · RS-3 · BTCy-1"},stds:'שיטות בדיקה: ASTM D3039 / D6641 / D2344 / D2520',forms:'Prepreg · בד קוורץ · למינט',makers:'Toray Advanced Composites · JPS Composite Materials · Saint-Gobain',
det:'<b>הרכב:</b> בד סיבי קוורץ (SiO₂ מותך) בשרף ציאנאט-אסטר, כ-55% סיבים בנפח<br><b>שימוש:</b> רדומים וכיסויי אנטנה, מבנים שקופים לרדאר, מבנים בחלל עם פליטת גזים נמוכה.<br><b>יתרון:</b> Dk כ-3.3 ו-Df נמוך ויציב עד תדרי W, ספיגת לחות נמוכה מאוד.<br><b>⚠️</b> יקר; עובי הדופן של רדום מתוכנן לפי Dk ואורך הגל — שינוי חומר מחייב תכנון מחדש.'},
{id:'rohacell_pmi',name:'Rohacell WF (קצף PMI)',group:'ליבת קצף PMI לסנדוויץ׳',color:'#495057',props:{RM:'2.2 MPa (71 WF)',E:'105 MPa (71 WF)',A:'3%',ρ:'75 kg/m³ (71 WF)','σ_C':'1.3 MPa (71 WF)','τ':'1.3 MPa (71 WF)'},
mach:'מצוינת — CNC ועיצוב בחום',weld:'לא ניתן',
equiv:{'פולימר':"PMI (Polymethacrylimide)"},stds:'שיטות בדיקה: ISO 845 / ISO 844 / ISO 527-2 / DIN 53294',forms:'לוח · ליבה מעובדת · ליבה בעיצוב תרמי',makers:'Evonik (ROHACELL)',
det:'<b>הרכב:</b> קצף פולימתקרילימיד (PMI) בתאים סגורים, צפיפויות 52–205 kg/m³<br><b>שימוש:</b> ליבות לסנדוויץ׳ בתעופה ובחלל, Co-Cure עם Prepreg באוטוקלב, RTM ו-VARTM.<br><b>יתרון:</b> עומד ב-Cure עד 130 °C ו-0.7 MPa (WF), ועד 180 °C אחרי טיפול תרמי (WF-HT).<br><b>⚠️</b> מעבר לגבולות הטמפרטורה והלחץ בזמן Cure גורם לזחילה ולמעיכת הליבה.'},
{id:'tzm',name:'TZM (Mo-0.5Ti-0.08Zr)',group:'מתכת חסינת חום',color:'#8957e5',props:{RM:'800–1000 MPa',Rp0:'750–900 MPa',HV:'200–250',E:'300 GPa',A:'6–10%',ρ:'10.2 g/cm³'},
mach:'25%',weld:'אלקטרון קרן / לייזר',
equiv:{ASTM:"B386 / B387 (Alloy 363, 364)"},stds:'ASTM B386 / ASTM B387',forms:'לוח · פח · מוט · חלקים מחושלים',makers:'Plansee · H.C. Starck Solutions · Wieland',
det:'<b>הרכב:</b> כ-0.5%Ti · ‏0.08%Zr · ‏0.03%C · יתרת Mo<br><b>שימוש:</b> מגשים וסירות סינטור בתנורים, גופי חימום ומגנים בתנורי ואקום, קצות נחירים בהזרקת פלסטיק, אלקטרודות לריתוך נחושת.<br><b>יתרון:</b> חזק ממוליבדן טהור, עם טמפרטורת התגבשות מחדש גבוהה יותר; מתאים עד כ-1400 °C.<br><b>⚠️</b> כמו מוליבדן: מתחמצן בחום באוויר ושביר יחסית בטמפרטורת החדר.'},
{id:'c103',name:'C-103 (Nb-10Hf-1Ti)',group:'מתכת חסינת חום',color:'#8957e5',props:{RM:'372–386 MPa',Rp0:'262–276 MPa',E:'90 GPa',A:'20%',ρ:'8.85 g/cm³',Tm:'2350°C'},
mach:'40%',weld:'טובה — EB / TIG באווירה אינרטית',
equiv:{ASTM:"B654 / B655"},stds:'ASTM B654 (פח ולוח) / ASTM B655 (מוט וחוט)',forms:'פח · לוח · מוט · חוט',makers:'ATI · Materion',
det:'<b>הרכב:</b> 9–11%Hf · ‏0.7–1.3%Ti · עד 0.7%Zr · יתרת Nb<br><b>שימוש:</b> נחירי מנועי רקטה ודחפים, מבנים בחלל ובטילים, דפנות מבערים אחוריים. מנועי ה-RCS של מעבורת החלל היו מ-C-103 עם ציפוי סיליציד.<br><b>יתרון:</b> שומר תכונות מכניות מטמפרטורות קריוגניות ועד כ-1370 °C, ונוח לעיבוד, לעיצוב ולריתוך.<br><b>⚠️</b> מתחמצן מהר בחום — חובה ציפוי (סיליציד, למשל R512A) לעבודה באוויר.'},
{id:'ph177',name:'17-7 PH (S17700)',group:'נירוסטה PH חצי-אוסטניטי',color:'#1a7f37',props:{RM:'1345–1550 MPa (TH1050/RH950)',Rp0:'1205–1380 MPa',HRC:'42–47',E:'200 GPa',A:'7–8%',ρ:'7.64–7.81'},
mach:'45%',weld:'טובה — TIG/MIG, טיפול תרמי מלא אחרי ריתוך לחוזק',
equiv:{UNS:"S17700",EN:"1.4568 (X7CrNiAl17-7)"},stds:'AMS 5528 / AMS 5529 / AMS 5644 / ASTM A693',forms:'פח · רצועה · לוח · מוט · חוט',makers:'ATI · Cleveland-Cliffs · Ulbrich',
det:'<b>הרכב:</b> 16–18%Cr · ‏6.5–7.75%Ni · ‏0.75–1.5%Al<br><b>שימוש:</b> קפיצים, רכיבים בתעופה, חלקים מעוצבים בחוזק גבוה.<br><b>מצבים:</b> A (מחושל, לעיצוב) ← TH1050 או RH950 (מוקשה); C (מגולגל בקור) ← CH900.<br><b>⚠️</b> בהקשיה מ-A ל-TH/RH החלק מתארך בכ-0.4% — מתכננים את המידות לפני הטיפול.'},
{id:'custom465',name:'Custom 465 (S46500)',group:'נירוסטה PH מרטנסיטי בחוזק-על',color:'#1a7f37',props:{RM:'1593–1765 MPa (H1000/H950)',Rp0:'1496–1655 MPa',HRC:'47.5–49.5',E:'≈200 GPa',A:'11–14%',ρ:'7.83–7.84'},
mach:'40%',weld:'לפי הנחיות היצרן',
equiv:{UNS:"S46500",ASTM:"A564 / A693 / F899"},stds:'AMS 5936 / ASTM A564 / ASTM A693 / ASTM F899',forms:'מוט · שטוח · רצועה · חוט · בילט',makers:'Carpenter Technology',
det:'<b>הרכב:</b> 11–12.5%Cr · ‏10.75–11.25%Ni · ‏1.5–1.8%Ti · ‏0.75–1.25%Mo<br><b>שימוש:</b> חלקים מבניים בתעופה ובביטחון, מחברים, כלים כירורגיים, מקדחים וצירים.<br><b>יתרון:</b> חוזק מתיחה מעל 1700 MPa ב-H950, עמידות בקורוזיה קרובה ל-304 ועמידות מצוינת בקורוזיה-מתח — חלופה ל-300M ו-4340 בלי ציפוי.<br><b>⚠️</b> טיפול תרמי כולל קירור עמוק ל-‎−73 °C תוך 24 שעות מההתכה.'},
{id:'nitronic60',name:'Nitronic 60 (S21800)',group:'נירוסטה אוסטניטית נגד הידבקות (Galling)',color:'#3fb950',props:{RM:'710 MPa',Rp0:'414 MPa',HRB:'95',E:'≈180 GPa',A:'64%',ρ:'7.61'},
mach:'23%',weld:'טובה — כמו 304/316',
equiv:{UNS:"S21800",AMS:"5848"},stds:'ASTM A276 / ASTM A479 / ASTM A193 / AMS 5848',forms:'מוט · חוט · לוח · פח',makers:'Cleveland-Cliffs (NITRONIC) · HPA · Rolled Alloys',
det:'<b>הרכב:</b> 16–18%Cr · ‏8–9%Ni · ‏7–9%Mn · ‏3.5–4.5%Si · ‏0.08–0.18%N<br><b>שימוש:</b> גבעולי ושושני שסתומים, ברגים ואומים, פינים, בושינגים, טבעות שחיקה במשאבות.<br><b>יתרון:</b> עמידות יוצאת דופן בהידבקות (Galling) — מול 304 ומול 17-4 PH לא נדבק גם ב-345 MPa; עמידות בקורוזיה בין 304 ל-316.<br><b>⚠️</b> קשה לעיבוד שבבי: כ-50% מקצב העיבוד של 304.'},
{id:'haynes230',name:'Haynes 230 (N06230)',group:'סגסוגת ניקל לחום — Ni-Cr-W',color:'#d29922',props:{RM:'837–852 MPa',Rp0:'383–417 MPa',HRB:'92',E:'209 GPa',A:'46–47%',ρ:'8.97'},
mach:'18%',weld:'מצוינת — GTAW/GMAW/SMAW, מילוי 230-W',
equiv:{UNS:"N06230",DIN:"2.4733"},stds:'AMS 5878 / AMS 5891 / ASTM B435 / ASTM B572',forms:'פח · לוח · מוט · צינור · חוט ריתוך',makers:'Haynes International',
det:'<b>הרכב:</b> Ni · ‏22%Cr · ‏14%W · ‏2%Mo · ‏La<br><b>שימוש:</b> תאי בעירה ותעלות מעבר בטורבינות גז, מחזיקי להבה, ציוד תנורים ורטורטות, מפוחים לחום.<br><b>יתרון:</b> עמידות בחמצון לשירות רציף עד 1150 °C, יציבות לטווח ארוך והתפשטות תרמית נמוכה יחסית.<br><b>⚠️</b> סגסוגת מחוזקת בתמיסה מוצקה — לא מוקשית בהזדקנות; החוזק בחום נמוך מסגסוגות-על מוזדקנות.'},
{id:'nimonic80a',name:'Nimonic 80A (N07080)',group:'סגסוגת ניקל PH לחום',color:'#9b59b6',props:{RM:'≈1000 MPa (מוזדקן)',Rp0:'≈620 MPa',HV:'≥300',E:'183–222 GPa',A:'≥20%',ρ:'8.19'},
mach:'15%',weld:'בינונית — התנגדות; TIG/MIG עד כ-5 מ״מ; טיפול אחרי ריתוך',
equiv:{UNS:"N07080",'W.Nr':"2.4952 / 2.4631"},stds:'BS HR1 / ASTM B637 / DIN 17742',forms:'מוט · חוט · פח · חישולים',makers:'Special Metals · VDM Metals',
det:'<b>הרכב:</b> Ni · ‏18–21%Cr · ‏1.8–2.7%Ti · ‏1.0–1.8%Al<br><b>שימוש:</b> שסתומי פליטה במנועים, ברגים לחום, להבים, טבעות ודיסקות בטורבינות גז, אינסרטים וליבות ליציקה בלחץ.<br><b>טיפול:</b> 1080 °C ‏8 ש׳ + ‏700 °C ‏16 ש׳.<br><b>⚠️</b> מעבדים במצב מוזדקן (250–350 HV) בטכניקות של סגסוגות-על.'},
{id:'incoloy909',name:'Incoloy 909 (N19909)',group:'סגסוגת התפשטות נמוכה בחוזק גבוה',color:'#8957e5',props:{RM:'1276 MPa (מוזדקן)',Rp0:'1034 MPa',E:'159 GPa',A:'15%',ρ:'8.19',CTE:'≈7.7 µm/m·K'},
mach:'20%',weld:'טובה — GTAW, כמו Inconel 718',
equiv:{UNS:"N19909"},stds:'AMS 5884 / AMS 5892 / AMS 5893',forms:'בילט · מוט · חישולים · פח · רצועה',makers:'Special Metals',
det:'<b>הרכב:</b> Fe · ‏35–40%Ni · ‏12–16%Co · ‏4.3–5.2%Nb · ‏1.3–1.8%Ti · ‏0.25–0.5%Si · ללא Cr<br><b>שימוש:</b> מעטפות, שרוולים, צירים ולהבי מנחה בטורבינות גז, תאי דחף במנועי רקטה, קפיצים, ברגים בטורבינות קיטור.<br><b>יתרון:</b> התפשטות של כ-7.7 µm/m·K עד כ-425 °C עם חוזק של סגסוגת-על — שליטה במרווחים.<br><b>⚠️</b> אין בה כרום — עמידות בחמצון בחום מוגבלת, ולעתים נדרש ציפוי.'},
{id:'toughmet3',name:'ToughMet 3 (Cu-15Ni-8Sn, C72900)',group:'ברונזה ספינודלית בחוזק גבוה',color:'#e8894f',props:{RM:'731–1138 MPa (לפי טמפר)',Rp0:'655–1034 MPa',E:'144 GPa',A:'3–18%',ρ:'9.00',k:'38 W/m·K'},
mach:'70%',weld:'לא מקובל בחלקי מסבים',
equiv:{UNS:"C72900",AMS:"4596 / 4597 / 4598"},stds:'AMS 4596 / AMS 4597 / AMS 4598 / ASTM B505',forms:'מוט · צינור · חישולים · יציקה רציפה',makers:'Materion',
det:'<b>הרכב:</b> Cu · ‏15%Ni · ‏8%Sn — ללא בריליום<br><b>שימוש:</b> בושינגים ומסבים בכני נסע של מטוסים, כלי קידוח בנפט וגז, מושבי שסתומים, רכיבים מוברגים.<br><b>יתרון:</b> חוזק של פלדה עם תכונות מסב של ברונזה, עמידות בסביבות חמוצות ומי ים, לא מגנטית.<br><b>טמפרים:</b> TS (עיבוד קר + הקשיה ספינודלית, חוזק מרבי) · AT (עיבוד חם + הקשיה, חיכוך נמוך).'},
{id:'al7475',name:'Al 7475-T7351',group:'אלומיניום Al-Zn תעופה בקשיחות גבוהה',color:'#58a6ff',props:{RM:'≈530 MPa',Rp0:'≈440 MPa',E:'70 GPa',A:'≈12%',ρ:'≈2.8',k:'160 W/m·K'},
mach:'70%',weld:'לא מומלץ',
equiv:{UNS:"A97475",AMS:"4202 (לוח T7351)"},stds:'AMS 4202 / ASTM B209',forms:'לוח · פח',makers:'Arconic · Constellium · Kaiser Aluminum',
det:'<b>הרכב:</b> 5.2–6.2%Zn · ‏1.9–2.6%Mg · ‏1.2–1.9%Cu · ‏0.18–0.25%Cr · ‏Fe עד 0.12 · ‏Si עד 0.10<br><b>שימוש:</b> קורות כנף, מחיצות גוף ומבנים בתעופה שבהם קשיחות השבר והתקדמות סדקי העייפות קובעות.<br><b>יתרון:</b> גרסה בטוהר גבוה של 7075 — קשיחות שבר גבוהה בכ-40% מ-7075 באותו טמפר.<br><b>T7351:</b> הזדקנות יתר ומתיחה — עמידות טובה יותר בקורוזיה-מתח, במחיר חוזק נמוך מעט מ-T6.'},
{id:'al2124',name:'Al 2124-T851',group:'אלומיניום Cu-Mg תעופה ללוח עבה',color:'#58a6ff',props:{RM:'483 MPa',Rp0:'441 MPa',HB:'128',E:'73.1 GPa',A:'8%',ρ:'2.78'},
mach:'70%',weld:'לא מומלץ',
equiv:{UNS:"A92124",AMS:"4101"},stds:'AMS 4101 / ASTM B209 / QQ-A-250/29',forms:'לוח עבה',makers:'Arconic · Constellium · Kaiser Aluminum',
det:'<b>הרכב:</b> 3.8–4.9%Cu · ‏1.2–1.8%Mg · ‏0.3–0.9%Mn · ‏Fe עד 0.3 · ‏Si עד 0.2<br><b>שימוש:</b> חלקי מבנה בתעופה שמעובדים מלוח עבה.<br><b>יתרון:</b> גרסה בטוהר גבוה של 2024 ללוח עבה — חוזק כניעה גבוה ב-T851 וקשיחות שבר טובה יותר.<br><b>⚠️</b> כמו 2024: לא מרתכים בהיתוך, ונדרשת הגנה מפני קורוזיה.'},
{id:'acast357',name:'A357.0-T6 (יציקת אלומיניום פרימיום)',group:'אלומיניום יציקה — פרימיום לתעופה',color:'#f59f00',props:{RM:'≈310–350 MPa',Rp0:'≈245–270 MPa',HB:'≈100',E:'70–73 GPa',A:'≈4%',ρ:'2.67'},
mach:'75%',weld:'טובה — עם טיפול תרמי אחרי ריתוך',
equiv:{UNS:"A13570",AMS:"4219"},stds:'AMS 4219 / ASTM B108 / ASTM B686 / MIL-A-21180',forms:'יציקות בתבנית קבועה · יציקות חול',makers:'בתי יציקה לתעופה',
det:'<b>הרכב:</b> 6.5–7.5%Si · ‏0.4–0.7%Mg · ‏0.04–0.2%Ti · ‏0.04–0.07%Be<br><b>שימוש:</b> יציקות פרימיום בחוזק גבוה בתעופה ובביטחון — בתים, תושבות, חלקי מבנה.<br><b>יתרון:</b> חוזק גבוה מ-A356 בזכות יותר מגנזיום, ויציקתיות מצוינת.<br><b>⚠️</b> מכילה כמות קטנה של בריליום — מתייחסים לכך בהתכה, בהשחזה ובהלחמה לפי הנחיות הבטיחות.'},
{id:'elektron21',name:'Elektron 21 (מגנזיום Nd-Gd)',group:'מגנזיום יציקה בעפרות נדירות',color:'#74c0fc',props:{RM:'280 MPa (טיפוסי)',Rp0:'170 MPa',HB:'65–75',E:'44.8 GPa',A:'5%',ρ:'1.82'},
mach:'45%',weld:'טובה — TIG עם מילוי תואם, טיפול תרמי אחרי',
equiv:{UNS:"M12310",ISO:"MC65410"},stds:'AMS 4429 / ASTM B80 / ISO 16220 / MMPDS',forms:'יציקות חול · יציקות מדויקות',makers:'Luxfer MEL Technologies',
det:'<b>הרכב:</b> Mg · ‏2.6–3.1%Nd · ‏1.0–1.7%Gd · ‏0.2–0.5%Zn · ‏Zr<br><b>שימוש:</b> יציקות בתעופה ובספורט מוטורי — בתי תמסורת, בתים ותושבות קלים.<br><b>יתרון:</b> משקל סגולי 1.82, חוזק לשימוש עד 200 °C ויציקתיות מצוינת.<br><b>⚠️</b> שבבי מגנזיום דליקים — עובדים בכלים חדים, אוספים שבבים ושומרים מטפה מסוג D.'},
{id:'peek_gf30',name:'PEEK GF30 (עם 30% זכוכית)',group:'פולימר PEEK ממולא זכוכית',color:'#f59f00',props:{RM:'179 MPa',E:'11.5 GPa',A:'3%',ρ:'1.51 g/cm³',Tmax:'240°C (RTI)',HDT:'328°C'},
mach:'50%',weld:'אולטרסוני / לייזר',
equiv:{'מסחרי':"Victrex PEEK 450GL30",'פולימר':"PEEK + 30% סיבי זכוכית"},stds:'ISO 527 / ISO 178 / UL 746B',forms:'גרגרים להזרקה · מוט · לוח',makers:'Victrex · Solvay · Evonik · Ensinger',
det:'<b>הרכב:</b> PEEK עם 30% סיבי זכוכית קצרים<br><b>שימוש:</b> חלקים מבניים בהזרקה שעובדים בחום, חלקים חשמליים ובתי משאבות.<br><b>יתרון:</b> חוזק פי 1.8 וקשיחות פי 3 בערך מ-PEEK טהור, HDT ‏328 °C, ונשאר מבודד חשמלית.<br><b>⚠️</b> בחלקים מוזרקים התכונות תלויות בכיוון הזרימה; ההתכווצות לרוחב הזרימה גדולה פי 3.'},
{id:'ptfe_carbon',name:'PTFE + 25% פחמן',group:'פולימר פלואורי ממולא',color:'#f59f00',props:{RM:'≥15 MPa',A:'≥90%',ρ:'2.1 g/cm³',HB:'45 MPa (כדור)',Tmax:'260°C',Tmin:'-200°C'},
mach:'60%',weld:'לא ניתן — כבישה וסינטור',
equiv:{ASTM:"D4745 (PTFE ממולא)",'מסחרי':"Röchling PTFE + 25% Carbon"},stds:'ASTM D4745 / ASTM D4894',forms:'לוח · מוט · צינור · חלקים מעובדים',makers:'Röchling · Ensinger · Chemours · Daikin',
det:'<b>הרכב:</b> PTFE עם 25% פחמן<br><b>שימוש:</b> טבעות בוכנה במדחסים, אטמים וטבעות הובלה, מסבים שעובדים במים.<br><b>יתרון:</b> בלאי נמוך כשהוא עובד עם מים, חוזק לחיצה טוב יותר ממה שיש ל-PTFE טהור, ומוליכות חום וחשמל טובות יותר.<br><b>⚠️</b> לא מבודד חשמלית (התנגדות סגולית בסביבות 10⁴ Ω·cm).'},
{id:'pbi',name:'PBI (Celazole / Duratron)',group:'פולימר PBI לטמפרטורה קיצונית',color:'#f59f00',props:{RM:'130 MPa',E:'6 GPa',A:'3%',ρ:'1.3 g/cm³',Tmax:'310°C',HDT:'425°C'},
mach:'קשה — כלי קרביד',weld:'לא ניתן',
equiv:{'מסחרי':"Celazole U-60 · Duratron CU60 PBI",'פולימר':"Polybenzimidazole"},stds:'UL 94 V-0',forms:'מוט · לוח · דיסקה (מכבישה)',makers:'PBI Performance Products · Mitsubishi Chemical Advanced Materials',
det:'<b>הרכב:</b> פוליבנזאימידאזול (PBI) לא ממולא<br><b>שימוש:</b> חלקים בתאי ואקום של מוליכים למחצה, תותבים בחום גבוה, מחברים ומושבי שסתומים.<br><b>יתרון:</b> חוזק הלחיצה הגבוה ומקדם ההתפשטות הנמוך ביותר מבין הפלסטיקים הלא ממולאים, Tg ‏415 °C ושירות רציף עד 310 °C.<br><b>⚠️</b> סופג מים יותר מרוב הפולימרים ההנדסיים; קשה לעיבוד ויקר.'},
{id:'zerodur',name:'Zerodur (קרמיקת-זכוכית)',group:'קרמיקת-זכוכית בהתפשטות אפס',color:'#e0e0e0',props:{CTE:'≈0 ppm/K (0–50°C)',HK:'620',E:'90.3 GPa',A:'0%',ρ:'2.53 g/cm³',Tmax:'600°C'},
mach:'השחזה ויהלום בלבד',weld:'לא ניתן — הדבקה או חיבור מכני',
equiv:{'מסחרי':"SCHOTT ZERODUR®",'סוג':"קרמיקת-זכוכית ליתיום-אלומינו-סיליקט"},stds:'דרגות CTE ‏0 EXTREME ‏/ 0 SPECIAL ‏/ 0 ‏/ 1 ‏/ 2',forms:'דיסקות · בלוקים · מראות בהקלת משקל',makers:'SCHOTT',
det:'<b>הרכב:</b> קרמיקת-זכוכית: שלב גבישי עם התפשטות שלילית בתוך זכוכית עם התפשטות חיובית<br><b>שימוש:</b> מראות טלסקופ ומתקניהן, מצעים לציפוי, רכיבים בליתוגרפיה ובמטרולוגיה.<br><b>יתרון:</b> מקדם התפשטות כמעט אפס (עד ‎±0.007 ppm/K בדרגה הגבוהה) ויציבות ממדית גבוהה.<br><b>⚠️</b> שביר; מתכננים למאמצים נמוכים ומעבדים בהשחזה בלבד.'},
{id:'nitronic50',name:'Nitronic 50 (XM-19)',group:'נירוסטה אוסטניטית מחוזקת בחנקן',color:'#3fb950',props:{RM:'≥690 MPa (מחושל)',Rp0:'≥380 MPa',A:'≥35%',E:'197 GPa',ρ:'7.89',k:'15.6 W/m·K'},
mach:'לפי הנחיות לאוסטניטית',weld:'טובה — מילוי ER209',
equiv:{UNS:"S20910",EN:"1.3964",ASTM:"XM-19"},stds:'ASTM A276 / A479 (XM-19) · AMS 5764 · NACE MR0175',forms:'מוט · לוח · פח · חישולים',makers:'Rolled Alloys · HP Alloys · Ulbrich',
det:'<b>הרכב:</b> 20.5–23.5%Cr · ‏11.5–13.5%Ni · ‏4–6%Mn · ‏1.5–3%Mo · ‏0.2–0.4%N · ‏Nb ו-V<br><b>שימוש:</b> צירי משאבות למי ים, פרזול ימי, מחליפי חום וכלי לחץ.<br><b>יתרון:</b> כמעט פי 2 בכניעה לעומת 304 ו-316, ועמידות בקורוזיה טובה מ-316L ומ-317L.<br><b>מגנטיות:</b> נשאר לא מגנטי גם אחרי עיבוד בקור חזק.'},
{id:'custom455',name:'Custom 455 (S45500)',group:'נירוסטה מרטנסיטית מוקשית בהזדקנות',color:'#1a7f37',props:{RM:'1413–1585 MPa (H1000/H900)',Rp0:'1344–1516 MPa',HRC:'45–48',E:'200 GPa',A:'10–12%',ρ:'7.76'},
mach:'טובה במצב A — כמו פלדות מרייג׳ינג',weld:'טובה — בלי חימום מוקדם',
equiv:{UNS:"S45500",AMS:"5617 · 5860",ASTM:"A564 · A693"},stds:'AMS 5617 / AMS 5860 / ASTM A564 / ASTM A693',forms:'מוט · חוט · רצועה · פח',makers:'Carpenter · Ulbrich',
det:'<b>הרכב:</b> 11–12.5%Cr · ‏7.5–9.5%Ni · ‏1.5–2.5%Cu · ‏0.8–1.4%Ti · ‏Nb<br><b>שימוש:</b> חלקים בחוזק גבוה מאוד עם עמידות בקורוזיה, קפיצים עמידים בקורוזיה, מכשור רפואי.<br><b>יתרון:</b> הזדקנות בשלב אחד (4 שעות) מגיעה לכניעה של 1,500 MPa, והחומר רך ונוח לעיבוד לפני ההזדקנות.<br><b>⚠️</b> בהזדקנות בטמפ׳ נמוכה העמידות לסדיקת קורוזיה-מתח נמוכה יותר.'},
{id:'nitralloy135m',name:'Nitralloy 135M (פלדת ניטרוד)',group:'פלדת Cr-Mo-Al לניטרוד',color:'#ffa657',props:{RM:'≥772 MPa (QT)',Rp0:'≥621 MPa',HB:'241–285',A:'≥16%','שכבה':'מעל 65 HRC'},
mach:'טובה במצב QT',weld:'לא מקובל',
equiv:{UNS:"K24065",AMS:"6470 · 6471 · 6472"},stds:'AMS 6470 / AMS 6471 / AMS 6472 / AMS 2301',forms:'מוט · חישולים · צינור',makers:'Carpenter · UPMET · Titanium Industries',
det:'<b>הרכב:</b> 0.38–0.43%C · ‏1.4–1.8%Cr · ‏0.3–0.4%Mo · ‏0.95–1.3%Al<br><b>שימוש:</b> גלי ארכובה, ברגים, גלגלי שיניים ופיניונים בתעופה.<br><b>יתרון:</b> האלומיניום נותן אחרי ניטרוד שכבה קשה מאוד (מעל 65 HRC), והליבה שומרת על חוזק.<br><b>⚠️</b> השכבה הלבנה בפני השטח שבירה; מסירים או מגבילים אותה בחלקים בעומס.'},
{id:'stavax_esr',name:'Stavax ESR (פלדת תבניות 420)',group:'פלדת תבניות נירוסטה ESR',color:'#d29922',props:{RM:'1420–1780 MPa (45–50 HRC)',Rp0:'1280–1360 MPa',HRC:'45–52',E:'200 GPa',ρ:'7.8',k:'16 W/m·K'},
mach:'טובה במצב מחושל רך (~190 HB)',weld:'TIG — חימום 200–250 °C',
equiv:{AISI:"420 modified",'מסחרי':"Uddeholm Stavax ESR"},stds:'AISI 420 modified',forms:'בלוקים · מוטות · לוחות',makers:'Uddeholm (voestalpine) · ASSAB',
det:'<b>הרכב:</b> 0.38%C · ‏13.6%Cr · ‏0.9%Si · ‏0.5%Mn · ‏0.3%V<br><b>שימוש:</b> תבניות לפלסטיק קורוזיבי (PVC, אצטטים), חומרים ממולאים, ריצות ארוכות, חלקים אופטיים ומכלים רפואיים.<br><b>יתרון:</b> ליטוש מצוין (התכה מחדש ESR) ועמידות טובה בקורוזיה, בקשיות 45–52 HRC.<br><b>טיפול:</b> הקשיה מ-1,020–1,030 °C וחיסום כפול, לפחות ב-250 °C.'},
{id:'inconel617',name:'Inconel 617 (N06617)',group:'סגסוגת ניקל-כרום-קובלט-מוליבדן לחום',color:'#d29922',props:{RM:'734–769 MPa',Rp0:'318–351 MPa',HB:'172–193',E:'211 GPa',A:'56–62%',ρ:'8.36'},
mach:'קשה — כמו סגסוגות ניקל',weld:'מצוינת — מילוי 617',
equiv:{UNS:"N06617",'W.Nr':"2.4663",ASTM:"B166 · B168"},stds:'ASTM B166 / B168 · ASME Code Cases 1956, 1982',forms:'מוט · לוח · פח · צינור · חוט',makers:'Special Metals · VDM',
det:'<b>הרכב:</b> Ni ‏≥44.5% · ‏20–24%Cr · ‏10–15%Co · ‏8–10%Mo · ‏0.8–1.5%Al<br><b>שימוש:</b> צינורות ותאי בעירה בטורבינות גז, תחנות כוח, תמיכות לרשתות זרז בחומצה חנקתית.<br><b>יתרון:</b> חוזק זחילה גבוה מאוד גם מעל 980 °C, ושכבת תחמוצת מגינה שנשמרת במחזורי חום עד 1,150 °C.<br><b>טיפול:</b> חישול התכה ב-1,175 °C וקירור מהיר.'},
{id:'haynes188',name:'Haynes 188 (R30188)',group:'סגסוגת קובלט-ניקל-כרום-וולפרם לחום',color:'#c0c0ff',props:{RM:'982 MPa',Rp0:'483 MPa',HRB:'98',E:'232 GPa',A:'51%',ρ:'8.98'},
mach:'קשה — מתקשה מהר בעיבוד',weld:'טובה — TIG, ‏MIG, ‏EB',
equiv:{UNS:"R30188",AMS:"5608 · 5772"},stds:'AMS 5608 / AMS 5772 · MMPDS',forms:'פח · לוח · רצועה · מוט · חישולים',makers:'Haynes International',
det:'<b>הרכב:</b> Co יתרה · ‏22%Ni · ‏22%Cr · ‏14%W · ‏0.03%La<br><b>שימוש:</b> תאי בעירה, מעברים ורכיבי מבער אחורי במנועי סילון.<br><b>יתרון:</b> שימוש רציף עד 1,095 °C בחמצון, ועמידות טובה מאוד בגפרור גזי.<br><b>⚠️</b> בחשיפה ארוכה ב-650 °C נוצרת פאזת Laves והקשיחות יורדת.'},
{id:'ti811',name:'Ti-8Al-1Mo-1V (Ti-811)',group:'טיטניום כמעט-אלפא לחום',color:'#80bfff',props:{RM:'896 MPa',Rp0:'827 MPa',E:'131 GPa',A:'10%',ρ:'4.37',k:'6.0 W/m·K'},
mach:'קשה — כמו סגסוגות טיטניום',weld:'טובה',
equiv:{UNS:"R54810",AMS:"4915 · 4916"},stds:'AMS 4915 / AMS 4916',forms:'פח · לוח · מוט · חישולים',makers:'TIMET · ATI',
det:'<b>הרכב:</b> 7.35–8.3%Al · ‏0.75–1.25%Mo · ‏0.75–1.25%V<br><b>שימוש:</b> להבים ודיסקות מחושלים במדחסי מנועי סילון.<br><b>יתרון:</b> עמידות טובה בזחילה עד 450 °C, צפיפות 4.37 ומודול 131 GPa — נמוכה ומודול גבוה יותר מ-Ti-6Al-4V.<br><b>ריתוך:</b> טוב, לפי TIMET.'},
{id:'al2050',name:'Al 2050-T84 (Al-Li)',group:'אלומיניום-ליתיום ללוח עבה',color:'#58a6ff',props:{RM:'≥490–503 MPa',Rp0:'≥455–476 MPa',E:'76.5 GPa',A:'≥4–8%',ρ:'2.70',KIc:'24–36 MPa√m'},
mach:'טובה — בשיטות עיבוד מהיר רגילות',weld:'לא מקובל בהיתוך — FSW',
equiv:{AMS:"4413",'מסחרי':"Constellium Airware 2050"},stds:'AMS 4413',forms:'לוח עבה 12.7–175 מ״מ',makers:'Constellium',
det:'<b>הרכב:</b> 3.2–3.9%Cu · ‏0.7–1.3%Li · ‏0.2–0.7%Ag · ‏0.2–0.6%Mg · ‏0.2–0.5%Mn · ‏Zr<br><b>שימוש:</b> חלקי מבנה בתעופה ובחלל המעובדים מלוח עבה.<br><b>יתרון:</b> לעומת 7050-T7451: צפיפות נמוכה ב-4%, קשיחות גבוהה ב-7%, חוזק גבוה ב-8% ועייפות טובה ב-25%.<br><b>מיחזור:</b> ניתן למיחזור חוזר בלי לאבד תכונות, לפי היצרן.'},
{id:'c17510',name:'C17510 נחושת-בריליום-ניקל',group:'נחושת מחוזקת במוליכות גבוהה',color:'#f59f00',props:{RM:'793–960 MPa (HT)',Rp0:'≥760 MPa',HRB:'95–102',E:'132 GPa',A:'≥10%',ρ:'8.77'},
mach:'טובה מאוד',weld:'בינונית — מתחבר היטב לנחושת',
equiv:{UNS:"C17510",'מסחרי':"Alloy 3 · B14"},stds:'ASTM B441',forms:'מוט · לוח · פח · חוט',makers:'Materion · NGK · Smiths High Performance',
det:'<b>הרכב:</b> 0.2–0.6%Be · ‏1.8–2.2%Ni · ‏Cu ‏+ תוספות ≥99.5%<br><b>שימוש:</b> מחברים וחלקי מגע חשמליים, מתגים, הדקים לחיישנים, חלקים לריתוך התנגדות ולנפט וגז.<br><b>יתרון:</b> חוזק של כ-800–960 MPa יחד עם מוליכות של 48% IACS לפחות ומוליכות חום של 251 W/m·K.<br><b>⚠️</b> מכיל בריליום: אבק וחלקיקים מהשחזה ומליטוש מסוכנים בנשימה — עובדים עם קירור ושאיבה.'},
{id:'c836',name:'C83600 פליז אדום 85-5-5-5',group:'פליז אדום מעופרת ליציקה',color:'#e8894f',props:{RM:'≥248 MPa',Rp0:'≥131 MPa',HB:'60',E:'93 GPa',A:'≥15%',ρ:'8.83'},
mach:'84% (מצוינת)',weld:'לא מומלץ — הלחמה רכה מצוינת',
equiv:{UNS:"C83600",'כינוי':"Ounce Metal · 85-5-5-5",SAE:"J461 / J462"},stds:'ASTM B505 / B271 / B62 · SAE J461 / J462',forms:'יציקות רציפות · יציקות חול · תותבים',makers:'Wieland Concast · בתי יציקה',
det:'<b>הרכב:</b> 84–86%Cu · ‏4–6%Sn · ‏4–6%Pb · ‏4–6%Zn<br><b>שימוש:</b> גופי ברזים ושסתומים, חלקי משאבות, תותבים ומסבים, אביזרי צנרת, חלקים ימיים.<br><b>יתרון:</b> יציקתיות טובה, עיבודיות מצוינת (84%) ואטימות ללחץ.<br><b>⚠️</b> מכיל כ-5% עופרת — במדינות רבות יש מגבלות לשימוש במגע עם מי שתייה.'},
{id:'ze41',name:'ZE41A-T5 מגנזיום (RZ5)',group:'מגנזיום יציקה Zn-עפרות נדירות',color:'#74c0fc',props:{RM:'218 MPa (טיפוסי)',Rp0:'148 MPa',HB:'55–70',E:'44.1 GPa',A:'4.5%',ρ:'1.84'},
mach:'טובה — זהירות משבבים דליקים',weld:'טובה — TIG עם מילוי תואם, טיפול תרמי אחרי',
equiv:{UNS:"M16410",DIN:"3.5101",'מסחרי':"Elektron RZ5"},stds:'ASTM B80 / AMS 4439 / MIL-M-46062',forms:'יציקות חול · יציקות מדויקות',makers:'Luxfer MEL Technologies',
det:'<b>הרכב:</b> Mg · ‏3.5–5.0%Zn · ‏0.8–1.7% עפרות נדירות · ‏0.4–1.0%Zr<br><b>שימוש:</b> תיבות הילוכים למסוקים, חלקי מנועי מטוסים, ציוד צבאי ומכוניות ביצועים.<br><b>יתרון:</b> יציקות אטומות ללחץ עם מעט נקבוביות, משקל סגולי 1.84, שימוש עד 150 °C.<br><b>⚠️</b> עמידות בקורוזיה נמוכה מ-Elektron 21; חובה ציפוי המרה וצבע.'},
{id:'pa66_gf30',name:'PA66 GF30 (ניילון 66 עם 30% זכוכית)',group:'פוליאמיד ממולא זכוכית',color:'#56b4e9',props:{RM:'190 MPa (יבש)',E:'10 GPa (יבש)',A:'3% (יבש)',ρ:'1.36 g/cm³',Tm:'260°C',HDT:'250°C'},
mach:'בינונית — זכוכית שוחקת',weld:'אולטרסוני / ויברציה',
equiv:{ISO:"PA66-GF30",'מסחרי':"BASF Ultramid A3EG6"},stds:'ISO 527 / ISO 179 / ISO 75 · UL 94 HB',forms:'גרגרים להזרקה',makers:'BASF · DuPont · Celanese · Ascend',
det:'<b>הרכב:</b> PA66 עם 30% סיבי זכוכית<br><b>שימוש:</b> חלקים מבניים בהזרקה, בתים, תושבות ומחברים.<br><b>יתרון:</b> חוזק של 190 MPa ומודול של 10 GPa (יבש), ו-HDT של 250 °C — פי 2 עד 3 מ-PA66 לא ממולא.<br><b>⚠️</b> סופג לחות: במצב ממוזג החוזק יורד ל-130 MPa והמודול ל-7.2 GPa.'},
{id:'pps_gf40',name:'PPS GF40 (Ryton R-4)',group:'פוליפנילן סולפיד עם 40% זכוכית',color:'#2ea44f',props:{RM:'83 MPa (פרופילים)',E:'6.9 GPa',A:'5%',ρ:'1.66 g/cm³',Tm:'282°C',HDT:'265°C'},
mach:'בינונית — זכוכית שוחקת, שביר',weld:'אולטרסוני',
equiv:{'מסחרי':"Ryton R-4",ISO:"PPS-GF40"},stds:'ASTM D638 / D790 / D695 / D648',forms:'גרגרים להזרקה · מוט · לוח',makers:'Solvay (Syensqo) · Drake Plastics',
det:'<b>הרכב:</b> PPS עם 40% סיבי זכוכית<br><b>שימוש:</b> חלקים לקידוח נפט וגז, חלקי מדחסים, מבודדים בחום גבוה.<br><b>יתרון:</b> אדישות כימית רחבה, ספיגת מים כמעט אפסית (0.1% ברוויה) ו-HDT ‏265 °C.<br><b>⚠️</b> משיכות נמוכה — מעגלים את כל הפינות בתכנון.'},
{id:'nylatron_gsm',name:'Nylatron GSM (ניילון 6 יצוק עם MoS₂)',group:'ניילון 6 יצוק עם מוליבדן דיסולפיד',color:'#f59f00',props:{RM:'75.8 MPa',E:'2.76 GPa',A:'30%',ρ:'1.16 g/cm³',Tmax:'93°C רציף',HDT:'93°C'},
mach:'טובה מאוד',weld:'לא מקובל',
equiv:{'מסחרי':"Mitsubishi Chemical Nylatron GSM",'סוג':"PA6 יצוק + MoS₂"},stds:'ASTM D638 / D790 / D695',forms:'מוט · לוח · צינור · יציקות גדולות',makers:'Mitsubishi Chemical Advanced Materials',
det:'<b>הרכב:</b> ניילון 6 יצוק עם מוליבדן דיסולפיד (MoS₂)<br><b>שימוש:</b> גלגלי שיניים, גלגלות, תותבים, משטחי החלקה ובלאי.<br><b>יתרון:</b> מקדם חיכוך 0.20 מול פלדה ועמידות בבלאי טובה יותר מניילון רגיל, בחלקים גדולים מיציקה.<br><b>⚠️</b> סופג מים (7% ברוויה) — המידות משתנות; ושימוש רציף עד 93 °C בלבד.'},
{id:'germanium',name:'גרמניום (Ge) לאופטיקה IR',group:'חומר אופטי לאינפרא-אדום',color:'#8957e5',props:{n:'4.0 (ב-10 µm)','שקיפות':'2–14 µm',HK:'780',E:'103 GPa',ρ:'5.32',k:'60 W/m·K'},
mach:'חריטת יהלום, השחזה וליטוש',weld:'לא ניתן',
equiv:{'סוג':"גרמניום חד-גבישי או רב-גבישי, n-type"},stds:'דרגות התנגדות 5–40 Ω·cm ‏(n-type)',forms:'גלמי עדשות · גלמי חלונות · צורות מיוחדות',makers:'Umicore · Goodfellow',
det:'<b>חומר:</b> גרמניום חד-גבישי או רב-גבישי, n-type<br><b>שימוש:</b> עדשות וחלונות במצלמות תרמיות לא מקוררות ב-8–12 µm, ומעבר ל-3–5 µm.<br><b>יתרון:</b> מקדם שבירה 4.0 — עדשת גרמניום אחת יכולה להחליף שתיים מ-ZnSe; מתעבד היטב, כולל אספרות בחריטת יהלום.<br><b>⚠️</b> השקיפות יורדת כשהחומר מתחמם (מסביבות 70–100 °C), ומקדם השבירה משתנה עם הטמפ׳ — המוקד זז.'},
{id:'m50',name:'M50 (פלדת מסבים לחום גבוה)',group:'פלדת מסבים לטמפרטורה גבוהה',color:'#d29922',props:{HRC:'62–64 (מוקשה)',HB:'≤229 (מחושל)',E:'203 GPa',ρ:'7.97',Tmax:'≈371°C'},
mach:'65% מ-1095 (מחושל)',weld:'לא מומלץ',
equiv:{UNS:"K88165",DIN:"1.3551",AMS:"6490 · 6491"},stds:'AMS 6490 / AMS 6491 (VIM-VAR) · ASTM A600',forms:'מוט · חישולים · טבעות',makers:'Carpenter · Righton Blackburns · Smiths',
det:'<b>הרכב:</b> 0.80–0.85%C · ‏4.0–4.25%Cr · ‏4.0–4.5%Mo · ‏0.9–1.1%V<br><b>שימוש:</b> מסבים של מנועי סילון וטורבינות גז, מסבי רוטור של מסוקים ומנועי מרוץ.<br><b>יתרון:</b> שומרת על קשיות 62–64 HRC בחום — עבודה עד כ-371 °C.<br><b>⚠️</b> 4% כרום בלבד: לא נירוסטה, צריכה שימון והגנה מקורוזיה.'},
{id:'hadfield',name:'פלדת Hadfield (פלדת מנגן)',group:'פלדה אוסטניטית שמתקשה במכה',color:'#6c757d',props:{RM:'965 MPa',Rp0:'345–415 MPa',HB:'190 → כ-500 אחרי מכה',A:'50%'},
mach:'קשה מאוד — מתקשה מתחת לכלי',weld:'אפשרי בחום נמוך',
equiv:{ASTM:"A128 (Grade A)",'מבנה':"אוסטניטי"},stds:'ASTM A128/A128M (יציקות)',forms:'יציקות',makers:'בתי יציקה לחלקי שחיקה',
det:'<b>הרכב (Grade A):</b> 1.05–1.35%C · ‏11% Mn לפחות<br><b>שימוש:</b> צמתי מסילות רכבת, חוליות זחל ופטישי ריסוק.<br><b>יתרון:</b> מתקשה תחת מכה מכ-190 HB לכ-500 HB בפני השטח, והליבה נשארת קשיחה (התארכות 50%).<br><b>⚠️</b> בשחיקה בלי מכה היא לא מתקשה, ונשחקת כמו פלדה רכה.'},
{id:'alloy20',name:'Alloy 20 (סגסוגת 20Cb-3)',group:'ניקל-ברזל-כרום לחומצה גופרתית',color:'#c0c0ff',props:{RM:'≥552 MPa (מחושל)',Rp0:'≥241 MPa',HB:'≤217',E:'193 GPa',A:'≥30%',ρ:'8.08'},
mach:'כמו נירוסטה אוסטניטית — מתקשה בעיבוד',weld:'טובה — מילויי ניקל (625 · ‏622)',
equiv:{UNS:"N08020",EN:"2.4660",'מסחרי':"Carpenter 20Cb-3 · Incoloy 020"},stds:'ASTM B463 / B464 / B473 / B366 · ASTM A240',forms:'לוח · פח · מוט · צינור · אביזרים',makers:'Rolled Alloys · Special Metals · Carpenter · VDM',
det:'<b>הרכב:</b> 32.5–35%Ni · ‏19–21%Cr · ‏2–3%Mo · ‏3–4%Cu · Nb לייצוב<br><b>שימוש:</b> מיכלי כבישה בחומצה גופרתית, מחליפי חום, עמודי זיקוק וציוד תהליך כימי.<br><b>יתרון:</b> פותחה במיוחד לחומצה גופרתית חמה; ב-33% ניקל יש לה חסינות מעשית לסדיקת מאמץ בכלורידים.<br><b>⚠️</b> מיוצבת בניוביום — עמידה לקורוזיה בין-גרעינית גם במצב מרותך.'},
{id:'alloy42',name:'Alloy 42 (ברזל-ניקל 42%)',group:'סגסוגת התפשטות מבוקרת',color:'#8957e5',props:{RM:'490–517 MPa (מחושל)',Rp0:'248–276 MPa',E:'148 GPa',ρ:'8.12',CTE:'4.0–5.3 ppm/K',Tc:'380°C'},
mach:'בדומה ל-Invar 36',weld:'טובה',
equiv:{UNS:"K94100",EN:"1.3917",ASTM:"F30"},stds:'ASTM F30 / B753 · DIN 17744',forms:'רצועה · פח · מוט · חוט',makers:'NeoNickel · Ulbrich · HPM',
det:'<b>הרכב:</b> כ-41–42%Ni · ‏Fe יתרה<br><b>שימוש:</b> אטמי זכוכית-מתכת וקרמיקה-מתכת, מסגרות הדקים (lead frames) למוליכים-למחצה, ומתגי טמפ׳ דו-מתכתיים.<br><b>יתרון:</b> התפשטות נמוכה (כ-4–5 ppm/K) עד כ-300 °C, שמתאימה לזכוכיות ולקרמיקות.<br><b>⚠️</b> מעל נקודת הפיתול (343 °C) ההתפשטות עולה מהר.'},
{id:'inconel601',name:'Inconel 601',group:'ניקל-כרום-אלומיניום לחמצון בחום',color:'#c0c0ff',props:{RM:'741 MPa (מוט מחושל)',Rp0:'290 MPa',A:'47%',E:'206.5 GPa',ρ:'8.11',Tmax:'1200°C (חמצון)'},
mach:'כמו סגסוגות ניקל — מתקשה בעיבוד',weld:'טובה — ERNiCrFe-11',
equiv:{UNS:"N06601",EN:"2.4851"},stds:'ASTM B166 / B167 / B168',forms:'לוח · פח · רצועה · מוט · צינור · חוט',makers:'Special Metals · VDM',
det:'<b>הרכב:</b> 58–63%Ni · ‏21–25%Cr · ‏1.0–1.7%Al · ‏Fe יתרה<br><b>שימוש:</b> ציוד לטיפול תרמי, צינורות קרינה, מופלים ורטורטות בתנורים, וצינורות הגנה לתרמוקפלים.<br><b>יתרון:</b> עמידות בחמצון עד 1,200 °C; האלומיניום עוזר לשכבת התחמוצת להיצמד גם בחימום וקירור חוזרים.<br><b>⚠️</b> החוזק בחום נמוך מזה של סגסוגות מוקשות בהזדקנות — הוא נבחר בגלל עמידות בחמצון.'},
{id:'ti662',name:'Ti-6Al-6V-2Sn (טיטניום 662)',group:'טיטניום אלפא-בטא בחוזק גבוה',color:'#80bfff',props:{RM:'1050–1280 MPa (מחושל/STA)',Rp0:'980–1210 MPa',A:'10–14%',E:'110.3 GPa',ρ:'4.54',Tmax:'315°C'},
mach:'כמו Ti-6Al-4V',weld:'בדרך כלל לא מומלץ',
equiv:{UNS:"R56620",AMS:"4971 · 4978"},stds:'AMS 4971 / AMS 4978',forms:'מוט · חישולים',makers:'ATI · Aerospace Metals',
det:'<b>הרכב:</b> 6%Al · ‏6%V · ‏2%Sn ותוספות קטנות של Fe ו-Cu<br><b>שימוש:</b> חלקי מבנה של מטוסים, חלקי מנועי סילון, גופי מנועי רקטה ותחמושת.<br><b>יתרון:</b> חזקה יותר מ-Ti-6Al-4V: עד 1,280 MPa אחרי STA.<br><b>⚠️</b> אחרי STA קשיחות השבר יורדת ל-24 MPa√m ‏(60 במצב מחושל), וריתוך בדרך כלל לא מומלץ.'},
{id:'al2519',name:'Al 2519-T87 (אלומיניום לשריון)',group:'אלומיניום Cu לשריון מרותך',color:'#f59f00',props:{RM:'470–485 MPa',Rp0:'415–440 MPa',A:'12–16%',ρ:'2.82'},
mach:'טובה',weld:'טובה — ER2319',
equiv:{MIL:"MIL-DTL-46192"},stds:'MIL-DTL-46192 (לוחות שריון 12.7–102 מ״מ)',forms:'לוחות',makers:'יצרני לוחות שריון מאלומיניום',
det:'<b>הרכב:</b> 5.3–6.4%Cu עם Mn, ‏Mg, ‏Ti, ‏V ו-Zr<br><b>שימוש:</b> שריון מרותך לרכבים קרביים ולכלי טיס, כולל רכב תקיפה אמפיבי (AAAV).<br><b>יתרון:</b> שריון אלומיניום מרותך עם ביצועים בליסטיים כמו של 7039.<br><b>⚠️</b> המקורות חלוקים לגבי סדיקת מאמץ-קורוזיה; Light Metal Age מתאר עמידות גרועה מאוד בגלל הנחושת הגבוהה.'},
{id:'c18000',name:'C18000 (נחושת ניקל-צורן-כרום)',group:'נחושת מוקשית בהזדקנות, בלי בריליום',color:'#f59f00',props:{RM:'620–862 MPa',Rp0:'483–793 MPa',A:'8–25%',IACS:'≥45%'},
mach:'טובה',weld:'לא לריתוך היתוך — מאבד הזדקנות',
equiv:{UNS:"C18000",RWMA:"Class 3"},stds:'RWMA Class 3',forms:'מוט · לוח · חישולים',makers:'CMW',
det:'<b>הרכב:</b> 1.8–3.0%Ni · ‏0.4–0.8%Si · ‏0.1–0.8%Cr · ‏Cu יתרה<br><b>שימוש:</b> אלקטרודות וגלגלים לריתוך התנגדות של נירוסטה, Inconel ו-Monel, וחלקי תבניות.<br><b>יתרון:</b> חלופה בלי בריליום ל-C17500 ול-C17510 בדרגת RWMA Class 3.<br><b>⚠️</b> מוליכות לפחות 45% IACS — נמוכה מנחושת טהורה ומ-CuCrZr.'},
{id:'sgi_65_45_12',name:'ברזל כדורי 65-45-12',group:'ברזל כדורי (SG)',color:'#8b949e',props:{RM:'≥448 MPa',Rp0:'≥310 MPa',HB:'156-217',E:'≈170 GPa',A:'≥12%',ρ:'7.10'},
mach:'טובה מאוד — מטריצה פריטית',weld:'קשה — חימום מקדים, מוט ניקל',
equiv:{ASTM:"A536 65-45-12",EN:"EN-GJS-450-10",UNS:"F33100",SAE:"J434 D4512"},stds:'ASTM A536 · SAE J434 (D4512)',forms:'יציקות · מוטות יצוקים ברציפות',makers:'Dura-Bar · בתי יציקה',
det:'<b>מבנה:</b> גרפיט כדורי במטריצה פריטית עם מעט פרליט<br><b>שימוש:</b> צירים, מכסי מסבים, גלגלי שיניים, גלגלי שרשרת, צמדים ותותבים.<br><b>יתרון:</b> חוזק בערך כמו פלדה 1020 מגולגלת, התארכות 12%, ועיבודיות מהטובות בחומרים ברזליים.<br><b>⚠️</b> ריתוך קשה — כמו ביציקות ברזל אחרות.'},
{id:'peek_hpv',name:'PEEK HPV (דרגת מסבים)',group:'PEEK עם סיבי פחמן, PTFE וגרפיט',color:'#f59f00',props:{RM:'76 MPa',E:'5.9 GPa',A:'2%',ρ:'1.44 g/cm³',Tmax:'250°C',HDT:'195°C'},
mach:'טובה — סיבי הפחמן שוחקים כלים',weld:'—',
equiv:{'מסחרי':"Ketron HPV PEEK"},stds:'ASTM D638 / D790 / D648',forms:'מוט · לוח · צינור',makers:'Mitsubishi Chemical Advanced Materials · Boedeker · Interstate Plastics',
det:'<b>הרכב:</b> PEEK עם סיבי פחמן, PTFE וגרפיט<br><b>שימוש:</b> מסבים, תותבים ודסקיות לחץ שעובדים בחום ובלי שימון.<br><b>יתרון:</b> מקדם חיכוך 0.21 (יבש מול פלדה) ו-PV גבולי של 1.2 MPa·m/s, עד 250 °C ברציפות.<br><b>⚠️</b> התארכות 2% בלבד — שביר יותר מ-PEEK לא ממולא.'},
{id:'delrin_af',name:'Delrin AF (אצטל עם PTFE)',group:'אצטל הומופולימר עם סיבי PTFE',color:'#f59f00',props:{RM:'42.7 MPa',E:'2.48 GPa',A:'10%',ρ:'1.54 g/cm³',Tmax:'82°C',HDT:'118°C'},
mach:'מצוינת',weld:'—',
equiv:{'מסחרי':"Delrin 100AF · Delrin AF Blend",'מקבילים':"Acetron AF Blend · TECAFORM AD AF"},stds:'ASTM D638 / D790 / D648',forms:'מוט · לוח',makers:'Mitsubishi Chemical Advanced Materials · Ensinger · Professional Plastics',
det:'<b>הרכב:</b> אצטל הומופולימר (Delrin) עם סיבי PTFE — ‏20% ב-100AF, ‏13% ב-AF Blend<br><b>שימוש:</b> מסבים, תותבים, פסי החלקה וחלקים נעים שצריכים חיכוך נמוך.<br><b>יתרון:</b> מקדם חיכוך 0.15 (דינמי, יבש מול פלדה) ובלאי נמוך, עם העיבודיות של אצטל.<br><b>⚠️</b> חוזק נמוך מאצטל רגיל (42.7 לעומת כ-70 MPa) ושימוש רציף עד 82 °C בלבד.'},
{id:'cpvc',name:'CPVC (פוליוויניל כלוריד מוכלר)',group:'פולימר כללי עמיד בחום ובכימיקלים',color:'#bc8cff',props:{RM:'42–50 MPa',E:'1.8–2.7 GPa',A:'12%',ρ:'1.47–1.56 g/cm³',Tmax:'93°C',HDT:'90°C'},
mach:'בינונית',weld:'ריתוך באוויר חם',
equiv:{ASTM:"D1784 (Corzan: 24446)",'מסחרי':"Corzan"},stds:'ASTM D1784 · UL 94 V-0',forms:'לוח · מוט · צינור',makers:'Lubrizol (Corzan) · Plaskolite Vycom · Mitsubishi Chemical Advanced Materials',
det:'<b>חומר:</b> PVC שעבר הכלרה נוספת<br><b>שימוש:</b> מיכלי ציפוי ופשיטה, סקרבּרים, תעלות ומנדפים, טיפול בשפכים וארונות חשמל.<br><b>יתרון:</b> עמידות כימית של PVC עם טמפ׳ שימוש גבוהה יותר (עד כ-93 °C) ועמידות גבוהה באש (LOI ‏58–62%).<br><b>⚠️</b> התפשטות תרמית גבוהה (כ-68 µm/m·K) — צריך לתכנן לה בתעלות ובמיכלים.'},
{id:'znse',name:'אבץ סלניד (ZnSe) לאופטיקה IR',group:'חומר אופטי לאינפרא-אדום',color:'#8957e5',props:{n:'2.40 (ב-10.6 µm)','שקיפות':'0.6–21 µm',HK:'120',E:'67.2 GPa',ρ:'5.27',k:'18 W/m·K'},
mach:'השחזה, ליטוש וחריטת יהלום — רך ונשרט בקלות',weld:'לא ניתן',
equiv:{'סוג':"ZnSe רב-גבישי, מגודל מאדי אבץ ו-H₂Se"},stds:'ZnSe בשיטת CVD · אופטיקה ללייזר CO₂ ב-10.6 µm',forms:'חלונות · עדשות · מנסרות ATR',makers:'Crystran · Coherent · Tydex',
det:'<b>חומר:</b> אבץ סלניד רב-גבישי, מגודל מאדי אבץ וגז H₂Se<br><b>שימוש:</b> אופטיקה ללייזר CO₂ ב-10.6 µm, חלונות ועדשות IR ומנסרות ATR לספקטרוסקופיה.<br><b>יתרון:</b> שקוף מ-0.6 עד 21 µm — גם לאור אדום נראה וגם ל-IR ארוך, עם בליעה נמוכה ב-10.6 µm.<br><b>⚠️</b> רך (Knoop 120) ונשרט בקלות; לא משתמשים מעל 250 °C באוויר.'},
{id:'si_ir',name:'צורן (Si) לאופטיקה IR',group:'חומר אופטי לאינפרא-אדום',color:'#8957e5',props:{n:'3.42 (ב-5 µm)','שקיפות':'1.2–15 µm',HK:'1150',E:'131 GPa',ρ:'2.33',k:'163 W/m·K'},
mach:'השחזה וליטוש — קשה ושביר',weld:'לא ניתן',
equiv:{'סוג':"צורן חד-גבישי, גידול CZ או FZ"},stds:'CZ (Czochralski) · FZ (Float Zone)',forms:'חלונות · עדשות · מצעים לפילטרים',makers:'Crystran · Edmund Optics',
det:'<b>חומר:</b> צורן חד-גבישי בגידול CZ או FZ<br><b>שימוש:</b> חלונות ועדשות ל-IR בינוני (3–5 µm) ומצעים לפילטרים אופטיים.<br><b>יתרון:</b> קל (2.33 g/cm³), קשה (Knoop 1150), מוליך חום מצוין (163 W/m·K) ומתפשט מעט.<br><b>⚠️</b> בצורן CZ יש פס בליעה של חמצן ב-9 µm — לא מתאים ל-8–12 µm.'},
{id:'fvmq',name:'FVMQ (פלואורו-סיליקון)',group:'אלסטומר',color:'#2f9e44',props:{RM:'≈6.2 MPa',E:'—',A:'≈170%',ρ:'1.53',Tmax:'177–204°C',Tmin:'−59 עד ‎−73°C'},
mach:'יציקה בתבנית',weld:'—',
equiv:{ASTM:"D1418: FVMQ / D2000: FK",AMS:"R-25988"},stds:'ASTM D1418 (FVMQ) · ASTM D2000 / SAE J200 (FK) · AMS-R-25988',forms:'טבעות O · אטמים יצוקים',makers:'Shin-Etsu · Wacker · Dow · Momentive',
det:'<b>חומר:</b> סיליקון עם קבוצות טריפלואורופרופיל<br><b>שימוש:</b> אטמים במערכות דלק של מטוסים ובמערכות פליטת אדי דלק ברכב.<br><b>יתרון:</b> עמידות בדלקים ובשמנים, עם טווח הטמפ׳ הרחב של סיליקון — מכ-‎−59 °C ועד 177–204 °C לפי התרכובת.<br><b>⚠️</b> חוזק נמוך, עמידות גרועה בשחיקה וחיכוך גבוה — בעיקר לאטמים סטטיים. לא לנוזלי בלמים, להידרזין ולקטונים.'},
{id:'d6ac',name:'D6AC (פלדה בחוזק גבוה במיוחד)',group:'פלדת Cr-Ni-Mo-V בחוזק גבוה במיוחד',color:'#ffa657',props:{RM:'1572–1931 MPa (לפי הרפיה)',Rp0:'1345–1724 MPa',HRC:'46–53',A:'7%',E:'190–210 GPa'},
mach:'לפני הקשיה — כמו 4340',weld:'טובה — גם בחתכים עבים',
equiv:{UNS:"K24728",AMS:"6431 · 6439"},stds:'AMS 6431 / AMS 6439 · AMS-S-8949',forms:'מוט · חישולים · לוח · צינור',makers:'Carpenter',
det:'<b>הרכב:</b> 0.42–0.48%C · כ-1.1%Cr · ‏0.6%Ni · ‏1.0%Mo · ‏0.1%V<br><b>שימוש:</b> מבנה המטוס F-111 (מפרק סיבוב הכנף, תיבת הכנף, כני נחיתה), F-14 ו-H-53E; נבחנה לגוף מנוע הרקטה של מעבורת החלל.<br><b>יתרון:</b> חוזק עד כ-1,930 MPa עם יחס כניעה גבוה, הקשיה עמוקה וקשיחות טובה בקור.<br><b>⚠️</b> רגישה לעייפות ולסדיקת מאמץ-קורוזיה; NAVAIR ו-MIL-STD-1568D מגבילים את השימוש בה.'},
{id:'steel_12738',name:'1.2738 (פלדת תבניות P20+Ni)',group:'פלדת תבניות מוקשית מראש',color:'#d29922',props:{HB:'290–330 (מוקשית מראש)',E:'212 GPa',ρ:'7.81',k:'35.2 W/m·K'},
mach:'טובה',weld:'אפשרי — לתיקוני תבנית',
equiv:{EN:"40CrMnNiMo8-6-4",'שמות':"P20+Ni · BÖHLER M238"},stds:'EN ISO 4957',forms:'לוחות · בלוקים · מוטות',makers:'voestalpine BÖHLER · Meusburger · Industeel',
det:'<b>הרכב:</b> 0.38%C · ‏1.5%Mn · ‏2.0%Cr · ‏1.1%Ni · ‏0.2%Mo<br><b>שימוש:</b> תבניות הזרקה לפלסטיק, לוחות וחלקים סטנדרטיים לתבניות, מחזיקי כלים ורכיבי מכונות.<br><b>יתרון:</b> מסופקת מוקשית ל-290–330 HB; הניקל שומר על חוזק אחיד גם בבלוקים בעובי עד 600 מ״מ.<br><b>⚠️</b> לא עמידה בקורוזיה; לחומרים קורוזיביים בוחרים פלדת תבניות אל-חלד.'},
{id:'music_wire',name:'חוט פסנתר (Music Wire)',group:'חוט קפיצים מפלדת פחמן גבוה',color:'#ffa657',props:{RM:'1586–3344 MPa (לפי קוטר)',E:'207 GPa',G:'79 GPa',ρ:'7.8',Tmax:'121°C'},
mach:'—',weld:'לא מרתכים',
equiv:{UNS:"K08500",JIS:"SWP-A",AMS:"5112"},stds:'ASTM A228/A228M · AMS 5112',forms:'חוט 0.13–7.19 מ״מ',makers:'Gibbs Wire · יצרני חוט קפיצים',
det:'<b>הרכב:</b> 0.70–1.00%C · ‏0.20–0.60%Mn · ‏0.10–0.30%Si<br><b>שימוש:</b> קפיצים קטנים — לחיצה, משיכה ופיתול.<br><b>יתרון:</b> חוזק מתיחה מהגבוהים בחוטי קפיצים — עד כ-3,340 MPa בקוטר 0.1 מ״מ — ועמידות טובה בעייפות.<br><b>⚠️</b> לא מומלץ מתחת ל-‎−18 °C ומעל 121 °C; לא עמיד בקורוזיה.'},
{id:'ss316lvm',name:'316LVM (נירוסטה לשתלים רפואיים)',group:'נירוסטה אוסטניטית מותכת בוואקום לשתלים',color:'#3fb950',props:{RM:'586–1241 MPa (מחושל → מעובד בקור)',Rp0:'248–945 MPa',A:'13–57%',E:'200 GPa',ρ:'8.0'},
mach:'כמו 316L',weld:'טובה',
equiv:{UNS:"S31673",ASTM:"F138",DIN:"X2CrNiMo18-15-3"},stds:'ASTM F138',forms:'מוט · חוט · צינור · פרופילים',makers:'Alleima · Upmet · Fort Wayne Metals',
det:'<b>הרכב:</b> 17–19%Cr · ‏13–15%Ni · ‏2.25–3.0%Mo · ‏C עד 0.03<br><b>שימוש:</b> שתלים — ברגי עצם, פלטות, מסמרים תוך-לשדיים, מערכות עמוד שדרה — וגם חוטי הובלה, סטנטים ומכשירים כירורגיים.<br><b>יתרון:</b> מותכת מחדש בוואקום — ניקיון גבוה ומעט פריט; עמידות בבורות ובסדקים בזכות המוליבדן הגבוה.<br><b>⚠️</b> החוזק תלוי בעיבוד בקור: 586 MPa במצב מחושל ועד 1,241 MPa ב-80% עיבוד.'},
{id:'inconel713c',name:'Inconel 713C (סגסוגת-על יצוקה)',group:'סגסוגת-על ניקל ליציקה מדויקת',color:'#d29922',props:{RM:'848 MPa (יצוק, 21 °C)',Rp0:'731 MPa',A:'7.9%',E:'185–205 GPa',k:'11 W/m·K',Tmax:'≈980°C'},
mach:'קשה מאוד',weld:'לא ניתנת לריתוך במובן הרגיל',
equiv:{UNS:"N07713",AMS:"5391"},stds:'AMS 5391 (יציקות מדויקות)',forms:'יציקות מדויקות',makers:'בתי יציקה לסגסוגות-על',
det:'<b>הרכב:</b> 12–14%Cr · ‏3.8–5.2%Mo · ‏5.5–6.5%Al · ‏1.8–2.8%(Nb+Ta) · ‏0.5–1.0%Ti · ‏Ni יתרה<br><b>שימוש:</b> גלגלי טורבו (הצד החם), להבים וכנפיים מכוונות בשלב הראשון של מנועי סילון, וכנפיים מכוונות בטורבינות תעשייתיות.<br><b>יתרון:</b> חוזק גבוה עד כ-980 °C, ומשמשת יצוקה — בלי טיפול תרמי.<br><b>⚠️</b> עיבוד שבבי קשה מאוד וריתוך כמעט בלתי אפשרי.'},
{id:'tial4822',name:'טיטניום-אלומיניד גמא (Ti-48Al-2Cr-2Nb)',group:'תרכובת בין-מתכתית קלה לחום',color:'#80bfff',props:{RM:'422 MPa (יצוק)',Rp0:'326 MPa',A:'1.7%',ρ:'≈3.8–4.0',Tmax:'>600°C'},
mach:'קשה — שביר מאוד',weld:'—',
equiv:{'שם':"48-2-2 (GE)",'סוג':"γ-TiAl"},stds:'מפרטי יצרני מנועים',forms:'יציקות · חלקים בייצור תוסף',makers:'Precision Castparts · Avio',
det:'<b>הרכב (אטומי %):</b> 48%Al · ‏2%Cr · ‏2%Nb · ‏Ti יתרה<br><b>שימוש:</b> להבי טורבינת הלחץ הנמוך במנוע GEnx ‏(Boeing 787 ו-747-8), מ-2011.<br><b>יתרון:</b> צפיפות כ-4 g/cm³ — כמחצית מסגסוגות ניקל — עם עמידות בחמצון ובחום מעל 600 °C.<br><b>⚠️</b> משיכות נמוכה מאוד (1.7%) — רגיש לפגיעות, לחריצים ולטיפול לא זהיר.'},
{id:'al7022',name:'Al 7022-T651 (לוח Certal)',group:'לוח אלומיניום חזק לתבניות ולמתקנים',color:'#58a6ff',props:{RM:'490–555 MPa',Rp0:'400–495 MPa',HB:'165–170',E:'72 GPa',A:'6–9%',ρ:'2.76'},
mach:'מצוינת (1 מ-6)',weld:'לא בהיתוך — רק התנגדות',
equiv:{EN:"EN AW-7022 / AlZn5Mg3Cu",'מסחרי':"Certal"},stds:'EN 573-3 · EN 485',forms:'לוחות 8–140 מ״מ',makers:'Gleich · Wieland',
det:'<b>הרכב:</b> 4.3–5.2%Zn · ‏2.6–3.7%Mg · ‏0.5–1.0%Cu · ‏0.1–0.3%Cr<br><b>שימוש:</b> תבניות, מתקנים, רובוטים ומכונות אוטומציה, הנעה ובניית מכונות.<br><b>יתרון:</b> חוזק של 490–555 MPa עם עיבודיות וליטוש מצוינים ויציבות ממדית טובה.<br><b>⚠️</b> לא מרותך בהיתוך, ועמידות בקורוזיה ימית ואטמוספרית נמוכה; עד 90 °C לאורך זמן.'},
{id:'c17500',name:'C17500 (נחושת קובלט-בריליום)',group:'נחושת בריליום מוליכה, מוקשית בהזדקנות',color:'#f59f00',props:{RM:'690–793 MPa (TF00/TH04)',Rp0:'552–758 MPa',A:'8–18%',IACS:'45%',E:'131 GPa',ρ:'8.62'},
mach:'דירוג 40',weld:'נקודה — טובה; קשת — בינונית',
equiv:{UNS:"C17500",EN:"CW104C / CuCo2Be",RWMA:"Class 3"},stds:'ASTM B441 / B534 / B870 / B937',forms:'מוט · לוח · פח · חישולים · צינור',makers:'Materion · ספקי נחושת בריליום',
det:'<b>הרכב:</b> 2.4–2.7%Co · ‏0.4–0.7%Be · ‏Cu יתרה<br><b>שימוש:</b> קצוות לריתוך נקודה והתנגדות, תבניות לריתוך תפר, ראשי בוכנה ליציקה בלחץ, תבניות לפלסטיק ומחברים חשמליים.<br><b>יתרון:</b> חוזק של כ-700–800 MPa עם מוליכות של 45% IACS ועמידות בהתרככות בחום.<br><b>⚠️</b> מכילה בריליום — עיבוד, השחזה ושיוף לפי הנחיות בטיחות לאבק.'},
{id:'c90500',name:'C90500 (ארד בדיל, Gun Metal)',group:'ארד בדיל יצוק למסבים ולגלגלי שיניים',color:'#e8894f',props:{RM:'≥303 MPa',Rp0:'≥172 MPa',HB:'75',E:'103 GPa',A:'≥10%',ρ:'8.72'},
mach:'דירוג 30',weld:'בינונית',
equiv:{UNS:"C90500",SAE:"62",'שם':"Gun Metal"},stds:'ASTM B505 · B22 · AMS 4845',forms:'יציקות · מוטות וצינורות יצוקים ברציפות',makers:'Wieland Concast · בתי יציקה',
det:'<b>הרכב:</b> 86–89%Cu · ‏9–11%Sn · ‏1–3%Zn<br><b>שימוש:</b> מסבים ותותבים, גלגלי שיניים וגלגלי תולע, גופי משאבות, מגופים ואביזרי קיטור, טבעות איטום.<br><b>יתרון:</b> חוזק ועמידות בבלאי של ארד בדיל, עם עמידות טובה בקורוזיה ובמים.<br><b>⚠️</b> עיבודיות נמוכה יחסית (30) — בלי עופרת, השבבים לא נשברים כמו בפליז.'},
{id:'sgi_120_90_02',name:'ברזל כדורי 120-90-02',group:'ברזל כדורי (SG)',color:'#8b949e',props:{RM:'≥827 MPa',Rp0:'≥621 MPa',HB:'255-302',E:'≈170 GPa',A:'≥2%',ρ:'7.2'},
mach:'קשה יחסית — מטריצה מוקשית',weld:'לא מומלץ',
equiv:{ASTM:"A536 120-90-02",UNS:"F36200",ISO:"800-2 (בקירוב)"},stds:'ASTM A536',forms:'יציקות',makers:'בתי יציקה',
det:'<b>מצב:</b> בדרך כלל הקשיה והרפיה (או נורמליזציה והרפיה)<br><b>שימוש:</b> חלקים יצוקים בחוזק גבוה — גלגלי שיניים, צירים וחלקים לשחיקה.<br><b>יתרון:</b> הדרגה החזקה ביותר ב-ASTM A536 — 827 MPa לפחות, כמעט כמו פלדה מוקשית.<br><b>⚠️</b> התארכות 2% בלבד, ולפי התקן חוזק העייפות אחרי הקשיה למרטנזיט יכול להיות נמוך משמעותית.'},
{id:'noryl',name:'Noryl (תערובת PPE/PS)',group:'תערובת PPE ו-PS יציבה בממדים',color:'#56b4e9',props:{RM:'62–65 MPa',E:'2.41–2.53 GPa',A:'23–30%',ρ:'1.08 g/cm³',Tmax:'93–104°C',HDT:'123–127°C'},
mach:'טובה',weld:'אולטרסוני',
equiv:{'מסחרי':"Noryl 265 · Noryl 731",'כימי':"PPE + PS"},stds:'ASTM D638 / D648 · UL 94 V-1',forms:'לוח · מוט',makers:'SABIC (Noryl) · Spartech',
det:'<b>חומר:</b> תערובת של פוליפנילן-אתר (PPE) עם פוליסטירן<br><b>שימוש:</b> מארזים חשמליים, סעפות, משאבות ומגופים, חלקי מכשירים מדעיים וציוד מזון.<br><b>יתרון:</b> מהתרמופלסטים היציבים ביותר בממדים — ספיגת מים 0.07–0.10% והתפשטות נמוכה — עם בידוד חשמלי ועיכוב בעירה.<br><b>⚠️</b> רגיש לממיסים ארומטיים ולפחמימנים מוכלרים (כמו פוליסטירן).'},
{id:'ectfe',name:'ECTFE (Halar)',group:'פלואורופולימר לציפויים ולציוד כימי',color:'#56b4e9',props:{RM:'40–57 MPa',E:'1.4–2.1 GPa',A:'250–300%',ρ:'1.68 g/cm³',Tmax:'150°C',HDT:'65°C'},
mach:'כמו ניילון',weld:'ריתוך גז חם',
equiv:{'מסחרי':"Halar (Solvay)",'כימי':"אתילן-כלורוטריפלואורואתילן"},stds:'ASTM D638 · UL 94 V-0 · FM 4922 (תעלות מצופות)',forms:'לוח · צינור · אבקת ציפוי · פילם',makers:'Solvay',
det:'<b>חומר:</b> קופולימר מתחלף 1:1 של אתילן וכלורוטריפלואורואתילן<br><b>שימוש:</b> ציפויים ובטנות למערכות מים טהורים במוליכים-למחצה ובתרופות, תעלות פליטה מצופות, צנרת ומיכלים כימיים.<br><b>יתרון:</b> עמידות בחומצות ובבסיסים חזקים גם בחום, LOI מעל 52% ועמידות בהלם עד ‎−40 °C.<br><b>⚠️</b> אמינים, מתכות אלקליות מותכות ופלואור תוקפים אותו; אסטרים, ארומטים וקטונים מנפחים אותו בחום.'},
{id:'zns',name:'אבץ גופרי (ZnS) לאופטיקה IR',group:'חומר אופטי לאינפרא-אדום',color:'#8957e5',props:{n:'2.19 (ב-10.6 µm)','שקיפות':'1.0–13 µm (FLIR) · 0.37–13.5 µm (MS)',E:'74.5 GPa',ρ:'4.08',k:'16.7–27.2 W/m·K'},
mach:'השחזה וליטוש',weld:'לא ניתן',
equiv:{'דרגות':"FLIR (צהבהב) · Multispectral (שקוף)"},stds:'ZnS FLIR · ZnS Multispectral',forms:'חלונות · עדשות',makers:'Crystran · Coherent',
det:'<b>חומר:</b> אבץ גופרי רב-גבישי, מגודל מאדי אבץ וגז H₂S; דרגת Multispectral עוברת גם HIP<br><b>שימוש:</b> חלונות ועדשות ל-IR התרמי (8–14 µm), במיוחד אופטיקה קדמית קשוחה במצלמות תרמיות בסביבה קשה.<br><b>יתרון:</b> חזק וקשוח יותר מ-ZnSe; דרגת Multispectral שקופה גם לאור נראה (מ-0.37 µm).<br><b>⚠️</b> לא משתמשים מעל 250 °C באוויר; ב-300 °C החמצון משמעותי.'},
{id:'caf2',name:'סידן פלואוריד (CaF₂) לאופטיקה',group:'חומר אופטי מ-UV ועד IR',color:'#8957e5',props:{n:'1.40 (ב-5 µm)','שקיפות':'0.13–10 µm',HK:'158',E:'75.8 GPa',ρ:'3.18',k:'9.71 W/m·K'},
mach:'השחזה וליטוש — נבקע לאורך (111)',weld:'לא ניתן',
equiv:{'דרגות':"IR · UV · Excimer · VUV · Raman"},stds:'גידול Stockbarger בוואקום',forms:'חלונות · עדשות · מנסרות',makers:'Crystran · Edmund Optics · Knight Optical',
det:'<b>חומר:</b> גביש יחיד של סידן פלואוריד, מגודל בשיטת Stockbarger בוואקום<br><b>שימוש:</b> חלונות, מנסרות ועדשות לספקטרוסקופיית IR, חלונות ללייזרי UV ואקסימר, וספקטרוסקופיית Raman.<br><b>יתרון:</b> שקוף בתחום רחב מאוד — מ-0.13 µm ‏(VUV) ועד 10 µm — עם מקדם שבירה נמוך (כ-1.4) והחזרה קטנה.<br><b>⚠️</b> רך יחסית ונבקע לאורך מישורי (111); התפשטות גבוהה ומוליכות חום נמוכה — נזהרים משינויי טמפ׳ מהירים.'},
{id:'fepm',name:'FEPM (AFLAS)',group:'אלסטומר',color:'#2f9e44',props:{RM:'17 MPa',A:'280%',ρ:'1.59',Tmax:'200°C (שיא 250°C)',Shore:'A60–90'},
mach:'יציקה בתבנית',weld:'—',
equiv:{'ASTM D1418':"FEPM",'ASTM D2000':"HK",'מסחרי':"AFLAS (AGC)"},stds:'ASTM D1418 (FEPM) · ASTM D2000 / SAE J200 (HK)',forms:'טבעות O · אטמים · אריזות',makers:'AGC (AFLAS)',
det:'<b>חומר:</b> קופולימר מתחלף של טטרפלואורואתילן ופרופילן (TFE/P), כ-57% פלואור<br><b>שימוש:</b> אטמים ואריזות בקידוחי נפט וגז, במפעלים כימיים ובעיבוד מזון; אטמי מנוע וציר ברכב.<br><b>יתרון:</b> עמיד בקיטור, באמינים, בחומצות ובבסיסים חזקים בחום — שם FKM נכשל; 200 °C ברציפות.<br><b>⚠️</b> גמישות בקור חלשה (TR-10 כ-3 °C); מתנפח בטולואן, באתרים ובקטונים.'},
{id:'ncd16_35',name:'35NCD16 (פלדת Ni-Cr-Mo צרפתית)',group:'פלדת Ni-Cr-Mo שמתקשה באוויר',color:'#ffa657',props:{RM:'1000–2010 MPa (לפי הרפיה)',Rp0:'850–1420 MPa',HB:'≤269 (מחושל)',A:'6–19%',ρ:'7.8'},
mach:'במצב מחושל או מנורמל ומורפה',weld:'לא מיועדת לריתוך',
equiv:{EN:"36NiCrMo16",'W.Nr':"1.6773",AIR:"9160C"},stds:'EN 36NiCrMo16 (1.6773) · AIR 9160C · NF A35-571',forms:'מוט · חישולים · לוח',makers:'Aubert & Duval · Carpenter',
det:'<b>הרכב:</b> 0.30–0.40%C · ‏3.5–4.2%Ni · ‏1.6–2.0%Cr · ‏0.25–0.60%Mo<br><b>שימוש:</b> חלקי מבנה בתעופה, כני נחיתה, חלקים כבדים בצורה מורכבת תחת עומס גבוה, תבניות לפלסטיק.<br><b>יתרון:</b> מתקשה באוויר מ-875 °C — עיוות קטן גם בחתכים עבים; עד כ-1,850 MPa אחרי קירור עמוק והרפיה נמוכה.<br><b>⚠️</b> כ-4% ניקל — יקרה; לא מיועדת לריתוך.'},
{id:'cdv6_15',name:'15CDV6 (פלדת Cr-Mo-V ריתוכית)',group:'פלדת Cr-Mo-V ריתוכית לתעופה',color:'#ffa657',props:{RM:'700–1250 MPa (לפי מצב)',Rp0:'550–1100 MPa',HB:'≤197 (מחושל)',A:'10–17%',ρ:'7.8'},
mach:'טובה במצב מחושל',weld:'מצוינת — בלי טיפול אחרי ריתוך',
equiv:{'W.Nr':"1.7734",EN:"15CrMoV6",AIR:"9160C"},stds:'W.Nr 1.7734 · AIR 9160C · LN 9369 · DIN 65389',forms:'לוח · פח · צינור · מוט',makers:'Aubert & Duval · Smiths',
det:'<b>הרכב:</b> 0.12–0.18%C · ‏1.25–1.50%Cr · ‏0.80–1.00%Mo · ‏0.20–0.30%V<br><b>שימוש:</b> גופי מנועים רקטיים, מכלי לחץ, כלובי בטיחות וזרועות מתלה במרוצים, מכלולים מרותכים בתעופה.<br><b>יתרון:</b> פחמן נמוך — מתרתכת בקלות עם איבוד חוזק קטן, ובלי טיפול תרמי אחרי הריתוך; עד כ-1,250 MPa.<br><b>⚠️</b> מצבי האספקה מסומנים בסיומות שונות אצל ספקים שונים — מזמינים לפי חוזק.'},
{id:'cdv13_32',name:'32CDV13 (פלדת חנקור לתעופה)',group:'פלדת Cr-Mo-V לחנקור עמוק',color:'#ffa657',props:{RM:'1080–1250 MPa (QT)',Rp0:'900–1060 MPa',HB:'≤210 (מחושל)',A:'15–19%','שכבה':'≈850 HV'},
mach:'במצב מוקשה ומורפה, לפני חנקור',weld:'לא מקובל',
equiv:{EN:"32CrMoV12-10",'W.Nr':"1.7765",UNS:"K24340"},stds:'AIR 32CDV13 · AMS 6481 (VAR) · W.Nr 1.7765',forms:'מוט · חישולים',makers:'Aubert & Duval · Böhler',
det:'<b>הרכב:</b> 0.29–0.36%C · ‏2.8–3.3%Cr · ‏0.7–1.2%Mo · ‏0.15–0.35%V<br><b>שימוש:</b> גלגלי שיניים וגלי ארכובה בתעופה, טבעות מסבים מחונקרות עד 400 °C, חלקים מדויקים.<br><b>יתרון:</b> מקבלת שכבת חנקור עמוקה של כ-850 HV עם ליבה של 1,080–1,250 MPa, ועיוות קטן מבפחמון.<br><b>⚠️</b> מרפים מעל טמפ׳ החנקור — אחרת הליבה מתרככת בזמן החנקור.'},
{id:'ss14418',name:'1.4418 (נירוסטה מרטנסיטית רכה)',group:'נירוסטה מרטנסיטית רכה (Cr-Ni-Mo)',color:'#2ea44f',props:{RM:'760–1100 MPa (QT)',Rp0:'550–700 MPa (מינ׳)',A:'≥16%',KV:'≥80 J',ρ:'7.70'},
mach:'בינונית — כמו פלדה באותה קשיות',weld:'טובה — חימום מקדים 100–200 °C',
equiv:{EN:"X4CrNiMo16-5-1",AFNOR:"Z6CND16-05-01",SIS:"2387"},stds:'EN 10088-3 ‏(1.4418) · ‏EN 3xxx לתעופה',forms:'מוט · חישולים',makers:'Swiss Steel Group',
det:'<b>הרכב:</b> ≤0.06%C · ‏15–17%Cr · ‏4–6%Ni · ‏0.8–1.5%Mo<br><b>שימוש:</b> תעשייה כימית, בניית אוניות, הנדסת מכונות, תעופה וחלל — צירים, משאבות, שסתומים.<br><b>יתרון:</b> פחמן נמוך וניקל — קשיחות גבוהה (KV ≥ ‏80 J), עמידות בקורוזיה טובה מ-431, ומתאימה לטמפ׳ קריוגניות.<br><b>⚠️</b> עוברים מהר את 420–510 °C בהרפיה — אזור שבירות.'},
{id:'ti_gr6',name:'Ti-5Al-2.5Sn (טיטניום דרגה 6)',group:'טיטניום אלפא ריתוכי',color:'#80bfff',props:{RM:'830–861 MPa',Rp0:'795–827 MPa',HRC:'36',E:'110–125 GPa',A:'10–15%',ρ:'4.48'},
mach:'כמו טיטניום אלפא — מהירות נמוכה',weld:'טובה',
equiv:{UNS:"R54520",ASTM:"B367 Gr.6",AMS:"4910 · 4926"},stds:'AMS 4910 / 4926 / 4966 · ASTM B367 Gr.6 · MIL-T-9046 A-1',forms:'פח · לוח · מוט · חישולים',makers:'ATI · TIMET',
det:'<b>הרכב:</b> 4.0–6.0%Al · ‏2.0–3.0%Sn · יתרה טיטניום<br><b>שימוש:</b> חלקי מבנה ומנוע סילון במטוסים; גרסת ELI ‏(AMS 4909, ‏4924) לשימוש קריוגני.<br><b>יתרון:</b> סגסוגת אלפא — ריתוך טוב, יציבות וחוזק בטמפ׳ גבוהה, וקשיחות שבר גבוהה (KIC ‏96 MPa√m).<br><b>⚠️</b> אי אפשר לחזק אותה בטיפול תרמי — משתמשים בה במצב מחושל.'},
{id:'ti17',name:'Ti-17 (טיטניום לדיסקות מנוע)',group:'טיטניום כמעט-בטא לדיסקות מנוע',color:'#1f6feb',props:{RM:'1103–1241 MPa (STA)',Rp0:'1034–1172 MPa',E:'110–113 GPa',A:'8–15%',ρ:'4.65'},
mach:'קשה — מעבדים אחרי שחרור מאמצים',weld:'מוגבל',
equiv:{UNS:"R58650",AMS:"4995",'מסחרי':"TIMETAL 17"},stds:'AMS 4995 · UNS R58650',forms:'חישולים · מוט',makers:'TIMET · ATI · Aubert & Duval',
det:'<b>הרכב:</b> 5%Al · ‏2%Sn · ‏2%Zr · ‏4%Mo · ‏4%Cr<br><b>שימוש:</b> דיסקות מניפה ומדחס במנועי סילון.<br><b>יתרון:</b> מתקשה לעומק עד 150 מ״מ, חוזק של 1,100–1,240 MPa, ועייפות וזחילה טובות עד כ-370 °C.<br><b>⚠️</b> בחוזק הגבוה ביותר קשיחות השבר יורדת לכ-30 MPa√m — בוחרים מצב לפי הדרישה.'},
{id:'monel_r405',name:'Monel R-405 (מונל לעיבוד שבבי)',group:'ניקל-נחושת לעיבוד שבבי חופשי',color:'#8957e5',props:{RM:'483–793 MPa (לפי מצב)',Rp0:'172–724 MPa',HB:'110–245',E:'179 GPa',A:'15–50%',ρ:'8.80'},
mach:'הטובה ביותר מסגסוגות Monel',weld:'כמו Monel 400',
equiv:{UNS:"N04405",ASTM:"B164",QQ:"QQ-N-281"},stds:'ASTM B164 · ASME SB-164 · QQ-N-281 · AMS 4674 · AMS 7234',forms:'מוט',makers:'Special Metals',
det:'<b>הרכב:</b> ≥63%Ni · ‏28–34%Cu · ‏0.025–0.060%S<br><b>שימוש:</b> חומר גלם למחרטות אוטומטיות — מחברים, ברגים וחלקים מחורטים עמידים בקורוזיה.<br><b>יתרון:</b> גופרית יוצרת סולפידים ששוברים את השבב; עמידות בקורוזיה כמעט כמו Monel 400.<br><b>⚠️</b> פני שטח מחורטים מחוספסים יותר מ-400, ולא מומלצת לחישול.'},
{id:'c69300',name:'C69300 Eco Brass (פליז ללא עופרת)',group:'פליז סיליקון ללא עופרת לעיבוד שבבי',color:'#e8894f',props:{RM:'480–585 MPa (H02)',Rp0:'205–310 MPa',HRB:'≤75–85',E:'105 GPa',A:'5–10%',ρ:'8.3'},
mach:'85% (C360 ‏= 100%)',weld:'טובה',
equiv:{UNS:"C69300",ASTM:"B371",'מסחרי':"ECO BRASS"},stds:'ASTM B371 · NSF/ANSI 61',forms:'מוט · משושה',makers:'Wieland Chase · Concast',
det:'<b>הרכב:</b> 73–77%Cu · ‏2.7–3.4%Si · ‏0.04–0.15%P · ‏Pb ‏0.02–0.09% · יתרה אבץ<br><b>שימוש:</b> ברזים ואביזרי אינסטלציה, מוני מים, מחברי נוזלים ברכב, גופי חיישנים, שסתומים וחלקי מחרטה.<br><b>יתרון:</b> בלי עופרת, ובכל זאת דירוג עיבוד 85; חזק יותר מ-C360 ומתרתך.<br><b>⚠️</b> עיבוד בקר גרוע — מעצבים בחום.'},
{id:'simo_di',name:'ברזל כדורי SiMo (לחום)',group:'ברזל כדורי פריטי עם צורן ומוליבדן',color:'#8b949e',props:{RM:'582–610 MPa (נבדק)',Rp0:'483–595 MPa',A:'6–8%',Tmax:'750–780 °C (סעפת)',Si:'3.8–5.2%'},
mach:'בינונית — פריט קשה מצורן',weld:'קשה — כמו ברזל כדורי',
equiv:{EN:"EN-GJS-SiMo40-6 · SiMo50-10",'תקן':"EN 16124"},stds:'EN 16124 (EN-GJS-SiMo40-6 · EN-GJS-SiMo50-10)',forms:'יציקות',makers:'בתי יציקה לרכב',
det:'<b>הרכב:</b> 3.8–4.2%Si · ‏0.5–0.7%Mo ‏(SiMo40-6), או 4.8–5.2%Si · ‏0.8–1.1%Mo ‏(SiMo50-10)<br><b>שימוש:</b> סעפות פליטה וצנרת פליטה במנועי בעירה.<br><b>יתרון:</b> צורן ומוליבדן יוצרים שכבת תחמוצת מגינה — בערך חצי מעובי התחמוצת של ברזל כדורי רגיל ב-900 °C; סעפת עד 750–780 °C.<br><b>⚠️</b> בטמפ׳ החדר ההתארכות 6–8% בלבד, ובחום החוזק יורד ל-10–20% מהחוזק בטמפ׳ החדר.'},
{id:'za27',name:'ZA-27 (סגסוגת אבץ-אלומיניום)',group:'סגסוגת אבץ-אלומיניום למסבים',color:'#495057',props:{RM:'400–441 MPa (חול)',Rp0:'372 MPa',HB:'110–120',A:'3–6%',ρ:'5.0 g/cm³'},
mach:'טובה',weld:'לא מקובל',
equiv:{ASTM:"B669 · B791",'מסחרי':"ZA-27"},stds:'ASTM B669 (יציקות) · ASTM B791 (מטילים)',forms:'יציקות בחול · יציקה בלחץ (תא קר) · מוט יצוק',makers:'Dynacast · Eastern Alloys',
det:'<b>הרכב:</b> 25–28%Al · ‏2.0–2.5%Cu · ‏0.01–0.02%Mg · יתרה אבץ<br><b>שימוש:</b> מסבים ותותבים, חלקי מכונות חקלאיות, טקסטיל ובנייה, חלקים יצוקים בתעופה.<br><b>יתרון:</b> החזקה מסגסוגות האבץ — 400–441 MPa ביציקה בחול; חלקיקים קשים במטריצה רכה נותנים מסב טוב.<br><b>⚠️</b> שימוש עד כ-150 °C; יציקה בלחץ רק בתא קר.'},
{id:'pes',name:'PES (פוליאתרסולפון)',group:'פולימר סולפון אמורפי שקוף',color:'#f59f00',props:{RM:'90 MPa',E:'2.7 GPa',A:'15%',ρ:'1.37 g/cm³',Tmax:'180°C',HDT:'200°C'},
mach:'טובה — נזהרים מנוזלי קירור',weld:'אולטרסוני',
equiv:{'מסחרי':"Ultrason E · Sustason PES · TECASON E"},stds:'ISO 1043: PESU',forms:'לוח · מוט · צינור',makers:'BASF · Röchling · Ensinger',
det:'<b>חומר:</b> פולימר אמורפי, שקוף-למחצה בגוון חום-צהבהב<br><b>שימוש:</b> מבודדים ומחברים חשמליים, לוחות בקרה בדיאליזה, בוכנות שסתומים, בתי משאבות, ממברנות סינון.<br><b>יתרון:</b> Tg ‏225 °C ושימוש רציף עד 180 °C — יותר מ-PSU; עמידות בהידרוליזה ו-UL94 V-0 בלי תוספים.<br><b>⚠️</b> כמו כל פולימר אמורפי — רגיש לסדיקת מאמץ בממיסים.'},
{id:'pei_gf30',name:'PEI GF30 (פולימר עם 30% זכוכית)',group:'פוליאתרימיד מחוזק בזכוכית',color:'#f59f00',props:{RM:'117 MPa',E:'5.5 GPa',A:'3%',ρ:'1.51 g/cm³',Tmax:'171°C',HDT:'210°C'},
mach:'בינונית — זכוכית שוחקת (7 מתוך 10)',weld:'אולטרסוני',
equiv:{'מסחרי':"Ultem 2300 · Duratron U2300 · TECAPEI GF30"},stds:'UL94 V-0',forms:'לוח · מוט',makers:'SABIC (Ultem) · Mitsubishi Chemical · Ensinger',
det:'<b>חומר:</b> PEI ‏(Ultem) עם 30% סיבי זכוכית<br><b>שימוש:</b> חלקים מבודדים קשיחים וחזקים בחום — מחברים, תושבות וחלקים מדויקים שצריכים יציבות ממדים.<br><b>יתרון:</b> מודול 5.5 GPa — כמעט פי שניים מ-PEI רגיל; מקדם התפשטות 19.8 µm/m·K; ‏V-0.<br><b>⚠️</b> התארכות 3% בלבד, וזכוכית שוחקת כלים; לא עמיד בחומצות ובבסיסים חזקים, בממיסים כלוריים ובארומטיים.'},
{id:'iir',name:'IIR (גומי בוטיל)',group:'אלסטומר אטום לגזים',color:'#2f9e44',props:{RM:'3.4–20.7 MPa',A:'300–850%',Tmax:'121°C',Tmin:'‎−46°C',Shore:'A40–80'},
mach:'יציקה בתבנית',weld:'—',
equiv:{'ASTM D1418':"IIR",'ASTM D2000':"AA · BA"},stds:'ASTM D1418 (IIR) · ASTM D2000 / SAE J200 (AA, BA)',forms:'טבעות O · אטמים · יריעות · פנימיות',makers:'ExxonMobil · Arlanxeo',
det:'<b>חומר:</b> קופולימר של איזובוטילן ואיזופרן<br><b>שימוש:</b> אטמים אטומים לאוויר ולגזים, פנימיות צמיגים, אטמים לנוזלים הידראוליים סינתטיים, ציוד מגן כימי, בולמי זעזועים.<br><b>יתרון:</b> חדירות גזים נמוכה במיוחד, ריסון רעידות גבוה, ועמידות טובה באוזון, במזג אוויר ובנוזלים קוטביים.<br><b>⚠️</b> לא עמיד בשמנים ובממיסים פחמימניים.'},
{id:'acm',name:'ACM (גומי פוליאקרילט)',group:'אלסטומר לשמנים חמים',color:'#2f9e44',props:{Tmax:'149°C',Tmin:'‎−32°C',Shore:'A40–90','שמן חם':'מצוינת'},
mach:'יציקה בתבנית',weld:'—',
equiv:{'ASTM D1418':"ACM",'ASTM D2000':"DH · DF",'מסחרי':"HyTemp (Zeon)"},stds:'ASTM D1418 (ACM) · ASTM D2000 / SAE J200 (DH, DF)',forms:'טבעות O · אטמי ציר · אטמים',makers:'Zeon (HyTemp)',
det:'<b>חומר:</b> גומי אקרילי (פוליאקרילט)<br><b>שימוש:</b> אטמים בתיבות הילוכים אוטומטיות ובהגה כוח ברכב.<br><b>יתרון:</b> עמיד בשמנים חמים עד 149 °C, ב-ATF ובנוזל הגה כוח; עמיד באוזון ובאור שמש, והזדקנות באוויר חם טובה מ-NBR.<br><b>⚠️</b> חוזק וקבע לחיצה חלשים, עמידות נמוכה במים ובקור; לא לבסיסים, לאלכוהולים, לגליקולים ולנוזל בלמים.'},
{id:'spinel',name:'ספינל (MgAl₂O₄) שקוף',group:'קרמיקה שקופה לשריון ולחלונות',color:'#e0e0e0',props:{n:'1.71 (ב-0.6 µm)','שקיפות':'0.3–5 µm',HK:'1140',E:'195 GPa',ρ:'3.58',k:'14.6 W/m·K'},
mach:'השחזה וליטוש ביהלום',weld:'לא ניתן',
equiv:{'נוסחה':"MgAl₂O₄",'מבנה':"רב-גבישי"},stds:'ספינל אופטי רב-גבישי',forms:'חלונות · כיפות · לוחות',makers:'Crystran · Fraunhofer IKTS (פיתוח)',
det:'<b>חומר:</b> מגנזיום אלומינט רב-גבישי, מכבישה וסינטור של אבקת ספינל<br><b>שימוש:</b> חלונות וכיפות אופטיות בסביבה קשה, שריון שקוף.<br><b>יתרון:</b> שקוף מ-UV עד IR בינוני (0.3–5 µm), קשה (Knoop ‏1140), ובדרגה עדינת-גרעין עמידות בליסטית קרובה לאלומינה ועדיפה על ספיר.<br><b>⚠️</b> העיבוד רק בהשחזה ובליטוש ביהלום; התכונות תלויות מאוד בגודל הגרעין ובנקבוביות.'},
{id:'steel_12312',name:'1.2312 (פלדת תבניות לעיבוד שבבי)',group:'פלדת תבניות מוקשית מראש עם גופרית',color:'#d29922',props:{HB:'290–330 (מוקשית מראש)',E:'210 GPa',ρ:'7.85',k:'33 W/m·K'},
mach:'גבוהה מאוד — בזכות הגופרית',weld:'אפשרי — לתיקוני תבנית',
equiv:{EN:"40CrMnMoS8-6",AISI:"~P20 + S",'Böhler':"M200"},stds:'EN ISO 4957 (40CrMnMoS8-6)',forms:'לוחות · מוטות · בלוקים',makers:'voestalpine BÖHLER (M200) · Meusburger',
det:'<b>הרכב:</b> 0.4%C · ‏1.5%Mn · ‏1.9%Cr · ‏0.2%Mo · ‏0.08%S<br><b>שימוש:</b> תבניות פלסטיק, בסיסי תבניות ולוחות, מחזיקי כלים וחלקים סטנדרטיים לתבניות.<br><b>יתרון:</b> מגיעה מוקשית מראש (290–330 HB) — מעבדים ישר לממד סופי, בלי טיפול תרמי ובלי עיוות; הגופרית נותנת עיבוד שבבי מהיר מאוד.<br><b>⚠️</b> לא עמידה בקורוזיה, וגופרית מגבילה ליטוש מראה וטקסטורה.'},
{id:'steel_12767',name:'1.2767 (פלדת כלים עם 4% ניקל)',group:'פלדת כלים קשוחה Ni-Cr-Mo',color:'#d29922',props:{HRC:'56 (מוקשה) · ‏54 (הרפיה 200 °C)',HB:'≤285 (מחושל)',E:'210 GPa',ρ:'7.85',k:'28 W/m·K'},
mach:'טובה במצב מחושל',weld:'—',
equiv:{EN:"45NiCrMo16",AISI:"6F3",'Böhler':"K600"},stds:'EN ISO 4957 (45NiCrMo16)',forms:'מוטות · לוחות',makers:'voestalpine BÖHLER (K600) · Swiss Steel Group (Cryodur 2767)',
det:'<b>הרכב:</b> 0.45–0.48%C · ‏4.0%Ni · ‏1.3–1.4%Cr · ‏0.2–0.25%Mo<br><b>שימוש:</b> כלי כיפוף ועיצוב, סכיני גזירה לחומר עבה, כלי הטבעה, תבניות פלסטיק, סכינים תעשייתיים.<br><b>יתרון:</b> ניקל נותן שילוב של הקשיה לעומק וקשיחות גבוהה מאוד — עמידה בהלם; עד 56 HRC.<br><b>⚠️</b> קשיות נמוכה מ-D2 — פחות עמידה בשחיקה; מתאימה כשהחשש הוא שבירה.'},
{id:'inconel725',name:'Inconel 725 (ניקל מוקשה לגז חמוץ)',group:'סגסוגת ניקל-כרום-מוליבדן מוקשית בהזדקנות',color:'#8957e5',props:{RM:'1241 MPa (מוזדקן)',Rp0:'903–917 MPa',HRC:'36',E:'204 GPa',A:'30%',ρ:'8.31'},
mach:'קשה — כמו 718',weld:'טובה — GTAW/GMAW',
equiv:{UNS:"N07725",ASTM:"B805",NACE:"MR0175"},stds:'ASTM B805 · ASME Code Case 2217 · NACE MR0175',forms:'מוט · חישולים · צינור',makers:'Special Metals',
det:'<b>הרכב:</b> 55–59%Ni · ‏19–22.5%Cr · ‏7–9.5%Mo · ‏2.75–4%Nb · ‏1–1.7%Ti<br><b>שימוש:</b> ציוד לבארות גז חמוץ (H₂S), מחברים חזקים במי ים.<br><b>יתרון:</b> עמידות בקורוזיה כמו 625, בחוזק כפול אחרי הזדקנות; לא נסדק במבחני גז חמוץ שבהם 718 נסדק.<br><b>⚠️</b> עיבוד שבבי קשה; ריתוך SAW ו-SMAW לא מומלץ.'},
{id:'marm247',name:'MAR-M247 (סגסוגת-על יצוקה ללהבים)',group:'סגסוגת-על ניקל יצוקה בגיבוש מכוון',color:'#d29922',props:{RM:'857–937 MPa (650–850 °C, DS)',Rp0:'746–839 MPa','γ′':'62%',A:'5.5–6.9%',ρ:'8.54'},
mach:'השחזה ו-EDM — קשה מאוד לחיתוך',weld:'לא מיועדת לריתוך',
equiv:{'וריאנט':"CM 247 LC"},stds:'יציקה מדויקת · equiaxed ו-DS',forms:'להבים · שבשבות יצוקים',makers:'Cannon-Muskegon (CM 247 LC)',
det:'<b>הרכב:</b> כ-8.4%Cr · ‏10%Co · ‏10%W · ‏5.5%Al · ‏3%Ta · ‏1.5%Hf · יתרה ניקל<br><b>שימוש:</b> להבים ושבשבות בטורבינות גז, יצוקים בגיבוש רגיל או מכוון (DS).<br><b>יתרון:</b> כ-62% פאזת γ′ — חוזק גבוה מאוד בחום: כניעה של 839 MPa ב-850 °C.<br><b>⚠️</b> רגישה לסדיקה בגבולות גרעין ביציקת DS מורכבת — לכן פותחה CM 247 LC.'},
{id:'c17300',name:'C17300 (נחושת-בריליום עם עופרת)',group:'נחושת-בריליום לעיבוד שבבי, מוקשית בהזדקנות',color:'#e8894f',props:{RM:'1130–1550 MPa (מוזדקן)',Rp0:'1000–1380 MPa',HV:'360–470',E:'131 GPa',A:'2–3%',ρ:'8.36'},
mach:'טובה מאוד — העופרת מקצרת את השבב',weld:'—',
equiv:{UNS:"C17300",EN:"CW102C · CuBe2Pb",'מסחרי':"Alloy M25"},stds:'ASTM B196 (מוט) · ASTM B197 (חוט)',forms:'מוטות · חוטים',makers:'Materion (Alloy M25) · Lamineries MATTHEY',
det:'<b>הרכב:</b> 1.8–2.0%Be · ‏0.2–0.6%Pb · יתרה נחושת<br><b>שימוש:</b> מגעים חשמליים מעובדים (זכר ונקבה) באלקטרוניקה, בתעופה וברכב, חלקים מחורטים לשעונים.<br><b>יתרון:</b> החוזק של C17200 עם עיבוד שבבי מהיר — מעבדים במצב קשה ומזקינים אחר כך.<br><b>⚠️</b> העופרת לא מאפשרת שימושים שדורשים חומר בלי עופרת; אבקה ואדים של בריליום מסוכנים בנשימה.'},
{id:'c93700',name:'C93700 (ברונזה 80-10-10)',group:'ברונזת בדיל עם עופרת גבוהה למסבים',color:'#e8894f',props:{RM:'≥241 MPa',Rp0:'≥138 MPa',HB:'60',E:'76 GPa',A:'≥6%',ρ:'8.86'},
mach:'דירוג 80',weld:'לא מומלץ — הלחמה טובה',
equiv:{UNS:"C93700",SAE:"64",'כינוי':"80-10-10"},stds:'ASTM B505 · SAE J461/J462 · QQ-C-390 E10',forms:'מוטות ותותבים ביציקה רציפה · יציקות חול',makers:'Wieland Concast',
det:'<b>הרכב:</b> 78–82%Cu · ‏9–11%Sn · ‏8–11%Pb<br><b>שימוש:</b> מסבים ותותבים במהירות גבוהה ובלחץ כבד, מסבי ספינות, משאבות, חלקי מפעלי פלדה.<br><b>יתרון:</b> העופרת נותנת סיכה עצמית ועמידות בהיתפסות; בדיל גבוה לחוזק ולעמידות בקורוזיה, כולל נוזלי סולפיט.<br><b>⚠️</b> חוזק נמוך יחסית; לא לריתוך.'},
{id:'ta10w',name:'Ta-10W (טנטלום-טונגסטן)',group:'סגסוגת טנטלום חסינת חום',color:'#8957e5',props:{RM:'552–655 MPa (מגובש מחדש)',Rp0:'483–614 MPa',A:'20–40%',HB:'185–210 (מטיל)',ρ:'16.9',Tm:'3035°C'},
mach:'עיבוד לממד סופי זמין מהיצרן',weld:'טובה — EBW / TIG בגז אינרטי',
equiv:{'שם':"Ta10W",'יצרן':"ATI"},stds:'מפרט יצרן',forms:'פח · מוט · צינור · חלקים מעובדים',makers:'ATI',
det:'<b>הרכב:</b> 9–11%W · יתרה טנטלום<br><b>שימוש:</b> נחירים, תותבים והתקני הכוונה בחלל ובתעופה, חלקים מבניים בטמפ׳ גבוהה מאוד.<br><b>יתרון:</b> נקודת התכה של 3,035 °C, חוזק פי שניים מטנטלום טהור, נשאר משיך וניתן לריתוך — הריתוך כמעט כחוזק החומר.<br><b>⚠️</b> מתחמצן מהר באוויר חם; בחום צריך ציפוי סיליציד או ואקום.'},
{id:'rhenium',name:'רניום (Re)',group:'מתכת חסינת חום צפופה',color:'#8957e5',props:{RM:'1050–1120 MPa (מחושל)',Rp0:'273–315 MPa',A:'10–15%',E:'460 GPa',ρ:'21.0',Tm:'3180°C'},
mach:'השחזה ו-EDM',weld:'—',
equiv:{'סמל':"Re",'מספר אטומי':"75"},stds:'מפרט יצרן',forms:'מוט · פח · חוט · אבקה · CVD',makers:'Western Alloys · Goodfellow',
det:'<b>חומר:</b> מתכת טהורה, מאבקה או בשיקוע אדים (CVD)<br><b>שימוש:</b> תאי דחף לחלל עם ציפוי אירידיום, תוספת לסגסוגות-על ולטונגסטן, מגעים חשמליים, חלקי מדידת טמפ׳.<br><b>יתרון:</b> נקודת התכה 3,180 °C, מודול 460 GPa, ומתקשה מהר בעיבוד בקר — החוזק מגיע ל-2,000 MPa אחרי 20% עיבוד.<br><b>⚠️</b> יקר מאוד, צפוף מאוד (21), ובחום באוויר מתחמצן — צריך ציפוי או אווירה מגינה.'},
{id:'aem',name:'AEM ‏(Vamac, גומי אתילן-אקרילי)',group:'אלסטומר לחום, לשמן ולנוזל קירור',color:'#2f9e44',props:{RM:'≤17 MPa',A:'≤450%',Tmax:'149–170°C',Tmin:'‎−25°C',Shore:'A50–90'},
mach:'יציקה בתבנית',weld:'—',
equiv:{'ASTM D1418':"AEM",'ASTM D2000':"EA · EE · EF · EG",'מסחרי':"Vamac"},stds:'ASTM D1418 (AEM) · ASTM D2000 / SAE J200 (EA, EE, EF, EG)',forms:'טבעות O · אטמים · צינורות · אטמי ציר',makers:'Celanese ‏(Vamac, לשעבר DuPont)',
det:'<b>חומר:</b> טרפולימר של אתילן ומתיל אקרילט, עם מונומר קטן לגיפור<br><b>שימוש:</b> אטמים ברכב — תיבות הילוכים אוטומטיות, הגה כוח, מערכות שמן ונוזל קירור.<br><b>יתרון:</b> עמידות בחום עד 149–170 °C, עמידות מצוינת באוזון ובאור שמש, ועמידות במים ובנוזל קירור על בסיס גליקול — שם ACM חלש.<br><b>⚠️</b> עמידות בינונית בשמנים מינרליים; לא לדלק, לקטונים, לנוזל בלמים ולפוספט אסטרים.'},
{id:'csm',name:'CSM ‏(Hypalon, פוליאתילן כלורוסולפוני)',group:'אלסטומר לאוזון, למזג אוויר ולכימיקלים',color:'#2f9e44',props:{RM:'6.9–20.7 MPa',A:'100–800%',Tmax:'135°C',Tmin:'‎−54°C',Shore:'A45–95'},
mach:'יציקה בתבנית · שחול · ציפוי בד',weld:'—',
equiv:{'ASTM D1418':"CSM",'ASTM D2000':"CE",'מסחרי':"Hypalon · TOSO-CSM"},stds:'ASTM D1418 (CSM) · ASTM D2000 / SAE J200 (CE)',forms:'יריעות · צינורות · בד מצופה · מעטפות כבלים',makers:'Tosoh ‏(TOSO-CSM) · יצרנים בסין',
det:'<b>חומר:</b> פוליאתילן עם 20–45% כלור ו-1–2% גופרית<br><b>שימוש:</b> סירות מתנפחות (RIB), יריעות איטום לגגות, מעטפות כבלים, צינורות הגה כוח.<br><b>יתרון:</b> עמידות מצוינת באוזון, במזג אוויר ובאור שמש, עמידות טובה בחומצות ובבסיסים, צבעים יציבים ועיכוב בעירה.<br><b>⚠️</b> קבע לחיצה חלש יחסית; לא לקטונים, לאסטרים ולממיסים כלוריים. ‏DuPont הפסיקה לייצר Hypalon ב-2010.'},
{id:'pu_cast',name:'פוליאוריתן יצוק (PU)',group:'אלסטומר עמיד בשחיקה ובלחץ',color:'#2f9e44',props:{RM:'≤41 MPa',A:'350–650%',Tmax:'79°C',Tmin:'‎−34°C',Shore:'A70–90'},
mach:'יציקה בתבנית',weld:'—',
equiv:{'Apple Rubber':"CP",'גרסה נמשכת':"AU · EU"},stds:'ליציקה — אין סיווג ASTM D1418/D2000 · נמשך: AU, EU ‏(D2000 BG)',forms:'גלגלים · גלילים · אטמים · בולמים · חלקי בלאי',makers:'יוצקים לפי הזמנה',
det:'<b>חומר:</b> פוליאוריתן שנוצק בתבנית ומתקשה בה<br><b>שימוש:</b> אטמים הידראוליים בלחץ גבוה, אטמי מגב למוטות בוכנה, גלגלים, גלילים, חלקי בלאי לבוץ, בולמים ומצמדים.<br><b>יתרון:</b> עמידות יוצאת דופן בשחיקה וחוזק מתיחה עד 41 MPa — גבוהים מרוב האלסטומרים.<br><b>⚠️</b> טמפ׳ עבודה עד 79 °C בלבד; לא למים חמים, לקיטור, לקטונים, לאסטרים ולנוזל בלמים.'},
{id:'alon',name:'ALON (אלומיניום אוקסיניטריד) שקוף',group:'קרמיקה שקופה לשריון ולכיפות',color:'#e0e0e0',props:{n:'1.78 (ב-1 µm)','שקיפות':'0.22–6 µm',HK:'1850',E:'321–334 GPa',ρ:'3.69',k:'9.5–12.3 W/m·K'},
mach:'השחזה וליטוש ביהלום',weld:'לא ניתן',
equiv:{'מבנה':"ספינל קובי רב-גבישי",'יצרן':"Surmet"},stds:'מפרט יצרן',forms:'חלונות · כיפות · עדשות · לוחות',makers:'Surmet',
det:'<b>חומר:</b> אלומיניום אוקסיניטריד רב-גבישי, מכבישה וסינטור של אבקה<br><b>שימוש:</b> שריון שקוף, כיפות טילים, חלונות FLIR, חלונות סורקים, רכיבים לציוד מוליכים למחצה.<br><b>יתרון:</b> שקוף מ-UV עד IR בינוני (0.22–6 µm), קשה מאוד (Knoop ‏1850), ואפשר לייצר חלונות גדולים בשיטות אבקה — חלופה זולה לספיר.<br><b>⚠️</b> עיבוד רק בהשחזה ובליטוש ביהלום; לא שקוף ב-IR התרמי (8–14 µm).'},
{id:'silica_phenolic',name:'סיליקה פנול (MX 2600, מרוכב אבלטיבי)',group:'מרוכב אבלטיבי לזרנוקי רקטות',color:'#495057',props:{'σ_F':'≈62 MPa (כפיפה)',E:'14–21 GPa',ρ:'≈1.72 g/cm³',k:'0.59–0.71 W/m·K'},
mach:'קרביד או יהלום, שחיקה גבוהה, שאיבת אבק',weld:'לא ניתן',
equiv:{'דרגה':"MX 2600",'שרף':"MIL-R-9299 Type II"},stds:'MIL-R-9299 Type II (שרף)',forms:'חומר יצוק קצוץ · למינט',makers:'Syensqo (MX 2600)',
det:'<b>הרכב:</b> בד סיליקה בשרף פנולי; ב-MX 2600 כ-59–63% בד, כ-8% אבקת סיליקה וכ-29–33% שרף<br><b>שימוש:</b> בטנות וגרונות של זרנוקי מנועי רקטה על דלק מוצק, שכבות הגנה תרמית.<br><b>עיקרון:</b> החום הופך את השרף לפחם והשכבה החיצונית נשחקת ולוקחת חום איתה.<br><b>⚠️</b> החוזק יורד פי כ-2.5 ב-700 K; גרסאות בצפיפות נמוכה נשחקות הרבה יותר.'},
{id:'wcb',name:'ASTM A216 WCB (פלדת פחמן יצוקה)',group:'פלדת יציקה לגופי שסתומים וחלקי לחץ',color:'#495057',props:{RM:'485–655 MPa',Rp0:'מינימום 250 MPa',A:'מינימום 22%',Z:'מינימום 35%',C:'עד 0.30%'},
mach:'טובה אחרי הסרת קרום היציקה',weld:'טובה, עם חימום מקדים',
equiv:{ASTM:"A216 Gr WCB",'פלדה מחושלת דומה':"A105",EN:"GP240GH (קרוב)"},stds:'ASTM A216 / ASME SA-216',forms:'יציקת חול · גופי שסתומים · משאבות · אביזרים',makers:'בתי יציקה לשסתומים וצנרת בכל העולם',
det:'<b>הרכב:</b> פחמן עד 0.30%, מנגן עד 1.00%, סיליקון עד 0.60%<br><b>שימוש:</b> גופים וכיסויים של שסתומי שער, גלובוס, אל-חוזר וכדור, בתי משאבות ואביזרי צנרת, בטמפרטורות ‎−29 עד 425 °C.<br><b>טיפול תרמי:</b> נורמול, נורמול והשבה, או הקשיה והשבה.<br><b>⚠️</b> מתחת ל-‎−29 °C עוברים ל-A352 LCB; בשירות חמוץ (NACE) הקשיות מוגבלת ל-22 HRC.'},
{id:'cf8m',name:'ASTM A351 CF8M (נירוסטה 316 יצוקה)',group:'נירוסטה אוסטניטית יצוקה לשסתומים ומשאבות',color:'#868e96',props:{RM:'מינימום 485 MPa',Rp0:'מינימום 205 MPa',A:'מינימום 30%',HB:'130–180',Mo:'2.0–3.0%'},
mach:'בינונית, מתקשה בעיבוד',weld:'טובה, תלוי בפריט',
equiv:{ASTM:"A351 Gr CF8M",'קל פחמן':"CF3M",'מחושל':"316 (A182 F316)"},stds:'ASTM A351 / A743 (CF8M)',forms:'יציקות: גופי שסתומים · בתי משאבות · אביזרים',makers:'בתי יציקה לשסתומים ולמשאבות',
det:'<b>הרכב:</b> כרום 18–21%, ניקל 9–12%, מוליבדן 2–3%, פחמן עד 0.08%<br><b>שימוש:</b> גופי שסתומים ומשאבות בכימיקלים, בפטרוכימיה, בתעשיית מזון ותרופות, במים ימיים ובהתפלה.<br><b>מבנה:</b> אוסטניט עם 5–20% פריט דלתא, שמונע סדיקה בחם.<br><b>⚠️</b> חייבים הישרפה בתמיסה ב-1040 °C ומעלה וצינון במים; בסביבה שמועדת לקורוזיה בין-גרגרית עדיף CF3M.'},
{id:'am_174ph',name:'17-4PH בהדפסה (AM)',group:'נירוסטה מוקשית בשיקוע בהדפסת מתכת',color:'#868e96',props:{RM:'1425 MPa (H900)',Rp0:'1285 MPa (H900)',A:'כ-13% (H900)',HV:'455 (H900)',ρ:'≈7.8 g/cm³'},
mach:'טובה יותר במצב מרוכך',weld:'לא רלוונטי — כפי שהודפס',
equiv:{UNS:"S17400",ASTM:"A564 (הרכב)",EN:"1.4542"},stds:'הרכב לפי ASTM A564 · מפרט יצרן המדפסת',forms:'אבקה 10–65 µm · הדפסות PBF בלייזר',makers:'EOS · Nikon SLM Solutions · GE Additive · Desktop Metal',
det:'<b>הרכב:</b> Cr 15–17.5%, Ni 3–5%, Cu 3–5%, Nb+Ta 0.15–0.45%<br><b>שימוש:</b> חלקי תעופה וחלל, פטרוכימיה, כלי ניתוח, רכיבי משאבות וציוד לנייר.<br><b>טיפול תרמי:</b> הישרפה בתמיסה ב-1040 °C ואחריה הזדקנות; H900 הוא מצב החוזק המרבי.<br><b>⚠️</b> כפי שהודפס החוזק נמוך בהרבה, ולכן טיפול תרמי כמעט תמיד חובה.'},
{id:'zeron100',name:'Zeron 100 (UNS S32760)',group:'נירוסטה דופלקס-על לים ולנפט וגז',color:'#868e96',props:{Rp0:'מינימום 550 MPa',RM:'מינימום 750 MPa',A:'מינימום 25%',PREN:'מעל 40',ρ:'7.84 g/cm³'},
mach:'דורש זהירות יותר מסדרת 300, עיבוד בשלבים',weld:'טובה עם מילוי ZERON 100X',
equiv:{UNS:"S32760",EN:"1.4501",'יציקה':"J93380 · 1.4508"},stds:'ASTM A182 F55 · A240 · A790 · A995 · NACE MR0175',forms:'צינור · אוגנים · לוחות · מוט · חישולים · יציקות',makers:'Rolled Alloys (ZERON 100)',
det:'<b>הרכב:</b> Cr 24–26%, Ni 6–8%, Mo 3–4%, Cu 0.5–1.0%, W 0.5–1.0%, N 0.2–0.3%<br><b>שימוש:</b> צנרת ושסתומים במים ימיים וכיבוי, בנפט וגז, בהתפלה, בכימיקלים, בנייר ובניקוי גזי פליטה.<br><b>עמידות:</b> CPT של 70–80 °C לפי ASTM G48 שיטה A.<br><b>⚠️</b> לא לחשוף ל-300 °C לזמן ארוך — הקשיחות יורדת בצורה ניכרת; בריתוך משתמשים במילוי ZERON 100X.'},
{id:'nr',name:'NR (גומי טבעי)',group:'אלסטומר לשימוש כללי, לריסון רעידות ולחוזק גבוה',color:'#2f9e44',props:{RM:'15–30 MPa',A:'עד 800%',Shore:'A30–90',ρ:'0.91–0.93 g/cm³',Tg:'‎−70 °C'},
mach:'יציקה בתבנית · שחול · חיתוך',weld:'—',
equiv:{'ASTM D1418':"NR",'ASTM D2000':"AA",'מסחרי':"גומי טבעי · Hevea"},stds:'ASTM D1418 (NR) · ASTM D2000 / SAE J200 (AA)',forms:'יריעות · רצועות · מצעי רעידות · צינורות · מוטות',makers:'יצרני גומי ברחבי העולם',
det:'<b>חומר:</b> מיץ (לטקס) של עץ ההבאה, אחרי גיפור<br><b>שימוש:</b> צמיגים, מצעי רעידות ומיסבים סיסמיים, רצועות מסוע, אטמים בלי דרישות שמן, נעליים וכפפות.<br><b>יתרון:</b> חוזק גבוה בלי חומר מילוי, התארכות גבוהה, חום נמוך בעומס חוזר, עמידות טובה בקריעה ובשחיקה.<br><b>⚠️</b> גרוע בשמנים, בממיסים ארומטיים ובמחמצנים; נסדק באוזון בלי חומר מגן; מוגבל כ-70–80 °C.'},
{id:'rha',name:'RHA ‏(MIL-DTL-12560, פלדת שריון מגולגלת)',group:'פלדת שריון לרכבים ולחיל השריון',color:'#495057',props:{HB:'260–310 (Class 1)',HB4:'420–470 (Class 4)','Tγ':'עד 927 °C (הקשיה)','תקן':'MIL-DTL-12560'},
mach:'קשה, קרביד וקשיחות כלי גבוהה',weld:'דורש נוהל ריתוך מאושר',
equiv:{'תקן':"MIL-DTL-12560 (לשעבר MIL-A-12560)",'קשה יותר':"MIL-DTL-46100"},stds:'MIL-DTL-12560',forms:'לוחות מגולגלים ומוקשים',makers:'יצרני שריון ולוחות בארה״ב ובאירופה',
det:'<b>הגדרה:</b> שריון מפלדה בהרכב אחד, מגולגל בחום, ללא שכבות או ציפוי.<br><b>קשיות:</b> לפי MIL-12560K — Class 1 בין 260 ל-310 HB, Class 4 בין 420 ל-470 HB.<br><b>שימוש:</b> מבנה רכבים משוריינים ויחידת ייחוס: עובי שווה ערך (mm RHA).<br><b>⚠️</b> ההרכב הכימי והקשיות המדויקת נקבעים לפי הכיתה ועובי הלוח; אין ערך אחד.'},
{id:'lcc',name:'ASTM A352 LCC (פלדה יצוקה לטמפרטורה נמוכה)',group:'פלדת פחמן יצוקה לשירות עד ‎−46 °C',color:'#495057',props:{RM:'485–655 MPa',Rp0:'מינימום 275 MPa',A:'מינימום 22%',KV:'≥20.3 J ב-‎−46 °C',C:'עד 0.25%'},
mach:'טובה אחרי הסרת קרום היציקה',weld:'טובה, פחמן נמוך ומנגן גבוה',
equiv:{ASTM:"A352 Gr LCC",'דרגה נמוכה':"LCB",'אוגנים':"A350 LF2"},stds:'ASTM A352 / ASME SA-352',forms:'יציקת חול · גופי שסתומים · אביזרים',makers:'בתי יציקה לשסתומים',
det:'<b>הרכב:</b> פחמן עד 0.25%, מנגן עד 1.20%, סיליקון עד 0.60%<br><b>שימוש:</b> שסתומי LNG, עיבוד גז, צנרת בקור, שסתומי פריקה שנחשפים לקירור ג׳אול-תומסון.<br><b>טיפול תרמי:</b> נורמול והשבה, או הקשיה והשבה; מצב יצוק אסור.<br><b>⚠️</b> בדיקת הקשה מחייבת בכל יציקה: ממוצע 20.3 J ולא פחות מ-16.3 J בבדיקה בודדת, ב-‎−46 °C.'},
{id:'wc6',name:'ASTM A217 WC6 (פלדת Cr-Mo יצוקה)',group:'פלדת 1¼Cr-½Mo יצוקה לחום עד 565 °C',color:'#495057',props:{RM:'מינימום 485 MPa',Rp0:'מינימום 275 MPa',A:'מינימום 20%',HB:'עד 241',Tmax:'565 °C'},
mach:'בינונית',weld:'דורש חימום מקדים וטיפול תרמי',
equiv:{ASTM:"A217 Gr WC6",'מחושל':"F11 · P11 · WP11"},stds:'ASTM A217 / ASME SA-217',forms:'יציקת חול · גופי שסתומים',makers:'בתי יציקה לשסתומים',
det:'<b>הרכב:</b> C 0.05–0.20%, Cr 1.00–1.50%, Mo 0.45–0.65%, Mn 0.50–0.80%<br><b>שימוש:</b> שסתומים בבתי זיקוק, בתחנות כוח ובסדקי אתילן עד 565 °C.<br><b>ריתוך:</b> חימום מקדים 150–200 °C, מילוי E/ER 8018-B2, PWHT בין 690 ל-750 °C.<br><b>⚠️</b> כל המרכיבים בקבוצת 1¼Cr-½Mo (אוגנים, אביזרים וצנרת) צריכים להתאים.'},
{id:'ca6nm',name:'ASTM A743 CA6NM ‏(13Cr-4Ni יצוקה)',group:'נירוסטה מרטנסיטית יצוקה לשסתומים ומשאבות',color:'#868e96',props:{RM:'מינימום 755 MPa',Rp0:'מינימום 550 MPa',A:'מינימום 15%',HB:'עד 285',Cr:'11.5–14.0%'},
mach:'בינונית, תלוי בקשיות',weld:'טובה עם PWHT',
equiv:{ASTM:"A743/A487/A352 CA6NM",UNS:"J91540",EN:"1.4317 · GX4CrNi13-4"},stds:'ASTM A743 / A487 / A352 (CA6NM)',forms:'יציקות: גופי שסתומים · בתי משאבות',makers:'בתי יציקה לשסתומים ולמשאבות',
det:'<b>הרכב:</b> C עד 0.06%, Cr 11.5–14.0%, Ni 3.5–4.5%, Mo 0.4–1.0%<br><b>טיפול תרמי:</b> החמה ל-1010 °C לפחות, קירור באוויר עד 95 °C, והשבה סופית בין 565 ל-620 °C.<br><b>שימוש:</b> שסתומים, משאבות והנדסה כללית.<br><b>⚠️</b> לא לדלג על ההשבה; מצב ללא השבה קשה ושביר.'},
{id:'cd3mn',name:'ASTM A890 4A ‏(CD3MN, דופלקס יצוק)',group:'נירוסטה דופלקס יצוקה בדרגת 2205',color:'#868e96',props:{RM:'מינימום 620 MPa',Rp0:'מינימום 415 MPa',A:'מינימום 25%',Cr:'21.0–23.5%',N:'0.10–0.30%'},
mach:'קשה מ-316 האוסטניטית',weld:'טובה עם נוהל לשליטת פריט',
equiv:{ASTM:"A890 4A · A995 4A",UNS:"J92205",'מחושל':"S32205 · S31803"},stds:'ASTM A890 / A995 (4A, CD3MN)',forms:'יציקות: גופי שסתומים · בתי משאבות',makers:'בתי יציקה לשסתומים ולמשאבות',
det:'<b>הרכב:</b> C עד 0.030%, Cr 21.0–23.5%, Ni 4.5–6.5%, Mo 2.5–3.5%, N 0.10–0.30%<br><b>שימוש:</b> שסתומים, משאבות והנדסה כללית.<br><b>טיפול תרמי:</b> הישרפה בתמיסה.<br><b>⚠️</b> המקור לא מציין טמפרטורת הישרפה או תכולת פריט; לוודא מול התקן.'},
{id:'al6xn',name:'AL-6XN (UNS N08367)',group:'נירוסטה סופר-אוסטניטית 6Mo',color:'#1f6feb',props:{RM:'מינימום 690 MPa',Rp0:'393 MPa (טיפוסי)',A:'44% (טיפוסי)',HB:'88–89 HRB',ρ:'8.06 g/cm³',PREN:'47.6'},
mach:'קשה, התקשות עבודה חזקה',weld:'טובה עם מילוי עשיר במוליבדן',
equiv:{UNS:"N08367",'יצוק':"CN-3MN (J94651)"},stds:'UNS N08367 · ASTM B688 · ASME SB-688',forms:'לוחות, פחים, צינורות, מוטות, ציוד יצוק',makers:'ATI (בעלת המותג)',
det:'<b>הרכב (מפרט N08367):</b> Cr 20.0–22.0%, Ni 23.5–25.5%, Mo 6.0–7.0%, N 0.18–0.25%, C עד 0.03%<br><b>שימוש:</b> מי ים, הלבנת עיסה ונייר, מגדלי שטיפת גזים, מחליפי חום.<br><b>הישרפה:</b> מעל 1110 °C וקירור מהיר; לא לעבור 1290 °C.<br><b>⚠️</b> מילוי לריתוך עם לפחות 9% Mo (בדרך כלל Alloy 625).'},
{id:'hardox500',name:'Hardox 500 (SSAB)',group:'פלדת לוחות עמידה בשחיקה',color:'#6c757d',props:{HB:'470–530 HBW',Rp0:'1400 MPa (טיפוסי)',KV:'37 J ב-‎−40 °C (טיפוסי)','עובי':'4–103 מ״מ',Tmax:'עד 250 °C'},
mach:'קשה, דורש כלים קשיחים',weld:'לפי מדריכי SSAB',
equiv:{'משפחה':"Hardox 400 · 450 · 500 · 550 · 600",'עובי':"לוח 4.0–103 מ״מ"},stds:'מותג SSAB',forms:'לוחות 4.0–103.0 מ״מ, פחים 2.0–7.0 מ״מ',makers:'SSAB',
det:'<b>קשיות:</b> לוח 4.0–32.0 מ״מ: 470–530 HBW; לוח 32.1–103.0 מ״מ: 450–540 HBW.<br><b>הרכב (לוח, מקסימום):</b> C 0.30, Cr 2.20, Ni 2.0, Mo 0.40, Mn 1.30, B 0.005.<br><b>שימוש בחום:</b> לא מיועד לטיפול חום נוסף; מעל 250 °C תכונות האספקה אובדות.<br><b>⚠️</b> כניעה 1400 MPa היא ערך טיפוסי ולא מובטח.'},
{id:'g11',name:'NEMA G-11 (למינט זכוכית-אפוקסי)',group:'למינט תעשייתי לטמפרטורה גבוהה',color:'#495057',props:{Flex:'>520 MPa (לאורך)',Comp:'>448 MPa',ρ:'1.85 (SG)',HRM:'115',TI:'180 °C'},
mach:'שוחק; קרביד או יהלום, ואיסוף אבק',weld:'לא מתכת; הדבקה מכנית',
equiv:{NEMA:"G11",'צבאי':"MIL-I-24768/3 (GEB)",FR:"FR5 (דרגה עמידה בלהבה)"},stds:'NEMA LI 1 G-11 · MIL-I-24768/3 Type GEB',forms:'לוחות, מוטות, צינורות',makers:'ספקי למינטים תעשייתיים',
det:'<b>הרכב:</b> בד זכוכית ארוג עם אפוקסי; דרגת G-11 שומרת חוזק בחום גבוה מ-G-10.<br><b>ערכים (Acculam, טיפוסיים):</b> כפיפה לאורך מעל 520 MPa, דחיסה מעל 448 MPa, צפיפות יחסית 1.85, קשיות M115.<br><b>⚠️</b> אינדקס הטמפרטורה 180 °C לא מוגדר במקור כטמפרטורת עבודה מרבית; בגיליון של Gund הנתונים מסולסלים.'},
{id:'santoprene',name:'Santoprene (TPV, ExxonMobil)',group:'אלסטומר תרמופלסטי מגופרת (TPV)',color:'#bc8cff',props:{Shore:'A 69 (דרגה 201-64)',Rm:'7.00 MPa',A:'450%',ρ:'0.970 g/cm³',Tmax:'135 °C (רציף)'},
mach:'לא לעיבוד שבבי; יציקת הזרקה ודחיקה',weld:'ריתוך חום פולימרי וחיבור דביק',
equiv:{'סוג':"TPV",'דרגה בדף':"201-64"},stds:'ISO 868 · ASTM D412 · SAE J2236',forms:'גרגירים להזרקה ולדחיקה',makers:'ExxonMobil',
det:'<b>דרגה 201-64:</b> Shore A 69, צפיפות 0.970 g/cm³, חוזק בשבירה 7.00 MPa, התארכות 450%.<br><b>עמידות:</b> סט דחיסה 18% ב-70 °C ‏(22 שעות) ו-44% ב-125 °C ‏(70 שעות); טמפרטורת שבירות ‎−60 °C.<br><b>⚠️</b> הערכים לדרגה אחת בלבד; לא נכון להכליל לכל משפחת Santoprene. לא תואם אצטל ו-PVC.'},
{id:'t800',name:'Tribaloy T-800 (Co-Mo-Cr-Si)',group:'סגסוגת קובלט עמידה בשחיקה עם פאזת Laves',color:'#c0c0ff',props:{HRC:'54–62 (כפי שהופקד)',ρ:'8.6 g/cm³',Tm:'1288–1352 °C','Tשירות':'700–800 °C',Mo:'28.5%'},
mach:'קשה; קרביד או CBN, בדרך כלל שחיקה',weld:'רגישה לסדקים; חימום מקדים 400–650 °C',
equiv:{'מותג':"Kennametal Stellite",'משפחה':"Tribaloy T-400 · T-800"},stds:'מותג (לא תקן)',forms:'ציפוי PTA, HVOF, פלזמה; יציקה',makers:'Kennametal (Stellite)',
det:'<b>הרכב:</b> Cr 17.5%, Mo 28.5%, Ni ו-Fe 3%, Si 3.4%, C עד 0.08%, Co יתרה.<br><b>מבנה:</b> פאזת Laves קשה (1000–1200 HV) בתוך מטריצת קובלט.<br><b>שימוש:</b> מושבי שסתומים, ברגי הזרקה, חלקי טורבינה וסוללים בחום.<br><b>⚠️</b> פריכה וסדק בריתוך; לא לעומסי פגיעה.'},
{id:'stellite12',name:'Stellite 12 (Co-Cr-W-C)',group:'סגסוגת קובלט עמידה בשחיקה, בין Stellite 6 ל-Stellite 1',color:'#c0c0ff',props:{HRC:'44–51 (כפי שהופקד)',ρ:'8.53 g/cm³',Tm:'1227–1280 °C','Tשירות':'כ-700 °C',Cr:'כ-29%'},
mach:'קשה יותר מ-Stellite 6; קרביד ושחיקה',weld:'חימום מקדים ובקרת ביניים',
equiv:{'מותג':"Stellite 12 (Kennametal)",'שכנות':"Stellite 6 · Stellite 1"},stds:'מותג (לא תקן)',forms:'ציפוי PTA, GTAW, SMAW, HVOF; יציקה',makers:'Kennametal (Stellite)',
det:'<b>הרכב:</b> Cr כ-29%, W כ-8.5%, C כ-1.8%, Co יתרה (טווחי Kennametal: Cr 27–32, W 7.5–9.5, C 1.4–2.0).<br><b>מקום במשפחה:</b> ביניים בין Stellite 6 ל-Stellite 1, עם יותר קרבידים ו-W מ-6.<br><b>שימוש:</b> סכינים, שיני מסור, כנפי משאבה, תותבים, ציפוי שסתומי מנוע.<br><b>⚠️</b> רגיש לסדקים; לא לשימוש בשקיעה במי ים.'},
{id:'stellite1',name:'Stellite 1 (Co-Cr-W-C)',group:'סגסוגת קובלט עמידה בשחיקה, הקשה במשפחה',color:'#c0c0ff',props:{HRC:'50–58',HV:'550–720',ρ:'8.69 g/cm³',Tm:'1248–1290 °C','Tשירות':'עד כ-800 °C'},
mach:'שחיקה בלבד',weld:'רגיש לסדקים; שכבות דקות רבות',
equiv:{'מותג':"Stellite 1 (Kennametal)",AWS:"ERCoCr-C"},stds:'AWS ERCoCr-C (מוט ציפוי)',forms:'ציפוי PTA, GTAW, HVOF; יציקה',makers:'Kennametal (Stellite)',
det:'<b>הרכב:</b> Cr כ-30%, W כ-13%, C כ-2.5%, Co יתרה (AWS ERCoCr-C: Cr 26–33, W 11–14, C 2–3).<br><b>מבנה:</b> קרבידי M7C3 ראשוניים בשפע.<br><b>שימוש:</b> פטישי מועך, שיני כורה, ברגי אקסטרודר, מושבי שסתום בזרימה מוצקה.<br><b>⚠️</b> הכי רגישה לסדקים במשפחה; לא לפגיעה חזקה או הלם תרמי.'},
{id:'aisi446',name:'AISI 446 (UNS S44600)',group:'נירוסטה פריטית 25% כרום לחום וחמצון',color:'#868e96',props:{Rm:'469 MPa (68 ksi)',Rp0:'345 MPa (50 ksi)',A:'30%',HRB:'83–93',ρ:'7.47 g/cm³'},
mach:'בינונית; פחות מ-430',weld:'חימום 149–316 °C ומילוי 310 או 312',
equiv:{UNS:"S44600",ASTM:"A240 Type 446"},stds:'UNS S44600 · ASTM A240',forms:'לוחות, פחים, מוטות, צינורות',makers:'ספקי נירוסטה פריטית',
det:'<b>הרכב:</b> Cr 23.0–27.0%, C עד 0.15%, N עד 0.25%, Mn עד 1.5%, Si עד 1.0%; ניקל לא צוין.<br><b>שימוש בחום:</b> רוב השימוש 816–1149 °C, עמידה בחמצון עד 1093 °C, אבל חוזק נמוך.<br><b>⚠️</b> פריכות במעבר 371–538 °C (בכתבים "885 °F") ופאזת סיגמה אחרי חשיפה ארוכה ב-538–704 °C.'},
{id:'aisi422',name:'AISI 422 (UNS S42200)',group:'נירוסטה מרטנסיטית 12Cr-Mo-W-V לחום',color:'#868e96',props:{HRC:'21–25 (מרוכך)',HRC2:'45–50 (מוקשה ומושב)',ρ:'7.75 g/cm³',Tmax:'עד 649 °C',C:'0.20–0.25%'},
mach:'טובה במצב מרוכך, כמו 420',weld:'לא צוין',
equiv:{UNS:"S42200",AMS:"5655"},stds:'UNS S42200 · AMS 5655',forms:'מוטות 0.5–13 אינץ׳',makers:'ספקי נירוסטה למנועים וטורבינות',
det:'<b>הרכב:</b> C 0.20–0.25%, Cr 11.5–13.5%, Mo 0.75–1.25%, W 0.75–1.25%, V 0.20–0.50%.<br><b>קשיות:</b> מרוכך 21–25 HRC; מוקשה ומושב 45–50 HRC.<br><b>שימוש:</b> טורבינות קיטור, מדחסים, ברגים לחום, חלקי מטוס.<br><b>⚠️</b> טיפול החום רגיש מאוד והפלדה נוטה לסדוק.'},
{id:'custom450',name:'Custom 450 (UNS S45000)',group:'נירוסטה מרטנסיטית מזדקנת בהזדקנות חד-שלבית',color:'#868e96',props:{Rp0:'מעל 689 MPa (מרוכך)',Rm:'980–1410 MPa (טווח)',HRC:'28–44 (טווח)',ρ:'7.8 g/cm³',Cr:'14–16%'},
mach:'כמו נירוסטה מרטנסיטית מזדקנת',weld:'קלה, וגם הלחמה',
equiv:{UNS:"S45000",ASTM:"A564 (XM-25)",AMS:"5763 · 5773 · 5863"},stds:'AMS 5763 · AMS 5773 · ASTM A564 (XM-25) · A693 · MR0175',forms:'מוטות, פלטות, יריעות, רצועה, חוט, חומר ריתוך',makers:'Carpenter (CarTech)',
det:'<b>הרכב:</b> Cr 14–16%, Ni 5–7%, Cu 1.25–1.75%, Mo 0.5–1.0%, Nb לפחות פי 8 מהפחמן, C עד 0.05%.<br><b>שימוש:</b> כשחוזק 304 לא מספיק, תחליף ל-410 כשהקורוזיה שלו חלשה.<br><b>טיפול:</b> הזדקנות חד-שלבית; החוזק לפי טמפרטורת ההזדקנות.<br><b>⚠️</b> הטבלה מציגה את טווחי כל ההזדקנויות; ערכי כל מצב לא צוינו.'},
{id:'ldx2101',name:'LDX 2101 (UNS S32101)',group:'דופלקס רזה עם מעט ניקל ומנגן גבוה',color:'#868e96',props:{Rm:'מינימום 650 MPa',Rp0:'מינימום 450 MPa',A:'מינימום 30%',HB:'עד 290',ρ:'7.70 g/cm³'},
mach:'טובה לפי המקור, בלי פרטים',weld:'טובה לפי המקור, בלי פרטים',
equiv:{UNS:"S32101",EN:"1.4162",ASTM:"A240"},stds:'ASTM A240 · ASME SA-240 · EN 1.4162',forms:'לוחות ופחים',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 21–22%, Ni 1.35–1.7%, Mn 4–6%, N 0.20–0.25%, Mo 0.1–0.8%, Cu 0.1–0.8%.<br><b>שימוש:</b> מיכלי לחץ ומחליפי חום כימיים, נייר, מערבלים, מיכלי אחסון, ייצור אתנול.<br><b>טמפרטורה:</b> שימושי עד 316 °C ‏(600 °F).<br><b>⚠️</b> עמידות בכלורידים "דומה ל-316L"; PREN לא צוין במקור.'},
{id:'f255',name:'Ferralium 255 (UNS S32550)',group:'דופלקס-על עם נחושת לחומצת גופרית',color:'#868e96',props:{Rm:'מינימום 760 MPa',Rp0:'מינימום 550 MPa',A:'מינימום 15%',HB:'עד 302',ρ:'7.81 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S32550",EN:"1.4507",NACE:"MR0175"},stds:'ASTM A240 · A479 · ASME SA-240 · SA-479 · NACE MR0175',forms:'לוחות, מוטות, צינורות',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 24–27%, Ni 4.5–6.5%, Mo 2.9–3.9%, Cu 1.5–2.5%, N 0.10–0.25%.<br><b>ייחוד:</b> הנחושת נותנת עמידות בחומצת גופרית גבוהה מדופלקס-על אחרים.<br><b>שימוש:</b> נייר, כימיה, גילוי גופרית מגזי פליטה, התכת נחושת, משאבות.<br><b>⚠️</b> PREN, קשיחות, טמפרטורות ריתוך ושירות לא צוינו בדף Rolled Alloys.'},
{id:'eco',name:'ECO (גומי אפיכלורוהידרין)',group:'גומי עמיד בשמן ובאוזון, טווח טמפרטורה רחב',color:'#bc8cff',props:{Shore:'40–90 A',Rm:'3.4–17 MPa',A:'200–800%',T:'‎−51 עד 135 °C (סטטי)','שמן':'מצוינת'},
mach:'לא לעיבוד שבבי; דחיסה והזרקה',weld:'הדבקה, לא ריתוך',
equiv:{'שם':"Hydrin",'סוג':"ECO"},stds:'ASTM D2000 (סיווג כללי)',forms:'יריעות, פרופילים, חלקים יצוקים',makers:'יצרני גומי',
det:'<b>טמפרטורה:</b> שימוש סטטי רציף מ-‎−51 עד 135 °C; נקודת שבירות ‎−62 עד ‎−40 °C.<br><b>חוזק:</b> מתיחה 3.4–17 MPa, התארכות 200–800%.<br><b>⚠️</b> עמידות בחומצות מרוכזות גרועה עד סבירה; שימושים וצפיפות לא צוינו במקור.'},
{id:'acast206',name:'Al A206.0-T7 (יציקה Al-Cu)',group:'אלומיניום יציקה בחוזק גבוה, 4.6% נחושת',color:'#a5d8ff',props:{Rm:'440 MPa (T7)',Rp0:'380 MPa (T7)',A:'8.9%',ρ:'3.0 g/cm³',Tmax:'170 °C'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"A12060",AMS:"4235 (T7) · 4236 (T4)"},stds:'AMS 4235 (T7) · AMS 4236 (T4)',forms:'יציקות',makers:'בתי יציקה לאלומיניום',
det:'<b>הרכב נומינלי (AMS):</b> Cu 4.6%, Mn 0.35%, Mg 0.25%, Ti 0.22%.<br><b>מצב T7:</b> טיפול תמיסה והזדקנות יתר, המצב החזק מבין טמפרי A206.0 לפי MakeItFrom.<br><b>שימוש בחום:</b> עד 170 °C.<br><b>⚠️</b> קשיות ויציקות לא צוינו.'},
{id:'sbr',name:'SBR (גומי סטירן-בוטדיאן)',group:'גומי סינתטי לשחיקה ולמים, לא לשמן',color:'#bc8cff',props:{Shore:'30–95 A',Rm:'3.4–21 MPa',A:'450–600%',T:'‎−34 עד 107 °C (סטטי)','שמן':'גרוע'},
mach:'לא לעיבוד שבבי; דחיסה והזרקה',weld:'הדבקה, לא ריתוך',
equiv:{'שם':"Buna-S",'סוג':"SBR"},stds:'ASTM D2000 (סיווג כללי)',forms:'יריעות, פרופילים, חלקים יצוקים',makers:'יצרני גומי',
det:'<b>טמפרטורה:</b> טווח נמוך ‎−51 עד ‎−34 °C, נקודת שבירות ‎−62 °C; שימוש סטטי רציף עד 107 °C.<br><b>חוזק:</b> מתיחה 3.4–21 MPa, התארכות 450–600%.<br><b>⚠️</b> עמידות בשמן גרועה ובאוזון גרועה; מתאים למים, לשחיקה ולעלות נמוכה.'},
{id:'aisi405',name:'AISI 405 (UNS S40500)',group:'נירוסטה פריטית 12% כרום עם אלומיניום',color:'#868e96',props:{Rm:'470 MPa (מחושל)',Rp0:'200 MPa (מחושל)',A:'22%',HB:'170',ρ:'7.7 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S40500",AISI:"405",BS:"405S17"},stds:'AISI 405 · UNS S40500',forms:'מוצרים מגולגלים',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 11.5–14.5%, Al 0.1–0.3%, Mn ו-Si עד 1.0%, Ni עד 0.6%, C עד 0.08%.<br><b>ייחוד:</b> האלומיניום משפר עמידות בחמצון.<br><b>טמפרטורה:</b> שירות מכני עד 820 °C, שירות בקורוזיה עד 390 °C.<br><b>⚠️</b> השימושים, צורות האספקה והריתוך לא צוינו במקור.'},
{id:'aisi441',name:'AISI 441 (UNS S44100)',group:'נירוסטה פריטית מיוצבת בניוביום וטיטניום',color:'#868e96',props:{Rm:'470 MPa (מחושל)',Rp0:'270 MPa (מחושל)',A:'23%',HB:'170',ρ:'7.7 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S44100",EN:"1.4509"},stds:'AISI 441 · UNS S44100 · EN 1.4509',forms:'לוחות, פחים ופסים',makers:'Aperam · Outokumpu · ATI (לפי עמודי המוצר)',
det:'<b>הרכב:</b> Cr 17.5–19.5%, Nb 0.3–0.9%, Ti 0.1–0.5%, C ו-N עד 0.03% כל אחד.<br><b>טמפרטורה:</b> שירות מכני עד 910 °C, בקורוזיה עד 550 °C.<br><b>⚠️</b> שימושים, ריתוך ונתוני טמפרטורה גבוהה לא צוינו ב-MakeItFrom.'},
{id:'aisi442',name:'AISI 442 (UNS S44200)',group:'נירוסטה פריטית 18–23% כרום בחוזק בינוני-גבוה',color:'#868e96',props:{Rm:'580 MPa (מחושל)',Rp0:'310 MPa (מחושל)',A:'23%',HB:'190',ρ:'7.7 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S44200",BS:"442S15",AFNOR:"Z10CAS18"},stds:'AISI 442 · UNS S44200 · ASTM A176 (מופיע כקריאה נוספת)',forms:'מוצרים מגולגלים',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 18–23%, C עד 0.2%, Mn ו-Si עד 1.0%, Ni עד 0.6%.<br><b>טמפרטורה:</b> שירות מכני עד 960 °C, בקורוזיה עד 420 °C.<br><b>⚠️</b> השימושים, הריתוך וצורות האספקה לא צוינו במקור. ASTM A176 מופיע ב-MakeItFrom רק כקריאה נוספת, בלי ציון שהוא חל על הדרגה.'},
{id:'aisi445',name:'AISI 445 (UNS S44500)',group:'נירוסטה פריטית 20% כרום עם נחושת וניוביום',color:'#868e96',props:{Rm:'480 MPa (מחושל)',Rp0:'230 MPa (מחושל)',A:'25%',HB:'160',ρ:'7.7 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S44500"},stds:'AISI 445 · UNS S44500',forms:'מוצרים מגולגלים',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 19–21%, Cu 0.3–0.6%, Nb עד 0.8%, C עד 0.02%, N עד 0.03%.<br><b>ייחוד:</b> הנחושת משפרת עמידות בחומצה וגמישות לעיצוב; הניוביום משפר כניעה, בעיקר בחום.<br><b>טמפרטורה:</b> שירות מכני עד 950 °C, בקורוזיה עד 480 °C.<br><b>⚠️</b> התקן החל, השימושים והריתוך לא צוינו במקור.'},
{id:'cocrmo_f75',name:'ASTM F75 (Co-28Cr-6Mo, UNS R30075)',group:'סגסוגת קובלט-כרום-מוליבדן ליציקה לשתלים כירורגיים',color:'#c0c0ff',props:{Rm:'מינימום 665 MPa',Rp0:'מינימום 450 MPa',A:'מינימום 8%',C:'עד 0.35%'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"R30075",ISO:"5832-4",BS:"7252-4",JIS:"7402-1"},stds:'ASTM F75 · ISO 5832-4 · BS 7252-4',forms:'יציקות',makers:'לא צוין',
det:'<b>הרכב נומינלי (מכותרת התקן):</b> Co-28Cr-6Mo; פחמן עד 0.35%, Al עד 0.10%, B עד 0.010%.<br><b>מינימום מכני (0–30 °C):</b> מתיחה 665 MPa, כניעה 450 MPa, התארכות 8%.<br><b>⚠️</b> רוב ערכי ההרכב, הקשיות והתכונות הפיזיקליות נעולים בדף Total Materia ולא נבדקו.'},
{id:'am_in625',name:'AM Inconel 625 (EOS NickelAlloy IN625)',group:'סופר-סגסוגת ניקל-כרום-מוליבדן-ניוביום להדפסת PBF',color:'#9b59b6',props:{Rm:'870–1000 MPa',Rp0:'630–720 MPa',A:'33–48%',HRC:'27',Layer:'40 µm'},
mach:'ניתן אחרי ההדפסה (לפי EOS)',weld:'ניתן (לפי EOS)',
equiv:{UNS:"N06625",AMS:"5666F · 5599G",'W.Nr':"2.4856"},stds:'UNS N06625 · AMS 5666F · AMS 5599G · W.Nr 2.4856',forms:'אבקה 15–60 µm',makers:'EOS',
det:'<b>הרכב אבקה:</b> Cr 20–23%, Mo 8–10%, Nb 3.15–4.15%, Fe עד 5%, Ni יתרה.<br><b>דוגמה (EOS M 290, שכבה 40 µm):</b> מצב מודפס: מתיחה 870–980 MPa, כניעה 630–720 MPa; לאחר הפגת מאמצים (870 °C, שעה): מתיחה 890–1000 MPa, כניעה 640–680 MPa. הנתונים תלויי כיוון בנייה.<br><b>⚠️</b> צפיפות ונתונים תרמיים לא צוינו בגיליון.'},
{id:'am_cucrzr',name:'AM CuCrZr (EOS CopperAlloy CuCrZr)',group:'סגסוגת נחושת-כרום-זירקוניום להדפסת PBF',color:'#9b59b6',props:{Rm:'340–590 MPa',Rp0:'230–510 MPa',A:'18–35%',IACS:'76–88%',ρ:'≥8.84 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"C18150",EN:"CW106C"},stds:'מקבילה ל-C18150 ול-CW106C (לפי EOS)',forms:'אבקה 15–75 µm',makers:'EOS',
det:'<b>הרכב אבקה:</b> Cr 0.45–1.15%, Zr 0.05–0.25%, Fe עד 0.08%, Si עד 0.01%, Cu יתרה.<br><b>שני טיפולי חום (EOS M 400-1):</b> מיטוב מוליכות: 3 שעות ב-550 °C, מתיחה 350–410 MPa ו-88% IACS. מיטוב חוזק: שעה ב-490 °C, מתיחה 540–590 MPa ו-76% IACS.<br><b>⚠️</b> מוליכות תרמית ו-Ra מספרי לא צוינו.'},
{id:'acast355',name:'Al C355.0-T6 (יציקה Al-Si-Cu-Mg)',group:'אלומיניום יציקה Al-Si-Cu-Mg לטמפר T6',color:'#f59f00',props:{Rm:'290 MPa',Rp0:'200 MPa',A:'3.8%',HB:'90',ρ:'2.7 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{AA:"C355.0"},stds:'C355.0 ‏(ASTM B26 · B108 · B618 מופיעים כקריאה נוספת)',forms:'יציקות',makers:'לא צוין',
det:'<b>הרכב:</b> Si 4.5–5.5%, Cu 1.0–1.5%, Mg 0.4–0.6%, Fe עד 0.2%.<br><b>T6:</b> טיפול תמיסה והזדקנות מלאכותית.<br><b>טמפרטורה:</b> שירות מכני עד 170 °C.<br><b>⚠️</b> הערכים מ-MakeItFrom ללא ציון מינימום או טיפוסי; טמפרטורות הטיפול וגרסת היציקה לא צוינו.'},
{id:'acast535',name:'Al 535.0-F (יציקה Al-Mg)',group:'אלומיניום יציקה Al-Mg עם 6.2–7.5% מגנזיום',color:'#f59f00',props:{Rm:'270 MPa',Rp0:'140 MPa',A:'10%',HB:'70',ρ:'2.6 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"A05350",AA:"535.0",ASTM:"GM70B (מיושן)"},stds:'UNS A05350 · AA 535.0 · AMS 4238 (מכותרת SAE)',forms:'יציקות',makers:'לא צוין',
det:'<b>הרכב:</b> Mg 6.2–7.5%, Mn ו-Ti 0.1–0.25% כל אחד, Be 0.003–0.007%, Si ו-Fe עד 0.15%.<br><b>מצב F:</b> כפי שיצוק, בלי טמפר או טיפול.<br><b>טמפרטורה:</b> שירות מכני עד 170 °C.<br><b>⚠️</b> הבריליום מצמצם חמצון בחום, במחיר רעילות משמעותית (לפי MakeItFrom).'},
{id:'sgi_70_50_05',name:'ברזל כדורי 70-50-05 ‏(ISO 500-7)',group:'ברזל כדורי כפי שיצוק בחוזק בינוני',color:'#6c757d',props:{Rm:'530 MPa',Rp0:'370 MPa',A:'6.1%',HB:'200',ρ:'7.1 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{ASTM:"70-50-05",ISO:"500-7",EN:"EN-JS1050"},stds:'ASTM 70-50-05 · ISO 500-7 · EN-JS 1050',forms:'יציקות',makers:'לא צוין',
det:'<b>הרכב:</b> Fe 93.7–95.5%, C 3.0–3.5%, Si 1.5–2.8%, P עד 0.08%.<br><b>מצב:</b> כפי שיצוק, בלי טמפר או טיפול.<br><b>טמפרטורה:</b> שירות מכני עד 290 °C.<br><b>⚠️</b> הערכים מ-MakeItFrom ללא ציון מינימום או טיפוסי; יישומים, עיבוד וריתוך לא צוינו.'},
{id:'aisi403',name:'AISI 403 (UNS S40300)',group:'נירוסטה מרטנסיטית 12% כרום לעיבוד פלסטי',color:'#868e96',props:{Rm:'530–780 MPa',Rp0:'280–570 MPa',A:'16–25%',HB:'190–240',ρ:'7.8 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S40300",AISI:"403",BS:"403S17"},stds:'AISI 403 · UNS S40300 · BS 403S17',forms:'מוצרים מגולגלים',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 11.5–13%, Mn עד 1.0%, Ni עד 0.6%, Si עד 0.5%, C עד 0.15%.<br><b>טמפרטורה:</b> שירות מכני עד 740 °C, שירות בקורוזיה עד 390 °C.<br><b>⚠️</b> הטווחים כוללים שני מצבים נפוצים שהמקור לא מפרט; השימושים, הריתוך והעיבוד לא צוינו.'},
{id:'aisi440b',name:'AISI 440B (UNS S44003)',group:'נירוסטה מרטנסיטית 17% כרום עם 0.75–1.0% פחמן',color:'#868e96',props:{Rm:'740–1930 MPa',Rp0:'430–1860 MPa',A:'3–18%',C:'0.75–1.0%',ρ:'7.7 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S44003"},stds:'AISI 440B · UNS S44003',forms:'מוצרים מגולגלים',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 16–18%, C 0.75–1.0%, Mo עד 0.75%, Mn ו-Si עד 1.0%.<br><b>טמפרטורה:</b> שירות מכני עד 870 °C, שירות בקורוזיה עד 390 °C.<br><b>⚠️</b> הטווחים כוללים מצב מחושל ומצב מוקשה; קשיות, שימושים, ריתוך ועיבוד לא צוינו.'},
{id:'aisi414',name:'AISI 414 (UNS S41400)',group:'נירוסטה מרטנסיטית 12% כרום עם 1.3–2.5% ניקל',color:'#868e96',props:{Rm:'900–960 MPa',Rp0:'700–790 MPa',A:'17%',Ni:'1.3–2.5%',ρ:'7.8 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S41400"},stds:'AISI 414 · UNS S41400',forms:'מוצרים מגולגלים',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 11.5–13.5%, Ni 1.3–2.5%, C עד 0.15%, Mn ו-Si עד 1.0%.<br><b>טמפרטורה:</b> שירות מכני עד 750 °C, שירות בקורוזיה עד 390 °C.<br><b>⚠️</b> הטווחים מסכמים שני מצבים נפוצים שהמקור לא מפרט; שימושים, ריתוך ועיבוד לא צוינו.'},
{id:'am_cocr_mp1',name:'AM CoCr MP1 (EOS CobaltChrome MP1)',group:'סגסוגת קובלט-כרום-מוליבדן נטולת ניקל להדפסת PBF',color:'#9b59b6',props:{Rm:'1130–1140 MPa (אחרי טיפול חום)',Rp0:'630–640 MPa',A:'28–32%',HRC:'34',Layer:'40 µm'},
mach:'לא צוין',weld:'לא צוין',
equiv:{ASTM:"F75 · F1537 · F799",ISO:"5832-4 · 5832-12"},stds:'ASTM F75 · F1537 · F799 · ISO 5832-4 · ‏5832-12 (להרכב)',forms:'אבקה 15–45 µm',makers:'EOS',
det:'<b>הרכב אבקה:</b> Co 60–65%, Cr 27–30%, Mo 5–7%, W עד 0.2%, Ni עד 0.1%, Fe עד 0.75%, Mn ו-Si עד 1.0%, C עד 0.14%.<br><b>דוגמה (EOS M 290, שכבה 40 µm):</b> אחרי טיפול חום מתיחה 1130–1140 MPa, כניעה 630–640 MPa והתארכות 28–32%; כפי שהודפס אופקי: 1350 MPa ו-1060 MPa.<br><b>טיפול חום:</b> 1150 °C ל-6 שעות בארגון, וצינון מיידי במים.<br><b>⚠️</b> EOS מציינת שהנתונים אינם בסיס מספק לתכנון חלק ואינם מבטיחים תכונות חלק.'},
{id:'uns_s32950',name:'UNS S32950 (דופלקס)',group:'נירוסטה דופלקס 26–29% כרום, מחושלת',color:'#1f6feb',props:{Rm:'780 MPa (מחושל)',Rp0:'550 MPa (מחושל)',A:'17%',HB:'260',ρ:'7.7 g/cm³'},
mach:'לא צוין',weld:'לא צוין',
equiv:{UNS:"S32950",ASTM:"A240 · A182 · A473 · A479"},stds:'UNS S32950',forms:'מוצרים מגולגלים',makers:'לא צוין',
det:'<b>הרכב:</b> Cr 26–29%, Ni 3.5–5.2%, Mo 1.0–2.5%, N 0.15–0.35%, Mn עד 2.0%, Si עד 0.6%, C עד 0.030%.<br><b>טמפרטורה:</b> שירות מכני עד 1100 °C, שירות בקורוזיה עד 460 °C.<br><b>⚠️</b> השימושים, הריתוך והעיבוד לא צוינו במקור.'},

];


const GCATS=['הכל','GD&T','סובלנויות','גימור משטח','מבנה שרטוט','קווים','מימוד','הברגות','ריתוך','חומרים','עיבוד מכני','טיפולי חום','ציפויים','מסבים','גלגלי שיניים','אטמים','קפיצים','קורוזיה','AM/3D','הידראוליקה','ניתוח עומסים','FMEA/איכות','ניהול שינויים','הרכבה','קיצורים','טיפול בחומר','ניהול שרטוטים','בדיקה ואיכות'];
let gActiveCat='הכל';
const PITCH={2:.4,2.5:.45,3:.5,4:.7,5:.8,6:1,8:1.25,10:1.5,12:1.75,14:2,16:2,20:2.5,24:3,27:3,30:3.5,33:3.5,36:4,39:4,42:4.5,45:4.5,48:5,52:5,56:5.5,60:5.5,64:6};

function getP(d){const ks=Object.keys(PITCH).map(Number).sort((a,b)=>a-b);return PITCH[ks.reduce((a,b)=>Math.abs(b-d)<Math.abs(a-d)?b:a)]||1.75;}


let bomItems = [];

function addBomItem(){
  const name = document.getElementById('bom-name').value.trim();
  const qty = parseFloat(document.getElementById('bom-qty').value)||1;
  const price = parseFloat(document.getElementById('bom-price').value)||0;
  if(!name) return;
  bomItems.push({name,qty,price});
  document.getElementById('bom-name').value='';
  document.getElementById('bom-price').value='';
  renderBom();
  calcBom();
}

function removeBomItem(i){
  bomItems.splice(i,1);
  renderBom();
  calcBom();
}

function renderBom(){
  const el = document.getElementById('bom-list');
  if(!bomItems.length){el.innerHTML='';return;}
  el.innerHTML = '<table style="margin-bottom:8px"><tr><th>פריט</th><th>כמות</th><th>מחיר/יחידה</th><th>סה"כ</th><th></th></tr>' +
    bomItems.map((item,i)=>`<tr>
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>${item.price.toLocaleString()} ₪</td>
      <td style="color:var(--orange)">${(item.qty*item.price).toLocaleString()} ₪</td>
      <td><button onclick="removeBomItem(${i})" style="background:var(--red);color:#fff;border:none;border-radius:4px;padding:2px 8px;cursor:pointer">✕</button></td>
    </tr>`).join('') + '</table>';
}

function calcBom(){
  if(!bomItems.length) return;
  const matTotal = bomItems.reduce((s,i)=>s+i.qty*i.price,0);
  const asmH = parseFloat(document.getElementById('bom-asm').value)||0;
  const asmRate = parseFloat(document.getElementById('bom-arate').value)||150;
  const qc = parseFloat(document.getElementById('bom-qc').value)||0;
  const oh = parseFloat(document.getElementById('bom-oh').value)||60;
  const profit = parseFloat(document.getElementById('bom-profit').value)||15;
  const asmCost = asmH * asmRate;
  const direct = matTotal + asmCost + qc;
  const overhead = direct * oh/100;
  const full = direct + overhead;
  const sale = full / (1 - profit/100);
  document.getElementById('bom-result').innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px">
      <div class="prop-box"><div class="prop-lbl">חומרים + קנויים</div><div class="prop-val">${matTotal.toLocaleString()} ₪</div></div>
      <div class="prop-box"><div class="prop-lbl">הרכבה (${asmH}h × ${asmRate}₪)</div><div class="prop-val">${asmCost.toLocaleString()} ₪</div></div>
      <div class="prop-box"><div class="prop-lbl">בדיקה QC</div><div class="prop-val">${qc.toLocaleString()} ₪</div></div>
      <div class="prop-box"><div class="prop-lbl">עלות ישירה</div><div class="prop-val">${direct.toLocaleString()} ₪</div></div>
      <div class="prop-box"><div class="prop-lbl">תקורה ${oh}%</div><div class="prop-val">${overhead.toLocaleString()} ₪</div></div>
      <div class="prop-box"><div class="prop-lbl">עלות מלאה</div><div class="prop-val">${full.toLocaleString()} ₪</div></div>
    </div>
    <div style="margin-top:12px;background:linear-gradient(135deg,#1a1f2e,#1c2128);border:2px solid var(--orange);border-radius:8px;padding:12px;text-align:center">
      <div style="font-size:12px;color:var(--muted)">מחיר מכירה מוצע (רווח ${profit}%)</div>
      <div style="font-size:28px;font-weight:800;color:var(--orange)">${Math.round(sale).toLocaleString()} ₪</div>
    </div>`;
}




const NAV_PAGES = ['index.html','mfgtech.html','materials.html','coatings.html','heat.html','gdt.html','inspection.html','pricing.html','tol.html','surface.html','threads.html','welding.html','machining.html','fasteners.html','inserts.html','standards.html','bearings.html','gears.html','seals.html','springs.html','corrosion.html','hydraulics.html','stress.html','fmea.html','changes.html','chem.html','dfm.html','pressure.html','calc.html','glossary.html'];
function navStep(dir){
  const idx = 0; // we are always on index.html when this runs on the homepage
  const next = (idx + dir + NAV_PAGES.length) % NAV_PAGES.length;
  const target = NAV_PAGES[next];
  if(target === 'index.html'){
    showTab('home', document.querySelector('.tab'));
    return;
  }
  location.href = target;
}




function calcFaraday(){
  var g=function(id){return parseFloat(document.getElementById(id).value)}, i=g('far-i'), t=g('far-t')*60, a=g('far-a');
  var s=document.getElementById('far-metal').value.split(','), M=parseFloat(s[0]), n=parseFloat(s[1]), rho=parseFloat(s[2]), en='he'==='en', out=document.getElementById('far-result');
  if(!(i>0&&t>0&&a>0)){ out.innerHTML=en?'Enter current, time and area above zero.':'מזינים זרם, זמן ושטח גדולים מאפס.'; return; }
  var m=(M*i*t)/(n*96485), thk=m/rho/(a*100)*10000, L=function(x){return '\u2066'+x+'\u2069'};
  out.innerHTML='<b>'+(en?'Deposited mass:':'מסה מושקעת:')+'</b> '+L(m.toFixed(2)+' g')+'<br><b>'+(en?'Average thickness:':'עובי ממוצע:')+'</b> '+L(thk.toFixed(1)+' µm')+'<br><b>'+(en?'Current density:':'צפיפות זרם:')+'</b> '+L((i/a).toFixed(2)+' A/dm²')+
    '<br><small style="color:var(--muted)">'+(en?'Assumes 100% current efficiency. In practice less is deposited, and in chrome far less. Edges and corners get more, recesses less.':'החישוב מניח נצילות זרם של \u2066100%\u2069. בפועל שוקעת פחות מתכת, ובכרום הרבה פחות. בפינות העובי גדול יותר, ובשקעים קטן יותר.')+'<br>'+L('M = '+M+', n = '+n+', ρ = '+rho+' g/cm³')+'</small>';
}

function calcAdhesive(){
  var l=parseFloat(document.getElementById('adh-l').value)||0;
  var w=parseFloat(document.getElementById('adh-w').value)||0;
  var t=parseFloat(document.getElementById('adh-t').value)||0.2;
  var rho=parseFloat(document.getElementById('adh-type').value)||1.2;
  var vol=(l*w*t)/1000; // cm³
  var mass=vol*rho;
  document.getElementById('adh-result').innerHTML=
    '<b>נפח:</b> '+vol.toFixed(3)+' cm³<br>'+
    '<b>משקל דבק:</b> '+mass.toFixed(2)+' גרם<br>'+
    '<b>+ פסולת 20%:</b> '+(mass*1.2).toFixed(2)+' גרם';
}
function calcLoctite(){
  var d=parseFloat(document.getElementById('ltk-d').value)||8, use=document.getElementById('ltk-use').value, en='he'==='en', L=function(x){return '\u2066'+x+'\u2069'};
  var N={222:['סגול, חוזק נמוך, עד \u2066M6\u2069','purple, low strength, up to M6','--purple'],243:['כחול, חוזק בינוני, \u2066M6–M20\u2069','blue, medium strength, M6–M20','--blue'],263:['אדום, חוזק גבוה, עד אינץ\u2019 אחד. פירוק בחימום','red, high strength, up to 1 in. Heat to remove','--red'],271:['אדום, חוזק גבוה, עד \u2066M25\u2069. פירוק בחימום','red, high strength, up to M25. Heat to remove','--red'],277:['אדום, חוזק גבוה, לברגים מעל \u2066M20\u2069','red, high strength, for bolts above M20','--red'],290:['ירוק, חודר להברגה שכבר הודקה','green, wicks into a tightened thread','--green']};
  var k=use==='wicking'?290:use==='micro'?(d<=6?222:0):use==='perm'?(d<6?0:d<=25?271:277):(d<6?222:d<=20?243:d<=25?263:277);
  var h=k?'<b>'+(en?'Suggestion:':'הצעה:')+'</b> <b style="color:var('+N[k][2]+')">'+L('Loctite '+k)+'</b>, '+N[k][en?1:0]:(use==='micro'?(en?'Above M6 choose another application.':'מעל \u2066M6\u2069 בוחרים יישום אחר.'):(en?'High strength on a bolt below M6 can break it on removal. Consider 222.':'חוזק גבוה בבורג קטן מ-\u2066M6\u2069 עלול לשבור אותו בפירוק. שוקלים \u2066222\u2069.'));
  document.getElementById('ltk-result').innerHTML=h+'<br><small style="color:var(--muted)">'+L('M'+d)+'. '+(en?'Per the Henkel guides. Confirm in the TDS.':'לפי מדריכי \u2066Henkel\u2069. מאמתים ב-\u2066TDS\u2069.')+'</small>';
}




function calcTUR(){
  var tol=parseFloat(document.getElementById('tur-tol').value)||0.1;
  var u=parseFloat(document.getElementById('tur-u').value)||0.008;
  var tur=tol/(2*u);
  var status=tur>=10?'✅ מצוין (ביטחוני/תעופה)':tur>=4?'✅ מקובל (ANSI Z540.3)':tur>=2?'⚠️ שקול Guard Banding':'❌ לא מקובל!';
  var col=tur>=4?'var(--green)':tur>=2?'var(--orange)':'var(--red)';
  document.getElementById('tur-result').innerHTML=
    '<b>TUR =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+tur.toFixed(1)+':1</span> — '+status+'<br>'+
    '<small style="color:var(--muted)">Tolerance='+tol+'mm | U='+u+'mm | TUR=T/(2U)</small>';
}
function calcDPMO(){
  var total=parseInt(document.getElementById('dpm-total').value)||1000;
  var def=parseInt(document.getElementById('dpm-def').value)||5;
  var opp=parseInt(document.getElementById('dpm-opp').value)||1;
  var dpmo=(def/(total*opp))*1000000;
  var fpy=((total-def)/total*100);
  var sigma_levels=[[3.4,6.0],[233,5.0],[6210,4.0],[66807,3.0],[308538,2.0],[691462,1.0]];
  var sigma=0;
  for(var s of sigma_levels){if(dpmo>=s[0]){sigma=s[1];break;}}
  document.getElementById('dpm-result').innerHTML=
    '<b>DPMO =</b> '+Math.round(dpmo).toLocaleString()+' &nbsp;|&nbsp; <b>FPY =</b> '+fpy.toFixed(2)+'%<br>'+
    '<b>רמת סיגמא ≈</b> <span style="color:var(--green);font-size:16px;font-weight:800">'+sigma+'σ</span><br>'+
    '<small style="color:var(--muted)">'+def+' פגמים / '+total+' יחידות / '+opp+' הזדמנויות</small>';
}
function calcSineBar(){
  var L=parseFloat(document.getElementById('sb-l').value)||200;
  var theta=parseFloat(document.getElementById('sb-angle').value)||15;
  var H=L*Math.sin(theta*Math.PI/180);
  var H_floor=Math.floor(H*1000)/1000;
  document.getElementById('sb-result').innerHTML=
    '<b>H = L × sin(θ) =</b> '+L+' × sin('+theta+'°) = <span style="color:var(--green);font-size:16px;font-weight:800">'+H.toFixed(3)+'mm</span><br>'+
    '<small style="color:var(--muted)">בנה Gauge Block Stack של '+H.toFixed(3)+'mm · Nominal: '+H_floor+'mm + '+(H-H_floor).toFixed(3)+'mm</small>';
}

function calcCpk(){
  var usl=parseFloat(document.getElementById('cpk-usl').value);
  var lsl=parseFloat(document.getElementById('cpk-lsl').value);
  var mu=parseFloat(document.getElementById('cpk-mean').value);
  var sigma=parseFloat(document.getElementById('cpk-sigma').value);
  if(!sigma||sigma<=0){document.getElementById('cpk-result').innerHTML='❌ σ חייב להיות חיובי';return;}
  var cp=(usl-lsl)/(6*sigma);
  var cpu=(usl-mu)/(3*sigma);
  var cpl=(mu-lsl)/(3*sigma);
  var cpk=Math.min(cpu,cpl);
  var status=cpk>=1.67?'✅ מצוין (תעופה/רפואה)':cpk>=1.33?'✅ טוב (תעשייה)':cpk>=1.0?'⚠️ מינימום':' ❌ לא כשיר!';
  var col=cpk>=1.33?'var(--green)':cpk>=1.0?'var(--orange)':'var(--red)';
  document.getElementById('cpk-result').innerHTML=
    '<b>Cp =</b> '+cp.toFixed(3)+' &nbsp;|&nbsp; <b>Cpk =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+cpk.toFixed(3)+'</span> — '+status+'<br>'+
    '<small style="color:var(--muted)">CPU='+cpu.toFixed(3)+' | CPL='+cpl.toFixed(3)+' | σ='+sigma+'</small>';
}
function calcGRR(){
  var tol=parseFloat(document.getElementById('grr-tol').value);
  var sig=parseFloat(document.getElementById('grr-sigma').value);
  if(!tol||tol<=0) return;
  var grr_pct=(5.15*sig/tol)*100;
  var status=grr_pct<10?'✅ מקובל':grr_pct<30?'⚠️ שיפור רצוי':'❌ לא מקובל!';
  var col=grr_pct<10?'var(--green)':grr_pct<30?'var(--orange)':'var(--red)';
  document.getElementById('grr-result').innerHTML=
    '<b>%GR&R =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+grr_pct.toFixed(1)+'%</span> — '+status+'<br>'+
    '<small style="color:var(--muted)">GR&R range='+( 5.15*sig).toFixed(4)+'mm | Tol='+tol+'mm | 5.15σ method</small>';
}
function calcAQL(){
  // ISO 2859-1 / MIL-STD-105E, single sampling, normal inspection (table II-A). Letters A..R without I and O.
  var en='he'==='en';
  var N=parseInt(document.getElementById('aql-n').value)||100;
  var aql=document.getElementById('aql-val').value, key=String(parseFloat(aql));
  var level=document.getElementById('aql-level').value;
  var L='ABCDEFGHJKLMNPQR'.split('');
  var size=[2,3,5,8,13,20,32,50,80,125,200,315,500,800,1250,2000];
  var top=[8,15,25,50,90,150,280,500,1200,3200,10000,35000,150000,500000,Infinity];
  var codes={I:'AABCCDEFGHJKLMN',II:'ABCDEFGHJKLMNPQ',III:'BCDEFGHJKLMNPQR'}[level];
  var zero={'0.065':10,'0.25':7,'1':4,'0.1':9,'0.15':8,'0.4':6,'0.65':5,'1.5':3,'2.5':2,'4':1,'6.5':0}[key]; // letter whose plan has Ac = 0
  var acs=[1,2,3,5,7,10,14,21];
  var r=0; while(N>top[r]) r++;
  var code=codes[r], i=L.indexOf(code), k=i-zero, j, ac;
  if(k<=1){ j=zero; ac=0; }                 // arrow to the Ac = 0 plan
  else if(k===2){ j=zero+3; ac=1; }         // arrow down to the Ac = 1 plan
  else if(k<=10){ j=i; ac=acs[k-3]; }
  else { j=zero+10; ac=21; }                // arrow up to the last plan
  var n=size[j], all=n>=N, moved=j!==i;
  var G='<span style="color:var(--green);font-size:16px;font-weight:800">';
  var h='<b>'+(en?'Code letter:':'אות קוד:')+'</b> '+code;
  if(all){ h+='<br>'+G+(en?'Inspect all '+N+' parts':'בודקים את כל '+N+' החלקים')+'</span><br>'+(en?'The plan needs a sample as large as the lot.':'התוכנית דורשת מדגם בגודל המנה.'); }
  else {
    h+=' &nbsp;|&nbsp; <b>'+(en?'Sample size:':'גודל המדגם:')+'</b> '+G+'\u2066n = '+n+'\u2069</span><br>'+
      '<b>'+(en?'Accept':'מקבלים')+'</b> '+(en?(ac===0?'only with no defectives':'with up to '+ac+' defective'):(ac===0?'רק בלי פגומים':ac===1?'עד פגום אחד':'עד '+ac+' פגומים'))+' &nbsp;|&nbsp; <b>'+(en?'Reject':'דוחים')+'</b> '+(en?'from '+(ac+1):'מ-'+(ac+1)+' ומעלה');
    if(moved) h+='<br><small>'+(en?'The table arrow points to the plan of letter '+L[j]+'.':'חץ בטבלה מפנה לתוכנית של האות '+L[j]+'.')+'</small>';
  }
  h+='<br><small style="color:var(--muted)">'+(en?'Single sampling, normal inspection, ISO 2859-1. ':'דגימה יחידה, בדיקה רגילה, לפי \u2066ISO 2859-1\u2069. ')+'\u2066AQL '+key+'%\u2069, '+(en?'level ':'רמה ')+'\u2066'+level+'\u2069, \u2066N = '+N+'\u2069. '+(en?'Confirm against the edition in your contract.':'מאמתים מול המהדורה שבחוזה.')+'</small>';
  document.getElementById('aql-result').innerHTML=h;
}



function showInsp(id,btn){
  document.querySelectorAll('.insp-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.insp-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('insp-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

function showChem(id,btn){
  document.querySelectorAll('.chem-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.chem-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('chem-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

function showMfg(id,btn){
  document.querySelectorAll('.mfg-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.mfg-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('mfg-'+id);
  if(el) el.classList.add('active');
  if(btn) btn.classList.add('active');
}

function showAm(id,btn){
  document.querySelectorAll('.am-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.am-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('am-'+id);
  if(el) el.classList.add('active');
  if(btn) btn.classList.add('active');
}


function show_pnc(id,btn){document.querySelectorAll('.pnc-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.pnc-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('pnc-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_jig(id,btn){document.querySelectorAll('.jig-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.jig-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('jig-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_prs(id,btn){document.querySelectorAll('.prs-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.prs-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('prs-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_fit(id,btn){document.querySelectorAll('.fit-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.fit-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('fit-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_am3d(id,btn){document.querySelectorAll('.am3d-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.am3d-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('am3d-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_inj(id,btn){document.querySelectorAll('.inj-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.inj-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('inj-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_mach(id,btn){document.querySelectorAll('.mach-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.mach-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('mach-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_cut(id,btn){document.querySelectorAll('.cut-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.cut-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('cut-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_bend(id,btn){document.querySelectorAll('.bend-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.bend-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('bend-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_cst(id,btn){document.querySelectorAll('.cst-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.cst-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('cst-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_frg(id,btn){document.querySelectorAll('.frg-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.frg-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('frg-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_rol(id,btn){document.querySelectorAll('.rol-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.rol-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('rol-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_grd(id,btn){document.querySelectorAll('.grd-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.grd-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('grd-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_edm3(id,btn){document.querySelectorAll('.edm3-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.edm3-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('edm3-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_coat(id,btn){document.querySelectorAll('.coat-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.coat-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('coat-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}

function show_ht(id,btn){document.querySelectorAll('.ht-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.ht-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('ht-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_wld(id,btn){document.querySelectorAll('.wld-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.wld-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('wld-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_thr(id,btn){document.querySelectorAll('.thr-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.thr-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('thr-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function show_gd(id,btn){document.querySelectorAll('.gd-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.gd-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('gd-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function toggleTheme(){
  document.body.classList.toggle('light-mode');document.documentElement.classList.toggle('light-mode');
  var isLight = document.body.classList.contains('light-mode');
  document.getElementById('theme-btn').textContent = isLight ? '🌙' : '☀️';
  localStorage.setItem('mh-theme', isLight ? 'light' : 'dark');
}
(function(){
  if(document.documentElement.classList.contains('light-mode')){
    document.body.classList.add('light-mode');
    var btn = document.getElementById('theme-btn');
    if(btn) btn.textContent = '🌙';
  }
})();

/* ============ GD&T INTERACTIVE WIDGETS (replaces static gdtAnimSVG) ============ */

var GDT_WCFG = {
  position:        {tpl:'A', label:'מרכז חור',  fcf:'⌖0.44 A|B|C', datum:true,
    explain:'מיקום מרכז החור נבדק ביחס למסגרת ייחוס (Datum A|B|C) — לא ביחס לחלק עצמו! הבדיקה המעשית: פין שיוצר במידה מדויקת חייב להיכנס דרך שני החורים המיושרים. ✛ = איפה שהחור אמור להיות, ● = איפה שהוא בפועל.'},
  concentricity:   {tpl:'A', label:'מרכז חתך',  fcf:'◎0.44 A',     datum:true,
    explain:'שונה ממיקום: כאן בודקים אם ציר קוטר קטן נשאר קואקסיאלי (על אותו ציר) עם קוטר גדול יותר שמגדיר את ה-Datum — לא התאמת הרכבה של שני חורים.'},
  symmetry:        {tpl:'E', label:'מישור חציוני', fcf:'⌯0.10 A', datum:true,
    explain:'שונה לגמרי ממיקום/ריכוזיות! אזור הסובלנות כאן הוא רצועה (Slab) דו-צדדית סביב מישור חציוני — לא גליל/מעגל. בודק שהחריץ ממורכז נכון בבלוק, לא מיקום נקודתי.'},
  flatness:        {tpl:'B', label:'שטחיות',   mode:'surface',
    explain:'משטח שלם (דו-ממדי) — כל נקודה על פני השטח נבדקת בנפרד. גרור שורה/עמודה כדי לבדוק נקודות שונות על אותו משטח.'},
  straightness:    {tpl:'B', label:'ישרות',    mode:'wave',
    explain:'קו בודד (קצה, ציר) — לא משטח שלם! זהו ההבדל המרכזי משטחיות. ללא Datum — נבדק עצמאית מול קו ישר מושלם.'},
  parallelism:     {tpl:'B', label:'מקביליות', mode:'partilt',
    explain:'משטח שרק זז מעלה/מטה בלי להיטות נשאר מקביל לחלוטין — זו לא כשל מקביליות! הכשל האמיתי הוא נטייה (זווית) — שים לב שבמרכז הסטייה כמעט אפסית, אבל בקצוות היא מקסימלית ובכיוונים מנוגדים.'},
  perpendicularity:{tpl:'B', label:'ניצבות',   mode:'tilt', nomAngle:90,
    explain:'המשטח נשאר קשיח וישר — הוא נוטה כמכלול סביב נקודת עיגון בבסיס. הזווית הנומינלית הנדרשת: 90° בדיוק מה-Datum.'},
  angularity:      {tpl:'B', label:'זוויתיות', mode:'tilt', nomAngle:30,
    explain:'זהה בעקרון לניצבות, אך הזווית הנומינלית הנדרשת אינה 90° אלא זווית אחרת (כאן 30°) ביחס ל-Datum.'},
  circularity:     {tpl:'C', label:'עגוליות',   sweep:false, datum:false},
  cylindricity:    {tpl:'C', label:'גליליות',    sweep:true,  datum:false},
  runout:          {tpl:'C', label:'זריקה',     sweep:false, datum:true,
    note:'שים לב: החלק מסתובב סביב ציר ה-Datum (לא סביב מרכזו האמיתי!) — לכן גם חתך עגול לחלוטין ייכשל אם הוא לא ממורכז על הציר.'},
  totalrunout:     {tpl:'C', label:'זריקה כוללת', sweep:true, datum:true,
    note:'כמו זריקה רגילה, אך שעון המדידה גם נע לאורך הגליל תוך כדי הסיבוב — לכן זה בודק גם עקמומיות/חרוט לאורך הציר, לא רק חתך בודד.'},
  profile:         {tpl:'D', label:'פרופיל קו',   datum:false,
    explain:'עקומה דו-ממדית (קו חתך בודד, כמו ישרות) חייבת להישאר בין שתי העקומות הכחולות המקווקוות — רצועה ברוחב t סביב הצורה הנומינלית.'},
  surfaceprofile:  {tpl:'D', mode:'surface', label:'פרופיל משטח', datum:true,
    explain:'משטח שלם (דו-ממדי, כמו שטחיות) — אך כאן הצורה הנומינלית חופשית/מעוקלת, לא שטוחה! הרצועה עוקבת אחרי קו המתאר, לא ישרה כמו בשטחיות.'}
};

function gdtAnimSVG(type){
  var c = GDT_WCFG[type];
  if(!c) return '';
  if(c.tpl==='A') return gdtTplA(type,c);
  if(c.tpl==='E') return gdtTplSym(type,c);
  if(c.tpl==='B' && c.mode==='surface') return gdtTplBSurface(type,c);
  if(c.tpl==='B') return gdtTplB(type,c);
  if(c.tpl==='C') return gdtTplC(type,c);
  if(c.tpl==='D' && c.mode==='surface') return gdtTplDSurface(type,c);
  if(c.tpl==='D') return gdtTplD(type,c);
  return '';
}

/* ---------- TEMPLATE A: deviation point + mating pin check (Position, Concentricity) ---------- */
function gdtTplA(type,c){
  var uid = 'gA'+Math.random().toString(36).slice(2,8);
  var isPosition = (type==='position');
  var datumSvg, contextSvg;
  if(isPosition){
    datumSvg =
       '<line x1="30" y1="228" x2="230" y2="228" stroke="var(--teal)" stroke-width="2.5"/>'
      +'<line x1="30" y1="228" x2="30" y2="40" stroke="var(--teal)" stroke-width="2.5"/>'
      +'<text x="230" y="240" text-anchor="end" font-size="9" fill="var(--teal)" font-weight="700">A</text>'
      +'<text x="18" y="44" text-anchor="end" font-size="9" fill="var(--teal)" font-weight="700">B</text>'
      +'<circle cx="30" cy="228" r="3" fill="var(--teal)"/>'
      +'<line x1="30" y1="228" x2="130" y2="228" stroke="var(--orange)" stroke-width="0.8" stroke-dasharray="2,2"/>'
      +'<line x1="130" y1="228" x2="130" y2="130" stroke="var(--orange)" stroke-width="0.8" stroke-dasharray="2,2"/>'
      +'<rect x="70" y="219" width="34" height="13" fill="var(--bg)" stroke="var(--orange)" stroke-width="0.8"/>'
      +'<text x="87" y="229" text-anchor="middle" font-size="8" fill="var(--orange)">50</text>'
      +'<rect x="121" y="170" width="34" height="13" fill="var(--bg)" stroke="var(--orange)" stroke-width="0.8"/>'
      +'<text x="138" y="180" text-anchor="middle" font-size="8" fill="var(--orange)">40</text>'
      +'<text x="130" y="256" text-anchor="middle" font-size="8" fill="var(--muted)">A|B = מסגרת ייחוס · מידות בסיסיות (בריבוע) → מיקום נומינלי</text>'
      // Nominal target marker (fixed, doesn't move) + deviation vector line
      +'<line class="devLine" x1="130" y1="130" x2="130" y2="130" stroke="var(--orange)" stroke-width="1.2"/>'
      +'<line x1="122" y1="130" x2="138" y2="130" stroke="var(--muted)" stroke-width="1.4"/>'
      +'<line x1="130" y1="122" x2="130" y2="138" stroke="var(--muted)" stroke-width="1.4"/>'
      +'<text x="150" y="118" font-size="8" fill="var(--muted)">✛ נומינלי (True Position)</text>';
    contextSvg = '';
  } else {
    // Concentricity: small side-view context showing 2 coaxial diameters + shared datum axis
    datumSvg =
       '<line x1="30" y1="130" x2="230" y2="130" stroke="var(--teal)" stroke-width="2.5"/>'
      +'<text x="222" y="122" font-size="9" fill="var(--teal)" font-weight="700">A</text>'
      +'<text x="130" y="256" text-anchor="middle" font-size="8" fill="var(--teal)">ציר Datum A = ציר הקוטר הגדול (ראה תרשים צד למעלה)</text>'
      +'<line x1="130" y1="122" x2="130" y2="138" stroke="var(--muted)" stroke-width="1.4"/>'
      +'<text x="150" y="118" font-size="8" fill="var(--muted)">✛ מרכז נומינלי (על ציר A)</text>';
    contextSvg =
       '<svg viewBox="0 0 260 60" width="100%" style="margin-bottom:6px">'
      +'<line x1="10" y1="30" x2="250" y2="30" stroke="var(--muted)" stroke-width="0.6" stroke-dasharray="2,2"/>'
      +'<rect x="10" y="12" width="140" height="36" fill="var(--card)" stroke="var(--text)" stroke-width="1.4"/>'
      +'<rect x="150" y="20" width="90" height="20" fill="var(--card)" stroke="var(--text)" stroke-width="1.4"/>'
      +'<text x="80" y="8" text-anchor="middle" font-size="8" fill="var(--teal)">קוטר גדול = מגדיר את Datum A</text>'
      +'<text x="195" y="8" text-anchor="middle" font-size="8" fill="var(--orange)">קוטר קטן = נבדק כאן ←</text>'
      +'</svg>';
  }
  return '<div class="gdt-widget" data-type="'+type+'" id="'+uid+'" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">'
  +'<div style="flex:1;min-width:220px">'
  +contextSvg
  +'<svg viewBox="0 0 260 270" width="100%">'
  +'<rect x="14" y="14" width="232" height="232" rx="8" fill="var(--card)" stroke="var(--border)"/>'
  +'<line x1="14" y1="130" x2="246" y2="130" stroke="var(--muted)" stroke-width="0.6" stroke-dasharray="3,3"/>'
  +'<line x1="130" y1="14" x2="130" y2="246" stroke="var(--muted)" stroke-width="0.6" stroke-dasharray="3,3"/>'
  +datumSvg
  +'<circle class="tz" cx="130" cy="130" r="22" fill="none" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="4,3"/>'
  +'<text x="155" y="112" font-size="8" fill="var(--blue)">אזור סובלנות</text>'
  +'<circle class="ho" cx="130" cy="130" r="12" fill="none" stroke="var(--text)" stroke-width="1.6"/>'
  +'<circle class="hc" cx="130" cy="130" r="2.6" fill="var(--text)"/>'
  +'<text x="130" y="14" text-anchor="middle" font-size="9" fill="var(--muted)">'+(isPosition?'מרכז החור':'מרכז החתך')+' בפועל (●) מול הנומינלי (✛)</text>'
  +'</svg>'
  +'<div style="font-size:10px;color:var(--muted);line-height:1.7;margin-top:4px">'+c.explain+'</div>'
  +'</div>'
  +'<div style="flex:1;min-width:220px">'
  +'<div style="font-size:11px;color:var(--muted);margin-bottom:4px">סטיית המרכז בפועל מהנומינלי (מ"מ)</div>'
  +'<input type="range" class="dv" min="0" max="35" value="10" step="1" style="width:100%" oninput="gdtAUpdate(this)">'
  +'<div style="font-size:11px;color:var(--muted);margin:10px 0 4px">כיוון הסטייה (מעלות)</div>'
  +'<input type="range" class="an" min="0" max="360" value="45" step="5" style="width:100%" oninput="gdtAUpdate(this)">'
  +'<div style="background:var(--card);border-radius:8px;padding:10px;margin-top:12px">'
  +'<div style="font-size:11px;color:var(--muted)">מרחק בפועל מהנומינלי · <bdi dir="ltr">'+c.fcf+'</bdi></div>'
  +'<div class="dvv" style="font-size:18px;font-weight:700;margin:2px 0">0.20mm</div>'
  +'<div class="st" style="font-size:12px;font-weight:600"></div></div>'
  +(isPosition?('<div style="font-size:11px;color:var(--muted);margin-top:10px">בדיקה מעשית — האם הפין הנגדי נכנס?</div>'
  +'<svg viewBox="0 0 220 60" width="100%">'
  +'<rect x="6" y="8" width="208" height="12" rx="3" fill="var(--card)" stroke="var(--border)" stroke-width="0.6"/>'
  +'<rect x="6" y="40" width="208" height="12" rx="3" fill="var(--card)" stroke="var(--border)" stroke-width="0.6"/>'
  +'<circle cx="110" cy="14" r="7" fill="none" stroke="var(--text)" stroke-width="1.2"/>'
  +'<circle class="pin" cx="110" cy="14" r="4.5" fill="var(--blue)"/>'
  +'<circle class="mh" cx="110" cy="46" r="7" fill="none" stroke="var(--text)" stroke-width="1.2"/>'
  +'<line class="pl" x1="110" y1="14" x2="110" y2="46" stroke="var(--blue)" stroke-width="0.8" stroke-dasharray="2,2"/>'
  +'</svg>')
  :('<div style="font-size:11px;color:var(--muted);margin-top:10px">בדיקה מעשית — מד רוטט הבודק יישור בין שני הקטרים</div>'
  +'<svg viewBox="0 0 220 60" width="100%">'
  +'<line x1="10" y1="30" x2="210" y2="30" stroke="var(--muted)" stroke-width="1"/>'
  +'<circle cx="60" cy="30" r="18" fill="none" stroke="var(--text)" stroke-width="1.4"/>'
  +'<circle class="smallD" cx="150" cy="30" r="10" fill="none" stroke="var(--text)" stroke-width="1.4"/>'
  +'<g class="gauge" transform="translate(150,10)">'
  +'<line x1="0" y1="0" x2="0" y2="-10" stroke="var(--muted)" stroke-width="1.4"/>'
  +'<circle cy="-14" r="6" fill="var(--card)" stroke="var(--text)" stroke-width="0.8"/>'
  +'<line class="ndl2" x1="0" y1="-14" x2="0" y2="-18" stroke="var(--red)" stroke-width="1"/>'
  +'</g></svg>'))
  +'</div></div>';
}
function gdtAUpdate(el){
  var w = el.closest('.gdt-widget');
  var dev = parseFloat(w.querySelector('.dv').value);
  var ang = parseFloat(w.querySelector('.an').value)*Math.PI/180;
  var tolR = 22, scale = tolR/22;
  var px = 130+dev*scale*Math.cos(ang), py = 130+dev*scale*Math.sin(ang);
  var mm = (dev/100).toFixed(2);
  var ho = w.querySelector('.ho'), hc = w.querySelector('.hc');
  ho.setAttribute('cx',px);ho.setAttribute('cy',py);
  hc.setAttribute('cx',px);hc.setAttribute('cy',py);
  var devLine = w.querySelector('.devLine');
  if(devLine){ devLine.setAttribute('x2',px); devLine.setAttribute('y2',py); }
  w.querySelector('.dvv').textContent = mm+'mm';
  var pass = dev<=tolR;
  var st = w.querySelector('.st');
  if(pass){st.textContent='בתוך הטווח — עומד בדרישה';st.style.color='var(--green)';ho.setAttribute('stroke','var(--green)');}
  else{st.textContent='חורג מהטווח — פסול!';st.style.color='var(--red)';ho.setAttribute('stroke','var(--red)');}
  var pin = w.querySelector('.pin');
  if(pin){
    var mh = w.querySelector('.mh'), pl = w.querySelector('.pl');
    if(pass){pin.setAttribute('fill','var(--green)');} else {pin.setAttribute('fill','var(--red)');}
    var mo = (dev/35)*5;
    mh.setAttribute('cx',110+mo); pl.setAttribute('x2',110+mo);
  }
  var smallD = w.querySelector('.smallD');
  if(smallD){
    var offY = (dev/35)*10*(ang>Math.PI?-1:1);
    smallD.setAttribute('cy',30+offY*0.3);
    var ndl2 = w.querySelector('.ndl2');
    if(ndl2){ ndl2.setAttribute('stroke', pass?'var(--green)':'var(--red)'); }
  }
}

function gdtTplSym(type,c){
  var uid = 'gSym'+Math.random().toString(36).slice(2,8);
  return '<div class="gdt-widget" data-type="'+type+'" id="'+uid+'" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">'
  +'<div style="flex:1;min-width:260px">'
  +'<svg viewBox="0 0 300 190" width="100%">'
  +'<rect x="30" y="30" width="240" height="130" fill="var(--card)" stroke="var(--text)" stroke-width="1.6"/>'
  +'<line x1="10" y1="95" x2="290" y2="95" stroke="var(--teal)" stroke-width="1.4" stroke-dasharray="5,3"/>'
  +'<text x="278" y="88" font-size="8" fill="var(--teal)" font-weight="700">A (מישור חציוני של הבלוק)</text>'
  +'<line class="tolHi" x1="30" y1="80" x2="270" y2="80" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
  +'<line class="tolLo" x1="30" y1="110" x2="270" y2="110" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
  +'<text x="278" y="83" font-size="8" fill="var(--blue)">אזור t</text>'
  +'<rect class="slot" x="80" y="80" width="140" height="30" fill="var(--bg)" stroke="var(--text)" stroke-width="1.8"/>'
  +'<line class="slotMid" x1="80" y1="95" x2="220" y2="95" stroke="var(--orange)" stroke-width="1.2" stroke-dasharray="3,2"/>'
  +'<text x="150" y="150" text-anchor="middle" font-size="9" fill="var(--muted)">מישור חציוני של החריץ (כתום) מול מישור חציוני של Datum A (טורקיז)</text>'
  +'<circle class="probeSym" cx="250" cy="95" r="5" fill="var(--red)"/>'
  +'</svg>'
  +'<div style="font-size:10px;color:var(--muted);line-height:1.7;margin-top:4px">'+c.explain+'</div>'
  +'</div>'
  +'<div style="flex:1;min-width:220px">'
  +'<div style="font-size:11px;color:var(--muted);margin-bottom:4px">היסט מישור חציוני של החריץ (מ"מ)</div>'
  +'<input type="range" class="symOff" min="-20" max="20" value="6" step="1" style="width:100%" oninput="gdtSymUpdate(this)">'
  +'<div style="background:var(--card);border-radius:8px;padding:10px;margin-top:12px">'
  +'<div style="font-size:11px;color:var(--muted)">היסט בפועל · <bdi dir="ltr">'+c.fcf+'</bdi></div>'
  +'<div class="dvv" style="font-size:18px;font-weight:700;margin:2px 0">0.00mm</div>'
  +'<div class="st" style="font-size:12px;font-weight:600"></div></div>'
  +'<div style="font-size:11px;color:var(--muted);margin-top:10px">שים לב: זה <b>לא</b> מעגל/פין — זו רצועה (Slab) דו-צדדית!</div>'
  +'</div></div>';
}
function gdtSymUpdate(el){
  var w = el.closest('.gdt-widget');
  var off = parseFloat(w.querySelector('.symOff').value);
  var slot = w.querySelector('.slot');
  var mid = w.querySelector('.slotMid');
  var probe = w.querySelector('.probeSym');
  var newY = 80+off;
  slot.setAttribute('y', newY);
  mid.setAttribute('y1', newY+15); mid.setAttribute('y2', newY+15);
  probe.setAttribute('cy', newY+15);
  var mm=(off/10).toFixed(2), tol=1.5, pass=Math.abs(off/10)<=tol;
  w.querySelector('.dvv').textContent=(off>=0?'+':'')+mm+'mm';
  var st=w.querySelector('.st');
  if(pass){st.textContent='בתוך רצועת הסובלנות — עובר';st.style.color='var(--green)';slot.setAttribute('stroke','var(--text)');probe.setAttribute('fill','var(--green)');}
  else{st.textContent='חורג מהרצועה — פסול!';st.style.color='var(--red)';slot.setAttribute('stroke','var(--red)');probe.setAttribute('fill','var(--red)');}
}


function gdtTplB(type,c){
  var uid='gB'+Math.random().toString(36).slice(2,8);
  var isWave = c.mode==='wave';
  var isShift = c.mode==='shift';
  var isTilt = c.mode==='tilt';
  var isParTilt = c.mode==='partilt';
  var svgInner;
  if(isWave){
    svgInner =
       '<line x1="20" y1="80" x2="280" y2="80" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
      +'<line x1="20" y1="120" x2="280" y2="120" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
      +'<path class="surf" d="M20,100 Q150,100 280,100" fill="none" stroke="var(--text)" stroke-width="2.2" stroke-linecap="round"/>'
      +'<rect x="20" y="150" width="260" height="10" rx="3" fill="var(--card)" stroke="var(--border)" stroke-width="0.6"/>'
      +'<text x="150" y="176" text-anchor="middle" font-size="9" fill="var(--muted)">משטח ייחוס (גרניט)</text>'
      +'<g class="probe"><line x1="0" y1="-34" x2="0" y2="0" stroke="var(--muted)" stroke-width="1.6"/>'
      +'<circle cx="0" cy="-38" r="8" fill="var(--card)" stroke="var(--text)" stroke-width="0.8"/>'
      +'<line class="ndl" x1="0" y1="-38" x2="0" y2="-44" stroke="var(--red)" stroke-width="1.2"/></g>';
  } else if(isShift){
    svgInner =
       '<line x1="20" y1="150" x2="280" y2="150" stroke="var(--teal)" stroke-width="2"/>'
      +'<text x="150" y="166" text-anchor="middle" font-size="9" fill="var(--teal)">Datum A</text>'
      +'<line x1="20" y1="80" x2="280" y2="80" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
      +'<line x1="20" y1="120" x2="280" y2="120" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
      +'<line class="surf" x1="20" y1="100" x2="280" y2="100" stroke="var(--text)" stroke-width="2.4" stroke-linecap="round"/>'
      +'<g class="probe"><line x1="0" y1="-34" x2="0" y2="0" stroke="var(--muted)" stroke-width="1.6"/>'
      +'<circle cx="0" cy="-38" r="8" fill="var(--card)" stroke="var(--text)" stroke-width="0.8"/>'
      +'<line class="ndl" x1="0" y1="-38" x2="0" y2="-44" stroke="var(--red)" stroke-width="1.2"/></g>';
  } else if(isParTilt){
    svgInner =
       '<line x1="20" y1="160" x2="280" y2="160" stroke="var(--teal)" stroke-width="2"/>'
      +'<text x="150" y="176" text-anchor="middle" font-size="9" fill="var(--teal)">Datum A</text>'
      +'<line class="tolHi" x1="20" y1="85" x2="280" y2="85" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
      +'<line class="tolLo" x1="20" y1="115" x2="280" y2="115" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
      +'<line class="surf" x1="20" y1="100" x2="280" y2="100" stroke="var(--text)" stroke-width="2.4" stroke-linecap="round"/>'
      +'<g class="probe"><line x1="0" y1="-34" x2="0" y2="0" stroke="var(--muted)" stroke-width="1.6"/>'
      +'<circle cx="0" cy="-38" r="8" fill="var(--card)" stroke="var(--text)" stroke-width="0.8"/>'
      +'<line class="ndl" x1="0" y1="-38" x2="0" y2="-44" stroke="var(--red)" stroke-width="1.2"/></g>';
  } else {
    svgInner =
       '<line x1="40" y1="160" x2="260" y2="160" stroke="var(--teal)" stroke-width="2"/>'
      +'<text x="150" y="176" text-anchor="middle" font-size="9" fill="var(--teal)">Datum A</text>'
      +'<line class="tolLo" x1="150" y1="160" x2="0" y2="0" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
      +'<line class="tolHi" x1="150" y1="160" x2="0" y2="0" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
      +'<line class="surf" x1="150" y1="160" x2="0" y2="0" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round"/>'
      +'<circle cx="150" cy="160" r="3" fill="var(--text)"/>'
      +'<circle class="probe" cx="0" cy="0" r="6" fill="var(--card)" stroke="var(--red)" stroke-width="1.6"/>';
  }
  return '<div class="gdt-widget" data-type="'+type+'" data-mode="'+c.mode+'" data-nom="'+(c.nomAngle||0)+'" id="'+uid+'" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">'
  +'<div style="flex:1;min-width:260px"><svg viewBox="0 0 300 190" width="100%">'+svgInner+'</svg>'
  +'<div style="font-size:10px;color:var(--muted);line-height:1.7;margin-top:4px">'+(c.explain||'')+'</div>'
  +'</div>'
  +'<div style="flex:1;min-width:220px">'
  +'<div style="font-size:11px;color:var(--muted);margin-bottom:4px">'+((isTilt||isParTilt)?'זווית נטייה (מעלות) — סביב '+(isParTilt?'מרכז המשטח':'נקודת עיגון'):(isShift?'הזזת המשטח כמכלול קשיח':'עקמומיות '+c.label+' בפועל'))+'</div>'
  +'<input type="range" class="bd" min="'+((isTilt||isParTilt)?-12:-35)+'" max="'+((isTilt||isParTilt)?12:35)+'" value="'+((isTilt||isParTilt)?4:10)+'" step="1" style="width:100%" oninput="gdtBUpdate(this)">'
  +'<div style="font-size:11px;color:var(--muted);margin:10px 0 4px">מיקום שעון המדידה '+((isTilt||isParTilt)?'לאורך המשטח (קצה=רגיש ביותר!)':'')+'</div>'
  +'<input type="range" class="ps" min="0" max="100" value="'+(isParTilt?90:60)+'" step="1" style="width:100%" oninput="gdtBUpdate(this)">'
  +'<div style="background:var(--card);border-radius:8px;padding:10px;margin-top:12px">'
  +'<div style="font-size:11px;color:var(--muted)">קריאת שעון מדידה (TIR)</div>'
  +'<div class="rv" style="font-size:18px;font-weight:700;margin:2px 0">0.00mm</div>'
  +'<div class="st" style="font-size:12px;font-weight:600"></div></div></div></div>';
}
function gdtBSurfY(xNorm,bend){ return 100+bend*Math.sin(xNorm*Math.PI); }
function gdtBUpdate(el){
  var w=el.closest('.gdt-widget');
  var mode=w.getAttribute('data-mode');
  var bend=parseFloat(w.querySelector('.bd').value);
  var pos=parseFloat(w.querySelector('.ps').value);
  var dev, mm, tol, pass;

  if(mode==='wave'){
    var pts=[];
    for(var i=0;i<=20;i++){var xn=i/20;pts.push((20+xn*260)+','+gdtBSurfY(xn,bend));}
    w.querySelector('.surf').setAttribute('d','M'+pts.join(' L'));
    var xn=pos/100, x=20+xn*260, y=gdtBSurfY(xn,bend);
    w.querySelector('.probe').setAttribute('transform','translate('+x+','+y+')');
    dev=y-100; tol=20;
  } else if(mode==='shift'){
    var y=100+bend;
    var surf=w.querySelector('.surf');
    surf.setAttribute('y1',y); surf.setAttribute('y2',y);
    var x=20+(pos/100)*260;
    w.querySelector('.probe').setAttribute('transform','translate('+x+','+y+')');
    dev=bend; tol=20;
  } else if(mode==='partilt'){
    var cx=150, cy=100, halfL=130;
    var rad=bend*Math.PI/180;
    var x1=cx-halfL*Math.cos(rad), y1=cy-halfL*Math.sin(rad);
    var x2=cx+halfL*Math.cos(rad), y2=cy+halfL*Math.sin(rad);
    var surf=w.querySelector('.surf');
    surf.setAttribute('x1',x1); surf.setAttribute('y1',y1);
    surf.setAttribute('x2',x2); surf.setAttribute('y2',y2);
    var f=pos/100;
    var px=x1+f*(x2-x1), py=y1+f*(y2-y1);
    w.querySelector('.probe').setAttribute('transform','translate('+px+','+py+')');
    dev=py-cy; tol=15;
  } else {
    var nom=parseFloat(w.getAttribute('data-nom'));
    var tolAngDeg=6;
    var pivotX=150, pivotY=160, L=140;
    var totalAngDeg = nom + bend;
    var rad = totalAngDeg*Math.PI/180;
    var ex = pivotX + L*Math.cos(rad), ey = pivotY - L*Math.sin(rad);
    w.querySelector('.surf').setAttribute('x2',ex); w.querySelector('.surf').setAttribute('y2',ey);
    var loRad=(nom-tolAngDeg)*Math.PI/180, hiRad=(nom+tolAngDeg)*Math.PI/180;
    w.querySelector('.tolLo').setAttribute('x2', pivotX+L*Math.cos(loRad));
    w.querySelector('.tolLo').setAttribute('y2', pivotY-L*Math.sin(loRad));
    w.querySelector('.tolHi').setAttribute('x2', pivotX+L*Math.cos(hiRad));
    w.querySelector('.tolHi').setAttribute('y2', pivotY-L*Math.sin(hiRad));
    var f=pos/100;
    var px=pivotX+f*L*Math.cos(rad), py=pivotY-f*L*Math.sin(rad);
    w.querySelector('.probe').setAttribute('cx',px); w.querySelector('.probe').setAttribute('cy',py);
    dev=bend; tol=tolAngDeg;
  }

  mm=(dev/10).toFixed(2);
  pass=Math.abs(dev)<=tol;
  if(mode==='tilt') w.querySelector('.rv').textContent=(dev>=0?'+':'')+dev.toFixed(1)+'°';
  else w.querySelector('.rv').textContent=(dev>=0?'+':'')+mm+'mm';

  var st=w.querySelector('.st');
  var surfEl=w.querySelector('.surf');
  var ndlOrProbe = w.querySelector('.ndl') || w.querySelector('.probe');
  if(pass){
    st.textContent='בתוך הטווח — עובר';st.style.color='var(--green)';
    surfEl.setAttribute('stroke','var(--text)');
    if(mode==='tilt'){w.querySelector('.probe').setAttribute('stroke','var(--green)');}
    else{ndlOrProbe.setAttribute('stroke','var(--green)');}
  } else {
    st.textContent='חורג מהטווח — פסול!';st.style.color='var(--red)';
    surfEl.setAttribute('stroke','var(--red)');
    if(mode==='tilt'){w.querySelector('.probe').setAttribute('stroke','var(--red)');}
    else{ndlOrProbe.setAttribute('stroke','var(--red)');}
  }
}

// Isometric-ish projection helper for surface-mode rendering
function gdtIsoPoint(i, j, height, ox, oy, cell){
  const ang = 28 * Math.PI/180;
  const x = ox + (i - j) * Math.cos(ang) * cell;
  const y = oy + (i + j) * Math.sin(ang) * cell - height;
  return [x, y];
}
function gdtSurfHeight(i, j, bend){
  return bend * Math.sin(i*1.15 + 0.3) * Math.cos(j*0.9 + 0.5);
}
function gdtBuildGridPath(bend, ox, oy, cell, n){
  let lines = '';
  // rows (varying j at fixed i)
  for(let i=0;i<n;i++){
    let pts=[];
    for(let j=0;j<n;j++){
      const h = gdtSurfHeight(i,j,bend);
      pts.push(gdtIsoPoint(i,j,h,ox,oy,cell));
    }
    lines += 'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L')+' ';
  }
  // cols (varying i at fixed j)
  for(let j=0;j<n;j++){
    let pts=[];
    for(let i=0;i<n;i++){
      const h = gdtSurfHeight(i,j,bend);
      pts.push(gdtIsoPoint(i,j,h,ox,oy,cell));
    }
    lines += 'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L')+' ';
  }
  return lines;
}
function gdtBuildPlanePath(zval, ox, oy, cell, n){
  // flat reference plane at constant height zval (a parallelogram outline)
  const corners = [[0,0],[n-1,0],[n-1,n-1],[0,n-1]];
  const pts = corners.map(([i,j])=>gdtIsoPoint(i,j,zval,ox,oy,cell));
  return 'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L')+' Z';
}

function gdtTplBSurface(type,c){
  const uid='gBs'+Math.random().toString(36).slice(2,8);
  return '<div class="gdt-widget" data-type="'+type+'" data-mode="surface" id="'+uid+'" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">'
  +'<div style="flex:1;min-width:260px"><svg viewBox="0 0 300 190" width="100%">'
  +'<path class="planeHi" d="" fill="none" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
  +'<path class="planeLo" d="" fill="none" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3"/>'
  +'<path class="gridMesh" d="" fill="none" stroke="var(--text)" stroke-width="1.4"/>'
  +'<circle class="probeDotS" cx="0" cy="0" r="5" fill="var(--red)" stroke="var(--card)" stroke-width="1"/>'
  +'<text x="150" y="182" text-anchor="middle" font-size="9" fill="var(--muted)">משטח שלם (רשת מדידה) — לא קו בודד!</text>'
  +'</svg>'
  +'<div style="font-size:10px;color:var(--muted);line-height:1.7;margin-top:4px">'+(c.explain||'')+'</div>'
  +'</div>'
  +'<div style="flex:1;min-width:220px">'
  +'<div style="font-size:11px;color:var(--muted);margin-bottom:4px">עקמומיות המשטח בפועל (בכל הכיוונים)</div>'
  +'<input type="range" class="bdS" min="-30" max="30" value="12" step="1" style="width:100%" oninput="gdtSurfUpdate(this)">'
  +'<div style="font-size:11px;color:var(--muted);margin:10px 0 4px">מיקום נקודת המדידה על הרשת (שורה,עמודה)</div>'
  +'<input type="range" class="psRow" min="0" max="3" value="1" step="1" style="width:100%" oninput="gdtSurfUpdate(this)">'
  +'<input type="range" class="psCol" min="0" max="3" value="2" step="1" style="width:100%;margin-top:6px" oninput="gdtSurfUpdate(this)">'
  +'<div style="background:var(--card);border-radius:8px;padding:10px;margin-top:12px">'
  +'<div style="font-size:11px;color:var(--muted)">קריאת שעון מדידה בנקודה זו</div>'
  +'<div class="rvS" style="font-size:18px;font-weight:700;margin:2px 0">0.00mm</div>'
  +'<div class="stS" style="font-size:12px;font-weight:600"></div></div></div></div>';
}

function gdtSurfUpdate(el){
  const w = el.closest('.gdt-widget');
  const bend = parseFloat(w.querySelector('.bdS').value);
  const row = parseInt(w.querySelector('.psRow').value);
  const col = parseInt(w.querySelector('.psCol').value);
  const ox=150, oy=95, cell=32, n=4;

  w.querySelector('.gridMesh').setAttribute('d', gdtBuildGridPath(bend, ox, oy, cell, n));
  w.querySelector('.planeHi').setAttribute('d', gdtBuildPlanePath(20, ox, oy, cell, n));
  w.querySelector('.planeLo').setAttribute('d', gdtBuildPlanePath(-20, ox, oy, cell, n));

  const h = gdtSurfHeight(row, col, bend);
  const [px,py] = gdtIsoPoint(row, col, h, ox, oy, cell);
  w.querySelector('.probeDotS').setAttribute('cx', px);
  w.querySelector('.probeDotS').setAttribute('cy', py);

  const mm=(h/10).toFixed(2), tol=20, pass=Math.abs(h)<=tol;
  w.querySelector('.rvS').textContent=(h>=0?'+':'')+mm+'mm';
  const st=w.querySelector('.stS');
  const mesh=w.querySelector('.gridMesh');
  const dot=w.querySelector('.probeDotS');
  if(pass){
    st.textContent='בתוך הטווח — עובר (בנקודה זו)';st.style.color='var(--green)';
    mesh.setAttribute('stroke','var(--text)'); dot.setAttribute('fill','var(--green)');
  } else {
    st.textContent='חורג מהטווח — פסול!';st.style.color='var(--red)';
    mesh.setAttribute('stroke','var(--red)'); dot.setAttribute('fill','var(--red)');
  }
}

function gdtTplC(type,c){
  var uid='gC'+Math.random().toString(36).slice(2,8);
  var cx1 = c.sweep?85:130;
  return '<div class="gdt-widget" data-type="'+type+'" data-sweep="'+(c.sweep?1:0)+'" id="'+uid+'" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">'
  +'<div style="flex:1;min-width:230px">'
  +'<svg viewBox="0 0 260 210" width="100%">'
  +(c.datum?'<line x1="10" y1="105" x2="250" y2="105" stroke="var(--teal)" stroke-width="0.8" stroke-dasharray="5,3"/><text x="14" y="99" font-size="8" fill="var(--teal)">ציר Datum</text>':'')
  +'<circle cx="'+cx1+'" cy="105" r="48" fill="none" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="3,3"/>'
  +'<circle cx="'+cx1+'" cy="105" r="32" fill="none" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="3,3"/>'
  +'<circle cx="'+cx1+'" cy="105" r="40" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-dasharray="1,3"/>'
  +'<line x1="'+cx1+'" y1="57" x2="'+cx1+'" y2="73" stroke="var(--orange)" stroke-width="1.2"/>'
  +'<line x1="'+(cx1-4)+'" y1="60" x2="'+(cx1+4)+'" y2="60" stroke="var(--orange)" stroke-width="1.2"/>'
  +'<line x1="'+(cx1-4)+'" y1="70" x2="'+(cx1+4)+'" y2="70" stroke="var(--orange)" stroke-width="1.2"/>'
  +'<text x="'+(cx1+8)+'" y="68" font-size="8" fill="var(--orange)">t (רוחב אזור)</text>'
  +'<g class="lobe" style="transform-origin:'+cx1+'px 105px">'
  +'<path class="lp" d="" fill="none" stroke="var(--text)" stroke-width="2.2"/></g>'
  +(c.sweep?('<circle cx="195" cy="105" r="48" fill="none" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="3,3"/>'
    +'<circle cx="195" cy="105" r="32" fill="none" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="3,3"/>'
    +'<circle cx="195" cy="105" r="40" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-dasharray="1,3"/>'
    +'<g class="lobe2" style="transform-origin:195px 105px"><path class="lp2" d="" fill="none" stroke="var(--text)" stroke-width="2.2"/></g>'):'')
  +'<circle class="probeDot" cx="'+(cx1+40)+'" cy="105" r="4" fill="var(--red)"/>'
  +'<text x="130" y="200" text-anchor="middle" font-size="9" fill="var(--muted)">'+(c.sweep?'שני חתכים לאורך הגליל':'חתך מסתובב מול שני מעגלים')+'</text>'
  +'</svg>'
  +'<div style="font-size:10px;color:var(--muted);line-height:1.7;margin-top:4px">'
  +'<span style="color:var(--blue)">◯ עיגול חיצוני</span> = הרדיוס <b>המרבי</b> המותר · '
  +'<span style="color:var(--blue)">◯ עיגול פנימי</span> = הרדיוס <b>המזערי</b> המותר<br>'
  +'הצורה בפועל (הקו הלבן) חייבת להישאר <b>כל הזמן</b> בין שני העיגולים — לא לגעת אף אחד מהם!'
  +(c.note?'<br><span style="color:var(--orange)">⚠ '+c.note+'</span>':'')
  +'</div></div>'
  +'<div style="flex:1;min-width:220px">'
  +'<div style="font-size:11px;color:var(--muted);margin-bottom:4px">מידת אי-עגוליות (Lobing) — גרור מעבר ל-8 כדי לראות כשל</div>'
  +'<input type="range" class="lb" min="0" max="12" value="4" step="0.5" style="width:100%" oninput="gdtCUpdate(this)">'
  +(c.sweep?'<div style="font-size:11px;color:var(--muted);margin:10px 0 4px">הפרש בין שני החתכים (גליות אורכית)</div><input type="range" class="ls" min="0" max="8" value="2" step="0.5" style="width:100%" oninput="gdtCUpdate(this)">':'')
  +'<div style="background:var(--card);border-radius:8px;padding:10px;margin-top:12px">'
  +'<div style="font-size:11px;color:var(--muted)">TIR — קריאה כוללת בסיבוב</div>'
  +'<div class="rv" style="font-size:18px;font-weight:700;margin:2px 0">0.00mm</div>'
  +'<div class="st" style="font-size:12px;font-weight:600"></div></div></div></div>';
}
function gdtLobePath(cx,lob,extra){
  var pts=[]; var n=48;
  for(var i=0;i<=n;i++){
    var a=i/n*2*Math.PI;
    var r=40+lob*Math.sin(3*a)+ (extra||0);
    pts.push((cx+r*Math.cos(a)).toFixed(1)+','+(105+r*Math.sin(a)).toFixed(1));
  }
  return 'M'+pts.join(' L')+'Z';
}
var gdtCSpin=0;
function gdtCUpdate(el){
  var w=el.closest('.gdt-widget');
  var lob=parseFloat(w.querySelector('.lb').value);
  var sweep = w.getAttribute('data-sweep')==='1';
  var cx1 = sweep?85:130;
  w.querySelector('.lp').setAttribute('d', gdtLobePath(cx1,lob));
  var maxDev = lob;
  if(sweep){
    var ls=parseFloat(w.querySelector('.ls').value);
    w.querySelector('.lp2').setAttribute('d', gdtLobePath(195,lob,ls));
    maxDev = lob+ls;
  }
  var mm=(maxDev/10).toFixed(2), tol=8, pass=maxDev<=tol;
  w.querySelector('.rv').textContent=mm+'mm';
  var st=w.querySelector('.st');
  var lp=w.querySelector('.lp'), lp2=w.querySelector('.lp2'), pd=w.querySelector('.probeDot');
  if(pass){st.textContent='בתוך הטווח — עובר';st.style.color='var(--green)';lp.setAttribute('stroke','var(--text)');pd.setAttribute('fill','var(--green)');if(lp2)lp2.setAttribute('stroke','var(--text)');}
  else{st.textContent='חורג מהטווח — פסול!';st.style.color='var(--red)';lp.setAttribute('stroke','var(--red)');pd.setAttribute('fill','var(--red)');if(lp2)lp2.setAttribute('stroke','var(--red)');}
}
setInterval(function(){
  gdtCSpin+=4;
  document.querySelectorAll('.gdt-widget[data-sweep] .lobe').forEach(function(g){g.style.transform='rotate('+gdtCSpin+'deg)';});
  document.querySelectorAll('.gdt-widget[data-sweep] .lobe2').forEach(function(g){g.style.transform='rotate('+(gdtCSpin+30)+'deg)';});
},60);

/* ---------- TEMPLATE D: profile curve vs band (Profile Line, Profile Surface) ---------- */
function gdtTplD(type,c){
  var uid='gD'+Math.random().toString(36).slice(2,8);
  return '<div class="gdt-widget" data-type="'+type+'" id="'+uid+'" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">'
  +'<div style="flex:1;min-width:260px">'
  +'<svg viewBox="0 0 300 170" width="100%">'
  +'<path class="nom" d="M20,80 C90,40 150,110 210,60 Q250,40 280,55" fill="none" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>'
  +'<path class="hib" d="" fill="none" stroke="var(--blue)" stroke-width="1" stroke-dasharray="3,2" opacity="0.5"/>'
  +'<path class="lob" d="" fill="none" stroke="var(--blue)" stroke-width="1" stroke-dasharray="3,2" opacity="0.5"/>'
  +'<path class="act" d="" fill="none" stroke="var(--text)" stroke-width="2.4" stroke-linecap="round"/>'
  +(c.datum?'<text x="150" y="150" text-anchor="middle" font-size="9" fill="var(--teal)">מיושר ביחס ל-Datum A|B</text>':'<text x="150" y="150" text-anchor="middle" font-size="9" fill="var(--muted)">פרופיל חופשי — ללא Datum</text>')
  +'</svg>'
  +'<div style="font-size:10px;color:var(--muted);line-height:1.7;margin-top:4px">'+(c.explain||'')+'</div>'
  +'</div>'
  +'<div style="flex:1;min-width:220px">'
  +'<div style="font-size:11px;color:var(--muted);margin-bottom:4px">סטיית '+c.label+' מהעקומה הנומינלית</div>'
  +'<input type="range" class="pd" min="0" max="20" value="8" step="1" style="width:100%" oninput="gdtDUpdate(this)">'
  +'<div style="background:var(--card);border-radius:8px;padding:10px;margin-top:12px">'
  +'<div style="font-size:11px;color:var(--muted)">סטייה מקסימלית מהפרופיל</div>'
  +'<div class="rv" style="font-size:18px;font-weight:700;margin:2px 0">0.00mm</div>'
  +'<div class="st" style="font-size:12px;font-weight:600"></div></div></div></div>';
}
function gdtNomY(xn){ return 80 + 30*Math.sin(xn*3.1) - 20*Math.sin(xn*1.4); }
function gdtDUpdate(el){
  var w=el.closest('.gdt-widget');
  var dev=parseFloat(w.querySelector('.pd').value);
  var nomPts=[],hiPts=[],loPts=[],actPts=[];
  for(var i=0;i<=24;i++){
    var xn=i/24, x=20+xn*260, ny=gdtNomY(xn);
    var wob = dev*Math.sin(xn*7+gdtCSpin*0.02);
    nomPts.push(x+','+ny.toFixed(1));
    hiPts.push(x+','+(ny-14).toFixed(1));
    loPts.push(x+','+(ny+14).toFixed(1));
    actPts.push(x+','+(ny+wob).toFixed(1));
  }
  w.querySelector('.hib').setAttribute('d','M'+hiPts.join(' L'));
  w.querySelector('.lob').setAttribute('d','M'+loPts.join(' L'));
  w.querySelector('.act').setAttribute('d','M'+actPts.join(' L'));
  var mm=(dev/10).toFixed(2), tol=14, pass=dev<=tol;
  w.querySelector('.rv').textContent=mm+'mm';
  var st=w.querySelector('.st'), act=w.querySelector('.act');
  if(pass){st.textContent='בתוך רצועת הסובלנות — עובר';st.style.color='var(--green)';act.setAttribute('stroke','var(--text)');}
  else{st.textContent='חורג מהרצועה — פסול!';st.style.color='var(--red)';act.setAttribute('stroke','var(--red)');}
}
setInterval(function(){
  document.querySelectorAll('.gdt-widget .act').forEach(function(a){
    var w=a.closest('.gdt-widget'); var inp=w.querySelector('.pd'); if(inp) gdtDUpdate(inp);
  });
},80);

function gdtProfNominal(i,j){ return 8*Math.sin(i*0.9+0.3)*Math.cos(j*0.7); }
function gdtProfActual(i,j,dev){ return gdtProfNominal(i,j) + dev*Math.sin(i*1.4+0.6)*Math.cos(j*1.2+0.1); }
function gdtBuildGridPathFn(heightFn, ox, oy, cell, n){
  var lines='';
  for(var i=0;i<n;i++){
    var pts=[];
    for(var j=0;j<n;j++){ pts.push(gdtIsoPoint(i,j,heightFn(i,j),ox,oy,cell)); }
    lines += 'M'+pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' L')+' ';
  }
  for(var j2=0;j2<n;j2++){
    var pts2=[];
    for(var i2=0;i2<n;i2++){ pts2.push(gdtIsoPoint(i2,j2,heightFn(i2,j2),ox,oy,cell)); }
    lines += 'M'+pts2.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' L')+' ';
  }
  return lines;
}

function gdtTplDSurface(type,c){
  var uid='gDs'+Math.random().toString(36).slice(2,8);
  return '<div class="gdt-widget" data-type="'+type+'" data-mode="dsurface" id="'+uid+'" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">'
  +'<div style="flex:1;min-width:260px"><svg viewBox="0 0 300 190" width="100%">'
  +'<path class="planeHi" d="" fill="none" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>'
  +'<path class="planeLo" d="" fill="none" stroke="var(--blue)" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>'
  +'<path class="gridMesh" d="" fill="none" stroke="var(--text)" stroke-width="1.4"/>'
  +'<circle class="probeDotS" cx="0" cy="0" r="5" fill="var(--red)" stroke="var(--card)" stroke-width="1"/>'
  +'<text x="150" y="180" text-anchor="middle" font-size="9" fill="var(--teal)">משטח שלם — הרצועה עוקבת אחרי הצורה החופשית (לא שטוחה!)</text>'
  +'</svg>'
  +'<div style="font-size:10px;color:var(--muted);line-height:1.7;margin-top:4px">'+(c.explain||'')+'</div>'
  +'</div>'
  +'<div style="flex:1;min-width:220px">'
  +'<div style="font-size:11px;color:var(--muted);margin-bottom:4px">סטיית המשטח מהצורה הנומינלית (בכל הכיוונים)</div>'
  +'<input type="range" class="pdS" min="0" max="30" value="8" step="1" style="width:100%" oninput="gdtProfSurfUpdate(this)">'
  +'<div style="font-size:11px;color:var(--muted);margin:10px 0 4px">מיקום נקודת המדידה על הרשת (שורה,עמודה)</div>'
  +'<input type="range" class="psRowP" min="0" max="3" value="1" step="1" style="width:100%" oninput="gdtProfSurfUpdate(this)">'
  +'<input type="range" class="psColP" min="0" max="3" value="2" step="1" style="width:100%;margin-top:6px" oninput="gdtProfSurfUpdate(this)">'
  +'<div style="background:var(--card);border-radius:8px;padding:10px;margin-top:12px">'
  +'<div style="font-size:11px;color:var(--muted)">סטייה בנקודה זו מהצורה הנומינלית</div>'
  +'<div class="rvS" style="font-size:18px;font-weight:700;margin:2px 0">0.00mm</div>'
  +'<div class="stS" style="font-size:12px;font-weight:600"></div></div></div></div>';
}
function gdtProfSurfUpdate(el){
  var w=el.closest('.gdt-widget');
  var dev=parseFloat(w.querySelector('.pdS').value);
  var row=parseInt(w.querySelector('.psRowP').value);
  var col=parseInt(w.querySelector('.psColP').value);
  var ox=150, oy=95, cell=32, n=4;

  w.querySelector('.gridMesh').setAttribute('d', gdtBuildGridPathFn(function(i,j){return gdtProfActual(i,j,dev);}, ox,oy,cell,n));
  w.querySelector('.planeHi').setAttribute('d', gdtBuildGridPathFn(function(i,j){return gdtProfNominal(i,j)+20;}, ox,oy,cell,n));
  w.querySelector('.planeLo').setAttribute('d', gdtBuildGridPathFn(function(i,j){return gdtProfNominal(i,j)-20;}, ox,oy,cell,n));

  var actualH = gdtProfActual(row,col,dev);
  var nomH = gdtProfNominal(row,col);
  var diff = actualH - nomH;
  var pt = gdtIsoPoint(row,col,actualH,ox,oy,cell);
  w.querySelector('.probeDotS').setAttribute('cx', pt[0]);
  w.querySelector('.probeDotS').setAttribute('cy', pt[1]);

  var mm=(diff/10).toFixed(2), tol=20, pass=Math.abs(diff)<=tol;
  w.querySelector('.rvS').textContent=(diff>=0?'+':'')+mm+'mm';
  var st=w.querySelector('.stS');
  var mesh=w.querySelector('.gridMesh');
  var dot=w.querySelector('.probeDotS');
  if(pass){
    st.textContent='בתוך רצועת הסובלנות — עובר';st.style.color='var(--green)';
    mesh.setAttribute('stroke','var(--text)'); dot.setAttribute('fill','var(--green)');
  } else {
    st.textContent='חורג מהרצועה — פסול!';st.style.color='var(--red)';
    mesh.setAttribute('stroke','var(--red)'); dot.setAttribute('fill','var(--red)');
  }
}

// Lazy-loaded tabs cache
const _tabCache = {};
const _lazyTabs = {"chem":"data/chem.html","corrosion":"data/corrosion.html","springs":"data/springs.html","seals":"data/seals.html","bearings":"data/bearings.html","gears":"data/gears.html","hydraulics":"data/hydraulics.html","stress":"data/stress.html","fmea":"data/fmea.html","changes":"data/changes.html","fasteners":"data/fasteners.html","standards":"data/standards.html","surface":"data/surface.html","tol":"data/tol.html","welding":"data/welding.html","materials":"data/materials.html","heat":"data/heat.html","machining":"data/machining.html","coatings":"data/coatings.html","gdt":"data/gdt.html","threads":"data/threads.html","inspection":"data/inspection.html","mfgtech":"data/mfgtech.html","glossary":"data/glossary.html","inserts":"data/inserts.html","calc":"data/calc.html","pressure":"data/pressure.html","dfm":"data/dfm.html","pricing":"data/pricing.html"};

async function _loadTab(id) {
  const sec = document.getElementById('sec-'+id);
  if (!sec || _tabCache[id]) return;
  const url = _lazyTabs[id];
  if (!url) return;
  try {
    const r = await fetch(url + '?v=33');
    if (!r.ok) throw new Error(r.status);
    const html = await r.text();
    // Regex-based extraction: get everything between outer div tags
    // This is 100% reliable and bypasses all browser HTML parsing quirks
    const firstClose = html.indexOf('>');
    const lastOpen = html.lastIndexOf('</div>');
    if (firstClose > 0 && lastOpen > firstClose) {
      sec.innerHTML = html.slice(firstClose + 1, lastOpen);
    } else {
      sec.innerHTML = html;
    }
    _tabCache[id] = true;
    // Run tab-specific initializers
    if (id === 'materials') {
      if (typeof initMaterials === 'function') { setTimeout(initMaterials, 0); setTimeout(initMatCats, 10); }
    }
    if (id === 'glossary') {
      setTimeout(function(){ if(typeof filterG==='function') filterG(); }, 50);
    }
    // Auto-activate first sub-tab by explicit ID (לא selector)
    const tabFirstIds = {
      'chem':'adhesives','inspection':'gauges','gears':'types','springs':'types','inserts':'helicoil','standards':'gdt_std','surface':'params','pricing':'calc','calc':'machining','seals':'oring','hydraulics':'basics','dfm':'principles','pressure':'hydro','bearings':'types','gdt':'symbols',
      'welding':'mig','fasteners':'bolts','tol':'it','machining':'vc','stress':'beams','fmea':'rpn','changes':'eco','heat':'anneal','coatings':'anod','threads':'iso'
    };
    if (tabFirstIds[id]) {
      setTimeout(function(){
        // Init data-driven sections
        if (id === 'gdt' && typeof initGDT === 'function') initGDT();
        const showFns = {
          'chem': showChem, 'inspection': showInsp, 'gears': showGear,
          'bearings': showBear, 'gdt': show_gd,
          'welding': show_wld, 'heat': show_ht, 'coatings': show_coat,
          'threads': show_thr, 'springs': showSpr, 'inserts': showIns,
          'standards': showStd, 'fasteners': showFst, 'tol': showTol, 'machining': showMch, 'stress': showStr, 'fmea': showFma, 'changes': showChg, 'mfgtech': showMfg,
          'surface': showSrf, 'seals': showSl, 'hydraulics': showHy, 'pricing': showPrc, 'dfm': showDfm,
          'pressure': showPrs, 'calc': showCalc
        };
        const fn = showFns[id];
        if (fn) fn(tabFirstIds[id]);
        // אתחול מחשבון תמחיר
        if (id === 'pricing') { setTimeout(function(){ if(typeof calcFullPrice==='function') calcFullPrice(); }, 80); }
        // אתחול מחשבונים
        if (id === 'calc') { setTimeout(function(){ if(typeof showCalc==='function') showCalc('machining'); }, 80); }
      }, 60);
    }
  } catch(e) {
    sec.innerHTML = '<div style="padding:40px;text-align:center;color:var(--red)">❌ שגיאה בטעינת הלשונית: '+e.message+'</div>';
  }
}

function initMatCats(){
 if(typeof filterG==='function') filterG(); }



function openMat(matId) {
  if (!matId) return;
  // חפש כרטיס חומר לפי data-id
  const card = document.querySelector('.mat-card[data-id="'+matId+'"]');
  if (card) {
    card.scrollIntoView({behavior:'smooth', block:'center'});
    setTimeout(function(){ card.click(); }, 200);
  } else {
    // כרטיס לא קיים - אולי פילטר מסתיר אותו, אפס פילטרים
    const all = document.querySelector('[data-cat="הכל"]') ||
                document.querySelector('.cat-chip');
    if (all) all.click();
    setTimeout(function(){
      const c2 = document.querySelector('.mat-card[data-id="'+matId+'"]');
      if (c2) { c2.scrollIntoView({behavior:'smooth',block:'center'}); setTimeout(()=>c2.click(),200); }
    }, 300);
  }
}

// ═══ SMART NAVIGATION ═══
function navigateToResult(tab, sub, anchor) {
  // סגור חיפוש
  document.getElementById('soverlay').classList.remove('active');
  document.getElementById('gsearch').value = '';
  
  // פונקציות sub-tab לפי tab
  const SUB_FNS = {
    inspection: typeof showInsp !== 'undefined' ? showInsp : null,
    chem:       typeof showChem !== 'undefined' ? showChem : null,
    coatings:   typeof show_coat !== 'undefined' ? show_coat : null,
    heat:       typeof show_ht !== 'undefined' ? show_ht : null,
    welding:    typeof show_wld !== 'undefined' ? show_wld : null,
    threads:    typeof show_thr !== 'undefined' ? show_thr : null,
    mfgtech:    typeof showMfg !== 'undefined' ? showMfg : null,
    gdt:        typeof show_gd !== 'undefined' ? show_gd : null,
    dfm:        typeof showDfm !== 'undefined' ? showDfm : null,
    pressure:  typeof showPrs !== 'undefined' ? showPrs : null,
    surface:  typeof showSrf !== 'undefined' ? showSrf : null,
    pricing:   typeof showPrc !== 'undefined' ? showPrc : null,
    calc:       typeof showCalc !== 'undefined' ? showCalc : null,
    standards:  typeof showStd !== 'undefined' ? showStd : null,
    inserts:    typeof showIns !== 'undefined' ? showIns : null,
    springs:    typeof showSpr !== 'undefined' ? showSpr : null,
    gears:      typeof showGear !== 'undefined' ? showGear : null,
    bearings:   typeof showBear !== 'undefined' ? showBear : null,
  };
  
  function goToSub() {
    // חומר — פתח פרטים ישירות
    if (anchor && tab === 'materials') {
      setTimeout(function(){ openMat(anchor); }, 100);
      return;
    }
    // מילון — פתח את המונח הספציפי ישירות
    if (anchor && tab === 'glossary') {
      setTimeout(function(){ showSingleGlossTerm(decodeURIComponent(anchor)); }, 100);
      return;
    }
    const fn = SUB_FNS[tab];
    if (fn && sub) {
      fn(sub);
      if (anchor) {
        setTimeout(function(){
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({behavior:'smooth', block:'center'});
        }, 150);
      } else {
        setTimeout(function(){ window.scrollTo({top:0,behavior:'smooth'}); }, 100);
      }
    } else {
      setTimeout(function(){ window.scrollTo({top:0,behavior:'smooth'}); }, 100);
    }
  }
  
  // אם ה-lazy tab כבר loaded
  if (!_lazyTabs[tab] || _tabCache[tab]) {
    showTab(tab);
    setTimeout(goToSub, 80);
  } else {
    // Lazy load — המתן לטעינה
    showTab(tab);
    const t0 = Date.now();
    const wait = setInterval(function(){
      if (_tabCache[tab] || Date.now()-t0 > 5000) {
        clearInterval(wait);
        setTimeout(goToSub, 80);
      }
    }, 50);
  }
}






function showStd(id,btn){
  document.querySelectorAll('.std-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.std-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('std-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

function showIns(id,btn){
  document.querySelectorAll('.ins-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.ins-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('ins-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}
function showFst(id,btn){document.querySelectorAll('.fst-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.fst-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('fst-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function showTol(id,btn){document.querySelectorAll('.tol-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.tol-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('tol-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function showMch(id,btn){document.querySelectorAll('.mch-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.mch-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('mch-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function showStr(id,btn){document.querySelectorAll('.str-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.str-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('str-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function showFma(id,btn){document.querySelectorAll('.fma-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.fma-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('fma-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function showChg(id,btn){document.querySelectorAll('.chg-sec').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.chg-tab').forEach(t=>t.classList.remove('active'));var el=document.getElementById('chg-'+id);if(el)el.classList.add('active');if(btn)btn.classList.add('active');}
function calcInsDrill(){
  const vals=(document.getElementById('ins-size').value||'6,1.0,6.3').split(',');
  const d=parseFloat(vals[0]),pitch=parseFloat(vals[1]),sti=parseFloat(vals[2]);
  const mult=parseFloat(document.getElementById('ins-depth-mult').value)||1.5;
  const depth=(d*mult).toFixed(1);
  const std=(d-pitch).toFixed(2);
  document.getElementById('ins-result').innerHTML=
    '<b>M'+d+'×'+pitch+'</b><br>'+
    '🔩 <b>STI Drill:</b> <span style="color:var(--green);font-size:16px;font-weight:800">'+sti+'mm</span><br>'+
    '📏 <b>Standard Drill:</b> <span style="color:var(--muted)">'+std+'mm (לא ל-STI!)</span><br>'+
    '📐 <b>עומק '+mult+'D:</b> <span style="color:var(--blue);font-weight:700">'+depth+'mm</span><br>'+
    '<small style="color:var(--muted)">STI Tap בלבד! Standard Tap לא יתאים</small>';
}
function calcRivetNut(){
  const vals=(document.getElementById('rn-size').value||'5,7.1').split(',');
  const size=parseInt(vals[0]),hole=parseFloat(vals[1]);
  const type=document.getElementById('rn-type').value;
  const thick=parseFloat(document.getElementById('rn-thick').value)||2.0;
  const grips={'3':[0,2],'4':[0,3],'5':[0,3.5],'6':[0,4],'8':[0,5],'10':[0,6],'12':[0,6.5]};
  const g=grips[size]||[0,4];
  const ok=thick>=g[0]&&thick<=g[1];
  const col=ok?'var(--green)':'var(--red)';
  document.getElementById('rn-result').innerHTML=
    (type==='hex'?'<b>חור:</b> משושה, מידות לפי גיליון היצרן<br>':'<b>קוטר חור:</b> <span style="color:var(--green);font-size:16px;font-weight:800">'+hole+'mm</span><br>')+
    '<b>סוג:</b> '+type+'<br>'+
    '<b>עובי '+thick+'mm:</b> <span style="color:'+col+';font-weight:700">'+(ok?'✅ בטווח ('+g[0]+'-'+g[1]+'mm)':'❌ מחוץ לטווח!')+'</span><br>'+
    '<small style="color:var(--muted)">בדוק Pull Force לפי חברת הייצור</small>';
}

function showSpr(id,btn){
  document.querySelectorAll('.spr-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.spr-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('spr-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}
function calcSpringFull(){
  const d=parseFloat(document.getElementById('sp-d').value)||3;
  const D=parseFloat(document.getElementById('sp-D').value)||25;
  const n=parseFloat(document.getElementById('sp-n').value)||8;
  const G=parseFloat(document.getElementById('sp-G').value)||80;
  const F=parseFloat(document.getElementById('sp-f').value)||100;
  const C=D/d;
  const Kw=(4*C-1)/(4*C-4)+0.615/C;
  const k=G*1000*Math.pow(d,4)/(8*Math.pow(D,3)*n);
  const delta=F/k;
  const tau=Kw*8*F*D/(Math.PI*Math.pow(d,3));
  const col='var(--blue)';
  document.getElementById('sp-result').innerHTML=
    '<b>C =</b> '+C.toFixed(2)+' &nbsp;|&nbsp; <b>Kw =</b> '+Kw.toFixed(3)+'<br>'+
    '<b>k =</b> '+k.toFixed(2)+' N/mm &nbsp;|&nbsp; <b>δ =</b> '+delta.toFixed(2)+' mm<br>'+
    '<b>τ =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+tau.toFixed(0)+'</span> MPa<br>'+
    '<small style="color:var(--muted)">'+((C<4||C>12)?'⚠️ C='+C.toFixed(1)+' מחוץ לטווח 4-12!':'✅ C אידיאלי')+'<br>משווים ל-\u2066τ\u2069 המותר של החוט בקוטר הזה (בערך \u20660.45 × Sut\u2069 בעומס סטטי).</small>';
}
function calcTorsionSpr(){
  const d=parseFloat(document.getElementById('st-d').value)||3;
  const D=parseFloat(document.getElementById('st-D').value)||25;
  const n=parseFloat(document.getElementById('st-n').value)||8;
  const E=parseFloat(document.getElementById('st-E').value)||207;
  const T=parseFloat(document.getElementById('st-T').value)||500;
  const C=D/d;
  const Ki=(4*C*C-C-1)/(4*C*(C-1));
  const k_theta=E*1000*Math.pow(d,4)/(10.8*D*n);
  const theta=T/k_theta;
  const sigma=Ki*32*T/(Math.PI*Math.pow(d,3));
  const col='var(--blue)';
  document.getElementById('st-result').innerHTML=
    '<b>Ki =</b> '+Ki.toFixed(3)+' &nbsp;|&nbsp; <b>k_θ =</b> '+k_theta.toFixed(2)+' N·mm/°<br>'+
    '<b>θ =</b> '+theta.toFixed(1)+'° &nbsp;|&nbsp; '+
    '<b>σ =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+sigma.toFixed(0)+'</span> MPa';
}

function showGear(id,btn){
  document.querySelectorAll('.gear-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.gear-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('gear-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}
function calcPlanetary(){
  const zS=parseInt(document.getElementById('pl-zs').value)||20;
  const zP=parseInt(document.getElementById('pl-zp').value)||20;
  const n=parseFloat(document.getElementById('pl-n').value)||1450;
  const zR=zS+2*zP;
  const i=1+zR/zS;
  const n_out=n/i;
  document.getElementById('pl-result').innerHTML=
    '<b>Ring zR =</b> '+zR+' שיניים<br>'+
    '<b>יחס העברה i =</b> <span style="color:var(--green);font-size:16px;font-weight:800">'+i.toFixed(2)+':1</span><br>'+
    '<b>n_out =</b> '+n_out.toFixed(1)+' RPM<br>'+
    '<small style="color:var(--muted)">Ring קבוע, Sun=כניסה, Carrier=יציאה</small>';
}

function showBear(id,btn){
  document.querySelectorAll('.bear-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.bear-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('bear-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}


function calcBearFull(){
  const C=parseFloat(document.getElementById('bc-c').value)||25.5;
  const Fr=parseFloat(document.getElementById('bc-fr').value)||5000;
  const Fa=parseFloat(document.getElementById('bc-fa').value)||1000;
  const e=parseFloat(document.getElementById('bc-e').value)||0.30;
  const Y=parseFloat(document.getElementById('bc-y').value)||1.8;
  const n=parseFloat(document.getElementById('bc-n').value)||1450;
  const p=parseFloat(document.getElementById('bc-type').value)||3;
  const X=Fa/Fr>e?0.56:1.0;
  const Yf=Fa/Fr>e?Y:0;
  const P=(X*Fr+Yf*Fa)/1000;
  const L10=Math.pow(C/P,p);
  const L10h=L10*1e6/(60*n);
  const col=L10h>20000?'var(--green)':L10h>5000?'var(--orange)':'var(--red)';
  document.getElementById('bc-result').innerHTML=
    '<b>P =</b> '+P.toFixed(2)+'kN &nbsp;|&nbsp; <b>L10 =</b> '+L10.toFixed(0)+'M סיבובים<br>'+
    '<b>L10h =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+Math.round(L10h).toLocaleString()+'</span> שעות<br>'+
    '<small style="color:var(--muted)">X='+X+' Y='+Yf.toFixed(1)+' p='+p+'</small>';
}
function calcNdm(){
  const d=parseFloat(document.getElementById('ndm-d').value)||25;
  const D=parseFloat(document.getElementById('ndm-D').value)||52;
  const n=parseFloat(document.getElementById('ndm-n').value)||12000;
  const dm=(d+D)/2;
  const ndm=n*dm;
  const status=ndm<=300000?'גריז כללי, כמו ⁦LGMT 2⁩':ndm<=700000?'גריז למהירות גבוהה':'גריז מיוחד או שמן';
  const col=ndm<=300000?'var(--green)':ndm<=700000?'var(--orange)':'var(--red)';
  document.getElementById('ndm-result').innerHTML=
    '<b>dm =</b> '+dm+'mm &nbsp;|&nbsp; <b>n×dm =</b> <span style="color:'+col+';font-size:16px;font-weight:800">'+Math.round(ndm).toLocaleString()+'</span> — '+status;
}
function decodeBearFull(){
  const num=document.getElementById('bc-num').value.trim().toUpperCase();
  decodeBearingNum(num,'bc-decode');
}
function decodeBearingNum(num,targetId){
  const el=document.getElementById(targetId||'br-decode');
  if(!num||num.length<3){el.innerHTML='הכנס מספר מסב';return;}
  let out=[];
  // Bore decode
  const boreCode=num.replace(/[^0-9]/g,'').slice(-2);
  const boreNum=parseInt(boreCode);
  let bore='?';
  if(boreNum<=3){bore=['10','12','15','17'][boreNum]+'mm';}
  else{bore=(boreNum*5)+'mm';}
  // Type
  let type='?';
  const first=num[0];
  if(first==='6')type='Deep Groove Ball';
  else if(first==='7')type='Angular Contact Ball';
  else if(first==='1')type='Self-Aligning Ball';
  else if(first==='2')type='Spherical Roller';
  else if(first==='3')type='Tapered Roller';
  else if(first==='5')type='Thrust Ball';
  else if(num.startsWith('NU'))type='Cylindrical Roller (NU — ללא צירית)';
  else if(num.startsWith('NJ'))type='Cylindrical Roller (NJ — צירית חלקית)';
  else if(num.startsWith('NA'))type='Needle Roller (עם טבעת פנימית)';
  else if(num.startsWith('NK'))type='Needle Roller (ללא טבעת פנימית)';
  // Series
  let series='?';
  const s=num.replace(/[^0-9]/g,'')[0];
  if(s==='0'||s==='1')series='קל מיוחד';
  else if(s==='2')series='קל';
  else if(s==='3')series='בינוני';
  else if(s==='4')series='כבד';
  // Seals
  let seals='-';
  if(num.includes('2RS'))seals='אטמי גומי שני צדדים (2RS)';
  else if(num.includes('RS'))seals='אטם גומי צד אחד';
  else if(num.includes('ZZ'))seals='מגן מתכת שני צדדים (ZZ)';
  else if(num.includes('Z'))seals='מגן מתכת צד אחד (Z)';
  // Clearance
  let cl='CN (רגיל)';
  if(num.includes('C3'))cl='C3 (לוז גדול)';
  else if(num.includes('C4'))cl='C4 (לוז גדול מאוד)';
  else if(num.includes('C2'))cl='C2 (לוז קטן)';
  // Angle
  let angle='';
  if(num.includes('B'))angle=' | זווית: 40°';
  else if(num.includes('AC'))angle=' | זווית: 25°';
  else if(num.includes('C')&&type.includes('Angular'))angle=' | זווית: 15°';
  out=[
    '<b style="color:var(--orange)">'+num+'</b>',
    '📐 <b>סוג:</b> '+type,
    '📏 <b>Bore:</b> '+bore,
    '📊 <b>סדרה:</b> '+series+angle,
    '🛡️ <b>הגנה:</b> '+seals,
    '⚙️ <b>Clearance:</b> '+cl
  ];
  el.innerHTML=out.join('<br>');
}

function showCorr(id,btn){
  document.querySelectorAll('#sec-corrosion .corr-sec').forEach(function(s){s.classList.remove('active');});
  document.querySelectorAll('#sec-corrosion .corr-tab').forEach(function(t){t.classList.remove('active');});
  var el=document.getElementById('corr-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}
function showTab(id,btn,_silent){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  const bb=document.getElementById('back-home-btn');if(bb)bb.style.display=id==='home'?'none':'inline-block';
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  const s=document.getElementById('sec-'+id);if(s)s.classList.add('active');
  if(btn)btn.classList.add('active');
  else document.querySelectorAll('.tab').forEach(t=>{if((t.getAttribute('onclick')||'').includes("'"+id+"'"))t.classList.add('active');});
  document.getElementById('soverlay').classList.remove('active');
  window.scrollTo(0,0);
  // Lazy load if needed
  if (_lazyTabs[id]) { _loadTab(id); }
  // Glossary: reinit on every open
  else if (id === 'glossary') { setTimeout(function(){ if(typeof filterG==='function') filterG(); }, 30); }

  // ─── Browser back/forward support (fix: back button leaving the site) ───
  if(!_silent){
    if(!history.state || history.state.tab!==id){
      history.pushState({tab:id}, '', '#'+id);
    }
  }
}
window.addEventListener('popstate', function(e){
  var id = (e.state && e.state.tab) || 'home';
  showTab(id, null, true);
});
if(!history.state){ history.replaceState({tab:'home'}, '', location.pathname+location.search); }

// ═══════════════════════════════════════════════════
// COMPREHENSIVE STATIC SEARCH INDEX — כל לשונית, כל פרט
// ═══════════════════════════════════════════════════
const STATIC_INDEX = [
// ── גימור משטח ──
{icon:'✦',cat:'גימור משטח',he:'N1 — Ra 0.025μm / 1μin',en:'Surface Finish N1',tab:'surface',def:'לפינג עד מראה. מנסרות אופטיות, אטמי פיסטון. הדק ביותר.'},
{icon:'✦',cat:'גימור משטח',he:'N2 — Ra 0.05μm / 2μin',en:'Surface Finish N2',tab:'surface',def:'לפינג. אטמי שפה, ראשי שסתומים (Poppets).'},
{icon:'✦',cat:'גימור משטח',he:'N3 — Ra 0.1μm / 4μin',en:'Surface Finish N3',tab:'surface',def:'לפינג. מסבים מדויקים, ספינדלים.'},
{icon:'✦',cat:'גימור משטח',he:'N4 — Ra 0.2μm / 8μin',en:'Surface Finish N4',tab:'surface',def:'השחזה עדינה. גלגלי שיניים מדויקים.'},
{icon:'✦',cat:'גימור משטח',he:'N5 — Ra 0.4μm / 16μin',en:'Surface Finish N5',tab:'surface',def:'השחזה. התאמת לחץ, ציר מנוע.'},
{icon:'✦',cat:'גימור משטח',he:'N6 — Ra 0.8μm / 32μin',en:'Surface Finish N6',tab:'surface',def:'השחזה גסה או חריטה עדינה. התאמת הזזה.'},
{icon:'✦',cat:'גימור משטח',he:'N7 ★ — Ra 1.6μm / 63μin',en:'Surface Finish N7',tab:'surface',def:'ברירת מחדל! חריטת גמר. התאמה כלליות, משטחים כלליים.'},
{icon:'✦',cat:'גימור משטח',he:'N8 — Ra 3.2μm / 125μin',en:'Surface Finish N8',tab:'surface',def:'חריטה רגילה. משטחים כלליים, צידי גוף.'},
{icon:'✦',cat:'גימור משטח',he:'N9 — Ra 6.3μm / 250μin',en:'Surface Finish N9',tab:'surface',def:'חריטה גסה / כרסום. משטחים לא מתממשקים.'},
{icon:'✦',cat:'גימור משטח',he:'N10 — Ra 12.5μm / 500μin',en:'Surface Finish N10',tab:'surface',def:'קידוח/כרסום גס. יציקות בעיבוד גס.'},
{icon:'✦',cat:'גימור משטח',he:'N11 — Ra 25μm / 1000μin',en:'Surface Finish N11',tab:'surface',def:'גס. יציקת חול, חישול.'},
{icon:'✦',cat:'גימור משטח',he:'N12 — Ra 50μm / 2000μin',en:'Surface Finish N12',tab:'surface',def:'as-cast, as-forged. הגס ביותר.'},
{icon:'✦',cat:'גימור משטח',he:'Ra — חספוס ממוצע',en:'Ra Average Roughness',tab:'surface',def:'הפרמטר הנפוץ ביותר. ממוצע חריגות מקו הציר.'},
{icon:'✦',cat:'גימור משטח',he:'Rz — ממוצע עשר נקודות',en:'Rz Ten-Point Average',tab:'surface',def:'ממוצע הגובה משיא לעמק בחמישה אורכי דגימה. Rz ≈ 4-7×Ra, קירוב בלבד.'},
{icon:'✦',cat:'גימור משטח',he:'Rq — חספוס RMS',en:'Rq Root Mean Square',tab:'surface',def:'שורש ממוצע ריבועים. Rq ≈ 1.11×Ra.'},
{icon:'✦',cat:'גימור משטח',he:'ASME Y14.36M — סמלי גימור משטח',en:'Surface Texture Symbols',tab:'surface',def:'תקן אמריקאי לסמלי גימור משטח על שרטוטים.'},
{icon:'✦',cat:'גימור משטח',he:'ISO 21920 — תקן גימור משטח חדש',en:'ISO 21920',tab:'surface',def:'החליף את ISO 1302. N-Grade הוצא משימוש. פרמטרים חדשים.'},
// ── סובלנויות ──
{icon:'📏',cat:'סובלנויות',he:'IT4 — דרגת דיוק IT Grade 4',en:'IT Grade 4',tab:'tol',def:'מסבים מדויקים מאוד. 4μm לטווח 3-10mm.'},
{icon:'📏',cat:'סובלנויות',he:'IT5 — דרגת דיוק IT Grade 5',en:'IT Grade 5',tab:'tol',def:'גלגלי שיניים דיוק, מסבים. 5-6μm.'},
{icon:'📏',cat:'סובלנויות',he:'IT6 — דרגת דיוק IT Grade 6',en:'IT Grade 6',tab:'tol',def:'ציר מנוע, התאמה H7/f6. 8-9μm.'},
{icon:'📏',cat:'סובלנויות',he:'IT7 ★ — דרגת דיוק IT Grade 7',en:'IT Grade 7',tab:'tol',def:'הנפוץ ביותר! התאמות מועדפות. 12-15μm ל-3-10mm.'},
{icon:'📏',cat:'סובלנויות',he:'IT8 — דרגת דיוק IT Grade 8',en:'IT Grade 8',tab:'tol',def:'התאמה כלליות. 18-22μm.'},
{icon:'📏',cat:'סובלנויות',he:'H7/f6 — התאמת הזזה',en:'H7/f6 Running Fit',tab:'tol',def:'התאמת הזזה רגילה. הנפוצה ביותר. רווח +25 עד +66μm (⌀50mm). ציר ב-bush, ליבות.'},
{icon:'📏',cat:'סובלנויות',he:'H7/g6 — התאמת הזזה דקה',en:'H7/g6 Close Running',tab:'tol',def:'רווח +9 עד +50μm. ביד, בזהירות. בורגי כוונון.'},
{icon:'📏',cat:'סובלנויות',he:'H7/h6 — התאמה מחליקה',en:'H7/h6 Sliding Fit',tab:'tol',def:'רווח 0 עד +41μm. ביד בדיוק. חלפים, כיסויים.'},
{icon:'📏',cat:'סובלנויות',he:'H7/k6 — התאמת מעבר',en:'H7/k6 Transition',tab:'tol',def:'פטיש גומי. גלגלי שיניים, פולי, שרשרת.'},
{icon:'📏',cat:'סובלנויות',he:'H7/p6 — התאמת לחץ',en:'H7/p6 Press Fit',tab:'tol',def:'פרס/חימום. מסבים, בוש קבוע. חפיפה -1 עד -42μm.'},
{icon:'📏',cat:'סובלנויות',he:'H7/s6 — התאמת לחץ כבד',en:'H7/s6 Heavy Press',tab:'tol',def:'חימום בלבד. עטרות שיניים, מצמדים.'},
{icon:'📏',cat:'סובלנויות',he:'ISO 2768-mK — סובלנות כללית',en:'ISO 2768 General Tolerance',tab:'tol',def:'m=בינוני ±0.1-0.5mm. K=גיאומטרי. הכי נפוץ בתעשייה.'},
// ── הברגות ──
{icon:'🔩',cat:'הברגות',he:'M3×0.5 — קוטר קידוח 2.5mm',en:'M3 Thread',tab:'threads',def:'d2=2.675 · d1=2.459 · קידוח ⌀2.5mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M4×0.7 — קוטר קידוח 3.3mm',en:'M4 Thread',tab:'threads',def:'d2=3.545 · d1=3.242 · קידוח ⌀3.3mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M5×0.8 — קוטר קידוח 4.2mm',en:'M5 Thread',tab:'threads',def:'d2=4.480 · d1=4.134 · קידוח ⌀4.2mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M6×1.0 — קוטר קידוח 5.0mm',en:'M6 Thread',tab:'threads',def:'d2=5.350 · d1=4.917 · קידוח ⌀5.0mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M8×1.25 — קוטר קידוח 6.8mm',en:'M8 Thread',tab:'threads',def:'d2=7.188 · d1=6.647 · קידוח ⌀6.8mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M10×1.5 — קוטר קידוח 8.5mm',en:'M10 Thread',tab:'threads',def:'d2=9.026 · d1=8.376 · קידוח ⌀8.5mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M12×1.75 — קוטר קידוח 10.2mm',en:'M12 Thread',tab:'threads',def:'d2=10.863 · d1=10.106 · קידוח ⌀10.2mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M16×2.0 — קוטר קידוח 14.0mm',en:'M16 Thread',tab:'threads',def:'d2=14.701 · d1=13.835 · קידוח ⌀14.0mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M20×2.5 — קוטר קידוח 17.5mm',en:'M20 Thread',tab:'threads',def:'d2=18.376 · d1=17.294 · קידוח ⌀17.5mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'M24×3.0 — קוטר קידוח 21.0mm',en:'M24 Thread',tab:'threads',def:'d2=22.051 · d1=20.752 · קידוח ⌀21.0mm',sub:'iso'},
{icon:'🔩',cat:'הברגות',he:'UNC 1/4"-20 — קוטר קידוח 5.1mm',en:'UNC 1/4-20',tab:'threads',def:'אמריקאי גס. 20 TPI. קידוח 5.1mm.',sub:'un'},
{icon:'🔩',cat:'הברגות',he:'UNC 3/8"-16 — קוטר קידוח 8.0mm',en:'UNC 3/8-16',tab:'threads',def:'אמריקאי גס. 16 TPI. קידוח 8.0mm.',sub:'un'},
{icon:'🔩',cat:'הברגות',he:'UNC 1/2"-13 — קוטר קידוח 10.7mm',en:'UNC 1/2-13',tab:'threads',def:'אמריקאי גס. 13 TPI. קידוח 10.7mm (27/64").',sub:'un'},
{icon:'🔩',cat:'הברגות',he:'BSP / G — הברגת צנרת בריטית',en:'BSP British Standard Pipe',tab:'threads',def:'זווית 55°. G1/2", G3/4". צנרת גז/מים.',sub:'bsp'},
{icon:'🔩',cat:'הברגות',he:'NPT — הברגת צנרת אמריקאית',en:'NPT American Pipe Thread',tab:'threads',def:'זווית 60°. חרוטי. אטימה עצמית. 1/2" NPT נפוץ מאוד.',sub:'bsp'},
{icon:'🔩',cat:'הברגות',he:'Trapeze Tr — ברגי הנעה מטרי',en:'Trapezoidal Thread',tab:'threads',def:'זווית 30°. Tr 20×4. מחרטות, מנגנוני ליניארי.',sub:'acme'},
{icon:'🔩',cat:'הברגות',he:'ACME — ברגי הנעה אמריקאי',en:'ACME Thread',tab:'threads',def:'זווית 29°. 3/4"-6 ACME. מנגנוני ליניארי אמריקאי.',sub:'acme'},
// ── ריתוך ──
{icon:'⚡',cat:'ריתוך',he:'תפר Fillet — ריתוך פינה ◺',en:'Fillet Weld',tab:'welding',def:'חיבור ניצב או חפיפה, הנפוץ ביותר, בלי הכנת קצה. החוזק נקבע לפי הגרון, a = 0.707 × z',sub:'symbols'},
{icon:'⚡',cat:'ריתוך',he:'תפר V-Groove',en:'V-Groove Weld',tab:'welding',def:'לוחות בעובי בינוני, שיפוע לרוב 60°, חדירה מלאה. בעובי גדול עוברים ל-V כפול',sub:'symbols'},
{icon:'⚡',cat:'ריתוך',he:'תפר U-Groove',en:'U-Groove Weld',tab:'welding',def:'לוחות עבים. פחות חומר מילוי מ-V, אבל הקצה דורש עיבוד שבבי',sub:'symbols'},
{icon:'⚡',cat:'ריתוך',he:'תפר Square/Butt',en:'Square Butt Weld',tab:'welding',def:'פחים דקים, בלי הכנת קצה',sub:'prep'},
{icon:'⚡',cat:'ריתוך',he:'Preheat — חימום מוקדם 4140',en:'Preheat Temperature',tab:'welding',def:'4140: 204–260°C עד 13 mm, 316–371°C עד 51 mm. A36 בתהליך דל מימן: 0°C עד 19 mm, 10°C עד 38 mm, 65°C עד 64 mm',sub:'preheat'},
{icon:'⚡',cat:'ריתוך',he:'E7018 — אלקטרוד פלדה',en:'Welding Electrode E7018',tab:'welding',def:'אלקטרודה דלת מימן, חוזק כ-480 MPa. תנור החזקה 120–150°C, ייבוש חוזר 340–400°C לשעה לפי Lincoln',sub:'stick'},
{icon:'⚡',cat:'ריתוך',he:'ER308L — חוט ריתוך 304',en:'ER308L Welding Wire',tab:'welding',def:'לריתוך SS 304/304L. TIG/MIG. C נמוך למניעת IGC.',sub:'mig'},
{icon:'⚡',cat:'ריתוך',he:'ER316L — חוט ריתוך 316',en:'ER316L Welding Wire',tab:'welding',def:'לריתוך SS 316/316L. TIG/MIG.',sub:'mig'},
{icon:'⚡',cat:'ריתוך',he:'ER4043 — חוט ריתוך אלומיניום',en:'ER4043 Aluminum Wire',tab:'welding',def:'ל-6061 ו-6063, פחות סדקים. לא ל-5083',sub:'materials'},
{icon:'⚡',cat:'ריתוך',he:'ER5356 — חוט ריתוך אלומיניום Mg',en:'ER5356 Aluminum Wire',tab:'welding',def:'ל-5083, 5086 וגם ל-6061 כשצריך חוזק. 7075 נחשבת לא רתיכת בקשת',sub:'materials'},
{icon:'⚡',cat:'ריתוך',he:'VT — בדיקה ויזואלית',en:'Visual Testing VT',tab:'welding',def:'NDT. פגמי משטח בלבד. זול ומהיר.',sub:'defects'},
{icon:'⚡',cat:'ריתוך',he:'PT — נוזל חודר',en:'Penetrant Testing PT',tab:'welding',def:'NDT. סדקי משטח פתוחים. לא מגנטי.'},
{icon:'⚡',cat:'ריתוך',he:'MT — חלקיקים מגנטיים',en:'Magnetic Particle MT',tab:'welding',def:'NDT. סדקי משטח + תת-משטח. רק חומרים מגנטיים.',sub:'defects'},
{icon:'⚡',cat:'ריתוך',he:'UT — אולטרא-סאונד',en:'Ultrasonic Testing UT',tab:'welding',def:'NDT. פגמים פנימיים. מיומנות גבוהה.',sub:'defects'},
{icon:'⚡',cat:'ריתוך',he:'RT — רנטגן/גמא',en:'Radiographic Testing RT',tab:'welding',def:'NDT. פגמי נפח (נקבוביות, כולל). יקר.'},
{icon:'⚡',cat:'ריתוך',he:'PWHT — הפגת מאמצים אחרי ריתוך',en:'Post Weld Heat Treatment חיסול מתחות',tab:'welding',def:'פלדת פחמן, P-No. 1: 595°C לפחות, שעה לכל 25 mm · 1¼Cr-½Mo (P11): 650–700°C, שעה לכל 25 mm · 2¼Cr-1Mo (P22): 680–720°C, לפחות שעתיים · P91: 730–760°C, לפחות שעתיים · 304, 316: לרוב בלי. החזקה ב-427–760°C פוגעת בעמידות הקורוזיה · דופלקס: בלי. החימום…',sub:'prep'},
{icon:'⚡',cat:'ריתוך',he:'נקבוביות Porosity',en:'Welding Porosity Defect',tab:'welding',def:'פגם ריתוך. גורם: לחות, שמן, חלודה. מניעה: ניקוי + גז נקי.',sub:'defects'},
{icon:'⚡',cat:'ריתוך',he:'סדק מימן HIC',en:'Hydrogen Induced Cracking',tab:'welding',def:'פגם ריתוך קריטי. מניעה: preheat + חומרי ריתוך יבשים + PWHT.',sub:'preheat'},
{icon:'⚡',cat:'ריתוך',he:'חתירה Undercut',en:'Weld Undercut Defect חיתוך',tab:'welding',def:'פגם ריתוך. גורם: זרם גבוה מדי. מניעה: הפחתת זרם.',sub:'defects'},
// ── טיפולי חום ──
{icon:'🔥',cat:'טיפולי חום',he:'Annealing — ריכוך',en:'Annealing',tab:'heat',def:'טמפ.: 14–28°C מעל הקו הקריטי העליון · 1020: 871–927°C · 1040: 802–829°C · 4140, 4340: 816–843°C · קירור: איטי, בתוך התנור · מבנה: פרליט גס: רך ונוח לעיבוד',sub:'anneal'},
{icon:'🔥',cat:'טיפולי חום',he:'Normalizing — נרמול',en:'Normalizing',tab:'heat',def:'1020: 899–954°C · 1040, 4140, 4340: 871–927°C · קירור: באוויר שקט, מהיר מריכוך מלא · מבנה: פרליט עדין, גרגר עדין · שימוש: איזון המבנה אחרי חישול או יציקה',sub:'anneal'},
{icon:'🔥',cat:'טיפולי חום',he:'Quenching — כיבוי',en:'Quenching הקשחה',tab:'heat',def:'שלב 1: חימום לאוסטניט. 1040, 4340: 816–843°C. 4140: 829–857°C · שלב 2: כיבוי: מים, שמן, פולימר או גז · מבנה: מרטנזיט: קשה ושביר · קשיות: נקבעת בעיקר לפי הפחמן, עד כ-67 HRC בפלדה עתירת פחמן',sub:'harden'},
{icon:'🔥',cat:'טיפולי חום',he:'הרפיה אחרי הקשיה',en:'Tempering',tab:'heat',def:'נמוכה: כ-150°C, לשכבה מפוחמנת: שומרת על הקשיות · קפיצים: 454–510°C, 40–45 HRC · גבוהה: מ-595°C, לפלדות מבנה שעובדות במכה · זמן: לפחות חצי שעה, עדיף 1–2 שעות · ⚠️ אזורי שבירות: 200–370°C, ובפלדות דלות סגסוגת גם 375–575°C',sub:'harden'},
{icon:'🔥',cat:'טיפולי חום',he:'Q&T — Quench & Temper',en:'Quench and Temper',tab:'heat',def:'הקשיה והרפיה. הקשיה של 4140 ב-829–857°C בשמן, ואז הרפיה. את הקשיות לוקחים מעקומת ההרפיה של הפלדה',sub:'harden'},
{icon:'🔥',cat:'טיפולי חום',he:'Stress Relief — חיסול מתחות',en:'Stress Relief',tab:'heat',def:'פלדת פחמן: כ-540°C · 304, 316: אחרי עיבוד קר: 400–427°C, שעה אחת · 347 אחרי ריתוך: 843–899°C, כשעתיים · Ti-6Al-4V: 538–649°C, 1–4 שעות, קירור באוויר · ⚠️ אלומיניום מוקשה: לא בחימום. משתמשים במתיחה (T651) · תקן: ריתוך: AWS D1.1, ASME VIII',sub:'stress'},
{icon:'🔥',cat:'טיפולי חום',he:'Nitriding — ניטרוד',en:'Nitriding',tab:'heat',def:'תהליך: אמוניה מתפרקת, והחנקן חודר לפלדה · טמפ.: 495–565°C · עומק: 0.1–0.65 mm. כ-0.3 mm אחרי 20 שעות · השכבה הלבנה: Fe4N ו-Fe3N, שבירה. לעתים משחיזים אותה · קשיות: עד כ-1200 HV, לפי הפלדה · תקן: AMS 2759/6',sub:'case'},
{icon:'🔥',cat:'טיפולי חום',he:'Carburizing — הפחמה',en:'Carburizing',tab:'heat',def:'שיטות: גז, אבקה, ואקום (LPC) · טמפ.: לרוב 925°C · שכבה 0.8 mm: 6 שעות ב-900°C, 4 שעות ב-960°C · שכבה 1.6 mm: 10 שעות ב-900°C, 6 שעות ב-960°C · פלדות: 8620, 9310, 4320, 17CrNiMo6 · תקן: AMS 2759/7. לעומק: ISO 18203',sub:'case'},
{icon:'🔥',cat:'טיפולי חום',he:'Induction Hardening — הקשיה באינדוקציה',en:'Induction Hardening הקשחה אינדוקציה',tab:'heat',def:'עיקרון: זרם חילופין בסליל מחמם את השטח בזרמי מערבולת, ואז כיבוי · 450 kHz: עומק 0.76–2.0 mm · 10 kHz: עומק 2.5–3.8 mm · זמן חימום: פחות מ-20 שניות, כדי למנוע עיוות · פלדות: 1045, 4140, 4340. לפחות 0.3% פחמן, לרוב 0.4% ומעלה · קשיות: בשיני גלגל:…',sub:'case'},
{icon:'🔥',cat:'טיפולי חום',he:'Cryogenic — קריוגני ⁦−196°C⁩',en:'Cryogenic Treatment קרייוגני',tab:'heat',def:'עמוק: −196°C, לרוב 24 שעות · רדוד: כ-−80°C · מטרה: הפיכת אוסטניט שיורי למרטנזיט · סדר: כיבוי, קריוגניקה, הרפיה · שימוש: כלים מפלדת כלים',sub:'stress'},
// ── ציפויים ──
{icon:'🎨',cat:'ציפויים',he:'Type II Anodize — אנודיזציה II',en:'Anodize Type II MIL-A-8625',tab:'coatings',def:'MIL-A-8625 II. עובי 1.8-25 μm. אלומיניום. צבעוני, הנפוץ. מבודד חשמלי.',sub:'anod'},
{icon:'🎨',cat:'ציפויים',he:'Type III Hard Anodize — אנודיזציה קשה',en:'Hard Anodize Type III',tab:'coatings',def:'MIL-A-8625 III. עובי 12.7-114 μm. עמידות בלאי גבוהה. ביטחוני/תעופה.',sub:'anod'},
{icon:'🎨',cat:'ציפויים',he:'Alodine 1200 / Chromate — כרומאט',en:'Chromate Conversion Coating',tab:'coatings',def:'תקן: MIL-DTL-5541 / MIL-DTL-81706 · Class 1A: הגנה מרבית מקורוזיה · Class 3: הגנה מקורוזיה עם התנגדות חשמלית נמוכה · כרום: Type I עם Cr(VI), Type II בלי',sub:'conv2'},
{icon:'🎨',cat:'ציפויים',he:'Electroless Nickel — ניקל ללא זרם',en:'Electroless Nickel EN',tab:'coatings',def:'ASTM B733 / AMS 2404. אחיד על צורות מורכבות. בפלדה חזקה אופים אחרי הציפוי.',sub:'elplate'},
{icon:'🎨',cat:'ציפויים',he:'Zinc Plating — ציפוי אבץ',en:'Zinc Electroplating',tab:'coatings',def:'ASTM B633. 5-25 μm. פלדה. זול, הגנה קורבנית. לא לתנאים קשים.',sub:'elplate'},
{icon:'🎨',cat:'ציפויים',he:'Cadmium Plating — ציפוי קדמיום',en:'Cadmium Plating QQ-P-416',tab:'coatings',def:'AMS-QQ-P-416. ברגי פלדה בתעופה. אסור על טיטניום ובמגע איתו! רעיל, מוגבל ב-RoHS.',sub:'elplate'},
{icon:'🎨',cat:'ציפויים',he:'Hard Chrome — כרום קשה',en:'Hard Chrome AMS 2406',tab:'coatings',def:'AMS 2460. 2-250 μm. HV 800-1000. מוטות הידראוליקה, תבניות. גורם לפריכות מימן.',sub:'pvd'},
{icon:'🎨',cat:'ציפויים',he:'Black Oxide — חמצון שחור',en:'Black Oxide MIL-DTL-13924',tab:'coatings',def:'תהליך: תמיסה אלקלית חמה עם מלח מחמצן · שימוש: כלי עבודה, קפיצים, ציוד צבאי',sub:'conv2'},
{icon:'🎨',cat:'ציפויים',he:'Passivation — פסיבציה SS',en:'Passivation AMS 2700',tab:'coatings',def:'AMS 2700. אל-חלד. הסרת Fe חופשי. שיפור עמידות לאחר עיבוד.',sub:'conv2'},
{icon:'🎨',cat:'ציפויים',he:'TiN — ניטריד טיטניום PVD',en:'TiN PVD Coating',tab:'coatings',def:'PVD. 1-5 μm. HV 2300. Tmax 600°C. כלי חיתוך כלליים (זהב).',sub:'pvd'},
{icon:'🎨',cat:'ציפויים',he:'TiAlN — ניטריד טיטניום-אלומיניום PVD',en:'TiAlN PVD Coating',tab:'coatings',def:'PVD. 1-6 μm. HV 3300. Tmax 900°C. כרסום מהיר ויבש, נירוסטה, סגסוגות ניקל.',sub:'pvd'},
{icon:'🎨',cat:'ציפויים',he:'DLC — Diamond Like Carbon',en:'DLC Coating',tab:'coatings',def:'PACVD. 1-4 μm. כ-HV 2500. Tmax 300-350°C. חיכוך נמוך מאוד. אלומיניום, רפואה.',sub:'pvd'},
{icon:'🎨',cat:'ציפויים',he:'HDG — גלוון טבילה חמה',en:'Hot Dip Galvanizing ASTM A123',tab:'coatings',def:'ISO 1461 / ASTM A123. 45-85 μm לפי עובי הפלדה. הגנה קורבנית. מבנה חיצוני.',sub:'spec2'},
{icon:'🎨',cat:'ציפויים',he:'HVOF — תרסיס תרמי',en:'HVOF Thermal Spray',tab:'coatings',def:'WC-Co, CrC. HV 1100-1400. נקבוביות 1-3%. שיקום מוטות, תחליף לכרום קשה.',sub:'tspray'},
{icon:'🎨',cat:'ציפויים',he:'Powder Coat — ציפוי אבקה',en:'Powder Coating',tab:'coatings',def:'ציפוי אבקה ללא ממס. לדוגמה 60-100 μm, אפייה 15 דקות ב-190°C. אסתטיקה + עמידות.',sub:'paint2'},
{icon:'🎨',cat:'ציפויים',he:'Sa 2.5 — הכנת משטח פיצוץ',en:'Sa 2.5 Blast Cleaning ISO 8501',tab:'coatings',def:'ISO 8501. קרוב ל-White Metal. חובה לפני מערכת Epoxy!',sub:'sf'},
// ── עיבוד מכני ──
{icon:'🔧',cat:'עיבוד מכני',he:'Vc פלדה רכה — 200-330 m/min',en:'Cutting Speed Mild Steel',tab:'machining',def:'A36, 1018. חריטה: HSS 30-40, קרביד מצופה 200-330 m/min. עם קירור.'},
{icon:'🔧',cat:'עיבוד מכני',he:'Vc 4140 Q&T — 120-200 m/min',en:'Cutting Speed 4140',tab:'machining',def:'4140 Q&T. חריטה בקרביד: 120-200 m/min. קירור חובה.'},
{icon:'🔧',cat:'עיבוד מכני',he:'Vc SS 304/316 — 130-220 m/min',en:'Cutting Speed Stainless',tab:'machining',def:'אל-חלד. חריטה בקרביד: 130-220 m/min. Work Hardening! קירור שוטף. לחץ גדול.'},
{icon:'🔧',cat:'עיבוד מכני',he:'Vc Al 6061 — 300-800 m/min',en:'Cutting Speed Aluminum',tab:'machining',def:'אלומיניום. חריטה בקרביד: 300-800 m/min. ניתן יבש. מהיר מאוד!'},
{icon:'🔧',cat:'עיבוד מכני',he:'Vc Ti-6Al-4V — 35-60 m/min',en:'Cutting Speed Titanium',tab:'machining',def:'טיטניום. קרביד+TiAlN: 35-60 m/min. קירור שוטף חובה! Vc נמוכה מאוד.'},
{icon:'🔧',cat:'עיבוד מכני',he:'Vc Inconel 718 — 25-45 m/min',en:'Cutting Speed Inconel',tab:'machining',def:'Inconel 718. קרביד+AlCrN: 25-45 m/min. Work Hardening קיצוני!'},
{icon:'🔧',cat:'עיבוד מכני',he:'RPM — סל"ד מהירות סיבוב',en:'RPM Calculation',tab:'machining',def:'n = (Vc × 1000) / (π × D). D=קוטר כלי. Vc=מהירות חיתוך.'},
{icon:'🔧',cat:'עיבוד מכני',he:'MRR — קצב הסרת חומר',en:'Material Removal Rate',tab:'machining',def:'MRR = ae × ap × Vf [mm³/min]. ae=רוחב חיתוך, ap=עומק.'},
{icon:'🔧',cat:'עיבוד מכני',he:'TiN — ציפוי כלי חיתוך',en:'TiN Tool Coating',tab:'machining',def:'HV 2300. Tmax 500°C. ציפוי כלים בסיסי. פלדה.'},
{icon:'🔧',cat:'עיבוד מכני',he:'TiAlN — ציפוי כלי חיתוך',en:'TiAlN Tool Coating',tab:'machining',def:'HV 3300. Tmax 900°C. כרסום מהיר יבש, SS.'},
// ── בדיקה ואיכות ──
// ── חיבורים ──
// ── תקנים ──
{icon:'📋',cat:'תקנים',he:'ISO 1101 — GD&T בינלאומי',en:'ISO 1101 GD&T',tab:'standards',def:'תקן GD&T אירופאי/ישראלי. עקרון עצמאיות ברירת מחדל.'},
{icon:'📋',cat:'תקנים',he:'ASME Y14.5 — GD&T אמריקאי',en:'ASME Y14.5 GD&T',tab:'standards',def:'מהדורה קודמת: Y14.5-2009, עדיין מופיעה בשרטוטים · השינוי ב-2018: בוטלו סימטריה וקונצנטריות. במקומן: מיקום, פרופיל או ריצה · ברירת מחדל: RFS, בלי סימון · כלל 1: עקרון המעטפת: המידה מגבילה גם את הצורה · הקרנה: לרוב זווית שלישית'},
{icon:'📋',cat:'תקנים',he:'ISO 286 — מערכת התאמות',en:'ISO 286 Fits and Tolerances',tab:'standards',def:'ISO 286-1: בסיס השיטה: אותיות, דרגות וחישוב · ISO 286-2: טבלאות סטיות לקדחים ולצירים · דרגות: 20 דרגות: IT01, IT0, ואז IT1 עד IT18 · H7/h6: החלקה מדויקת · H7/p6: לחץ קל, למיקום · ארהב: ASME B4.2, אותה שיטה'},
{icon:'📋',cat:'תקנים',he:'ISO 2768 — סובלנות כללית',en:'ISO 2768 General Tolerances',tab:'standards',def:'ISO 2768:2026: מידות קוויות מ-0.5 עד 4,000 mm וזוויות · מחליפה את: ISO 2768-1 משנת 1989 · ISO 2768-2: בוטל. הדרגות H, K, L מופיעות רק בשרטוטים ישנים · ISO 22081:2021: גיאומטריה כללית. בלי טבלה: המתכנן כותב את הערך · דוגמה, m לפי 1989: ±0.1 mm…'},
{icon:'📋',cat:'תקנים',he:'AWS D1.1 — ריתוך פלדה מבנה',en:'AWS D1.1 Structural Welding',tab:'standards',def:'ריתוך פלדה מבנה. WPS, PQR, WT qualifications.'},
{icon:'📋',cat:'תקנים',he:'MIL-A-8625 — אנודיזציה',en:'MIL-A-8625 Anodizing',tab:'standards',def:'Type I/II/III. אנודיזציה אלומיניום ביטחוני/תעופה.'},
{icon:'📋',cat:'תקנים',he:'AMS 2700 — פסיבציה',en:'AMS 2700 Passivation',tab:'standards',def:'פסיבציה אל-חלד. לאחר עיבוד מכני.'},
{icon:'📋',cat:'תקנים',he:'AS9102 — FAI תעופה',en:'AS9102 First Article Inspection',tab:'standards',def:'FAI מלא לתעופה. 100% ממדים, CoC, תיעוד.'},
{icon:'📋',cat:'תקנים',he:'ISO 9001 — ניהול איכות',en:'ISO 9001 Quality Management',tab:'standards',def:'מערכת ניהול איכות. ביקורות, הליכים, שיפור מתמיד.'},
{icon:'📋',cat:'תקנים',he:'ASTM B117 — מבחן ערפל מלח',en:'ASTM B117 Salt Spray Test',tab:'standards',def:'הפעלת תא ערפל מלח. משווה בין ציפויים, ולא מנבא חיים בשטח. משך הבדיקה נקבע במפרט או בהזמנה.'},
{icon:'📋',cat:'תקנים',he:'RoHS — הגבלת חומרים מסוכנים',en:'RoHS Restriction of Hazardous Substances',tab:'standards',def:'הגבלת Pb, Cd, Cr(VI), Hg. חל על ציפויים!'},
{icon:'📋',cat:'תקנים',he:'ISO 8501 Sa2.5 — הכנת משטח',en:'ISO 8501 Sa2.5 Surface Preparation',tab:'standards',def:'פיצוץ קרוב ל-White Metal. חובה לפני Epoxy!'},
// ── תמחיר ──
{icon:'💰',cat:'תמחיר',he:'תקורה — Overhead',en:'Overhead Rate',tab:'pricing',def:'תקורה: סך התקורה השנתית חלקי שעות המכונה או העלות הישירה. האחוז שונה בין מפעלים, ולכן לוקחים אותו מהספרים'},
{icon:'💰',cat:'תמחיר',he:'רווח — Profit Margin',en:'Profit Margin',tab:'pricing',def:'תחרות קשה: 5-10%. רגיל: 12-18%. ביטחוני: 20-30%.'},
{icon:'💰',cat:'תמחיר',he:'מחרטה CNC — 280-400 ₪/שעה',en:'CNC Lathe Rate Israel',tab:'pricing',def:'תעריף מחרטה CNC ישראל 2024. כולל מפעיל.'},
{icon:'💰',cat:'תמחיר',he:'מרכז עיבוד CNC — 400-600 ₪/שעה',en:'CNC Machining Center Rate',tab:'pricing',def:'מרכז עיבוד 3-ציר. ישראל 2024.'},
{icon:'💰',cat:'תמחיר',he:'5-ציר CNC — 700-1200 ₪/שעה',en:'5-Axis CNC Rate',tab:'pricing',def:'מרכז 5-ציר. מורכבות מקסימלית. ישראל 2024.'},
{icon:'💰',cat:'תמחיר',he:'EDM — 600-900 ₪/שעה',en:'EDM Electrical Discharge Machining Rate',tab:'pricing',def:'EDM שקיעה/חוט. ישראל 2024.'},
{icon:'💰',cat:'תמחיר',he:'פקטור בזבוז — Waste Factor',en:'Material Waste Factor',tab:'pricing',def:'בר פשוט: 1.1-1.3. עיבוד רגיל: 1.3-1.6. מורכב: 1.6-2.2. לוח: 1.5-3.0.'},
{icon:'💰',cat:'תמחיר',he:'Al 6061 — 30-45 ₪/ק"ג',en:'Aluminum 6061 Price Israel',tab:'pricing',def:'מחיר חומר גלם ישראל 2024.'},
{icon:'💰',cat:'תמחיר',he:'SS 304/316 — 50-90 ₪/ק"ג',en:'Stainless Steel Price Israel',tab:'pricing',def:'מחיר SS ישראל 2024. מחיר גבוה!'},
{icon:'💰',cat:'תמחיר',he:'Ti-6Al-4V — 500-900 ₪/ק"ג',en:'Titanium Price Israel',tab:'pricing',def:'מחיר טיטניום ישראל 2024. מחיר גבוה מאוד!'},
// ── מסבים ──
{icon:'⚙️',cat:'מסבים',he:'Deep Groove Ball 6xxx — מסב כדורים מחורץ עמוק',en:'Deep Groove Ball Bearing',tab:'bearings',def:'עומס רדיאלי: טוב · עומס צירי: בשני הכיוונים, מוגבל · מהירות: גבוהה. חיכוך נמוך · דוגמה, 6205: סדרת מידות 2, קדח 25, קוטר חיצוני 52, רוחב 15 mm · שימוש: מנועים חשמליים, משאבות, תיבות הילוכים'},
{icon:'⚙️',cat:'מסבים',he:'Angular Contact Ball 7xxx — מסב קשר זוויתי',en:'Angular Contact Ball Bearing',tab:'bearings',def:'בזוגות! ספינדל, ראשי מחרטה. רדיאל+צירי. 15°/25°/40°. 7205B, 7310B.'},
{icon:'⚙️',cat:'מסבים',he:'Tapered Roller 3xxxx — מסב גלילים חרוטיים',en:'Tapered Roller Bearing',tab:'bearings',def:'עומס רדיאלי: גבוה · עומס צירי: גבוה, בכיוון אחד לכל מסב · מהירות: בינונית · זווית מגע: רוב הסדרות 10–23°. תלולה: כ-28° · שימוש: גלגלי רכב, דיפרנציאל, צירי מכונה'},
{icon:'⚙️',cat:'מסבים',he:'Cylindrical Roller NU/NJ — מסב גלילים גליליים',en:'Cylindrical Roller Bearing',tab:'bearings',def:'עומס רדיאלי גבוה מאוד. NU=ללא צירית. NJ/NF=עם צירית חלקית. NU205, NU308.'},
{icon:'⚙️',cat:'מסבים',he:'Spherical Roller 2xxxx — מסב גלילים כדוריים',en:'Spherical Roller Bearing',tab:'bearings',def:'עומס רדיאלי: כבד מאוד · עומס צירי: בשני הכיוונים · יישור עצמי: 1.5–3.5°, לפי הסדרה · סדרה 222, 223: 222: 1.5–2°. 223: 3° · דגם אטום: עד כ-0.5° בלבד · שימוש: מכרות, נייר, מסועים, ציוד כבד'},
{icon:'⚙️',cat:'מסבים',he:'Needle Roller NA/NK — מסב מחט',en:'Needle Roller Bearing',tab:'bearings',def:'עומס רדיאלי: גבוה מאוד יחסית לגובה · עומס צירי: אין · NA: עם טבעת פנימית. כשאי אפשר להקשות את הציר · NK, RNA: בלי טבעת פנימית. המחטים רצות על הציר · HK: כוס דקה משוכה, נלחצת לקדח · שימוש: ארכובה, מפרק אוניברסלי, תיבות הילוכים'},
{icon:'⚙️',cat:'מסבים',he:'Thrust Ball 51xxx — מסב כדורים צירי',en:'Thrust Ball Bearing',tab:'bearings',def:'צירי בלבד! כננות בנייה, שסתומים. לא לרדיאל. 51105, 51206.'},
{icon:'⚙️',cat:'מסבים',he:'Self-Aligning Ball 1xxx/2xxx',en:'Self-Aligning Ball Bearing',tab:'bearings',def:'עומס רדיאלי: נמוך עד בינוני · עומס צירי: מוגבל מאוד · יישור עצמי: 2.5–3°, לפי הסדרה · דגם אטום: עד 1.5° · חיכוך: הנמוך ביותר בין מסבי הגלגול, לפי SKF · שימוש: צירים ארוכים, חקלאות, בתי מסב'},
{icon:'⚙️',cat:'מסבים',he:'L10 — חיי מסב',en:'Bearing L10 Life Hours',tab:'bearings',def:'סיבובים: L10 = (C / P)^p, במיליונים · p: 3 לכדורים, 10/3 לגלילים · שעות: L10h = L10 × 10⁶ / (60 × n) · C: עומס דינמי מהקטלוג, באותן יחידות כמו P · ערכי הדגמה: C=14 kN, P=2 kN, 1,500 RPM: 343 מיליון סיבובים, 3,811 שעות'},
{icon:'⚙️',cat:'מסבים',he:'C/P — יחס עומסים',en:'Load Ratio C/P',tab:'bearings',def:'C=עומס דינמי ב-catalog. P=X×Fr+Y×Fa. C/P>3 = חיים ארוכים. C/P<1.5 = בעיה!'},
{icon:'⚙️',cat:'מסבים',he:'C3 — לוז פנימי גדול',en:'Bearing Clearance C3',tab:'bearings',def:'Clearance C3 = גדול מ-CN (רגיל). מומלץ לטמפ\' גבוהה, הרכבה עם אינטרפרנס.'},
{icon:'⚙️',cat:'מסבים',he:'6205-2RS-C3 — מינוח מסב',en:'Bearing Designation Example',tab:'bearings',def:'6: סוג: 1 מיישר כדורי, 2 גלילים כדוריים, 3 חרוטי, 5 צירי, 6 כדורים, 7 זוויתי, N גלילי · 2: סדרת מידות: 0 קלה מאוד, 2 קלה, 3 בינונית, 4 כבדה · 05: קדח: כפול 5, כלומר 25 mm · 00, 01, 02, 03: קדח 10, 12, 15, 17 mm · 2RS: אטם גומי משני הצדדים. ZZ או…'},
{icon:'⚙️',cat:'מסבים',he:'Preload — מתח מוקדם מסב',en:'Bearing Preload',tab:'bearings',def:'מסב Angular Contact: תמיד בזוגות! DB/DF/DT. ↑דיוק ↓רעש. Preload גבוה מדי = חום!'},
{icon:'⚙️',cat:'מסבים',he:'מושב מסב ציר — k5/m5',en:'Bearing Shaft Seat Tolerance',tab:'bearings',def:'ציר (סיבוב פנימי): k5, m5, n5. גוף: H7, J7 (רגיל) · K7, M7 (כבד). Ra ≤ 0.8μm ציר.'},
{icon:'⚙️',cat:'מסבים',he:'NLGI 2 — גריז מסבים',en:'Bearing Grease NLGI 2',tab:'bearings',def:'NLGI 1: רך. קור ומערכות גירוז מרכזיות · NLGI 2: ברירת המחדל לרוב המסבים · NLGI 3: קשה. ציר אנכי · מילוי הבית, עד חצי מהמהירות המרבית: חצי עד שני שלישים מהחלל · מילוי הבית, מעל חצי: שליש עד חצי · חידוש, שעות: K × (14,000,000 / (n × √d) − 4 × d)'},
// ── גלגלי שיניים ──
{icon:'⚙️',cat:'גלגלי שיניים',he:'מודול m — מסדרת ISO 54',en:'Gear Module ISO 54',tab:'gears',def:'m=1,1.25,1.5,2,2.5,3,4,5,6,8,10. dp=m×z. תמיד בחר מסדרה 1!'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'Spur Gear — גלגל שיניים ישר',en:'Spur Gear',tab:'gears',def:'ציר מקביל. יחס עד 1:6, יעילות 98–99%. פשוט, זול ורועש. עומס רדיאלי בלבד'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'Helical Gear — גלגל שיניים אלכסוני',en:'Helical Gear',tab:'gears',def:'ציר מקביל. יחס עד 1:10. שקט וחלק. יוצר עומס צירי, ולכן צריך מסב מתאים'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'Bevel Gear — גלגל שיניים חרוטי',en:'Bevel Gear',tab:'gears',def:'מצטלב 90°. שינוי כיוון ציר, דיפרנציאל. Spiral Bevel עדיף על ישר.'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'Worm Gear — תמסורת תולעת',en:'Worm Gear',tab:'gears',def:'צירים ניצבים, יחס גבוה בשלב אחד, יעילות 49–90% לפי היחס. מתחמם, ולא תחליף לבלם'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'Planetary — תמסורת פלנטרית',en:'Planetary Gear',tab:'gears',def:'קואקסיאלי וקומפקטי, העומס מתחלק בין כמה גלגלים. מנועי סרוו ורובוטים'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'Rack & Pinion — מסרק',en:'Rack and Pinion',tab:'gears',def:'המרת סיבוב לתנועה ליניארית. CNC, הגה. v=π×dp×n/60000 m/s.'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'dp — קוטר חלוקה',en:'Pitch Diameter pitch',tab:'gears',def:'dp = m × z. בסיס כל חישובי גלגלי שיניים. מרחק מרכזים: a = m×(z1+z2)/2.'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'da — קוטר ראש addendum',en:'Addendum Diameter',tab:'gears',def:'da = dp + 2×m = m×(z+2). הקוטר הגדול של גלגל השיניים.'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'df — קוטר שורש dedendum',en:'Dedendum Root Diameter',tab:'gears',def:'df = dp − 2.5×m. הקוטר הקטן ביותר. כאן מתרחש שבר!'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'Lewis — נוסחת לואיס לחוזק שן',en:'Lewis Bending Stress Formula לואיס',tab:'gears',def:'σ = Ft × Kv / (b × m × Y). Kv תמיד 1 או יותר: משונן ב-Hob במהירות 5 m/s, Kv = 1.63. Y: 0.245 ב-12 שיניים, 0.322 ב-20, 0.485 במסרק'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'z_min = 17 — שיניים מינימום',en:'Minimum Gear Teeth',tab:'gears',def:'זווית לחץ 20°. מתחת ל-17 → Undercutting! מחליש את שורש השן.'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'Backlash — חופש, כלל אצבע',en:'Gear Backlash לוז',tab:'gears',def:'הגדרה: המרווח בין שן לשן הנגדית, על מעגל החלוקה · כלל אצבע: 0.03–0.05 × m · דוגמה: m=2: 0.06–0.10 mm · מדידה: שעון על השן, כשהגלגל השני נעול · ביטול חופש: גלגל מפוצל עם קפיץ, שני פיניונים, או שן בעובי משתנה'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'AGMA Quality — דיוק גלגלי שיניים',en:'AGMA Gear Quality',tab:'gears',def:'סולם ישן, Q: Q3 עד Q15. גבוה הוא מדויק · סולם חדש, A: נמוך הוא מדויק, כמו ISO ו-DIN · המרה מקורבת: A = 17 − Q. לדוגמה Q9 הוא A8, Q12 הוא A5 · עד 5 m/s: לפחות Q8 · עד 20 m/s: לפחות Q10 · עד 35 m/s: לפחות Q11'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'8620 Case Hardened — חומר לגלגלי שיניים',en:'Gear Material 8620',tab:'gears',def:'פחמון והקשיה: שכבה קשה וליבה עמידה. לרכב ולעומס גבוה. מאמץ מותר לפי AGMA 2001 או ISO 6336'},
{icon:'⚙️',cat:'גלגלי שיניים',he:'4340 Nitrided — חומר לגלגל שיניים מדויק',en:'Gear Material 4340 Nitrided',tab:'gears',def:'פני השטח: 650–700 HV1 · ליבה לדוגמה: 310 HV, כ-31 HRC · עומק: לרוב 0.13–0.5 mm, קטן מקרבורציה · לקשיות גבוהה יותר: Nitralloy 135M: 1190–1290 HV1 · שימוש: גלגלים מדויקים שקשה להשחיז אחרי הטיפול'},
// ── פלסטיים ──
{icon:'🟡',cat:'פלסטיים',he:'PEEK — פולימר גבוה',en:'PEEK Polyether Ether Ketone',tab:'materials',def:'RM=100MPa · E=3.6GPa · Tmax=260°C · ρ=1.32. מלך הפלסטיקים ההנדסיים. עמיד כימיה+חום+בלאי. תעופה, רפואה.'},
{icon:'🟡',cat:'פלסטיים',he:'POM Delrin Acetal — אצטל',en:'POM Polyoxymethylene Acetal Delrin',tab:'materials',def:'RM=70MPa · E=3.1GPa · ρ=1.41. Self-lubricating! גלגלי שיניים, בוש. דיוק ממדי מצוין.'},
{icon:'🟡',cat:'פלסטיים',he:'PA6 PA66 Nylon — ניילון',en:'Nylon PA6 PA66 Polyamide',tab:'materials',def:'RM=75-80MPa · E=2.7-2.9GPa · ρ=1.14. PA66-GF30 הנפוץ. Water Absorption גבוה!'},
{icon:'🟡',cat:'פלסטיים',he:'PTFE Teflon — טפלון',en:'PTFE Polytetrafluoroethylene Teflon',tab:'materials',def:'RM=25MPa · E=0.5GPa · Tmax=260°C · μ=0.04 הנמוך ביותר! Cold Flow תחת עומס.'},
{icon:'🟡',cat:'פלסטיים',he:'PC Polycarbonate — פוליקרבונט',en:'Polycarbonate PC',tab:'materials',def:'RM=65MPa · E=2.4GPa · שקוף · Impact גבוה מאוד. רגיש לממסים! Tmax=120°C.'},
{icon:'🟡',cat:'פלסטיים',he:'ABS — פולימר אב-טיפוס',en:'ABS Acrylonitrile Butadiene Styrene',tab:'materials',def:'RM=45MPa · E=2.1GPa · ρ=1.05. הנפוץ ל-3D Printing FDM. ניתן הדבקה וצביעה.'},
{icon:'🟡',cat:'פלסטיים',he:'UHMWPE — פוליאתילן משקל מולקולרי',en:'UHMWPE Ultra High Molecular Weight Polyethylene',tab:'materials',def:'RM=35MPa · E=0.7GPa · A=350% · ρ=0.94. עמידות בלאי יוצאת דופן! שריון, ניתוחי ירך.'},
{icon:'🟡',cat:'פלסטיים',he:'PVDF Kynar — פוליווינילידן',en:'PVDF Polyvinylidene Fluoride Kynar',tab:'materials',def:'RM=50MPa · E=2.0GPa · Tmax=150°C · עמיד כימיה. פיזואלקטרי!'},
{icon:'🟡',cat:'פלסטיים',he:'PEI Ultem — פוליאטרימיד',en:'PEI Polyetherimide Ultem',tab:'materials',def:'RM=105MPa · E=3.0GPa · Tmax=170°C. Ultem 9085 מאושר FAA! FDM תעשייתי.'},
{icon:'🟡',cat:'פלסטיים',he:'PSU Polysulfone — פוליסולפון',en:'Polysulfone PSU',tab:'materials',def:'RM=70MPa · E=2.5GPa · Tmax=150°C. עמיד Autoclave! ציוד רפואי, עיקור חוזר.'},
{icon:'🟡',cat:'פלסטיים',he:'PMMA Acrylic Plexiglass — אקריל',en:'PMMA Polymethyl Methacrylate Acrylic',tab:'materials',def:'RM=72MPa · E=3.2GPa · שקיפות 92%! עמיד UV. שביר. Tmax=90°C.'},
{icon:'🟡',cat:'פלסטיים',he:'HDPE PP — פוליאתילן פוליפרופילן',en:'HDPE PP Polyethylene Polypropylene',tab:'materials',def:'RM=20-40MPa · ρ=0.91-0.97. PP: Living Hinge! HDPE: מיכלים. לא ניתן לציפוי ללא טיפול.'},
// ── חומרים מורכבים ──
{icon:'⬛',cat:'מרוכבים',he:'CFRP UD — פחמן חד-כיווני',en:'CFRP Unidirectional Carbon Fiber',tab:'materials',def:'RM=1500MPa · E=135GPa · ρ=1.55. חוזק/משקל הטוב ביותר! Autoclave Prepreg. מוליך חשמל.'},
{icon:'⬛',cat:'מרוכבים',he:'CFRP QI — פחמן Quasi-Isotropic',en:'CFRP Quasi Isotropic 0 45 90',tab:'materials',def:'RM=600MPa · E=55GPa · ρ=1.55. שכבות [0/±45/90]s. תכונות שוות בכל כיוון.'},
{icon:'⬛',cat:'מרוכבים',he:'GFRP זכוכית UD',en:'GFRP Glass Fiber Reinforced Polymer',tab:'materials',def:'RM=1000MPa · E=40GPa · ρ=1.90. זול מ-CFRP. לא מוליך חשמל. גופי סירות, טורבינות רוח.'},
{icon:'⬛',cat:'מרוכבים',he:'Kevlar Aramid — ארמיד',en:'Kevlar Aramid Composite',tab:'materials',def:'RM=1300MPa · E=80GPa · ρ=1.38. שריון, הגנה. חלש בלחיצה! קשה לחיתוך.'},
{icon:'⬛',cat:'מרוכבים',he:'C/C — פחמן-פחמן',en:'Carbon Carbon Composite',tab:'materials',def:'Tmax=3000°C! ρ=1.80. בלמי מטוסים, מגיני חום. מתחמצן מעל 400°C!'},
{icon:'⬛',cat:'מרוכבים',he:'Honeycomb Al — תא-דבש אלומיניום',en:'Aluminum Honeycomb Sandwich Panel',tab:'materials',def:'ρ=0.03-0.1 g/cm³! קשיחות ספציפית הגבוהה ביותר. פנלים תעופה. חובה איטום קצוות.'},
{icon:'⬛',cat:'מרוכבים',he:'Nomex Honeycomb — תא-דבש נומקס',en:'Nomex Honeycomb Sandwich',tab:'materials',def:'ρ=0.02-0.08. עמיד אש FST. FAR 25.853 מאושר. פנלים פנים מטוס.'},
{icon:'⬛',cat:'מרוכבים',he:'Al/SiC MMC — מרוכב מתכת-קרמיקה',en:'Aluminum Silicon Carbide Metal Matrix Composite',tab:'materials',def:'RM=400-500MPa · E=100-120GPa · ρ=2.80. E גבוה מ-Al ב-50%! CTE נמוך. PCD לעיבוד.'},
{icon:'⬛',cat:'מרוכבים',he:'Basalt Fiber — בזלת',en:'Basalt Fiber Composite',tab:'materials',def:'RM=1000-1100MPa · E=45-50GPa · Tmax=700°C · ρ=1.90. זול מ-CFRP, עמיד יותר מ-GFRP.'},
// ── אטמים ──
{icon:'🔵',cat:'אטמים',he:'O-ring AS568 — אטם עגול',en:'O-ring AS568 Standard',tab:'seals',def:'חישוב לחיצה 18-30% (סטטי) · 10-20% (הלוכי). מילוי ≤80%. AS568 גדלים סטנדרטיים.'},
{icon:'🔵',cat:'אטמים',he:'Buna-N NBR — חומר O-ring שמן',en:'NBR Buna-N O-ring Material',tab:'seals',def:'−34 עד +121°C. לשמן מינרלי, דלק והידראוליקה. הנפוץ ביותר. לא לקיטור.'},
{icon:'🔵',cat:'אטמים',he:'Viton FKM — חומר O-ring חום',en:'Viton FKM O-ring Material',tab:'seals',def:'−26 עד +205°C. לחום, דלק, שמן וחומצות. לקור מתון יש סוג GLT, עד כ-−40°C.'},
{icon:'🔵',cat:'אטמים',he:'EPDM — חומר O-ring מים',en:'EPDM O-ring Material',tab:'seals',def:'−57 עד +121°C. למים ולנוזל בלמים. בשמן מינרלי תופח ונכשל.'},
{icon:'🔵',cat:'אטמים',he:'PTFE — חומר O-ring אוניברסלי',en:'PTFE Encapsulated O-ring',tab:'seals',def:'לכימיה ולקור עמוק. לא גומי ולא חוזר לצורתו, ולכן משתמשים בו עם קפיץ או כטבעת גיבוי.'},
{icon:'🔵',cat:'אטמים',he:'Backup Ring PTFE — לחץ גבוה',en:'Backup Ring High Pressure טבעת גיבוי אטם',tab:'seals',def:'מיקום: בצד הלחץ הנמוך של טבעת O, מול המרווח · עיקרון: סוגרת את המרווח, כדי שהגומי לא יישחל לתוכו · לחץ מכיוון אחד: טבעת אחת, בצד הרחוק מהלחץ · לחץ משני הכיוונים: טבעת גיבוי בכל צד · מתי: בודקים מ-100 bar בערך, ומוקדם יותר כשהמרווח גדול או הלחץ…'},
{icon:'🔵',cat:'אטמים',he:'U-Cup Wiper — אטם פיסטון',en:'U-Cup Piston Seal',tab:'seals',def:'עיקרון: הלחץ פותח את השפות ומצמיד אותן למתכת · כיוון: הצד הפתוח פונה ללחץ · לחץ, פוליאורתן: עד 400 bar ברוב הדגמים · לחץ, NBR: עד 150 bar בדגם לדוגמה · מהירות: לרוב עד 0.5 m/s, ובחלק מהדגמים עד 1 m/s · שימוש: מוטות ובוכנות בגלילים הידראוליים…'},
{icon:'🔵',cat:'אטמים',he:'לחיצה Squeeze — עיצוב O-ring',en:'O-ring Squeeze Design',tab:'seals',def:'Face Seal 20-30% · סטטי רדיאלי 18-25% · הלוכי 10-20% · רוטרי 0-10%. מילוי נומינלי כ-75%.'},
// ── קפיצים ──
{icon:'🌀',cat:'קפיצים',he:'קצב קפיץ k — Spring Rate',en:'Spring Rate Stiffness',tab:'springs',def:'k = Gd⁴/(8D³n) [N/mm]. G=מודול גזירה. d=חוט. D=קוטר ממוצע. n=כריכות פעילות.'},
{icon:'🌀',cat:'קפיצים',he:'Wahl Factor — ריכוז מאמצים קפיץ',en:'Wahl Correction Factor',tab:'springs',def:'Kw = (4C-1)/(4C-4) + 0.615/C. C=D/d. מתקן עבור עקמומיות + גזירה ישירה.'},
{icon:'🌀',cat:'קפיצים',he:'אינדקס C = D/d — עיצוב קפיץ',en:'Spring Index C',tab:'springs',def:'C = D/d. תחום מקובל: 4–12, ולפי Machinery’s Handbook עד 14 · נמוך: קשה לכרוך ומרכז מאמץ · גבוה: רך, מסתבך ומתכופף'},
{icon:'🌀',cat:'קפיצים',he:'Music Wire SW — חוט קפיצים',en:'Music Wire Spring Material',tab:'springs',def:'G = 80 GPa, E = 207 GPa, עד 121°C. החוזק עולה ככל שהחוט דק. τ מותר סטטי כ-0.5 × Sut. לקפיצים כלליים'},
{icon:'🌀',cat:'קפיצים',he:'Cr-Si 9254 — קפיץ ביצועים',en:'Chrome Silicon Spring Steel',tab:'springs',def:'G = 80 GPa, עד 246°C, Sut מינימלי 1545–2070 MPa לפי הקוטר. לשסתומים ולעומס גבוה'},
{icon:'🌀',cat:'קפיצים',he:'SS 17-7PH — קפיץ אל-חלד',en:'17-7PH Stainless Spring',tab:'springs',def:'G = 76 GPa, עד 343°C, Sut מינימלי 1585–2365 MPa במצב CH900. לתעופה'},
{icon:'🌀',cat:'קפיצים',he:'Shot Peening — עמידות עייפות',en:'Shot Peening Springs',tab:'springs',def:'עיקרון: כדוריות יוצרות מאמץ לחיצה בפני השטח, ולכן סדק נפתח פחות · חיי עייפות: לפי יצרן שירות: פי 5 עד 10, ולעיתים יותר · גבול Zimmerli: אמפליטודה של 241 MPa עולה ל-398 MPa · בקרה: רצועת אלמן וכיסוי · סדר: הפגת מאמצים, Peening, Presetting · חימום…'},
{icon:'🌀',cat:'קפיצים',he:'Buckling — קריסת קפיץ ארוך',en:'Spring Buckling קיפוף L/D קפיץ ארוך',tab:'springs',def:'תנאי, פלדה: Lf < 2.63 × D / α · שני קצוות על משטח: α = 0.5: יציב עד Lf = 5.3 D · קצה אחד על משטח, אחד בציר: α = 0.707: עד 3.7 D · שני קצוות בציר: α = 1: עד 2.6 D · קצה אחד חופשי: α = 2: עד 1.3 D · פתרון: פין פנימי, בית חיצוני, או כמה קפיצים קצרים'},
// ── קורוזיה ──
{icon:'⚡',cat:'קורוזיה',he:'CFRP + Al — קורוזיה גלוונית',en:'CFRP Aluminum Galvanic Corrosion',tab:'corrosion',def:'קריטי: הגרפיט שב-CFRP נמצא בקצה הקתודי של הסדרה הגלוונית במי ים. חובה Glass ply barrier ו-Faying Surface Sealant.'},
{icon:'⚡',cat:'קורוזיה',he:'SS + Al — קורוזיה גלוונית',en:'Stainless Steel Aluminum Galvanic',tab:'corrosion',def:'הפרש במדד האנודי 0.40 V. גבוה. Alodine + Primer, בידוד Nylon washer.'},
{icon:'⚡',cat:'קורוזיה',he:'PREN — עמידות נירוסטה ל-Pitting',en:'PREN Pitting Resistance Equivalent',tab:'corrosion',def:'PREN = %Cr + 3.3×%Mo + 16×%N. ערכים: 304 כ-18, 316L 24–26, 2205 כ-34, 2507 42–43. לשירות במי ים דורשים בדרך כלל מעל 40.'},
{icon:'⚡',cat:'קורוזיה',he:'סדרת גלוון — Galvanic Series',en:'Galvanic Series Seawater',tab:'corrosion',def:'אציל: Au, Pt, CFRP, Inconel, SS, Cu. פעיל: Al, Zn, Mg. הפרש מותר במדד האנודי: עד 0.15 V בסביבה קשה, עד 0.25 V בסביבה רגילה.'},
{icon:'⚡',cat:'קורוזיה',he:'Mg + SS — קריטי',en:'Magnesium Stainless Steel Galvanic',tab:'corrosion',def:'הפרש במדד האנודי 1.25 V. לא לשלב! Mg מושמד לחלוטין בסביבה לחה.'},
{icon:'⚡',cat:'קורוזיה',he:'Faying Surface Sealant PR-1422',en:'Faying Sealant Galvanic Isolation',tab:'corrosion',def:'אטימה בין חומרים שונים. מניעת קורוזיה גלוונית. תעופה חובה.'},
// ── הידראוליקה ──
{icon:'💧',cat:'הידראוליקה',he:'כוח בוכנה F = P × A',en:'Hydraulic Cylinder Force',tab:'hydraulics',def:'F[N] = P[Pa] × A[m²]. 1 bar = 100,000 Pa. בוכנה ⌀63mm @200bar = כ-62 kN.'},
{icon:'💧',cat:'הידראוליקה',he:'ספיקה Q = A × v',en:'Hydraulic Flow Rate',tab:'hydraulics',def:'Q[L/min] = A[m²] × v[m/s] × 60,000. הספק kW = P[bar] × Q[L/min] / 600.'},
{icon:'💧',cat:'הידראוליקה',he:'ISO VG 46 — שמן הידראוליקה',en:'ISO VG 46 Hydraulic Oil',tab:'hydraulics',def:'צמיגות 46 cSt ב-40°C. ב-46 עד 71°C הצמיגות היא 36–16 cSt, הטווח הטוב למשאבת בוכנות (מחושב, שמן עם VI של 142).'},
{icon:'💧',cat:'הידראוליקה',he:'ISO VG 32 — שמן הידראוליקה קל',en:'ISO VG 32 Hydraulic Oil',tab:'hydraulics',def:'צמיגות 32 cSt ב-40°C. ב-37 עד 60°C הצמיגות היא 36–16 cSt (מחושב, שמן עם VI של 142). לסביבה של עד 35°C.'},
{icon:'💧',cat:'הידראוליקה',he:'Relief Valve — שסתום בטיחות',en:'Hydraulic Relief Valve',tab:'hydraulics',def:'מגביל לחץ מקסימלי במערכת. חובה בכל מערכת הידראוליקה! הגנה מפיצוץ.'},
{icon:'💧',cat:'הידראוליקה',he:'עיקרון פסקל — Hydraulic Principle',en:'Pascal Principle Hydraulics',tab:'hydraulics',def:'לחץ מועבר שווה בכל כיוון בנוזל. יתרון מכני = A2/A1.'},
// ── ניתוח עומסים ──
{icon:'📊',cat:'ניתוח עומסים',he:'σ = M×c/I — מאמץ כיפוף',en:'Bending Stress Beam',tab:'stress',def:'σ[MPa] = M[N·mm] × c[mm] / I[mm⁴]. I_rect=bh³/12. c=h/2. M_max(פשוטה)=PL/4.'},
{icon:'📊',cat:'ניתוח עומסים',he:'τ = T×r/J — מאמץ פיתול',en:'Torsion Shear Stress Shaft',tab:'stress',def:'τ[MPa] = T[N·mm] × r[mm] / J[mm⁴]. J_solid=πD⁴/32. J_hollow=π(D⁴-d⁴)/32.'},
{icon:'📊',cat:'ניתוח עומסים',he:'Von Mises — מאמץ שקול',en:'Von Mises Equivalent Stress',tab:'stress',def:'σ_v = √(σ²+3τ²). SF = Sy/σ_v. קריטריון כניעה לחומרים דקטיליים.'},
{icon:'📊',cat:'ניתוח עומסים',he:'Kt = 3 — ריכוז מאמצים חור',en:'Stress Concentration Factor Hole',tab:'stress',def:'חור קטן בלוח רחב במתיחה: 3. מדרגה בציר בכיפוף, D/d = 1.2: 1.64 ב-r/d = 0.1, ו-1.95 ב-r/d = 0.05. חריץ שגם, כרסום קצה: כיפוף 2.26, פיתול 2.20.'},
{icon:'📊',cat:'ניתוח עומסים',he:'SF — מקדם בטיחות',en:'Safety Factor Design',tab:'stress',def:'מול Sy: 1.25–1.5 כשהכול ידוע בוודאות, 2–2.5 במכונה רגילה, 3–4 כשיש אי-ודאות. בעייפות: אותם מקדמים מול גבול העייפות. בהרמה, בלחץ ובתעופה המקדם קבוע בתקן.'},
{icon:'📊',cat:'ניתוח עומסים',he:'δ_max קורה פשוטה — שקיעה',en:'Beam Deflection Simply Supported',tab:'stress',def:'δ = PL³/(48EI). קורה קנטילבר: δ=PL³/(3EI). E_steel=200GPa, E_Al=70GPa.'},
// ── FMEA ──
{icon:'⚠️',cat:'FMEA',he:'RPN = S × O × D',en:'Risk Priority Number RPN FMEA',tab:'fmea',def:'מכפלה של חומרה, תדירות וגילוי, עד 1000. אין סף אחד לכולם: הוא נקבע אצל הלקוח או בארגון. כש-S הוא 9 או 10 בודקים גם ב-RPN נמוך.'},
{icon:'⚠️',cat:'FMEA',he:'Severity S=9-10 — בטיחות',en:'FMEA Severity Critical',tab:'fmea',def:'S=9: סכנה לבטיחות עם אזהרה מראש. S=10: סכנה לבטיחות בלי אזהרה. רק שינוי תכן מוריד את S.'},
{icon:'⚠️',cat:'FMEA',he:'MIL-STD-1629A — FMEA ביטחוני',en:'MIL-STD-1629A FMEA Military',tab:'fmea',def:'תקן FMECA אמריקאי משנת 1980. בוטל ב-1998 בלי תחליף. קטגוריות חומרה I עד IV.'},
{icon:'⚠️',cat:'FMEA',he:'FTA — ניתוח עץ כשל',en:'Fault Tree Analysis FTA',tab:'fmea',def:'Top-Down. שערי AND/OR. P(AND)=P₁×P₂. P(OR)=1-(1-P₁)(1-P₂). IEC 61025.'},
{icon:'⚠️',cat:'FMEA',he:'AIAG VDA 2019 — FMEA אוטומוטיב',en:'AIAG VDA FMEA 2019',tab:'fmea',def:'גרסה חדשה 2019. AP במקום RPN. 7 שלבי FMEA. תחליף FMEA-4.'},
// ── ניהול שינויים ──
{icon:'📄',cat:'ניהול שינויים',he:'ECO ECN — שינוי הנדסי',en:'Engineering Change Order ECO ECN',tab:'changes',def:'ECR → ניתוח → ECO Board → יישום → REV. מספר שינוי + תאריך + אישור.'},
{icon:'📄',cat:'ניהול שינויים',he:'REV Control — ניהול גרסאות',en:'Revision Control Drawing',tab:'changes',def:'אותיות לפי הסדר, A, B, C, בלי I, O, Q, S, X, Z, לפי ASME Y14.35. Rev - הוא שרטוט לפני שינוי.'},
{icon:'📄',cat:'ניהול שינויים',he:'MIL-STD-100 — שרטוט הנדסי',en:'MIL-STD-100 Engineering Drawing',tab:'changes',def:'תקן ביטחוני לשרטוטים הנדסיים. כותרת, REV, אותיות אסורות.'},
{icon:'📄',cat:'תעופה/ביטחוני',he:'ITAR EAR — בקרת יצוא',en:'ITAR Export Control',tab:'standards',sub:'military',def:'ITAR = International Traffic in Arms. USML. EAR = אזרחי. ECCN. חובה לסמן!'},{icon:'💻',cat:'עיבוד מכני',he:'תכנות CNC — קודי G ו-M, מחזורים, Fanuc / Heidenhain / Siemens',en:'CNC programming G-code M-code canned cycle G71 G83 work offset G54 Heidenhain Siemens post processor',tab:'machining',sub:'cnc',def:'מבנה תוכנית לפי ISO 6983-1, טבלת קודי G ו-M, תוכנית לדוגמה עם הסבר לכל שורה, G71/G70 במחרטה, אותו מחזור בשלושה בקרים, ושרשרת CAM ו-Post.'},{icon:'🦺',cat:'עיבוד מכני',he:'בטיחות מכונות — ISO 12100, PL לפי ISO 13849, נעילה ותיוג',en:'machine safety ISO 12100 risk assessment ISO 13849 performance level PLr LOTO lockout tagout guard interlock ISO 23125 ISO 16090',tab:'machining',sub:'safety',def:'הערכת סיכונים ושלושת צעדי ההפחתה, בורר PLr, מיגון ומרחקים, תקנים לפי סוג מכונה, נוהל נעילה ותיוג, סיכונים במכונות עיבוד והחקיקה בישראל.'},{icon:'🏭',cat:'תמחיר',he:'ייצור רזה — OEE, זמן טאקט, חוק ליטל, SMED, 5S',en:'lean OEE takt time Little\'s law WIP lead time SMED quick changeover 5S seven wastes muda',tab:'pricing',sub:'lean',def:'מחשבוני OEE, טאקט וזמן אספקה, הכנה מהירה בעיבוד שבבי, שבעת הבזבוזים ו-5S, עם מקורות.'},{icon:'🤝',cat:'תמחיר',he:'רכש ושרשרת אספקה — RFQ, Incoterms, EN 10204, FAI, AS9100',en:'purchasing supply chain RFQ Incoterms 2020 EN 10204 3.1 certificate AS9102 FAI AS9100 8.4 flow down supplier',tab:'pricing',sub:'purchase',def:'רשימת בדיקה לבקשת הצעת מחיר, טבלת 11 כללי Incoterms 2020, סוגי תעודות EN 10204, טופסי AS9102 ובקרת ספקים לפי AS9100D.'},{icon:'◤',cat:'תקנים',he:'ISO 13715 — סימון שוליים לא מוגדרים (גרד, הסרת חומר)',en:'ISO 13715 edges of undefined shape burr undercut passing edge symbol break sharp edges',tab:'standards',sub:'gdt_std',def:'משמעות הסימנים +, − ו-±, איך כותבים גודל, כיוון וציון כללי לכל החלק.'},{icon:'⏱️',cat:'מחשבונים',he:'מחשבון זמן מחזור מתוך מאפייני החלק',en:'cycle time estimate machining time turning drilling milling setup cost per part',tab:'machining',sub:'formulas',def:'חריטה, הקצעה, קידוח וכרסום, תוספות לא-חיתוך, הכנה לחלק ועלות זמן מכונה.'},{icon:'📐',cat:'מחשבונים',he:'מחשבון הסטת כלי בולט',en:'tool deflection end mill overhang stickout cantilever',tab:'machining',sub:'formulas',def:'סטיית קצה של כרסום בקצה לפי F·L³/(3·E·I), קרביד או HSS.'},{icon:'🔥',cat:'מחשבונים',he:'מחשבון חוזק ריתוך מילוי (EN 1993-1-8, AWS D1.1)',en:'fillet weld strength throat EN 1993-1-8 AWS D1.1 FEXX',tab:'welding',sub:'prep',def:'גרון אפקטיבי, תסבולת לפי השיטה הפשוטה של EN 1993-1-8 או מאמץ מותר לפי AWS, וניצולת.'},{icon:'🔩',cat:'מחשבונים',he:'מחשבון אורך הברגה מינימלי בחור מוברג',en:'thread engagement length tapped hole stripping Machinery\'s Handbook',tab:'threads',sub:'tapping',def:'Le ו-J לפי Machinery\'s Handbook, אורך נדרש בחומר חלש מהבורג.'},
{icon:'📄',cat:'ניהול שינויים',he:'Title Block — כותרת שרטוט',en:'Drawing Title Block',tab:'changes',def:'מספר שרטוט, מספר חלק, שם, REV, חומר, קנה מידה, היטל, סובלנות כללית, גימור ואישור.'},
{icon:'📄',cat:'ניהול שינויים',he:'ISO 2768-mK — סובלנות כותרת',en:'ISO 2768 mK General Tolerance Title Block',tab:'changes',def:'סובלנות כללית בכותרת השרטוט. m היא הדרגה הבינונית למידות. K שייכת לחלק 2, שבוטל, ומופיעה בשרטוטים ישנים.'},
// ── טכנולוגיות עיבוד ──
{icon:'🏭',cat:'טכנולוגיות',he:'VMC — מרכז עיבוד אנכי',en:'Vertical Machining Center VMC',tab:'mfgtech',def:'גמיש: כיסים, קונטורים, קדחים. סבולת: גמר IT7–IT8, חספוס IT11–IT13 · Ra: לרוב 1–10 μm, אפשר 0.2 μm · הזנה לשן: 0.05–0.5 mm · מחליף כלים: Haas VF-2: 20 כלים בקרוסלה',sub:'machining'},
{icon:'🏭',cat:'טכנולוגיות',he:'HMC — מרכז עיבוד אופקי',en:'Horizontal Machining Center HMC',tab:'mfgtech',def:'פלטה אחת נחתכת ואחרת נטענת. דוגמה: Haas EC-630: 7,500 rpm, 51 כלים · החלפת פלטה: 17.5 s ב-Okuma MA-8000H · ציר B: מסובב את החלק לארבעה צדדים',sub:'machining'},
{icon:'🏭',cat:'טכנולוגיות',he:'מחרטה CNC — Turning Center',en:'CNC Lathe Turning Center',tab:'mfgtech',def:'חלקים עגולים, גם בהזנת מוט אוטומטית. צירים: X לקוטר, Z לאורך · סבולת בגמר: IT7–IT8. ב-Ø40, IT7 הוא 0.025 mm · Ra: לרוב 0.5–5 μm · דוגמה: Haas ST-20: 4,000 rpm, 12 תחנות',sub:'machining'},
{icon:'🏭',cat:'טכנולוגיות',he:'Mill-Turn — כרסום+חריטה',en:'Mill Turn Multitasking Machine',tab:'mfgtech',def:'חלק מורכב בלי להעביר בין מכונות. עיקרון: ראש כרסום על ציר B מול ספינדל של מחרטה · דוגמה: DMG MORI CTX beta 450 TC: קוטר עד 500 mm',sub:'machining'},
{icon:'🏭',cat:'טכנולוגיות',he:'Swiss Type — מחרטה שוויצרית',en:'Swiss Type Sliding Headstock',tab:'mfgtech',def:'החלק לא מתכופף, גם כשהוא ארוך ודק. עיקרון: המוט נע בתוך תותב מוביל, והכלי חותך צמוד אליו · שימוש: ברגים רפואיים, פינים, שעונים',sub:'machining'},
{icon:'🏭',cat:'טכנולוגיות',he:'5-ציר — 5-Axis Machining',en:'5-Axis CNC Machining',tab:'mfgtech',def:'חמישה צדדים בהידוק אחד, וכלי קצר וקשיח. 3+2: מטים את החלק, ואז חותכים בשלושה צירים · סימולטני: כל הצירים נעים יחד · RTCP: הבקר שומר על קצה הכלי במקום כשהצירים מסתובבים',sub:'machining'},
{icon:'🏭',cat:'טכנולוגיות',he:'Broaching — חריצי מפתח',en:'Broaching Keyway Spline',tab:'mfgtech',def:'כלי עם שיניים שגדלות בהדרגה חותך חריץ מפתח, שגם או פרופיל פנימי במעבר אחד. כלי יקר, ולכן לכמויות.',sub:'machining'},
{icon:'🏭',cat:'טכנולוגיות',he:'לייזר Fiber — חיתוך פח',en:'Fiber Laser Cutting',tab:'mfgtech',def:'פלדה: עד 30 mm ב-12 kW, עד 40 mm ב-24 kW · נירוסטה: עד 40 mm ב-12 kW · נחושת: עד 16 mm ב-12 kW · Ra: 3.2–6.3 μm · אזור מושפע חום: 0.025–0.075 mm · אורך גל: כ-1.07 μm',sub:'cutting'},
{icon:'🏭',cat:'טכנולוגיות',he:'Waterjet — מים בלחץ',en:'Waterjet Cutting Abrasive',tab:'mfgtech',def:'חול גרנט נשאב לתוך סילון המים וחותך. לחץ: עד כ-600 MPa (87,000 psi) · עובי: עד 305 mm. לרוב עד 75 mm · דיוק: בממוצע ±0.08 mm, לפי היצרן · חומרים: מתכת, מרוכבים, אבן, קרמיקה, זכוכית',sub:'cutting'},
{icon:'🏭',cat:'טכנולוגיות',he:'Plasma — פלזמה',en:'Plasma Cutting HD',tab:'mfgtech',def:'מהיר בלוחות עבים, ומכונה זולה מלייזר. עובי: 0.75–200 mm. לרוב 5–25 mm · מיקום חור: ±0.8 mm בעובי 5–35 mm · שיפוע הקצה: 2–7°, בתהליך מבוקר 1–2° · Ra: 1.6–3.2 μm · אזור מושפע חום: עד 5 mm',sub:'cutting'},
{icon:'🏭',cat:'טכנולוגיות',he:'Press Brake — כיפוף CNC',en:'CNC Press Brake',tab:'mfgtech',def:'Air Bending: פחות כוח, חזרה קפיצית גדולה יותר · Bottoming: הפח נלחץ לתבנית, פחות חזרה · Coining: כוח גבוה פי כמה, כמעט ללא חזרה · דיוק זווית: כ-0.3° עם מדידת זווית בזמן הכיפוף',sub:'bending'},
{icon:'🏭',cat:'טכנולוגיות',he:'Roll Forming — גלגול פרופיל',en:'Roll Forming Continuous',tab:'mfgtech',def:'פרופיל ארוך וקבוע בקצב גבוה. מהירות קו: 9–180 m/min · תחנות: 6–24 · פרופילים: U, C, Z ופרופילים מורכבים',sub:'bending'},
{icon:'🏭',cat:'טכנולוגיות',he:'Deep Drawing — משיכה עמוקה',en:'Deep Drawing Sheet Metal',tab:'mfgtech',def:'משיכה ראשונה: הקטנת קוטר עד 48%, כלומר יחס משיכה עד כ-1.9 · מתי זו משיכה עמוקה: עומק שווה לקוטר או גדול ממנו · מחזיק הדיסק: מונע קמטים · חומרים: פלדה רכה, אלומיניום, פליז, נירוסטה',sub:'bending'},
{icon:'🏭',cat:'טכנולוגיות',he:'Hydroforming — הידרופורמינג',en:'Hydroforming Tube Sheet',tab:'mfgtech',def:'צורה מורכבת בחלק אחד, בלי ריתוך. צינורות: לדוגמה 28–250 MPa · פחים: עד 200 MPa, עובי 0.1–16 mm · שימוש: מסגרות רכב, חלקי מבנה, אופניים',sub:'bending'},
{icon:'🏭',cat:'טכנולוגיות',he:'Turret Punch — ניקוב טורט',en:'CNC Turret Punch Press',tab:'mfgtech',def:'מתאים לסדרות קטנות ובינוניות, בלי תבנית ייעודית. עיקרון: מגדל כלים מסתובב, והפח זז מתחת לפטיש · פעולות: ניקוב, Nibbling, הטבעה ותריסים · מרווח: 5–10% מהעובי לצד',sub:'punching'},
{icon:'🏭',cat:'טכנולוגיות',he:'Progressive Die — כלי עיתון',en:'Progressive Die Stamping',tab:'mfgtech',def:'הרצועה מתקדמת מתחנה לתחנה, ופיני מיקום קובעים את המיקום. קצב: 7–1,500 חלקים לדקה · כדאיות: לרוב מ-50,000–100,000 חלקים בשנה · מחיר תבנית: $30,000 עד מעל $250,000 · שלבים: ניקוב, גזירה, כיפוף, עיצוב, הפרדה',sub:'punching'},
{icon:'🏭',cat:'טכנולוגיות',he:'Fine Blanking — ניקוב עדין',en:'Fine Blanking',tab:'mfgtech',def:'שלושה כוחות: גזירה, V-Ring ולחץ נגדי. דיוק: ±0.008–0.05 mm · Ra של הקצה: יורד עד 2.0 μm · מרווח: כ-0.5% מהעובי, מול 5–10% בגזירה רגילה · V-Ring: ננעץ סביב הקו ומונע זרימה הצידה',sub:'punching'},
{icon:'🏭',cat:'טכנולוגיות',he:'HPDC — יציקת לחץ גבוה',en:'High Pressure Die Casting',tab:'mfgtech',def:'לחץ הזרקה: 7–207 MPa בתא קר · סבולת: CT4–CT6 (ISO 8062) · Ra: 0.8–3.2 μm · משקל מרבי: אבץ 34 kg, אלומיניום 30 kg, מגנזיום 20 kg · תא קר: אלומיניום · תא חם: אבץ ומגנזיום',sub:'casting'},
{icon:'🏭',cat:'טכנולוגיות',he:'Investment Casting — אבוד שעווה',en:'Investment Casting Lost Wax',tab:'mfgtech',def:'סבולת: CT5–CT7 (ISO 8062) · ב-100 מ״מ: ברזליות ±0.9 mm, לא ברזליות ±0.4 mm · Ra: אלומיניום 0.8–2.6 μm, נירוסטה 2.3–3.2 μm · דופן מינימלית: 0.75–1.5 mm · משקל: לרוב עד 5 kg, אפשר עד 100 kg · כמות: מ-50 חלקים',sub:'casting'},
{icon:'🏭',cat:'טכנולוגיות',he:'Sand Casting — יציקת חול',en:'Sand Casting',tab:'mfgtech',def:'מתאים ליחידה אחת ולחלקים ענקיים. סבולת: CT9–CT13 (ISO 8062) · Ra: כ-25 μm, תחום 12.5–50 μm · משקל: 100 g עד 100 ton · התכווצות: ברזל 10, פלדה 20, אלומיניום 13 מ״מ למטר',sub:'casting'},
{icon:'🏭',cat:'טכנולוגיות',he:'חישול חם — Hot Forging',en:'Hot Forging',tab:'mfgtech',def:'פלדה: 760–1200°C · אלומיניום: 310–450°C · טיטניום: 825–900°C · סגסוגות ניקל: 750–1125°C · סבולת: +1.5 / −0.5 mm בחלק פלדה של 0.5–1 kg · Ra: 6.3–12.5 μm · שיפוע: 2–5°',sub:'forging'},
{icon:'🏭',cat:'טכנולוגיות',he:'חישול קר — Cold Forging',en:'Cold Forging',tab:'mfgtech',def:'סבולת קוטר: 0.1–0.2 mm · סבולת אורך: 0.6–3 mm · Ra: 0.25–1.5 μm · חוזק מתיחה: עולה ב-30–120% · קצב: 600–1800 חלקים בשעה · כמות: מ-30,000 בשנה לחלק קטן',sub:'forging'},
{icon:'🏭',cat:'טכנולוגיות',he:'Extrusion — דחיסת פרופיל',en:'Aluminum Extrusion',tab:'mfgtech',def:'אלומיניום: 400–500°C · פליז: 650°C · פלדה: 1100–1250°C · מהירות: אלומיניום טהור 70 m/min, סגסוגת מוקשית 1 m/min · סבולת: 0.16 mm ב-⌀10, 0.60 mm ב-⌀300 (מתכת רכה)',sub:'forging'},
{icon:'🏭',cat:'טכנולוגיות',he:'Surface Grinding — השחזת שטח',en:'Surface Grinding',tab:'mfgtech',def:'מישוריות: ±0.005 mm בייצור, ±0.0025 mm בעבודה מדויקת · עובי: ±0.0075 mm בייצור · Ra: לרוב 0.1–2 μm · עומק מעבר בגמר: 0.01–0.025 mm · מהירות גלגל: 30–35 m/s',sub:'grinding'},
{icon:'🏭',cat:'טכנולוגיות',he:'Cylindrical Grinding — השחזה גלילית',en:'Cylindrical Grinding OD ID',tab:'mfgtech',def:'קוטר חיצוני: ±0.0065 mm בייצור, ±0.0025 mm מדויק · חור: ±0.0065 mm בייצור, ±0.00125 mm מדויק · Centerless: ±0.0025 mm בייצור, ±0.00065 mm מדויק · Ra: לרוב 0.1–2 μm',sub:'grinding'},
{icon:'🏭',cat:'טכנולוגיות',he:'Honing — הונינג',en:'Honing Cross Hatch האנינג',tab:'mfgtech',def:'אבנים מסתובבות ונעות הלוך ושוב. החריצים המוצלבים מחזיקים שמן. סבולת קוטר: ±0.005 mm והדוק יותר · Ra: 0.2–0.4 μm בשסתומים ובבלוקים הידראוליים · זווית Cross-hatch: 25–60°, לפי סוג המנוע',sub:'grinding'},
{icon:'🏭',cat:'טכנולוגיות',he:'Lapping — לפינג',en:'Lapping Superfinish ליפוש',tab:'mfgtech',def:'אבקה שוחקת בין החלק לפלטה, בתנועה שמשתנה כל הזמן. גליליות: 0.0015 mm בחורים · עגוליות: 0.0004 mm · Ra: 0.10–0.15 μm בחורים, תחום 0.025–0.8 μm',sub:'grinding'},
{icon:'🏭',cat:'טכנולוגיות',he:'Sinker EDM — EDM שקיעה',en:'Sinker EDM Die Sinking',tab:'mfgtech',def:'דיוק: ±0.025 mm בייצור, ±0.005 mm בתנאים מיטביים · Ra: לרוב 1.6–4.8 μm, מראה 0.05 μm · שכבה מושפעת: 0.0025–0.15 mm · אלקטרודה: גרפיט או נחושת · חור מינימלי: 0.05 mm',sub:'edm'},
{icon:'🏭',cat:'טכנולוגיות',he:'Wire EDM — WEDM',en:'Wire EDM',tab:'mfgtech',def:'דיוק: לרוב ±0.013 mm. מיקום עד ±0.003 mm · Ra: לרוב 0.75–1.25 μm, אפשר 0.4 μm · קוטר חוט: 0.03–0.30 mm · חומר החוט: פליז, נחושת, טונגסטן או מוליבדן · עובי: עד 150 mm',sub:'edm'},
{icon:'🏭',cat:'טכנולוגיות',he:'ECM — עיבוד אלקטרוכימי',en:'Electrochemical Machining ECM',tab:'mfgtech',def:'בלי שכבת התכה, בלי מאמצים ובלי שחיקת כלי. דיוק: ±0.1 mm בחלל מעוגל, ±0.025 mm בחיתוך חזיתי · Ra: לרוב 0.4–0.8 μm, אפשר 0.1 μm · מתח: 5–30 V · עיקרון: המתכת מתמוססת לתוך אלקטרוליט',sub:'edm'},
{icon:'🏭',cat:'טכנולוגיות',he:'Zero-Point — אפס מרכזי',en:'Zero Point Fixture System Erowa',tab:'mfgtech',def:'מכינים מתקן מחוץ למכונה ומחליפים בלי כיוון. חזרתיות: פחות מ-0.005 mm · כוח משיכה: 8–28 kN למודול · שחרור: אוויר של 6 bar. הנעילה בקפיץ',sub:'jigs'},
{icon:'🏭',cat:'טכנולוגיות',he:'3-2-1 עיקרון זיווד',en:'3-2-1 Locating Principle Fixture',tab:'mfgtech',def:'קודם מאתרים ואז מהדקים. ההידוק דוחף אל נקודות האיתור. מישור ראשון: 3 נקודות: Z וסיבוב סביב X ו-Y · מישור שני: 2 נקודות: Y וסיבוב סביב Z · מישור שלישי: נקודה אחת: X',sub:'jigs'},
{icon:'🏭',cat:'טכנולוגיות',he:'Thread Rolling — גלגול הברגה',en:'Thread Rolling',tab:'mfgtech',def:'מאמצי לחיצה ורדיוס חלק בשורש משפרים את חיי העייפות. Ra: עד 0.8 μm, מול 1.6 μm ומעלה בחיתוך · גלם: קוטר קרוב לקוטר הפסיעה · מהירות: עד פי 10 מחריטת הברגה',sub:'rolling'},
{icon:'🏋️',cat:'טכנולוגיות',he:'כבישה — Pressing Technologies',en:'Pressing Compacting Coining',tab:'mfgtech',def:'טביעה, הבלטה, Swaging, Crimping, אבקות, HIP ו-Clinching. עיצוב בלחץ בלי הסרת חומר.',sub:'pressing'},
{icon:'🏋️',cat:'טכנולוגיות',he:'Coining — טביעה/כבישת מטבעות',en:'Coining',tab:'mfgtech',def:'פני השטח מועתקים מהכלי, וכמעט אין קפיציות. לחץ: עד 1375 MPa לפרטים עדינים מאוד · עיקרון: תבנית סגורה, המתכת זורמת לכל פינה · שימוש: מטבעות, מדליות וכיול חלקים',sub:'pressing'},
{icon:'🏋️',cat:'טכנולוגיות',he:'Swaging — Swaging',en:'Swaging Rotary',tab:'mfgtech',def:'המתכת מתחזקת בעיבוד קר. עיקרון: לסתות מכות סביב ומקטינות את הקוטר · שימוש: קצות כבלי פלדה, צינורות וצירים מדורגים',sub:'pressing'},
{icon:'🏋️',cat:'טכנולוגיות',he:'Crimping — כבישת סגירה',en:'Crimping Electrical',tab:'mfgtech',def:'חיבור מהיר בלי חום. עיקרון: שרוול נלחץ סביב מוליך או צינור · תקן: IPC/WHMA-A-620 לרתמות חשמל · בדיקה: גובה הלחיצה ובדיקת משיכה',sub:'pressing'},
{icon:'🏋️',cat:'טכנולוגיות',he:'כבישת אבקות PM',en:'Powder Metallurgy Pressing Sintering',tab:'mfgtech',def:'גלגלי שיניים ומסבים ספוגי שמן, כמעט בלי עיבוד. לחץ: 230–620 MPa · צפיפות אחרי כבישה: 65–85% · סינטור פלדה: 1100–1300°C · סינטור אלומיניום: 325–400°C · קצב: 100–300 חלקים בשעה',sub:'pressing'},
{icon:'🏋️',cat:'טכנולוגיות',he:'HIP — כבישה חמה איזוסטטית',en:'Hot Isostatic Pressing HIP',tab:'mfgtech',def:'סוגר נקבוביות פנימיות ומשפר עייפות. עיקרון: גז אינרטי לוחץ מכל הכיוונים בחום · דוגמה: Inconel 718 מודפס: 1020°C, 200 MPa, חצי שעה (מחקר NIST) · שימוש: יציקות, הדפסת מתכת ואבקות',sub:'pressing'},
{icon:'🏋️',cat:'טכנולוגיות',he:'Clinching — חיבור כבישה',en:'Clinching Sheet Metal Joining',tab:'mfgtech',def:'מחבר חומרים שונים בלי חום ובלי לפגוע בציפוי. עובי: מ-0.1 mm ללוח ועד 20 mm בסך הכול · חוזק סטטי: עד 70% מנקודת ריתוך · חוזק החומר: עד 800 MPa',sub:'pressing'},
{icon:'🔨',cat:'טכנולוגיות',he:'מסגרות — Bench Work Fitting',en:'Metal Fitting Bench Work',tab:'mfgtech',def:'סימון, שיוף, קידוח, הברזה, הסרת גרדים, ניטים, הרכבה וגרידה.',sub:'fitting'},
{icon:'🔨',cat:'טכנולוגיות',he:'סימון — Layout Marking',en:'Layout Marking Scriber',tab:'mfgtech',def:'מודדים מאותו ייחוס של השרטוט. סימון: צבע כחול ומחט סימון, קו דק אחד · פטיש ונקר: נקודה שמונעת מהמקדח לברוח · גובה: מד גובה ±0.03 mm עד 300 mm · V-Block: מחזיק חלק עגול',sub:'fitting'},
{icon:'🔨',cat:'טכנולוגיות',he:'פצירה — Filing',en:'Filing Bench Work',tab:'mfgtech',def:'Bastard: גס, להסרה מהירה · Second cut: בינוני · Smooth: עדין, לגמר · Single cut: שיניים בכיוון אחד, פני שטח חלקים · Double cut: שיניים צולבות, הסרה מהירה',sub:'fitting'},
{icon:'🔨',cat:'טכנולוגיות',he:'הברזה — Hand Tapping',en:'Hand Tapping Bench',tab:'mfgtech',def:'להברגה M6×1 מקדח 5.0 mm, להברגה M10×1.5 מקדח 8.5 mm (קוטר פחות פסיעה). Taper: 7–10 כריכות משופעות, להתחלה · Plug: 3–5 כריכות, לשימוש כללי · Bottoming: 1–2 כריכות, לתחתית חור עיוור',sub:'fitting'},
{icon:'🔨',cat:'טכנולוגיות',he:'גרידה — Scraping',en:'Scraping Surface Scraping',tab:'mfgtech',def:'מישוריות גבוהה, והשקעים מחזיקים שמן. חספוס: 5–10 נקודות לאינץ׳ רבוע · גמר: 24–36 נקודות לאינץ׳ רבוע · בדיקה: צבע כחול על משטח ייחוס מראה את נקודות המגע',sub:'fitting'},
{icon:'🔨',cat:'טכנולוגיות',he:'Deburring — הסרת ריצים',en:'Deburring Chamfer Radius',tab:'mfgtech',def:'קצה נקי מונע פציעות, הרכבה עקומה וסדקים. כלים: סכין הסרה, מקדח Countersink, אבן או בד שוחק · שבירת קצה: לפי ההערה בשרטוט',sub:'fitting'},
{icon:'🔨',cat:'טכנולוגיות',he:'Helicoil — שיקום הברגה',en:'Helicoil Thread Insert Repair',tab:'mfgtech',def:'מחזק הברגה באלומיניום. עיקרון: קודחים, מבריזים במברז STI ומכניסים קפיץ · מידות: לפי טבלת היצרן, ראו בדף התותבים · Keensert: תותב מלא עם נעילה, לעומס גבוה',sub:'fitting'},
{icon:'🔨',cat:'טכנולוגיות',he:'ניטים Rivet — חיבור',en:'Riveting Solid Pop Blind',tab:'mfgtech',def:'מרחק מהקצה: לפחות 2D. ראש שקוע: לפחות 2.5D · פסיעה: לפחות 3D, לרוב 4–6D · ראש סגירה: קוטר 1.5D, גובה 0.5D · קוטר ניט: כפי 3 מעובי הלוח העבה · חומרים: AD: 2117-T4. DD: 2024-T4',sub:'fitting'},
{icon:'🔨',cat:'טכנולוגיות',he:'Ultrasonic — ניקוי אולטרא-סאונד',en:'Ultrasonic Cleaning',tab:'mfgtech',def:'מנקה גם חורים עיוורים. כ-25 kHz: בועות גדולות, לכלוך כבד · תדר גבוה יותר: בועות קטנות, חורים וחלקים עדינים',sub:'fitting'},
{icon:'⚒️',cat:'טכנולוגיות',he:'חישול חם — Hot Forging',en:'Hot Forging',tab:'mfgtech',def:'פלדה: 760–1200°C · אלומיניום: 310–450°C · טיטניום: 825–900°C · סגסוגות ניקל: 750–1125°C · סבולת: +1.5 / −0.5 mm בחלק פלדה של 0.5–1 kg · Ra: 6.3–12.5 μm · שיפוע: 2–5°',sub:'forging'},
{icon:'⚒️',cat:'טכנולוגיות',he:'חישול קר — Cold Forging',en:'Cold Forging',tab:'mfgtech',def:'סבולת קוטר: 0.1–0.2 mm · סבולת אורך: 0.6–3 mm · Ra: 0.25–1.5 μm · חוזק מתיחה: עולה ב-30–120% · קצב: 600–1800 חלקים בשעה · כמות: מ-30,000 בשנה לחלק קטן',sub:'forging'},
{icon:'📏',cat:'טכנולוגיות',he:'גלגול חם — Hot Rolling',en:'Hot Rolling',tab:'mfgtech',def:'הקטנת חתך גדולה בכוח נמוך יחסית. פלדה: מחוממת עד כ-1300°C · מוצרים: סלילים, לוחות, מוטות, קורות · קליפה (Mill scale): FeO ברובה, ומעליה Fe3O4 ו-Fe2O3',sub:'rolling'},
{icon:'📏',cat:'טכנולוגיות',he:'גלגול קר — Cold Rolling',en:'Cold Rolling CR Sheet',tab:'mfgtech',def:'מתאים לגופי רכב ולמוצרי חשמל. תוצאה: עובי מדויק, פני שטח חלקים, חוזק גבוה יותר · לפני: הסרת קליפה בחומצה · אחרי: ריכוך, אם צריך לעצב את הפח',sub:'rolling'},
{icon:'📏',cat:'טכנולוגיות',he:'גלגול הברגה — Thread Rolling',en:'Thread Rolling',tab:'mfgtech',def:'מאמצי לחיצה ורדיוס חלק בשורש משפרים את חיי העייפות. Ra: עד 0.8 μm, מול 1.6 μm ומעלה בחיתוך · גלם: קוטר קרוב לקוטר הפסיעה · מהירות: עד פי 10 מחריטת הברגה',sub:'rolling'},
{icon:'🖨️',cat:'טכנולוגיות',he:'FDM — הדפסת חוט',en:'FDM Fused Deposition Modeling',tab:'mfgtech',def:'הדרך הזולה לאב טיפוס. דיוק: ±0.5%, לפחות ±0.5 mm. תעשייתי ±0.3% · עובי שכבה: 0.1–0.3 mm · פרט מינימלי: 2 mm · חומרים: PLA, ABS, PETG, TPU, ניילון, PEEK, Ultem',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'SLA DLP — ריזין UV',en:'SLA DLP Stereolithography Resin',tab:'mfgtech',def:'פרטים עדינים, דגמים ורפואת שיניים. דיוק: ±0.3%, לפחות ±0.3 mm. תעשייתי ±0.2%, לפחות ±0.13 mm · עובי שכבה: 0.05–0.1 mm · פרט מינימלי: 0.2 mm · אחרי ההדפסה: שטיפה והקשיה באור UV',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'SLS MJF — אבקת ניילון',en:'SLS MJF Selective Laser Sintering',tab:'mfgtech',def:'חלקים נעים ומורכבים בהדפסה אחת. דיוק: ±0.3%, לפחות ±0.3 mm · עיקרון: לייזר מאחה אבקה, והאבקה שמסביב תומכת',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'DMLS SLM — הדפסת מתכת לייזר',en:'DMLS SLM Metal Laser Printing',tab:'mfgtech',def:'דיוק: כ-±0.05 mm בחלקים אופייניים (טיטניום) · עובי שכבה: 0.03 mm לדוגמה · Ra: 9–12 μm מההדפסה, 5–9 μm אחרי Peening · דופן מינימלית: 0.3–0.4 mm · סביבה: ארגון או חנקן',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'EBM — קרן אלקטרונים',en:'EBM Electron Beam Melting Arcam',tab:'mfgtech',def:'המיטה החמה מקטינה מאוד מאמצים שיוריים. עיקרון: קרן אלקטרונים מתיכה אבקה בוואקום חם · שימוש: שתלי טיטניום וחלקי תעופה',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'WAAM — הדפסת ריתוך רובוטי',en:'WAAM Wire Arc Additive Manufacturing',tab:'mfgtech',def:'חוט ריתוך זול מאבקה. קצב: 5–10 kg/h · ציוד: רובוט ומקור ריתוך · חומרים: פלדה, טיטניום, אלומיניום',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'DED LENS — הדפסת אבקה מוזרמת',en:'DED Directed Energy Deposition LENS',tab:'mfgtech',def:'תיקון להבים והוספת חומר לחלק קיים. עיקרון: אבקה או חוט ניתכים בלייזר על החלק · קצב: 1–2 kg/h',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'Binder Jetting — הדפסה בקושר',en:'Binder Jetting Metal',tab:'mfgtech',def:'שלבים: הדפסת קושר באבקה, הסרת הקושר וסינטור · צפיפות אחרי ההדפסה: כ-50–60% · כיווץ בסינטור, 316L: כ-18–20% בכל ציר, ולא אותו דבר בכולם · חומרים: 316L, 17-4PH, קרמיקה, חול ליציקה · יתרון: מהיר, ומתאים לכמויות',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'PolyJet MJP — רב-חומרי',en:'PolyJet MJP Multi-Material Jetting',tab:'mfgtech',def:'פני שטח חלקים מאוד. עיקרון: טיפות שרף מוקשות באור UV · שימוש: דגמים בצבע, חלק קשיח וגמיש יחד',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'Continuous Fiber — Markforged',en:'Continuous Fiber Reinforced Printing Markforged',tab:'mfgtech',def:'הערכים נמדדו בדוגמה שכל הסיבים בה בכיוון אחד. בחלק אמיתי החוזק נמוך יותר. פחמן: 800 MPa, 60 GPa לאורך הסיב · Kevlar: 610 MPa, 27 GPa · סיבי זכוכית: 590 MPa, 21 GPa · Onyx בלי סיב: 36 MPa',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'Topology Optimization — מיטוב טופולוגי',en:'Topology Optimization Generative Design',tab:'mfgtech',def:'תוכנה מסירה חומר שלא נושא עומס. התוצאה מתאימה להדפסה ונבדקת בחישוב חוזק.',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'Conformal Cooling — קירור עוקב',en:'Conformal Cooling AM Tooling',tab:'mfgtech',def:'תעלות קירור שעוקבות אחרי צורת החלל בתבנית מודפסת. קירור אחיד ומחזור קצר יותר.',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'HIP — סגירת פורוזיטי AM',en:'HIP Hot Isostatic Pressing AM Post Processing',tab:'mfgtech',def:'סוגר נקבוביות פנימיות ומשפר עייפות. עיקרון: גז אינרטי לוחץ מכל הכיוונים בחום · דוגמה: Inconel 718 מודפס: 1020°C, 200 MPa, חצי שעה (מחקר NIST) · שימוש: יציקות, הדפסת מתכת ואבקות',sub:'pressing'},
{icon:'🖨️',cat:'טכנולוגיות',he:'AMS 7003 — תהליך L-PBF לתעופה',en:'AMS 7003 Laser Powder Bed Fusion Process Standard',tab:'mfgtech',def:'תקן SAE לתהליך L-PBF (לייזר במיטת אבקה) בתעופה, לכל המתכות. לא תקן של חומר. ל-Ti-6Al-4V במיטת אבקה: ASTM F2924.',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'Overhang 45° — כלל AM',en:'Overhang Rule 45 Degrees AM',tab:'mfgtech',def:'כלל אצבע: שיפוע של יותר מ-45° מהאנך דורש תמיכה. בודקים מול המדפסת והחומר.',sub:'am3d'},
{icon:'🖨️',cat:'טכנולוגיות',he:'Lattice Structure — סריג פנימי',en:'Lattice Structure AM',tab:'mfgtech',def:'מבנה סריג פנימי, כמו Gyroid או Octet. מקל את החלק ומתאים להדפסה.',sub:'am3d'},
{icon:'🧱',cat:'חומרים',he:'Nitinol — סגסוגת זיכרון צורה',en:'Nitinol TiNi Shape Memory Alloy SMA',tab:'materials',def:'55%Ni+45%Ti. RM=900MPa. Super Elastic 8%! Stents, ניטים SMA, אנטנות. ITAR.'},
{icon:'🧱',cat:'חומרים',he:'52100 / 100Cr6 — פלדת מסבים',en:'52100 100Cr6 Bearing Steel',tab:'materials',def:'1%C 1.5%Cr. HRC 60-65. Vacuum Melt. גלגלי ומסילות מסבים. ASTM A295.'},
{icon:'🧱',cat:'חומרים',he:'8620 — פלדת ייצור לב-קשה',en:'8620 Case Hardening Steel Carburizing',tab:'materials',def:'0.2%C 0.5%Cr 0.55%Ni. Carburize 925°C. HRC 58-62 שכבה. גלגלי שיניים, פינים.'},
{icon:'🧱',cat:'חומרים',he:'5160 — פלדת קפיצים',en:'5160 Spring Steel',tab:'materials',def:'0.58%C 0.8%Cr. HRC 50-54. RM=1930 MPa. קפיצי עלים, כלי נשק, סכינים.'},
{icon:'🧱',cat:'חומרים',he:'AerMet 100 — פלדת תעופה RM מרבי',en:'AerMet 100 ultra high strength steel',tab:'materials',def:'RM=1965 MPa! Kic=126 MPa√m. מתלי נחיתה F/A-18. ITAR. Carpenter Technology.'},
{icon:'🧱',cat:'חומרים',he:'HY-80 — פלדת חיל הים',en:'HY-80 HY-100 Naval Steel submarine',tab:'materials',def:'0.18%C 2.2%Ni 1%Cr. MIL-S-16216. גוף צוללות. ↑Kic ↓DBTT.'},
{icon:'🧱',cat:'חומרים',he:'254 SMO — נירוסטה 6Mo',en:'254 SMO SS 6Mo Super Austenitic',tab:'materials',def:'20%Cr 18%Ni 6%Mo 0.2%N. PREN=43! התפלת מים, ים, כלור.'},
{icon:'🧱',cat:'חומרים',he:'Hastelloy X — ניקל חום גבוה',en:'Hastelloy X Ni-Cr-Mo high temperature',tab:'materials',def:'Ni-22%Cr-18%Fe-9%Mo. Tmax=1200°C. תאי שריפה מנועי מטוסים.'},
{icon:'🧱',cat:'חומרים',he:'Al 2017-T4 — דורלומין ריוט',en:'Al 2017 Duralumin T4 Aircraft Rivet',tab:'materials',def:'Al-3.9%Cu-0.6%Mg. RM=425MPa. ניטים DD תעופה. Natural Aging בלבד.'},
{icon:'🧱',cat:'חומרים',he:'Al 6082-T6 — אירופי',en:'Al 6082 T6 European structural',tab:'materials',def:'Al-Mg-Si-Mn. RM=310MPa. ה-6061 האירופי. פרופילים, מבנים, אנודיזציה.'},
{icon:'🧱',cat:'חומרים',he:'Ti-15V-3Cr — טיטניום β',en:'Ti-15V-3Cr Beta Titanium spring',tab:'materials',def:'RM=1240MPa. ניתן לכיפוף קר! קפיצי תעופה Boeing 777. STA.'},
{icon:'🧱',cat:'חומרים',he:'ZA-8 — אבץ יציקה',en:'ZA-8 Zinc Alloy die casting gravity',tab:'materials',def:'Zn-8.4%Al-1%Cu. RM=374MPa. יציקה Hot/Gravity. זול, גמר טוב. לא מעל 120°C!'},
{icon:'🧱',cat:'חומרים',he:'Babbitt — מתכת לבנה מסבים',en:'Babbitt white metal bearing Sn-Sb-Cu',tab:'materials',def:'Sn-7.5%Sb-3.4%Cu. HB=25. Sliding Bearings. רכה ← מכסה חספוסי ציר. שמן חובה!'},
{icon:'🧱',cat:'חומרים',he:'Al₂O₃ — אלומינה 99.5%',en:'Alumina Al2O3 ceramic 99.5%',tab:'materials',def:'E=380GPa. HV=1800. Tmax=1700°C. מבדה חשמל, כלי חיתוך קרמי. שביר! Kic=4.'},
{icon:'🧱',cat:'חומרים',he:'Si₃N₄ — ניטריד סיליקון',en:'Silicon Nitride Si3N4 ceramic hybrid bearing',tab:'materials',def:'RM=700MPa. Kic=7 MPa√m. כדורי Hybrid Bearings. ↑RPM 40%. ↑חיי מסב.'},
{icon:'🧱',cat:'חומרים',he:'ZrO₂ — ציקוניה TZP',en:'Zirconia ZrO2 TZP dental ceramic',tab:'materials',def:'RM=1200MPa! Kic=10 MPa√m. שיניים רפואיות, Transformation Toughening. לבן.'},
{icon:'🧱',cat:'חומרים',he:'מוליבדן Mo — מתכת חסינת חום',en:'Molybdenum Mo refractory metal',tab:'materials',def:'Tm=2623°C. E=329GPa. אלקטרודות תנורים, Die Casting. שביר בטמפ. חדר! DBTT~30°C.'},
{icon:'🧱',cat:'חומרים',he:'טנטל Ta — מתכת כימיה',en:'Tantalum Ta chemical corrosion resistant',tab:'materials',def:'Tm=2996°C. עמיד HCl/H₂SO₄. ביו-תאים. קבלים Ta. יקר $150/kg. לא HF!'},
{icon:'🧱',cat:'חומרים',he:'Torlon PAI — פולימר ביצועים מרבי',en:'Torlon PAI Polyamide-Imide highest performance plastic',tab:'materials',def:'RM=190MPa. E=5GPa. Tmax=260°C. NASA מסבים. החזק ביותר ללא מילוי. יקר מאוד.'},
{icon:'🧱',cat:'חומרים',he:'PPS — Polyphenylene Sulfide',en:'PPS Polyphenylene Sulfide Fortron Ryton',tab:'materials',def:'Tmax=220°C. עמידות כימית מצוינת. UL94 V-0 ללא תוספות. משאבות כימיות.'},
{icon:'🧱',cat:'חומרים',he:'Vespel PI — פולימר חלל',en:'Vespel Polyimide DuPont space NASA',tab:'materials',def:'Tmax=300°C רציף! 480°C קצר. NASA/ESA רקטות. μ=0.2 יבש. $1000+/kg.'},
{icon:'🧱',cat:'חומרים',he:'Elgiloy / L-605 — קובלט קפיצים',en:'Elgiloy L605 Co-Cr-Ni cobalt spring alloy',tab:'materials',def:'Co-20%Cr-15%Ni. RM=2070MPa! E=233GPa. Stents רפואיים, שעונים. FDA מאושר.'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'הזרקת פלסטיק — Injection Molding',en:'plastic injection molding machine process',tab:'mfgtech',def:'פלסטיק ניתך מוזרק לתבנית קרה. לחץ עד 200 MPa, כוח סגירה לרוב 50–250 t. מתאים לכמויות, כי התבנית יקרה.',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'Gas Assisted Injection Molding',en:'gas assist injection molding GAIM',tab:'mfgtech',def:'פחות שקיעות, עיוות ומשקל. עיקרון: חנקן נדחף למרכז העבה ומרוקן אותו · שימוש: ידיות ומסגרות',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'Two-Shot / Overmolding — הזרקה דו-שלבית',en:'two shot overmolding multi component injection',tab:'mfgtech',def:'חלק קשיח עם אחיזה רכה, בלי הרכבה. עיקרון: חומר ראשון, סיבוב התבנית, ואז חומר שני · שילובים: ABS עם TPE, PC עם TPU · Overmolding: אותו רעיון בשתי הזרקות נפרדות',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'Insert Molding — הזרקה על הכנסות',en:'insert molding brass threaded insert plastic',tab:'mfgtech',def:'הברגה חזקה בפלסטיק. עיקרון: תותב מתכת מונח בתבנית והפלסטיק עוטף אותו · שימוש: הברגות פליז ומגעים חשמליים',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'LSR — Liquid Silicone Rubber Injection',en:'LSR liquid silicone rubber injection molding',tab:'mfgtech',def:'גמיש ועמיד בחום. עיקרון: שני רכיבים נוזליים מתערבבים ומתקשים בתבנית חמה · שימוש: אטמים, רפואה ומוצרי תינוקות',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'Hot Runner System — מערכת ריצה חמה',en:'hot runner injection mold valve gate manifold',tab:'mfgtech',def:'חוסך חומר ומקצר מחזור. עיקרון: סעפת מחוממת מחזיקה את הפלסטיק נוזלי · Valve gate: מחט סוגרת את הפתח ומשאירה סימן קטן',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'תבנית הזרקה — Injection Mold Design',en:'injection mold design two plate three plate cavity core',tab:'mfgtech',def:'פלדות P20, H13, S136. שתי פלטות, שלוש פלטות, רב-חללית, Stack. Sliders ו-Lifters לתפסים.',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'Warping — עיוות בהזרקה',en:'injection molding warping defect cooling Moldflow',tab:'mfgtech',def:'סיבה: כיווץ לא אחיד: קירור, עובי או כיוון סיבים · רגישים: PP, PA, POM: כיווץ גבוה · פתרון: עובי אחיד, קירור מאוזן, מיקום Gate',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'Sink Marks — שקיעות בהזרקה',en:'injection molding sink marks rib boss wall thickness',tab:'mfgtech',def:'סיבה: אזור עבה מתקרר אחרון ומתכווץ · כלל: עובי צלע 50–60% מהדופן · פתרון: לחץ החזקה גבוה וארוך יותר',sub:'injection'},
{icon:'&#128299;',cat:'טכנולוגיות',he:'DfIM — Design for Injection Molding',en:'design for injection molding DFM guidelines',tab:'mfgtech',def:'שיפוע 1–2° בפני שטח חלקים, 3–5° בטקסטורה. אחידות דופן ±10%. צלע 50–60% מהדופן.',sub:'injection'},
{icon:'&#128299;',cat:'חומרים',he:'PP Polypropylene — הזרקה',en:'PP polypropylene injection molding shrinkage properties',tab:'mfgtech',def:'חום התכה 220–280°C, תבנית 20–80°C, כיווץ 1.8–2.5% בלי מילוי.',sub:'injection'},
{icon:'&#128299;',cat:'חומרים',he:'POM Acetal — גלגלי שיניים ומסבים',en:'POM acetal injection molding gears bearings self lubricating',tab:'mfgtech',def:'חום התכה 180–230°C, תבנית 50–105°C, כיווץ 2–3.5%. גלגלי שיניים ומסבים.',sub:'injection'},
{icon:'&#128299;',cat:'חומרים',he:'PEEK Injection Molding — ביצועים גבוהים',en:'PEEK injection molding aerospace medical high performance',tab:'mfgtech',def:'חום התכה כ-390°C, כיווץ כ-1%. תעופה ורפואה.',sub:'injection'},
{icon:'&#129521;',cat:'חומרים',he:'Al 1050 — אלומיניום טהור 99.5%',en:'Al 1050 pure aluminum 1xxx series',tab:'materials',def:'Al 99.5%. RM=105MPa. מוליכות 57% IACS. כלי מטבח, ציוד כימי, אריזות מזון.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 1350 — BusBar מוליכות',en:'Al 1350 electrical conductor bus bar',tab:'materials',def:'Al 99.5%. מוליכות 61.8% IACS — הגבוהה ביותר! כבלי חשמל, BusBar, מתח גבוה.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 2014-T6 — חישולי תעופה',en:'Al 2014 T6 aircraft forging aerospace',tab:'materials',def:'Al-4.4%Cu. RM=483MPa. HB=135. חישולי תעופה, בתי מנועים. Alclad נדרש!'},
{icon:'&#129521;',cat:'חומרים',he:'Al 2195 Al-Li — חלל',en:'Al 2195 lithium aluminum space shuttle',tab:'materials',def:'Al-Li. RM=590MPa. E=79GPa. -3% צפיפות/1%Li. Space Shuttle ET, Boeing 784.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 2618 — בוכנות Tmax=200C',en:'Al 2618 piston high temperature engine',tab:'materials',def:'Al-Cu-Mg-Ni-Fe. RM=440MPa. Tmax=200C! בוכנות מטוסים ומכוניות ספורט. Rolls-Royce.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 3004 — גוף פחיות שתייה',en:'Al 3004 beverage can body aluminum',tab:'materials',def:'Al-1.2%Mn-1%Mg. H19. גוף פחיות שתייה! מיליארדים לשנה. 3004 גוף + 5182 מכסה.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 4043 — חוט ריתוך MIG/TIG',en:'Al 4043 welding wire filler MIG TIG',tab:'materials',def:'Al-5.2%Si. חוט ריתוך ל-6xxx. Si מוריד נקודת מסה. אנודיזציה = אפור כהה.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 4047 — Brazing הלחמה',en:'Al 4047 brazing alloy filler heat exchanger',tab:'materials',def:'Al-12%Si. אוטקטי! Tmelt=577C. Brazing Alloy, Clad למחליפי חום.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 5182 — מכסי פחיות שתייה',en:'Al 5182 beverage can end lid aluminum',tab:'materials',def:'Al-4.5%Mg. RM=421MPa. מכסי פחיות! החזק ביותר ב-5xxx. Bake Hardenable.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 5657 — Bright Anodize',en:'Al 5657 bright anodizing decorative',tab:'materials',def:'Al-0.8%Mg. ניקיון מיוחד. Bright Anodize = מראה כסף/כרום! רכב, ריהוט יוקרה.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 5754 — גוף רכב אירופי',en:'Al 5754 automotive body panel European',tab:'materials',def:'Al-3.1%Mg. RM=220MPa. VW Golf, BMW. ה-5xxx הנפוץ לרכב אירופי. ריתוך עם 5356.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 6101 — BusBar חשמל',en:'Al 6101 T61 bus bar electrical conductor',tab:'materials',def:'Al-0.6%Mg-0.5%Si. 55% IACS. ASTM B317. ה-Al המאושר ל-BusBar חשמלי.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 7085 — לוחות תעופה עבים',en:'Al 7085 T7452 thick plate aerospace airbus',tab:'materials',def:'Al-7.5%Zn-1.6%Mg. RM=483MPa. לוחות Airbus A380/A350. Fracture Toughness גבוה.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 7150 — כנפי Boeing 777',en:'Al 7150 T77511 Boeing 777 wing skin',tab:'materials',def:'Al-6.2%Zn. RM=572MPa. Upper Wing Skin Boeing 777. RRA Process. SCC resistant.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 8090 Al-Li — Eurofighter',en:'Al 8090 lithium aluminum Eurofighter Typhoon',tab:'materials',def:'Al-Li. E=80GPa. rho=2.55! הקל ביותר. Eurofighter Typhoon. SCC sensitive.'},
{icon:'&#129521;',cat:'חומרים',he:'Alclad 2024 — מצופה לתעופה',en:'Alclad 2024 T3 clad aluminum aerospace wing',tab:'materials',def:'ליבה 2024 + שכבת 1230 (2.5%). Sacrificial Protection. עורות כנף, פאנלי מטוסים.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 5356 — חוט ריתוך הנפוץ',en:'Al 5356 welding wire filler MIG TIG',tab:'materials',def:'Al-5%Mg. חוט ריתוך MIG/TIG לסגסוגות 5xxx/6xxx/7xxx. החוזק הגבוה ביותר. לא ל-2xxx.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 5456 — ים חזק מ-5083',en:'Al 5456 marine high strength weld',tab:'materials',def:'Al-5.1%Mg. RM=317MPa. חזק מ-5083! ים, שריון קל. MIL-DTL-46027.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 7005 — מסגרות אופניים',en:'Al 7005 bicycle frame weldable 7xxx',tab:'materials',def:'Al-4.5%Zn-1.4%Mg. RM=350MPa. ניתן לריתוך! Giant, Trek, Specialized. נדיר ב-7xxx.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 7055 — החזק ביותר מסחרית',en:'Al 7055 T7751 strongest commercial aluminum',tab:'materials',def:'Al-8%Zn. RM=614MPa! הגבוה ביותר. Upper Wing Skin Boeing 777. Alcoa בלבד.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 7449 — כנף תחתון Airbus A380',en:'Al 7449 Airbus A380 lower wing skin',tab:'materials',def:'Al-8.4%Zn. RM=560MPa. Lower Wing A380. פותח ספציפית ל-A380. SCC resistant.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 2055/2060/2099/2196 — Al-Li דור 3',en:'Al-Li generation 3 third 2055 2060 2099 2196',tab:'materials',def:'Al-Li Gen3. rho=2.63-2.72. E=79-80GPa. Boeing 787, Airbus A350/A380. Damage Tolerance.'},
{icon:'&#129521;',cat:'חומרים',he:'A380 Die Cast — יציקת לחץ הנפוצה',en:'A380 aluminum die casting HPDC engine housing',tab:'materials',def:'Al-8.5%Si-3.5%Cu. RM=317MPa. HPDC — הנפוצה בעולם! מנועי רכב, בתי מנועים.'},
{icon:'&#129521;',cat:'חומרים',he:'A356 — גלגלי רכב ומנועי מטוסים',en:'A356 T6 aluminum casting alloy wheel aircraft engine',tab:'materials',def:'Al-7%Si-0.35%Mg. T6 RM=262MPa. גלגלי רכב, מנועי מטוסים. ריתוך אפשרי.'},
{icon:'&#129521;',cat:'חומרים',he:'Al 6262 — עיבוד חופשי Bi+Pb',en:'Al 6262 free machining bismuth lead screws',tab:'materials',def:'Al-Mg-Si-Bi-Pb. RM=400MPa. Free Machining! ברגים, מחברים. REACH הגבלות Pb.'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Full Annealing — ריכוך מלא',en:'full annealing steel heat treatment furnace cool',tab:'heat',def:'טמפ.: 14–28°C מעל הקו הקריטי העליון · 1020: 871–927°C · 1040: 802–829°C · 4140, 4340: 816–843°C · קירור: איטי, בתוך התנור · מבנה: פרליט גס: רך ונוח לעיבוד',sub:'anneal'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Normalizing — נרמול של פלדה',en:'normalizing steel heat treatment air cool fine pearlite נורמליזציה',tab:'heat',def:'1020: 899–954°C · 1040, 4140, 4340: 871–927°C · קירור: באוויר שקט, מהיר מריכוך מלא · מבנה: פרליט עדין, גרגר עדין · שימוש: איזון המבנה אחרי חישול או יציקה',sub:'anneal'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Quench Hardening — הקשיה וכיבוי',en:'quench hardening steel martensite oil water הקשחה',tab:'heat',def:'שלב 1: חימום לאוסטניט. 1040, 4340: 816–843°C. 4140: 829–857°C · שלב 2: כיבוי: מים, שמן, פולימר או גז · מבנה: מרטנזיט: קשה ושביר · קשיות: נקבעת בעיקר לפי הפחמן, עד כ-67 HRC בפלדה עתירת פחמן',sub:'harden'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Tempering — הרפיה',en:'tempering steel martensite toughness hardness',tab:'heat',def:'נמוכה: כ-150°C, לשכבה מפוחמנת: שומרת על הקשיות · קפיצים: 454–510°C, 40–45 HRC · גבוהה: מ-595°C, לפלדות מבנה שעובדות במכה · זמן: לפחות חצי שעה, עדיף 1–2 שעות · ⚠️ אזורי שבירות: 200–370°C, ובפלדות דלות סגסוגת גם 375–575°C',sub:'temper'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Carburizing — קרבורציה',en:'carburizing gas pack vacuum steel case hardening gear כרבוריזציה',tab:'heat',def:'שיטות: גז, אבקה, ואקום (LPC) · טמפ.: לרוב 925°C · שכבה 0.8 mm: 6 שעות ב-900°C, 4 שעות ב-960°C · שכבה 1.6 mm: 10 שעות ב-900°C, 6 שעות ב-960°C · פלדות: 8620, 9310, 4320, 17CrNiMo6 · תקן: AMS 2759/7. לעומק: ISO 18203',sub:'case'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Vacuum Carburizing — LPC',en:'vacuum carburizing low pressure acetylene aerospace',tab:'heat',def:'תהליך: פעימות אצטילן בלחץ נמוך, עד כ-16 mbar · טמפ.: 900–960°C, ובתנורים מתאימים עד 1050°C · שכבה: אחידה, גם בחורים עיוורים · יתרון: בלי חמצון בגבולות הגרגרים, חלק נקי · תקן: AMS 2759/7 · יצרנים: Ipsen, ALD, ECM, Solar Atmospheres',sub:'case'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Nitriding — ניטרוד בגז',en:'gas nitriding ammonia steel white layer HV hardness ניטריד',tab:'heat',def:'תהליך: אמוניה מתפרקת, והחנקן חודר לפלדה · טמפ.: 495–565°C · עומק: 0.1–0.65 mm. כ-0.3 mm אחרי 20 שעות · השכבה הלבנה: Fe4N ו-Fe3N, שבירה. לעתים משחיזים אותה · קשיות: עד כ-1200 HV, לפי הפלדה · תקן: AMS 2759/6',sub:'case'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Plasma Nitriding — פלזמה',en:'plasma ion nitriding glow discharge stainless',tab:'heat',def:'תהליך: פריקת פלזמה בוואקום מחדירה חנקן · טמפ.: 400–600°C, לפחות 28°C מתחת להרפיה או להזדקנות האחרונה · עומק: 0.08–0.76 mm · השכבה הלבנה: אפשר למנוע או לצמצם, עד 13 µm בדרגה 1 · תקן: AMS 2759/8',sub:'nitride'},
{icon:'&#128293;',cat:'טיפולי חום',he:'FNC/Tufftriding — ניטרוקרבוריזציה',en:'ferritic nitrocarburizing FNC QPQ salt bath',tab:'heat',def:'שיטות: אמבט מלח (Tenifer, QPQ), גז, פלזמה · טמפ.: 550–580°C · שכבה: תרכובת של ברזל, חנקן ופחמן, ומתחתיה אזור דיפוזיה · קורוזיה: משתפרת. את שעות ריסוס המלח קובעים בשרטוט · שימוש: צירים, ציוד חקלאי, חלקי נשק',sub:'nitride'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Induction Hardening — הקשיית השראה',en:'induction hardening selective surface steel crankshaft הקשחת השראה',tab:'heat',def:'עיקרון: זרם חילופין בסליל מחמם את השטח בזרמי מערבולת, ואז כיבוי · 450 kHz: עומק 0.76–2.0 mm · 10 kHz: עומק 2.5–3.8 mm · זמן חימום: פחות מ-20 שניות, כדי למנוע עיוות · פלדות: 1045, 4140, 4340. לפחות 0.3% פחמן, לרוב 0.4% ומעלה · קשיות: בשיני גלגל:…',sub:'case'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Marquenching / Martempering',en:'marquenching martempering salt bath distortion steel',tab:'heat',def:'תהליך: חימום לאוסטניט, כיבוי באמבט חם, השוואת הטמפרטורה, קירור באוויר · אמבט רגיל: בערך ב-Ms · אמבט מותאם: מ-93°C ועד מעט מתחת ל-Ms · יתרון: פחות עיוות וסדקים מכיבוי ישיר · שימוש: גלגלי שיניים, כלים, חלקים עם צורה מורכבת',sub:'harden'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Spheroidize Annealing — כדוריזציה',en:'spheroidizing annealing tool steel carbides machining',tab:'heat',def:'פלדה עתירת פחמן: החזקה ארוכה מעט מתחת ל-Ac1, מ-0.60% פחמן · A2: קשיות אחרי ריכוך 202–248 HB · D2: 871–899°C, קירור עד 28°C לשעה · M2: 870–900°C, קירור עד 22°C לשעה, 212–241 HB · מבנה: כדורי צמנטיט בתוך פריט',sub:'anneal'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Jominy End-Quench — Hardenability',en:'Jominy hardenability end quench test ASTM A255',tab:'heat',def:'מטרה: מדידת עומק ההקשיה של פלדה · דוגמה: מוט בקוטר 25.4 mm ובאורך 102 mm · שיטה: סילון מים על קצה אחד, ומדידת HRC לאורך המוט · DI: קוטר קריטי אידאלי: מדד מחושב לעומק ההקשיה · H-Band: רצועת קשיות לאורך המוט לפלדות H, לפי SAE J1268',sub:'harden'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Age Hardening — הזדקנות אלומיניום T6',en:'aluminum age hardening T6 T73 precipitation heat treatment',tab:'heat',def:'שלב 1: המסה: 2024 ב-488–499°C, 7075 ב-460–499°C · שלב 2: כיבוי מהיר במים, תוך 5–15 שניות · T4: הזדקנות בטמפרטורת החדר, ב-2024 לפחות 96 שעות · T6: הזדקנות מלאכותית לשיא החוזק · T73, T76: הזדקנות יתר: פחות חוזק, יותר עמידות בסדיקת מאמצים · T8: מתיחה…',sub:'precip'},
{icon:'&#128293;',cat:'טיפולי חום',he:'17-4PH H900 — הקשחת משקעים SS',en:'17-4PH H900 precipitation hardening stainless steel AMS',tab:'heat',def:'17-4PH H900: 482°C, שעה אחת, 40–48 HRC · 17-4PH H1025: 552°C, 4 שעות, 35–43 HRC · 17-4PH H1150: 621°C, 4 שעות, 28–38 HRC · 15-5PH: דומה ל-17-4PH, קשיחות טובה יותר לרוחב · תקן: AMS 2759/3',sub:'precip'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Cryogenic Treatment — קריוגניקה',en:'cryogenic treatment liquid nitrogen tool life retained austenite',tab:'heat',def:'עמוק: −196°C, לרוב 24 שעות · רדוד: כ-−80°C · מטרה: הפיכת אוסטניט שיורי למרטנזיט · סדר: כיבוי, קריוגניקה, הרפיה · שימוש: כלים מפלדת כלים',sub:'stress'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Vacuum Furnace — תנור ואקום',en:'vacuum furnace heat treatment aerospace bright clean',tab:'heat',def:'ואקום: מונע חמצון ואיבוד פחמן. הלחץ נקבע לפי החומר · קירור: גז N2 או Ar בלחץ, בעוצמה מבוקרת · שימוש: תעופה, רפואה, פלדות כלים · יצרנים: Ipsen, Seco/Warwick, Solar Atmospheres',sub:'atmo'},
{icon:'&#128293;',cat:'טיפולי חום',he:'Stress Relief — הפגת מאמצים',en:'stress relief heat treatment welding distortion AWS ASME',tab:'heat',def:'פלדת פחמן: כ-540°C · 304, 316: אחרי עיבוד קר: 400–427°C, שעה אחת · 347 אחרי ריתוך: 843–899°C, כשעתיים · Ti-6Al-4V: 538–649°C, 1–4 שעות, קירור באוויר · ⚠️ אלומיניום מוקשה: לא בחימום. משתמשים במתיחה (T651) · תקן: ריתוך: AWS D1.1, ASME VIII',sub:'stress'},
{icon:'&#9889;',cat:'ריתוך',he:'MIG/MAG GMAW &#8212; ריתוך חוט',en:'MIG MAG GMAW welding process parameters wire gas',tab:'welding',def:'תקן: AWS A5.18, ISO 14341 · זרם: ישר, אלקטרודה חיובית (DCEP) · דוגמה, ER70S-6 בקוטר 0.9 mm: העברת ריסוס: 24–32 V, הזנת תיל 8.9–14.7 m/min · גז, פלדה: 75% Ar, 25% CO2, או CO2 נקי · גז, אלומיניום: 100% Ar · תיל: ER70S-6 לפלדה, ER308L לנירוסטה,…',sub:'mig'},
{icon:'&#9889;',cat:'ריתוך',he:'TIG GTAW &#8212; ריתוך טונגסטן',en:'TIG GTAW welding stainless titanium aluminum precision',tab:'welding',def:'תקן: אלקטרודות: AWS A5.12, ISO 6848 · זרם: DCEN לפלדה, לנירוסטה ולטיטניום. AC לאלומיניום ולמגנזיום · אלקטרודה: EWLa-1.5 או EWLa-2, לישר ולחילופין · גז: 100% Ar, או Ar עם He לחומר עבה · חומר מילוי: מוט ידני, או תיל אוטומטי · שימוש: פחים דקים,…',sub:'tig'},
{icon:'&#9889;',cat:'ריתוך',he:'SMAW MMA &#8212; ריתוך אלקטרודה',en:'SMAW MMA stick welding E7018 electrode position field',tab:'welding',def:'תקן: AWS A5.1, ISO 2560 · קריאת הסימון: E7018: חוזק כ-480 MPa, כלומר 70 ksi. 1 לכל המנחים, 8 סוג הציפוי · E7018: דל מימן, AC או DC+ · E6013: רוטילי, חדירה קטנה, קל להצתה. AC או DC · E6010: תאית, חדירה עמוקה, רק DC+. תפר שורש · שימוש: שטח, תחזוקה,…',sub:'stick'},
{icon:'&#9889;',cat:'ריתוך',he:'FCAW — ריתוך בתיל עם ליבת פלוקס',en:'FCAW flux cored welding E71T-1 deposition structural חוט שטף',tab:'welding',def:'תקן: AWS A5.20, ISO 17632 · E71T-1C: גז 100% CO2, DC+ · E71T-1M: גז 75–80% Ar, השאר CO2, DC+ · E71T-8: מיגון עצמי, בלי גז, DC− · חוזק, E71T-1: מתיחה 480–655 MPa, כניעה 400 MPa לפחות · שימוש: מבנים, גשרים, ספינות',sub:'fcaw'},
{icon:'&#9889;',cat:'ריתוך',he:'SAW — ריתוך בקשת שקועה',en:'SAW submerged arc welding flux high deposition plate ריתוך מוקבר',tab:'welding',def:'תקן: AWS A5.17, ISO 14171 · זרם, תיל 3 mm: 280–650 A · זרם, תיל 4 mm: 350–900 A · תיל אחד, 4 mm: 6.5–15 kg לשעה · שני תילים, 4 mm: 18.7–29 kg לשעה · שלושה תילים, 4 mm: 32 kg לשעה',sub:'fcaw'},
{icon:'&#9889;',cat:'ריתוך',he:'Laser Beam Welding &#8212; LBW',en:'laser beam welding LBW keyhole automotive aerospace',tab:'welding',def:'מקור: לייזר סיב, דיסק או CO2 · עובי: פלדה עד 20 mm בבניית ספינות · מרווח מותר: כ-10% מעובי החומר · שימוש: רכב, תעופה, רפואה, ספינות · יצרנים: TRUMPF, IPG, Coherent',sub:'special'},
{icon:'&#9889;',cat:'ריתוך',he:'FSW &#8212; Friction Stir Welding',en:'friction stir welding FSW aluminum solid state Boeing',tab:'welding',def:'עיקרון: כלי מסתובב מחמם בחיכוך ומערבב את החומר במצב מוצק · חומרים: אלומיניום בעיקר. גם מגנזיום ונחושת · יתרון: אין סדקי התמצקות, גם בסגסוגות שקשה לרתך בקשת · שימוש: רכבות, ספינות, תעופה, מכלים · מגבלה: כוח גדול, הידוק חזק, וחור בסוף התפר',sub:'special'},
{icon:'&#9889;',cat:'ריתוך',he:'RSW &#8212; Resistance Spot Welding',en:'resistance spot welding automotive car body robot',tab:'welding',def:'נקודה: אלקטרודות נחושת לוחצות, והזרם ממיס גרעין בין הפחים · זרם: לדוגמה 5–16 kA · זמן: 5–40 מחזורים של 60 Hz, כלומר 0.08–0.67 s · תפר: גלגלים, נקודות חופפות, תפר אטום · בליטה: בליטה בחלק מרכזת את הזרם · שימוש: 4,000–6,000 נקודות במרכב של רכב',sub:'special'},
{icon:'&#9889;',cat:'ריתוך',he:'Carbon Equivalent &#8212; CE חישוב Preheat',en:'carbon equivalent CE preheat calculation welding steel',tab:'welding',def:'שווה ערך פחמן: CE = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 · A36, עד 19 mm: 0°C לפחות, בתהליך דל מימן · A36, 19–38 mm: 10°C, ובאלקטרודה רגילה 65°C · A36, 38–64 mm: 65°C, ובאלקטרודה רגילה 110°C · A36, מעל 64 mm: 110°C, ובאלקטרודה רגילה 150°C · 4140:…',sub:'preheat'},
{icon:'&#9889;',cat:'ריתוך',he:'PWHT &#8212; Post Weld Heat Treatment',en:'PWHT post weld heat treatment P91 Cr-Mo ASME B31.3',tab:'welding',def:'פלדת פחמן, P-No. 1: 595°C לפחות, שעה לכל 25 mm · 1¼Cr-½Mo (P11): 650–700°C, שעה לכל 25 mm · 2¼Cr-1Mo (P22): 680–720°C, לפחות שעתיים · P91: 730–760°C, לפחות שעתיים · 304, 316: לרוב בלי. החזקה ב-427–760°C פוגעת בעמידות הקורוזיה · דופלקס: בלי. החימום…',sub:'preheat'},
{icon:'&#9889;',cat:'ריתוך',he:'Preheating &#8212; טמפ. מוקדמת לריתוך',en:'preheating welding hydrogen cracking cold crack preheat',tab:'welding',def:'שווה ערך פחמן: CE = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 · A36, עד 19 mm: 0°C לפחות, בתהליך דל מימן · A36, 19–38 mm: 10°C, ובאלקטרודה רגילה 65°C · A36, 38–64 mm: 65°C, ובאלקטרודה רגילה 110°C · A36, מעל 64 mm: 110°C, ובאלקטרודה רגילה 150°C · 4140:…',sub:'preheat'},
{icon:'&#9889;',cat:'ריתוך',he:'WPS PQR WPQ &#8212; כשירות ריתוך',en:'WPS PQR WPQ welding qualification procedure ASME AWS',tab:'welding',def:'WPS: הוראת הריתוך: כל המשתנים שהמרתך עובד לפיהם · PQR: תיעוד ריתוך הניסוי ובדיקותיו, שמאשר את ה-WPS · WPQ: הסמכת המרתך · ASME IX: כלי לחץ וצנרת. חומרים בקבוצות P-Number · AWS D1.1: מבני פלדה. אפשר WPS מאושר מראש, בלי PQR · ISO 15614: חלק 1: פלדה…',sub:'defects'},
{icon:'&#9889;',cat:'ריתוך',he:'NDT ריתוך &#8212; VT PT MT UT RT PAUT',en:'welding NDT inspection PT MT UT RT PAUT Phased Array',tab:'welding',def:'VT, חזותית: ISO 17637. תמיד ראשונה · PT, נוזל חודר: ISO 3452. סדקים פתוחים לפני השטח, גם בלא מגנטי · MT, מגנטית: ISO 17638. פני השטח וקרוב אליהם, בפלדה מגנטית · UT, אולטרסאונד: ISO 17640. פגמים פנימיים, סדקים וחוסר היתוך · RT, רדיוגרפיה: ISO…',sub:'defects'},
{icon:'&#9889;',cat:'ריתוך',he:'פגמי ריתוך &#8212; Porosity Crack Undercut',en:'welding defects porosity crack undercut lack fusion ISO 6520',tab:'welding',def:'נקבוביות: לחות, לכלוך או מיגון גז לקוי. ניקוי, ייבוש ובדיקת הגז · חוסר היתוך: חום נמוך, מהירות גבוהה או זווית לא נכונה · חתירה: זרם או מהירות גבוהים, קשת ארוכה · סדק חם: בהתמצקות. גופרית, זרחן ומכתש בסוף התפר · סדק קר: מימן, מבנה קשה ומאמץ. חימום…',sub:'defects'},
{icon:'&#9889;',cat:'ריתוך',he:'טיטניום &#8212; ריתוך Ti Trailing Shield',en:'titanium welding TIG trailing shield purge inert gas',tab:'welding',def:'טיטניום: TIG או פלזמה, 100% Ar, גם על השורש ועל התפר החם מאחור · צבע התפר: כסוף: מיגון טוב. כחול, אפור או לבן: זיהום, בודקים לפי התקן · Inconel 625: ERNiCrMo-3, חום נמוך, ניקיון קפדני · נחושת: חימום מוקדם בחלק עבה, כי החום בורח. או הלחמת MIG ב-CuSi3',sub:'materials'},
{icon:'&#9889;',cat:'ריתוך',he:'אלומיניום ריתוך &#8212; AC TIG MIG',en:'aluminum welding AC TIG MIG 6061 5083 filler',tab:'welding',def:'6061: ER4043: פחות סדקים. ER5356: חזק יותר, ומתאים לאלגון · 5083, 5086: ER5183, ER5356 או ER5556. לא ER4043 · 2024, 7075: נחשבות לא רתיכות בקשת לחלק עמוס: נסדקות. FSW מתאים · TIG: AC, 100% Ar · הכנה: ניקוי שומן, ואז הסרת תחמוצת במברשת נירוסטה נפרדת',sub:'materials'},
{icon:'&#128297;',cat:'הברגות',he:'ISO Metric Coarse — M3 עד M100',en:'ISO metric coarse thread M6 M10 M20 tap drill size',tab:'threads',def:'סימון: M10, בלי צעד: הצעד הגס מובן מאליו · M3: צעד 0.5, ליבה 2.459, קידוח 2.5 mm · M6: צעד 1.0, ליבה 4.917, קידוח 5.0 mm · M10: צעד 1.5, ליבה 8.376, קידוח 8.5 mm · M20: צעד 2.5, ליבה 17.294, קידוח 17.5 mm · נוסחאות: ליבה: d − 1.0825 × P. קידוח: d − P',sub:'iso'},
{icon:'&#128297;',cat:'הברגות',he:'ISO Metric Fine — עדין',en:'ISO metric fine thread M10x1 automotive hydraulic vibration',tab:'threads',def:'סימון: M10×1, תמיד עם הצעד · M10: גס 1.5: שטח מאמץ 58.0 mm². עדין 1.0: 64.5 mm² · M12: גס 1.75: 84.3 mm². עדין 1.5: 88.1 mm² · M20: גס 2.5: 245 mm². עדין 1.5: 272 mm² · שימוש: הידראוליקה, רכב, מנגנוני כוונון, דופן דקה',sub:'iso'},
{icon:'&#128297;',cat:'הברגות',he:'UNC/UNF — Unified National Thread USA',en:'UNC UNF unified thread 1/4-20 3/8-16 ASME B1.1',tab:'threads',def:'ASME B1.1. 60 deg. 1/4-20 UNC / 1/4-28 UNF. לא תואם ISO! 2A/2B Tolerance.',sub:'un'},
{icon:'&#128297;',cat:'הברגות',he:'BSPP (G) — הידראוליקה אירופי',en:'BSPP G thread parallel pipe hydraulic pneumatic O-ring',tab:'threads',def:'סימון: G1/2: המספר הוא גודל הצינור, לא הקוטר · זווית: 55°, ולא 60° כמו המטרית · G1/4: 19 לאינץ׳, קוטר 13.157, קידוח 11.8 mm · G1/2: 14 לאינץ׳, קוטר 20.955, קידוח 19.0 mm · G3/4: 14 לאינץ׳, קוטר 26.441, קידוח 24.5 mm · G1: 11 לאינץ׳, קוטר 33.249,…',sub:'bsp'},
{icon:'&#128297;',cat:'הברגות',he:'BSPT (R) — צנרת Self-Seal',en:'BSPT R thread taper British standard pipe self sealing',tab:'threads',def:'סימון: R: חיצונית חרוטית. Rc: פנימית חרוטית. Rp: פנימית מקבילה · זווית: 55° · שיפוע: 1:16 בקוטר · R1/4: 19 לאינץ׳, קוטר 13.157 mm במישור המדידה · R1/2: 14 לאינץ׳, קוטר 20.955 mm · R1: 11 לאינץ׳, קוטר 33.249 mm',sub:'bsp'},
{icon:'&#128297;',cat:'הברגות',he:'NPT — National Pipe Thread USA',en:'NPT NPTF pipe thread American standard 1/2-14 taper',tab:'threads',def:'סימון: 1/2-14 NPT: גודל צינור, שיניים לאינץ׳ · שיפוע: 1:16, כמו BSPT · 1/4-18 NPT: קידוח 7/16, כלומר 11.11 mm · 1/2-14 NPT: קידוח 23/32, כלומר 18.26 mm · NPTF: ASME B1.20.3. הפסגות נמעכות ואוטמות בלי חומר איטום',sub:'bsp'},
{icon:'&#128297;',cat:'הברגות',he:'Acme / Tr — הנעת מחרטה',en:'Acme trapezoidal thread lead screw power transmission CNC',tab:'threads',def:'Acme=29 deg ASME B1.5. Tr=30 deg ISO 2901. Lead Screw, Vise, Press, CNC Lathe.',sub:'acme'},
{icon:'&#128297;',cat:'הברגות',he:'Ball Screw — בורג כדורים ל-CNC',en:'ball screw CNC efficiency preload backlash THK NSK מסב כדורים',tab:'threads',def:'עיקרון: כדוריות מתגלגלות בין הבורג לאום, במקום החלקה · C3: סטייה עד 8 µm לכל 300 mm · C5: סטייה עד 18 µm לכל 300 mm · C0, C1: 3.5 ו-5 µm לכל 300 mm · C7 עד C10: נמדדים אחרת: שגיאת מהלך כוללת ל-300 mm · חופש: מבטלים בדריכה מוקדמת של האום',sub:'acme'},
{icon:'&#128297;',cat:'הברגות',he:'UNJ / MJ — תעופה Root Radius',en:'UNJ MJ aerospace thread fatigue root radius Airbus Boeing',tab:'threads',def:'הברגות תעופה: UNJ לפי ASME B1.15 ו-AS8879, MJ לפי ISO 5855. רדיוס שורש מבוקר: ⁦0.15011·P – 0.18042·P⁩. Aerospace, Fatigue.',sub:'aero'},
{icon:'&#128297;',cat:'הברגות',he:'Buttress Thread — עומס חד-כיווני',en:'buttress thread ASME B1.9 one way load press vise gun',tab:'threads',def:'זווית: 7° בצד העמוס, 45° בצד השני · יתרון: הצד העמוס כמעט ניצב לציר, ולכן הכוח הרדיאלי קטן · מגבלה: חלשה בכיוון ההפוך. חובה להרכיב בכיוון הנכון · שימוש: מכבשים, מגבהים, צינורות קידוח, סגרי לחץ',sub:'special'},
{icon:'&#128297;',cat:'הברגות',he:'Form Tap — מברז מעצב, בלי שבבים',en:'form tap cold forming thread no chips aluminum copper strength מברז מעצב',tab:'threads',def:'בלי שבבים, לחומר רקיע. הקידוח גדול יותר ממברז חותך: d − P / 2. ב-M10 הוא 9.25 mm',sub:'tapping'},
{icon:'&#128297;',cat:'הברגות',he:'Thread Milling — כרסום הברגה CNC',en:'thread milling CNC carbide internal external titanium Inconel',tab:'threads',def:'עיקרון: כרסום בתנועה סלילית: סיבוב שלם וצעד אחד בציר · כלי אחד: מתאים לכל קוטר באותו צעד. כלי עם שן אחת מתאים גם לכמה צעדים · יתרון: מידה מכווננת בתיקון רדיוס, שבב קצר, ימנית ושמאלית · אם הכלי נשבר: הוא יוצא מהחור, והחלק ניצל · מגבלה: איטי יותר…',sub:'tapping'},
{icon:'&#128297;',cat:'הברגות',he:'Helicoil / STI — תותב הברגה',en:'Helicoil thread insert repair aluminum STI NASM 21209 הליקויל',tab:'threads',def:'סליל תיל: סליל נירוסטה, כמו Helicoil. צריך מברז STI מיוחד · תותב מלא: תותב עם פינים נעוצים, כמו Keensert. לעומס גבוה ולתיקון · קידוח: גדול מקידוח רגיל לאותה הברגה. רק לפי טבלת היצרן · שימוש: אלומיניום ומגנזיום, פירוק חוזר, תיקון הברגה פגומה',sub:'aero'},
{icon:'&#128297;',cat:'הברגות',he:'מומנט הידוק T=K.F.D',en:'bolt torque calculation K factor clamp force nut factor',tab:'threads',def:'משתנים: T ב-N·m, F הוא כוח ההידוק ב-N, d ב-m · יבש, בלי ציפוי: K = 0.30 · מצופה אבץ: K = 0.20 · משומן: K = 0.18 · מצופה קדמיום: K = 0.16 · Anti-Seize: K = 0.12 · דוגמה: M10, 50 N·m: K = 0.20: 25 kN. K = 0.12: 41.7 kN',sub:'torque'},
{icon:'&#128297;',cat:'הברגות',he:'Property Class 8.8/10.9/12.9 ISO 898',en:'bolt grade 8.8 10.9 12.9 ISO 898 strength property class',tab:'threads',def:'קריאת הסימון: 8.8: מתיחה 8 × 100 = 800 MPa, והכניעה 0.8 ממנה, 640 MPa · 4.6: מתיחה 400, כניעה 240 MPa · 5.8: מתיחה 520, כניעה 420 MPa · 8.8 עד M16: מתיחה 800, כניעה 640 MPa, 22–32 HRC · 8.8 מעל M16: מתיחה 830, כניעה 660 MPa, 23–34 HRC · 10.9:…',sub:'torque'},
{icon:'&#128297;',cat:'הברגות',he:'Locking Methods — נעילת ברגים',en:'bolt locking Nordlock safety wire Loctite Nylock aerospace',tab:'threads',def:'אום ניילון: ISO 7040. מומנט נעילה מהניילון. לא לטמפרטורה גבוהה, ושימוש חוזר מוגבל · אום מתכת: קצה מעוות שלוחץ על הבורג. מתאים לחום · תיל אבטחה: מונע סיבוב לאחור. נפוץ בתעופה · דסקיות טריז: זוג דסקיות משופעות. סיבוב פתיחה מגדיל את המתיחה. דוגמה:…',sub:'aero'}
,
  {icon:'🧪',cat:'כימיה',he:'אפוקסי — Epoxy',en:'epoxy adhesive structural 3M DP420 Loctite Hysol bonding',tab:'chem',def:'עיקרון: שרף ומקשה מתערבבים ומתקשים · דוגמה: DP420NS: 20 דקות עבודה, 2.5 שעות עד טיפול בחלק · על אלומיניום: 29.5 MPa בגזירה, אחרי צריבה · על ABS: 0.8 MPa בלבד. מתכת, קרמיקה, CFRP וזכוכית. PE, PP ו-PTFE כמעט לא נדבקים בלי הכנת שטח מיוחדת',sub:'adhesives'},
  {icon:'🧪',cat:'כימיה',he:'ציאנואקרילט — CA Super Glue',en:'cyanoacrylate CA instant bond Loctite 401 406 4861',tab:'chem',def:'ריפוי: מלחות שעל פני השטח, בשכבה דקה · צורות: נוזלי, צמיג או ג’ל · אופי: קשיח ושביר. יש סוגים מחוזקים בגומי · שימוש: חלקים קטנים וצמודים, קיבוע מהיר. מדביק עור ועפעפיים מיד. לא מושכים בכוח. במגע בעין שוטפים ופונים לרופא. האדים משאירים כתם לבן…',sub:'adhesives'},
  {icon:'🧪',cat:'כימיה',he:'MS-Polymer Hybrid Sealant',en:'MS polymer hybrid flexible adhesive Sikaflex Soudal Bostik',tab:'chem',def:'ריפוי: מלחות האוויר, מבחוץ פנימה · יתרון: מפצה על התפשטות שונה של שני חומרים · שימוש: פנלים, רכב, בנייה, מתכת לפלסטיק. בדרך כלל אפשר לצבוע מעליו. תפר עבה או סגור מתקשה לאט',sub:'adhesives'},
  {icon:'🧪',cat:'כימיה',he:'PU — פוליאורתן דבק',en:'polyurethane PU adhesive flexible vibration Sikaflex 221',tab:'chem',def:'ריפוי: חד-רכיבי מלחות, דו-רכיבי מערבוב · יתרון: סופג מכות ורטט · שימוש: שמשות רכב, פנלים, קרוואנים. מכיל איזוציאנאטים, שעלולים לגרום לאסתמה. אוורור ומיגון לפי ה-SDS. לא חותכים בלהבה ולא מרתכים ליד תפר כזה',sub:'adhesives'},
  {icon:'🧪',cat:'כימיה',he:'UV Adhesive — דבק אולטרה סגול',en:'UV adhesive ultraviolet optical glass Loctite 352 Dymax',tab:'chem',def:'ריפוי: שניות תחת אור UV באורך הגל שבגיליון · תנאי: לפחות חלק אחד מעביר UV · שימוש: זכוכית, אופטיקה, ציוד רפואי. מה שבצל לא מתקשה. מגנים על עיניים ועור מקרינת ה-UV',sub:'adhesives'},
  {icon:'🧪',cat:'כימיה',he:'Film Adhesive — מבני תעופה',en:'structural film adhesive aerospace 3M AF163 Cytec FM300 CFRP',tab:'chem',def:'צורה: יריעה דקה בעובי אחיד · ריפוי: חום ולחץ, בתנור או באוטוקלאב · אחסון: בהקפאה, עם מעקב אחר זמן מחוץ להקפאה · שימוש: מבנה מודבק, כוורת, CFRP. הכנת השטח קובעת את התוצאה, ואי אפשר לבדוק את החוזק בלי הרס. מחזור הריפוי והחוזק לפי מפרט החומר.',sub:'adhesives'},
  {icon:'🧪',cat:'כימיה',he:'RTV Silicone Sealant',en:'RTV silicone gasket Loctite 5910 5926 Permatex Ultra Grey',tab:'chem',def:'ריפוי: מלחות האוויר · אוגן מתאים: גמיש או פח כבוש · דוגמה: Loctite 5910, שחור. סיליקון שמריח מחומץ מאכל מתכת ואלקטרוניקה. סיליקון רגיל לא מתאים לבנזין',sub:'sealants'},
  {icon:'🧪',cat:'כימיה',he:'Anaerobic Gasket Maker',en:'anaerobic gasket Loctite 510 515 518 flange sealant',tab:'chem',def:'ריפוי: בין שני אוגני מתכת, בלי אוויר · Loctite 510: עד 204°C, מרווח עד 0.25 mm · Loctite 518: עד 150°C, חצי גמיש, מרווח עד 0.25 mm · אוגן: קשיח ומעובד. מתאים גם לאלומיניום. בקור או על מתכת לא פעילה מוסיפים אקטיבטור 7649',sub:'sealants'},
  {icon:'🧪',cat:'כימיה',he:'PTFE Tape — אלון',en:'PTFE tape thread seal gas water pipe plumber fitting',tab:'chem',def:'תפקיד: ממלא וסך את ההברגה. הוא לא דבק · הברגה: קונית: NPT או BSPT. לא BSPP · כיוון: עם כיוון ההברגה, על החלק הזכר · לבן וורוד: כללי, מים · צהוב: גז, עבה יותר · ירוק: חמצן, נקי משמן',sub:'sealants'},
  {icon:'🧪',cat:'כימיה',he:'Spiral Wound Gasket',en:'spiral wound gasket ASME B16.20 stainless graphite PTFE',tab:'chem',def:'מבנה: סליל פלדה עם מילוי גרפיט או PTFE · טבעת פנימית: מונעת קריסה פנימה · טבעת חיצונית: ממרכזת ומגבילה את הדחיסה · שימוש: צנרת תהליך, קיטור. חד-פעמי. לא מחזירים אטם שנדחס. הלחץ והטמפרטורה נקבעים לפי דרגת האוגן והמילוי',sub:'sealants'},
  {icon:'🧪',cat:'כימיה',he:'Threadlocker 222/243/271/290',en:'threadlocker Loctite 222 243 263 271 277 290 blue red purple',tab:'chem',def:'222, סגול: נמוך, עד M6, 150°C, כלי יד · 243, כחול: בינוני, M6–M20, 180°C, כלי יד · 263, אדום: גבוה, עד 1 אינץ׳, 180°C, בחימום · 271, אדום: גבוה, עד M25, לפי TDS, בחימום · 277, אדום: גבוה, מעל M20, 150°C, בחימום מקומי, אם צריך · 290, ירוק: בינוני,…',sub:'threadlocker'},
  {icon:'🧪',cat:'כימיה',he:'Retaining Compound 603/638/648',en:'retaining compound bearing mount Loctite 603 638 648 shaft',tab:'chem',def:'603: 0.15 mm, 22.5 MPa, 150°C, מסבים, סובל מעט שמן · 638: 0.25 mm, 29 MPa, 180°C, מרווח גדול · 648: 0.15 mm, 31 MPa, 180°C, חוזק גבוה, התאמה צמודה · 660: 0.5 mm, 17.2 MPa, 150°C, שיקום מושב שחוק, עם אקטיבטור',sub:'threadlocker'},
  {icon:'🧪',cat:'כימיה',he:'MoS2 — מוליבדן דיסולפיד',en:'molybdenum disulfide MoS2 dry film Molykote D-321R space',tab:'chem',def:'חיכוך: נמוך מאוד ביבש · באוויר: עד כ-400°C · בוואקום: עד 1100°C · שיטות: שפשוף, ריסוס ואפייה, Sputtering. מתאים לחלל, לוואקום ולמניעת היתפסות של ברגי נירוסטה. בלחות החיכוך עולה והחומר מתחמצן',sub:'lubspec'},
  {icon:'🧪',cat:'כימיה',he:'Anti-Seize — נחושת ניקל כסף',en:'anti-seize copper nickel silver Loctite C5-A Molykote P-37',tab:'chem',def:'נחושת עד 982°C · ניקל עד 1315°C · כסף עד 870°C. K = 0.13–0.18 לפי המוצר, ולכן מפחיתים את מומנט ההידוק',sub:'lubspec'},
  {icon:'🧪',cat:'כימיה',he:'Krytox PTFE — סיכה פלואורו',en:'PTFE lubricant Krytox Chemours food FDA O-ring fluorinated',tab:'chem',def:'חיכוך: 0.04–0.12 · טמפרטורה: עד 260°C · שימוש: אטמים, מסילות, שסתומים · Krytox: שמן PFPE מעובה ב-PTFE. בחימום יתר PTFE משחרר אדים רעילים. לא מעשנים ולא מרתכים ליד החומר. למגע מזון בוחרים רק מוצר שרשום לכך',sub:'lubspec'},
  {icon:'🧪',cat:'כימיה',he:'Penetrating Oil — WD-40 Kroil',en:'penetrating oil WD-40 PB Blaster Kroil rust seized bolt',tab:'chem',def:'שמן חדירה: נוזל דליל שנכנס בנימיות · זמן: מרססים, מחכים וחוזרים · עזרה: מכות קלות, תנועה קדימה ואחורה · חום: רק אחרי שהשמן נוקה והתאדה. שמן חדירה ואצטון דליקים מאוד. לא מחממים בלהבה בורג שהושרה בהם. WD-40 מיועד לדחיית מים והגנה קלה. הוא לא חומר…',sub:'cleaners'},
  {icon:'🧪',cat:'כימיה',he:'Degreaser — IPA Acetone MEK',en:'degreaser IPA acetone MEK vapor degreasing before weld coat',tab:'chem',def:'IPA: ניקוי אחרון, מתאדה · אצטון: ממס חזק, פוגע בפלסטיק ובצבע · MEK: ממס חזק, רעיל יותר · ניקוי מימי: סבון בסיסי חם, שטיפה וייבוש · TCE: EPA קבע איסור עם לוחות זמנים ופטורים',sub:'cleaners'},
  {icon:'🧪',cat:'כימיה',he:'Ultrasonic Cleaning — ניקוי',en:'ultrasonic cleaning 40kHz precision parts medical Elma Branson',tab:'chem',def:'עיקרון: בועות זעירות קורסות על פני השטח · נוזל: מים עם חומר ניקוי מתאים · שימוש: חלקים קטנים, חורים עיוורים, מסננים. לא ממלאים ממס דליק באמבט רגיל. צריך מכשיר שמיועד לכך. עלול לפגוע בציפוי דק, באופטיקה ובמסבים',sub:'cleaners'},
  {icon:'🧪',cat:'כימיה',he:'VCI — Vapor Corrosion Inhibitor',en:'VCI vapor corrosion inhibitor paper poly bag Zerust Cortec',tab:'chem',def:'נייר: עטיפה ישירה · שקית: אריזה אטומה · פולט: לארון או לארגז. לא צריך להסיר לפני שימוש. לא יעיל באריזה פתוחה',sub:'protection'},
  {icon:'🧪',cat:'כימיה',he:'Cosmoline Tectyl — הגנה ביטחונית',en:'cosmoline tectyl MIL-PRF-16173 military preservation long term',tab:'chem',def:'חומר: שעווה או שמן עבה שנשארים על המתכת · שימוש: אחסון חלפים, ציוד צבאי, משלוח ימי · הסרה: ממס מתאים, או ניקוי מימי חם. חייבים להסיר לפני הרכבה, הדבקה או ציפוי. סוג השכבה ומשך ההגנה לפי המפרט והיצרן.',sub:'protection'},
  {icon:'🧪',cat:'כימיה',he:'LPS CRC — ריסוס הגנה',en:'LPS 1 2 3 CRC spray corrosion protection storage',tab:'chem',def:'שכבה דקה: בין פעולות עיבוד · שכבה שמנונית: אחסון במפעל · שכבת שעווה: אחסון ארוך או משלוח. מנקים נוזל קירור ומייבשים לפני הריסוס. מכלים דליקים. לא מרססים ליד ניצוץ',sub:'protection'},
  {icon:'🧪',cat:'כימיה',he:'Jet-A JP-8 — דלק תעופה',en:'Jet-A JP-8 aviation kerosene LHV density flash NATO F-34',tab:'chem',def:'Jet A-1: 43.15, 0.804, לפחות 38°C, תעופה אזרחית · JP-8: כמו Jet A-1, כמו Jet A-1, לפחות 38°C, צבאי, Jet A-1 עם תוספים · JP-4: −23 עד −12°C, ישן, דליק הרבה יותר · בנזין תעופתי: 44.65 (Avgas 80), 0.690, כ-−50°C, מנועי בוכנה. מתלקח גם בקור',sub:'fuels'},
  {icon:'🧪',cat:'כימיה',he:'RP-1 LH2 LOX — רקטות',en:'RP-1 liquid hydrogen LH2 LOX rocket propellant cryogenic',tab:'chem',def:'מימן נוזלי: 119.7, 0.070, גז דליק, רקטות. רותח ב-−253°C · מתאן נוזלי: 50.0, 0.421, גז דליק, רקטות, תחבורה · חמצן נוזלי: מחמצן, רותח ב-−183°C. מצית שמן במגע · MMH, UDMH: הנעת לוויינים ורקטות. רעילים וחשודים כמסרטנים · N₂O₄: מחמצן, נדלק לבד עם MMH.…',sub:'fuels'},
  {icon:'🧪',cat:'כימיה',he:'TNT RDX ANFO — נפץ',en:'explosives TNT RDX ANFO PETN C-4 VOD UN Class mining',tab:'chem',def:'ANFO ואמולסיה: 1.5D או 1.1D. TNT ו-PETN: 1.1D. RDX ו-HMX: 1.1D רק רטוב או עם חומר מקהה. HMX יבש אסור להובלה. אבק שחור: 1.1D.',sub:'explosives'},
  {icon:'🧪',cat:'כימיה',he:'אמולסיה Neat MQL — נוזל עיבוד',en:'soluble oil emulsion neat MQL metalworking Blaser Castrol',tab:'chem',def:'קירור: טוב מאוד · סיכה: בינונית · ריכוז: לפי היצרן, מודדים ברפרקטומטר כל שבוע · pH: 8.5–10.5. pH נמוך: חיידקים וחלודה. pH גבוה: גירוי בעור וכתמים באלומיניום. רסס הנוזל מזיק לריאות. סוגרים דלתות ומפעילים שאיבה',sub:'coolants'},
  {icon:'🧪',cat:'כימיה',he:'Parylene — ציפוי קונפורמי',en:'Parylene C N conformal coating vacuum electronics medical space',tab:'chem',def:'Parylene: 10–50 µm, אחיד גם בפינות, אלקטרוניקה, רפואה',sub:'coatings_chem'},
  {icon:'🧪',cat:'כימיה',he:'Cerakote — קרמי-פולימר',en:'Cerakote ceramic polymer H-series firearms aluminum NIC',tab:'chem',def:'ציפוי קרמי-פולימרי (Cerakote): לפי TDS, דק, צבעים רבים, נשק, אלומיניום',sub:'coatings_chem'},
  {icon:'🧪',cat:'כימיה',he:'Xylan PTFE — ציפוי Fasteners',en:'Xylan PTFE dry film fasteners bolts Whitford coating',tab:'chem',def:'PTFE (Xylan): לפי TDS, חיכוך 0.04–0.12, עד 260°C, ברגים',sub:'coatings_chem'},
  {icon:'🧪',cat:'כימיה',he:'Powder Coat — צבע אבקה',en:'powder coat epoxy polyester electrostatic bake Tiger AkzoNobel',tab:'chem',def:'אבקה, אפוקסי: לפי מפרט, עמיד כימית, לא ל-UV, פנים · אבקה, פוליאסטר: לפי מפרט, עמיד UV, חוץ',sub:'coatings_chem'},
  {icon:'🧪',cat:'כימיה',he:'Alodine — כרומט אלומיניום',en:'Alodine chromate conversion aluminum MIL-DTL-5541 Henkel',tab:'chem',def:'ציפוי המרה: דק מאוד, בסיס לצבע, מוליך, אלומיניום, MIL-DTL-5541',sub:'coatings_chem'},
  {icon:'🧪',cat:'כימיה',he:'Electroless Nickel — EN',en:'electroless nickel EN uniform hardness wear corrosion MacDermid',tab:'chem',def:'תהליך: חיזור כימי בתמיסה · זרחן נמוך: 2–4%: 620–750 HK בלי טיפול · זרחן בינוני: 5–9%: 525–600 HV, ואחרי שעה ב-400°C עד 850–1000 HV · זרחן גבוה: מעל 10%: 46–50 HRC, הגנה טובה יותר מקורוזיה',sub:'electrochem'},
  {icon:'🧪',cat:'כימיה',he:'MSDS SDS — דף בטיחות GHS',en:'SDS MSDS safety data sheet GHS 16 sections hazard H P statements',tab:'chem',def:'1–3: זיהוי, סיכונים והרכב · 4–6: עזרה ראשונה, כיבוי אש ושפך · 7: טיפול ואחסנה · 8: בקרת חשיפה ומיגון אישי · 9–10: תכונות, יציבות וריאקטיביות · 11–12: מידע רעילות ומידע סביבתי · 13–14: סילוק ושינוע · 15–16: חקיקה ותקינה, מידע אחר',sub:'msds'},
  {icon:'🧪',cat:'כימיה',he:'תאימות כימית — טבלת חומר x נוזל',en:'chemical compatibility stainless aluminum rubber PTFE acids base',tab:'chem',def:'אצטון פוגע ב-NBR וב-Viton. HCl פוגעת ב-SS 316, אלומיניום ונחושת. אמוניה פוגעת בנחושת, בברונזה וב-Viton. PTFE עמיד לכל החומרים בטבלה',sub:'compatibility'},
  {icon:'🧪',cat:'כימיה',he:'גזים תעשייתיים Ar N2 He CO2',en:'industrial gases argon nitrogen helium CO2 oxygen acetylene welding',tab:'chem',def:'חמצן: גוף ירוק, כתף לבנה, −183°C, חיתוך בלהבה, מצית שמן ושומן · ארגון: גוף אפור, כתף כסופה, −186°C, ריתוך TIG ו-MIG, חנק · חנקן: גוף אפור, כתף שחורה, −196°C, ייבוש, לייזר, חנק · הליום: גוף אפור, כתף חומה, −269°C, בדיקת דליפות, ריתוך, חנק · אצטילן:…',sub:'gases'},
  {icon:'🧪',cat:'כימיה',he:'PT — Liquid Penetrant Testing',en:'liquid penetrant PT fluorescent visible Magnaflux ASTM E165',tab:'chem',def:'Type I: פלואורסצנטי, נבדק ב-UV · Type II: צבע נראה, אדום על לבן · Method A: נשטף במים · Method B: מתחלב, ליפופילי · Method C: מוסר בממס · Method D: מתחלב, הידרופילי · רגישות: Type I בלבד: 1/2 הנמוכה ביותר, 4 הגבוהה',sub:'ndt_chem'},
  {icon:'🧪',cat:'כימיה',he:'MT — Magnetic Particle Testing',en:'magnetic particle MT Yoke Coil Magnaflux ASTM E709',tab:'chem',def:'חומר: פרומגנטי בלבד: פלדה, ברזל יציקה, נירוסטה מרטנזיטית ופריטית · חלקיקים: פלואורסצנטיים ב-UV, או שחורים על רקע לבן · Yoke: מגנוט ידני בשטח · סליל: מגנוט לאורך החלק · מגע: מגנוט היקפי',sub:'ndt_chem'},
  {icon:'🧪',cat:'כימיה',he:'Nital Etch — בדיקת שריפת השחזה',en:'nital etch grinding burn HNO3 methanol inspection AMS 2440',tab:'chem',def:'מטרה: לגלות התחממות מקומית אחרי השחזה · חומר: פלדה מוקשית. לא נירוסטה ולא פלדה שעברה ניטרוג · ניטל: חומצה חנקתית מהולה באלכוהול · אזור כהה: ריכוך (הרפיית יתר) · אזור בהיר: חשד להקשיה מחדש',sub:'ndt_chem'},
  {icon:'🧪',cat:'כימיה',he:'אנודייז — Anodizing H2SO4',en:'anodizing sulfuric acid H2SO4 Type II III hard coat sealing',tab:'chem',def:'אמבט: חומצה גופרתית. ב-Type II כ-15% במשקל · Type II: סביב 20°C, עובי 1.8–25 µm · Type III: אמבט קר, עובי 12.7–114 µm · גדילה, Type III: כחצי מהעובי יוצא החוצה · צביעה: לפני האיטום',sub:'electrochem'},
  {icon:'🧪',cat:'כימיה',he:'Electroplating — ציפוי אלקטרוליטי',en:'electroplating zinc nickel chrome gold Faraday current density',tab:'chem',def:'אבץ: הגנה קורבנית על פלדה · ניקל: שכבת ביניים, מראה · כרום קשה: בלאי והחזרת מידה · נחושת: שכבת בסיס, הולכה, חסימת פחמון · כסף וזהב: מגעים חשמליים · פאראדיי: m = (M × I × t) / (n × F)',sub:'electrochem'},
  {icon:'🧪',cat:'כימיה',he:'פסיבציה SS — Passivation',en:'passivation stainless HNO3 citric AMS 2700 ASTM A967',tab:'chem',def:'נירוסטה: חומצה חנקתית או חומצת לימון מסירה ברזל חופשי. ASTM A967, AMS 2700',sub:'electrochem'},
  {icon:'🧪',cat:'כימיה',he:'מערכת צבע — Paint System DFT',en:'paint system primer topcoat epoxy PU zinc DFT blast Jotun Hempel',tab:'chem',def:'1: הכנת שטח בהתזה, לפי דרגה שבמפרט · 2: פריימר, למשל אפוקסי עשיר באבץ: לפחות 60 µm · 3: שכבת ביניים אפוקסית · 4: שכבה עליונה מפוליאוריתן · סך הכול: לפחות 280 µm במערכת 1 של NORSOK M-501',sub:'paints'},
  {icon:'🧪',cat:'כימיה',he:'Silver Brazing — לחמה קשה',en:'silver brazing braze Ag flux Lucas-Milhaupt Harris vacuum',tab:'chem',def:'סגסוגת כסף: פלדה, נחושת, קרביד · נחושת: פלדה, בתנור עם אווירה מגינה · ניקל: נירוסטה וסגסוגות חום · אלומיניום-סיליקון: אלומיניום. חלון החום צר מאוד · Flux: AWS A5.31 FB3-A לכסף',sub:'brazing'},
  {icon:'🧪',cat:'כימיה',he:'SAC305 Solder — הלחמה רכה',en:'soldering SAC305 Sn63 Pb37 lead free RoHS flux Kester Alpha',tab:'chem',def:'Sn63/Pb37: אאוטקטית: נמסה ומתמצקת בנקודה אחת · SAC305: בלי עופרת: 96.5% בדיל, 3% כסף, 0.5% נחושת · Flux רוזין: אלקטרוניקה · No-Clean: שאריות שמותר להשאיר · תקן סגסוגות: IPC J-STD-006',sub:'brazing'},
  {icon:'🧪',cat:'כימיה',he:'Pickle Paste — כבישה נירוסטה',en:'pickle paste stainless weld stain HNO3 HF Chemetall Turco',tab:'chem',def:'נירוסטה: משחת חומצה חנקתית ו-HF, אחרי ריתוך · פלדת פחמן: HCl או H₂SO₄ עם מעכב · אלומיניום: צריבה בבסיס, ואז הסרת משקע בחומצה · טיטניום: HF עם חומצה חנקתית, להסרת Alpha Case',sub:'brazing'},
  {icon:'🧪',cat:'כימיה',he:'Li-ion LFP NMC — סוללות',en:'lithium ion LFP NMC battery energy density cycle BMS CATL',tab:'chem',def:'NMC: 150–220, 1000–2000, 210°C, רכב, כלי עבודה · LFP: 90–120, 1000–2000, 270°C, אגירה, רכב · NCA: 200–260, 500, 150°C, רכב · NiMH: 60–120, 300–500, היברידי, AA · עופרת-חומצה: 30–50, 200–300, מצבר רכב, UPS',sub:'batteries'},
  {icon:'🧪',cat:'כימיה',he:'H2SO4 HCl HNO3 HF — חומצות',en:'sulfuric hydrochloric nitric hydrofluoric acid industrial pickling',tab:'chem',def:'H₂SO₄, גופרתית: אנודייז, מצברים, הסרת אבנית, כווייה. מתחממת מאוד במים, מגן פנים · HCl, מימן כלורי: הסרת אבנית מפלדה, אדים מאכלים. מחלידה כלים בסביבה, שאיבה · HNO₃, חנקתית: פסיבציה, ניטל, מחמצנת, מגיבה בכוח עם אלכוהול. אדים חומים רעילים, מגן פנים,…',sub:'acids'},
  {icon:'🧪',cat:'כימיה',he:'NaOH NH3 — בסיסים תעשייתיים',en:'sodium hydroxide NaOH caustic ammonia NH3 KOH industrial',tab:'chem',def:'NaOH, סודה קאוסטית: הסרת שומן, צריבת אלומיניום, כווייה עמוקה. עם אלומיניום נוצר מימן, מגן פנים · אמוניה: ניטרוג, ניקוי, גז חונק ומאכל, שאיבה. במילוט: מנ״פ',sub:'acids'}
,
  // ===== בדיקה ואיכות =====
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ורניה — Vernier Caliper',en:'vernier caliper digital 0.01mm measurement Mitutoyo Mahr',tab:'inspection',def:'מודד: חוץ, פנים, עומק ומדרגה · סוגים: ורנייה, שעון, דיגיטלי · דוגמה: דיגיטלי של Mitutoyo, 150 mm: דיוק ±0.02 mm, רזולוציה 0.01 mm. לסובלנות הדוקה עוברים למיקרומטר',sub:'gauges'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מיקרומטר חיצוני — Outside Micrometer',en:'outside micrometer 0.001mm IT6 Mitutoyo Starrett precision',tab:'inspection',def:'רזולוציה 0.001mm · ±0.004mm · IT6-IT7 · Ratchet Thimble · Mitutoyo Starrett',sub:'gauges'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מיקרומטר פנימי / מד-חור — Bore Gauge',en:'bore gauge inside micrometer 3-point hole measurement Mahr Bowers',tab:'inspection',def:'מיקרומטר פנימי: שתי נקודות מגע, עם מוטות הארכה · Bore Gauge עם שעון: מודד הפרש ממידה שכוונה על טבעת · Telescoping Gauge: מעביר את המידה למיקרומטר חיצוני · שלוש נקודות: מתמרכז לבד בקדח',sub:'gauges'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'שעון מדידה — Dial Indicator / DTI',en:'dial indicator DTI test indicator 0.001mm runout flatness',tab:'inspection',def:'Dial Indicator: בוכנה ישרה, מהלך ארוך · Test Indicator: זרוע קטנה, מהלך קצר, למקומות צרים · דיגיטלי: איפוס בכל נקודה ופלט נתונים · שימוש: Runout, מישוריות, מקבילות, כיוון חלק במכונה',sub:'gauges'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מד-גובה — Height Gauge',en:'height gauge digital granite surface plate Mitutoyo TESA Mahr',tab:'inspection',def:'שימוש: מדידת גובה וסימון קווים · ייחוס: משטח השיש. הדיוק שלו נכנס למדידה · ראש: ורנייה, שעון או מקודד דיגיטלי. הטווח, הרזולוציה והדיוק משתנים בין דגמים. הנתון הקובע הוא במפרט היצרן ובתעודת הכיול.',sub:'gauges'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'בלוקי כיול — Gauge Blocks / Slip Gauges',en:'gauge blocks slip gauges Grade K 0 1 2 calibration reference',tab:'inspection',def:'Grade K=±0.20μm · Grade 0=±0.12μm (עד 10 מ״מ) · Wringing ללא דבק · Mitutoyo Mahr',sub:'gauges'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'גאוג׳ Go/NoGo — Limit Gauges',en:'Go NoGo plug ring thread gauge IT6 Taylor Principle limit',tab:'inspection',def:'Plug Gauge: לחור. צד GO חייב להיכנס · Ring Gauge: לציר. צד GO חייב לעבור · Thread Plug: להברגה פנימית, לרוב 6H · Thread Ring: להברגה חיצונית, לרוב 6g. עקרון Taylor: צד GO בודק את כל הצורה יחד, וצד NO GO בודק מידה אחת בכל פעם.',sub:'gauges'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'גאוג מיוחדים — Feeler Radius Thread Pin',en:'feeler gauge radius gauge thread pitch gauge pin gauge specialty',tab:'inspection',def:'Feeler Gauge: להבים בעובי ידוע, למרווחים · Radius Gauge: קשת ידועה, בודקים אור בין העלה לחלק · Thread Pitch Gauge: זיהוי פסיעת הברגה · Pin Gauge: הפין הגדול שנכנס נותן את הקוטר · Angle Gauge: השוואת זווית',sub:'gauges'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'CMM — מכונת מדידה קואורדינאטית',en:'CMM coordinate measuring machine Zeiss Hexagon Mitutoyo PC-DMIS',tab:'inspection',def:'שגיאת אורך: דוגמה: ZEISS CONTURA, מ-1.5 + L/350 µm, ו-L במ״מ · ב-300 mm: 1.5 + 300/350 = 2.4 µm · בדיקת אורך: ISO 10360-2: חמישה אורכים בשבעה מיקומים · בדיקת גשש: ISO 10360-5: כדור ייחוס ב-25 נקודות · טמפרטורה: הערך תקף רק בתחום שהיצרן ציין',sub:'cmm'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Portable CMM — זרוע מדידה ניידת',en:'portable CMM FARO arm ROMER 3D measurement shop floor',tab:'inspection',def:'מבנה: זרוע עם שישה או שבעה צירים ומקודד בכל ציר · ראש: גשש, סורק לייזר או שניהם · תקן: ISO 10360-12:2016, לבדיקת קבלה ובדיקה חוזרת · איך בודקים: מודדים אורכים מכוילים ומשווים לנתון היצרן · שימוש: חלקים גדולים, מתקנים, הנדסה לאחור',sub:'cmm'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'3D Scanner — סורק תלת-ממד',en:'3D scanner structured light laser GOM ATOS Creaform HandySCAN',tab:'inspection',def:'Structured Light: מקרן פסים ומצלמות · לייזר: קו לייזר וטריאנגולציה, קבוע או ביד · CT: קרני X, רואה גם את פנים החלק · שימוש: הנדסה לאחור והשוואה ל-CAD. משטח מבריק או שקוף דורש ריסוס מט, שמוסיף עובי',sub:'cmm'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'FAI — First Article Inspection AS9102',en:'FAI first article inspection AS9102 PPAP ballooned drawing aerospace',tab:'inspection',def:'מהדורה: Rev C, יוני 2023 · FAI מלא: כל דרישה בשרטוט, בחלק מהייצור הראשון · FAI חלקי: רק הדרישות שהשינוי השפיע עליהן, מול FAI קודם תקף · מתי שוב: שינוי בתכן, בתהליך, במקור או במקום הייצור, או הפסקת ייצור של שנתיים · טפסים: 1 פריט, 2 חומרים…',sub:'cmm'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'GD&T מדידה — Position Flatness Runout',en:'GD&T measurement CMM position true position flatness cylindricity',tab:'inspection',def:'מישוריות: המרחק הקטן ביותר בין שני מישורים מקבילים שמכילים את המשטח · גליליות: שני גלילים משותפי ציר שמכילים את המשטח · מיקום: 2√(Δx² + Δy²), ביחס ל-Datum · בונוס MMC: רק אם רשום Ⓜ בשרטוט · Runout: Circular לכל חתך, Total לכל המשטח',sub:'cmm'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Surface Plate — משטח גרניט',en:'granite surface plate Grade AA A B flatness reference inspection',tab:'inspection',def:'Grade AA/A/B = 50/100/200 µin לפלטה ⁦12×12⁩ אינץ׳ · Black Granite · BS 817 / ISO 8512',sub:'cmm'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Ra Rz Rt — גימור משטח מדידה',en:'Ra Rz Rt surface roughness profilometer Mitutoyo SJ Taylor Hobson',tab:'inspection',def:'Ra: ממוצע הסטיות מהקו האמצעי · Rz: גובה מרבי בכל קטע, ממוצע על פני הקטעים · Rt: מהפסגה הגבוהה לעמק הנמוך בכל האורך · רדיוס חוד: 2 µm לרוב, 5 או 10 בחספוס גס',sub:'surface_meas'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'N-Grade — ציון גימור משטח',en:'N-grade surface finish N1 N4 N6 N8 N10 Ra roughness',tab:'inspection',def:'N1: 0.025 µm · N4: 0.2 µm · N6: 0.8 µm · N7: 1.6 µm · N8: 3.2 µm · N10: 12.5 µm · N12: 50 µm. כל דרגה כפולה מקודמתה. הערכים הם Ra.',sub:'surface_meas'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'White Light Interferometry — ללא מגע',en:'white light interferometry Zygo non-contact surface texture 0.1nm',tab:'inspection',def:'White Light Interferometry: פסי התאבכות. למשטחים חלקים מאוד · Confocal: רק נקודה במוקד נקלטת. גם לשיפועים · Focus Variation: חדות התמונה לפי הגובה. לחספוס גס יותר · תקן: ISO 25178',sub:'surface_meas'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Profile Projector — פרוייקטור פרופיל',en:'profile projector optical comparator 10x 20x 50x Mitutoyo Nikon',tab:'inspection',def:'עיקרון: צללית מוגדלת על מסך, מול תבנית או שנתות · הגדלה: לרוב ×10, ×20 או ×50, לפי העדשה · שימוש: פרופיל הברגה, רדיוסים, חלקים דקים. בלי מגע, ורואים את כל הצורה בבת אחת',sub:'optical'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'VMM — Video Measuring Machine',en:'VMM video measuring machine telecentric lens auto edge detection',tab:'inspection',def:'עיקרון: מצלמה, תאורה וזיהוי קצה אוטומטי · עדשה טלצנטרית: הגודל לא משתנה עם המרחק · תקן: ISO 10360-7:2011, למכונות עם גשש מצלמה · שימוש: חלקים קטנים, שטוחים ודקים, הרבה מידות · מגבלה: התאורה קובעת היכן נמצא הקצה',sub:'optical'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Laser Micrometer — מיקרומטר לייזר',en:'laser micrometer non-contact 1200 measurements per second Keyence',tab:'inspection',def:'עיקרון: החלק חוסם חלק ממסך אור, והרוחב החסום הוא הקוטר · שימוש: תיל, צינורות, צירים מושחזים. מהיר, ומתאים לחלק נע או חם',sub:'optical'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Laser Tracker — מעקב לייזר גדול',en:'laser tracker FARO Leica large scale metrology aircraft jig alignment',tab:'inspection',def:'עיקרון: קרן אל מחזיר בתוך כדור (SMR). מודדים מרחק ושתי זוויות · שימוש: מטוסים, מתקני הרכבה, יישור מכונות · דיוק: יורד עם המרחק, ולכן כתוב כערך ועוד µm למטר',sub:'optical'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Rockwell HRC/HRB — קשיות רוקוול',en:'Rockwell hardness HRC HRB Diamond Brale 150kg ISO 6508',tab:'inspection',def:'HRC: חרוט יהלום, 150 kgf, לפלדה מוקשית · HRB: כדור 1/16 אינץ׳, 100 kgf, לחומר רך · HRA: חרוט יהלום, 60 kgf, לקרביד ולשכבה דקה · HR15N, 30N, 45N: עומס קטן, לשכבה דקה',sub:'hardness'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Vickers HV — קשיות ויקרס',en:'Vickers hardness HV micro-hardness pyramid diamond ISO 6507',tab:'inspection',def:'Diamond Pyramid 136° · HV0.001-HV100 · מיקרו ל-Case Depth · Struers Wilson',sub:'hardness'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Brinell HBW — קשיות ברינל',en:'Brinell hardness HBW carbide ball 3000kg cast iron ISO 6506 ברינל HBW ISO 6506',tab:'inspection',def:'מדחס: כדור קרביד, 1, 2.5, 5 או 10 mm · עומס: 1 עד 3000 kgf, לפי הכדור והחומר · נוסחה: HBW = 2F / (πD(D − √(D² − d²))) · יחידות: F ב-kgf, D ו-d ב-mm · גודל הרושם: d בין 0.24 ל-0.6 מקוטר הכדור · זמן העמסה: 10–15 שניות · עובי מינימלי: 8 פעמים עומק…',sub:'hardness'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Leeb UCI — קשיות נייד',en:'Leeb rebound hardness portable UCI equotip Proceq',tab:'inspection',def:'Leeb: HL = 1000 × מהירות חזרה / מהירות פגיעה · UCI: שינוי תדר של מוט עם יהלום Vickers · תקנים: ISO 16859 ו-ASTM A956. לחלק גדול שאי אפשר להביא למעבדה',sub:'hardness'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'טבלת המרת קשיות — HRC HB HV',en:'hardness conversion table HRC HB HV UTS ASTM E140 ISO 18265',tab:'inspection',def:'HRC 40 = HV 392 = HBW 371. HRC 60 = HV 697. לפי ASTM E140, לפלדה לא אוסטניטית. המרה משוערת',sub:'hardness'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'VT — בדיקה חזותית',en:'VT visual testing borescope RVI weld inspection ISO 17637',tab:'inspection',def:'ישירה: עין קרובה למשטח, עם תאורה מספקת · מרחוק: בורסקופ, מצלמה או רחפן · עזרים: מד ריתוך, זכוכית מגדלת, מראה · תקן לריתוך: ISO 17637. זולה, ומגלה הרבה פגמים לפני בדיקה יקרה',sub:'ndt_methods'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'PT — חדירה נוזלית',en:'PT liquid penetrant Type I fluorescent Type II visible Magnaflux',tab:'inspection',def:'Type I=UV פלואורסצנטי · Type II=גלוי · 6 שלבים · ASTM E165 · Magnaflux',sub:'ndt_methods'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'MT — חלקיקים מגנטיים',en:'MT magnetic particle testing Yoke Coil ASTM E709 ferrous steel',tab:'inspection',def:'פריטי בלבד · Yoke/Coil/Contact · ASTM E709 · Magnaflux 14HF/14AM',sub:'ndt_methods'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'UT — אולטרסוני',en:'UT ultrasonic testing Pulse-Echo TOFD PAUT phased array ISO 17640',tab:'inspection',def:'Pulse-Echo: הד חוזר מפגם או מהדופן האחורית · TOFD: הקצוות של הפגם מפזרים גל, ומהם מחשבים גובה · PAUT: הרבה אלמנטים, תמונת חתך · EMAT: בלי נוזל צימוד, גם במשטח חם · תקנים: ISO 17640 לריתוך, סדרת ISO 16810 לכללי',sub:'ndt_methods'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'RT — רדיוגרפיה X-Ray',en:'RT radiographic testing X-Ray gamma Ir-192 CT ASME Section V',tab:'inspection',def:'X-Ray: מכבים וזה נפסק. המתח נבחר לפי העובי · Ir-192: מקור גמא נייד לעובי בינוני · Co-60: אנרגיה גבוהה, לעובי גדול · DR ו-CR: גלאי דיגיטלי במקום סרט · תקן: ISO 17636, כולל טבלת עובי לכל מקור',sub:'ndt_methods'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ET — זרמי מערבולת Eddy Current',en:'ET eddy current testing coating thickness cracks Olympus Zetec',tab:'inspection',def:'עיקרון: סליל יוצר זרמי מערבולת, ופגם משנה את העכבה · עומק חדירה: δ = 503 × √(ρ / (µr × f)), במטרים · משמעות: העומק שבו הזרם יורד ל-37% מהזרם בפני השטח · אלומיניום, 10 kHz: כ-0.8 mm · אלומיניום, 100 kHz: כ-0.26 mm · שימוש: סדקי עייפות, עובי ציפוי,…',sub:'ndt_methods'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'LT — בדיקת דליפות Helium',en:'LT leak testing helium mass spectrometer 10-10 mbar Inficon Pfeiffer',tab:'inspection',def:'הליום: ספקטרומטר מסות, הרגיש מכולם · ירידת לחץ: סוגרים ומודדים ירידה. טמפרטורה משפיעה · בועות: טבילה או סבון, מראה את המקום · תא ואקום: לתפרי ריתוך, עם סבון · תקן: ISO 20485 לגז עוקב',sub:'ndt_methods'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'IRT — תרמוגרפיה IR',en:'thermography infrared FLIR thermal imaging CFRP delamination',tab:'inspection',def:'פסיבית: חום של המערכת עצמה: חשמל, בידוד, דליפה · אקטיבית: מחממים בהבזק ועוקבים אחרי ההתקררות · מרוכבים: מגלה הפרדת שכבות, חללים ומים · תקן: ASTM E2582 להבזק במרוכבים',sub:'ndt_methods'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Cp Cpk — כשירות תהליך',en:'Cp Cpk process capability index SPC sigma quality level',tab:'inspection',def:'Cp: (USL − LSL) / 6σ, רוחב בלבד · Cpk: הקטן מבין (USL − µ) ו-(µ − LSL), חלקי 3σ · Pp ו-Ppk: אותה נוסחה, עם σ של כל הנתונים · 1.33: מינימום מקובל לתהליך קיים · 1.50: מינימום מקובל לתהליך חדש',sub:'spc'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Control Charts — תרשימי בקרה',en:'control chart X-bar R S p c u UCL LCL Western Electric SPC XbarR Xbar תרשים בקרה I-MR',tab:'inspection',def:'X̄-R: ממוצע וטווח. קבוצה של 2 עד 8 חלקים · X̄-S: ממוצע וסטיית תקן. 9 חלקים ומעלה · I-MR: חלק אחד בכל פעם · p, np: חלקים פסולים: שיעור או מספר · c, u: פגמים: מספר, או מספר ליחידה · גבולות: הקו המרכזי ± 3 סטיות תקן של הערך שבגרף',sub:'spc'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Six Sigma DMAIC — שש סיגמא',en:'Six Sigma DMAIC process improvement 3.4 PPM quality Cpk 2.0',tab:'inspection',def:'Define: הבעיה, הלקוח והיעד · Measure: מצב קיים ובדיקת מערכת המדידה · Analyze: סיבות שורש · Improve: פתרון וניסוי · Control: שמירה על השיפור, SPC. ברמת 6σ: Cp = 2.0. אחרי הזזה של 1.5σ נשאר Cpk = 1.5, וזה 3.4 פגמים למיליון.',sub:'spc'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Gage R&R — MSA מערכת מדידה',en:'Gage RR MSA measurement system analysis repeatability reproducibility AIAG',tab:'inspection',def:'%GR&R<10%=✅ · 10-30%=⚠️ · >30%=❌ · ANOVA · AIAG MSA 4th Edition',sub:'gagerr'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'AQL — Acceptance Quality Limit',en:'AQL acceptance quality level ISO 2859-1 sampling inspection',tab:'inspection',def:'AQL: אחוז הפגומים הגבוה ביותר שמתקבל כממוצע תהליך בסדרת מנות · לא: לא אחוז פגומים שמותר לספק · AQL נמוך: תכונות קריטיות · AQL גבוה: פגמים קלים ומראה · רמות I, II, III: גודל המדגם. II היא ברירת המחדל',sub:'sampling'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'כיול ISO 17025 — Calibration Traceability',en:'calibration ISO 17025 traceability NIST ISRAC uncertainty interval',tab:'inspection',def:'ISO/IEC 17025 · Traceability ל-SI · U=k×uc · k=2/95% · ISRAC ישראל',sub:'calibration'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'IQC — קבלת סחורה',en:'incoming quality control IQC Mill Certificate EN 10204 Type 3.1',tab:'inspection',def:'COC/Mill Cert · EN 10204 Type 3.1 · AQL Sampling · NCR/MRB',sub:'incoming'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'PPAP — קבלת ספקים רכב',en:'PPAP production part approval process AIAG Level 1-5 PSW',tab:'inspection',def:'Level 1-5 · PSW · DFMEA/Control Plan/MSA/Cpk · AIAG 4th Edition',sub:'incoming'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Mill Certificate — EN 10204',en:'mill certificate material test report EN 10204 Type 2.1 3.1 3.2',tab:'inspection',def:'2.1: הצהרת התאמה להזמנה, בלי תוצאות · 2.2: תוצאות מבדיקה לא ייחודית למשלוח · 3.1: תוצאות מהמנה שסופקה. מאושר על ידי נציג היצרן שאינו תלוי בייצור · 3.2: כמו 3.1, ועוד אישור של גורם חיצוני או נציג הקונה',sub:'incoming'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'8D — פתרון בעיות',en:'8D problem solving root cause corrective action containment',tab:'inspection',def:'שמונה שלבים: צוות, תיאור, בלימה, סיבת שורש, פתרון, יישום, מניעה וסגירה',sub:'qstandards'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ISO 9001:2026 — מערכת ניהול איכות',en:'ISO 9001 quality management system PDCA audit certification',tab:'inspection',def:'מהדורה: ISO 9001:2026 פורסם ב-16.9.2026 והחליף את 2015 · מעבר: שלוש שנים. תעודות 2015 בתוקף עד 30.9.2029 · מה נשאר: גישת תהליך, PDCA וחשיבה מבוססת סיכון · מה התחזק: תפקיד ההנהלה וניהול שינויים · 4–10: הקשר, מנהיגות, תכנון, תמיכה, תפעול, הערכה, שיפור',sub:'qstandards'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'AS9100 Rev D ו-IA9100 — תעופה וחלל',en:'AS9100 aerospace quality management IAQG FAI configuration management',tab:'inspection',def:'התקן החדש: IA9100:2026 פורסם ב-19.12.2026 · עד המעבר: מוסמכים עדיין לפי AS9100 Rev D. תוכנית מעבר צפויה ב-2027 · תוספות: ניהול תצורה, בטיחות מוצר, חלקים מזויפים · FAI: לפי AS9102',sub:'qstandards'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'IATF 16949 — תעשיית הרכב',en:'IATF 16949 automotive quality APQP PPAP FMEA MSA SPC core tools',tab:'inspection',def:'Core Tools: APQP/PPAP/FMEA/MSA/SPC · Control Plan · Customer Specific',sub:'qstandards'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'NADCAP — תהליכים מיוחדים',en:'NADCAP special processes NDT welding heat treatment coatings PRI',tab:'inspection',def:'ריתוך: AC7110 · NDT: AC7114 · טיפול חום: AC7102 · תהליכים כימיים: AC7108 · ציפויים: AC7109 · מערכת איכות: AC7004 · ההסמכה ניתנת לתהליך ולמתקן מסוים ולא לכל החברה',sub:'qstandards'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'FAI AS9102 — First Article Inspection',en:'FAI AS9102 first article inspection aerospace balloon drawing',tab:'inspection',def:'מהדורה: Rev C, יוני 2023 · FAI מלא: כל דרישה בשרטוט, בחלק מהייצור הראשון · FAI חלקי: רק הדרישות שהשינוי השפיע עליהן, מול FAI קודם תקף · מתי שוב: שינוי בתכן, בתהליך, במקור או במקום הייצור, או הפסקת ייצור של שנתיים · טפסים: 1 פריט, 2 חומרים…',sub:'cmm'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Non-Conformance NCR MRB — אי-התאמה',en:'NCR non-conformance MRB material review board disposition rework scrap',tab:'inspection',def:'Use-As-Is/Rework/Scrap/Return · CAR/SCAR · 8D Root Cause · אישור הנדסי',sub:'incoming'}
,
  // === AUTO-INDEXED ===
  {icon:'🎨',cat:'ציפויים',he:'אנודיזציה Type II — גופרית (הנפוצה)',en:'Type MIL-A-8625 ISO',tab:'coatings',sub:'anod',def:'תקן: MIL-A-8625 Type II / ISO 7599 · עובי: 1.8–25 μm · אמבט: חומצה גופרתית · צבעים: שחור, אדום, כחול, זהב, ירוק · איטום: מים מיוננים רותחים או אצטט ניקל'},
  {icon:'🎨',cat:'ציפויים',he:'אנודיזציה Type III — Hard Anodize',en:'Type III Hard Anodize MIL-A-8625 AMS',tab:'coatings',sub:'anod',def:'תקן: MIL-A-8625 Type III / AMS 2469 · עובי: 12.7–114 μm · אמבט: חומצה גופרתית קרה, צפיפות זרם גבוהה · צבע: אפור עד שחור לפי הסגסוגת. Class 2 נצבע · שימוש: צילינדרים, בוכנות, תעופה'},
  {icon:'🎨',cat:'ציפויים',he:'אנודיזציה Type I — כרומית',en:'Type MIL-A-8625 I/IB',tab:'coatings',sub:'anod',def:'תקן: MIL-A-8625 Type I / IB · עובי: 0.5–18 μm · יתרון: שינוי מידה קטן · חלופה: Type IC או IIB, ללא כרומט'},
  {icon:'🎨',cat:'ציפויים',he:'TSA — Tartaric-Sulfuric Anodize',en:'TSA Tartaric-Sulfuric Anodize Airbus/EADS RoHS Type Airbus A350/A380 Boeing',tab:'coatings',sub:'anod',def:'אמבט: חומצה טרטרית וגופרתית · שימוש: חלקי מבנה בתעופה, לפני פריימר · עובי: לפי מפרט הלקוח'},
  {icon:'🎨',cat:'ציפויים',he:'TiAlN — ניטריד Ti-Al PVD',en:'TiAlN Ti-Al PVD Tmax',tab:'coatings',sub:'pvd',def:'עובי: 1–6 μm · קשיות: HV 3300 · טמפ׳ מרבית: 900°C · חיכוך: 0.30–0.35 מול פלדה · שימוש: כרסום מהיר ויבש, נירוסטה, סגסוגות קשות · צבע: אפור כהה עד סגול'},
  {icon:'🎨',cat:'ציפויים',he:'AlCrN — ניטריד Al-Cr PVD',en:'AlCrN Al-Cr PVD Tmax',tab:'coatings',sub:'pvd',def:'עובי: 1–5 μm · קשיות: HV 3200 · טמפ׳ מרבית: 1100°C · חיכוך: 0.35 מול פלדה · שימוש: כרסום כבד, פלדות קשות וסגסוגות ניקל'},
  {icon:'🎨',cat:'ציפויים',he:'CrN — ניטריד כרום PVD',en:'CrN PVD Tmax',tab:'coatings',sub:'pvd',def:'עובי: 2–4 μm. בשימושים מיוחדים עד 50 μm · קשיות: HV 1750 · טמפ׳ מרבית: 700°C · חיכוך: 0.5 מול פלדה · שימוש: תבניות, שסתומים, חלקי מכונה'},
  {icon:'🎨',cat:'ציפויים',he:'DLC — Diamond-Like Carbon',en:'DLC Diamond-Like Carbon a-C ta-C',tab:'coatings',sub:'pvd',def:'עובי: 1–4 μm · קשיות: כ-HV 2500 ב-a-C:H, תלוי בסוג · חיכוך: כ-0.1 מול פלדה, יבש · טמפ׳ מרבית: 300–350°C · שימוש: אלומיניום, מנועים, ציוד רפואי, שעונים'},
  {icon:'🎨',cat:'ציפויים',he:'Nano-Composite TiAlSiN / AlCrSiN',en:'Nano-Composite TiAlSiN AlCrSiN Tmax',tab:'coatings',sub:'pvd',def:'מבנה: גבישים ננומטריים בתוך מטריצה אמורפית · דוגמה: TiAlCrSiN בעובי 2.2 μm: HV 3450 · שימוש: פלדה מוקשית, חיתוך במהירות גבוהה'},
  {icon:'🎨',cat:'ציפויים',he:'CVD — Chemical Vapor Deposition',en:'CVD Chemical Vapor Deposition TiCl4 CH4/N2 TiC/TiN TiN/TiC/Al2O3/TiN Multi-layer',tab:'coatings',sub:'cvd',def:'תהליך: גזים מגיבים על פני החלק החם ובונים שכבה · מבנה: TiN, TiCN או TiC, ומעליהם Al2O3 · שימוש: אינסרטים מקרביד, בעיקר לחריטה'},
  {icon:'🎨',cat:'ציפויים',he:'Diamond CVD — PCD על Substrate',en:'Diamond CVD PCD Substrate CFRP Al-Si',tab:'coatings',sub:'cvd',def:'שיטה: HFCVD / MPCVD · שימוש: CFRP, Al-Si, קרמיקה, גרפיט'},
  {icon:'🎨',cat:'ציפויים',he:'MT-CVD — Medium Temperature',en:'MT-CVD Medium Temperature TiCN Al2O3',tab:'coatings',sub:'cvd',def:'תהליך: CVD בטמפרטורה בינונית, נמוכה מ-CVD רגיל · שכבה: TiCN עבה, ומעליה Al2O3'},
  {icon:'🎨',cat:'ציפויים',he:'Nickel Electroplating',en:'Nickel Electroplating Bright HV500 Sulfamate HV150 EMI Shielding Cr/Au',tab:'coatings',sub:'elplate',def:'סוגים: מבריק (קשה, אסתטי) או סולפמט (מאמצים פנימיים נמוכים) · שימוש: סיכוך EMI, בסיס לכרום, לזהב ולכסף'},
  {icon:'🎨',cat:'ציפויים',he:'Flash Gold / Au Immersion — Au דק',en:'Flash Gold Immersion ENIG Strike Tarnish Ni/Cu. Solderable.',tab:'coatings',sub:'elplate',def:'שיטה: טבילה (ENIG) או Strike · מטרה: מניעת חמצון של ניקל ונחושת, והלחמה טובה · תקן: IPC-4552 (ENIG) / IPC-4556 (ENEPIG) · שימוש: גימור PCB, שכבת בסיס לפני זהב עבה'},
  {icon:'🎨',cat:'ציפויים',he:'Soft Gold — Au99.9% ל-Wire Bonding',en:'Soft Gold Au99.9 Wire Bonding Bond pur ductile',tab:'coatings',sub:'elplate',def:'טוהר: 99.9% לפחות (Type III) · קשיות: עד 90 HK (Grade A) · תקן: MIL-DTL-45204 Type III · ASTM B488 · שימוש: Wire Bonding, מארזי מוליכים למחצה'},
  {icon:'🎨',cat:'ציפויים',he:'Hard Gold — AuCo / AuNi ל-Contacts',en:'Hard Gold AuCo AuNi Contacts Soft',tab:'coatings',sub:'elplate',def:'הרכב: זהב עם תוספת קטנה של קובלט או ניקל · קשיות: 130–200 HK (Grade C) · תקן: MIL-DTL-45204 Type I / II · ASTM B488 · שימוש: מחברים, מתגים, שקעים'},
  {icon:'🎨',cat:'ציפויים',he:'Gold Plating — תכשיטים ויוקרה',en:'Gold Plating Plate Base Metal Brass/Cu Fill weight MIL Standard Vermeil Sterling',tab:'coatings',sub:'elplate',def:'Gold Plate: ציפוי דק על מתכת בסיס · Gold Filled: שכבה מכנית של לפחות 1/20 ממשקל הפריט · Vermeil: זהב בעובי 2.5 μm לפחות על כסף 925 · קראט: 10K = 41.7% · 14K = 58.3% · 18K = 75%'},
  {icon:'🎨',cat:'ציפויים',he:'Silver Plating — Bright/Matte',en:'Silver Plating Bright/Matte IACS Bright Matte',tab:'coatings',sub:'elplate',def:'מוליכות: הגבוהה ביותר מכל המתכות · שימוש: מחברי RF, אנטנות, פסי צבירה · תקן: ASTM B700'},
  {icon:'🎨',cat:'ציפויים',he:'Silver vs Gold — מדריך בחירה',en:'Silver Gold PCB ENIG Solderable Oxidation-free Contacts Hard AuCo Wear resistanc',tab:'coatings',sub:'elplate',def:'הלחמה ב-PCB: ENIG · מגעים: זהב קשה · Wire Bond: זהב רך · RF ופסי צבירה: כסף: מוליך יותר וזול יותר'},
  {icon:'🎨',cat:'ציפויים',he:'Cadmium Plating',en:'Cadmium Plating Salt Spray AMS MIL-C-8837',tab:'coatings',sub:'elplate',def:'אסור על טיטניום ובמגע איתו: קדמיום גורם לפריכות של טיטניום, גם בטמפרטורת החדר. תקן: AMS-QQ-P-416 / AMS 2400 · שימוש: ברגי פלדה בתעופה ובביטחון, במגע עם אלומיניום · יתרון: חיכוך נמוך והתאמה גלוונית לאלומיניום'},
  {icon:'🎨',cat:'ציפויים',he:'Black Nickel Plating — ניקל שחור',en:'Black Nickel Plating Ni-Zn Ni-Sn bright',tab:'coatings',sub:'elplate',def:'הרכב: ניקל עם אבץ או בדיל · מבנה: שכבה שחורה דקה על ניקל מבריק · שימוש: אופטיקה, שעונים, ציוד צילום, נשק'},
  {icon:'🎨',cat:'ציפויים',he:'Gold/Silver Plating',en:'Gold/Silver Plating Flash IACS PCB contacts',tab:'coatings',sub:'en2',def:'זהב: מגעים, RF, הגנה מחמצון · כסף: אנטנות ומגעים, המוליכות הגבוהה ביותר'},
  {icon:'🎨',cat:'ציפויים',he:'HVOF — High Velocity Oxygen Fuel',en:'HVOF High Velocity Oxygen Fuel m/s WC-Co',tab:'coatings',sub:'tspray',def:'מהירות החלקיקים: 600–900 m/s · קשיות: HV 1100–1400 (WC-12Co) · נקבוביות: כ-1–3% · חוזק הידבקות: מעל 70 MPa · שימוש: כני נסע, מוטות, חלקי טורבינה'},
  {icon:'🎨',cat:'ציפויים',he:'Plasma Spray APS — תרסיס פלזמה',en:'Plasma Spray APS Arc Al2O3 ZrO2 TBC Cr2O3 MCrAlY Porosity',tab:'coatings',sub:'tspray',def:'חומרים: Al2O3, YSZ, Cr2O3, MCrAlY · נקבוביות: 5–15% · חוזק הידבקות: 20–50 MPa · TBC: מחסום חום מ-YSZ על להבי טורבינה'},
  {icon:'🎨',cat:'ציפויים',he:'HVAF — High Velocity Air Fuel',en:'HVAF High Velocity Air Fuel HVOF WC-Co NiCrBSi',tab:'coatings',sub:'tspray',def:'עיקרון: כמו HVOF, עם אוויר במקום חמצן ובטמפרטורה נמוכה יותר · חומרים: WC-Co, NiCrBSi'},
  {icon:'🎨',cat:'ציפויים',he:'Arc Spray — תרסיס קשת',en:'Arc Spray TSA Babbitt Thermal',tab:'coatings',sub:'tspray',def:'תהליך: קשת חשמלית בין שני חוטים, ואוויר דחוס · חומרים: Zn, Al, Zn-Al, נירוסטה · נקבוביות: 5–15% · חוזק הידבקות: 10–35 MPa · שימוש: גשרים, מיכלים'},
  {icon:'🎨',cat:'ציפויים',he:'Powder Coating — ציפוי אבקה',en:'Powder Coating Epoxy Polyester Hybrid TGIC-free',tab:'coatings',sub:'paint2',def:'תהליך: אבקה טעונה חשמלית ואחר כך אפייה · דוגמה: אבקת פוליאסטר של Teknos: 60–100 μm, אפייה 15 min / 190°C · סוגים: אפוקסי (עמידות כימית), פוליאסטר (עמידות UV), היברידי'},{icon:'🎨',cat:'ציפויים',he:'ציפוי קטפורטי — E-coat / KTL',en:'Cathodic Electrocoating KTL e-coat cataphoresis CED electrocoat electrodeposition קטפורזה קטפורטי אלקטרופורטי צבע אלקטרופורטי טבילה',tab:'coatings',sub:'paint2',def:'צבע במים שמושקע בזרם ישר על חלק שמחובר כקתודה. שכבה דקה ואחידה שמגיעה לחללים. לפי PPG ניצולת מעל 95%.'},{icon:'📖',cat:'מילון — ציפויים וטיפולי שטח',he:'ציפוי קטפורטי',en:'Cathodic Electrocoating (Cataphoresis) KTL',tab:'glossary',def:'צבע על בסיס מים שמושקע בזרם ישר על חלק שמחובר כקתודה, הקוטב השלילי. השכבה דקה ואחידה ומגיעה גם לחללים ולפינות.'},
  {icon:'🎨',cat:'ציפויים',he:'Epoxy Zinc Rich Primer — ZRP',en:'Epoxy Zinc Rich Primer ZRP dry film Sacrificial DFT',tab:'coatings',sub:'paint2',def:'עיקרון: האבץ בצבע נאכל במקום הפלדה · עובי: לפחות 60 μm במערכות NORSOK M-501'},
  {icon:'🎨',cat:'ציפויים',he:'2K Epoxy + PU Topcoat',en:'Epoxy Topcoat Primer Intermediate DFT Salt Spray',tab:'coatings',sub:'paint2',def:'מבנה: פריימר, שכבת ביניים אפוקסית ושכבה עליונה מפוליאוריתן · עובי: לפחות 280 μm בשלוש שכבות, במערכת 1 של NORSOK M-501'},
  {icon:'🎨',cat:'ציפויים',he:'Intumescent Paint — צבע אש',en:'Intumescent Paint x40',tab:'coatings',sub:'paint2',def:'עיקרון: בחום הצבע תופח ויוצר קצף פחמי מבודד סביב הפלדה · תפיחה: עד פי 50 במוצר לדוגמה, ובמחקר עד פי 100 · עובי יבש: 400–3,000 μm · למה צריך: ב-550°C פלדה מאבדת כ-40% מהחוזק · משך: R30 עד R120, לפי האישור של המוצר · תקן בדיקה: EN 13381-8 באירופה,…'},
  {icon:'🎨',cat:'ציפויים',he:'Alodine / Chem Film — ציפוי כרומטי',en:'Alodine Chem Film MIL-DTL-81706 AMS Class',tab:'coatings',sub:'conv2',def:'תקן: MIL-DTL-5541 / MIL-DTL-81706 · Class 1A: הגנה מרבית מקורוזיה · Class 3: הגנה מקורוזיה עם התנגדות חשמלית נמוכה · כרום: Type I עם Cr(VI), Type II בלי'},
  {icon:'🎨',cat:'ציפויים',he:'Manganese Phosphate — פוספאט מנגן',en:'Manganese Phosphate H2PO4',tab:'coatings',sub:'conv2',def:'תהליך: טבילה בתמיסת פוספט חמה · שימוש: כלי נשק, גלגלי שיניים, ציוד צבאי · תקן: MIL-DTL-16232'},
  {icon:'🎨',cat:'ציפויים',he:'Passivation SS — פסיבציה נירוסטה',en:'Passivation AMS ASTM A380 A967 Citric Acid Nitric Copper Sulfate Test',tab:'coatings',sub:'conv2',def:'תקן: AMS 2700 / ASTM A967 · שיטה: חומצת לימון או חומצה חנקתית, בריכוז לפי התקן · בדיקה: נחושת גופרתית, או טבילה במים · מטרה: הסרת ברזל חופשי מפני השטח'},
  {icon:'🎨',cat:'ציפויים',he:'Hot-Dip Galvanizing — אבץ חם HDG',en:'Hot-Dip Galvanizing HDG Salt Spray',tab:'coatings',sub:'spec2',def:'תהליך: טבילה באבץ מותך, כ-450°C · עובי ממוצע מזערי: פלדה מעל 6 mm: 85 μm · 3–6 mm: 70 μm · 1.5–3 mm: 55 μm · מבנה: שכבות סגסוגת ברזל-אבץ, ומעליהן אבץ'},
  {icon:'🎨',cat:'ציפויים',he:'Sherardizing — אבץ יבש Diffusion',en:'Sherardizing Diffusion',tab:'coatings',sub:'spec2',def:'תהליך: חימום באבקת אבץ, והאבץ חודר לפלדה · שימוש: ברגים ומחברים'},
  {icon:'🎨',cat:'ציפויים',he:'Ceramic Thermal Spray / PEO',en:'Ceramic Thermal Spray PEO Plasma Electrolytic Oxidation Al/Mg/Ti Al2O3',tab:'coatings',sub:'spec2',def:'תהליך: חמצון אלקטרוליטי בפלזמה של אלומיניום, מגנזיום או טיטניום · קשיות: HV 1400–1700 על אלומיניום (Keronite) · עובי: שכבה צפופה עד 130 μm'},
  {icon:'🎨',cat:'ציפויים',he:'Laser Cladding — ריתוך לייזר מדויק',en:'Laser Cladding Stellite WC-Co Inconel',tab:'coatings',sub:'spec2',def:'תהליך: לייזר ממיס אבקה ומרתך אותה כשכבה · חומרים: Stellite 6 ו-21, WC, Inconel 625 · שימוש: שסתומים, להבים, חלקי טורבינה'},
  {icon:'🎨',cat:'ציפויים',he:'Thermal Spray Aluminum TSA',en:'Thermal Spray Aluminum TSA Arc Flame NORSOK M-501 AWS C2.23',tab:'coatings',sub:'spec2',def:'תהליך: ריסוס קשת או להבה של אלומיניום על פלדה · עובי: 200 μm במערכת 2A של NORSOK M-501 · שימוש: אסדות, מבנים ימיים, פלדה חמה מעל 120°C'},
  {icon:'🎨',cat:'ציפויים',he:'ENIG — Electroless Ni/Immersion Gold',en:'ENIG Electroless Ni/Immersion Gold Immersion IPC-4552 IPC-7711 PCB Surface Finis',tab:'coatings',sub:'spec2',def:'תהליך: ניקל ללא זרם, ומעליו שכבת זהב דקה בטבילה · תקן: IPC-4552 · שימוש: גימור PCB'},
  {icon:'🎨',cat:'ציפויים',he:'Zinc-Nickel (Zn-Ni) — Cd replacement',en:'Zinc-Nickel Zn-Ni replacement matrix Salt Spray HRC',tab:'coatings',sub:'znni',def:'גם כאן יש סיכון לפריכות מימן: מ-36 HRC אופים אחרי הציפוי לפי המפרט. הרכב: 12–16% Ni · ריסוס מלח: 500–1000+ h עד חלודה אדומה, לפי העובי והפסיבציה · תקן: AMS 2461 (12–16% Ni) / AMS 2417 / ASTM B841 · שימוש: ברגי תעופה, כני נסע,…'},
  {icon:'🎨',cat:'ציפויים',he:'Tin Plating (Sn) — ציפוי פח',en:'Tin Plating Bright Matte FinePitch HASL Hot Air Solder Level SAC305 RoHS',tab:'coatings',sub:'znni',def:'שיטות: מבריק או מט · HASL: בדיל מותך על PCB, למשל SAC305 · שימוש: PCB, אריזות מזון, מגעים'},
  {icon:'🎨',cat:'ציפויים',he:'Rhodium Plating — רודיום',en:'Rhodium Plating',tab:'coatings',sub:'znni',def:'שימוש: תכשיטים, מגעי RF, מראות · עובי: שכבה דקה בלבד'},
  {icon:'🎨',cat:'ציפויים',he:'Palladium / Pd-Ni — ENEPIG',en:'Palladium Pd-Ni ENEPIG EN-Pd Immersion',tab:'coatings',sub:'znni',def:'ENEPIG: ניקל, פלדיום ומעליהם זהב דק · תקן: IPC-4556 · שימוש: PCB, Wire Bonding'},
  {icon:'🎨',cat:'ציפויים',he:'Decorative Chrome — כרום אסתטי',en:'Decorative Chrome III Trivalent RoHS Blue-bright Black Satin',tab:'coatings',sub:'znni',def:'מבנה: כרום דק מאוד על שכבת ניקל · Cr(III): חלופה ל-Cr(VI) בתהליך · שימוש: ידיות, רכב, ברזים'},
  {icon:'🎨',cat:'ציפויים',he:'Cadmium Plate vs Zn-Ni — השוואה',en:'Cadmium Plate Zn-Ni Salt Spray Lubricity Ti/Al with Ti. RoHS',tab:'coatings',sub:'znni',def:'קדמיום מסרטן ומוגבל ב-REACH וב-RoHS. טיטניום: קדמיום אסור על טיטניום ובמגע איתו · פריכות מימן: בשניהם אופים פלדה חזקה אחרי הציפוי · ריסוס מלח: Zn-Ni: 500–1000+ h עד חלודה אדומה · מגמה: Zn-Ni מחליף קדמיום בהדרגה'},
  {icon:'🎨',cat:'ציפויים',he:'MoS2 — Molybdenum Disulfide',en:'MoS2 Molybdenum Disulfide MPa Contact',tab:'coatings',sub:'dfl',def:'חיכוך: נמוך מאוד ביבש. תלוי בעומס, בלחות ובטמפרטורה · שיטות: שפשוף, Bonded או Sputtering · טמפ׳ מרבית: כ-400°C באוויר, עד 1100°C בוואקום'},
  {icon:'🎨',cat:'ציפויים',he:'WS2 — Tungsten Disulfide',en:'WS2 Tungsten Disulfide burnished MoS2',tab:'coatings',sub:'dfl',def:'חיכוך: כ-0.03 בתנאים יבשים · טמפ׳ מרבית: 650°C באוויר · שיטה: אבקה בהתזה, בלי אפייה'},
  {icon:'🎨',cat:'ציפויים',he:'PTFE / Fluoropolymer — ציפוי טפלון',en:'PTFE Fluoropolymer Spray Bake',tab:'coatings',sub:'dfl',def:'שיטה: ריסוס ואפייה · חיכוך: כ-0.04–0.12, לפי העומס והמהירות · טמפ׳ מרבית: 260°C · שימוש: תבניות, בוכנות, ציוד מזון'},
  {icon:'🎨',cat:'ציפויים',he:'MoS2 Bonded SFL — Solid Film Lubricant',en:'MoS2 Bonded SFL Solid Film Lubricant MoS2/graphite/PTFE Resin binder Tmax inorga',tab:'coatings',sub:'dfl',def:'הרכב: MoS2, גרפיט או PTFE עם שרף מקשר · תקן: MIL-PRF-46010 / AS5272 · טמפ׳ מרבית: לפי סוג המקשר בגיליון המוצר · שימוש: ברגים, מסבים, מנגנונים'},
  {icon:'🎨',cat:'ציפויים',he:'BN + Graphite — לובריקנט Tmax גבוה',en:'Graphite Tmax hex Glass forming High-Temp Parting',tab:'coatings',sub:'dfl',def:'BN: עד 850°C באוויר, מבודד חשמל · BN שימוש: תנורים, זכוכית, הפרדה בחום · גרפיט: עד כ-400°C באוויר, צריך לחות · גרפיט שימוש: תבניות יציקה, מגעים'},
  {icon:'🎨',cat:'ציפויים',he:'VCI + Cosmoline — הגנה זמנית',en:'VCI Cosmoline Volatile Corrosion Inhibitor MIL-C-11796',tab:'coatings',sub:'dfl',def:'VCI: אדים שמגינים על המתכת בתוך אריזה סגורה · Cosmoline: שכבת שעווה או שמן עבה · שימוש: חלפים, מנועים, כלי נשק, ייצוא'},
  {icon:'🎨',cat:'ציפויים',he:'Parylene — CVD Conformal Coating',en:'Parylene CVD Conformal Coating Vapor Deposition',tab:'coatings',sub:'conf',def:'שיטה: השקעה מאדים, בלי נוזל · עובי: 0.01–0.05 mm · סוגים: C (נפוץ), N, D, HT (לטמפרטורה גבוהה) · שימוש: PCB, ציוד רפואי, חיישנים'},
  {icon:'🎨',cat:'ציפויים',he:'Acrylic AR — זול ונפוץ',en:'Acrylic IPC-CC-830 Type Tmax',tab:'coatings',sub:'conf',def:'עובי: 0.03–0.13 mm · טמפ׳ מרבית: 125°C · תיקון: קל, בממס'},
  {icon:'🎨',cat:'ציפויים',he:'Silicone SR — Tmax 200°C',en:'Silicone Tmax IPC-CC-830 Type LED',tab:'coatings',sub:'conf',def:'עובי: 0.05–0.21 mm · טמפ׳ מרבית: 200°C · שימוש: תאורת LED, תעופה, רכב'},
  {icon:'🎨',cat:'ציפויים',he:'Urethane UR + Epoxy ER',en:'Urethane Epoxy IPC-CC-830 Type Tmax MIL-I-46058',tab:'coatings',sub:'conf',def:'UR: 0.03–0.13 mm, עד 125°C · ER: 0.03–0.13 mm, עד 150°C'},
  {icon:'🎨',cat:'ציפויים',he:'Fluoropolymer XR — עמיד כימיה',en:'Fluoropolymer PTFE FEP Fluoroethylene Tmax PCB',tab:'coatings',sub:'conf',def:'חומר: פולימרים מופלרים · שימוש: הגנה משמן, ממים מלוחים ומכימיקלים · טמפ׳ מרבית: לפי גיליון המוצר'},
  {icon:'🎨',cat:'ציפויים',he:'Stellite 6 — Co-Cr-W',en:'Stellite Co-Cr-W Co-27 Cr-5 W-1.2 HRC Tmax',tab:'coatings',sub:'hf',def:'הרכב: Co, 28–32% Cr, 4–5% W, 1.0–1.4% C · קשיות: 38–45 HRC אחרי ריתוך · שיטות: TIG, PTA, לייזר, להבה · שימוש: מושבי שסתומים לקיטור ולנפט'},
  {icon:'🎨',cat:'ציפויים',he:'Stellite 12/21 + NiCrBSi',en:'Stellite NiCrBSi HRC Carbides Sour Service H2S Self-Fluxing Flame Fuse',tab:'coatings',sub:'hf',def:'Stellite 12: 42–50 HRC. לבלאי אברזיבי · Stellite 21: 25–35 HRC, מתקשה בעבודה. להלם ולקוויטציה · NiCrBSi: סגסוגת ניקל עם פלקס עצמי: מרססים וממיסים'},
  {icon:'🎨',cat:'ציפויים',he:'WC Overlay + Colmonoy',en:'Overlay Colmonoy GMAW/FCAW/Laser Ni-Cr-B-Si HRC Ni-base Slurry pumps Drill bits',tab:'coatings',sub:'hf',def:'WC Overlay: גרגרי טונגסטן קרביד במטריצת ניקל, בריתוך · Colmonoy: סגסוגות Ni-Cr-B-Si · שימוש: משאבות בוצה, מקדחי קידוח, כרייה, מושבי שסתומים'},
  {icon:'🎨',cat:'ציפויים',he:'Laser Cladding — הדור הבא',en:'Laser Cladding Dilution TIG PTA Stellite NiCrBSi WC-Ni Inconel',tab:'coatings',sub:'hf',def:'תהליך: לייזר רציף ואבקה או חוט · מיהול: נמוך מריתוך ידני, כמו ב-PTA · חומרים: Stellite 6, NiCrBSi, WC-Ni, Inconel'},
  {icon:'🎨',cat:'ציפויים',he:'PTA — Plasma Transferred Arc',en:'PTA Plasma Transferred Arc Hard Facing Dilution TIG Pump shafts',tab:'coatings',sub:'hf',def:'תהליך: קשת פלזמה ואבקה · מיהול: נמוך מריתוך ידני · שימוש: כלי קידוח, שסתומים, צירי משאבות'},
  {icon:'🎨',cat:'ציפויים',he:'Electropolishing — ליטוש חשמלי',en:'Electropolishing H2SO4/H3PO4 ASTM B912 SEMI F19',tab:'coatings',sub:'sf',def:'תהליך: המסה אנודית בחומצה, שמורידה קודם את הפסגות · חספוס: Ra יורד עד 50%, בדרך כלל 25–40% · הסרת חומר: בדרך כלל 8–20 μm · תקן: ASTM B912 / SEMI F19 · חומרים: בעיקר נירוסטה, וגם רוב המתכות האחרות'},
  {icon:'🎨',cat:'ציפויים',he:'ISF — Isotropic Superfinishing',en:'ISF Isotropic Superfinishing Vibratory Chemical Accelerator Lay Fatigue Life',tab:'coatings',sub:'sf',def:'תהליך: ויברציה עם מדיה ונוזל כימי מאיץ · תוצאה: פני שטח חלקים בלי כיוון סימני עיבוד · שימוש: גלגלי שיניים, מסבים'},
  {icon:'🎨',cat:'ציפויים',he:'Shot Peening — ירי כדורים',en:'Shot Peening Almen Strip A/N/C Fatigue Life',tab:'coatings',sub:'sf',def:'עיקרון: כדוריות יוצרות מאמץ לחיצה בפני השטח, ולכן סדק נפתח פחות · חיי עייפות: לפי יצרן שירות: פי 5 עד 10, ולעיתים יותר · גבול Zimmerli: אמפליטודה של 241 MPa עולה ל-398 MPa · בקרה: רצועת אלמן וכיסוי · סדר: הפגת מאמצים, Peening, Presetting · חימום…'},
  {icon:'🎨',cat:'ציפויים',he:'Laser Peening — פיניינג לייזר',en:'Laser Peening YAG Shock Wave Shot AMS',tab:'coatings',sub:'sf',def:'עיקרון: פולס לייזר יוצר גל הלם ומאמצי לחיצה · עומק: פי 4–5 מ-Shot Peening · תקן: AMS 2546 · שימוש: להבי מאוורר וטורבינה, חלקי מבנה'},
  {icon:'🎨',cat:'ציפויים',he:'Burnishing — ליטוש לחץ',en:'Burnishing Carbide Ball/Roller Roller Ball Hydrostatic',tab:'coatings',sub:'sf',def:'תהליך: גלגלת או כדור לוחצים על המשטח · חספוס: Ra 0.2–0.8 μm · שיטות: גלגלת, כדור או כדור הידרוסטטי'},
  {icon:'🎨',cat:'ציפויים',he:'Mass Finishing — גמר כמותי',en:'Mass Finishing Vibratory Media Compound Centrifugal x10 Ceramic Plastic Steel Sh',tab:'coatings',sub:'sf',def:'ויברציה: חלקים, מדיה ותכשיר במיכל רוטט · צנטריפוגלי: מהיר יותר מוויברציה · מדיה: קרמיקה, פלסטיק, פלדה, קלחי תירס · שימוש: הסרת גרדים, החלקה, ליטוש'},
  {icon:'🎨',cat:'ציפויים',he:'Abrasive Blasting — פיצוץ שוחקים',en:'Abrasive Blasting Shot Blast Compressive Grit Surface Profile Grade',tab:'coatings',sub:'sf',def:'Shot: כדורים: ניקוי ומאמצי לחיצה · Grit: גרגר חד: יוצר פרופיל להידבקות · דרגות ניקוי: Sa 2½ ניקוי יסודי מאוד · Sa 3 מתכת נקייה · שימוש: הכנה לצבע ולריסוס תרמי'},
  {icon:'🎨',cat:'ציפויים',he:'Electrochemical Polishing Pulse — PECM',en:'Electrochemical Polishing Pulse PECM Pulsed Machining',tab:'coatings',sub:'sf',def:'תהליך: המסה אלקטרוכימית בפולסים מול אלקטרודה בצורת החלק · שימוש: כלים רפואיים, תבניות, חלקי טורבינה'},
  {icon:'🎨',cat:'ציפויים',he:'Plasma / Ion Nitriding',en:'Plasma Ion Nitriding plasma Diffusion Zone',tab:'coatings',sub:'ion',def:'תהליך: חנקן ומימן בפלזמה, והחנקן חודר לפלדה · קשיות: עד כ-1200 HV, לפי הפלדה · טמפרטורה: 470–580°C בניטרור · תקן: AMS 2759/8'},
  {icon:'🎨',cat:'ציפויים',he:'Ion Implantation — השתלת יונים',en:'Ion Implantation keV',tab:'coatings',sub:'ion',def:'תהליך: יונים מואצים חודרים לשכבה דקה מאוד · יונים: N, C, B, Ti, Cr · שימוש: ציוד רפואי, כלי מדידה, מוליכים למחצה'},
  {icon:'🎨',cat:'ציפויים',he:'Pack Cementation — Aluminizing/Chromizing',en:'Pack Cementation Aluminizing/Chromizing Aluminizing Diffusion NiAl/FeAl Intermet',tab:'coatings',sub:'ion',def:'אלומיניזציה: דיפוזיית אלומיניום: הגנה מחמצון בחום · כרומיזציה: דיפוזיית כרום: עמידות בקורוזיה · שימוש: להבי טורבינה, צינורות תנור'},
  {icon:'🎨',cat:'ציפויים',he:'Laser Hardening — הקשחת לייזר',en:'Laser Hardening CO2/Diode Self-Quench HRC',tab:'coatings',sub:'ion',def:'תהליך: לייזר מחמם מקומית, והחלק הקר מכבה את האזור · קשיות: לפי אחוז הפחמן בפלדה · שימוש: פיקות, מסילות, מדריכי מכונה'},
  {icon:'🎨',cat:'ציפויים',he:'PEO / MAO — Microarc Oxidation',en:'PEO MAO Microarc Oxidation Electric Discharge Plasma Al2O3/TiO2',tab:'coatings',sub:'ion',def:'תהליך: פריקות חשמליות באלקטרוליט הופכות את פני השטח לתחמוצת · קשיות: HV 1400–1700 על אלומיניום (Keronite) · עובי: שכבה צפופה עד 130 μm'},
  {icon:'🎨',cat:'ציפויים',he:'Boronizing — Boron Diffusion',en:'Boronizing Boron Diffusion B4C Fe2B/FeB',tab:'coatings',sub:'ion',def:'תהליך: דיפוזיית בורון ב-700–1000°C, ונוצרים Fe2B ו-FeB · קשיות: 1200–2000 HV · שימוש: משאבות, תבניות, כרייה'},
  {icon:'⌖',cat:'GD&T',he:'Rule #1 — Perfect Form at MMC',en:'Rule Perfect Form MMC Feature Pin LMC',tab:'gdt',sub:'rules',def:'הכלל: ב-MMC החלק חייב להיות בצורה מושלמת · דוגמה: פין ⌀20±0.1. ב-⌀20.1 הוא חייב להיות ישר לגמרי · ב-LMC: ב-⌀19.9 מותרת סטיית צורה עד 0.2 mm · סטייה מותרת: MMC פחות המידה בפועל · ב-ISO: ברירת המחדל הפוכה: עקרון העצמאות, ISO 8015 · איך מבקשים ב-ISO:…'},
  {icon:'⌖',cat:'GD&T',he:'Rule #2 — RFS Default',en:'Rule RFS Default ASME Bonus Position/Runout',tab:'gdt',sub:'rules',def:'הגדרה: ב-ASME 2018: RFS הוא ברירת המחדל · משמעות: סובלנות גיאומטרית קבועה — ללא Bonus · חריג: Position/Runout'},
  {icon:'⌖',cat:'GD&T',he:'ISO vs ASME — הבדלים מרכזיים',en:'ISO ASME Rule Envelope Principle. Default RFS. RFS Angularity Orientation.',tab:'gdt',sub:'rules',def:'Rule #1: ASME: Envelope Principle. ISO: לא! צריך לכתוב Ⓔ · Default: ASME: RFS. ISO: RFS (ISO 2692) · Angulari'},
  {icon:'⌖',cat:'GD&T',he:'Datum Target — נקודות יחוס',en:'Datum Target Point Line',tab:'gdt',sub:'rules',def:'מטרה: כשמשטח לא מספיק מדויק ל-Datum רגיל · Datum Target Point: A1, A2, A3 — נקודות מגע מוגדרות · Target Line:'},
  {icon:'⌖',cat:'GD&T',he:'Worst Case — WC',en:'Worst Case MAX total guarantee',tab:'gdt',sub:'stackup',def:'שיטה: סכום כל הסובלנויות (MAX) · נוסחה: T_total = ΣT_i · יתרון: 100% guarantee — כל חלק יורכב'},
  {icon:'⌖',cat:'GD&T',he:'RSS — Root Sum Square',en:'RSS Root Sum Square total',tab:'gdt',sub:'stackup',def:'נוסחה: T = √(T1² + T2² + … + Tn²) · דוגמה: ארבעה חלקים של ±0.1: Worst Case ±0.4, RSS ±0.2 · הרווח: √n בסובלנויות שוות: פי 2 בארבעה חלקים, פי 3 בתשעה · כמה עובר: 99.73%, אם ההנחות מתקיימות · ההנחות: התפלגות נורמלית, ממורכזת, 3σ בתוך הסובלנות, חלקים…'},
  {icon:'⌖',cat:'GD&T',he:'דוגמה: מחסנית 3 חלקים',en:'',tab:'gdt',sub:'stackup',def:'חלק A: 20.00 ± 0.10 · חלק B: 15.00 ± 0.05 · חלק C: 10.00 ± 0.08'},
  {icon:'⌖',cat:'GD&T',he:'Stack-up Tools',en:'Stack-up Tools Closed Loop Check Vector Software DCS CETOL Sigmetrix OpenVSP',tab:'gdt',sub:'stackup',def:'1D Stack-up: Closed Loop: ΣT = 0 (Check Loop) · 2D Stack-up: Vector Loop בכל כיוון · Software: 3DCS, CETOL, S'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מיקרומטר פנימי — Inside Micrometer / Bore Gauge',en:'Inside Micrometer Bore Gauge Tubular Mic Telescoping',tab:'inspection',sub:'gauges',def:'מיקרומטר פנימי: שתי נקודות מגע, עם מוטות הארכה · Bore Gauge עם שעון: מודד הפרש ממידה שכוונה על טבעת · Telescoping Gauge: מעביר את המידה למיקרומטר חיצוני · שלוש נקודות: מתמרכז לבד בקדח'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'גאוג` Go/NoGo — Limit Gauges',en:'Go/NoGo Limit Gauges Plug Gauge Ring Thread',tab:'inspection',sub:'gauges',def:'Plug Gauge: לחור. צד GO חייב להיכנס · Ring Gauge: לציר. צד GO חייב לעבור · Thread Plug: להברגה פנימית, לרוב 6H · Thread Ring: להברגה חיצונית, לרוב 6g. עקרון Taylor: צד GO בודק את כל הצורה יחד, וצד NO GO בודק מידה אחת בכל פעם.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'גאוג` מיוחדים — Specialty Gauges',en:'Specialty Gauges Feeler Gauge Radius R1-R25mm Thread Pitch ISO/UNC/UNF',tab:'inspection',sub:'gauges',def:'Feeler Gauge: להבים בעובי ידוע, למרווחים · Radius Gauge: קשת ידועה, בודקים אור בין העלה לחלק · Thread Pitch Gauge: זיהוי פסיעת הברגה · Pin Gauge: הפין הגדול שנכנס נותן את הקוטר · Angle Gauge: השוואת זווית'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מד-עומק — Depth Micrometer / Gauge',en:'Depth Micrometer Gauge Mic Vernier Step',tab:'inspection',sub:'gauges',def:'Depth Micrometer: בסיס שטוח ומוט. מהלך של 25 mm לכל מוט, ומחליפים מוטות לעומק גדול · Depth Caliper: מהיר, פחות מדויק · בסיס: חייב לשבת צמוד ונקי על הפנים העליונות'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Sine Bar / Sine Plate — סיניוס',en:'Sine Bar Plate sin arc-seconds',tab:'inspection',sub:'gauges',def:'נוסחה: H = L × sin(θ) · L: המרחק בין הגלילים, לרוב 100 או 200 mm · H: גובה מגדל הבלוקים · דוגמה: 15°, L = 200 mm: H = 51.764 mm · רגישות: ב-15°, טעות של 0.01 mm ב-H היא כ-0.003° · ב-60°: אותה טעות היא כ-0.006°'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Air Gauge — מד אוויר פנאומטי',en:'Air Gauge',tab:'inspection',sub:'gauges',def:'עיקרון: המרווח בין הנחיר לקיר משנה את לחץ האוויר · כיוון: על טבעות אב בשני קצות הטווח · שימוש: קדחים מדויקים בייצור סדרתי. מהיר, ומושפע פחות מהמפעיל'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Optical Flat — שטחון אופטי',en:'Optical Flat Newton Sodium Gauge Block',tab:'inspection',sub:'gauges',def:'λ/20 = 0.03μm פסי אינטרפרנס עקרון: פסי Newton — כל פס = λ/2 ≈ 0.3μm · אור: Sodium D (589nm) — חד-צבעי · שטחיות'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Level מפלס דיוק — Precision Level',en:'Level Precision Spirit mm/m Electronic Autocollimator arc',tab:'inspection',sub:'gauges',def:'מפלס בועית: יישור מכונות ומשטחים · מפלס אלקטרוני: קריאה דיגיטלית והשוואה בין שני מפלסים · אוטוקולימטור: זוויות קטנות מאוד, למסילות ולמשטחים · יחידה: 0.02 mm/m הם כ-4 שניות קשת'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Roundness Tester — מד עגוליות',en:'Roundness Tester Stylus RONt',tab:'inspection',sub:'gauges',def:'עיקרון: החלק או החיישן מסתובבים על ציר מדויק מאוד · RONt: סטיית העגוליות מפסגה לעמק · מסנן: UPR, מספר הגלים לסיבוב · תקן: ISO 12181. תוצאה בלי ציון המסנן ומעגל הייחוס אינה ניתנת להשוואה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Coordinate Rule + מדידת Setup',en:'Coordinate Rule Setup V-Block Magnetic Base Parallel Bars Grade',tab:'inspection',sub:'gauges',def:'V-Block · Magnetic Base V-Block: ייצוב ציר לרוטציה/מדידה · Magnetic Base: הצמדה לפלדה · זרוע גמישה · Parallel'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Bridge CMM — CMM גשר (קבוע)',en:'Bridge CMM MPEE L/333 Touch Probe Renishaw TP20/TP200 Scanning SP25/LSP-X5',tab:'inspection',sub:'cmm',def:'שגיאת אורך: דוגמה: ZEISS CONTURA, מ-1.5 + L/350 µm, ו-L במ״מ · ב-300 mm: 1.5 + 300/350 = 2.4 µm · בדיקת אורך: ISO 10360-2: חמישה אורכים בשבעה מיקומים · בדיקת גשש: ISO 10360-5: כדור ייחוס ב-25 נקודות · טמפרטורה: הערך תקף רק בתחום שהיצרן ציין'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'FAI — First Article Inspection',en:'FAI First Article Inspection AS9102 Rev PPAP',tab:'inspection',sub:'cmm',def:'מהדורה: Rev C, יוני 2023 · FAI מלא: כל דרישה בשרטוט, בחלק מהייצור הראשון · FAI חלקי: רק הדרישות שהשינוי השפיע עליהן, מול FAI קודם תקף · מתי שוב: שינוי בתכן, בתהליך, במקור או במקום הייצור, או הפסקת ייצור של שנתיים · טפסים: 1 פריט, 2 חומרים…'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'GD&T מדידה — Geometric Tolerances',en:'Geometric Tolerances Flatness Least Squares Plane Cylindricity Position Datum',tab:'inspection',sub:'cmm',def:'מישוריות: המרחק הקטן ביותר בין שני מישורים מקבילים שמכילים את המשטח · גליליות: שני גלילים משותפי ציר שמכילים את המשטח · מיקום: 2√(Δx² + Δy²), ביחס ל-Datum · בונוס MMC: רק אם רשום Ⓜ בשרטוט · Runout: Circular לכל חתך, Total לכל המשטח'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Probe Qualification — כיול גשש',en:'Probe Qualification Ruby Sphere Grade Diameter',tab:'inspection',sub:'cmm',def:'מה עושים: מודדים כדור ייחוס מכויל בכל כיוון גשש · מה מקבלים: קוטר גשש יעיל והיסט בין הכיוונים · מתי: אחרי החלפת מוט, התנגשות או שינוי טמפרטורה. חומר הכדור: Ruby לרוב החלקים. Silicon Nitride לסריקת אלומיניום. Zirconia לסריקת ברזל יציקה.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Datum Reference Frame — DRF מסגרת ייחוס',en:'Datum Reference Frame DRF Primary Z/Rx/Ry Secondary X/Rz Tertiary',tab:'inspection',sub:'cmm',def:'3-2-1 Setup Primary/Secondary/Tertiary Primary Datum: מישור (3 נקודות) → מגביל Z/Rx/Ry · Secondary Datum: ציר/'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Temperature Compensation — תיקון טמפרטורה',en:'Temperature Compensation ISO m/m CMM',tab:'inspection',sub:'cmm',def:'טמפרטורת ייחוס: 20°C לפי ISO 1 · פלדה: 11.5 µm למטר לכל מעלה · אלומיניום: כ-23 µm למטר לכל מעלה · תיקון: ΔL = α × ΔT × L. דוגמה: אלומיניום באורך 1 m ב-25°C ארוך ב-115 µm.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'PC-DMIS / Calypso — תכנות CMM',en:'PC-DMIS Calypso CMM CAD Import STEP/IGES Auto Path Eval Position/Flatness',tab:'inspection',sub:'cmm',def:'Offline Programming CAD Import CAD Import: STEP/IGES → ייצוא ממוצרי CAD · Auto Path: מסלול מחט אוטומטי מ-CAD ·'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Scanning Probe — גשש סריקה',en:'Scanning Probe Touch Trigger Analog Surface Form Renishaw REVO Axis',tab:'inspection',sub:'cmm',def:'Touch Trigger: נקודה אחת בכל נגיעה. טוב למידות ולמיקום · סריקה: מגע רציף. טוב לצורה ולמשטחים חופשיים · ראש 5 צירים: הראש נע במקום המכונה, ומקצר תנועות'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'CT Scanning — טומוגרפיה תעשייתית',en:'Scanning VOX size Porosity Detection Wall Thickness',tab:'inspection',sub:'cmm',def:'עיקרון: צילומי X בהרבה זוויות נבנים למודל תלת-ממדי · רואים: נקבוביות, עובי דופן, מכלול סגור · רזולוציה: גודל ה-voxel. גדל עם גודל החלק. חלק עבה או צפוף חוסם קרניים, ולכן נוצרים עיוותים בתמונה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'פרופילומטר — Surface Roughness Tester',en:'Surface Roughness Tester ISO',tab:'inspection',sub:'surface_meas',def:'Ra: ממוצע הסטיות מהקו האמצעי · Rz: גובה מרבי בכל קטע, ממוצע על פני הקטעים · Rt: מהפסגה הגבוהה לעמק הנמוך בכל האורך · רדיוס חוד: 2 µm לרוב, 5 או 10 בחספוס גס'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Ra אופייני לתהליכים',en:'',tab:'inspection',sub:'surface_meas',def:'קידוח: 1.5–5 µm · כרסום: 1–10 µm · חריטה: 0.5–5 µm · השחזה: 0.1–2 µm · Honing: 0.2–0.4 µm · Lapping: 0.10–0.15 µm. הערכים הם Ra. כלי, הזנה וחומר מזיזים אותם לשני הכיוונים.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Non-Contact Surface — ללא מגע',en:'Non-Contact Surface White Light Interferometry Zygo Bruker Focus Variation Alico',tab:'inspection',sub:'surface_meas',def:'White Light Interferometry: פסי התאבכות. למשטחים חלקים מאוד · Confocal: רק נקודה במוקד נקלטת. גם לשיפועים · Focus Variation: חדות התמונה לפי הגובה. לחספוס גס יותר · תקן: ISO 25178'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'N-Grade — ציון גימור',en:'N-Grade',tab:'inspection',sub:'surface_meas',def:'N1: 0.025 µm · N4: 0.2 µm · N6: 0.8 µm · N7: 1.6 µm · N8: 3.2 µm · N10: 12.5 µm · N12: 50 µm. כל דרגה כפולה מקודמתה. הערכים הם Ra.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Waviness vs. Roughness vs. Form',en:'Waviness vs. Roughness Form Flatness Straightness',tab:'inspection',sub:'surface_meas',def:'צורה: גל ארוך: מישוריות, ישרות · גליות: גל בינוני, בין λc ל-λf · חספוס: גל קצר, בין λs ל-λc · λc: מפריד בין חספוס לגליות · λs: 2.5 µm עם λc של 0.8 mm, 8 µm עם 2.5 mm'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Abbott-Firestone — עקומת נשיאה',en:'Abbott-Firestone Core Rpk Rvk',tab:'inspection',sub:'surface_meas',def:'Rk: גובה הליבה, החלק שנושא את העומס · Rpk: פסגות שנשחקות ראשונות · Rvk: עמקים ששומרים שמן · Rmr: אחוז החומר בגובה נתון. בקדח צילינדר רוצים Rpk נמוך ו-Rvk מספיק לשמן. ISO 21920-2 החליף את ISO 13565-2.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Rsk · Rku — צורת פרופיל',en:'Rsk Rku Skewness Kurtosis',tab:'inspection',sub:'surface_meas',def:'Rsk: 0 סימטרי, חיובי: פסגות, שלילי: עמקים · Rku: 3 בהתפלגות נורמלית. מעל 3: פסגות או עמקים חדים. Rsk שלילי מתאים למשטח החלקה: שטח נשיאה רחב עם עמקים לשמן.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Areal 3D — פרמטרים תלת-ממדיים',en:'Areal RMS',tab:'inspection',sub:'surface_meas',def:'Sa: הממוצע, כמו Ra אבל על שטח · Sq: שורש ממוצע הריבועים · Sz: גובה מרבי · Sdr: כמה השטח האמיתי גדול מהשטוח · Sdq: שיפוע ממוצע. Sa ו-Ra אינם אותו מספר. לא מחליפים ביניהם בשרטוט'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Comparison Specimens — דגמי השוואה',en:'Comparison Specimens VDI EDM ISO',tab:'inspection',sub:'surface_meas',def:'לוחיות השוואה: לפי תהליך: חריטה, כרסום, השחזה · VDI 3400: סולם מרקם לארוזיה ולתבניות · שיטה: מעבירים ציפורן על החלק ועל הלוחית. הערכה בלבד. לדרישה בשרטוט מודדים במכשיר'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Surface Finish לפי יישום',en:'Surface Finish Roundness O-ring EN/Chrome',tab:'inspection',sub:'surface_meas',def:'מסבים, אטימה: לרוב Ra 0.8, לפי קטלוג היצרן · אטם לחץ, סיבוב מהיר: Ra 0.4 · משטח כללי: Ra 3.2 · עייפות: פחות חספוס, וסימני עיבוד במקביל לעומס. סימני עיבוד בניצב למאמץ מקצרים את חיי העייפות. הם פועלים כמו חריצים קטנים'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Profile Projector — פרוייקטור פרופיל / Optical Comparator',en:'Profile Projector Optical Comparator',tab:'inspection',sub:'optical',def:'עיקרון: צללית מוגדלת על מסך, מול תבנית או שנתות · הגדלה: לרוב ×10, ×20 או ×50, לפי העדשה · שימוש: פרופיל הברגה, רדיוסים, חלקים דקים. בלי מגע, ורואים את כל הצורה בבת אחת'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Laser Tracker — מעקב לייזר',en:'Laser Tracker SMR Spherically Mounted Retroreflector',tab:'inspection',sub:'optical',def:'עיקרון: קרן אל מחזיר בתוך כדור (SMR). מודדים מרחק ושתי זוויות · שימוש: מטוסים, מתקני הרכבה, יישור מכונות · דיוק: יורד עם המרחק, ולכן כתוב כערך ועוד µm למטר'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Machine Vision / AOI — ראיית מכונה',en:'Machine Vision AOI Automated Optical Inspection PCB/SMD Camera Resolution MPx Te',tab:'inspection',sub:'optical',def:'מצלמה: בודקת נוכחות, מיקום, מידה או פגם · תאורה: מאחור, מלמעלה או בזווית נמוכה. היא קובעת מה רואים · Deep Learning: לפגמים שקשה להגדיר בכלל קבוע. בודקת כל חלק ולא מדגם'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Photogrammetry — פוטוגרמטריה',en:'Photogrammetry',tab:'inspection',sub:'optical',def:'עיקרון: תמונות מכמה כיוונים, וחישוב מיקום הנקודות · סמנים: מדבקות מקודדות על החלק · Scale Bar: מוט באורך מכויל שנותן קנה מידה. המצלמה נעה סביב החלק, והחלק נשאר במקומו'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Laser Interferometer — אינטרפרומטר',en:'Laser Interferometer CNC/CMM Linear/Angular',tab:'inspection',sub:'optical',def:'λ/2 = 316nm כיול מכונות רזולוציה 1nm · דיוק ליניארי ±0.5 ppm (XL-80) · שימוש: כיול CNC/CMM · גזי ציר מקסימלי · Lin'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Autocollimator — אוטוקולימטור',en:'Autocollimator Mirror arc rad CMM',tab:'inspection',sub:'optical',def:'עיקרון: קרן מקבילה חוזרת ממראה. מראה בזווית θ מחזירה ב-2θ · מכשיר חזותי: עד שנייה אחת של קשת, 4.85 µrad · שימוש: ישרות מסילות, ניצבות, מישוריות. מכשירים דיגיטליים עדינים יותר, לפי הדגם.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'רוקוול — Rockwell Hardness (HRC/HRB/HRA)',en:'Rockwell Hardness HRC/HRB/HRA HRC scale Diamond Brale HRB HRA',tab:'inspection',sub:'hardness',def:'HRC: חרוט יהלום, 150 kgf, לפלדה מוקשית · HRB: כדור 1/16 אינץ׳, 100 kgf, לחומר רך · HRA: חרוט יהלום, 60 kgf, לקרביד ולשכבה דקה · HR15N, 30N, 45N: עומס קטן, לשכבה דקה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ויקרס — Vickers Hardness (HV)',en:'Vickers Hardness Diamond Pyramid HV0.001-HV100 HV0.01-HV1 Case',tab:'inspection',sub:'hardness',def:'ISO 6507 דיוק גבוה מדחס: Diamond Pyramid 136° · עומסים: HV0.001-HV100 (1g עד 100kg) · מיקרו ויקרס: HV0.01-HV1'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ברינל — Brinell Hardness (HBW)',en:'Brinell Hardness HBW Carbide',tab:'inspection',sub:'hardness',def:'מדחס: כדור קרביד, 1, 2.5, 5 או 10 mm · עומס: 1 עד 3000 kgf, לפי הכדור והחומר · נוסחה: HBW = 2F / (πD(D − √(D² − d²))) · יחידות: F ב-kgf, D ו-d ב-mm · גודל הרושם: d בין 0.24 ל-0.6 מקוטר הכדור · זמן העמסה: 10–15 שניות · עובי מינימלי: 8 פעמים עומק…'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Leeb / UCI — קשיות נייד',en:'Leeb UCI Rebound return/v impact Ultrasonic Vickers',tab:'inspection',sub:'hardness',def:'Leeb: HL = 1000 × מהירות חזרה / מהירות פגיעה · UCI: שינוי תדר של מוט עם יהלום Vickers · תקנים: ISO 16859 ו-ASTM A956. לחלק גדול שאי אפשר להביא למעבדה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Shore A/D — קשיות גומי/פלסטיק',en:'Shore A/D IRHD International Rubber Hardness Degrees',tab:'inspection',sub:'hardness',def:'Shore A: גומי ואלסטומרים · Shore D: פלסטיק קשיח · תקנים: ISO 868 לפלסטיק, ISO 48-4 לגומי. החומר ממשיך לשקוע תחת המחט. קוראים בזמן שהתקן קובע ורושמים אותו'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Knoop Hardness — קשיות קנופ',en:'Knoop Hardness Rhombic HK0.01 HK1',tab:'inspection',sub:'hardness',def:'HK מדחס מוארך מדחס: פירמידה Rhombic · 7.11:1 יחס אלכסונות · יתרון: ↓עומק → ↑מיקרו-אזורים · קרמיקה · עומסים: HK'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Case Depth — עומק שכבה מוקשת',en:'Case Depth ECD Effective HRC Case/Core TCD Total Core Mounting Polishing Profile',tab:'inspection',sub:'hardness',def:'CHD: העומק שבו הקשיות יורדת ל-550 HV, אחרי צמנטציה · שיטה: חתך, ליטוש וסדרת מדידות Vickers מהפנים פנימה · עומק כולל: עד שהקשיות או המבנה זהים לליבה · תקן: ISO 18203. הוא החליף את ISO 2639'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'הכנת דגים — Metallographic Sample Prep',en:'Metallographic Sample Prep Abrasive Saw Wire EDM Mounting Bakelite Epoxy Grindin',tab:'inspection',sub:'hardness',def:'1. חיתוך: דיסק אברזיבי עם קירור, בלי לחמם · 2. טבילה: שרף חם או קר · 3. השחזה: ניירות מהגס לעדין · 4. ליטוש: משחת יהלום ואז תרחיף עדין · 5. צריבה: Nital לפלדה, Keller לאלומיניום'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Nanoindentation — ננו קשיות',en:'Nanoindentation Oliver-Pharr',tab:'inspection',sub:'hardness',def:'עיקרון: מודדים כוח ועומק לאורך כל העמסה ופריקה · Oliver-Pharr: קשיות ומודול אלסטיות מעקומת הפריקה · תקן: ISO 14577 · שימוש: DLC, PVD, CVD. חדירה עמוקה מדי מודדת גם את המצע ולא רק את הציפוי'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'VT — בדיקה חזותית / Visual Testing',en:'Visual Testing Direct lux Remote RVI Borescope Camera Drone Weld Gauge Fillet Ma',tab:'inspection',sub:'ndt_methods',def:'ישירה: עין קרובה למשטח, עם תאורה מספקת · מרחוק: בורסקופ, מצלמה או רחפן · עזרים: מד ריתוך, זכוכית מגדלת, מראה · תקן לריתוך: ISO 17637. זולה, ומגלה הרבה פגמים לפני בדיקה יקרה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'UT — אולטרסוניק / Ultrasonic Testing',en:'Ultrasonic Testing Pulse-Echo MHz TOFD Time Flight Diffraction PAUT Phased Array',tab:'inspection',sub:'ndt_methods',def:'Pulse-Echo: הד חוזר מפגם או מהדופן האחורית · TOFD: הקצוות של הפגם מפזרים גל, ומהם מחשבים גובה · PAUT: הרבה אלמנטים, תמונת חתך · EMAT: בלי נוזל צימוד, גם במשטח חם · תקנים: ISO 17640 לריתוך, סדרת ISO 16810 לכללי'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'RT — רדיוגרפיה / Radiographic Testing',en:'Radiographic Testing X-Ray Ray Ir-192 Co-60',tab:'inspection',sub:'ndt_methods',def:'X-Ray: מכבים וזה נפסק. המתח נבחר לפי העובי · Ir-192: מקור גמא נייד לעובי בינוני · Co-60: אנרגיה גבוהה, לעובי גדול · DR ו-CR: גלאי דיגיטלי במקום סרט · תקן: ISO 17636, כולל טבלת עובי לכל מקור'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ET — זרמי מערבולת / Eddy Current',en:'Eddy Current Hz-10MHz Skin Depth',tab:'inspection',sub:'ndt_methods',def:'עיקרון: סליל יוצר זרמי מערבולת, ופגם משנה את העכבה · עומק חדירה: δ = 503 × √(ρ / (µr × f)), במטרים · משמעות: העומק שבו הזרם יורד ל-37% מהזרם בפני השטח · אלומיניום, 10 kHz: כ-0.8 mm · אלומיניום, 100 kHz: כ-0.26 mm · שימוש: סדקי עייפות, עובי ציפוי,…'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'LT — בדיקת דליפות / Leak Testing',en:'Leak Testing Helium mbar L/s Pressure Decay Bubble Test MIL-STD-202 Method',tab:'inspection',sub:'ndt_methods',def:'הליום: ספקטרומטר מסות, הרגיש מכולם · ירידת לחץ: סוגרים ומודדים ירידה. טמפרטורה משפיעה · בועות: טבילה או סבון, מראה את המקום · תא ואקום: לתפרי ריתוך, עם סבון · תקן: ISO 20485 לגז עוקב'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Thermography — תרמוגרפיה',en:'Thermography Passive IRT Active Lock-in/Flash NETD',tab:'inspection',sub:'ndt_methods',def:'פסיבית: חום של המערכת עצמה: חשמל, בידוד, דליפה · אקטיבית: מחממים בהבזק ועוקבים אחרי ההתקררות · מרוכבים: מגלה הפרדת שכבות, חללים ומים · תקן: ASTM E2582 להבזק במרוכבים'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ASNT / EN ISO 9712 — רמות הסמכה',en:'ASNT ISO Level III',tab:'inspection',sub:'ndt_methods',def:'רמה 1: מבצע לפי הוראה כתובה, תחת פיקוח · רמה 2: מכייל, מבצע, מפרש ומדווח לפי תקן · רמה 3: קובע שיטה, מאשר נהלים ואחראי לתחום · ISO 9712: הסמכה מגוף חיצוני. החליף את EN 473 · SNT-TC-1A: המלצה אמריקאית, המעסיק מסמיך · NAS 410: תעופה, המעסיק מסמיך'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'PAUT — Phased Array UT',en:'PAUT Phased Array S-Scan Sectorial E-Scan Linear',tab:'inspection',sub:'ndt_methods',def:'עיקרון: השהיות בין אלמנטים מטות וממקדות את הקרן · S-Scan: סריקת זוויות, תמונת מניפה · E-Scan: סריקה לאורך המערך בזווית קבועה · ייחוס: קדח צדדי, תחתית שטוחה או חריץ'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'AUT — Automated Ultrasonic',en:'AUT Automated Ultrasonic Zone Method Speed mm/ vs. Manual',tab:'inspection',sub:'ndt_methods',def:'שימוש: תפרי צנרת ארוכים, ריתוכים חוזרים · Zone Method: מחלקים את העובי לאזורים, וקרן ממוקדת לכל אזור · שילוב: TOFD עם PAUT מכסה פנים ופני שטח. קצב ומיקום קבועים, ולכן תוצאה חוזרת'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'POD — Probability of Detection',en:'POD Probability Detection a90/95 Hit/Miss',tab:'inspection',sub:'ndt_methods',def:'א90/95 תקף לתעופה POD: הסתברות לגילוי פגם בגודל נתון · a90/95: גודל פגם → POD 90% ב-95% ביטחון · Hit/Miss: 60-'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'MFL — Magnetic Flux Leakage',en:'MFL Magnetic Flux Leakage ILI Pig In-Line Inspection',tab:'inspection',sub:'ndt_methods',def:'עיקרון: ממגנטים את הדופן. איבוד חומר גורם לשטף לדלוף החוצה · Pig: מכשיר שנע בתוך הצינור עם הזרימה · שימוש: צנרת, רצפת מיכלים, כבלי פלדה. סורק מהר שטח גדול'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'AE — Acoustic Emission',en:'Acoustic Emission Triangulation',tab:'inspection',sub:'ndt_methods',def:'עיקרון: סדק שגדל פולט גל, וחיישנים קולטים אותו · מיקום: לפי הפרש זמני ההגעה בין כמה חיישנים · שימוש: מבחן לחץ, מיכלים, גשרים. מפקח על מבנה שלם בזמן אמת'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Cp / Cpk — כשירות תהליך',en:'Cpk USL-LSL min USL- LSL',tab:'inspection',sub:'spc',def:'Cp: (USL − LSL) / 6σ, רוחב בלבד · Cpk: הקטן מבין (USL − µ) ו-(µ − LSL), חלקי 3σ · Pp ו-Ppk: אותה נוסחה, עם σ של כל הנתונים · 1.33: מינימום מקובל לתהליך קיים · 1.50: מינימום מקובל לתהליך חדש'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'כללי Nelson — 8 הכללים',en:'Nelson rules Western Electric UCL/LCL',tab:'inspection',sub:'spc',def:'Special Cause כלל 1: נקודה מחוץ ל-3σ (UCL/LCL) · כלל 2: 9 נקודות רצופות מאותו צד מ-CL · כלל 3: 6 נקודות עולות/'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Six Sigma — שש סיגמא',en:'Six Sigma Define CTQ Project Charter Measure Baseline MSA Gage Analyze Root Caus',tab:'inspection',sub:'spc',def:'Define: הבעיה, הלקוח והיעד · Measure: מצב קיים ובדיקת מערכת המדידה · Analyze: סיבות שורש · Improve: פתרון וניסוי · Control: שמירה על השיפור, SPC. ברמת 6σ: Cp = 2.0. אחרי הזזה של 1.5σ נשאר Cpk = 1.5, וזה 3.4 פגמים למיליון.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Normality Test — בדיקת נורמליות',en:'Normality Test Anderson-Darling Shapiro-Wilk Histogram visual check',tab:'inspection',sub:'spc',def:'Anderson-Darling Shapiro-Wilk Anderson-Darling: p 0.05 → נורמלי (לא דחה H0) · Shapiro-Wilk: n 50 — עדיף לדגימו'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Fishbone / Ishikawa — דיאגרמת עצם דג',en:'Fishbone Ishikawa Machine Method Material',tab:'inspection',sub:'spc',def:'Root Cause 6M Machine: מכונה · תחזוקה · כיול · Method: שיטה · תהליך · הוראות עבודה · Material: חומר · ספק · גר'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Pareto Analysis — ניתוח פארטו 80/20',en:'Pareto Analysis',tab:'inspection',sub:'spc',def:'80% בעיות = 20% סיבות עקרון: מיון לפי תדירות/עלות/חומרה · תרשים: עמודות + קו מצטבר 80% · שימוש: תעדוף פעולות ת'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'DOE — Design of Experiments',en:'DOE Design Experiments Full Factorial Fractional Taguchi L9/L18 Robust',tab:'inspection',sub:'spc',def:'Full/Fractional Factorial Full Factorial: 2ᵏ — כל שילובי הגורמים · Fractional: 2ᵏ⁻ᵖ — חיסכון בניסויים · Taguch'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Hypothesis Testing — בדיקת השערות',en:'Hypothesis Testing t-Test F-Test ANOVA Chi-Square Attribute Contingency Table',tab:'inspection',sub:'spc',def:'p-value H0 / H1 t-Test (ממוצעים): לפני/אחרי שיפור · 2 קבוצות · F-Test / ANOVA: 3+ ממוצעים · מספר גורמים · Chi-'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'DPMO · Yield · RTY',en:'DPMO Yield RTY Defects Per Million Opportunities FPY First Pass',tab:'inspection',sub:'spc',def:'First Pass Yield Rolled Throughput DPMO: Defects Per Million Opportunities · FPY: First Pass Yield = טובים ראש'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Gage R&R — מהו?',en:'Gage Repeatability Reproducibility',tab:'inspection',sub:'gagerr',def:'AIAG MSA 4th %GR&R 10% Repeatability: אותו מדידה × אותו מכשיר × אותו מפעיל · Reproducibility: אותו חלק × אותו'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'תכנון מחקר R&R',en:'',tab:'inspection',sub:'gagerr',def:'חלקים: לרוב 10, מכל טווח הייצור ולא רק טובים · מפעילים: 2–3, מאלה שמודדים בפועל · חזרות: 2–3, בסדר אקראי ובלי לראות תוצאה קודמת · סך המדידות: 10 × 3 × 2 = 60 · ndc: 5 לפחות · שיטה: ANOVA, שמראה גם השפעה הדדית בין מפעיל לחלק'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Bias · Linearity · Stability',en:'Bias Linearity Stability',tab:'inspection',sub:'gagerr',def:'MSA מלא Bias הטיה: הפרש בין מדידה לערך אמת · Linearity: שינוי Bias לאורך טווח המדידה · Stability: שינוי Bias ל'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Type 1 Study — כשירות כלי ראשונית',en:'Type Study Cgk',tab:'inspection',sub:'gagerr',def:'Cg / Cgk לפני R&R מה זה: 50 מדידות חוזרות × 1 מפעיל × 1 חלק · Cg: Cg = 0.2 × T / (6 × σ_g) · Cgk: כמו Cg אבל כ'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Attribute Agreement Analysis — AAA',en:'Attribute Agreement Analysis AAA Go/NoGo Welding Kappa kappa קאפה הסכמה בין בודקים',tab:'inspection',sub:'gagerr',def:'שימוש: בדיקה חזותית, Go/NoGo, בדיקת ריתוך · חלקים: 30–50: שליש טובים, שליש פסולים, שליש גבוליים · בודקים: 3, עם 2–3 חזרות, בסדר אקראי ובלי זיהוי החלק · Kappa: 0.75 ומעלה הוא טוב, ורצוי 0.90 · הסכמה עם הייחוס: 90% ומעלה · פספוס: 2% או פחות מהפסולים…'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מחשבון R&R — ניתוח ANOVA',en:'ANOVA total parts repeatability reproducibility',tab:'inspection',sub:'gagerr',def:'Variance Components σ²_total: σ²_parts + σ²_repeatability + σ²_reproducibility · %EV: %EV = 100 × σ_repeatabil'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Resolution & Discrimination',en:'Resolution Discrimination Tolerance NDC ndc parts grr',tab:'inspection',sub:'gagerr',def:'כלל 1:10 NDC ≥ 5 כלל הזהב: Resolution ≤ Tolerance / 10 · NDC: ndc = 1.41 × (σ_parts / σ_grr) · NDC ≥ 5: כלי מס'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Bias Study — הטיה שיטתית',en:'Bias Study measured Reference Value t-Test',tab:'inspection',sub:'gagerr',def:'ההפרש בין ממוצע המדידות לערך הייחוס. הגבול נקבע בדרישת הלקוח או בנוהל'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Linearity Study — לינאריות',en:'Linearity Study Bias reference Slope Process Variation',tab:'inspection',sub:'gagerr',def:'שינוי ההטיה לאורך טווח המדידה: 5 חלקי ייחוס, 12 מדידות כל אחד'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Letter Code + Sample Size',en:'Letter Code Sample Size',tab:'inspection',sub:'sampling',def:'ISO 2859-1 Table N 2-8 → Code A: n=2 · N 9-15 → Code B: n=3 · N 51-90 → Code E: n=13'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Switching Rules — כללי מעבר',en:'Switching Rules Normal Tightened Reduced',tab:'inspection',sub:'sampling',def:'רגיל להדוק: 2 מנות נדחו מתוך 5 רצופות או פחות · הדוק לרגיל: 5 מנות ברצף התקבלו · רגיל למופחת: רצף מנות טובות, תהליך יציב ואישור האחראי · מופחת לרגיל: מנה אחת נדחתה או שהייצור לא סדיר'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Variables Sampling — ISO 3951',en:'Variables Sampling ISO Attribute AQL MIL-STD-414',tab:'inspection',sub:'sampling',def:'עיקרון: מחשבים ממוצע ופיזור מהמדידות, ומשווים לגבול · יתרון: מדגם קטן יותר לאותה הגנה · שיטות: s כשהפיזור לא ידוע, σ כשהוא ידוע · תקן: ISO 3951. המקביל האמריקאי ANSI/ASQ Z1.9'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Zero Acceptance (c=0)',en:'Zero Acceptance ANSI/ASQ Z1.4 AQL Tightened',tab:'inspection',sub:'sampling',def:'עיקרון: פגום אחד במדגם, והמנה נדחית · גודל המדגם: לרוב קטן מתוכנית Z1.4 מקבילה · מקור הטבלה: Squeglia, על בסיס MIL-STD-105. גם מנה עם מעט פגומים יכולה לעבור: אפס במדגם אינו אפס במנה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Skip-Lot — מדגם מתוך אצוות',en:'Skip-Lot ANSI/ASQ',tab:'inspection',sub:'sampling',def:'עיקרון: בודקים רק חלק מהמנות · כניסה: רצף מנות נקיות ותהליך יציב, לפי התקן · יציאה: מנה שנכשלת מחזירה לבדיקה רגילה · תקן: ISO 2859-1:2026. בארה״ב ANSI/ASQ S1'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'OC Curve — עקומת ביצועי תוכנית',en:'Curve accept vs. lot defect rate reject AQL LTPD',tab:'inspection',sub:'sampling',def:'Producer/Consumer Risk OC Curve: P(accept) vs. lot defect rate · α (סיכון יצרן): P(reject AQL lot) = 0.05 (5%)'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ISO/IEC 17025 — כיול מעבדות',en:'ISO/IEC Traceability BIPM/NIST/NMI ISRAC',tab:'inspection',sub:'calibration',def:'אקרדיטציה ILAC מטרה: כשירות מעבדת כיול/בדיקה · Traceability: שרשרת ל-SI (BIPM/NIST/NMI) · ישראל: ISRAC — רשות ה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'תדירות כיול — Calibration Intervals',en:'Calibration Intervals',tab:'inspection',sub:'calibration',def:'מתחילים: המלצת היצרן או ניסיון במכשיר דומה · מאריכים: אם המכשיר חוזר שוב ושוב בתוך התחום · מקצרים: אם נמצא מחוץ לתחום, או בשימוש כבד · מיד: אחרי נפילה, תיקון או תוצאה חשודה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ניהול כיול — Calibration Management',en:'Calibration Management Out Cal Asset management Reminder History',tab:'inspection',sub:'calibration',def:'תגית: מספר כלי, תאריך כיול ותאריך הבא · לא כשיר: מפרידים ומסמנים מיד · רישום: היסטוריה, תעודות וסטיות · אחסון: נקי, יבש, בלי רעידות · טמפרטורת הייחוס: 20°C, לפי ISO 1 · אחרי נפילה: לא משתמשים עד לבדיקה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'GUM — מדריך לאי-ודאות',en:'GUM Guide Uncertainty Measurement Type',tab:'inspection',sub:'calibration',def:'ISO/IEC Guide 98-3 BIPM GUM: Guide to Uncertainty in Measurement · Type A: סטטיסטית — מדידות חוזרות (σ/√n) · T'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Uncertainty Budget — תקציב אי-ודאות',en:'Uncertainty Budget calibration Type repeatability resolution',tab:'inspection',sub:'calibration',def:'כיול: U מהתעודה, חלקי k · חזרתיות: s / √n · רזולוציה: חצי רזולוציה חלקי √3 · טמפרטורה: α × ΔT × L חלקי √3 · שילוב: שורש סכום הריבועים, כפול k = 2. השוואה לסובלנות: TUR של 4:1 פירושו ש-U קטן משמינית מהרוחב הכולל T, או מרבע מהערך שאחרי ה-±.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Calibration Hierarchy — היררכיית כיול',en:'Calibration Hierarchy BIPM Paris NMI NIST/NPL/PTB/NMLI Accredited Lab ISO ILAC m',tab:'inspection',sub:'calibration',def:'BIPM, מכון לאומי (NIST, NPL, PTB, בישראל INPL), מעבדה מוסמכת, אב פנימי וכלי עבודה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'TUR — Test Uncertainty Ratio',en:'TUR Test Uncertainty Ratio Tolerance calibration',tab:'inspection',sub:'calibration',def:'נוסחה: הרוחב הכולל של הסובלנות חלקי 2U · Z540.3: הדרישה העיקרית: סיכון קבלה שגויה עד 2% · 4:1: רק כשאי אפשר לחשב את הסיכון · Guard Banding: מצמצמים את גבול הקבלה כשהיחס נמוך'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'IQC — Incoming Quality Control',en:'IQC Incoming Quality Control COC Mill Cert Spec Heat Number AQL sampling',tab:'inspection',sub:'incoming',def:'תכנית בדיקה COC · Report שלב 1: תיעוד: COC · Mill Cert · PO · Spec · שלב 2: זיהוי: חומר · גרד · Heat Number ·'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'PPAP — תעשיית הרכב',en:'PPAP Level Part Submission Warrant PSW',tab:'inspection',sub:'incoming',def:'AIAG 4th Edition Level 1-5 Level 1: Part Submission Warrant בלבד · Level 2: PSW + דגימות + תיעוד מוגבל · Level'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Mill Certificate — תעודת חומר',en:'Mill Certificate Type',tab:'inspection',sub:'incoming',def:'2.1: הצהרת התאמה להזמנה, בלי תוצאות · 2.2: תוצאות מבדיקה לא ייחודית למשלוח · 3.1: תוצאות מהמנה שסופקה. מאושר על ידי נציג היצרן שאינו תלוי בייצור · 3.2: כמו 3.1, ועוד אישור של גורם חיצוני או נציג הקונה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Non-Conformance — אי-התאמה',en:'Non-Conformance NCR Report Disposition Use-As-Is Rework Scrap Return CAR Correct',tab:'inspection',sub:'incoming',def:'NCR MRB · CAR NCR: Non-Conformance Report — תיעוד · Disposition: Use-As-Is / Rework / Scrap / Return · CAR: Co'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ASL / AVL — רשימת ספקים מאושרים',en:'ASL AVL Approved Supplier List Vendor FAI',tab:'inspection',sub:'incoming',def:'Approved Supplier List ASL: Approved Supplier List — ספקים מאושרים · AVL: Approved Vendor List — ספקי חומרים ·'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Dock-to-Stock — DTS',en:'Dock-to-Stock DTS Cpk ISO COC Random Audit',tab:'inspection',sub:'incoming',def:'עיקרון: הסחורה עוברת ישר למלאי, על בסיס COC ונתוני הספק · כניסה: היסטוריה נקייה וביקורת, לפי הנוהל שלכם · ביקורת: בדיקת מדגם מדי פעם · יציאה: ממצא מחזיר לבדיקת קבלה'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'COC — Certificate of Conformance',en:'COC Certificate Conformance P/N Revision Quantity Heat/Lot No. Spec AMS/MIL/EN Q',tab:'inspection',sub:'incoming',def:'בדיקת תקינות חובה לתעופה מה לבדוק: P/N · Revision · Quantity · Heat/Lot No. · Spec: ציטוט תקנים ספציפיים (AMS/'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'SCAR — Supplier Corrective Action',en:'SCAR Supplier Corrective Action D1-D3 Containment D4-D5 Root Cause D6-D7',tab:'inspection',sub:'incoming',def:'D1–D3: צוות, תיאור הבעיה ובלימה מיידית · D4–D5: סיבת שורש ובחירת פתרון · D6–D7: יישום, אימות ומניעת חזרה · D8: סגירה והוקרה לצוות. לוח הזמנים נקבע בדרישות הלקוח. בלימה נדרשת לרוב מיד.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Supplier Rating — דירוג ספקים',en:'Supplier Rating OTD On-Time Delivery Quality PPM Parts Per Million SCAR Response',tab:'inspection',sub:'incoming',def:'A/B/C/D KPI ספק OTD: On-Time Delivery % · משקל 30% · Quality PPM: Parts Per Million פגומים · משקל 40% · SCAR R'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ISO 9001:2026 — הבסיס',en:'ISO Context Leadership Planning',tab:'inspection',sub:'qstandards',def:'מהדורה: ISO 9001:2026 פורסם ב-16.9.2026 והחליף את 2015 · מעבר: שלוש שנים. תעודות 2015 בתוקף עד 30.9.2029 · מה נשאר: גישת תהליך, PDCA וחשיבה מבוססת סיכון · מה התחזק: תפקיד ההנהלה וניהול שינויים · 4–10: הקשר, מנהיגות, תכנון, תמיכה, תפעול, הערכה, שיפור'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'ISO 13485 — מכשור רפואי',en:'ISO Design Control DHF DMR DHR Risk Management Sterility',tab:'inspection',sub:'qstandards',def:'התקן: ISO 13485:2016 · ארה״ב: מ-2.2.2026 תקנת FDA (QMSR, 21 CFR 820) מפנה ישירות ל-ISO 13485 · אירופה: MDR 2017/745 · סיכונים: ISO 14971 · עיקור: ISO 11135 באתילן אוקסיד, ISO 11137 בקרינה · עקיבות: UDI'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'APQP — Advanced Product Quality Planning',en:'APQP Advanced Product Quality Planning Phase Plan Define VOC CTQ Targets Design ',tab:'inspection',sub:'qstandards',def:'1: תכנון והגדרה · 2: תכן המוצר, DFMEA · 3: תכן התהליך, PFMEA ו-Control Plan · 4: אימות, PPAP · 5: משוב ושיפור. APQP 3rd Edition ו-Control Plan 1st Edition מ-1.3.2024 החליפו את הספר המשותף הקודם'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'FMEA — Failure Mode & Effects Analysis',en:'FMEA Failure Mode Effects Analysis DFMEA Design PFMEA Process RPN Severity Occur',tab:'inspection',sub:'qstandards',def:'DFMEA · PFMEA RPN · AP DFMEA: Design FMEA — פגמי עיצוב · PFMEA: Process FMEA — פגמי ייצור · RPN (ישן): Severit'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Control Plan — תכנית בקרה',en:'Control Plan P/N Rev Customer PFMEA Link Characteristic Spec Method Size Freq SP',tab:'inspection',sub:'qstandards',def:'שלבים: אב-טיפוס, טרום-סדרה, סדרה · עמודות: תכונה, מפרט, שיטה, מדגם, תדירות · בקרה: SPC, מד עובר, בדיקה חזותית · תגובה: מה עושים בחריגה ומי מחליט. מעדכנים בכל שינוי ב-PFMEA או בתהליך. המדריך העצמאי של AIAG הוא ממרץ 2024.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'5 Why — 5 למה',en:'Why',tab:'inspection',sub:'qstandards',def:'Toyota Method Root Cause Why 1: מדוע קרה הבעיה? · Why 2: מדוע Why 1 קרה? · Why 3-5: המשך עד לסיבת שורש אמיתית'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Risk Management — ניהול סיכונים',en:'Risk Management Severity Probability Matrix High/Med/Low ALARP Low Reasonably Pr',tab:'inspection',sub:'qstandards',def:'ISO 31000 ISO 14971 (רפואה) Risk = S × P: Severity × Probability · Risk Matrix: 3×3 או 5×5 · High/Med/Low · AL'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Audit — ביקורת איכות',en:'Audit Party Internal Supplier ISO/AS9100',tab:'inspection',sub:'qstandards',def:'1st/2nd/3rd Party ISO 19011 1st Party: ביקורת פנימית — Internal Audit · 2nd Party: לקוח מבקר ספק — Supplier Au'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מחשבון Cpk — כשירות תהליך',en:'Cpk',tab:'inspection',sub:'calc_qc',def:''},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מחשבון Gage R&R מהיר',en:'Gage',tab:'inspection',sub:'calc_qc',def:''},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מחשבון TUR — Test Uncertainty Ratio',en:'TUR Test Uncertainty Ratio',tab:'inspection',sub:'calc_qc',def:''},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מחשבון DPMO ורמת סיגמא',en:'DPMO',tab:'inspection',sub:'calc_qc',def:''},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מחשבון Sine Bar — זווית מדויקת',en:'Sine Bar',tab:'inspection',sub:'calc_qc',def:''},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔄 מחרטה CNC 2-ציר — Turning Center',en:'CNC Turning Center RPM',tab:'mfgtech',sub:'machining',def:'חלקים עגולים, גם בהזנת מוט אוטומטית. צירים: X לקוטר, Z לאורך · סבולת בגמר: IT7–IT8. ב-Ø40, IT7 הוא 0.025 mm · Ra: לרוב 0.5–5 μm · דוגמה: Haas ST-20: 4,000 rpm, 12 תחנות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔄 מחרטה CNC Y+C+Live Tools+Sub-Spindle',en:'CNC Live Tools Sub-Spindle',tab:'mfgtech',sub:'machining',def:'חלק שלם בהידוק אחד. ציר C: מסובב את הספינדל לזווית מדויקת · ציר Y: כרסום וקידוח מחוץ למרכז · ספינדל שני: תופס את החלק וגומר את הצד השני'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔄 VTL — Vertical Turning Lathe',en:'VTL Vertical Turning Lathe ton',tab:'mfgtech',sub:'machining',def:'טבעות, גלגלים וחלקי טורבינה גדולים. עיקרון: השולחן אופקי והחלק מונח עליו · דוגמה: Pietro Carnaghi AP: שולחן 6–10 m'},
  {icon:'🏭',cat:'טכנולוגיות',he:'⚙️ VMC 3-ציר — Vertical Machining Center',en:'VMC Vertical Machining Center Spindle RPM',tab:'mfgtech',sub:'machining',def:'גמיש: כיסים, קונטורים, קדחים. סבולת: גמר IT7–IT8, חספוס IT11–IT13 · Ra: לרוב 1–10 μm, אפשר 0.2 μm · הזנה לשן: 0.05–0.5 mm · מחליף כלים: Haas VF-2: 20 כלים בקרוסלה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'⚙️ VMC 5-ציר — 5-Axis Simultaneous',en:'VMC Axis Simultaneous Rotary',tab:'mfgtech',sub:'machining',def:'חמישה צדדים בהידוק אחד, וכלי קצר וקשיח. 3+2: מטים את החלק, ואז חותכים בשלושה צירים · סימולטני: כל הצירים נעים יחד · RTCP: הבקר שומר על קצה הכלי במקום כשהצירים מסתובבים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'⚙️ HMC — Horizontal Machining Center',en:'HMC Horizontal Machining Center Pallet',tab:'mfgtech',sub:'machining',def:'פלטה אחת נחתכת ואחרת נטענת. דוגמה: Haas EC-630: 7,500 rpm, 51 כלים · החלפת פלטה: 17.5 s ב-Okuma MA-8000H · ציר B: מסובב את החלק לארבעה צדדים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔄⚙️ Mill-Turn / Multitasking',en:'Mill-Turn Multitasking Milling Mazak Integrex DMG CTX INDEX',tab:'mfgtech',sub:'machining',def:'חלק מורכב בלי להעביר בין מכונות. עיקרון: ראש כרסום על ציר B מול ספינדל של מחרטה · דוגמה: DMG MORI CTX beta 450 TC: קוטר עד 500 mm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🪡 Swiss-Type / Sliding Headstock',en:'Swiss-Type Sliding Headstock',tab:'mfgtech',sub:'machining',def:'החלק לא מתכופף, גם כשהוא ארוך ודק. עיקרון: המוט נע בתוך תותב מוביל, והכלי חותך צמוד אליו · שימוש: ברגים רפואיים, פינים, שעונים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔩 Multi-Spindle Screw Machine',en:'Multi-Spindle Screw Machine',tab:'mfgtech',sub:'machining',def:'חלק גמור בכל אינדקס של התוף. עיקרון: כמה מוטות עובדים יחד, כל תחנה עושה פעולה אחת · דוגמה: INDEX MS52-6: 6 צירים, מוט עד 52 mm, 5,000 rpm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔑 Broaching — ברוצ`ינג',en:'Broaching',tab:'mfgtech',sub:'machining',def:'כלי עם שיניים שגדלות בהדרגה חותך חריץ מפתח, שגם או פרופיל פנימי במעבר אחד. כלי יקר, ולכן לכמויות.'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🎯 Jig Boring',en:'Jig Boring CMM Fixtures',tab:'mfgtech',sub:'machining',def:'בורינג במכונה מדויקת במיוחד, לקדחים במיקום מדויק בתבניות, במתקנים ובכלי בקרה.'},
  {icon:'🏭',cat:'טכנולוגיות',he:'⬇️ Boring Mill — HBM/VBM',en:'Boring Mill HBM/VBM',tab:'mfgtech',sub:'machining',def:'מכונת בורינג וכרסום לחלקים גדולים וכבדים, אופקית (HBM) או אנכית (VBM). בתי תמסורת, גנרטורים וחלקי אוניות.'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔴 Fiber Laser — פח',en:'Fiber Laser',tab:'mfgtech',sub:'cutting',def:'פלדה: עד 30 mm ב-12 kW, עד 40 mm ב-24 kW · נירוסטה: עד 40 mm ב-12 kW · נחושת: עד 16 mm ב-12 kW · Ra: 3.2–6.3 μm · אזור מושפע חום: 0.025–0.075 mm · אורך גל: כ-1.07 μm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔴 Fiber Laser 3D — חיתוך צינורות',en:'Fiber Laser',tab:'mfgtech',sub:'cutting',def:'חורים, שקעים וקצוות בזווית במכונה אחת. חתכים: עגול, מרובע, אובלי ופרופילים · ראש: ראש מוטה לחיתוך בזווית · שימוש: מסגרות, מבנים, רכב, ריהוט'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🟠 CO2 Laser',en:'CO2 Laser',tab:'mfgtech',sub:'cutting',def:'קצה שקוף ומבריק באקריליק. אורך גל: 10.6 μm · עומק חיתוך: עד 25 mm, תלוי בחומר · Ra: 3.2–6.3 μm · חומרים: אקריליק, עץ, קרטון, מתכת'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🟠 UV Laser — לייזר UV',en:'Laser',tab:'mfgtech',sub:'cutting',def:'מעט מאוד חום באזור החיתוך. אורך גל: 355 nm · שימוש: PCB, פולימרים, זכוכית, תצוגות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'💧 Abrasive Waterjet',en:'Abrasive Waterjet Garnet mesh MPa m/s',tab:'mfgtech',sub:'cutting',def:'חול גרנט נשאב לתוך סילון המים וחותך. לחץ: עד כ-600 MPa (87,000 psi) · עובי: עד 305 mm. לרוב עד 75 mm · דיוק: בממוצע ±0.08 mm, לפי היצרן · חומרים: מתכת, מרוכבים, אבן, קרמיקה, זכוכית'},
  {icon:'🏭',cat:'טכנולוגיות',he:'💧 5-Axis Waterjet',en:'Axis Waterjet Taper Compensation Flow OMAX Bystronic',tab:'mfgtech',sub:'cutting',def:'קצה ישר גם בחומר עבה. עיקרון: הראש נוטה ומקזז את השיפוע של הסילון · שימוש: קצה ניצב, פאזות וחיתוך בזווית'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔶 Plasma CNC',en:'Plasma CNC Air/H35/ArH',tab:'mfgtech',sub:'cutting',def:'מהיר בלוחות עבים, ומכונה זולה מלייזר. עובי: 0.75–200 mm. לרוב 5–25 mm · מיקום חור: ±0.8 mm בעובי 5–35 mm · שיפוע הקצה: 2–7°, בתהליך מבוקר 1–2° · Ra: 1.6–3.2 μm · אזור מושפע חום: עד 5 mm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔶 HD Plasma — High Definition',en:'Plasma High Definition Hypertherm XPR300 Lincoln Tomahawk',tab:'mfgtech',sub:'cutting',def:'קצה ניצב וחד יותר מפלזמה רגילה. דיוק: ±0.25–0.38 mm בתהליך מבוקר היטב · עובי: עד 80 mm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔥 Oxyfuel — גז-חמצן',en:'Oxyfuel',tab:'mfgtech',sub:'cutting',def:'זול, נייד, וכמה מבערים עובדים במקביל. עובי: 10–300 mm · דיוק: ±1.6–3.2 mm · מהירות: 620 mm/min בעובי 10 mm, 250 mm/min בעובי 100 mm · חמצן: טוהר מעל 99.5%'},
  {icon:'🏭',cat:'טכנולוגיות',he:'⬜ Guillotine / Shearing',en:'Guillotine Shearing',tab:'mfgtech',sub:'cutting',def:'מהיר וזול, ללא חום. עיקרון: סכין עליונה יורדת מול סכין תחתונה · שימוש: רצועות ופלטות ישרות מפח'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔪 Band/Cold Saw',en:'Band/Cold Saw Cold',tab:'mfgtech',sub:'cutting',def:'מתאים לחתכים גדולים. Ra: 3.2–25 μm · מסור דיסק קר: קצה נקי וניצב, השבב לוקח את החום · שימוש: חיתוך מוטות לאורך'},
  {icon:'🏭',cat:'טכנולוגיות',he:'📐 Press Brake CNC Hydraulic',en:'Press Brake CNC Hydraulic ton',tab:'mfgtech',sub:'bending',def:'Air Bending: פחות כוח, חזרה קפיצית גדולה יותר · Bottoming: הפח נלחץ לתבנית, פחות חזרה · Coining: כוח גבוה פי כמה, כמעט ללא חזרה · דיוק זווית: כ-0.3° עם מדידת זווית בזמן הכיפוף'},
  {icon:'🏭',cat:'טכנולוגיות',he:'📐 Press Brake Servo-Electric',en:'Press Brake Servo-Electric mm/s',tab:'mfgtech',sub:'bending',def:'צורך חשמל בעיקר בזמן תנועה, ושקט. עיקרון: מנועי סרוו במקום משאבה הידראולית · שימוש: פחים קטנים ודקים, סדרות מהירות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔄 Panel Bender — אוטומטי',en:'Panel Bender Salvagnini Prima Power',tab:'mfgtech',sub:'bending',def:'מתאים ללוחות גדולים עם הרבה כיפופים. עיקרון: הפח מוחזק שטוח ולהבים מכופפים את השוליים · שימוש: דלתות, ארונות חשמל, פאנלים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔄 4-Roll Bending',en:'Roll Bending Pre-bending',tab:'mfgtech',sub:'bending',def:'מהיר יותר, ומתאים לבקרת CNC. עיקרון: שני גלילים אוחזים את הלוח ושני גלילי צד מכופפים · יתרון: כיפוף מקדים לשני הקצוות בהזנה אחת'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🔄 3-Roll Bending',en:'Roll Bending',tab:'mfgtech',sub:'bending',def:'עיקרון: הלוח עובר בין שלושה גלילים ומקבל רדיוס · שימוש: גלילים, חצאי גליל, מיכלים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🪈 CNC Rotary Draw Bending',en:'CNC Rotary Draw Bending Mandrel',tab:'mfgtech',sub:'bending',def:'יחס דופן: קוטר חיצוני חלקי עובי הדופן · יחס 15–70: Mandrel עם כדורים, ולרוב גם Wiper · יחס מעל 70: Mandrel לדופן דקה · כלים: תבנית כיפוף, מהדק, תבנית לחץ, Wiper, Mandrel'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🪈 Push Bending',en:'Push Bending',tab:'mfgtech',sub:'bending',def:'רדיוסים שונים באותו כלי. עיקרון: הצינור נדחף דרך גלילים שקובעים את הרדיוס · שימוש: מעקות, רהיטים, ספירלות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🏺 Deep Drawing',en:'Deep Drawing Ratio blank/D punch',tab:'mfgtech',sub:'bending',def:'משיכה ראשונה: הקטנת קוטר עד 48%, כלומר יחס משיכה עד כ-1.9 · מתי זו משיכה עמוקה: עומק שווה לקוטר או גדול ממנו · מחזיק הדיסק: מונע קמטים · חומרים: פלדה רכה, אלומיניום, פליז, נירוסטה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'🌀 Metal Spinning — ספינינג',en:'Metal Spinning Mandrel Roller',tab:'mfgtech',sub:'bending',def:'מתאים לכמויות קטנות ולחלקים גדולים. עובי: 0.25–9 mm. נירוסטה עד 3 mm · דיוק: עד ±0.125 mm · קוטר דיסק: לרוב 1.2–1.5 m, עד 2.5 m'},
  {icon:'🏭',cat:'טכנולוגיות',he:'📏 Roll Forming — גלגול פרופיל רציף',en:'Roll Forming m/min Stands',tab:'mfgtech',sub:'bending',def:'פרופיל ארוך וקבוע בקצב גבוה. מהירות קו: 9–180 m/min · תחנות: 6–24 · פרופילים: U, C, Z ופרופילים מורכבים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'💧 Hydroforming — הידרופורמינג',en:'Hydroforming MPa AHSS Sheet Tube',tab:'mfgtech',sub:'bending',def:'צורה מורכבת בחלק אחד, בלי ריתוך. צינורות: לדוגמה 28–250 MPa · פחים: עד 200 MPa, עובי 0.1–16 mm · שימוש: מסגרות רכב, חלקי מבנה, אופניים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'CNC Turret Punch — ניקוב טורט',en:'CNC Turret Punch',tab:'mfgtech',sub:'punching',def:'מתאים לסדרות קטנות ובינוניות, בלי תבנית ייעודית. עיקרון: מגדל כלים מסתובב, והפח זז מתחת לפטיש · פעולות: ניקוב, Nibbling, הטבעה ותריסים · מרווח: 5–10% מהעובי לצד'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Multi-Tool Turret — Forming Tools',en:'Multi-Tool Turret Forming Tools Louvers Knocking Lance Emboss Countersink Operat',tab:'mfgtech',sub:'punching',def:'ניקוב ועיצוב באותה הידוק. כלים: תריסים, צלעות, שקיעות לבורג, הבלטות · יתרון: חוסך פעולה נפרדת במכבש'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Fine Blanking Press — ניקוב עדין',en:'Fine Blanking Press',tab:'mfgtech',sub:'punching',def:'שלושה כוחות: גזירה, V-Ring ולחץ נגדי. דיוק: ±0.008–0.05 mm · Ra של הקצה: יורד עד 2.0 μm · מרווח: כ-0.5% מהעובי, מול 5–10% בגזירה רגילה · V-Ring: ננעץ סביב הקו ומונע זרימה הצידה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Transfer Die Stamping',en:'Transfer Die Stamping Structural Parts Mechanical Fingers Robot',tab:'mfgtech',sub:'punching',def:'החלק מופרד מהרצועה בתחילת התהליך, ובתבנית מתקדמת הוא מחובר עד הסוף. תחנות: עד 10 · כדאיות: מעל 50,000 חלקים בשנה · העברה: אצבעות מכניות מעבירות את החלק'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Servo Press — מכבש סרוו',en:'Servo Press Stroke',tab:'mfgtech',sub:'punching',def:'מאט לפני המגע, ולכן פחות רעש ובלאי. עיקרון: מנוע סרוו קובע מהירות ועצירה בכל נקודה במהלך · שימוש: פלדות חזקות, משיכה, עיצוב עדין'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Laser+Punch Combo — שילוב',en:'Laser Punch Combo setting TRUMPF TruMatic Amada EML/EMK',tab:'mfgtech',sub:'punching',def:'בלי העברה בין מכונות. ניקוב: חורים חוזרים ועיצוב · לייזר: קווי מתאר ופתחים לא סטנדרטיים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Impact Extrusion — שחול הלם',en:'Impact Extrusion',tab:'mfgtech',sub:'punching',def:'גוף דק דופן במכה אחת. חומרים: אלומיניום, בדיל, עופרת · שימוש: שפופרות, גופי תרסיס, מיכלים · תהליך: מכה אחת מהירה מזרימה את החומר סביב האגרוף'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Blanking / Piercing — גזירה וניקוב',en:'Blanking Piercing Clearance',tab:'mfgtech',sub:'punching',def:'Blanking: מה שנגזר הוא החלק · Piercing: מה שנגזר הוא פסולת, והחור נשאר · מרווח: 5–10% מהעובי לצד'},
  {icon:'🏭',cat:'טכנולוגיות',he:'HPDC — High Pressure Die Casting',en:'HPDC High Pressure Die Casting',tab:'mfgtech',sub:'casting',def:'לחץ הזרקה: 7–207 MPa בתא קר · סבולת: CT4–CT6 (ISO 8062) · Ra: 0.8–3.2 μm · משקל מרבי: אבץ 34 kg, אלומיניום 30 kg, מגנזיום 20 kg · תא קר: אלומיניום · תא חם: אבץ ומגנזיום'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Investment Casting — Lost Wax',en:'Investment Casting Lost Wax Inconel Tool Steel',tab:'mfgtech',sub:'casting',def:'סבולת: CT5–CT7 (ISO 8062) · ב-100 מ״מ: ברזליות ±0.9 mm, לא ברזליות ±0.4 mm · Ra: אלומיניום 0.8–2.6 μm, נירוסטה 2.3–3.2 μm · דופן מינימלית: 0.75–1.5 mm · משקל: לרוב עד 5 kg, אפשר עד 100 kg · כמות: מ-50 חלקים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Gravity Die Casting',en:'Gravity Die Casting',tab:'mfgtech',sub:'casting',def:'פחות נקבוביות מיציקת לחץ. סבולת: CT7–CT9 (ISO 8062) · Ra: 1.6–3.2 μm · כמות: מ-500 יציקות · שימוש: ראשי צילינדר, גופי משאבות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Lost Foam / EPC',en:'Lost Foam EPC EPS',tab:'mfgtech',sub:'casting',def:'צורות מורכבות בלי ליבות. תהליך: דגם קצף טמון בחול, והמתכת מאדה אותו · יתרון: בלי שיפוע חליצה ובלי קו חלוקה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Squeeze Casting',en:'Squeeze Casting MPa',tab:'mfgtech',sub:'casting',def:'מבנה צפוף וחוזק קרוב לחישול. לחץ: 30–110 MPa · סבולת: 0.2 mm לכל 100 mm · Ra: 0.4–3.2 μm · דופן: 3–50 mm · קצב: 5–30 יציקות בשעה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Hot Forging — חישול חם',en:'Hot Forging Inconel',tab:'mfgtech',sub:'forging',def:'פלדה: 760–1200°C · אלומיניום: 310–450°C · טיטניום: 825–900°C · סגסוגות ניקל: 750–1125°C · סבולת: +1.5 / −0.5 mm בחלק פלדה של 0.5–1 kg · Ra: 6.3–12.5 μm · שיפוע: 2–5°'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Cold Forging — חישול קר',en:'Cold Forging',tab:'mfgtech',sub:'forging',def:'סבולת קוטר: 0.1–0.2 mm · סבולת אורך: 0.6–3 mm · Ra: 0.25–1.5 μm · חוזק מתיחה: עולה ב-30–120% · קצב: 600–1800 חלקים בשעה · כמות: מ-30,000 בשנה לחלק קטן'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Direct Extrusion',en:'Direct Extrusion Die H13 HRC m/min',tab:'mfgtech',sub:'forging',def:'אלומיניום: 400–500°C · פליז: 650°C · פלדה: 1100–1250°C · מהירות: אלומיניום טהור 70 m/min, סגסוגת מוקשית 1 m/min · סבולת: 0.16 mm ב-⌀10, 0.60 mm ב-⌀300 (מתכת רכה)'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Ring Rolling — גלגול טבעת',en:'Ring Rolling Inconel Crown Gears',tab:'mfgtech',sub:'forging',def:'הגרגרים זורמים בהיקף, ופחות פסולת מעיבוד מגוש. קוטר חיצוני: לרוב 250–1200 mm · גובה: 75–800 mm · דופן: 20–120 mm · שימוש: מסבים, אוגנים, גלגלי שיניים, מנועי סילון'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Net-Shape Forging',en:'Net-Shape Forging Isothermal Die',tab:'mfgtech',sub:'forging',def:'עיקרון: התבנית חמה כמעט כמו החלק, והלחיצה איטית · עומס בטיטניום: 80–120 MPa, מול 500–1200 MPa בחישול רגיל · סבולת עובי: ±0.75 mm באלומיניום · Ra: 3.2 μm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Hot Rolling — גלגול חם',en:'Hot Rolling Coil I/H/U',tab:'mfgtech',sub:'rolling',def:'הקטנת חתך גדולה בכוח נמוך יחסית. פלדה: מחוממת עד כ-1300°C · מוצרים: סלילים, לוחות, מוטות, קורות · קליפה (Mill scale): FeO ברובה, ומעליה Fe3O4 ו-Fe2O3'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Hot Strip Mill',en:'Hot Strip Mill m/s',tab:'mfgtech',sub:'rolling',def:'ייצור רציף בכמויות גדולות מאוד. עיקרון: שורת מעמדים מגלגלת לוח לרצועה ארוכה · מוצר: סליל פלדה מגולגל חם'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Cold Rolling — גלגול קר',en:'Cold Rolling Work Hardening',tab:'mfgtech',sub:'rolling',def:'מתאים לגופי רכב ולמוצרי חשמל. תוצאה: עובי מדויק, פני שטח חלקים, חוזק גבוה יותר · לפני: הסרת קליפה בחומצה · אחרי: ריכוך, אם צריך לעצב את הפח'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Sendzimir Mill',en:'Sendzimir Mill Foil',tab:'mfgtech',sub:'rolling',def:'גלילי עבודה דקים נתמכים בגלילים גדולים, ולכן אינם מתכופפים. עובי: ברצועה של 100 mm, עד פחות מ-2.5 μm · רוחב: עד 2 m · מהירות: מעל 1000 m/min'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Knurling — רקטוש (Knurling)',en:'Knurling',tab:'mfgtech',sub:'rolling',def:'מהיר, על המחרטה. תהליך: גלגלת קשה מטביעה דוגמה בהיקף · שימוש: ידיות, ברגי יד, פינים נגד סיבוב'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Roll Forming — גלגול פרופיל',en:'Roll Forming m/min Stands Hat Stud Omega',tab:'mfgtech',sub:'rolling',def:'פרופיל ארוך וקבוע בקצב גבוה. מהירות קו: 9–180 m/min · תחנות: 6–24 · פרופילים: U, C, Z ופרופילים מורכבים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Cylindrical Grinding — OD/ID/Centerless',en:'Cylindrical Grinding OD/ID/Centerless',tab:'mfgtech',sub:'grinding',def:'קוטר חיצוני: ±0.0065 mm בייצור, ±0.0025 mm מדויק · חור: ±0.0065 mm בייצור, ±0.00125 mm מדויק · Centerless: ±0.0025 mm בייצור, ±0.00065 mm מדויק · Ra: לרוב 0.1–2 μm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Gear Grinding',en:'Gear Grinding DIN AGMA Q10-Q12 Profile Generating Klingelnberg',tab:'mfgtech',sub:'grinding',def:'מתקן את העיוות של טיפול החום. Profile: גלגל בצורת החריץ, שן אחרי שן · Generating: גלגל לולייני שמתגלגל עם גלגל השיניים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'CBN / Diamond Grinding',en:'CBN Diamond Grinding HRC CFRP G-Ratio Al2O3',tab:'mfgtech',sub:'grinding',def:'הגלגל נשחק לאט ושומר על צורה. CBN: לפלדה מוקשית · יהלום: לקרביד, קרמיקה ומרוכבים. לא לפלדה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Lapping — לפינג',en:'Lapping Al2O3/Diamond',tab:'mfgtech',sub:'grinding',def:'אבקה שוחקת בין החלק לפלטה, בתנועה שמשתנה כל הזמן. גליליות: 0.0015 mm בחורים · עגוליות: 0.0004 mm · Ra: 0.10–0.15 μm בחורים, תחום 0.025–0.8 μm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Superfinishing / Burnishing',en:'Superfinishing Burnishing',tab:'mfgtech',sub:'grinding',def:'Burnishing לוחץ את הפסגות ולא מסיר חומר, ומשאיר מאמצי לחיצה. Superfinish: Ra 0.05–0.2 μm · Burnishing: Ra 0.2–0.8 μm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Orbital EDM — תנועה מסלולית',en:'Orbital EDM',tab:'mfgtech',sub:'edm',def:'אלקטרודה אחת לחספוס ולגמר. עיקרון: האלקטרודה נעה במעגל קטן בתוך החלל · יתרון: שטיפה טובה יותר ושחיקה אחידה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'WEDM Skim Cuts — גמר WEDM',en:'WEDM Skim Cuts Rough Semi',tab:'mfgtech',sub:'edm',def:'משפר גם ישרות של הדופן. עיקרון: מעברים נוספים באנרגיה נמוכה על אותו מסלול · תוצאה: פני שטח חלקים יותר ושכבת התכה דקה יותר'},
  {icon:'🏭',cat:'טכנולוגיות',he:'ECM — Electrochemical Machining',en:'ECM Electrochemical Machining NaCl NaNO3',tab:'mfgtech',sub:'edm',def:'בלי שכבת התכה, בלי מאמצים ובלי שחיקת כלי. דיוק: ±0.1 mm בחלל מעוגל, ±0.025 mm בחיתוך חזיתי · Ra: לרוב 0.4–0.8 μm, אפשר 0.1 μm · מתח: 5–30 V · עיקרון: המתכת מתמוססת לתוך אלקטרוליט'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Fast Hole EDM — חורים מהירים',en:'Fast Hole EDM mm/min W/Cu-W',tab:'mfgtech',sub:'edm',def:'מהיר בחומר קשה, גם בזווית. אלקטרודה: צינורית מסתובבת שדיאלקטריק זורם בתוכה · שימוש: חור התחלה ל-WEDM, חורי קירור בלהבים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'עיקרון 3-2-1 — Locating Principle',en:'Locating Principle',tab:'mfgtech',sub:'jigs',def:'קודם מאתרים ואז מהדקים. ההידוק דוחף אל נקודות האיתור. מישור ראשון: 3 נקודות: Z וסיבוב סביב X ו-Y · מישור שני: 2 נקודות: Y וסיבוב סביב Z · מישור שלישי: נקודה אחת: X'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Locating Pins — פינים לאיתור',en:'Locating Pins Round Pin Diamond Over-Constraint HRC',tab:'mfgtech',sub:'jigs',def:'השילוב מאתר שני חורים בלי אילוץ יתר. פין עגול: קובע X ו-Y · פין מעוין: קובע רק את הסיבוב'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Machining Fixture — מתקן עיבוד',en:'Machining Fixture A36 Repeatability',tab:'mfgtech',sub:'jigs',def:'חזרתיות ופחות טעויות. תפקיד: אותו מיקום לכל חלק, בלי למדוד מחדש · חומר: פלדה, ברזל יציקה או אלומיניום'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Drill Jig — ייג קידוח',en:'Drill Jig Bush HRC Plate Box Angle Leaf Layout',tab:'mfgtech',sub:'jigs',def:'קידוח במקום הנכון בלי סימון. תותב: פלדה מוקשית, כ-61 HRC · סוגים: Plate, Box, Angle, Leaf'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Hydraulic Fixture — הידראולי',en:'Hydraulic Fixture bar',tab:'mfgtech',sub:'jigs',def:'לא תלוי במפעיל. יתרון: כל המהדקים נסגרים יחד ובאותו כוח · שימוש: סדרות גדולות ועומסי חיתוך גבוהים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Pneumatic Fixture — פנאומטי',en:'Pneumatic Fixture bar',tab:'mfgtech',sub:'jigs',def:'יתרון: מהיר, נקי וזול · שימוש: הרכבה, קידוח וחיתוך קל'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Electropermanent Magnetic Fixture',en:'Electropermanent Magnetic Fixture Permanent Electro kgf/cm',tab:'mfgtech',sub:'jigs',def:'אחיזה אחידה בלי מהדקים בדרך. כוח: לדוגמה 145 kN בפלטה של 600×400 mm · הפסקת חשמל: האחיזה נשמרת. חשמל דרוש רק להפעלה ולשחרור'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Vacuum Fixture — מתקן ואקום',en:'Vacuum Fixture bar CFRP PCB תפיסת ואקום vacuum chuck',tab:'mfgtech',sub:'jigs',def:'כוח מרבי: כ-10 N לסמ״ר, הלחץ האטמוספרי · בפועל: פחות, בגלל הוואקום בפועל ודליפות · דוגמה: פלטה 200×200 mm בוואקום של 0.8 bar: 3,200 N · כוח צידי: רק החיכוך מחזיק. במקדם 0.2 נשארים 640 N · שימוש: פח דק, פלסטיק, מרוכבים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Modular Fixture — בלוקים מודולריים',en:'Modular Fixture Bluco Schunk Grid Renishaw CMM Item T-Slot Plates Blocks Pins Cl',tab:'mfgtech',sub:'jigs',def:'מרכיבים, מפרקים ומשתמשים שוב. רכיבים: פלטת חורים, בלוקים, פינים ומהדקים · שימוש: אב טיפוס וסדרות קטנות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Zero-Point System — Erowa / System 3R',en:'Zero-Point System Erowa EDM CMM CNC Datum Sandvik Hirschmann',tab:'mfgtech',sub:'jigs',def:'מכינים מתקן מחוץ למכונה ומחליפים בלי כיוון. חזרתיות: פחות מ-0.005 mm · כוח משיכה: 8–28 kN למודול · שחרור: אוויר של 6 bar. הנעילה בקפיץ'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Pallet System — מערכת פלטות',en:'Pallet System HMC Changer FMS Robotic Loading Zero-Point',tab:'mfgtech',sub:'jigs',def:'עיקרון: פלטה אחת עובדת ואחרת נטענת בחוץ · שימוש: מכונות אופקיות וקווים אוטומטיים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Welding Fixture — מתקן ריתוך',en:'Welding Fixture A36/SS304 Back-step tacking Symmetric welding Cleco Toggle Magne',tab:'mfgtech',sub:'jigs',def:'פחות עיוות וחזרתיות בין חלקים. תפקיד: מחזיק את החלקים במקום עד שהריתוך מתקרר · סדר ריתוך: סימטרי, או Back-step'},
  {icon:'🏭',cat:'טכנולוגיות',he:'CMM Fixture — מתקן מדידה',en:'CMM Fixture Carbon Fiber Datum Zero-Point EDM/CNC',tab:'mfgtech',sub:'jigs',def:'תפקיד: מחזיק את החלק לפי הייחוסים, בלי לעוות אותו · יתרון: גישה לגשוש מכל הצדדים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'FDM — Fused Deposition Modeling',en:'FDM Fused Deposition Modeling',tab:'mfgtech',sub:'am3d',def:'הדרך הזולה לאב טיפוס. דיוק: ±0.5%, לפחות ±0.5 mm. תעשייתי ±0.3% · עובי שכבה: 0.1–0.3 mm · פרט מינימלי: 2 mm · חומרים: PLA, ABS, PETG, TPU, ניילון, PEEK, Ultem'},
  {icon:'🏭',cat:'טכנולוגיות',he:'חומרי FDM — נתונים מכניים',en:'FDM PLA MPa Tmax ABS PETG',tab:'mfgtech',sub:'am3d',def:'Ultem 9085, לאורך: 77 MPa · Ultem 9085, בין שכבות: 59 MPa · Ultem 9085, חום: HDT 173°C, דירוג V-0 · PLA: קל להדפסה, נחלש בחום נמוך · ABS / PETG: חלקים פונקציונליים · TPU: גמיש'},
  {icon:'🏭',cat:'טכנולוגיות',he:'SLA — Stereolithography',en:'SLA Stereolithography',tab:'mfgtech',sub:'am3d',def:'פרטים עדינים, דגמים ורפואת שיניים. דיוק: ±0.3%, לפחות ±0.3 mm. תעשייתי ±0.2%, לפחות ±0.13 mm · עובי שכבה: 0.05–0.1 mm · פרט מינימלי: 0.2 mm · אחרי ההדפסה: שטיפה והקשיה באור UV'},
  {icon:'🏭',cat:'טכנולוגיות',he:'DLP + MSLA — Digital Light Processing',en:'DLP MSLA Digital Light Processing LCD Masked Elegoo Anycubic',tab:'mfgtech',sub:'am3d',def:'הזמן תלוי בגובה ולא במספר החלקים. DLP: מקרן מקשה שכבה שלמה · MSLA: מסך LCD מסתיר את מה שלא מקשים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Resins — חומרי SLA/DLP',en:'Resins SLA/DLP Standard MPa Tough ABS-like Flexible',tab:'mfgtech',sub:'am3d',def:'ערכי החוזק והחום שונים בין יצרנים. לוקחים אותם מגיליון הנתונים. רגיל: שביר, לדגמים · Tough: עמיד בנפילה, למתקנים · Flexible: אטמים וידיות · High-temp: תבניות וחום · Castable: נשרף נקי, ליציקה בדונג נעלם'},
  {icon:'🏭',cat:'טכנולוגיות',he:'SLS — Selective Laser Sintering',en:'SLS Selective Laser Sintering PA12 PA11 TPU PA12-GF Alumide',tab:'mfgtech',sub:'am3d',def:'חלקים נעים ומורכבים בהדפסה אחת. דיוק: ±0.3%, לפחות ±0.3 mm · עיקרון: לייזר מאחה אבקה, והאבקה שמסביב תומכת'},
  {icon:'🏭',cat:'טכנולוגיות',he:'MJF — HP Multi Jet Fusion',en:'MJF Multi Jet Fusion SLS',tab:'mfgtech',sub:'am3d',def:'חוזק כמעט זהה בכל הכיוונים. דיוק: ±0.3%, לפחות ±0.3 mm · עובי שכבה: 0.08 mm · פרט מינימלי: 0.5 mm · עיקרון: נוזל מודפס סופג חום ומאחה את האבקה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'SLS/MJF — חומרים',en:'SLS/MJF PA12 MPa GPa Tmax PA11 Bio PA12-GF',tab:'mfgtech',sub:'am3d',def:'PA12 הוא הבחירה הרגילה לחלק שימושי. PA12 (SLS): 48 MPa, התארכות 18%, 42 MPa בציר Z · PA12 (MJF): 48 MPa, התארכות 20%, 48 MPa גם בציר Z · PA11: 52 MPa, התארכות 30%'},
  {icon:'🏭',cat:'טכנולוגיות',he:'DMLS/SLM — Metal Laser Powder Bed',en:'DMLS/SLM Metal Laser Powder Bed Grinding',tab:'mfgtech',sub:'am3d',def:'דיוק: כ-±0.05 mm בחלקים אופייניים (טיטניום) · עובי שכבה: 0.03 mm לדוגמה · Ra: 9–12 μm מההדפסה, 5–9 μm אחרי Peening · דופן מינימלית: 0.3–0.4 mm · סביבה: ארגון או חנקן'},
  {icon:'🏭',cat:'טכנולוגיות',he:'חומרי DMLS/SLM',en:'DMLS/SLM Ti-6Al-4V MPa Rp0 H900 HRC',tab:'mfgtech',sub:'am3d',def:'התכונות תלויות במכונה, בכיוון ובטיפול החום. לוקחים אותן מגיליון הנתונים של היצרן. Ti-6Al-4V: Rm 1055 MPa, Rp0.2 945 MPa, A 13% · טיפול חום: 800°C, שעתיים בארגון · אחרות: 316L, 17-4PH, Inconel 625 ו-718, AlSi10Mg'},
  {icon:'🏭',cat:'טכנולוגיות',he:'EBM — Electron Beam Melting',en:'EBM Electron Beam Melting Torr SLM',tab:'mfgtech',sub:'am3d',def:'המיטה החמה מקטינה מאוד מאמצים שיוריים. עיקרון: קרן אלקטרונים מתיכה אבקה בוואקום חם · שימוש: שתלי טיטניום וחלקי תעופה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'DED — Directed Energy Deposition',en:'DED Directed Energy Deposition',tab:'mfgtech',sub:'am3d',def:'תיקון להבים והוספת חומר לחלק קיים. עיקרון: אבקה או חוט ניתכים בלייזר על החלק · קצב: 1–2 kg/h'},
  {icon:'🏭',cat:'טכנולוגיות',he:'WAAM — Wire Arc Additive Manufacturing',en:'WAAM Wire Arc Additive Manufacturing MIG/TIG kg/h DMLS',tab:'mfgtech',sub:'am3d',def:'חוט ריתוך זול מאבקה. קצב: 5–10 kg/h · ציוד: רובוט ומקור ריתוך · חומרים: פלדה, טיטניום, אלומיניום'},
  {icon:'🏭',cat:'טכנולוגיות',he:'PolyJet / MJP — Multi-Material Jetting',en:'PolyJet MJP Multi-Material Jetting Inkjet Resin',tab:'mfgtech',sub:'am3d',def:'פני שטח חלקים מאוד. עיקרון: טיפות שרף מוקשות באור UV · שימוש: דגמים בצבע, חלק קשיח וגמיש יחד'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Continuous Fiber Reinforced — Markforged',en:'Continuous Fiber Reinforced Markforged FDM Nylon Matrix MPa GPa',tab:'mfgtech',sub:'am3d',def:'הערכים נמדדו בדוגמה שכל הסיבים בה בכיוון אחד. בחלק אמיתי החוזק נמוך יותר. פחמן: 800 MPa, 60 GPa לאורך הסיב · Kevlar: 610 MPa, 27 GPa · סיבי זכוכית: 590 MPa, 21 GPa · Onyx בלי סיב: 36 MPa'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Stress Relief + HIP',en:'Stress Relief HIP Ti64 C/2h SS316L C/1h C/100MPa Ar/2h',tab:'mfgtech',sub:'am3d',def:'HIP משפר את חיי העייפות. Ti-6Al-4V: 800°C, שעתיים בארגון (EOS) · HIP: חום ולחץ גז סוגרים נקבוביות פנימיות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'גמר משטח AM',en:'Bead Blasting Glass/Al2O3 Tumble Polishing Media Compound Electropolishing SS/Ti',tab:'mfgtech',sub:'am3d',def:'Peening: Ra 5–9 μm בטיטניום · ליטוש אלקטרוליטי: מחליק גם צורות מורכבות · עיבוד שבבי: בממשקים ובמושבים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'NDT — בדיקות AM',en:'NDT Scan FPI ASTM E1417 Ultrasonic',tab:'mfgtech',sub:'am3d',def:'CT הוא המידע המלא ביותר. CT: נקבוביות וגאומטריה פנימית · נוזל חודר: סדקים בפני השטח, אחרי החלקה · צפיפות: שקילה באוויר ובמים (ארכימדס) · דגמי מתיחה: מודפסים באותה הדפסה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'הזרקת פלסטיק בסיסית — Standard IM',en:'Standard bar',tab:'mfgtech',sub:'injection',def:'חלק מורכב וגמור בכל מחזור. עיקרון: גרגרים ניתכים, מוזרקים לתבנית קרה ומתקשים · לחץ הזרקה: עד 200 MPa · המחזור: סגירה, הזרקה, החזקת לחץ, קירור, שליפה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'מכונת הזרקה — Injection Molding Machine',en:'Injection Molding Machine Clamp Force Ton Shot Size Toggle',tab:'mfgtech',sub:'injection',def:'דוגמה: שטח היטל 100 cm² בלחץ 400 kgf/cm² דורש 40 t. כוח סגירה: 1–3000 t, לרוב 50–250 t · חישוב: F [t] = A [cm²] × P [kgf/cm²] / 1000 · לחץ בתבנית: כ-300–500 kgf/cm² · הנעה: ברכיים, הידראולית או חשמלית'},
  {icon:'🏭',cat:'טכנולוגיות',he:'פרמטרי הזרקה — Process Parameters',en:'Process Parameters Melt Temp Mold Warping Injection Speed mm/s Weld Lines',tab:'mfgtech',sub:'injection',def:'טמפרטורות: לפי החומר, ראו בלשונית החומרים · תבנית חמה יותר: פני שטח טובים יותר, מחזור ארוך יותר · הזרקה מהירה: פחות קווי ריתוך, סכנת שריפה · לחץ החזקה: משלים את הכיווץ ומונע שקיעות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Gas-Assisted IM — הזרקה בגז',en:'Gas-Assisted Sink Marks. Warping',tab:'mfgtech',sub:'injection',def:'פחות שקיעות, עיוות ומשקל. עיקרון: חנקן נדחף למרכז העבה ומרוקן אותו · שימוש: ידיות ומסגרות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Two-Shot / Multi-Component IM',en:'Two-Shot Multi-Component rigid soft/color ABS TPE TPU SEBS Rigid Soft',tab:'mfgtech',sub:'injection',def:'חלק קשיח עם אחיזה רכה, בלי הרכבה. עיקרון: חומר ראשון, סיבוב התבנית, ואז חומר שני · שילובים: ABS עם TPE, PC עם TPU · Overmolding: אותו רעיון בשתי הזרקות נפרדות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'LSR — Liquid Silicone Rubber IM',en:'LSR Liquid Silicone Rubber Mixing Cure Tmax',tab:'mfgtech',sub:'injection',def:'גמיש ועמיד בחום. עיקרון: שני רכיבים נוזליים מתערבבים ומתקשים בתבנית חמה · שימוש: אטמים, רפואה ומוצרי תינוקות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Micro Injection Molding — מיקרו הזרקה',en:'Micro Injection Molding gram implants MEMS',tab:'mfgtech',sub:'injection',def:'משקל: פחות מגרם · שימוש: רפואה ואלקטרוניקה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Structural Foam IM — קצף מבני',en:'Structural Foam Chemical Foaming Agent Skin',tab:'mfgtech',sub:'injection',def:'קל וקשיח, עם פחות שקיעות. עיקרון: חומר מקציף יוצר ליבה נקבובית בתוך קליפה מוצקה · שימוש: פנלים וחלקים עבים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'תבנית 2 חלקים — Two-Plate Mold',en:'Two-Plate Mold Cavity Plate Core Runner System Gate Direct Sprue Side Pin Ejecti',tab:'mfgtech',sub:'injection',def:'זולה ומהירה לייצור. מבנה: צד חלל וצד ליבה, קו חלוקה אחד · חומרי תבנית: P20, H13, S136 · שליפה: פיני שליפה או פלטה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'תבנית 3 חלקים — Three-Plate Mold',en:'Three-Plate Mold Runner Plate Cavity Core Gate Pin',tab:'mfgtech',sub:'injection',def:'התעלה נפרדת לבד. מבנה: פלטה נוספת לתעלת ההזנה · Gate: נקודתי, גם במרכז החלק'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Family Mold — תבנית משפחה',en:'Family Mold Fill Balance',tab:'mfgtech',sub:'injection',def:'תבנית אחת לערכה שלמה. עיקרון: חלקים שונים באותה תבנית'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Multi-Cavity Mold — תבנית רב-קן',en:'Multi-Cavity Mold cavities Balance Naturally Balanced Runner H-Tree Pattern Hot',tab:'mfgtech',sub:'injection',def:'עלות נמוכה ליחידה. עיקרון: אותו חלק בכמה חללים · איזון: מסלול הזרימה לכל החללים שווה באורכו'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Sliders & Lifters — חלקי תבנית נעים',en:'Sliders Lifters Slider Lifter Angle Pin Ejection Stroke',tab:'mfgtech',sub:'injection',def:'מאפשר חלקים שלא יוצאים ישר. Slider: נע הצידה, לחורים צדדיים · Lifter: נע באלכסון, לתפסים פנימיים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Stack Mold — תבנית Stack',en:'Stack Mold Cavity Clamp',tab:'mfgtech',sub:'injection',def:'תפוקה כפולה כמעט באותו כוח סגירה. עיקרון: שני מישורי חללים זה מאחורי זה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Cold Runner — מערכת ריצה קרה',en:'Cold Runner Sprue Gate Types Edge Fan Tab Submarine Pin',tab:'mfgtech',sub:'injection',def:'תבנית זולה והחלפת צבע קלה. עיקרון: התעלה מתקררת עם החלק ונגרסת · סוגי Gate: Edge, Fan, Tab, Submarine, Pin'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Hot Runner — מערכת ריצה חמה',en:'Hot Runner Manifold Open Gate Thermal Valve',tab:'mfgtech',sub:'injection',def:'חוסך חומר ומקצר מחזור. עיקרון: סעפת מחוממת מחזיקה את הפלסטיק נוזלי · Valve gate: מחט סוגרת את הפתח ומשאירה סימן קטן'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Insulated Runner — ריצה מבודדת',en:'Insulated Runner Skin Hot Color Change Startup',tab:'mfgtech',sub:'injection',def:'זול מ-Hot Runner. עיקרון: תעלה עבה שקליפתה מתקשה ומרכזה נשאר נוזלי'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Warping — עיוות',en:'Warping Cooling PP/PA Crystalline Conformal',tab:'mfgtech',sub:'injection',def:'סיבה: כיווץ לא אחיד: קירור, עובי או כיוון סיבים · רגישים: PP, PA, POM: כיווץ גבוה · פתרון: עובי אחיד, קירור מאוזן, מיקום Gate'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Sink Marks — שקיעות',en:'Sink Marks Packing rib wall Pressure/Time Wall Gas Assist',tab:'mfgtech',sub:'injection',def:'סיבה: אזור עבה מתקרר אחרון ומתכווץ · כלל: עובי צלע 50–60% מהדופן · פתרון: לחץ החזקה גבוה וארוך יותר'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Flash — ריב',en:'Flash Clamp Force Injection Pressure Area Speed Parting Line Wear Gap',tab:'mfgtech',sub:'injection',def:'סיבה: כוח סגירה נמוך או תבנית שחוקה · פתרון: להגדיל סגירה, להאט הזרקה, לתקן תבנית'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Weld Lines + Short Shot',en:'Weld Lines Short Shot Line Viscosity Pressure Gate Temp Speed',tab:'mfgtech',sub:'injection',def:'Weld line: שתי חזיתות נפגשות: קו חלש ונראה · Short shot: החלל לא התמלא · פתרון: חום ומהירות גבוהים יותר, או שינוי Gate'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Burn Marks + Air Traps',en:'Burn Marks Air Traps Diesel Effect Vent Grooves Vacuum Mold Speed Fill Blind Poc',tab:'mfgtech',sub:'injection',def:'סיבה: אוויר נדחס, מתחמם ושורף את הפלסטיק · פתרון: חריצי אוורור בסוף הזרימה, הזרקה איטית יותר'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Coining vs Sizing — כיול ממדי',en:'Coining Sizing Parts Forgings',tab:'mfgtech',sub:'pressing',def:'Coining: ממלא את כל התבנית · Sizing: לוחץ רק את המידה שצריך לתקן · שימוש: אחרי סינטור או חישול'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Embossing — הבלטה',en:'Embossing',tab:'mfgtech',sub:'pressing',def:'מקשיח פח דק בלי להוסיף חומר. עיקרון: כלי זכר ונקבה מבליטים את הפח · עובי: כמעט לא משתנה · שימוש: שלטים, פנלים וחיזוק פח'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Marking / Stamping — חריטה',en:'Marking Stamping Punch Roll Dot Peen DataMatrix',tab:'mfgtech',sub:'pressing',def:'סימון קבוע למעקב. שיטות: הטבעה, גלגול או Dot peen · Dot peen: מחט מנקדת קוד DataMatrix'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Powder Metallurgy — כבישת אבקות',en:'Powder Metallurgy MPa Net Shape',tab:'mfgtech',sub:'pressing',def:'גלגלי שיניים ומסבים ספוגי שמן, כמעט בלי עיבוד. לחץ: 230–620 MPa · צפיפות אחרי כבישה: 65–85% · סינטור פלדה: 1100–1300°C · סינטור אלומיניום: 325–400°C · קצב: 100–300 חלקים בשעה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'MIM — Metal Injection Molding',en:'MIM Metal Injection Molding Debind',tab:'mfgtech',sub:'pressing',def:'צורות של הזרקת פלסטיק, במתכת. סבולת: ±0.5% מהמידה · צפיפות: 95–98% · הגדלת הדגם: 15–20%, כי החלק מתכווץ בסינטור · משקל מיטבי: פחות מ-50 g'},
  {icon:'🏭',cat:'טכנולוגיות',he:'HIP — Hot Isostatic Pressing',en:'HIP Hot Isostatic Pressing MPa Inconel',tab:'mfgtech',sub:'pressing',def:'סוגר נקבוביות פנימיות ומשפר עייפות. עיקרון: גז אינרטי לוחץ מכל הכיוונים בחום · דוגמה: Inconel 718 מודפס: 1020°C, 200 MPa, חצי שעה (מחקר NIST) · שימוש: יציקות, הדפסת מתכת ואבקות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'SPS — Spark Plasma Sintering',en:'SPS Spark Plasma Sintering HIP Cermet',tab:'mfgtech',sub:'pressing',def:'עיקרון: זרם חשמלי ולחץ מחממים את האבקה מבפנים · שימוש: קרמיקה, קרביד וחומרי מחקר'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Clinching — חיבור כבישה ללא בורג',en:'Clinching',tab:'mfgtech',sub:'pressing',def:'מחבר חומרים שונים בלי חום ובלי לפגוע בציפוי. עובי: מ-0.1 mm ללוח ועד 20 mm בסך הכול · חוזק סטטי: עד 70% מנקודת ריתוך · חוזק החומר: עד 800 MPa'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Press Fit — הרכבת לחץ',en:'Press Fit H7/p6 H7/s6 Interference Lame Equations',tab:'mfgtech',sub:'pressing',def:'מעביר מומנט בלי שגם ובלי בורג. התאמות: H7/p6, H7/s6 · שיטות: מכבש, חימום הקדח או קירור הציר · חישוב: לחץ המגע לפי נוסחאות Lamé לגלילים עבים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'סימון — Layout and Marking',en:'Layout and Marking Grade A/B. Scriber HSS/ Center Punch',tab:'mfgtech',sub:'fitting',def:'מודדים מאותו ייחוס של השרטוט. סימון: צבע כחול ומחט סימון, קו דק אחד · פטיש ונקר: נקודה שמונעת מהמקדח לברוח · גובה: מד גובה ±0.03 mm עד 300 mm · V-Block: מחזיק חלק עגול'},
  {icon:'🏭',cat:'טכנולוגיות',he:'מד גובה דיגיטלי — Digital Height Gauge',en:'Digital Height Gauge Range',tab:'mfgtech',sub:'fitting',def:'סימון ומדידה באותו כלי. עד 300 mm: ±0.03 mm · עד 600 mm: ±0.05 mm · רזולוציה: 0.01 mm'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Needle Files — פצירות מחט',en:'Needle Files Die Cavities',tab:'mfgtech',sub:'fitting',def:'צורות: שטוחה, עגולה, משולשת, מרובעת, סכין · שימוש: תבניות, חריצים ופינות'},
  {icon:'🏭',cat:'טכנולוגיות',he:'קידוח ביד — Hand Drilling',en:'Hand Drilling Center Drill HSS SS/Al Reamer mm.',tab:'mfgtech',sub:'fitting',def:'Reamer נותן קוטר מדויק ופני שטח חלקים. זווית מקדח רגילה: 118° · אלומיניום ונירוסטה: 135° · סדר: נקר, קידוח, הרחבה, קודח גמר (Reamer)'},
  {icon:'🏭',cat:'טכנולוגיות',he:'הברזה ביד — Hand Tapping',en:'Hand Tapping Taper Tap Plug Bottom',tab:'mfgtech',sub:'fitting',def:'להברגה M6×1 מקדח 5.0 mm, להברגה M10×1.5 מקדח 8.5 mm (קוטר פחות פסיעה). Taper: 7–10 כריכות משופעות, להתחלה · Plug: 3–5 כריכות, לשימוש כללי · Bottoming: 1–2 כריכות, לתחתית חור עיוור'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Vibratory Finishing — גמר ויברציה',en:'Vibratory Finishing Media Ceramic Plastic Steel Shot Compound Deburr Burnish',tab:'mfgtech',sub:'fitting',def:'הרבה חלקים יחד. חומר ממלא: קרמיקה, פלסטיק או פלדה · תוצאה: הסרת גרדים, עיגול קצוות והחלקה'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Solid Rivet — ניט מלא',en:'Solid Rivet Monel Gun Bucking Bar',tab:'mfgtech',sub:'fitting',def:'מרחק מהקצה: לפחות 2D. ראש שקוע: לפחות 2.5D · פסיעה: לפחות 3D, לרוב 4–6D · ראש סגירה: קוטר 1.5D, גובה 0.5D · קוטר ניט: כפי 3 מעובי הלוח העבה · חומרים: AD: 2117-T4. DD: 2024-T4'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Blind Rivet / Pop Rivet',en:'Blind Rivet Pop Monel Cu-Ni',tab:'mfgtech',sub:'fitting',def:'מהיר, בלי גישה לגב. עיקרון: מסמר נמשך, מרחיב את הגוף ונשבר · חומרים: אלומיניום, פלדה, נירוסטה, Monel'},
  {icon:'🏭',cat:'טכנולוגיות',he:'הרכבה מוסמכת — Torque Assembly',en:'Torque Assembly Wrench Sequence Loctite M3-M20.',tab:'mfgtech',sub:'fitting',def:'מומנט לפי המפרט, במפתח מכויל. סדר: כוכב, בכמה שלבים · Loctite 243: בינוני, נפתח בכלי יד · Loctite 263: חזק, נפתח בחימום לכ-250°C · תיל אבטחה: מושך את הבורג לכיוון ההידוק'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Ultrasonic Cleaning — אולטרא-סאונד',en:'Ultrasonic Cleaning kHz Cavitation',tab:'mfgtech',sub:'fitting',def:'מנקה גם חורים עיוורים. כ-25 kHz: בועות גדולות, לכלוך כבד · תדר גבוה יותר: בועות קטנות, חורים וחלקים עדינים'},
  {icon:'🏭',cat:'טכנולוגיות',he:'Passivation SS — פסיבציה',en:'Passivation Citric Acid Nitric Water ASTM A380 A967. Copper Sulfate Test',tab:'mfgtech',sub:'fitting',def:'מחזיר עמידות לקורוזיה אחרי עיבוד. עיקרון: חומצה חנקתית או ציטרית מסירה ברזל חופשי · תקנים: ASTM A967, AMS 2700 · שלבים: ניקוי שומן, טבילה, שטיפה, בדיקה'},
  {icon:'🧪',cat:'כימיה',he:'ציאנואקרילט — CA / Super Glue',en:'Super Glue MPa',tab:'chem',sub:'adhesives',def:'ריפוי: מלחות שעל פני השטח, בשכבה דקה · צורות: נוזלי, צמיג או ג’ל · אופי: קשיח ושביר. יש סוגים מחוזקים בגומי · שימוש: חלקים קטנים וצמודים, קיבוע מהיר. מדביק עור ועפעפיים מיד. לא מושכים בכוח. במגע בעין שוטפים ופונים לרופא. האדים משאירים כתם לבן…'},
  {icon:'🧪',cat:'כימיה',he:'MS-Polymer / Hybrid',en:'MS-Polymer Hybrid MPa mm/24h',tab:'chem',sub:'adhesives',def:'ריפוי: מלחות האוויר, מבחוץ פנימה · יתרון: מפצה על התפשטות שונה של שני חומרים · שימוש: פנלים, רכב, בנייה, מתכת לפלסטיק. בדרך כלל אפשר לצבוע מעליו. תפר עבה או סגור מתקשה לאט'},
  {icon:'🧪',cat:'כימיה',he:'PU — פוליאורתן',en:'MPa',tab:'chem',sub:'adhesives',def:'ריפוי: חד-רכיבי מלחות, דו-רכיבי מערבוב · יתרון: סופג מכות ורטט · שימוש: שמשות רכב, פנלים, קרוואנים. מכיל איזוציאנאטים, שעלולים לגרום לאסתמה. אוורור ומיגון לפי ה-SDS. לא חותכים בלהבה ולא מרתכים ליד תפר כזה'},
  {icon:'🧪',cat:'כימיה',he:'UV Adhesive — דבק UV',en:'Adhesive MPa',tab:'chem',sub:'adhesives',def:'ריפוי: שניות תחת אור UV באורך הגל שבגיליון · תנאי: לפחות חלק אחד מעביר UV · שימוש: זכוכית, אופטיקה, ציוד רפואי. מה שבצל לא מתקשה. מגנים על עיניים ועור מקרינת ה-UV'},
  {icon:'🧪',cat:'כימיה',he:'Structural Adhesive — מבני',en:'Structural Adhesive MPa T-Peel kN/m',tab:'chem',sub:'adhesives',def:'צורה: יריעה דקה בעובי אחיד · ריפוי: חום ולחץ, בתנור או באוטוקלאב · אחסון: בהקפאה, עם מעקב אחר זמן מחוץ להקפאה · שימוש: מבנה מודבק, כוורת, CFRP. הכנת השטח קובעת את התוצאה, ואי אפשר לבדוק את החוזק בלי הרס. מחזור הריפוי והחוזק לפי מפרט החומר.'},
  {icon:'🧪',cat:'כימיה',he:'RTV Silicone — סיליקון (Moisture Cure)',en:'RTV Silicone Moisture Cure bar',tab:'chem',sub:'sealants',def:'ריפוי: מלחות האוויר · אוגן מתאים: גמיש או פח כבוש · דוגמה: Loctite 5910, שחור. סיליקון שמריח מחומץ מאכל מתכת ואלקטרוניקה. סיליקון רגיל לא מתאים לבנזין'},
  {icon:'🧪',cat:'כימיה',he:'Sheet Gaskets — גסקט גיליון',en:'Sheet Gaskets Cork Compressed Fiber Klinger Garlock Graphite',tab:'chem',sub:'sealants',def:'שעם: מכסים, לחץ נמוך · סיבים דחוסים: מים, שמן, לחץ בינוני · גרפיט: חום וקיטור · PTFE: כימיקלים ומזון, זוחל בעומס. מידוק מופרז מוחץ את האטם, ומידוק חסר מדליף. מהדקים בהצלבה ובשלבים. אטם ישן עלול להכיל אסבסט. לא מגרדים ולא משייפים לפני בדיקה'},
  {icon:'🧪',cat:'כימיה',he:'Thread Sealant — Loctite 55/577',en:'Thread Sealant Loctite PTFE NPT/BSP bar',tab:'chem',sub:'sealants',def:'Loctite 55: חוט פוליאמיד עם משחה שלא מתקשה · לחץ עבודה, 55: מים 16 bar, גז 8 bar · טמפרטורה, 55: 130°C · Loctite 577: משחה אנאירובית למתכת, עד 180°C. ב-55 אפשר לפתוח מעט ולכוון אחרי ההידוק. לחץ הבדיקה שבקטלוג (69 MPa) אינו לחץ עבודה'},
  {icon:'🧪',cat:'כימיה',he:'Anti-Seize — מניעת התקעות',en:'Anti-Seize Copper Nickel Silver',tab:'chem',sub:'lubspec',def:'נחושת עד 982°C · ניקל עד 1315°C · כסף עד 870°C. K = 0.13–0.18 לפי המוצר, ולכן מפחיתים את מומנט ההידוק'},
  {icon:'🧪',cat:'כימיה',he:'PTFE Lubricants — פלואורו',en:'PTFE Lubricants',tab:'chem',sub:'lubspec',def:'חיכוך: 0.04–0.12 · טמפרטורה: עד 260°C · שימוש: אטמים, מסילות, שסתומים · Krytox: שמן PFPE מעובה ב-PTFE. בחימום יתר PTFE משחרר אדים רעילים. לא מעשנים ולא מרתכים ליד החומר. למגע מזון בוחרים רק מוצר שרשום לכך'},
  {icon:'🧪',cat:'כימיה',he:'Graphite Dry Lube',en:'Graphite Dry Lube',tab:'chem',sub:'lubspec',def:'באוויר: עד כ-400°C · תנאי: צריך לחות באוויר כדי לסוך · שימוש: מנעולים, תבניות יציקה, מגעים. לא מתאים לוואקום. מאיץ קורוזיה גלוונית של אלומיניום. מלכלך'},
  {icon:'🧪',cat:'כימיה',he:'Penetrating Oil — שמן חדירה',en:'Penetrating Oil WD-40 Blaster Kroil',tab:'chem',sub:'cleaners',def:'שמן חדירה: נוזל דליל שנכנס בנימיות · זמן: מרססים, מחכים וחוזרים · עזרה: מכות קלות, תנועה קדימה ואחורה · חום: רק אחרי שהשמן נוקה והתאדה. שמן חדירה ואצטון דליקים מאוד. לא מחממים בלהבה בורג שהושרה בהם. WD-40 מיועד לדחיית מים והגנה קלה. הוא לא חומר…'},
  {icon:'🧪',cat:'כימיה',he:'Degreaser — הסרת שומן',en:'Degreaser IPA Acetone MEK CFRP prep',tab:'chem',sub:'cleaners',def:'IPA: ניקוי אחרון, מתאדה · אצטון: ממס חזק, פוגע בפלסטיק ובצבע · MEK: ממס חזק, רעיל יותר · ניקוי מימי: סבון בסיסי חם, שטיפה וייבוש · TCE: EPA קבע איסור עם לוחות זמנים ופטורים'},
  {icon:'🧪',cat:'כימיה',he:'Ultrasonic Cleaning',en:'Ultrasonic Cleaning IPA',tab:'chem',sub:'cleaners',def:'עיקרון: בועות זעירות קורסות על פני השטח · נוזל: מים עם חומר ניקוי מתאים · שימוש: חלקים קטנים, חורים עיוורים, מסננים. לא ממלאים ממס דליק באמבט רגיל. צריך מכשיר שמיועד לכך. עלול לפגוע בציפוי דק, באופטיקה ובמסבים'},
  {icon:'🧪',cat:'כימיה',he:'Cosmoline / Tectyl',en:'Cosmoline Tectyl MIL-PRF-16173',tab:'chem',sub:'protection',def:'חומר: שעווה או שמן עבה שנשארים על המתכת · שימוש: אחסון חלפים, ציוד צבאי, משלוח ימי · הסרה: ממס מתאים, או ניקוי מימי חם. חייבים להסיר לפני הרכבה, הדבקה או ציפוי. סוג השכבה ומשך ההגנה לפי המפרט והיצרן.'},
  {icon:'🧪',cat:'כימיה',he:'LPS / CRC — ריסוס הגנה',en:'LPS CRC LPS-1 LPS-2 LPS-3',tab:'chem',sub:'protection',def:'שכבה דקה: בין פעולות עיבוד · שכבה שמנונית: אחסון במפעל · שכבת שעווה: אחסון ארוך או משלוח. מנקים נוזל קירור ומייבשים לפני הריסוס. מכלים דליקים. לא מרססים ליד ניצוץ'},
  {icon:'🧪',cat:'כימיה',he:'סיווגי UN — Class 1',en:'Class',tab:'chem',sub:'explosives',def:'1.1: פיצוץ של כל הכמות בבת אחת · 1.2: סכנת רסיסים, בלי פיצוץ המוני · 1.3: אש, עם הדף או רסיסים קלים · 1.4: סכנה קטנה, בעיקר בתוך האריזה · 1.5: לא רגיש מאוד, אבל בעל סכנת פיצוץ המוני · 1.6: פריט לא רגיש במיוחד, בלי פיצוץ המוני'},
  {icon:'🧪',cat:'כימיה',he:'חברות תעשייה',en:'Dyno Nobel ANFO Orica Maxam',tab:'chem',sub:'explosives',def:'Dyno Nobel: כרייה, ANFO, אמולסיה · Orica: אוסטרליה — כרייה עולמית · Maxam: ספרד — צבאי + מסחרי'},
  {icon:'🧪',cat:'כימיה',he:'Soluble Oil — אמולסיה',en:'Soluble Oil',tab:'chem',sub:'coolants',def:'קירור: טוב מאוד · סיכה: בינונית · ריכוז: לפי היצרן, מודדים ברפרקטומטר כל שבוע · pH: 8.5–10.5. pH נמוך: חיידקים וחלודה. pH גבוה: גירוי בעור וכתמים באלומיניום. רסס הנוזל מזיק לריאות. סוגרים דלתות ומפעילים שאיבה'},
  {icon:'🧪',cat:'כימיה',he:'Neat Oil — שמן חיתוך טהור',en:'Neat Oil EDM',tab:'chem',sub:'coolants',def:'סיכה: הטובה ביותר · קירור: חלש · שימוש: הברזה, קידוח עמוק, השחזת הברגות, Broaching. סכנת אש, במיוחד בטיטניום ובמגנזיום. צריך מערכת כיבוי במכונה. EDM עובד בנוזל דיאלקטרי ייעודי, לא בשמן חיתוך'},
  {icon:'🧪',cat:'כימיה',he:'MQL — Minimum Quantity',en:'MQL Minimum Quantity ml/ CFRP',tab:'chem',sub:'coolants',def:'כמות: לרוב פחות מ-50 ml בשעה · אספקה: באוויר דחוס, מבחוץ או דרך הכלי · מתאים: אלומיניום, כרסום, ניסור. שבבים וחלקים כמעט יבשים. כמעט לא מקרר ולא מפנה שבבים מחור עמוק'},
  {icon:'🧪',cat:'כימיה',he:'מבנה SDS — 16 סעיפים',en:'SDS GHS',tab:'chem',sub:'msds',def:'1–3: זיהוי, סיכונים והרכב · 4–6: עזרה ראשונה, כיבוי אש ושפך · 7: טיפול ואחסנה · 8: בקרת חשיפה ומיגון אישי · 9–10: תכונות, יציבות וריאקטיביות · 11–12: מידע רעילות ומידע סביבתי · 13–14: סילוק ושינוע · 15–16: חקיקה ותקינה, מידע אחר'},
  {icon:'🧪',cat:'כימיה',he:'GHS Pictograms — סמלי סכנה',en:'GHS Pictograms GHS01 Explosive GHS02 Flammable GHS03 Oxidizer',tab:'chem',sub:'msds',def:'💣 GHS01: נפץ (Explosive) · 🔥 GHS02: דליק (Flammable) · 🔺 GHS03: מחמצן (Oxidizer)'},
  {icon:'🧪',cat:'כימיה',he:'H & P Statements',en:'Statements H200-299 H300-399 H400-499',tab:'chem',sub:'msds',def:'H200-299: סכנות פיזיקליות · H300-399: סכנות בריאות · H400-499: סכנות סביבה'},
  {icon:'🧪',cat:'כימיה',he:'מחשבון כמות דבק',en:'',tab:'chem',sub:'calc_chem',def:''},
  {icon:'🧪',cat:'כימיה',he:'מחשבון Loctite לפי קוטר',en:'Loctite',tab:'chem',sub:'calc_chem',def:''},
  {icon:'🧪',cat:'כימיה',he:'בחירת גז לריתוך',en:'TIG',tab:'chem',sub:'gases',def:'TIG פלדה: ארגון נקי · TIG נירוסטה: ארגון נקי, הגנה גם משורש התפר · TIG אלומיניום: ארגון, או תערובת עם הליום · TIG טיטניום: ארגון בטוהר גבוה, הגנה מכל הצדדים · MAG פלדה: ארגון עם CO₂, או CO₂ נקי · MAG נירוסטה: ארגון עם מעט CO₂ או חמצן · MIG…'},
  {icon:'🧪',cat:'כימיה',he:'חברות גזים',en:'Maxima Israel CO2 LPG',tab:'chem',sub:'gases',def:'Linde: חברה עולמית · Air Products: ארה״ב, עולמי · Air Liquide: צרפת, עולמי · מקסימה: ישראל'},
  {icon:'🧪',cat:'כימיה',he:'בטיחות גזים',en:'C2H2 bar',tab:'chem',sub:'gases',def:'אחסון: זקוף, קשור, מוצל ומאוורר. ריקים בנפרד · חמצן: בלי שמן ושומן על ידיים, כפפות ואביזרים · אצטילן: עד 1.5 אטמוספירות אחרי הווסת, הגליל עד 35°C · גזים אינרטיים: דוחקים חמצן בלי ריח ובלי אזהרה · הובלה: עם כיפה, בעגלה. לא גוררים ולא מגלגלים'},
  {icon:'🧪',cat:'כימיה',he:'PT — סדר הפעולות',en:'Cleaner/Remover Penetrant Dwell',tab:'chem',sub:'ndt_chem',def:'1: ניקוי: בלי שמן, צבע וחלודה, וייבוש · 2: מריחת חודר והמתנה לפי הנוהל · 3: הסרת עודף בעדינות · 4: מפתח בשכבה דקה ואחידה · 5: בדיקה בתאורה שהנוהל דורש · 6: ניקוי סופי. ניקוי בחול או במברשת לפני הבדיקה עלול לסגור את הסדק. לא מרססים ממס ישירות על…'},
  {icon:'🧪',cat:'כימיה',he:'Etch Inspection — בדיקת שריפה',en:'Etch Inspection Nital HNO3 Methanol Keller HCl H2O Marble CuSO4',tab:'chem',sub:'ndt_chem',def:'מטרה: לגלות התחממות מקומית אחרי השחזה · חומר: פלדה מוקשית. לא נירוסטה ולא פלדה שעברה ניטרוג · ניטל: חומצה חנקתית מהולה באלכוהול · אזור כהה: ריכוך (הרפיית יתר) · אזור בהיר: חשד להקשיה מחדש'},
  {icon:'🧪',cat:'כימיה',he:'אנודייז — Anodizing Chemistry',en:'Anodizing Chemistry H2SO4 g/L Type III',tab:'chem',sub:'electrochem',def:'אמבט: חומצה גופרתית. ב-Type II כ-15% במשקל · Type II: סביב 20°C, עובי 1.8–25 µm · Type III: אמבט קר, עובי 12.7–114 µm · גדילה, Type III: כחצי מהעובי יוצא החוצה · צביעה: לפני האיטום'},
  {icon:'🧪',cat:'כימיה',he:'ציפוי אלקטרוליטי — Electroplating',en:'Electroplating Zinc ZnSO4/ZnCl2 g/L Nickel NiSO4 Watts Bath Chrome CrO3 H2SO4 TO',tab:'chem',sub:'electrochem',def:'אבץ: הגנה קורבנית על פלדה · ניקל: שכבת ביניים, מראה · כרום קשה: בלאי והחזרת מידה · נחושת: שכבת בסיס, הולכה, חסימת פחמון · כסף וזהב: מגעים חשמליים · פאראדיי: m = (M × I × t) / (n × F)'},
  {icon:'🧪',cat:'כימיה',he:'פסיבציה — Passivation',en:'Passivation Method HNO3 min Citric Acid',tab:'chem',sub:'electrochem',def:'נירוסטה: חומצה חנקתית או חומצת לימון מסירה ברזל חופשי. ASTM A967, AMS 2700'},
  {icon:'🧪',cat:'כימיה',he:'מערכת ציפוי — Paint System',en:'Paint System Surface Prep Blast SSPC-SP10 Wash Primer Etch Epoxy/Zinc Rich',tab:'chem',sub:'paints',def:'1: הכנת שטח בהתזה, לפי דרגה שבמפרט · 2: פריימר, למשל אפוקסי עשיר באבץ: לפחות 60 µm · 3: שכבת ביניים אפוקסית · 4: שכבה עליונה מפוליאוריתן · סך הכול: לפחות 280 µm במערכת 1 של NORSOK M-501'},
  {icon:'🧪',cat:'כימיה',he:'סוגי פריימרים',en:'Zinc Rich Epoxy Phosphate Primer',tab:'chem',sub:'paints',def:'אפוקסי עשיר באבץ: הגנה קתודית לפלדה · אבץ פוספט: מעכב קורוזיה, בלי כרומט · אפוקסי: הידבקות וחסימה · Wash Primer: שכבה דקה לאלומיניום ולאבץ · ציפוי המרה: MIL-DTL-5541, לפני פריימר על אלומיניום · פריימר תעופה: MIL-PRF-23377'},
  {icon:'🧪',cat:'כימיה',he:'Topcoat — שכבה עליונה',en:'Topcoat Polyurethane Epoxy Alkyd',tab:'chem',sub:'paints',def:'פוליאוריתן: שומר על צבע ב-UV, לחוץ · אפוקסי: עמיד כימית, מתגיר בשמש · אלקיד: פשוט, לתנאים קלים · תעופה: MIL-PRF-85285, פוליאוריתן. ריסוס פוליאוריתן דו-רכיבי משחרר איזוציאנאטים. נדרשת מסכה עם אספקת אוויר'},
  {icon:'🧪',cat:'כימיה',he:'DFT — עובי יבש',en:'DFT WFT כיסוי צבע PA 2 עובי צבע',tab:'chem',sub:'paints',def:'עובי יבש: DFT = WFT × VS / 100 · VS: אחוז המוצקים בנפח, מגיליון הצבע · כיסוי תאורטי: 10 × VS / DFT, במ״ר לליטר · דוגמה: VS 60%, 100 μm רטוב: 60 μm יבש, 10 m² לליטר · בפועל: מכפילים בנצילות הריסוס. ב-60%: 6 m² לליטר · תקן מדידה: ISO 19840, SSPC-PA…'},
  {icon:'🧪',cat:'כימיה',he:'Brazing — לחמה קשה ( 450°C)',en:'Brazing Silver Copper Nickel BNi-2/BNi-8',tab:'chem',sub:'brazing',def:'סגסוגת כסף: פלדה, נחושת, קרביד · נחושת: פלדה, בתנור עם אווירה מגינה · ניקל: נירוסטה וסגסוגות חום · אלומיניום-סיליקון: אלומיניום. חלון החום צר מאוד · Flux: AWS A5.31 FB3-A לכסף'},
  {icon:'🧪',cat:'כימיה',he:'Soldering — הלחמה רכה ( 450°C)',en:'Soldering Sn63/Pb37 SAC305 Lead-Free Sn96.5/Ag3/Cu0.5 RoHS Sn50/Pb50',tab:'chem',sub:'brazing',def:'Sn63/Pb37: אאוטקטית: נמסה ומתמצקת בנקודה אחת · SAC305: בלי עופרת: 96.5% בדיל, 3% כסף, 0.5% נחושת · Flux רוזין: אלקטרוניקה · No-Clean: שאריות שמותר להשאיר · תקן סגסוגות: IPC J-STD-006'},
  {icon:'🧪',cat:'כימיה',he:'Stop-off — מסכות לטיפולי חום',en:'Stop-off Paint Dy-Kote Clay Copper Plate',tab:'chem',sub:'brazing',def:'משחת מיסוך: נמרחת על אזור שלא רוצים להקשות · ציפוי נחושת: חוסם פחמן בפחמון · משחה להלחמה: מונעת זרימת סגסוגת · השארת עודף: מסירים את השכבה בעיבוד אחרי הטיפול. בוחרים משחה לפי התהליך: פחמון, ניטרוג או הלחמה. טמפרטורה ואופן הסרה לפי היצרן.'},
  {icon:'🧪',cat:'כימיה',he:'Pickle & Descaling',en:'Pickle Descaling Paste HNO3 Carbon Steel HCl H2SO4 Mill Scale Etch NaOH Bright D',tab:'chem',sub:'brazing',def:'נירוסטה: משחת חומצה חנקתית ו-HF, אחרי ריתוך · פלדת פחמן: HCl או H₂SO₄ עם מעכב · אלומיניום: צריבה בבסיס, ואז הסרת משקע בחומצה · טיטניום: HF עם חומצה חנקתית, להסרת Alpha Case'},
  {icon:'🧪',cat:'כימיה',he:'BMS — Battery Management',en:'BMS Battery Management SOC State Charge OCV Coulomb SOH Health NMC LFP',tab:'chem',sub:'batteries',def:'SOC: כמה אנרגיה נשארה · SOH: הקיבולת היום מול חדשה · מתח תחתון: NMC 2.5 V, LFP 2.0 V · מתח עליון: לפי גיליון התא · בריחה תרמית: NCA 150°C, NMC 210°C, LFP 270°C. לא טוענים ליתיום-יון מתחת ל-0°C. תא נפוח, חם או מנוקב: מרחיקים ולא טוענים. האש חוזרת…'},
  {icon:'🧪',cat:'כימיה',he:'חברות מובילות',en:'Energy Consumer Samsung SDI Pouch BYD Blade LFP',tab:'chem',sub:'batteries',def:'LG Energy: קוריאה — EV, Consumer · Samsung SDI: קוריאה — 18650/Pouch · BYD: סין — Blade LFP'},
  {icon:'🧪',cat:'כימיה',he:'⚠️ HF — פלואוריד מימן',en:'חומצה הידרופלואורית hydrofluoric acid ',tab:'chem',sub:'acids',def:'הסכנה: נספג דרך העור וקושר סידן ומגנזיום בדם · כאב: בתמיסה מהולה עלול להופיע רק אחרי שעות, עד 24 · כמות קטלנית: דווחו מקרי מוות מ-2.5% משטח הגוף, בריכוז 50% ומעלה. מיד: מסירים בגדים, שוטפים במים, מורחים ג’ל סידן גלוקונט 2.5% ומתקשרים 101. כל…'},
  {icon:'🧪',cat:'כימיה',he:'נטרול ואחסון',en:'NaOH Na2CO3 Lime H2SO4/HCl',tab:'chem',sub:'acids',def:'מיהול: תמיד חומצה לתוך מים, לאט · נטרול שפך: סודה לשתייה או סודה אש, מהקצה למרכז · אחסון: חומצות, בסיסים, מחמצנים ודליקים בנפרד · חומצה חנקתית: לא ליד אלכוהול וממסים · HF: כלי פלסטיק מתאים. לא זכוכית ולא קרמיקה'},
  {icon:'🔥',cat:'טיפולי חום',he:'Process Annealing — ריכוך ביניים',en:'Process Annealing Ac1 Cold Work Hardening Recrystallization',tab:'heat',sub:'anneal',def:'טמפ.: מעט מתחת ל-Ac1, לדוגמה 649°C · שימוש: בין שלבי עיבוד קר, להחזרת הגמישות · מבנה: גרגרים חדשים, בלי מעבר לאוסטניט · פלדות: דלות פחמן, עד כ-0.25%'},
  {icon:'🔥',cat:'טיפולי חום',he:'מדיות Quench — השוואה',en:'Quench Crack risk. PAG Aqua-Quench Tenax Distortion.',tab:'heat',sub:'harden',def:'מים, מי מלח: הכי מהיר, סכנת סדקים. מי מלח: 5–10% NaCl. שומרים על מים קרים · פולימר PAG: בין מים לשמן, לפי הריכוז · שמן: בינוני, פחות עיוות. שמן מינרלי עובד הכי טוב בכ-38–60°C · גז N2, Ar: בתנור ואקום, עיוות קטן, לפלדות עם יכולת הקשיה גבוהה · מלח…'},
  {icon:'🔥',cat:'טיפולי חום',he:'Double Tempering — כפול',en:'Double Tempering Temper Retained Austenite Martensite h-2h',tab:'heat',sub:'temper',def:'הרפיה ראשונה: מרפה את המרטנזיט, וחלק מהאוסטניט השיורי הופך למרטנזיט חדש בקירור · הרפיה שנייה: מרפה את המרטנזיט החדש · A2, D2: 20% ויותר אוסטניט שיורי אחרי כיבוי רגיל · M2: לפחות שתי הרפיות'},
  {icon:'🔥',cat:'טיפולי חום',he:'Secondary Hardening — הקשיה משנית',en:'Secondary Hardening Alloy Carbides HRC M42 H13 H11 HRC63-65 Temper הקשחה משנית',tab:'heat',sub:'temper',def:'תופעה: בהרפיה סביב 550°C מתגבשים קרבידים עדינים, והקשיות עולה · פלדות: פלדות מהירות: M2, M42 · M2: הרפיה ב-530–560°C, 64–66 HRC · מנגנון: הקרבידים חוסמים נקעים, ואוסטניט שיורי הופך למרטנזיט'},
  {icon:'🔥',cat:'טיפולי חום',he:'Induction Hardening — השראה',en:'Induction Hardening Eddy Currents kHz',tab:'heat',sub:'case',def:'עיקרון: זרם חילופין בסליל מחמם את השטח בזרמי מערבולת, ואז כיבוי · 450 kHz: עומק 0.76–2.0 mm · 10 kHz: עומק 2.5–3.8 mm · זמן חימום: פחות מ-20 שניות, כדי למנוע עיוות · פלדות: 1045, 4140, 4340. לפחות 0.3% פחמן, לרוב 0.4% ומעלה · קשיות: בשיני גלגל:…'},
  {icon:'🔥',cat:'טיפולי חום',he:'Flame Hardening — להבה',en:'Flame Hardening Oxy-Acetylene/Propane Quench',tab:'heat',sub:'case',def:'עיקרון: להבה מחממת את השטח, ומיד כיבוי · פלדות: לפחות 0.35% פחמן, לרוב 0.40–0.50% · כיבוי: בפלדת פחמן: ריסוס מים · שימוש: גלגלי שיניים גדולים, מסילות · יתרון: ציוד נייד וזול'},
  {icon:'🔥',cat:'טיפולי חום',he:'Plasma / Ion Nitriding — פלזמה',en:'Plasma Ion Nitriding Glow Discharge plasma White Layer',tab:'heat',sub:'nitride',def:'תהליך: פריקת פלזמה בוואקום מחדירה חנקן · טמפ.: 400–600°C, לפחות 28°C מתחת להרפיה או להזדקנות האחרונה · עומק: 0.08–0.76 mm · השכבה הלבנה: אפשר למנוע או לצמצם, עד 13 µm בדרגה 1 · תקן: AMS 2759/8'},
  {icon:'🔥',cat:'טיפולי חום',he:'Ferritic Nitrocarburizing — FNC/Tufftriding',en:'Ferritic Nitrocarburizing FNC/Tufftriding Salt Bath Tenifer/QPQ Gas Nitrotec Pla',tab:'heat',sub:'nitride',def:'שיטות: אמבט מלח (Tenifer, QPQ), גז, פלזמה · טמפ.: 550–580°C · שכבה: תרכובת של ברזל, חנקן ופחמן, ומתחתיה אזור דיפוזיה · קורוזיה: משתפרת. את שעות ריסוס המלח קובעים בשרטוט · שימוש: צירים, ציוד חקלאי, חלקי נשק'},
  {icon:'🔥',cat:'טיפולי חום',he:'Boronizing — בורידיזציה',en:'Boronizing B4C Activator Fe2B/FeB',tab:'heat',sub:'nitride',def:'תהליך: אבקה, מלח או גז עם בור · טמפ.: 850–1050°C · זמן: 2–10 שעות · עומק: 20–100 µm · שכבה: Fe2B עדיף, שביר פחות מ-FeB · שימוש: תבניות, חלקי משאבות, ציוד כרייה'},
  {icon:'🔥',cat:'טיפולי חום',he:'Age Hardening — הזדקנות (אלומיניום)',en:'Age Hardening Solution Heat Treatment Quench Aging T6/T7 Natural RT/96h',tab:'heat',sub:'precip',def:'שלב 1: המסה: 2024 ב-488–499°C, 7075 ב-460–499°C · שלב 2: כיבוי מהיר במים, תוך 5–15 שניות · T4: הזדקנות בטמפרטורת החדר, ב-2024 לפחות 96 שעות · T6: הזדקנות מלאכותית לשיא החוזק · T73, T76: הזדקנות יתר: פחות חוזק, יותר עמידות בסדיקת מאמצים · T8: מתיחה…'},
  {icon:'🔥',cat:'טיפולי חום',he:'PH Stainless — הקשחת משקעים SS',en:'Stainless H900 C/1h HRC Strength H1025 C/4h Toughness H1150',tab:'heat',sub:'precip',def:'17-4PH H900: 482°C, שעה אחת, 40–48 HRC · 17-4PH H1025: 552°C, 4 שעות, 35–43 HRC · 17-4PH H1150: 621°C, 4 שעות, 28–38 HRC · 15-5PH: דומה ל-17-4PH, קשיחות טובה יותר לרוחב · תקן: AMS 2759/3'},
  {icon:'🔥',cat:'טיפולי חום',he:'Nickel Superalloys — הזדקנות ניקל',en:'Nickel Superalloys IN718 STA Solution C/1h Age C/8h Gamma Prime Ni3Al Double Ni3',tab:'heat',sub:'precip',def:'718, המסה: 954–982°C, שעה אחת, קירור באוויר · 718, הזדקנות: 718°C, 8 שעות, קירור 56°C לשעה ל-621°C, ועוד 8 שעות · מנגנון: חלקיקי γ″ (Ni3Nb) ו-γ′ (Ni3Al) · Waspaloy: המסה, ייצוב והזדקנות · Mar-M247: סגסוגת יציקה, טיפול לפי המפרט'},
  {icon:'🔥',cat:'טיפולי חום',he:'Stabilizing — ייצוב SS/Cast Iron',en:'Stabilizing SS/Cast Iron Sensitization Cr23C6 Cast Residual Stress C/T2 Quench',tab:'heat',sub:'stress',def:'321, 347: לרוב כ-871°C. הטווח 843–950°C · מטרה: הפחמן נקשר לטיטניום או לניוביום במקום לכרום · ⚠️ אזור הרגישות: 427–760°C: לא מייצבים ולא מחזיקים שם נירוסטה אוסטניטית · ברזל יציקה אפור: 427–593°C, חצי שעה עד 5 שעות, קירור איטי בתנור'},
  {icon:'🔥',cat:'טיפולי חום',he:'Endogas — אווירה מגנה',en:'Endogas Carbon Potential Carburizing Hardening Bright Annealing אנדוגז גז אנדותרמי',tab:'heat',sub:'atmo',def:'הרכב: כ-40% N2, 40% H2, 20% CO · פוטנציאל פחמן: מכוונים לאחוז הפחמן של הפלדה, או גבוה ממנו בקרבורציה · שימוש: גז נושא לקרבורציה, הקשיה וריכוך · ייצור: גז טבעי ואוויר על זרז ניקל, בחום · ⚠️ בטיחות: CO רעיל ובלי ריח. התערובת דליקה ומתפוצצת עם אוויר'},
  {icon:'🔥',cat:'טיפולי חום',he:'Salt Bath Furnace — אמבט מלח',en:'Salt Bath Furnace BaCl2 KNO3/NaNO3 Distortion Marquenching KNO3 Martensite',tab:'heat',sub:'atmo',def:'חום גבוה: לפלדה מהירה M2: 1191–1218°C · כיבוי: M2: מלח ב-538–593°C, ואז אוויר · מלחים: בריום כלוריד בחום גבוה, ניטרטים למרטמפרינג · ⚠️ BaCl2: רעיל. דורש אוורור ופינוי מוסדר · ⚠️ ניטרטים: מחמצנים. לא מערבבים עם ציאניד, שמן או חומר אורגני'},
  {icon:'🔥',cat:'טיפולי חום',he:'Al — Solution Heat Treatment',en:'Solution Heat Treatment Mg2Si/CuAl2 Supersaturated',tab:'heat',sub:'al_ht',def:'2024: 488–499°C · 6061: 516–579°C · 7075, פח: 460–499°C · ⚠️ מעבר, עד 0.8 mm: 5–7 שניות · ⚠️ מעבר, 0.8–2.3 mm: 10 שניות · ⚠️ מעבר, מעל 2.3 mm: 15 שניות · ⚠️ מים: לא מעל 38°C בסוף הכיבוי · חישולים: 2014, 2024: מים ב-60–82°C. שאר 2xxx ו-7xxx: 60–71°C'},
  {icon:'🔥',cat:'טיפולי חום',he:'Al Artificial Aging — T6/T73/T76',en:'Artificial Aging T6/T73/T76 C/24h C/8h T73 C/12h Over-Aged',tab:'heat',sub:'al_ht',def:'6061-T6: 154–166°C, 18 שעות. פרופילים: 171–182°C, 8 שעות · 7075-T6: 120°C, 24 שעות. או 95°C, 4 שעות ואז 155°C, 8 שעות · 7075-T73: 105°C, 6–8 שעות, ואז 165°C, 24–30 שעות · 7075-T76: 121°C, 3–30 שעות, ואז 163°C, 15–18 שעות · קשיות 7075, HRB: T6: 84,…'},
  {icon:'🔥',cat:'טיפולי חום',he:'Al — Annealing O Temper',en:'Annealing Temper Full Anneal Cool C/h xxx',tab:'heat',sub:'al_ht',def:'2024, 6061: 404°C, 2–3 שעות, קירור 28°C לשעה עד 260°C · 7075: 404°C, 2–3 שעות, אוויר עד 204°C, ואז 232°C, 4 שעות · 5052: 343°C, רק עד שכל החומר מגיע לטמפרטורה · מטרה: כיפוף ועיצוב קר'},
  {icon:'🔥',cat:'טיפולי חום',he:'Aging בטמפ. חדר — Natural Aging T4',en:'Aging Natural Solution Quench Properties Peak Age Fatigue',tab:'heat',sub:'al_ht',def:'T4: המסה, כיבוי, הזדקנות בטמפרטורת החדר · 2024: לפחות 96 שעות · קשיות 2024: T4: 100 HB, T6: 125 HB · קשיות 6061: T4: 50 HB, T6: 80 HB · יתרון: נוח יותר לכיפוף מ-T6'},
  {icon:'⚡',cat:'ריתוך',he:'MIG/MAG — GMAW',en:'MIG/MAG GMAW AWS A5.18 ISO DCEP',tab:'welding',sub:'mig',def:'תקן: AWS A5.18, ISO 14341 · זרם: ישר, אלקטרודה חיובית (DCEP) · דוגמה, ER70S-6 בקוטר 0.9 mm: העברת ריסוס: 24–32 V, הזנת תיל 8.9–14.7 m/min · גז, פלדה: 75% Ar, 25% CO2, או CO2 נקי · גז, אלומיניום: 100% Ar · תיל: ER70S-6 לפלדה, ER308L לנירוסטה,…'},
  {icon:'⚡',cat:'ריתוך',he:'Transfer Modes — מצבי העברה',en:'Transfer Modes Short Circuit Globular Unstable. CO2 Spray',tab:'welding',sub:'mig',def:'קצר: 16–22 V, עד 200 A בתיל עד 1.1 mm. לדקים ולכל מנח · טיפתית: טיפות גדולות והתזה. נפוצה ב-CO2 · ריסוס: לפחות 80% Ar, מעל זרם המעבר. מנח שטוח ואופקי · פולס: זרם שיא וזרם בסיס לסירוגין. פחות חום, כל מנח · CMT: קצר מבוקר עם תנועת תיל. חום והתזה נמוכים'},
  {icon:'⚡',cat:'ריתוך',he:'Wire & Shielding Gas — מדריך בחירה',en:'Wire Shielding Gas C-Steel ER70S-6 Ar/25 CO2 C25 ER308L/316L Ar/2 xxx ER5356',tab:'welding',sub:'mig',def:'פלדת פחמן: ER70S-6, 75% Ar ו-25% CO2 · 304, 316: ER308L, ER316L, ארגון עם תוספת קטנה של O2 או CO2 · 5083, 5086: ER5183, ER5356 או ER5556, 100% Ar · 6061: ER4043 או ER5356, 100% Ar · הלחמת MIG: CuSi3, 100% Ar · דופלקס: ER2209, תוספת חנקן בגז מפצה…'},
  {icon:'⚡',cat:'ריתוך',he:'TIG/GTAW — Gas Tungsten Arc Welding',en:'TIG/GTAW Gas Tungsten Arc Welding AWS A5.12 ISO DCEN SS/Ti Al/Mg EWTh-2 EWG WL15',tab:'welding',sub:'tig',def:'תקן: אלקטרודות: AWS A5.12, ISO 6848 · זרם: DCEN לפלדה, לנירוסטה ולטיטניום. AC לאלומיניום ולמגנזיום · אלקטרודה: EWLa-1.5 או EWLa-2, לישר ולחילופין · גז: 100% Ar, או Ar עם He לחומר עבה · חומר מילוי: מוט ידני, או תיל אוטומטי · שימוש: פחים דקים,…'},
  {icon:'⚡',cat:'ריתוך',he:'TIG — אלקטרודי טונגסטן',en:'TIG EWP Al. Tip EWTh-2 Thorium. Emission. DCEN EWG/WL15 Lanthanum. Th. RoHS',tab:'welding',sub:'tig',def:'EWP, ירוק: טונגסטן נקי, ל-AC במכונות ישנות · EWTh-2, אדום: 1.7–2.2% תוריום. ל-DC. רדיואקטיבי · EWLa-1.5, זהב: 1.3–1.7% לנתנום. ל-AC ול-DC · EWLa-2, כחול: 1.8–2.2% לנתנום. ל-AC ול-DC · EWCe-2, אפור: 1.8–2.2% צריום. טוב בזרם נמוך. בעבר כתום · צורת…'},
  {icon:'⚡',cat:'ריתוך',he:'TIG — מיוחדים: Orbital, Hot Wire, Plasma',en:'TIG Orbital Hot Wire Plasma Semi GTAW Arc Keyhole Welding Full Penetration',tab:'welding',sub:'tig',def:'אורביטלי: TIG אוטומטי סביב צינור, תפר חוזר בדיוק · תיל חם: תיל שמחומם בזרם לפני האמבט, יותר חומר בשעה · פלזמה, מעבר אחד: עד 10 mm בנירוסטה · צינורות מעל 3 mm: ב-TIG רגיל צריך הכנת קצה וכמה מעברים. בפלזמה עם חור מפתח אפשר קצה ישר'},
  {icon:'⚡',cat:'ריתוך',he:'SMAW/MMA — ריתוך אלקטרודה',en:'SMAW/MMA AWS A5.1 ISO DCEP DCEN',tab:'welding',sub:'stick',def:'תקן: AWS A5.1, ISO 2560 · קריאת הסימון: E7018: חוזק כ-480 MPa, כלומר 70 ksi. 1 לכל המנחים, 8 סוג הציפוי · E7018: דל מימן, AC או DC+ · E6013: רוטילי, חדירה קטנה, קל להצתה. AC או DC · E6010: תאית, חדירה עמוקה, רק DC+. תפר שורש · שימוש: שטח, תחזוקה,…'},
  {icon:'⚡',cat:'ריתוך',he:'Low-Hydrogen — E7018 בקרה',en:'Low-Hydrogen E7018 Diffusible Hydrogen Cracking HAZ/Weld Holding Oven',tab:'welding',sub:'stick',def:'H4, H8, H16: עד 4, 8 או 16 ml מימן ל-100 g מתכת · אחרי פתיחה: תנור החזקה ב-120–150°C · ייבוש חוזר, E7018: 340–400°C, שעה אחת, לפי Lincoln · ⚠️ לפי AWS D1.1: ייבוש חוזר פעם אחת בלבד. אלקטרודה שנרטבה: לזרוק · קופסה אטומה: אין צורך בייבוש לפני השימוש'},
  {icon:'⚡',cat:'ריתוך',he:'Pipeline Welding — E6010 Root',en:'Pipeline Welding E6010 Root Pass Deep Penetration Drag Technique Hot E8010-P1 E7',tab:'welding',sub:'stick',def:'שורש: E6010, חדירה עמוקה · מעבר חם: E7010 או E8010, מיד אחרי השורש · מילוי וכיסוי: תאית, או דל מימן בפלדות חזקות · תקן: API 1104, ASME B31.3 · כיוון: כלפי מטה: מהיר. כלפי מעלה: חדירה טובה יותר'},
  {icon:'⚡',cat:'ריתוך',he:'FCAW — Flux-Cored Arc Welding',en:'FCAW Flux-Cored Arc Welding AWS A5.20 ISO FCAW-S Self-Shielded FCAW-G Gas-Shield',tab:'welding',sub:'fcaw',def:'תקן: AWS A5.20, ISO 17632 · E71T-1C: גז 100% CO2, DC+ · E71T-1M: גז 75–80% Ar, השאר CO2, DC+ · E71T-8: מיגון עצמי, בלי גז, DC− · חוזק, E71T-1: מתיחה 480–655 MPa, כניעה 400 MPa לפחות · שימוש: מבנים, גשרים, ספינות'},
  {icon:'⚡',cat:'ריתוך',he:'SAW — Submerged Arc Welding',en:'SAW Submerged Arc Welding AWS A5.17 ISO Deposition kg/h',tab:'welding',sub:'fcaw',def:'תקן: AWS A5.17, ISO 14171 · זרם, תיל 3 mm: 280–650 A · זרם, תיל 4 mm: 350–900 A · תיל אחד, 4 mm: 6.5–15 kg לשעה · שני תילים, 4 mm: 18.7–29 kg לשעה · שלושה תילים, 4 mm: 32 kg לשעה'},
  {icon:'⚡',cat:'ריתוך',he:'MCAW + Metal-Cored Wire',en:'MCAW Metal-Cored Wire Flux Ar/25 CO2 C25 Spatter FCAW. ER70S-6',tab:'welding',sub:'fcaw',def:'עיקרון: תיל חלול עם אבקת מתכת, כמעט בלי סיגים · תקן: AWS A5.18 · גז: 75–80% Ar, השאר CO2 · חוזק, E70C-6M: מתיחה כ-480 MPa לפחות, כלומר 70 ksi · שימוש: קווי רובוט, תפרים ארוכים'},
  {icon:'⚡',cat:'ריתוך',he:'Laser Beam Welding — LBW',en:'Laser Beam Welding LBW CO2 YAG Fiber Disk m/min',tab:'welding',sub:'special',def:'מקור: לייזר סיב, דיסק או CO2 · עובי: פלדה עד 20 mm בבניית ספינות · מרווח מותר: כ-10% מעובי החומר · שימוש: רכב, תעופה, רפואה, ספינות · יצרנים: TRUMPF, IPG, Coherent'},
  {icon:'⚡',cat:'ריתוך',he:'Electron Beam Welding — EBW',en:'Electron Beam Welding EBW Energy Density mbar',tab:'welding',sub:'special',def:'עיקרון: קרן אלקטרונים מהירה, בתוך תא ואקום · עומק: פלדה עד 300 mm במעבר אחד, במכונות של 100 kW · רוב העבודות: 1–20 mm · ואקום: כ-10⁻³ mbar לעובי גדול. בלחץ מופחת: 1–10 mbar, עד 150 mm · שימוש: טורבינות, תעופה, גרעין'},
  {icon:'⚡',cat:'ריתוך',he:'Friction Stir Welding — FSW',en:'Friction Stir Welding FSW Shinkansen Boeing SpaceX',tab:'welding',sub:'special',def:'עיקרון: כלי מסתובב מחמם בחיכוך ומערבב את החומר במצב מוצק · חומרים: אלומיניום בעיקר. גם מגנזיום ונחושת · יתרון: אין סדקי התמצקות, גם בסגסוגות שקשה לרתך בקשת · שימוש: רכבות, ספינות, תעופה, מכלים · מגבלה: כוח גדול, הידוק חזק, וחור בסוף התפר'},
  {icon:'⚡',cat:'ריתוך',he:'Resistance Welding — RSW/RSEW',en:'Resistance Welding RSW/RSEW RSW Spot Nugget. RSEW Seam Projection',tab:'welding',sub:'special',def:'נקודה: אלקטרודות נחושת לוחצות, והזרם ממיס גרעין בין הפחים · זרם: לדוגמה 5–16 kA · זמן: 5–40 מחזורים של 60 Hz, כלומר 0.08–0.67 s · תפר: גלגלים, נקודות חופפות, תפר אטום · בליטה: בליטה בחלק מרכזת את הזרם · שימוש: 4,000–6,000 נקודות במרכב של רכב'},
  {icon:'⚡',cat:'ריתוך',he:'Plasma Arc Welding — PAW',en:'Plasma Arc Welding PAW Energy Density Keyhole Mode Current Full Penetration. Mel',tab:'welding',sub:'special',def:'עיקרון: קשת שעוברת דרך נחיר נחושת צר ומתרכזת · מיקרו: 0.1–15 A, פח מ-0.1 mm · בינוני: 15–200 A · חור מפתח: מעל 100 A. עד 10 mm נירוסטה במעבר אחד · גז: פלזמה: Ar. מגן: Ar, ובנירוסטה גם Ar עם H2'},
  {icon:'⚡',cat:'ריתוך',he:'Laser-MIG Hybrid — LAHW',en:'Laser-MIG Hybrid LAHW MIG Synergistic Deposition Rate Gap Tolerance Laser',tab:'welding',sub:'special',def:'עיקרון: לייזר וקשת MIG/MAG באותו אמבט · מרווח, פלדה 8 mm: עד 0.8 mm, ועם בקרה מסתגלת 1.2 mm · יתרון: חדירה של לייזר, עם סבילות למרווח ומילוי של קשת · שימוש: ספינות, רכבות, לוחות'},
  {icon:'⚡',cat:'ריתוך',he:'הכנת קצה — Edge Preparation',en:'Edge Preparation V-Groove mm. Root Gap Face Double-V U-Groove Filler CNC',tab:'welding',sub:'prep',def:'V, צינור טיפוסי: 60°, מרווח שורש 1–2 mm, פני שורש 0–1.5 mm · V כפול: לעובי גדול, עם גישה משני הצדדים. פחות מילוי ועיוות · U, J: פחות מילוי בעובי גדול, אבל דורש עיבוד שבבי · קצה ישר: לפחים דקים, בלי הכנה · פני שורש: מונעים שריפה דרך השורש · מרווח…'},
  {icon:'⚡',cat:'ריתוך',he:'Interpass Temperature — בין-מעברים',en:'Interpass Temperature C-Steel Max Austenitic sensitization Duplex',tab:'welding',sub:'prep',def:'נירוסטה אוסטניטית: עד כ-150°C · דופלקס, סופר דופלקס: עד 150°C · 17-4PH: עד 200°C · 1¼Cr-½Mo (P11): עד 300°C · 2¼Cr-1Mo, P91: עד 350°C · מדידה: מד מגע או גיר טמפרטורה, ליד התפר'},
  {icon:'⚡',cat:'ריתוך',he:'Weld Sequence — רצף ריתוך',en:'Weld Sequence Back-Step Symmetric Skip Heat Input',tab:'welding',sub:'prep',def:'צעד לאחור: כל קטע מרותך נגד כיוון ההתקדמות · סימטרי: לסירוגין משני צדי הציר, כדי שהכיווץ יתקזז · דילוג: קטעים מרוחקים, כדי לפזר את החום · הטיה מראש: מציבים בזווית הפוכה לעיוות הצפוי'},
  {icon:'⚡',cat:'ריתוך',he:'Preheating — טמפ. מוקדמת',en:'Preheating Martensite Hydrogen Cracking IIW Mn/6 CET Ni/40',tab:'welding',sub:'preheat',def:'שווה ערך פחמן: CE = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 · A36, עד 19 mm: 0°C לפחות, בתהליך דל מימן · A36, 19–38 mm: 10°C, ובאלקטרודה רגילה 65°C · A36, 38–64 mm: 65°C, ובאלקטרודה רגילה 110°C · A36, מעל 64 mm: 110°C, ובאלקטרודה רגילה 150°C · 4140:…'},
  {icon:'⚡',cat:'ריתוך',he:'PWHT — Post Weld Heat Treatment',en:'PWHT Post Weld Heat Treatment Carbon Steel per Low Alloy Cr-Mo P11 P22 P91 Cr-1M',tab:'welding',sub:'preheat',def:'פלדת פחמן, P-No. 1: 595°C לפחות, שעה לכל 25 mm · 1¼Cr-½Mo (P11): 650–700°C, שעה לכל 25 mm · 2¼Cr-1Mo (P22): 680–720°C, לפחות שעתיים · P91: 730–760°C, לפחות שעתיים · 304, 316: לרוב בלי. החזקה ב-427–760°C פוגעת בעמידות הקורוזיה · דופלקס: בלי. החימום…'},
  {icon:'⚡',cat:'ריתוך',he:'פגמי ריתוך — Welding Defects',en:'Welding Defects Porosity Lack Fusion Speed Angle Undercut Amperage',tab:'welding',sub:'defects',def:'נקבוביות: לחות, לכלוך או מיגון גז לקוי. ניקוי, ייבוש ובדיקת הגז · חוסר היתוך: חום נמוך, מהירות גבוהה או זווית לא נכונה · חתירה: זרם או מהירות גבוהים, קשת ארוכה · סדק חם: בהתמצקות. גופרית, זרחן ומכתש בסוף התפר · סדק קר: מימן, מבנה קשה ומאמץ. חימום…'},
  {icon:'⚡',cat:'ריתוך',he:'NDT — בדיקות לא הרסניות',en:'NDT Visual ISO WeldGauge Dye Pen SS/Al/Ti Mag Particle',tab:'welding',sub:'defects',def:'VT, חזותית: ISO 17637. תמיד ראשונה · PT, נוזל חודר: ISO 3452. סדקים פתוחים לפני השטח, גם בלא מגנטי · MT, מגנטית: ISO 17638. פני השטח וקרוב אליהם, בפלדה מגנטית · UT, אולטרסאונד: ISO 17640. פגמים פנימיים, סדקים וחוסר היתוך · RT, רדיוגרפיה: ISO…'},
  {icon:'⚡',cat:'ריתוך',he:'Weld Qualification — WPS/PQR/WPQ',en:'Weld Qualification WPS/PQR/WPQ WPS Welding Procedure Specification PQR Record WP',tab:'welding',sub:'defects',def:'WPS: הוראת הריתוך: כל המשתנים שהמרתך עובד לפיהם · PQR: תיעוד ריתוך הניסוי ובדיקותיו, שמאשר את ה-WPS · WPQ: הסמכת המרתך · ASME IX: כלי לחץ וצנרת. חומרים בקבוצות P-Number · AWS D1.1: מבני פלדה. אפשר WPS מאושר מראש, בלי PQR · ISO 15614: חלק 1: פלדה…'},
  {icon:'⚡',cat:'ריתוך',he:'פלדות — יכולת ריתוך',en:'Low Alloy Preheat. ER80S-D2 E7018-A1 Preheat E12018-M H13 Tool Steel Filler. PWH ריתוכיות',tab:'welding',sub:'materials',def:'דלת פחמן: קלה לריתוך. ER70S-6 או E7018 · 4130, דופן דקה: עד 3 mm: לרוב בלי חימום. ER80S-D2 או ER70S-2 · 4130, 4140, 4340: 204–316°C, חומר דל מימן, הפגת מאמצים אחרי · H13: 325°C לפחות, מילוי QRO 90, הרפיה אחרי · Maraging 300: TIG בלי חימום מוקדם,…'},
  {icon:'⚡',cat:'ריתוך',he:'נירוסטה — ריתוך SS',en:'ER308L/316L. EWG TIG. O2. Interpass Duplex ER2209. ER630. Solution PWHT',tab:'welding',sub:'materials',def:'304, 316: ER308L, ER316L. בין מעברים עד כ-150°C · דופלקס 2205: ER2209. בין מעברים עד 150°C, בלי טיפול חום אחרי · 17-4PH: לרוב בלי חימום. לחוזק: 750°C, קירור, ואז 550°C · 410: חימום 200–300°C, קירור מלא, ואז טיפול חום · נירוסטה לפלדת פחמן: ER309L'},
  {icon:'⚡',cat:'ריתוך',he:'אלומיניום — ריתוך Al',en:'ER4043 MIG/TIG. Cracking. ER5356 Hot Crack sensitive Susceptible Cracking',tab:'welding',sub:'materials',def:'6061: ER4043: פחות סדקים. ER5356: חזק יותר, ומתאים לאלגון · 5083, 5086: ER5183, ER5356 או ER5556. לא ER4043 · 2024, 7075: נחשבות לא רתיכות בקשת לחלק עמוס: נסדקות. FSW מתאים · TIG: AC, 100% Ar · הכנה: ניקוי שומן, ואז הסרת תחמוצת במברשת נירוסטה נפרדת'},
  {icon:'⚡',cat:'ריתוך',he:'חומרים מיוחדים — Ti/Ni/Cu',en:'Ti/Ni/Cu Titanium TIG Ar. Trailing Shield Inconel ERNiCrMo-3. Low Heat Input. In',tab:'welding',sub:'materials',def:'טיטניום: TIG או פלזמה, 100% Ar, גם על השורש ועל התפר החם מאחור · צבע התפר: כסוף: מיגון טוב. כחול, אפור או לבן: זיהום, בודקים לפי התקן · Inconel 625: ERNiCrMo-3, חום נמוך, ניקיון קפדני · נחושת: חימום מוקדם בחלק עבה, כי החום בורח. או הלחמת MIG ב-CuSi3'},
  {icon:'🔩',cat:'הברגות',he:'ISO Metric Coarse — גס (הנפוץ)',en:'ISO Metric Coarse DIN JIS B0205 M10 Included Angle',tab:'threads',sub:'iso',def:'סימון: M10, בלי צעד: הצעד הגס מובן מאליו · M3: צעד 0.5, ליבה 2.459, קידוח 2.5 mm · M6: צעד 1.0, ליבה 4.917, קידוח 5.0 mm · M10: צעד 1.5, ליבה 8.376, קידוח 8.5 mm · M20: צעד 2.5, ליבה 17.294, קידוח 17.5 mm · נוסחאות: ליבה: d − 1.0825 × P. קידוח: d − P'},
  {icon:'🔩',cat:'הברגות',he:'Tolerance Classes — דרגות סבילות ISO',en:'Tolerance Classes ISO Nut Standard Internal. Bolt External. Close Fit. Clearance',tab:'threads',sub:'iso',def:'המספר: דרגת הסבולת. נמוך הוא הדוק · האות: המרווח מהמידה הנומינלית. H ו-h: בלי מרווח. g: מרווח קטן. e: מרווח גדול · רגיל: 6H לאום, 6g לבורג · הדוק: 5H לאום, 4h לבורג · גס: 7H לאום, 8g לבורג · לפני ציפוי עבה: 6e או 6f לבורג, כדי להשאיר מקום לשכבה'},
  {icon:'🔩',cat:'הברגות',he:'UNC — Unified National Coarse',en:'UNC Unified National Coarse ASME B1.1 SAE J475 TPI ISO',tab:'threads',sub:'un',def:'סימון: 1/4-20 UNC: קוטר באינץ׳, שיניים לאינץ׳, סדרה · זווית: 60° · 1/4-20: קידוח #7, כלומר 5.105 mm · 3/8-16: קידוח 5/16, כלומר 7.938 mm · 1/2-13: קידוח 27/64, כלומר 10.716 mm · 1-8: קידוח 7/8, כלומר 22.225 mm'},
  {icon:'🔩',cat:'הברגות',he:'UNF — Unified National Fine',en:'UNF Unified National Fine TPI. Tap Drill',tab:'threads',sub:'un',def:'סימון: 1/4-28 UNF · 1/4-28: קידוח #3, כלומר 5.410 mm · 3/8-24: קידוח Q, כלומר 8.433 mm · 1/2-20: קידוח 29/64, כלומר 11.509 mm · מול UNC: ליבה עבה יותר, ועמידות טובה יותר להשתחררות'},
  {icon:'🔩',cat:'הברגות',he:'UNEF + UN Special',en:'UNEF Special Extra Fine. High TPI. Precision instruments TPI',tab:'threads',sub:'un',def:'UNEF: סדרה עדינה במיוחד, לדופן דקה ולכוונון · דוגמה: 1/4-32 UNEF: 32 שיניים לאינץ׳, מול 28 ב-UNF · UN: מספר שיניים קבוע לכל הקטרים, למשל 8-UN · UNS: שילוב מיוחד, מחוץ לסדרות'},
  {icon:'🔩',cat:'הברגות',he:'BSPP — British Standard Pipe Parallel',en:'BSPP British Standard Pipe Parallel ISO G1/2 Whitworth',tab:'threads',sub:'bsp',def:'סימון: G1/2: המספר הוא גודל הצינור, לא הקוטר · זווית: 55°, ולא 60° כמו המטרית · G1/4: 19 לאינץ׳, קוטר 13.157, קידוח 11.8 mm · G1/2: 14 לאינץ׳, קוטר 20.955, קידוח 19.0 mm · G3/4: 14 לאינץ׳, קוטר 26.441, קידוח 24.5 mm · G1: 11 לאינץ׳, קוטר 33.249,…'},
  {icon:'🔩',cat:'הברגות',he:'BSPT — British Standard Pipe Taper',en:'BSPT British Standard Pipe Taper ISO R1/2 Rc1/2 Seal',tab:'threads',sub:'bsp',def:'סימון: R: חיצונית חרוטית. Rc: פנימית חרוטית. Rp: פנימית מקבילה · זווית: 55° · שיפוע: 1:16 בקוטר · R1/4: 19 לאינץ׳, קוטר 13.157 mm במישור המדידה · R1/2: 14 לאינץ׳, קוטר 20.955 mm · R1: 11 לאינץ׳, קוטר 33.249 mm'},
  {icon:'🔩',cat:'הברגות',he:'NPT/NPTF — National Pipe Taper (USA)',en:'NPT/NPTF National Pipe Taper USA ASME B1.20.1 NPT B1.20.3 NPTF TPI-NPT BSPT',tab:'threads',sub:'bsp',def:'סימון: 1/2-14 NPT: גודל צינור, שיניים לאינץ׳ · שיפוע: 1:16, כמו BSPT · 1/4-18 NPT: קידוח 7/16, כלומר 11.11 mm · 1/2-14 NPT: קידוח 23/32, כלומר 18.26 mm · NPTF: ASME B1.20.3. הפסגות נמעכות ואוטמות בלי חומר איטום'},
  {icon:'🔩',cat:'הברגות',he:'Rc vs G — מה לבחור?',en:'BSPP Parallel. O-Ring. Reusable R/Rc BSPT Taper. Self-Seal. PTFE Tape',tab:'threads',sub:'bsp',def:'G, מקבילה: איטום באטם או בטבעת O. מפרקים ומרכיבים שוב ושוב · R, Rc, חרוטית: איטום בחוטים עם חומר איטום. לחיבור קבוע · הידראוליקה: G עם אטם, ולא סרט PTFE: חתיכות הסרט סותמות שסתומים · שילוב: R חיצונית יכולה להיכנס ל-G פנימית, אבל האיטום לא מובטח'},
  {icon:'🔩',cat:'הברגות',he:'Acme Thread — בורג הובלה (USA)',en:'Acme Thread USA ASME B1.5 B1.8 Stub Included TPI-Acme הנעה',tab:'threads',sub:'acme',def:'סימון: 1-5 Acme: קוטר 1, 5 שיניים לאינץ׳, צעד 5.08 mm · זווית: 29° · General Purpose, G: מרווח בכל הקטרים. לשימוש כללי · Centralizing, C: הקוטר החיצוני מרכז את הבורג. ליישור טוב יותר · Stub Acme: ASME B1.8, שן נמוכה · שימוש: ברגי הובלה, מלחציים,…'},
  {icon:'🔩',cat:'הברגות',he:'Trapezoidal Tr — מטרי אירופי',en:'Trapezoidal ISO DIN Included Acme Tr10 Pitch',tab:'threads',sub:'acme',def:'זווית: 30°, מול 29° ב-Acme · Tr10×2: הליכה 2 mm, קוטר פסיעה 9.0 mm · Tr16×4: הליכה 4 mm, קוטר פסיעה 14.0 mm · כמה התחלות: Tr16×8(P4): הליכה 8, צעד 4, שתי התחלות · נוסחה: קוטר פסיעה: d − 0.5 × P · שימוש: מחרטות, מכבשים, מנגנוני הזזה'},
  {icon:'🔩',cat:'הברגות',he:'Ball Screw — בורג כדורים',en:'Ball Screw Efficiency Acme Lead Accuracy mm/300mm בורג כדורי',tab:'threads',sub:'acme',def:'עיקרון: כדוריות מתגלגלות בין הבורג לאום, במקום החלקה · C3: סטייה עד 8 µm לכל 300 mm · C5: סטייה עד 18 µm לכל 300 mm · C0, C1: 3.5 ו-5 µm לכל 300 mm · C7 עד C10: נמדדים אחרת: שגיאת מהלך כוללת ל-300 mm · חופש: מבטלים בדריכה מוקדמת של האום'},
  {icon:'🔩',cat:'הברגות',he:'Square Thread — הברגה מרובעת',en:'Square Thread Efficiency Self-Locking ברגים',tab:'threads',sub:'acme',def:'זווית: 0°, דפנות ניצבות · יתרון: אין כוח רדיאלי על האום, והחיכוך קטן מ-Acme · מגבלה: קשה לייצר במברז או בכרסום, והשן חלשה ברגל · שימוש: מכבשים ומגבהים ישנים · התחליף: Acme, טרפזית או בורג כדורים'},
  {icon:'🔩',cat:'הברגות',he:'Buttress Thread — לחץ חד-כיווני',en:'Buttress Thread ASME B1.9 Load Flank Trail',tab:'threads',sub:'special',def:'זווית: 7° בצד העמוס, 45° בצד השני · יתרון: הצד העמוס כמעט ניצב לציר, ולכן הכוח הרדיאלי קטן · מגבלה: חלשה בכיוון ההפוך. חובה להרכיב בכיוון הנכון · שימוש: מכבשים, מגבהים, צינורות קידוח, סגרי לחץ'},
  {icon:'🔩',cat:'הברגות',he:'NPSC/NPSM — Pipe Thread Straight',en:'NPSC/NPSM Pipe Thread Straight NPSM Mechanical O-Ring Seal NPSC Coupling NPT Ext',tab:'threads',sub:'special',def:'NPSC: פנימית מקבילה במצמדי צינור. מקבלת הברגת NPT חיצונית, עם חומר איטום · NPSM: חיבור מכני חופשי. האיטום באטם או בקונוס, לא בחוטים · NPSL: חיבור רופף, לאומי נעילה · NPSH: מצמדי צינור גמיש, ASME B1.20.7'},
  {icon:'🔩',cat:'הברגות',he:'Spark Plug Thread — מצתים',en:'Spark Plug Thread M14 M18 M10 בוגיות',tab:'threads',sub:'special',def:'M14×1.25: הנפוצה ברכב · M12×1.25: מנועים חדשים וצפופים · M10×1.0: אופנועים · M18×1.5: מנועים גדולים וישנים · האיטום: דסקית או מושב חרוטי. לא מחליפים ביניהם'},
  {icon:'🔩',cat:'הברגות',he:'Watchmaker Threads — שעונים ומכשור',en:'Watchmaker Threads Swiss M0.3-M1.6 ISO Metric British Association. mm. Pitch שעונאים',tab:'threads',sub:'special',def:'BA: הברגה בריטית לחלקים קטנים. מספר גבוה הוא בורג קטן · 0BA: קוטר 6.0 mm, צעד 1.0 mm · 8BA: קוטר 2.2 mm, צעד 0.43 mm · זווית: 47.5°, ולכן לא מתחלפת עם מטרית · שימוש: מכשור ישן, מודלים, שעונים'},
  {icon:'🔩',cat:'הברגות',he:'Worm Gear Thread — תולעת',en:'Worm Gear Thread AGMA ISO Pressure Angle Lead Self-Locking תולעת',tab:'threads',sub:'special',def:'תקן: AGMA 6022, AGMA 6034 · יחס: שיני הגלגל חלקי מספר ההתחלות. התחלה אחת, 40 שיניים: 40:1 · זווית הובלה: גדולה יותר נותנת נצילות גבוהה יותר · נעילה עצמית: תלויה בזווית ובחיכוך. רעידות מבטלות אותה'},
  {icon:'🔩',cat:'הברגות',he:'ACME-Stub + Left-Hand',en:'ACME-Stub Left-Hand L.H. Lathe Leadscrew Stub Acme Depth Full Height Strength RH',tab:'threads',sub:'special',def:'הברגה שמאלית: מתהדקת נגד כיוון השעון · סימון: M10×1.5-LH. באמריקאית: 1/2-13 UNC-LH · מתי: כשסיבוב העבודה היה פותח הברגה ימנית, כמו בצד אחד של ציר משחזת · ⚠️ בלוני גז: גז דליק: בדרך כלל שמאלית. חמצן: ימנית · Stub Acme: שן נמוכה מ-Acme רגיל. לדופן…'},
  {icon:'🔩',cat:'הברגות',he:'UNJ — Unified Inch (Aerospace)',en:'UNJ Unified Inch Aerospace ASME B1.15 MIL-S-8879 Root Radius V-Sharp Fatigue Lif',tab:'threads',sub:'aero',def:'רדיוס השורש: חובה, 0.15011 × P עד 0.18042 × P · דוגמה: 28 לאינץ׳: 0.136–0.164 mm · סימון: 1/4-28 UNJF · חומרים: טיטניום, Inconel, פלדה בחוזק גבוה · שימוש: מחברים בתעופה'},
  {icon:'🔩',cat:'הברגות',he:'MJ — Metric Aerospace Thread',en:'Metric Aerospace Thread ISO NAS ASME B1.21M Root Radius Sharp MJ10 Pitch',tab:'threads',sub:'aero',def:'רדיוס השורש: חובה, 0.15011 × P עד 0.18042 × P · דוגמה: צעד 1.5: 0.225–0.271 mm · סימון: MJ10×1.5: תמיד עם הצעד · שימוש: מחברים בתעופה, במערכת מטרית'},
  {icon:'🔩',cat:'הברגות',he:'Locking Features — נעילת ברגים',en:'Locking Features Nylon Insert Nylock ISO Reuse All-Metal Nut Stover/Oval Distort',tab:'threads',sub:'aero',def:'אום ניילון: ISO 7040. מומנט נעילה מהניילון. לא לטמפרטורה גבוהה, ושימוש חוזר מוגבל · אום מתכת: קצה מעוות שלוחץ על הבורג. מתאים לחום · תיל אבטחה: מונע סיבוב לאחור. נפוץ בתעופה · דסקיות טריז: זוג דסקיות משופעות. סיבוב פתיחה מגדיל את המתיחה. דוגמה:…'},
  {icon:'🔩',cat:'הברגות',he:'Thread Inserts — תותבי הברגה',en:'Thread Inserts Helicoil STI Stainless Spring Insert. M3-M30. NASM Keensert Solid הליקויל',tab:'threads',sub:'aero',def:'סליל תיל: סליל נירוסטה, כמו Helicoil. צריך מברז STI מיוחד · תותב מלא: תותב עם פינים נעוצים, כמו Keensert. לעומס גבוה ולתיקון · קידוח: גדול מקידוח רגיל לאותה הברגה. רק לפי טבלת היצרן · שימוש: אלומיניום ומגנזיום, פירוק חוזר, תיקון הברגה פגומה'},
  {icon:'🔩',cat:'הברגות',he:'Tapping — הברזה ידנית/במכונה',en:'Tapping Taper Tap Plug Bottom',tab:'threads',sub:'tapping',def:'מברז ראשון (Taper): 8–10 שיניים בכניסה. קל להתחיל · מברז ביניים (Plug): 3–5 שיניים בכניסה. הנפוץ · מברז תחתית (Bottoming): כ-1.5 שיניים. קרוב לתחתית · חוד ספירלי: דוחף שבבים קדימה. חור עובר · חריץ ספירלי: מוציא שבבים החוצה. חור עיוור · מברז מעצב:…'},
  {icon:'🔩',cat:'הברגות',he:'Thread Milling — כרסום הברגה',en:'Thread Milling End Mill Helical Path Profile Tap Accuracy',tab:'threads',sub:'tapping',def:'עיקרון: כרסום בתנועה סלילית: סיבוב שלם וצעד אחד בציר · כלי אחד: מתאים לכל קוטר באותו צעד. כלי עם שן אחת מתאים גם לכמה צעדים · יתרון: מידה מכווננת בתיקון רדיוס, שבב קצר, ימנית ושמאלית · אם הכלי נשבר: הוא יוצא מהחור, והחלק ניצל · מגבלה: איטי יותר…'},
  {icon:'🔩',cat:'הברגות',he:'Drill + Tap Sizes — מדריך מהיר',en:'Drill Tap Sizes Engage',tab:'threads',sub:'tapping',def:'M3×0.5: 2.5 mm · M4×0.7: 3.3 mm · M5×0.8: 4.2 mm · M6×1.0: 5.0 mm · M8×1.25: 6.8 mm · M10×1.5: 8.5 mm · M12×1.75: 10.2 mm · עומק השקעה: פלדה: לפחות קוטר אחד. ברזל יציקה ופליז: 1.5 קטרים. אלומיניום: 2'},
  {icon:'🔩',cat:'הברגות',he:'Lubrication + Speeds',en:'Lubrication Speeds Brass m/min. Kerosene Soluble C-Steel Sulphurized Oil Tap Mag',tab:'threads',sub:'tapping',def:'אלומיניום: 12–20 m/min · פלדת פחמן: 15–24 m/min, עד 0.45% C · נירוסטה 316: 4–5 m/min, עם שמן חיתוך · טיטניום: 3–12 m/min, קירור בשפע · המרה: n = 1000 × Vc / (π × d). M10 ב-15 m/min: 477 RPM'},
  {icon:'🔩',cat:'הברגות',he:'Torque — מומנט הידוק',en:'Torque Nut Factor Anti-Seize שימון',tab:'threads',sub:'torque',def:'משתנים: T ב-N·m, F הוא כוח ההידוק ב-N, d ב-m · יבש, בלי ציפוי: K = 0.30 · מצופה אבץ: K = 0.20 · משומן: K = 0.18 · מצופה קדמיום: K = 0.16 · Anti-Seize: K = 0.12 · דוגמה: M10, 50 N·m: K = 0.20: 25 kN. K = 0.12: 41.7 kN'},
  {icon:'🔩',cat:'הברגות',he:'Property Classes — דרגות ברגים מטריים',en:'Property Classes MPa Rp0 Proof Load',tab:'threads',sub:'torque',def:'קריאת הסימון: 8.8: מתיחה 8 × 100 = 800 MPa, והכניעה 0.8 ממנה, 640 MPa · 4.6: מתיחה 400, כניעה 240 MPa · 5.8: מתיחה 520, כניעה 420 MPa · 8.8 עד M16: מתיחה 800, כניעה 640 MPa, 22–32 HRC · 8.8 מעל M16: מתיחה 830, כניעה 660 MPa, 23–34 HRC · 10.9:…'},
  {icon:'🔩',cat:'הברגות',he:'SAE Bolt Grades — USA',en:'SAE Bolt Grades USA Grade MPa. Metric. Radial Lines',tab:'threads',sub:'torque',def:'Grade 2, עד 3/4: בלי קווים. מתיחה 510, כניעה 393 MPa · Grade 5, עד 1: 3 קווים. מתיחה 827, כניעה 634, הוכחה 586 MPa · Grade 5, מעל 1: מתיחה 724, כניעה 558 MPa · Grade 8: 6 קווים. מתיחה 1034, כניעה 896, הוכחה 827 MPa · ההשוואה למטרי: Grade 5 קרוב…'},
  {icon:'🔩',cat:'הברגות',he:'VDI 2230 — Bolt Joint Analysis',en:'VDI Bolt Joint Analysis Clamp Force Fatigue Life Embedding Scatter Torque Wrench',tab:'threads',sub:'torque',def:'VDI 2230 Fatigue. חישוב מקיף של חיבור בורג: Clamp Force, Fatigue Life, התיישבות (Embedding), פיזור (Scatter)'}
,
  // === BEARINGS ===
  {icon:'⚙️',cat:'מסבים',he:'Deep Groove Ball — כדורים מחורץ עמוק',en:'Deep Groove Ball',tab:'bearings',sub:'types',def:'עומס רדיאלי: טוב · עומס צירי: בשני הכיוונים, מוגבל · מהירות: גבוהה. חיכוך נמוך · דוגמה, 6205: סדרת מידות 2, קדח 25, קוטר חיצוני 52, רוחב 15 mm · שימוש: מנועים חשמליים, משאבות, תיבות הילוכים'},
  {icon:'⚙️',cat:'מסבים',he:'Angular Contact Ball — קשר זוויתי',en:'Angular Contact Ball',tab:'bearings',sub:'types',def:'בזוגות! זוויות מגע: 15° · 25° · 40° — ↑זווית=↑צירית · עומס רדיאלי: ⭐⭐⭐ — טוב · עומס צירי: ⭐⭐⭐⭐ — כיוון אחד'},
  {icon:'⚙️',cat:'מסבים',he:'Tapered Roller — מסב גלילים חרוטיים',en:'Tapered Roller',tab:'bearings',sub:'types',def:'עומס רדיאלי: גבוה · עומס צירי: גבוה, בכיוון אחד לכל מסב · מהירות: בינונית · זווית מגע: רוב הסדרות 10–23°. תלולה: כ-28° · שימוש: גלגלי רכב, דיפרנציאל, צירי מכונה'},
  {icon:'⚙️',cat:'מסבים',he:'Cylindrical Roller — מסב גלילים גליליים',en:'Cylindrical Roller NJ/NF',tab:'bearings',sub:'types',def:'רדיאל גבוה עומס רדיאלי: ⭐⭐⭐⭐⭐ — גבוה מאוד! · NU — עומס צירי: ❌ — ללא בכלל · NJ/NF — עומס צירי: ⭐⭐ — כיוון אחד'},
  {icon:'⚙️',cat:'מסבים',he:'Spherical Roller — מסב גלילים כדוריים',en:'Spherical Roller',tab:'bearings',sub:'types',def:'עומס רדיאלי: כבד מאוד · עומס צירי: בשני הכיוונים · יישור עצמי: 1.5–3.5°, לפי הסדרה · סדרה 222, 223: 222: 1.5–2°. 223: 3° · דגם אטום: עד כ-0.5° בלבד · שימוש: מכרות, נייר, מסועים, ציוד כבד'},
  {icon:'⚙️',cat:'מסבים',he:'Self-Aligning Ball — כדורים מיישר עצמי',en:'Self-Aligning Ball',tab:'bearings',sub:'types',def:'עומס רדיאלי: נמוך עד בינוני · עומס צירי: מוגבל מאוד · יישור עצמי: 2.5–3°, לפי הסדרה · דגם אטום: עד 1.5° · חיכוך: הנמוך ביותר בין מסבי הגלגול, לפי SKF · שימוש: צירים ארוכים, חקלאות, בתי מסב'},
  {icon:'⚙️',cat:'מסבים',he:'Thrust Ball — צירי כדורים',en:'Thrust Ball xxx',tab:'bearings',sub:'types',def:'צירי בלבד! עומס רדיאלי: ❌ — אסור לחלוטין! · עומס צירי: ⭐⭐⭐⭐ — כיוון אחד (יחידי) / שניים (כפול) · סידורים: 51xx'},
  {icon:'⚙️',cat:'מסבים',he:'Needle Roller — מסב מחט',en:'Needle Roller L/D',tab:'bearings',sub:'types',def:'עומס רדיאלי: גבוה מאוד יחסית לגובה · עומס צירי: אין · NA: עם טבעת פנימית. כשאי אפשר להקשות את הציר · NK, RNA: בלי טבעת פנימית. המחטים רצות על הציר · HK: כוס דקה משוכה, נלחצת לקדח · שימוש: ארכובה, מפרק אוניברסלי, תיבות הילוכים'},
  {icon:'⚙️',cat:'מסבים',he:'CARB / Toroidal — טורואידי',en:'CARB Toroidal',tab:'bearings',sub:'types',def:'SKF פטנט עומס רדיאלי: ⭐⭐⭐⭐⭐ — גבוה מאוד · יישור עצמי: ⭐⭐⭐⭐⭐ — מלא! זווית + אורך · הזזה צירית: ⭐⭐⭐⭐⭐ — חופשי לח'},
  {icon:'⚙️',cat:'מסבים',he:'שלבי בחירת מסב',en:'RPM ndm L10h',tab:'bearings',sub:'selection',def:'1. עומסים: רדיאלי, צירי, כיוון, הלמים · 2. מהירות: סיבובים לדקה, ו-n × dm לבחירת הסיכה · 3. חיים נדרשים: לדוגמה 15,000–30,000 שעות למכונה שעובדת 8–16 שעות ביום · 4. עומס שקול: P = X × Fr + Y × Fa · 5. גודל: C / P = (60 × n × L10h / 10⁶)^(1/p) ·…'},
  {icon:'⚙️',cat:'מסבים',he:'עומס שקול P — Equivalent Dynamic Load',en:'Equivalent Dynamic Load Fa/Fr catalog',tab:'bearings',sub:'selection',def:'X — גורם רדיאלי: 1.0 אם Fa/Fr ≤ e · 0.56 אם Fa/Fr > e · Y — גורם צירי: 0 אם Fa/Fr ≤ e · מ-catalog אם > e · e, מסב כדורים: 0.19–0.44, עולה עם f0 × Fa / C0 · דוגמה: Fr = 5 kN, Fa = 1 kN, e = 0.30: היחס 0.2 קטן מ-e, ולכן P = 5 kN · Static P0: P0 =…'},
  {icon:'⚙️',cat:'מסבים',he:'Clearance — מרווח פנימי',en:'Clearance Preload Normal לוז',tab:'bearings',sub:'selection',def:'C2: קטן מהרגיל · CN: רגיל. לא מסומן על המסב · C3: גדול מהרגיל. להתאמת לחץ חזקה או לטבעת פנימית חמה · C4: גדול מ-C3 · C5: גדול מ-C4'},
  {icon:'⚙️',cat:'מסבים',he:'דיוק מסב — Precision Class',en:'Precision Class Normal CNC',tab:'bearings',sub:'selection',def:'P0: רגיל, לא מסומן. מקביל ל-ABEC 1 · P6: ABEC 3. מכונות כלליות מדויקות · P5: ABEC 5. צירי מכונות כלים · P4: ABEC 7. צירים מהירים ומדויקים · P2: ABEC 9. מכשור'},
  {icon:'⚙️',cat:'מסבים',he:'מסב לטמפרטורות קיצוניות',en:'Stabilization S0 S1 S2 S3',tab:'bearings',sub:'selection',def:'Stabilization S0: עד 150°C · Stabilization S1: עד 200°C · Stabilization S2: עד 250°C · Stabilization S3: עד 300°C · Stainless 440C: עד 300°C, עם חומר סיכה מתאים · Si3N4, קרמי מלא בלי כלוב: מעל 800°C · ZrO2, קרמי מלא בלי כלוב: עד 400°C'},
  {icon:'⚙️',cat:'מסבים',he:'מסבים בתנאים מיוחדים',en:'Clean Room ESD/PFPE S/S ISO Class Vacuum PFPE MoS2 Dry Film UHV USDA NSF FDA',tab:'bearings',sub:'selection',def:'Clean Room · Vacuum · Food Clean Room: גריז ESD/PFPE · S/S · ISO Class 3 · Vacuum: גריז PFPE · ← MoS2 Dry Film'},
  {icon:'⚙️',cat:'מסבים',he:'מבנה קידוד ISO — 6-2-05-ZZ-C3',en:'ISO ZZ-C3 bore',tab:'bearings',sub:'coding',def:'6: סוג: 1 מיישר כדורי, 2 גלילים כדוריים, 3 חרוטי, 5 צירי, 6 כדורים, 7 זוויתי, N גלילי · 2: סדרת מידות: 0 קלה מאוד, 2 קלה, 3 בינונית, 4 כבדה · 05: קדח: כפול 5, כלומר 25 mm · 00, 01, 02, 03: קדח 10, 12, 15, 17 mm · 2RS: אטם גומי משני הצדדים. ZZ או…'},
  {icon:'⚙️',cat:'מסבים',he:'Angular Contact — קידוד מיוחד',en:'Angular Contact 7205 מסב מגע זוויתי',tab:'bearings',sub:'coding',def:'C, CD: 15°. מהירות גבוהה · AC, ACD: 25°. פשרה בין מהירות לעומס · A: 30° · B, BE: 40°. עומס צירי גבוה · DB, DF, DT: גב לגב, פנים לפנים, טנדם · דוגמה: 7205 BECBJ: 40°, מבנה משופר, CB להתאמה בזוגות, J כלוב פח'},
  {icon:'⚙️',cat:'מסבים',he:'Tapered Roller — קידוד ABMA',en:'Tapered Roller ABMA',tab:'bearings',sub:'coding',def:'זווית 2: 10° עד 13°52′ · זווית 3: 13°52′ עד 15°59′ · זווית 4: 15°59′ עד 18°55′ · זווית 5: 18°55′ עד 23° · סיומת NSK: C: כ-20°. D: כ-28°. בלי סיומת: רגילה · סדרה 313: זווית תלולה, לעומס צירי גבוה · Cone, Cup: טבעת פנימית עם הגלילים, וטבעת חיצונית.…'},
  {icon:'⚙️',cat:'מסבים',he:'מפענח מספר מסב — Bore Decoder',en:'Bore Decoder',tab:'bearings',sub:'coding',def:'כלי מהיר'},
  {icon:'⚙️',cat:'מסבים',he:'L10 — Basic Rating Life',en:'L10 Basic Rating Life C/P L10h',tab:'bearings',sub:'life',def:'סיבובים: L10 = (C / P)^p, במיליונים · p: 3 לכדורים, 10/3 לגלילים · שעות: L10h = L10 × 10⁶ / (60 × n) · C: עומס דינמי מהקטלוג, באותן יחידות כמו P · ערכי הדגמה: C=14 kN, P=2 kN, 1,500 RPM: 343 מיליון סיבובים, 3,811 שעות'},
  {icon:'⚙️',cat:'מסבים',he:'aISO Life — Modified Rating',en:'aISO Life Modified Rating Lnm L10',tab:'bearings',sub:'life',def:'Lnm = a1 × aISO × L10: — חיים שונים · a1 — גורם אמינות: 90%=1.0 · 95%=0.64 · 99%=0.25 · aISO — גורם תנאים: סיכה + זיהום + עומס · κ = ν/ν₁: ν=צמיגות בפועל · ν₁=נדרשת · גבולות: aISO עד 50 לכל היותר. κ מעל 4 מחושב כ-4'},
  {icon:'⚙️',cat:'מסבים',he:'L10h מומלץ לפי יישום',en:'L10h',tab:'bearings',sub:'life',def:'מכשיר בשימוש נדיר: 1,000 שעות · מכשיר חשמלי ביתי: 2,000–4,000 · עבודה לסירוגין: 4,000–8,000 · לסירוגין, אמינות גבוהה: 8,000–15,000 · 8–16 שעות ביום: 15,000–30,000 · מכונות כלים: 20,000–30,000 · עבודה רצופה: 40,000–60,000 · רצופה, אמינות גבוהה:…'},
  {icon:'⚙️',cat:'מסבים',he:'מחשבון L10h',en:'L10h',tab:'bearings',sub:'life',def:''},
  {icon:'⚙️',cat:'מסבים',he:'מושבי ציר — Shaft Fits',en:'Shaft Fits js5',tab:'bearings',sub:'mounting',def:'ISO 286 סיבוב פנימי j5, js5: מעבר קל — ניתן להזזה ידנית · k5, m5: מעבר לחץ קל — נדרש מקיש (נפוץ) · n5, p5: לחץ'},
  {icon:'⚙️',cat:'מסבים',he:'מושבי גוף — Housing Fits',en:'Housing Fits JS7',tab:'bearings',sub:'mounting',def:'H7 — הנפוץ H8, G7: מעבר חופשי — ניתן להזזה ידנית · H7 (נפוץ): מעבר — סטנדרט לרוב היישומים · J7, JS7: מעבר לחץ'},
  {icon:'⚙️',cat:'מסבים',he:'שיטות הרכבה — Mounting Methods',en:'Mounting Methods bore Press Fit',tab:'bearings',sub:'mounting',def:'הרכבה קרה: מסבים קטנים, קוטר חיצוני עד כ-100 mm · מכבש: כוח ישר דרך הטבעת שבהתאמת לחץ · חימום אינדוקציה: ΔT = Δd / (α × d) · מעל הציר: 80–90°C בדרך כלל · SKF Induction Heater: TMBH1/TIH030 · את המסב לא מחממים מעל 120°C · הקפאה (מסב קטן): נוזל N2…'},
  {icon:'⚙️',cat:'מסבים',he:'דרישות גמר משטח — Surface Finish',en:'Surface Finish bore',tab:'bearings',sub:'mounting',def:'Ra ציר: מסב קטן 0.8 µm, מסב גדול 1.6 µm · Ra גוף: מסב קטן 1.6 µm, מסב גדול 3.2 µm · עגוליות ציר: IT3–IT4 · עגוליות גוף: IT4–IT5 · ריצת כתף: ציר IT3, גוף IT3–IT4 · רדיוס פינה: קטן מ-r_min של המסב'},
  {icon:'⚙️',cat:'מסבים',he:'Preload — מתח מוקדם',en:'Preload Spring Rigid Spacer',tab:'bearings',sub:'mounting',def:'Angular Contact · Tapered מטרה: ↑דיוק · ↓רטט · ↑נוקשות · ↓רעש · Spring Preload: קפיץ קבוע — גמיש, פחות מדויק ·'},
  {icon:'⚙️',cat:'מסבים',he:'גריז — Grease Lubrication',en:'Grease Lubrication NLGI',tab:'bearings',sub:'lubrication',def:'NLGI 1: רך. קור ומערכות גירוז מרכזיות · NLGI 2: ברירת המחדל לרוב המסבים · NLGI 3: קשה. ציר אנכי · מילוי הבית, עד חצי מהמהירות המרבית: חצי עד שני שלישים מהחלל · מילוי הבית, מעל חצי: שליש עד חצי · חידוש, שעות: K × (14,000,000 / (n × √d) − 4 × d)'},
  {icon:'⚙️',cat:'מסבים',he:'שמן — Oil Lubrication',en:'Oil Lubrication Splash Bath rpm Circulating Jet CNC',tab:'bearings',sub:'lubrication',def:'אמבט: מהירות נמוכה ובינונית. גובה השמן: מרכז הגוף המתגלגל התחתון · סחרור: משאבה, מסנן וקירור · סילון: כש-n × dm עובר מיליון · צמיגות, מסב ב-0–50°C: מהירות נמוכה: ISO VG 32–68. גבוהה: VG 15–32 · צמיגות, מסב ב-80–110°C: מהירות נמוכה: VG 320–460.…'},
  {icon:'⚙️',cat:'מסבים',he:'גריז לפי טמפרטורה',en:'NLGI',tab:'bearings',sub:'lubrication',def:'ליתיום, שמן מינרלי: −30 עד 120°C, לדוגמה SKF LGMT 2 · ליתיום קומפלקס: −30°C עד 140°C · פוליאוריאה: −30°C עד 160°C ב-SKF, עד 180°C ב-Schaeffler · PFPE עם PTFE: −30°C עד 240°C · טמפרטורה נמוכה: גריז סינתטי ייעודי, למשל −50°C'},
  {icon:'⚙️',cat:'מסבים',he:'ndm — פרמטר מהירות',en:'ndm bore K-750K',tab:'bearings',sub:'lubrication',def:'dm: (d + D) / 2, ב-mm · עד 300,000: גריז כללי, כמו LGMT 2 · עד 700,000: גריז למהירות גבוהה · מעל 700,000: גריז מיוחד או שמן · מעל 1,000,000: סילון שמן · דוגמה: 6205, 12,000 RPM: לפי dm = 38.5 mm יוצא 462,000: גריז למהירות גבוהה'},
  {icon:'⚙️',cat:'מסבים',he:'Fatigue Spalling — עייפות משטח',en:'Fatigue Spalling Flakes',tab:'bearings',sub:'damage',def:'מראה: קילוף של פתיתים מהמסלול, רעש שעולה · סיבה: מאמץ חוזר יוצר סדק מתחת לפני השטח · מאיצים: עומס יתר, סיכה חסרה, לכלוך, אי-יישור · מניעה: בחירה לפי חיים נדרשים, ניקיון וסיכה · גילוי מוקדם: ניטור רטט, לפני שהרעש נשמע'},
  {icon:'⚙️',cat:'מסבים',he:'Brinelling — שקעים מעומס או מרטט',en:'Brinelling True False שקעים',tab:'bearings',sub:'damage',def:'True: עומס סטטי או מכה, שקע פלסטי קבוע. סימני העיבוד נשארים בתחתית · False: רטט כשהמסב עומד, שחיקה מקומית. לרוב אבקה אדמדמה · הסימן המשותף: שקעים במרווח של הגופים המתגלגלים · מניעה, True: לא מכים דרך הכדורים, ובודקים עומס סטטי · מניעה, False:…'},
  {icon:'⚙️',cat:'מסבים',he:'Fluting — חריצים מזרם חשמלי',en:'Fluting VFD EDM Bearing CMRV זרם חשמלי חריצים',tab:'bearings',sub:'damage',def:'מראה: פסים מקבילים לרוחב המסלול, צבע אפור עמום, גריז שחור · סיבה: מתח על הציר נפרק דרך שכבת השמן, ומתיך נקודות זעירות · מתי: מנוע שמופעל מממיר תדר, או הארקה לקויה בריתוך · מניעה: מסב מבודד, כדורים קרמיים, או טבעת הארקה על הציר'},
  {icon:'⚙️',cat:'מסבים',he:'Contamination — זיהום',en:'Contamination Denting ISO',tab:'bearings',sub:'damage',def:'מראה: שקעים קטנים מפוזרים, פני מסלול עמומים · מקורות: אבק, שבבים, מים, גריז מלוכלך · מים: מפרקים את שכבת השמן וגורמים לחלודה · מניעה: אטם מתאים, סביבת הרכבה נקייה, פתיחת האריזה רק לפני ההרכבה'},
  {icon:'⚙️',cat:'מסבים',he:'Smearing — מריחה',en:'Smearing Skidding גרירה',tab:'bearings',sub:'damage',def:'מראה: אזורים מחוספסים עם חומר שעבר ממשטח למשטח · סיבה: הגלילים מחליקים במקום להתגלגל, בעומס קטן מדי או בהאצה מהירה · נפוץ ב: מסבי גלילים גדולים במהירות גבוהה ובעומס קל · מניעה: עומס מינימלי לפי הקטלוג, דריכה קלה, שמן צמיג יותר'},
  {icon:'⚙️',cat:'מסבים',he:'Misalignment — אי-קו',en:'Misalignment Ball',tab:'bearings',sub:'damage',def:'מראה: בלאי לא סימטרי · חום מוגבר · גורמים: שגיאת הרכבה · עיוות גוף · ציר כפוף · סף DG Ball: מרבי 2′–10′ (0.03–0.17°) — רגיש מאוד! · מניעה: Self-Aligning · CARB · יישור לייזר · יישור לייזר: הסבולת לפי מהירות הסיבוב והמצמד'},
  {icon:'⚙️',cat:'מסבים',he:'Linear Ball Bearing — מסב כדורים ליניארי',en:'Linear Ball Bearing LM6UU bore LM8UU Printers CNC LM16UU',tab:'bearings',sub:'linear',def:'LM6UU: bore 6mm · OD 12mm · L 19mm · LM8UU: bore 8mm — 3D Printers, CNC קל · LM16UU: bore 16mm — CNC בינוני · עומס דינמי: LM6UU 206N · LM8UU 265N · LM16UU 775N · ציר: לפחות 58 HRC, Ra עד 0.4 µm, f6, g6 או h6 · אטמים: UU=אטם בשני הקצוות · LMF=פלנגה…'},
  {icon:'⚙️',cat:'מסבים',he:'Linear Guide Rail — מסילת ליניארית',en:'Linear Guide Rail Carriege Normal/High/Precision/Super Preload Z0/ZA/ZB/ZC',tab:'bearings',sub:'linear',def:'דיוק גובה, C: ±0.1 mm · דיוק גובה, H: ±0.04 mm · דיוק גובה, P: 0 עד −0.04 mm · SP, UP: 0 עד −0.02 mm, 0 עד −0.01 mm · דריכה, HG: Z0: עד 0.02C. ZA: 0.05–0.07C. ZB: מעל 0.10C · מסילת גלילים: קשיחה יותר מכדורים, וגם יקרה יותר'},
  {icon:'⚙️',cat:'מסבים',he:'Slide Bushing — מסב החלקה מפלסטיק',en:'Slide Bushing PTFE iglidur J/G/X Self-Lubricated בוש iglidur',tab:'bearings',sub:'linear',def:'iglidur G, p × v: 0.42 MPa·m/s, יבש · iglidur G: עד 80 MPa ב-20°C, −40°C עד 130°C · iglidur J, p × v: 0.34 MPa·m/s, יבש · iglidur J: עד 35 MPa ב-20°C, עד 90°C לאורך זמן · חיכוך על פלדה: G: 0.08–0.15. J: 0.06–0.18 · דוגמה: G ב-0.1 m/s: עד 4.2 MPa'},
  {icon:'⚙️',cat:'מסבים',he:'Crossed Roller Bearing — מסב גלילים צולבים',en:'Crossed Roller Bearing Runout A/B',tab:'bearings',sub:'linear',def:'עיקרון: גלילים ב-90° זה לזה לסירוגין, בחריץ V · עומסים: רדיאלי, צירי בשני הכיוונים ומומנט · RB: טבעת חיצונית מפוצלת. לדיוק של הטבעת הפנימית · RE: טבעת פנימית מפוצלת · RU: טבעות שלמות עם חורי הרכבה. דיוק P5 · USP: מדויק יותר מ-P2 · שימוש: שולחן…'},
  {icon:'⚙️',cat:'מסבים',he:'תקנים בינלאומיים — Standards',en:'Standards ISO Radial Bearings Static Load Ratings Dynamic L10 Life',tab:'bearings',sub:'standards',def:'ISO · ABMA · JIS ISO 15: Radial Bearings — ממדים · ISO 76: Static Load Ratings · ISO 281: Dynamic Load Ratings'},
  {icon:'⚙️',cat:'מסבים',he:'SKF — שוודיה',en:'SKF Gothenburg Sweden CARB Explorer Bearing Calculator IMx Monitor',tab:'bearings',sub:'standards',def:'מוביל עולמי #1 מטה: Gothenburg, Sweden · 1907 · מוצרים: כל סוגי המסבים · CARB · Explorer · כלים: SKF Bearing C'},
  {icon:'⚙️',cat:'מסבים',he:'Schaeffler — FAG / INA — גרמניה',en:'Schaeffler FAG INA Rolling Bearings High Precision Needle Rollers Linear Engine ',tab:'bearings',sub:'standards',def:'#2 עולמי FAG: Rolling Bearings · High Precision · INA: Needle Rollers · Linear · Engine · כלים: BEARINX · Life'},
  {icon:'⚙️',cat:'מסבים',he:'NSK · NTN · JTEKT — יפן',en:'NSK NTN JTEKT Precision Automotive Aerospace Industrial Koyo Toyota Group Steeri',tab:'bearings',sub:'standards',def:'יפן — #3-5 עולמי NSK: Precision · Automotive · ≥1916 · NTN: Aerospace · Industrial · ≥1918 · JTEKT (Koyo): Toy'},
  {icon:'⚙️',cat:'מסבים',he:'Timken — ארה`ב',en:'Timken North Canton Ohio Tapered Roller Steel Alloys Automotive Rail Aerospace M',tab:'bearings',sub:'standards',def:'מלך חרוטי מטה: North Canton, Ohio · 1899 · התמחות: Tapered Roller · Steel · Alloys · שימושים: Automotive · Rai'},
  
  {icon:'⚙️',cat:'מסבים',he:'מחשבון L10h — חיי מסב',en:'L10h',tab:'bearings',sub:'calc_bear',def:''},
  {icon:'⚙️',cat:'מסבים',he:'מחשבון ndm — מהירות מרבית',en:'ndm',tab:'bearings',sub:'calc_bear',def:''},
  {icon:'⚙️',cat:'מסבים',he:'מפענח מספר מסב',en:'',tab:'bearings',sub:'calc_bear',def:''}
,
  // === GEARS ===
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Hypoid Gear — היפואיד',en:'Hypoid Gear Bevel Pinion',tab:'gears',sub:'types',def:'ההבדל מגלגל חרוטי: ציר הפיניון מוסט, והצירים לא נחתכים · ההיסט: מוריד את גל ההנעה ברכב ומאפשר פיניון גדול וחזק יותר · יעילות: נמוכה מגלגל חרוטי, בגלל ההחלקה · סיכה: שמן EP, לרוב GL-5 · שימוש: סרן אחורי של רכב, ממסרות זווית'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Planetary / Epicyclic — ממסרה פלנטרית',en:'Planetary Epicyclic Sun Planet Ring Annulus Carrier',tab:'gears',sub:'types',def:'רכיבים: Sun · Planet(s) · Ring (Annulus) · Carrier · יתרון: קומפקטי מאוד · עומסים מחולקים · קואקסיאלי · שימושים: סרוו · מנוע הגה · ATM · Printer · רובוט'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Rack & Pinion — מסרק ופיניון',en:'Rack Pinion m/s',tab:'gears',sub:'types',def:'עיקרון: פיניון מתגלגל על מסרק · דרך לסיבוב: π × m × z · מהירות: v = π × m × z × n / 60,000, ב-m/s · דוגמה: m=2, z=20, 100 RPM: 125.7 mm לסיבוב, 0.209 m/s · שן אלכסונית: שקטה וחלקה יותר, ויוצרת כוח צירי · שימוש: צירי CNC ארוכים, הגה, מנופים'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Internal Gear — גלגל שיניים פנימי',en:'Internal Gear contact ratio ring pinion Interference',tab:'gears',sub:'types',def:'עיקרון: השיניים פונות פנימה, והפיניון מסתובב באותו כיוון · יתרון: מרחק מרכזים קטן, יחס מגע גבוה, מעט החלקה · מרחק מרכזים: a = m × (z2 − z1) / 2 · מגבלה: הפרש שיניים קטן מדי בין הטבעת לפיניון גורם להתנגשות. חובה לבדוק · ייצור: שיפינג או משיכה. Hob…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'נוסחאות יסוד — Basic Formulas',en:'Basic Formulas Pitch Addendum Dedendum',tab:'gears',sub:'geometry',def:'d = m × z: קוטר חלוקה · da = d + 2m: קוטר ראש · df = d − 2.5m: קוטר רגל · db = d × cos(α): קוטר בסיס · h = 2.25m: גובה השן · p = π × m: פסיעה · a = m × (z1 + z2) / 2: מרחק מרכזים · i = z2 / z1 = n1 / n2: יחס העברה'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Helical Gear — גיאומטריה אלכסונית',en:'Helical Gear Normal Module mn/cos Transverse arctan tan cos',tab:'gears',sub:'geometry',def:'mn: מודול נורמלי, זה שמציינים בשרטוט ובכלי · mt = mn / cos(β): מודול משיקי · αt = arctan(tan(αn) / cos(β)): זווית לחץ משיקית · d = mn × z / cos(β): קוטר חלוקה · a = mn × (z1 + z2) / (2 × cos(β)): מרחק מרכזים · Fa = Ft × tan(β): כוח צירי · דוגמה:…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Contact Ratio — יחס מגע',en:'Contact Ratio Spur ra1 rb1 ra2 rb2 sin cos',tab:'gears',sub:'geometry',def:'נוסחה, שן ישרה: ε = (√(ra1²−rb1²) + √(ra2²−rb2²) − a × sin(α)) / (π × m × cos(α)) · ε מתחת ל-1: יש רגע בלי אף זוג שיניים במגע · דוגמה: z=18 ו-36: ε = 1.61. ב-61% מהזמן שני זוגות נושאים את העומס · שן אלכסונית: מתווסף יחס חפיפה, ולכן המגע חלק יותר'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'מסדרות מודולים ISO 54',en:'ISO',tab:'gears',sub:'geometry',def:'סדרה 1: 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20 · סדרה 2: 1.75, 2.25, 2.75, 3.5, 4.5, 5.5, 7, 9, 11, 14, 18 · לא מומלץ: 6.5 · המרה מ-DP: m = 25.4 / DP. מודול 2 הוא DP 12.7 · הקרוב ביותר: DP 12 הוא מודול 2.117, ולכן לא משתלב עם מודול 2'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Undercutting — חיתוך תחתי',en:'Undercutting min תת-שן',tab:'gears',sub:'geometry',def:'מינימום ב-20°: 17 שיניים · מינימום ב-14.5°: 32 שיניים · נוסחה: z = 2 / sin²(α) · הסטה דרושה ב-20°: x = (17 − z) / 17 · דוגמה: z=12: x = 0.294'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Backlash — חופש בין השיניים',en:'Backlash Zero Split Gear Spring-loaded Planetary פרצה',tab:'gears',sub:'geometry',def:'הגדרה: המרווח בין שן לשן הנגדית, על מעגל החלוקה · כלל אצבע: 0.03–0.05 × m · דוגמה: m=2: 0.06–0.10 mm · מדידה: שעון על השן, כשהגלגל השני נעול · ביטול חופש: גלגל מפוצל עם קפיץ, שני פיניונים, או שן בעובי משתנה'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Lewis Bending Stress — כיפוף שן',en:'Lewis Bending Stress MPa m/s Form Factor לואיס',tab:'gears',sub:'strength',def:'σ = Ft × Kv / (b × m × Y). Kv תמיד 1 או יותר: משונן ב-Hob במהירות 5 m/s, Kv = 1.63. Y: 0.245 ב-12 שיניים, 0.322 ב-20, 0.485 במסרק'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'AGMA Stress — חישוב מלא',en:'AGMA Stress dp1 Application',tab:'gears',sub:'strength',def:'כיפוף: σ = Ft × Ko × Kv × Ks × KH × KB / (b × mt × YJ) · מגע: σc = ZE × √(Ft × Ko × Kv × Ks × KH × ZR / (dw1 × b × ZI)) · Ko, מנוע אחיד: עומס אחיד 1.00, הלם בינוני 1.25, הלם כבד 1.75 · Ko, הלם בינוני במנוע: 1.50, 1.75, 2.25 לאותם עומסים · YJ, ZI:…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Hertz Contact Stress — מגע',en:'Hertz Contact Stress MPa Elastic Coeff. Geometry Factor',tab:'gears',sub:'strength',def:'σH = ZE × √(Ft × KH / (b × d1 × ZI)): מאמץ מגע, צורה מקוצרת · ZE, פלדה על פלדה: 191 √MPa · ZI: תלוי ביחס, בזווית הלחץ ובהסטה · הקשר לעומס: המאמץ גדל לפי שורש העומס: פי 2 בעומס הוא פי 1.41 במאמץ · הכשל: גימום: שקעים קטנים על פני השן'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'כוח משיקי Ft — Tangential Force',en:'Tangential Force Pitch RPM n/60 m/s',tab:'gears',sub:'strength',def:'T = 9550 × P / n: מומנט ב-N·m, כש-P ב-kW ו-n ב-RPM · Ft = 2000 × T / d: כוח משיקי ב-N, כש-T ב-N·m ו-d ב-mm · Ft = 1000 × P / V: אותו כוח, מהמהירות: V = π × d × n / 60,000 · Fr = Ft × tan(α): כוח רדיאלי, שן ישרה · Fa = Ft × tan(β): כוח צירי, שן…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Safety Factors — מקדמי בטיחות',en:'Safety Factors Pinion',tab:'gears',sub:'strength',def:'כיפוף, SF: חוזק הכיפוף המתוקן חלקי מאמץ הכיפוף · מגע, SH: חוזק המגע המתוקן חלקי מאמץ המגע · השוואה: משווים SF מול SH בריבוע, כי מאמץ המגע לא קווי בעומס · שן מקומרת: משווים מול SH בחזקת 3 · פיניון: כל שן שלו נכנסת למגע פי z2/z1 יותר פעמים, ולכן הוא…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Gear Failures — כשלי גלגלי שיניים',en:'Gear Failures Bending Fatigue Pitting Hertz Scuffing Scoring',tab:'gears',sub:'strength',def:'שבר ברגל השן: עייפות בכיפוף או עומס יתר. סדק שמתחיל ברדיוס הרגל · גימום: עייפות מגע. שקעים ליד קו החלוקה, רעש עולה · הידבקות (Scuffing): שכבת השמן נקרעה. פסים בכיוון ההחלקה · שחיקה אברזיבית: חלקיקים קשים בשמן. מסננים ומחליפים · עיוות פלסטי: חומר…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'פלדה 4140 — AISI 4140 Q&T',en:'AISI HRC bend allow MPa',tab:'gears',sub:'materials',def:'הרכב: כ-0.40% C, 1% Cr, 0.2% Mo · ליבה לדוגמה: 300 HV, כ-30 HRC · אחרי ניטרוד: 650–700 HV1 בפני השטח · ⚠️ ריתוך: לא קלה לריתוך: חימום מוקדם 204–316°C וחומר דל מימן · שימוש: גלגלים כלליים בתעשייה, מודול בינוני'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'פלדה 8620 — Case Hardened',en:'Case Hardened Carburize Quench HRC Core',tab:'gears',sub:'materials',def:'תהליך: קרבורציה, כיבוי והרפיה, ואז השחזה · זמן לשכבה 0.8 mm: 6 שעות ב-900°C, 4 שעות ב-960°C · פני השן: לרוב סביב 60 HRC · עומק השכבה: לפי המודול ולפי השרטוט, נמדד עד 550 HV · שימוש: תיבות הילוכים, עומס גבוה'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'פלדה 4340 Nitrided — ניטרוד',en:'Nitrided Nitriding Case HRC',tab:'gears',sub:'materials',def:'פני השטח: 650–700 HV1 · ליבה לדוגמה: 310 HV, כ-31 HRC · עומק: לרוב 0.13–0.5 mm, קטן מקרבורציה · לקשיות גבוהה יותר: Nitralloy 135M: 1190–1290 HV1 · שימוש: גלגלים מדויקים שקשה להשחיז אחרי הטיפול'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'ברונזה לגלגל תולעת — C932, C907',en:'C932 Worm Wheel Cu-Sn-Pb bend MPa Worm Wheel',tab:'gears',sub:'materials',def:'הרכב C932: 83% Cu, 7% Sn, 7% Pb, 3% Zn · קשיות C932: כ-65 HB, חוזק 241 MPa לפחות · ברונזות לגלגל תולעת: C907: כ-89% Cu, 11% Sn. C917: עם ניקל · התולעת: פלדה מוקשה ומושחזת, לרוב סביב 60 HRC'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'פלסטיק — Nylon / Acetal',en:'Nylon Acetal PA66 POM vs. bend MPa',tab:'gears',sub:'materials',def:'Nylon PA66: שקט · עמיד שחיקה · ↓עומסים · Acetal POM: דיוק ↑ · ↓ספיגת מים vs. Nylon · יתרון: ללא סיכה · קל · אנטי-קורוזיה · שקט · ⚠️ חיסרון: ↑ התפחה לחות · ↓חוזק בחמום · creep'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Cast Iron — יצוק ברזל',en:'Cast Iron GCI Gray SGI Ductile vs. bend MPa',tab:'gears',sub:'materials',def:'יציקה אפורה: זולה, שקטה ובולמת, אבל פריכה · יציקה כדורית: חזקה וקשיחה יותר מהאפורה · הקשיות: נקבעת לפי הדרגה בשרטוט · שימוש: גלגלים גדולים ואיטיים, מכבשים'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Hobbing — הובינג',en:'Hobbing Hob AGMA Q6-Q9 DIN חריצה',tab:'gears',sub:'manufacturing',def:'עיקרון: Hob בצורת תולעת והגלגל מסתובבים יחד · Hob בדרגה B: AGMA Q9 רגיל, Q10 באיכות גבוהה · Hob בדרגה AA: AGMA Q11 רגיל, Q12 באיכות גבוהה · יתרון: מהיר וכלכלי, גם לסדרות גדולות · מגבלה: צריך יציאה לכלי. לא מתאים לשן פנימית או צמודה לכתף'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Gear Shaping — שיפינג, עיצוב שיניים',en:'Gear Shaping Shaper AGMA Q5-Q8 Cluster shaper',tab:'gears',sub:'manufacturing',def:'עיקרון: כלי בצורת גלגל נע מעלה ומטה ומתגלגל עם החלק · דיוק מושג: AGMA Q10 רגיל, Q11 באיכות גבוהה · יתרון: שיניים פנימיות, גלגל צמוד לכתף, אשכול גלגלים · מגבלה: איטי יותר מ-Hobbing, כי יש מהלך חזרה'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Gear Grinding — השחזה',en:'Gear Grinding Form Generative Niles/Reishauer AGMA Q10-Q13 DIN',tab:'gears',sub:'manufacturing',def:'שיטות: השחזת פרופיל, או השחזה רציפה באבן בצורת תולעת · דיוק מושג: עד AGMA Q15 בסולם הישן, A2 בחדש · לדוגמה, DIN 3962: הונינג: כ-7. השחזה: 5–6 · חספוס לדוגמה: כ-0.4 µm rms, בגלגלי הניסוי של NASA · שימוש: גלגלים מוקשים, מהירות גבוהה, תעופה'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'AGMA Quality Grades — דרגות דיוק',en:'AGMA Quality Grades Q3-Q5 Q6-Q8 Hobbing Q9-Q11 Shaving/Grinding',tab:'gears',sub:'manufacturing',def:'סולם ישן, Q: Q3 עד Q15. גבוה הוא מדויק · סולם חדש, A: נמוך הוא מדויק, כמו ISO ו-DIN · המרה מקורבת: A = 17 − Q. לדוגמה Q9 הוא A8, Q12 הוא A5 · עד 5 m/s: לפחות Q8 · עד 20 m/s: לפחות Q10 · עד 35 m/s: לפחות Q11'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Gear Inspection — בדיקת גלגלי שיניים',en:'Gear Inspection Single Flank Double Composite Error CMM Profile Lead Pitch Runou',tab:'gears',sub:'manufacturing',def:'חד-צדדית (Single flank): הגלגלים רצים במרחק המרכזים האמיתי. מודדים שגיאת תמסורת · דו-צדדית (Double flank): הגלגל נצמד לגלגל מאסטר בקפיץ. מודדים תזוזה כוללת. מהירה · מכונת מדידה: פרופיל, קו שן, פסיעה וריצה · מידת גב (W): מיקרומטר צלחות על כמה…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Shot Peening — ירי כדוריות',en:'Shot Peening AMS ריקוע',tab:'gears',sub:'manufacturing',def:'עיקרון: כדוריות פוגעות בפני השן ומשאירות מאמץ לחיצה · חיי מגע, 9310: פי 1.6 מגלגל בלי הטיפול, בניסוי של NASA · עוצמה גבוהה: 15–17A מול 7–9A: עוד פי 2.15 בחיי המגע · בקרה: פס Almen, סוג A, N או C, וכיסוי מלא · תקנים: AMS 2430, AMS 2432'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'רכיבי ממסרה פלנטרית — Components',en:'Components Sun Gear Planet Gears Ring Annulus',tab:'gears',sub:'planetary',def:'שמש: גלגל מרכזי, לרוב הכניסה · פלנטות: כמה גלגלים שווים שמחלקים ביניהם את העומס, לרוב שלוש או יותר · טבעת: שיניים פנימיות, לרוב קבועה לבית · נושא: מחזיק את צירי הפלנטות, לרוב היציאה · תנאי הרכבה: zR = zS + 2 × zP'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'יחס העברה בממסרה פלנטרית',en:'Ring zR/zS Sun zS/zR Carrier',tab:'gears',sub:'planetary',def:'טבעת קבועה: i = 1 + zR/zS, אותו כיוון. הנפוץ ביותר · שמש קבועה: i = 1 + zS/zR · נושא קבוע: i = −zR/zS, כיוון הפוך · דוגמה: zS=20, zR=60: טבעת קבועה: 4. שמש קבועה: 1.33 · בקטלוג, שלב אחד: 3, 4, 5, 7, 8, 10 · בקטלוג, שני שלבים: 12 עד 100'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Planetary Gearbox סרוו',en:'Planetary Gearbox Backlash Arcmin Standard Precision Torsional Rigidity m/arcmin',tab:'gears',sub:'planetary',def:'חופש, שלב אחד: רגיל: עד 3 דקות קשת. מוקטן: עד 1 · חופש, שני שלבים: רגיל: עד 5 דקות קשת. מוקטן: עד 1 · נצילות: 98% בשלב אחד, 96% בשניים · קשיחות פיתול: ב-N·m לדקת קשת. גבוהה יותר נותנת מיקום מדויק תחת עומס · שימוש: מנועי סרוו, רובוטים, צירי CNC'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Harmonic Drive — תמסורת הרמונית',en:'Harmonic Drive Wave Generator Flex Spline Circular Backlash Arcmin',tab:'gears',sub:'planetary',def:'רכיבים: מחולל גל, שרוול גמיש, טבעת קשיחה · יחס: 30:1 עד 320:1 בשלב אחד · חופש בשיניים: אפס. מצמד הכניסה מוסיף 2–36 שניות קשת · דיוק מיקום: טוב מדקת קשת אחת · הדירות: לרוב ±5 שניות קשת · שימוש: רובוטים, תעופה, ציר A ו-B במכונות'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Worm Gear — פרמטרים',en:'Worm Gear Number Starts Self-lock Lead Angle arctan worm Self-Lock',tab:'gears',sub:'worm',def:'יחס: i = z2 / n1, כש-n1 הוא מספר ההתחלות · זווית הובלה: γ = arctan(n1 × m / d1) · תנאי לנעילה: tan(γ) קטן מ-μ / cos(20°) · דוגמה: μ=0.08: נעילה רק מתחת ל-4.9° · נצילות: 49–90% לפי היחס. השאר הופך לחום · יותר התחלות: נצילות גבוהה יותר, יחס נמוך…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Worm — ייצור וחומרים',en:'Worm Case HRC Ground Wheel C932 Centrifugal cast Hobbed',tab:'gears',sub:'worm',def:'תולעת: פלדה מוקשה בקרבורציה, לרוב 60 HRC, מושחזת · עומק שכבה: 0.75–4.5 mm לפי הגודל · גלגל: ברונזת בדיל, מנגן או אלומיניום. לבדיל: יציקה צנטריפוגלית או רציפה · ייצור הגלגל: Hob בצורת התולעת · הרצה: עומס חלקי בהתחלה, עד שהמגע מתפשט'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Spiral Bevel — Gleason System',en:'Spiral Bevel Gleason System Tapered tooth depth Klingelnberg Palloid Uniform',tab:'gears',sub:'worm',def:'Face milling: שיטת Gleason. קשת מעגל, שן בגובה משתנה. אפשר להשחיז · Face hobbing: שן בגובה אחיד, חיתוך רציף. נפוצה אצל Klingelnberg ו-Oerlikon · זיווג: הגלגלים מיוצרים ונבדקים כזוג, ומחליפים אותם יחד · הרכבה: מכוונים מרחק הרכבה ובודקים כתם מגע בצבע'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'בחירת צמיגות — Viscosity Selection',en:'Viscosity Selection m/s ISO',tab:'gears',sub:'lubrication',def:'1–2.5 m/s: ISO VG 460 · 2.5 m/s: ISO VG 320 · 5 m/s: ISO VG 220 · 10 m/s: ISO VG 150 · 15–25 m/s: ISO VG 68 · 30 m/s: ISO VG 46'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'שיטות סיכה — Lubrication Methods',en:'Lubrication Methods Splash m/s Spray/Mist Forced Circulation',tab:'gears',sub:'lubrication',def:'התזה: הגלגל טובל באמבט. מתאים למהירות נמוכה ובינונית · ריסוס בלחץ: משאבה, מסנן ונחירים. למהירות גבוהה ולהספק גבוה · מהירות נמוכה: עד כ-10 m/s: לרוב אין התחממות מערבול השמן · גריז: יחידות קטנות ואיטיות, אטומות · ⚠️ גובה השמן: לפי הסימון של היצרן.…'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'תוספים — Additives',en:'Additives Extreme Pressure Sulfur-Phosphorus GL-1 GL-4 Helical/Spur',tab:'gears',sub:'lubrication',def:'EP: תוספי גופרית וזרחן שיוצרים שכבת מגן בלחץ גבוה · GL-4: עומס בינוני, תיבות הילוכים ידניות · GL-5: היפואיד ועומס הלם · שמן Compounded: שמן עם תוסף שומני, נפוץ לתולעת. עד 82°C · שמן EP: טווח עבודה: −15°C עד 121°C'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'החלפת שמן — מרווחי טיפול',en:'Splash TAN OriginalValue Micron Filter אינטרוולי',tab:'gears',sub:'lubrication',def:'החלפה ראשונה: אחרי 500 שעות או 4 שבועות, המוקדם מביניהם · אחר כך: כל 2,500 שעות או 6 חודשים, המוקדם מביניהם · סביבה קשה: לעתים קרובות יותר, לפי בדיקת שמן · בדיקת שמן: צמיגות, חומציות, מים וחלקיקי מתכת'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'תקנים בינלאומיים',en:'AGMA D04 Gear Tooth Strength Rating A88 Classification Grades ISO Cylindrical Ac',tab:'gears',sub:'standards',def:'חוזק: ISO 6336. AGMA 2001-D04, ובמטרי 2101-D04 · דיוק: ISO 1328. בעבר AGMA 2000-A88 ו-DIN 3962 · מודולים: ISO 54 · סיכה: AGMA 9005, ISO/TR 18792 עד 30 m/s · תולעת: AGMA 6022, AGMA 6034'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Siemens / Flender — גרמניה',en:'Siemens Flender Industrial Gearboxes FLENDER SIMOGEAR',tab:'gears',sub:'standards',def:'תעשייה כבדה מוצרים: Industrial Gearboxes · FLENDER · SIMOGEAR · שימושים: מכרות · נייר · מלט · נמלים'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Neugart · Stöber · Alpha',en:'Neugart ber Alpha PSBN PLFE WGN POSIDRIVE Servo Planetary Getriebe High Precisio',tab:'gears',sub:'standards',def:'Planetary Servo Neugart: PSBN · PLFE · WGN — תמסורות סרוו פלנטריות · Stöber: POSIDRIVE · Servo + Planetary · Alpha Getr'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'תוכנות לחישוב גלגלי שיניים',en:'KISSsoft ISO/AGMA/DIN Romax Driveline Analysis MASTA SMT',tab:'gears',sub:'standards',def:'CAD · FEA KISSsoft: ISO/AGMA/DIN · מלא · תעשייה · Romax: Driveline Analysis · רכב · תעופה · MASTA: SMT · גלגל שיניים +'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'מחשבון גיאומטריית גלגל שיניים',en:'',tab:'gears',sub:'calc_gear',def:''},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'מחשבון זוג גלגלי שיניים',en:'',tab:'gears',sub:'calc_gear',def:''},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'מחשבון חוזק שן — Lewis',en:'Lewis',tab:'gears',sub:'calc_gear',def:''},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'מחשבון Rack & Pinion',en:'Rack Pinion',tab:'gears',sub:'calc_gear',def:''},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'מחשבון ממסרה פלנטרית',en:'Planetary',tab:'gears',sub:'calc_gear',def:''}
,
  // === SPRINGS ===
  {icon:'🌀',cat:'קפיצים',he:'Compression Spring — קפיץ לחיצה',en:'Compression Spring Open Closed Ground Pigtail Conical Barrel Hourglass',tab:'springs',sub:'types',def:'עקרון: כוח מנגד לדחיסה — F = k × δ · צורת קצה: Open · Closed · Closed Ground · Pigtail · פרופיל: גלילי · חרוט'},
  {icon:'🌀',cat:'קפיצים',he:'Extension Spring — קפיץ מתיחה',en:'Extension Spring Initial Tension Machine Hook Full Loop Half Crossover',tab:'springs',sub:'types',def:'Initial Tension עקרון: כוח מנגד למתיחה · Initial Tension Ti · קצוות: Machine Hook · Full Loop · Half Loop · Cr'},
  {icon:'🌀',cat:'קפיצים',he:'Torsion Spring — קפיץ פיתול',en:'Torsion Spring mm/ Winding Direction Right Hand',tab:'springs',sub:'types',def:'מומנט כיפוף! עקרון: מאמץ כיפוף (לא גזירה!) · T = k_θ × θ · k_θ: k_θ = E×d⁴ / (10.8×D×n) [N·mm/°] · Winding Dir'},
  {icon:'🌀',cat:'קפיצים',he:'Belleville Washer — קפיץ צלחת',en:'Belleville Washer',tab:'springs',sub:'types',def:'עומס גבוה מרחב קטן עקרון: פלטה חרוטית שמשוטחת תחת עומס · יתרון: עומס גבוה מאוד / מרחק קטן · סידור מקביל: ↑↑עומ'},
  {icon:'🌀',cat:'קפיצים',he:'Leaf Spring — קפיץ עלים',en:'Leaf Spring Cantilever/Simply Supported Multi-leaf Mono-leaf',tab:'springs',sub:'types',def:'רכב · כלי רכב עקרון: קורה Cantilever/Simply Supported · Multi-leaf: שכבות עלים ← ↑עומס · ↑ריסון · Mono-leaf: ע'},
  {icon:'🌀',cat:'קפיצים',he:'Spiral / Flat Spring — קפיץ ספיראלי',en:'Spiral Flat Spring Power Constant Force Volute',tab:'springs',sub:'types',def:'שעונים · מנגנונים Power Spring: אנרגיה מאוחסנת · שעונים · מוצרים · Constant Force Spring: כוח קבוע לכל הסטייה'},
  {icon:'🌀',cat:'קפיצים',he:'Gas Spring — קפיץ גז',en:'Gas Spring Compression בוכנת גז חנקן מכסה',tab:'springs',sub:'types',def:'עיקרון: חנקן דחוס דוחף מוט החוצה. מעט שמן מרכך את סוף המהלך · כוח: 10–13,000 N, בקטלוג ACE · מהלך: 20–1,000 mm · עליית כוח בלחיצה: 13–76%, לפי הדגם · טמפרטורה: −20 עד +80°C. כל 10°C משנים את הכוח בכ-3.4% · הרכבה: רצוי שהמוט פונה למטה, כדי שהשמן…'},
  {icon:'🌀',cat:'קפיצים',he:'Wave Spring — קפיץ גל',en:'Wave Spring vs. Coil Single Turn Preload',tab:'springs',sub:'types',def:'↓מרחב Smalley עקרון: רצועה מתולתלת בצורת גל · יתרון: ↓50% מרחב vs. Coil Spring · Single Turn: סטייה קטנה · Pre'},
  {icon:'🌀',cat:'קפיצים',he:'פרמטרים גיאומטריים',en:'outer inner D/d',tab:'springs',sub:'compression',def:'d: קוטר החוט · D: קוטר ממוצע: החיצוני פחות d · C = D/d: אינדקס. מקובל 4–12, ולפי Machinery’s Handbook עד 14 · Nt: כל הכריכות · Na: הכריכות הפעילות. בקצה סגור ומושחז: Nt − 2 · Ls: אורך דחוס עד הסוף. בקצה סגור ומושחז: d × Nt · Lf: אורך חופשי'},
  {icon:'🌀',cat:'קפיצים',he:'נוסחאות מאמץ',en:'N/mm C-1 C-4 Wahl FD/ MPa',tab:'springs',sub:'compression',def:'Wahl Correction k = G×d⁴/(8×D³×n): קצב קפיץ [N/mm] · Kw = (4C-1)/(4C-4) + 0.615/C: גורם Wahl · τ = Kw × 8FD/(π'},
  {icon:'🌀',cat:'קפיצים',he:'Buckling — כיפוף לרוחב',en:'Buckling Free-Free Free-Fixed Arbor Conical',tab:'springs',sub:'compression',def:'תנאי, פלדה: Lf < 2.63 × D / α · שני קצוות על משטח: α = 0.5: יציב עד Lf = 5.3 D · קצה אחד על משטח, אחד בציר: α = 0.707: עד 3.7 D · שני קצוות בציר: α = 1: עד 2.6 D · קצה אחד חופשי: α = 2: עד 1.3 D · פתרון: פין פנימי, בית חיצוני, או כמה קפיצים קצרים'},
  {icon:'🌀',cat:'קפיצים',he:'End Types — צורות קצה',en:'End Types Plain Open dead Closed Ground כריכות פעילות Nt Na קצה מושחז',tab:'springs',sub:'compression',def:'פתוח: Na = Nt. לא עומד ישר · פתוח ומושחז: Na = Nt − 1 · סגור: Na = Nt − 2 · סגור ומושחז: Na = Nt − 2. עומד ישר, והנפוץ בקפיץ מדויק · אורך דחוס: סגור: d × (Nt + 1). סגור ומושחז: d × Nt'},
  {icon:'🌀',cat:'קפיצים',he:'Presetting — הגדרה מוקדמת',en:'Presetting Solid שקיעת קפיץ scragging',tab:'springs',sub:'compression',def:'עיקרון: כורכים את הקפיץ ארוך מדי, ודוחסים אותו עד הסוף · מה קורה: החוט עובר כניעה בחוץ, ונשאר מאמץ שמנוגד לעומס · תוצאה: האורך מתקצר ומתייצב, והקפיץ נושא עומס סטטי גבוה יותר · עם Shot Peening: קודם Peening ואחר כך Presetting · בשרטוט: מציינים…'},
  {icon:'🌀',cat:'קפיצים',he:'כללי עיצוב מעשיים',en:'Deflection max Solid תדר עצמי קפיץ surge natural frequency',tab:'springs',sub:'compression',def:'אינדקס C: 4–12, ראו פרמטרים גיאומטריים · רווח לפני דחיסה מלאה: נהוג 10–20% מהמהלך · תדר עצמי: f = d / (2π D² Na) × √(G / 2ρ) · דוגמה: d = 2 mm, D = 20 mm, Na = 10: כ-180 Hz · מתי זה חשוב: במחזורים מהירים, כמו שסתום. התדר העצמי צריך להיות גבוה…'},
  {icon:'🌀',cat:'קפיצים',he:'Initial Tension — מתח ראשוני',en:'Initial Tension Sut Music Wire',tab:'springs',sub:'extension',def:'עקרון: כריכות צמודות → מתח פנימי מוקדם Ti · F = Ti + k × δ: כוח כולל · Ti: נקבע לפי המדד C ותהליך הכריכה. מוגבל, ולכן מבקשים ערך מהיצרן · Length: L = n×d + 2×r_hook (ללא Pre-tension) · ⚠️ Hook: נקודת כשל! SCF גבוה בקצה ה-Hook'},
  {icon:'🌀',cat:'קפיצים',he:'Hook Types — סוגי קצוות',en:'Hook Types Full Loop Machine SCF Half Extended',tab:'springs',sub:'extension',def:'לולאה מלאה: הנפוצה והזולה. הקשת בקוטר הגוף · חצי לולאה: קצרה יותר. מאמץ הכיפוף זהה ללולאה רגילה · וו מוארך: כשנקודת החיבור רחוקה מהגוף · לולאה דרך המרכז: החוט חוזר למרכז, והכוח עובר בציר הקפיץ'},
  {icon:'🌀',cat:'קפיצים',he:'SCF ב-Hook — ריכוז מאמץ',en:'SCF Hook hook R1-d R1-4d Wahl Sut קפיץ מתיחה וו לולאה KA KB',tab:'springs',sub:'extension',def:'כיפוף בקשת, A: σ = F × (KA × 16D / πd³ + 4 / πd²) · KA: (4C1² − C1 − 1) / (4C1 × (C1 − 1)), C1 = 2 r1 / d · פיתול בכיפוף, B: τ = KB × 8FD / πd³ · KB: (4C2 − 1) / (4C2 − 4), C2 = 2 r2 / d · דוגמה: C1 = 8: KA = 1.10. C2 = 4: KB = 1.25 · שיפור: רדיוס…'},
  {icon:'🌀',cat:'קפיצים',he:'נוסחאות קפיץ פיתול',en:'mm/ C-1',tab:'springs',sub:'torsion',def:'כיפוף לא גזירה! k_θ = E×d⁴/(10.8×D×n): קצב [N·mm/°] · T = k_θ × θ: מומנט [N·mm], θ=[°] · Ki = (4C²-C-1)/(4C(C-'},
  {icon:'🌀',cat:'קפיצים',he:'שינויי D תחת עומס',en:'Winding CCW loaded',tab:'springs',sub:'torsion',def:'כיוון העומס: תמיד בכיוון שסוגר את הכריכות · קוטר בעומס: D1 = D × Na / (Na + θ / 360°) · דוגמה: D = 20 mm, Na = 5, θ = 90°: D1 = 19.05 mm · פין פנימי: עד 90% מהקוטר הפנימי בעומס המלא · אורך הגוף: גדל בכ-d לכל סיבוב מלא'},
  {icon:'🌀',cat:'קפיצים',he:'זווית קצה — Leg Angles',en:'Leg Angles Straight Hinge',tab:'springs',sub:'torsion',def:'מיקום יחסי 0° (Straight): שני קצוות ישרים באותו כיוון · 90°: רגל אחת ←90° → רגל שניה · 180°: קצוות מנוגדים — H'},
  {icon:'🌀',cat:'קפיצים',he:'DIN 2093 — סדרות',en:'DIN Series EN 16983 קפיץ צלחת Belleville disc spring',tab:'springs',sub:'belleville',def:'סדרה A: h0/t ≈ 0.4, De/t ≈ 18. קו כמעט ישר · סדרה B: h0/t ≈ 0.75, De/t ≈ 28. מתעקל מעט · סדרה C: h0/t ≈ 1.3, De/t ≈ 48. מתעקל מאוד · כוח כמעט קבוע: סביב h0/t = 1.5, בחלק מהמהלך · מהלך מומלץ: עד 75% מ-h0. מעבר לזה הכוח עולה מהר'},
  {icon:'🌀',cat:'קפיצים',he:'סידורי Stack',en:'Stack Parallel Series',tab:'springs',sub:'belleville',def:'מקביל × טורי מקביל (Parallel): ↑↑כוח · סטייה = יחידה בודדת · טורי (Series): ↑↑סטייה · כוח = יחידה בודדת · מעור'},
  {icon:'🌀',cat:'קפיצים',he:'שימושים Belleville',en:'Belleville Bolt Preload Overload Protection Crash Load',tab:'springs',sub:'belleville',def:'Preload · Safety Bolt Preload: שמירת כוח הידוק גם עם שחרור · Overload Protection: כוח מרבי מוגדר מראש · חגורת'},
  {icon:'🌀',cat:'קפיצים',he:'Music Wire — EN 10270-1',en:'Music Wire GPa max MPa',tab:'springs',sub:'materials',def:'G: 80 GPa · E: 207 GPa · τ מותר, סטטי: כ-0.5 × Sut · Sut: כ-2410 MPa לפחות ל-d≈0.5 mm · ↓עם ↑d · T_max: 121°C — לא לטמפ גבוהה! · ייצור: Cold Drawn · Patented · גמיש מאוד · שימוש: קפיצים כלליים · מוצרים · כלי'},
  {icon:'🌀',cat:'קפיצים',he:'Cr-V Steel — 6150 / EN 10270-2',en:'Cr-V Steel GPa max MPa',tab:'springs',sub:'materials',def:'הרכב: 0.5%C · 1%Cr · 0.15%V · G: 80 GPa · τ מותר, סטטי: כ-0.6 × Sut · T_max: 218°C · יתרון: ↑עמידות עייפות · ↑קשיות · שימוש: קפיצי רכב · שסתומים · עומסים גבוהים'},
  {icon:'🌀',cat:'קפיצים',he:'Cr-Si Steel — 9254 / Si-Cr',en:'Cr-Si Steel Si-Cr max MPa',tab:'springs',sub:'materials',def:'הרכב: 0.54%C · 1.4%Si · 0.7%Cr · τ מותר, סטטי: כ-0.6 × Sut · T_max: 246°C · יתרון: ↑↑חוזק · ↑עמידות Sag · שימוש: ביטחוני · מנועי מטוס · ביצועים גבוהים'},
  {icon:'🌀',cat:'קפיצים',he:'SS 302 / 304 — EN 10270-3',en:'GPa max MPa',tab:'springs',sub:'materials',def:'G: 69 GPa (נמוך מפלדה!) · E: 193 GPa · τ מותר, סטטי: כ-0.5 × Sut · T_max: 288°C · ⚠️ G נמוך: k נמוך ב-14% vs. Carbon → חשב מחדש! · שימוש: קורוזיה · מזון · ים · רפואה'},
  {icon:'🌀',cat:'קפיצים',he:'SS 17-7PH — AMS 5678',en:'AMS GPa max MPa',tab:'springs',sub:'materials',def:'G: 76 GPa · Sut מינימלי: 1585–2365 MPa, מצב CH900 · T_max: 343°C · מצב: CH900 · RH950 — Precipitation Hardened · שימוש: ביטחוני, תעופה'},
  {icon:'🌀',cat:'קפיצים',he:'Inconel 718 / X-750',en:'Inconel X-750 GPa max MPa',tab:'springs',sub:'materials',def:'G 718: 77 GPa · G X-750: 83 GPa · Sut מינימלי, 718: 1450–1725 MPa · T_max 718: 593°C · T_max X-750: 399–593°C (לפי הטמפר) · שימוש: מנוע סילון · שסתומי טורבינה · קיצוני'},
  {icon:'🌀',cat:'קפיצים',he:'Goodman Line — קפיצים',en:'Goodman Line a/S m/S max- min max',tab:'springs',sub:'fatigue',def:'τ_a/S_e + τ_m/S_ut = 1/SF: — קו Goodman · τ_a: אמפליטודת מאמץ = (τ_max-τ_min)/2 · τ_m: מאמץ ממוצע = (τ_max+τ_min)/2 · S_e קפיצים: לפי Zimmerli, ראו הכרטיס הבא · SF מינימום: 1.3 כללי · 1.5 ביטחוני'},
  {icon:'🌀',cat:'קפיצים',he:'Zimmerli / Wahl Fatigue Lines',en:'Zimmerli Wahl Fatigue Lines Music Wire Shear MPa corrected Hardened Alloy',tab:'springs',sub:'fatigue',def:'ספציפי לקפיצים נתוני Zimmerli ללא Shot Peening: Ssa = 241 MPa, Ssm = 379 MPa · עם Shot Peening: Ssa = 398 MPa, Ssm = 534 MPa'},
  {icon:'🌀',cat:'קפיצים',he:'Stress Relaxation — שחרור מאמץ',en:'Stress Relaxation Music Wire Sag Cr-Si',tab:'springs',sub:'fatigue',def:'תופעה: קפיץ מאבד אורך בטמפ׳ + עומס קבוע · בטמפרטורה גבוהה: השקיעה גדלה עם הטמפרטורה, המאמץ והזמן · Music Wire: גבול היצרן 121°C · Cr-Si, Inconel 718: גבול היצרן 246°C, 593°C · מניעה: Presetting · חומר מתאים · ↓τ_max'},
  {icon:'🌀',cat:'קפיצים',he:'Shot Peening לקפיצים',en:'Shot Peening Almen Strip A/N/C',tab:'springs',sub:'fatigue',def:'עיקרון: כדוריות יוצרות מאמץ לחיצה בפני השטח, ולכן סדק נפתח פחות · חיי עייפות: לפי יצרן שירות: פי 5 עד 10, ולעיתים יותר · גבול Zimmerli: אמפליטודה של 241 MPa עולה ל-398 MPa · בקרה: רצועת אלמן וכיסוי · סדר: הפגת מאמצים, Peening, Presetting · חימום…'},
  {icon:'🌀',cat:'קפיצים',he:'Cold Coiling — כריכה קרה',en:'Cold Coiling CNC Stress Relief min',tab:'springs',sub:'manufacturing',def:'תהליך: חוט ← גלגול · כריכה · חיתוך · CNC Coiling: מחשב שולט ← כל פרמטר · דיוק ↑↑ · הרפיה, Music Wire: 232°C, 30 דקות · הרפיה, 302 ו-Cr-V: 316°C, 371°C, 30 דקות'},
  {icon:'🌀',cat:'קפיצים',he:'Hot Coiling — כריכה חמה',en:'Hot Coiling Cr-Si Cr-V En45/46',tab:'springs',sub:'manufacturing',def:'טמפרטורה: לפי גיליון הפלדה · תהליך: חימום ← כריכה חמה ← Q&T · חומרים: Cr-Si · Cr-V · En45/46 · שימוש: קפיצי משאיות · לחץ כבד · דיוק: לפי התקן, נמוך מכריכה קרה'},
  {icon:'🌀',cat:'קפיצים',he:'Grinding — השחזת קצוות',en:'Grinding DIN',tab:'springs',sub:'manufacturing',def:'Closed Ground מטרה: קצה מישורי ← שיקרוי מדויק ← ↑יציבות · סקואריות: סבולת לפי דרגת האיכות שבתקן · השחזת קצה: מינימ'},
  {icon:'🌀',cat:'קפיצים',he:'DIN 2095 / 2096 — תקן כריכה',en:'DIN Static/Quasi-Static Dynamic N/mm',tab:'springs',sub:'manufacturing',def:'DIN 2095: קפיצי לחיצה בכריכה קרה (הוחלף ב-DIN EN 15800) · DIN 2096-1: קפיצי לחיצה בעיצוב חם'},
  {icon:'🌀',cat:'קפיצים',he:'ציפויים לקפיצים',en:'Zinc Phosphate Hot Dip Cadmium Zinc-Nickel',tab:'springs',sub:'manufacturing',def:'קורוזיה · מראה Zinc Phosphate: בסיס לצבע · לא לחשיפה · Hot Dip Zinc: ⚠️ סכנת HE! לא לקפיצים! · קדמיום מוגבל באירופה, מוחלף ב-Zn-Ni'},
  {icon:'🌀',cat:'קפיצים',he:'Associated Spring — Barnes',en:'Associated Spring Barnes Group SPEC Engineering Springs Standard Catalog Design ',tab:'springs',sub:'standards',def:'מוביל עולמי חברה: Barnes Group · SPEC Engineering Springs · קטלוג: Standard Springs Catalog — מיליוני פריטים ·'},
  {icon:'🌀',cat:'קפיצים',he:'Lesjöfors · Mubea · Lee Spring',en:'Lesj fors Mubea Lee Spring Standard Custom Europe Disc Springs Automotive ISO',tab:'springs',sub:'standards',def:'אירופה · עולמי Lesjöfors: שוודיה · Standard + Custom · Europe · Mubea: גרמניה · Disc Springs · Automotive · Le'},
  
  {icon:'🌀',cat:'קפיצים',he:'תוכנות עיצוב קפיצים',en:'Springulator Lee Spring SPEC Barnes Associated KISSsoft FEA',tab:'springs',sub:'standards',def:'CAD · FEA Springulator: Lee Spring — חינמי · מקוון · SPEC (Barnes): Associated Spring — מקצועי · KISSsoft: מנג'},
  {icon:'🌀',cat:'קפיצים',he:'מחשבון קפיץ לחיצה / מתיחה',en:'',tab:'springs',sub:'calc_spr',def:''},
  {icon:'🌀',cat:'קפיצים',he:'מחשבון קפיץ פיתול',en:'',tab:'springs',sub:'calc_spr',def:''}
,
  // === INSERTS ===
  {icon:'🔩',cat:'קשיחים',he:'מהו Helicoil?',en:'Helicoil STI Pull-out Insert Phosphor Bronze Inconel הליקויל קשיח סליל',tab:'inserts',sub:'helicoil',def:'עיקרון: סליל מחוט נירוסטה שמוברג לחור מוברז גדול יותר, ונותן הברגה חדשה במידה המקורית · חומר רגיל: נירוסטה 304 · חומרים נוספים: ברונזה זרחנית, Inconel X-750, Nitronic 60 · אורך: 1, 1.5, 2, 2.5 או 3 פעמים הקוטר · מברז: מברז STI מיוחד, גדול מהרגיל ·…'},
  {icon:'🔩',cat:'קשיחים',he:'STI Tap Drill — קדחי Helicoil',en:'STI Tap Drill Helicoil Standard',tab:'inserts',sub:'helicoil',def:'גדול מרגיל! ⚠️ חשוב: STI Tap = גדול מ-Standard! לפי טבלה בלבד'},
  {icon:'🔩',cat:'קשיחים',he:'תהליך התקנה',en:'STI Tap Drill Helicoil Insertion Tool Insert',tab:'inserts',sub:'helicoil',def:'5 שלבים 1. קדח: STI Tap Drill — לפי טבלה · 2. מברז STI: מברז Helicoil (לא רגיל!) · 3. הכנסה: כלי הכנסה (Insert'},
  {icon:'🔩',cat:'קשיחים',he:'Tangless Helicoil — ללא לשון',en:'Tangless Helicoil NAS1130 הליקויל',tab:'inserts',sub:'helicoil',def:'יתרון: אין לשון לשבור, ולכן אין שבר שנשאר בתוך המכונה · התקנה: כלי ייעודי שתופס מגרעת בכריכה · פירוק: אפשרי, בכלי ייעודי · תקן, אינצ׳ים: NAS1130 · תקן, מטרי: NA0276 · אורך: מ-1 עד 3 פעמים הקוטר · שימוש: תעופה, אלקטרוניקה, חללים סגורים'},
  {icon:'🔩',cat:'קשיחים',he:'Recoil — מקביל ל-Helicoil',en:'Recoil Helicoil Snap-on Industrial STI Taps vs. Tangless',tab:'inserts',sub:'helicoil',def:'אוסטרליה תואם STI יצרן: Recoil — אוסטרליה · Snap-on Industrial · תאימות: תואם Helicoil ← אותם STI Taps! · יתרו'},
  {icon:'🔩',cat:'קשיחים',he:'יישומי Helicoil',en:'Helicoil Al/Mg Steel Insert',tab:'inserts',sub:'helicoil',def:'מתי להשתמש תיקון הברגה: בורג שנתפס/קרע → Helicoil = כחדש · Al/Mg → Steel: בורג פלדה ב-Al → Helicoil מגן! · ראש'},
  {icon:'🔩',cat:'קשיחים',he:'מהו Keensert?',en:'Keensert Insert Keys Pull-out vs. Helicoil קינסרט MS51830 קשיח מוצק',tab:'inserts',sub:'keensert',def:'עיקרון: תותב מוצק עם הברגה בחוץ ובפנים, ופינים שננעצים בחומר ומונעים סיבוב · מספר פינים: 2 במידות קטנות, 4 מ-5/16 ומעלה, לפי ACME · קידוח ומברז: רגילים, לפי ההברגה החיצונית · חומר: נירוסטה 303, A286 או פלדה 4140. הפינים 302 · תקנים: MS51830,…'},
  {icon:'🔩',cat:'קשיחים',he:'Keensert Drill Chart',en:'Keensert Drill Chart',tab:'inserts',sub:'keensert',def:'קדח מיוחד!'},
  {icon:'🔩',cat:'קשיחים',he:'תהליך התקנה Keensert',en:'Keensert Drill Size Tap STI Standard',tab:'inserts',sub:'keensert',def:'4 שלבים 1. קדח: Keensert Drill Size · 2. מברז: מברז תקני לפי ההברגה החיצונית (לא STI) · 3. הכנסה: מברג הכנסה מיוח'},
  {icon:'🔩',cat:'קשיחים',he:'Keensert vs Helicoil',en:'Keensert Helicoil Pull-out vs.',tab:'inserts',sub:'keensert',def:'השוואה Pull-out חוזק: Keensert ↑↑ vs. Helicoil · תיקון מידה: שניהם — Helicoil קל יותר · פירוק: Helicoil ✅ · Ke'},
  {icon:'🔩',cat:'קשיחים',he:'Time-Sert — Insert מוצק עם Flange',en:'Time-Sert Insert Flange',tab:'inserts',sub:'timesert',def:'עיקרון: תותב מוצק דק עם צווארון למעלה. בהתקנה הכריכות התחתונות מתרחבות וננעלות · צווארון: קובע את העומק ולא נותן לתותב לרדת · מברז: מיוחד, מהערכה. לא מברז רגיל · ערכה: מקדח, כלי לשקע, מברז ומברג התקנה · חומר: פלדה 12L14 או נירוסטה 303 · שימוש:…'},
  {icon:'🔩',cat:'קשיחים',he:'ENSAT — קשיח שחותך הברגה',en:'ENSAT llhoff Solid Insert Type Hex Drive Slot DIN Böllhoff Kerb Konus קשיח',tab:'inserts',sub:'timesert',def:'עיקרון: תותב מוצק שחותך בעצמו את ההברגה החיצונית בחור קדוח או יצוק · 302: חריץ חיתוך. המומלץ לרוב השימושים, M2–M30 · 307, 308: שלושה חורי חיתוך ודופן עבה, לחומר קשה לעיבוד · 302 2: עם משושה פנימי להתקנה מהירה, M4–M12 · חומר הגוף: סגסוגות קלות,…'},
  {icon:'🔩',cat:'קשיחים',he:'Locking vs Non-Locking',en:'Locking Non-Locking Flange',tab:'inserts',sub:'timesert',def:'בחירה Non-Locking: ניתן להסרה · תיקון בלבד · Locking: נועל Flange · קבוע · עומסים גבוהים · מתי Locking?: ראשי'},
  {icon:'🔩',cat:'קשיחים',he:'Rivet Nut — עקרון',en:'Rivet Nut Pop Mild Steel Cu-Ni Monel אום ניט ניטים מוברג',tab:'inserts',sub:'rivetnut',def:'עיקרון: מכניסים לחור, מושכים, והגוף מתקפל מאחורי הפח ונועל · מידות נפוצות: M3–M12 · עובי הפח: מ-0.5 mm ועד 3–4 mm בדגם רגיל. לפי הדגם · חומר: פלדה, נירוסטה, אלומיניום · שימוש: פח דק, צינור סגור, ארונות ורכב'},
  {icon:'🔩',cat:'קשיחים',he:'סוגי Rivet Nut',en:'Rivet Nut Round Body Hex Flat Head',tab:'inserts',sub:'rivetnut',def:'גוף עגול: חור עגול פשוט. גוף עם חריצים מסתובב פחות · גוף משושה: חור משושה, העמידות הטובה ביותר לסיבוב · ראש שטוח: נשאר מעל הפח ונושא עומס · ראש נמוך: כמעט בלי בליטה, בלי לשקע את החור · ראש שקוע: למשטח חלק. צריך שקע בפח · צווארון רחב: לחומר רך או…'},
  {icon:'🔩',cat:'קשיחים',he:'Rivet Nut — מידות קדח',en:'Rivet Nut',tab:'inserts',sub:'rivetnut',def:'Hole Size'},
  {icon:'🔩',cat:'קשיחים',he:'כלי הכנסה — Installation Tools',en:'Installation Tools Hand Tool M10 Pneumatic M16 Cordless Avdel M4-M12',tab:'inserts',sub:'rivetnut',def:'ידני · פנאומטי · חשמלי Hand Tool: מ-M3 עד M10 · לכמויות קטנות · Pneumatic: ↑מהירות · מ-M3 עד M16 · Cordless (A'},
  {icon:'🔩',cat:'קשיחים',he:'Self-Clinching Standoff / Nut',en:'Self-Clinching Standoff Nut Insert Push-out Force',tab:'inserts',sub:'press_fit',def:'עיקרון: לוחצים את האום לחור עגול, והפח זורם לתוך חריץ בגוף שלו ונועל · עובי מינימלי: לרוב 0.8–1 mm, ובחלק מהדגמים 0.5 mm · קשיות הפח, S: עד HRB 80 · קשיות הפח, CLS: עד HRB 70 · קשיות הפח, CLA: עד HRB 50 · פח נירוסטה: רק דגם מוקשה, SP: עד HRB 90'},
  {icon:'🔩',cat:'קשיחים',he:'PEM סוגים עיקריים',en:'PEM Nut M10 M2-M10 Standoff M2-M8 CLS FH אום לחיצה פמים',tab:'inserts',sub:'press_fit',def:'S, SS: אום מפלדה · CLS, CLSS: אום מנירוסטה, לפח פלדה או אלומיניום · SP: אום מנירוסטה מוקשית, לפח נירוסטה · CLA: אום מאלומיניום · FH: בורג עם ראש שנשאר חלק עם הפח. FHA מאלומיניום · SO, BSO: עמוד מרווח, פתוח או סגור. SOA מאלומיניום'},
  {icon:'🔩',cat:'קשיחים',he:'התקנת PEM',en:'PEM Hand/Pneumatic/C-Press Anvil Chart',tab:'inserts',sub:'press_fit',def:'חור: עגול ורגיל, במידה מהטבלה. בלי פאזה ובלי הסרת גרד · כלי: מכבש שלוחץ במקביל, עם פונץ׳ וסדן מתאימים · סוף הלחיצה: כשהראש נוגע בפח. לחיצה נוספת מעוותת · סדר: קודם קשיח, ואחר כך כיפוף קרוב, אם יש מרחק מספיק · בדיקה: כוח דחיפה החוצה ומומנט, לפי…'},
  {icon:'🔩',cat:'קשיחים',he:'Spirol / HAEGER Alternatives',en:'Spirol HAEGER Alternatives Coiled Pins Inserts Self-clinching Insert llhoff RIVK',tab:'inserts',sub:'press_fit',def:'מקבילים ל-PEM Spirol: Coiled Pins + Inserts · Self-clinching · HAEGER: ייצרן מכונות + Insert ייחודי · Böllhoff'},
  {icon:'🔩',cat:'קשיחים',he:'Ultrasonic Insert — אולטרסאונד',en:'Ultrasonic Insert kHz H59 Brass ABS POM PBT PEEK',tab:'inserts',sub:'plastic_insert',def:'עיקרון: רטט ב-20–40 kHz מחמם את המגע, והפלסטיק נמס סביב הקשיח ומתקשה · חומר הקשיח: לרוב פליז, עם קורדל בשני כיוונים · מתאים ל-: ABS, PC, PA ופלסטיק אחר שנמס בחימום · לא מתאים ל-: תרמוסט, כמו אפוקסי ופנול. הוא לא נמס שוב · מול הכנסה בחום: מהיר…'},
  {icon:'🔩',cat:'קשיחים',he:'Heat-Set Insert — חום',en:'Heat-Set Insert PLA קשיח הדפסת תלת ממד PETG',tab:'inserts',sub:'plastic_insert',def:'עיקרון: מלחם מחמם את הקשיח, והוא שוקע בפלסטיק שמתרכך סביבו · PLA: כ-225°C · PETG: כ-245°C · ABS: כ-265°C · כלל: 10–20°C מעל טמפרטורת ההדפסה · בייצור: כ-20°C מעל נקודת ההתכה, לפלסטיק גבישי למחצה'},
  {icon:'🔩',cat:'קשיחים',he:'Press-in Insert — לחץ קר',en:'Press-in Insert Pull-out Knurled Body',tab:'inserts',sub:'plastic_insert',def:'פשוט ↓חוזק עקרון: לחץ ← ← בהתאמה הדוקה · חוזק: נמוך יחסית — ↓Pull-out · Knurled Body: גוף מחורץ → ↑אחיזה'},
  {icon:'🔩',cat:'קשיחים',he:'Expansion Insert — הרחבה',en:'Expansion Insert Thermoset Plastics Composites',tab:'inserts',sub:'plastic_insert',def:'Thermoset · Composites עקרון: בורג מהדק → גוף Insert מתרחב · שימוש: Thermoset Plastics · Composites · פלסטיק ק'},
  {icon:'🔩',cat:'קשיחים',he:'Molded-in Insert',en:'Molded-in Insert',tab:'inserts',sub:'plastic_insert',def:'הכי חזק עקרון: Insert בתוך תבנית ← יציקה סביבו · חוזק: ↑↑↑ הכי גבוה — חלק ממבנה החלק · ⚠️ חיסרון: מסבך תבנית ·'},
  {icon:'🔩',cat:'קשיחים',he:'Rosan Insert — מהו?',en:'Rosan Insert Locking Ring Al/Ti Pull-out',tab:'inserts',sub:'rosan',def:'עיקרון: תותב או פין מוברג שננעל בטבעת משוננת · טבעת הנעילה: השיניים הפנימיות נכנסות לשיני התותב, והחיצוניות ננעצות בחומר הגוף · נעילה: מכנית מפני סיבוב, בחומר רך ובחומר קשה · חומר, לדוגמה: פלדה 4130, נירוסטה A286 · תקן לפינים: MS51989, לפי…'},
  {icon:'🔩',cat:'קשיחים',he:'Rosan Types',en:'Rosan Types Type Standard Wall Thin Nut Hex',tab:'inserts',sub:'rosan',def:'תותב: הברגה פנימית בחומר רך · פין מוברג: הברגה בולטת שלא מסתחררת עם האום · מתאם הידראולי: חיבור צינור לגוף, עם טבעת O וטבעת נעילה · חומר המתאם: טיטניום, נירוסטה, אלומיניום או Inconel'},
  {icon:'🔩',cat:'קשיחים',he:'Spiralock — Aviation Locking',en:'Spiralock Aviation Locking Nyloc Loctite Safety Wire Self-Lock',tab:'inserts',sub:'rosan',def:'עיקרון: הברגה פנימית עם רמפה של 30° בשורש. הבורג נצמד אליה לאורך כל הכריכות · יתרון: העומס מתחלק בין הכריכות, והבורג עמיד יותר לרטט · בורג: רגיל · כלי: מברז ייעודי, או תותב מוכן עם הצורה הזאת · שימוש: תעופה, חלל, רפואה'},
  {icon:'🔩',cat:'קשיחים',he:'E-Z Lok — עקרון',en:'E-Z Lok Insert Knurl',tab:'inserts',sub:'ezlok',def:'למתכת: תותב מוצק מפלדה או נירוסטה · קידוח ומברז: רגילים. לא צריך כלי מיוחד · נעילה: דבק נעילת הברגה שכבר על התותב. חוזק מלא אחרי 72 שעות · לעץ: הברגה חיצונית גסה וחדה · לפלסטיק: הכנסה בלחיצה, בחום או באולטרסאונד'},
  {icon:'🔩',cat:'קשיחים',he:'סוגי E-Z Lok',en:'E-Z Lok Through-Thread Flush Press-In Knurl Knife Thread',tab:'inserts',sub:'ezlok',def:'E-Z LOK: מתכת. תותב מוצק · E-Z Coil: מתכת. סליל, כמו Helicoil · E-Z Knife: עץ קשה ופלסטיק. הברגה חדה · E-Z Hex: עץ רך. מוברג במפתח אלן · E-Z Fin: עץ רך או פלסטיק. נכנס בלחיצה'},
  {icon:'🔩',cat:'קשיחים',he:'Tee Nut / Barrel Nut — רהיטים',en:'Tee Nut Barrel Cross Dowel',tab:'inserts',sub:'ezlok',def:'עץ / MDF Tee Nut: פלנגה + שיניים → מוחדר ← ← פטיש · Barrel Nut: גלילי ← לחדיר · ← רהיטים להרכבה · Cross Dowel:'},
  {icon:'🔩',cat:'קשיחים',he:'מדריך בחירה מהיר',en:'Helicoil STI Keensert Time-Sert',tab:'inserts',sub:'comparison',def:'שאלות מפתח תיקון הברגה מהיר: → Helicoil STI · עומס כבד / ביטחוני: → Keensert · ראש מנוע / מנוע: → Time-Sert'},
  {icon:'🔩',cat:'קשיחים',he:'תקנים חשובים',en:'NASM Helicoil Wire Thread Insert Key-Lock Keensert NAS1130 Rosan Inserts Aviatio',tab:'inserts',sub:'comparison',def:'NASM21209: סליל עם לשון, נועל. בעבר MS21209 · NAS1130: סליל בלי לשון · NASM33537: מידות החור וההרכבה לסליל. לא Keensert · NASM8846: דרישות לקשיחי סליל. בעבר MIL-I-8846 · MS51830, NAS1394, NAS1395: תותב מוצק עם פינים, כמו Keensert · DIN 8140: סליל,…'},
  {icon:'🔩',cat:'קשיחים',he:'מחשבון STI Drill — Helicoil',en:'STI Drill Helicoil',tab:'inserts',sub:'calc_ins',def:''},
  {icon:'🔩',cat:'קשיחים',he:'מחשבון Rivet Nut — Hole Size',en:'Rivet Nut Hole Size',tab:'inserts',sub:'calc_ins',def:''}
,
  // === STANDARDS ===
  {icon:'📋',cat:'תקנים',he:'ISO 1101 — GD&T אירופאי',en:'ISO ASME Independence Principle First Angle',tab:'standards',sub:'gdt_std',def:'ISO/TC 213 מהדורה: ISO 1101:2017 · הבדל מ-ASME: Independence Principle — ברירת מחדל · הקרנה: First Angle (ISO E)'},
  {icon:'📋',cat:'תקנים',he:'ASME Y14 — סדרת שרטוט',en:'ASME Y14 Y14.1 A/B/C/D/E Y14.2 Y14.3 Views',tab:'standards',sub:'gdt_std',def:'Y14.1: גדלי דפים — A/B/C/D/E · Y14.2: קווי שרטוט ורישום · Y14.3: מבטים ופריסות (Views) · Y14.5: GD&T · Y14.36M: סמלי גימור משטח · Y14.41: 3D Digital Product Definition · Y14.100: Engineering Drawing Practices'},
  {icon:'📋',cat:'תקנים',he:'ISO — תקני שרטוט',en:'ISO Scales Title Block',tab:'standards',sub:'gdt_std',def:'ISO ISO 128: קווי שרטוט ותצוגות · ISO 5455: קנה מידה (Scales) · ISO 7200: כותרת שרטוט (Title Block)'},
  {icon:'📋',cat:'תקנים',he:'תקני מדידת גיאומטריה',en:'ISO Roundness Straightness Flatness צילינדריות',tab:'standards',sub:'gdt_std',def:'עגוליות: ISO 12181 · גליליות: ISO 12180 · ישרות: ISO 12780 · מישוריות: ISO 12781 · הגדרת הסבולות: ISO 1101 · עגוליות, ארהב: ASME B89.3.1'},
  {icon:'📋',cat:'תקנים',he:'גימור משטח — Surface',en:'Surface ISO Profile method Ra/Rz Areal Texture Sa/Sz ASME B46.1',tab:'standards',sub:'gdt_std',def:'פרופיל, Ra ו-Rz: ISO 21920, חלקים 1 עד 3, משנת 2021 · שטח, Sa ו-Sz: ISO 25178 · ארהב: ASME B46.1, וסימון לפי Y14.36 · הוחלפו: ISO 1302, ISO 4287, ISO 4288'},
  {icon:'📋',cat:'תקנים',he:'ASME B4.1/B4.2 — Fits אמריקאי',en:'ASME B4.1/B4.2 Fits Running Clearance RC1-RC9 Locational LC1-LC11 Interference L',tab:'standards',sub:'tolerances',def:'ASME B4.1: אינצ׳ים, עד קוטר 20 · RC1–RC9: מרווח לתנועה · LC, LT, LN: מיקום: מרווח, מעבר, לחץ · FN1–FN5: לחץ וכיווץ · ASME B4.2: מטרי, לפי שיטת ISO. התאמות מועדפות עד 500 mm'},
  {icon:'📋',cat:'תקנים',he:'ISO 1829 — בחירת אזורי סבולת',en:'ISO IT5-IT7 IT7-IT11 סובלנות',tab:'standards',sub:'tolerances',def:'מה התקן קובע: אילו אזורי סבולת לבחור מתוך ISO 286, כדי לצמצם כלים ומדים · דוגמאות לקדח: H7, H8, H9 · דוגמאות לציר: h6, g6, k6, p6'},
  {icon:'📋',cat:'תקנים',he:'ISO 286 — טבלת התאמות נפוצות',en:'ISO Fits',tab:'standards',sub:'tolerances',def:'H8/f7 לריצה, H7/g6 להחלקה, H7/h6 למיקום, H7/k6 ו-H7/n6 מעבר, H7/p6 ו-H7/s6 חפיפה, H7/u6 לחץ וכיווץ.'},
  {icon:'📋',cat:'תקנים',he:'תקני מדידה ו-CMM',en:'CMM ISO ASME B89.4 Performance',tab:'standards',sub:'tolerances',def:'ISO 1: טמפרטורת הייחוס למדידה: 20°C · ISO 10360: בדיקת ביצועים של CMM · ASME B89.4: המקבילה האמריקאית · VDI/VDE 2617: הנחיות גרמניות ל-CMM · ISO 14253-1: כללי החלטה: איך אי-הוודאות משפיעה על פסילה וקבלה · GUM: ISO/IEC Guide 98, חישוב אי-ודאות'},
  {icon:'📋',cat:'תקנים',he:'פלדות מבנה — ASTM/EN',en:'ASTM/EN ASTM A36 MPa A572 HSLA Steel Grade S235/S275/S355',tab:'standards',sub:'materials',def:'ASTM A36: כניעה 250 MPa לפחות · ASTM A572: Grade 50: כניעה 345 MPa לפחות · EN 10025-2: S235, S275, S355. המספר הוא הכניעה ב-MPa · S355 לפי עובי: 355 עד 16 mm, 345 עד 40, 335 עד 63, 325 עד 80 · EN 10025-3: מנורמלות, סיומת N · EN 10025-4: ערגול…'},
  {icon:'📋',cat:'תקנים',he:'פלדת פחמן — AISI/SAE',en:'AISI/SAE AISI Low Carbon C15 Medium C45 Cr-Mo CrMo4',tab:'standards',sub:'materials',def:'1018: C15, קרובה · 1045: C45 · 4140: 42CrMo4 · 4340: 36CrNiMo4 או 34CrNiMo6, קרובות · 8620: 20NiCrMo2-2 · ASTM A108: מוטות בגימור קר'},
  {icon:'📋',cat:'תקנים',he:'אל-חלד — Stainless Steel',en:'Stainless Steel ASTM A276 Bars and Shapes A240 Flat Products',tab:'standards',sub:'materials',def:'SS ASTM A276: SS Bars and Shapes · ASTM A240: SS Flat Products · EN 10088: SS — 1.4301/1.4404/1.4571'},
  {icon:'📋',cat:'תקנים',he:'אלומיניום',en:'ASTM B211 Alloy Bars/Rods/Wire B209 Sheet Plate AW-6061/7075',tab:'standards',sub:'materials',def:'Aluminum ASTM B211: Al Alloy Bars/Rods/Wire · ASTM B209: Al Alloy Sheet & Plate · EN 573: Al — EN AW-6061/7075'},
  {icon:'📋',cat:'תקנים',he:'טיטניום וסגסוגות על',en:'ASTM B265 Strip/Sheet/Plate AMS Ti-6Al-4V Bar Aerospace B637 Alloy Bars Inconel',tab:'standards',sub:'materials',def:'AMS 5662: Inconel 718, מוטות וחישולים, אחרי המסה. לפני הזדקנות · AMS 5663: אותם מוצרים, אחרי המסה והזדקנות. חזק וקשה לעיבוד · AMS 5596: Inconel 718, פחים · ASTM B637: סגסוגות ניקל מזדקנות, מוטות · AMS 4928: Ti-6Al-4V, מוטות וחישולים · ASTM B265:…'},
  {icon:'📋',cat:'תקנים',he:'כלים — Tool Steel',en:'Tool Steel ASTM A600 HSS M2/M42 A681 Alloy Steels D2/H13/A2 ISO Classification',tab:'standards',sub:'materials',def:'HSS · Cold · Hot ASTM A600: HSS (M2/M42 וכו`) — Tool Steel · ASTM A681: Alloy Tool Steels (D2/H13/A2) · ISO 49'},
  {icon:'📋',cat:'תקנים',he:'יציקות',en:'ASTM A48 Gray Iron Class A536 Ductile Grade EN-GJL-200/250/300',tab:'standards',sub:'materials',def:'Cast Iron · Cast Steel ASTM A48: Gray Iron — Class 20-60 · ASTM A536: Ductile Iron — Grade 65-45-12 · EN 1561:'},
  {icon:'📋',cat:'תקנים',he:'קפיצים ופלדות מיוחדות',en:'Music Wire SH/SL/SM Cr-V Spring',tab:'standards',sub:'materials',def:'Springs · Special EN 10270-1: Music Wire — SH/SL/SM · EN 10270-2: Cr-V Spring Wire · EN 10270-3: SS Spring Wir'},
  {icon:'📋',cat:'תקנים',he:'הברגות ISO מטרי',en:'ISO M1-M600 g/6H',tab:'standards',sub:'fasteners',def:'ISO 68-1: פרופיל הברגה מטרית — 60° · ISO 724: ממדי הברגה מטרית (M1-M600) · ISO 965-1: סובלנויות מטרי — 6g/6H'},
  {icon:'📋',cat:'תקנים',he:'הברגות אמריקאיות',en:'ASME B1.1 Unified Inch Screw Threads UNC Coarse UNF Fine',tab:'standards',sub:'fasteners',def:'UNC / UNF / UNEF ASME B1.1: Unified Inch Screw Threads · UNC: Coarse — 1/4-20, 3/8-16 · UNF: Fine — 1/4-28, 3/'},
  {icon:'📋',cat:'תקנים',he:'הברגות צנרת',en:'ASME B1.20.1 NPT National Pipe Taper ISO BSP BSPT/Rc Parallel BSPP/G',tab:'standards',sub:'fasteners',def:'NPT · BSP · G ASME B1.20.1: NPT — National Pipe Taper (US) · ISO 7-1: BSP Taper (BSPT/Rc) · ISO 228-1: BSP Par'},
  {icon:'📋',cat:'תקנים',he:'בורגים ואומים ISO',en:'ISO Hex Bolt Part/Full Thread Socket Head Cap Screw DIN CSK',tab:'standards',sub:'fasteners',def:'Fastener Standards ISO 4014/4017: Hex Bolt — Part/Full Thread · ISO 4762: Socket Head Cap Screw (DIN 912) · IS'},
  {icon:'📋',cat:'תקנים',he:'דרגות חוזק',en:'ISO Bolts/Screws Nuts Grade SAE J429',tab:'standards',sub:'fasteners',def:'ISO 898 / SAE J429 ISO 898-1: Bolts/Screws — 4.6/5.8/8.8/10.9/12.9 · ISO 898-2: Nuts — Grade 5/8/10/12 · SAE J'},
  {icon:'📋',cat:'תקנים',he:'מסמרות וחיבורים',en:'ISO Rivets Solid ASME B18.1.1 Small Spring Pins Slotted',tab:'standards',sub:'fasteners',def:'פין קפיצי מחורץ: ISO 8752 כבד, ISO 13337 קל · פין קפיצי מגולגל: ISO 8748, ISO 8750, ISO 8751 · בדיקת גזירה לפינים: ISO 8749, קטרים 0.8–25 mm · פין מיקום: ISO 2338 רך, ISO 8734 מוקשה · פין קוני: ISO 2339 · מסמרות: ISO 1051 קוטרי השוק, ASME B18.1.1'},
  {icon:'📋',cat:'תקנים',he:'AWS — American Welding Society',en:'AWS American Welding Society D1.1 Structural Steel D1.2 Aluminum D1.3 Sheet Meta',tab:'standards',sub:'welding',def:'AWS D1.1: Structural Welding — Steel · AWS D1.2: Structural Welding — Aluminum · AWS D1.3: Sheet Metal Weldin'},
  {icon:'📋',cat:'תקנים',he:'ISO — תקני ריתוך',en:'ISO Weld Quality B/C/D Fusion Joint Preparation',tab:'standards',sub:'welding',def:'ISO / EN ISO 5817: Weld Quality — B/C/D (Fusion) · ISO 10042: Al Weld Quality — B/C/D · ISO 9692: Joint Prepar'},
  {icon:'📋',cat:'תקנים',he:'תקני חומרי ריתוך — AWS Filler',en:'AWS Filler A5.1 SMAW Electrodes E6010/E7018 A5.18 MIG Steel ER70S-6 A5.10 ER4043',tab:'standards',sub:'welding',def:'Filler Metals AWS A5.1: SMAW Electrodes — E6010/E7018 · AWS A5.18: MIG Steel — ER70S-6 · AWS A5.10: MIG Al — E'},
  {icon:'📋',cat:'תקנים',he:'תקני בדיקת ריתוך',en:'ASME NDE Methods BPVC Section ISO Welds General Rules Radiographic Testing',tab:'standards',sub:'welding',def:'NDE / NDT ASME V: NDE Methods (BPVC Section V) · ISO 17635: NDE of Welds — General Rules · ISO 17636: RT — Rad'},
  {icon:'📋',cat:'תקנים',he:'כשירות מרתכים',en:'ISO Welder Qualification Fusion Steel ASME Welding Qualifications BPVC',tab:'standards',sub:'welding',def:'ISO 9606-1: הסמכת רתכים, פלדה · ISO 9606-2: הסמכת רתכים, אלומיניום · ISO 14732: מפעילי ריתוך אוטומטי. החליף את EN 1418 · ASME IX: הסמכות לכלי לחץ וצנרת · AWS D1.1: הסמכת רתכים למבני פלדה · AWS QC1: הסמכת מפקח ריתוך, CWI'},
  {icon:'📋',cat:'תקנים',he:'ריתוך — לחץ / צינורות',en:'ASME BPVC VIII Pressure Vessel Code B31.3 Process Piping B31.1 Power',tab:'standards',sub:'welding',def:'Pressure Vessels ASME BPVC VIII: Pressure Vessel Code · ASME B31.3: Process Piping · ASME B31.1: Power Piping'},
  {icon:'📋',cat:'תקנים',he:'אנודיזציה — Anodizing',en:'Anodizing MIL-A-8625 Type Chromic Sulfuric III Hard AMS Anodic Coating Undyed',tab:'standards',sub:'coatings',def:'Al Anodize MIL-A-8625: Type I (Chromic) / II (Sulfuric) / III (Hard) · AMS 2469: Hard Anodic Coating · AMS 247'},
  {icon:'📋',cat:'תקנים',he:'כרום ו-Electroless Nickel',en:'Electroless Nickel AMS Hard Chrome Electrodeposited Decorative',tab:'standards',sub:'coatings',def:'AMS 2460: כרום אלקטרוליטי. מחליף את QQ-C-320. Class 1 להגנה, Class 2 הנדסי · AMS 2406: כרום קשה · AMS 2404: ניקל כימי · ISO 4527: ניקל כימי, ניקל-זרחן · ISO 4526: ניקל אלקטרוליטי הנדסי, לא כימי · ASTM B733: ניקל כימי, דרגות עובי'},
  {icon:'📋',cat:'תקנים',he:'פסיבציה וציפוי Zn',en:'AMS Passivation Method ASTM A967 alternative B633 Electro Zinc Plating',tab:'standards',sub:'coatings',def:'AMS 2700: פסיבציה לנירוסטה. Method 1: חומצה חנקתית. Method 2: ציטרית · ASTM A967: תקן אזרחי, חנקתית או ציטרית · ASTM B633: אבץ אלקטרוליטי על פלדה · ASTM B695: אבץ מכני, בלי זרם · ISO 10683: פתיתי אבץ, ללא מימן מהתהליך'},
  {icon:'📋',cat:'תקנים',he:'פוספטציה וציפוי הגנה',en:'MIL-DTL-16232 Phosphate Coating Manganese/Zinc AMS Manganese MIL-PRF-85582 Epoxy',tab:'standards',sub:'coatings',def:'Phosphate · Paint MIL-DTL-16232: Phosphate Coating (Manganese/Zinc) · AMS 2481: Manganese Phosphate · MIL-PRF-'},
  {icon:'📋',cat:'תקנים',he:'טיפולי חום — Heat Treatment',en:'Heat Treatment AMS Steel Alloys Wrought',tab:'standards',sub:'coatings',def:'HT Standards AMS 2759: Heat Treatment Steel · AMS 2770: Heat Treatment Al Alloys · AMS 2774: Heat Treatment Wr'},
  {icon:'📋',cat:'תקנים',he:'Hydrogen Embrittlement',en:'Hydrogen Embrittlement ASTM F519 Testing Notched Bar F1940 Process Control Preve פריכות מימן אפיית מימן התפרכות',tab:'standards',sub:'coatings',def:'מתי מתחילים: רצוי תוך שעה מהציפוי, ולא יותר מ-3 שעות · לפני מה: לפני השחזה או כל עיבוד אחר · טמפרטורה וזמן: לפי חוזק הפלדה, בטבלת התקן · AMS 2759/9: אפיית מימן לחלקי פלדה בתעופה · ASTM F519: בדיקת התהליך במוט מחורץ תחת עומס · ASTM F1940: בקרת…'},
  {icon:'📋',cat:'תקנים',he:'AS9100 — תעופה',en:'AS9100 Rev QMS Aerospace ISO AS9102 First Article Inspection FAI AS9103 Variatio',tab:'standards',sub:'quality',def:'Aerospace QMS AS9100 Rev D: QMS Aerospace — ISO 9001 + תוספות · AS9102: First Article Inspection (FAI) · AS910'},
  {icon:'📋',cat:'תקנים',he:'IATF 16949 — רכב',en:'IATF QMS Automotive APQP Advanced Product Quality Planning PPAP Production Part ',tab:'standards',sub:'quality',def:'IATF 16949: ניהול איכות ברכב, יחד עם ISO 9001 · APQP: תכנון איכות מוקדם · PPAP: אישור חלק לייצור · FMEA: ספר AIAG & VDA משנת 2019, במקום מהדורה 4. דירוג AP במקום RPN · MSA: ניתוח מערכת המדידה · SPC: בקרת תהליך סטטיסטית'},
  {icon:'📋',cat:'תקנים',he:'SPC ו-Statistical',en:'SPC Statistical ISO Control Charts Means Sampling Variables',tab:'standards',sub:'quality',def:'Statistics ISO 7870: Control Charts · ISO 7873: Control Charts — Means · ISO 3951: Sampling by Variables'},
  {icon:'📋',cat:'תקנים',he:'NDT / NDE',en:'NDT NDE ASNT SNT-TC-1A Personnel Qualification ISO ASTM E1444 Magnetic Particle',tab:'standards',sub:'quality',def:'הסמכת בודקים: SNT-TC-1A, ISO 9712, ובתעופה NAS 410 או EN 4179 · MT, מגנטית: ASTM E1444 · PT, נוזל חודר: ASTM E1417 · RT, רדיוגרפיה: ASTM E1742 · UT, אולטרסאונד: ASTM E2375, חומר מעורגל ומחושל. מחליף את MIL-STD-2154'},
  {icon:'📋',cat:'תקנים',he:'MIL-STD — ציפויים',en:'MIL-STD MIL-A-8625 Anodic Coatings MIL-DTL-5002 Surface Treatments Iron/Steel MI',tab:'standards',sub:'military',def:'MIL-PRF-8625: אנודייז לאלומיניום. בעבר MIL-A-8625 · MIL-DTL-5541: ציפוי המרה כימי לאלומיניום · MIL-DTL-5002: טיפולי שטח וציפויים למתכות במערכות נשק · MIL-DTL-16232: פוספט כבד, מנגן או אבץ · MIL-PRF-680: ממס לניקוי שומנים · MIL-PRF-81322: גריז לכלי…'},
  {icon:'📋',cat:'תקנים',he:'MIL-STD — תהליכים',en:'MIL-STD MIL-STD-130 Identification Marking Military Property MIL-STD-792 Critica',tab:'standards',sub:'military',def:'MIL-STD-130: סימון ציוד צבאי אמריקאי, כולל קוד UID · MIL-STD-810: בדיקות סביבה · MIL-STD-1472: הנדסת אנוש · MIL-STD-1553: אפיק נתונים באוויוניקה · MMPDS: תכונות מתכות לתכן מטוסים. מחליף את MIL-HDBK-5'},
  {icon:'📋',cat:'תקנים',he:'AMS — Aerospace Material Specs',en:'AMS Aerospace Material Specs Shot Peening Computer Controlled Passivation',tab:'standards',sub:'military',def:'SAE / AMS AMS 2430: Shot Peening · AMS 2432: Shot Peening — Computer Controlled · AMS 2700: Passivation SS'},
  {icon:'📋',cat:'תקנים',he:'NASM — Fasteners Aerospace',en:'NASM Fasteners Aerospace Helicoil Wire Thread Insert Key-Lock Keensert Fastener ',tab:'standards',sub:'military',def:'NASM21250: בורג מתיחה עם ראש 12 פינות, 180 ksi, כלומר 1,241 MPa. בעבר MS21250 · NASM21209: קשיח סליל נועל, כמו Helicoil · NASM33537: מידות החור וההרכבה לקשיח סליל · MS51830, NAS1395: תותב עם פינים, כמו Keensert · NASM1312: שיטות בדיקה למחברים ·…'},
  {icon:'📋',cat:'תקנים',he:'DEF STAN — ביטחוני בריטי',en:'DEF STAN Design Military Aircraft Anodic Coating Cadmium Plate Aerospace',tab:'standards',sub:'military',def:'DEF STAN 00-970: דרישות תכן לכלי טיס צבאיים · DEF STAN 03-2: ניקוי והכנת משטחי מתכת. היום SAE AMS 03-2 · DEF STAN 03-5: ניקל כימי · DEF STAN 03-19: קדמיום אלקטרוליטי · DEF STAN 03-24: אנודייז כרומי · DEF STAN 03-25: אנודייז גופרתי · DEF STAN…'},
  {icon:'📋',cat:'תקנים',he:'RCC / Rafael / IAI Specs',en:'RCC Rafael IAI Specs MIL-STD AMS',tab:'standards',sub:'military',def:'🇮🇱 ישראל ביטחוני MIL-STD בישראל: תקנים אמריקאיים נהוגים בתעשייה · ת`ל ביטחוני: תקני מכון התקנים לביטחון · AMS'},
  {icon:'📋',cat:'תקנים',he:'מכון התקנים הישראלי — מת`י',en:'A4/A3/A0 GHS',tab:'standards',sub:'israel',def:'תי 1: צמנט רגיל. לא מידות נייר · תי 2302 חלק 1: סיווג, תיווי, סימון ואריזה של חומרים מסוכנים, לפי GHS · תקן רשמי: חובה לפי חוק. ביבוא נבדקת ההתאמה אליו · תקן לא רשמי: מחייב רק כשהחוזה או השרטוט מפנים אליו · חיפוש: באתר מכון התקנים, לפי מספר או נושא'},
  {icon:'📋',cat:'תקנים',he:'תקנות בטיחות — עבודה',en:'',tab:'standards',sub:'israel',def:'פקודת הבטיחות בעבודה: מכונות, ציוד הרמה, דודי קיטור וקולטי אוויר · בודק מוסמך: בודק ציוד הרמה וכלי לחץ בתדירות שקובע החוק · ציוד מגן אישי: חובת המעסיק לספק, וחובת העובד להשתמש · סימון CE: סימון אירופי. הוא לא תקן ישראלי, והתנאים להכרה בו ביבוא…'},
  {icon:'📋',cat:'תקנים',he:'ת`י — תקנים מקבילים ISO',en:'ISO',tab:'standards',sub:'israel',def:'ת`י ≡ ISO ת`י ISO 9001: ניהול איכות · ת`י ISO 14001: ניהול סביבה · ת`י ISO 45001: בטיחות ובריאות תעסוקתית'},
  {icon:'📋',cat:'תקנים',he:'תקנות סביבה — ישראל',en:'REACH RoHS Cd/Hg VOC',tab:'standards',sub:'israel',def:'RoHS: עופרת, כספית, קדמיום, כרום 6, ומעכבי בעירה מבוססי ברום, וגם ארבעה פתלטים. ציוד חשמלי · REACH: רישום והגבלת כימיקלים באיחוד. נוגע ליצואנים · כרום 6: משפיע על כרום קשה, כרומט ואנודייז כרומי · בישראל: היתרי פליטה והיתר רעלים, המשרד להגנת הסביבה'}
,
  // === GLOSSARY NEW ===
  {icon:'📄',cat:'מבנה שרטוט',he:'כותרת השרטוט',en:'Title Block',tab:'glossary',def:'תיבה בפינת הדף עם שם הפריט, מספר שרטוט, גרסה, קנה מידה, חומר וסובלנות כללית.'},
  {icon:'📄',cat:'מבנה שרטוט',he:'רשימת חלקים',en:'Bill of Materials',abbr:'BOM',tab:'glossary',def:'טבלה המפרטת כל חלק בהרכבה: מספר פריט, מק`ט, תיאור, כמות וחומר.'},
  {icon:'📄',cat:'מבנה שרטוט',he:'גרסה',en:'Revision',abbr:'Rev',tab:'glossary',def:'מספר/אות המציינים את גרסת השרטוט הנוכחית, מתועד בטבלת שינויים.'},
  {icon:'📄',cat:'מבנה שרטוט',he:'קנה מידה',en:'Scale',tab:'glossary',def:'יחס בין גודל הציור לגודל האמיתי, למשל 1:2 (מוקטן) או 2:1 (מוגדל). המידות הכתובות תמיד בגודל אמיתי.'},
  {icon:'📄',cat:'מבנה שרטוט',he:'נקודת ייחוס',en:'Datum',tab:'glossary',def:'משטח/ציר ייחוס (מסומן A,B,C) ממנו נמדדים מאפיינים גיאומטריים ומידות.'},
  {icon:'📄',cat:'מבנה שרטוט',he:'הרטיה זווית ראשונה',en:'First Angle Projection',tab:'glossary',def:'שיטת הרטיה ISO — הראייה מופיעה בצד הנגדי לכיוון ההסתכלות. נפוץ בישראל ואירופה.'},
  {icon:'📄',cat:'מבנה שרטוט',he:'הרטיה זווית שלישית',en:'Third Angle Projection',tab:'glossary',def:'שיטת הרטיה ANSI — הראייה מופיעה באותו צד שמסתכלים ממנו. נפוץ בארה`ב.'},
  {icon:'📄',cat:'מבנה שרטוט',he:'איזומטריה',en:'Isometric View',tab:'glossary',def:'ראייה תלת-ממדית להמחשה, בזווית 30° לכל ציר. לא לשימוש למדידה.'},
  {icon:'📄',cat:'מבנה שרטוט',he:'ראייה מפורטת',en:'Detail View',tab:'glossary',def:'הגדלה של אזור קטן בשרטוט להבהרת פרטים עדינים, מסומנת בעיגול ואות.'},
  {icon:'📄',cat:'קווים',he:'קו גלוי',en:'Visible Line',tab:'glossary',def:'קו רציף עבה המסמן קצה או משטח הנראה ישירות. העובי הגדול ביותר בשרטוט.'},
  {icon:'📄',cat:'קווים',he:'קו נסתר',en:'Hidden Line',tab:'glossary',def:'קו מקווקו המסמן קצה/משטח המוסתר מאחורי חלק אחר.'},
  {icon:'📄',cat:'קווים',he:'קו מרכז',en:'Center Line',abbr:'CL',tab:'glossary',def:'קו דק מעורב (ארוך-קצר) המסמן ציר סימטריה או מרכז חור.'},
  {icon:'📄',cat:'קווים',he:'קו חתך',en:'Section Line / Cutting Plane Line',tab:'glossary',def:'קו עבה מעורב עם חיצים ואותיות (A-A) המסמן היכן `חותכים` את הפריט.'},
  {icon:'📄',cat:'קווים',he:'קו מימד',en:'Dimension Line',tab:'glossary',def:'קו דק עם חיצים בשני קצותיו, מציין את המידה הנמדדת.'},
  {icon:'📄',cat:'קווים',he:'קו עזר',en:'Extension Line',tab:'glossary',def:'קו דק היוצא מקצה הפריט כדי לאפשר מיקום קו המימד מחוץ לציור.'},
  {icon:'📄',cat:'קווים',he:'קו גלי',en:'Phantom / Break Line',tab:'glossary',def:'קו גלי המסמן חתך חלקי או קיצור של חלק ארוך.'},
  {icon:'📄',cat:'קווים',he:'הצללה',en:'Hatching',tab:'glossary',def:'קווים אלכסוניים ב-45° המסמנים חומר מוצק בתוך אזור חתך.'},
  {icon:'📐',cat:'מימוד',he:'מימוד שרשרת',en:'Chain Dimensioning',tab:'glossary',def:'מידות עוקבות זו אחר זו — סובלנויות מצטברות בכל קישור.'},
  {icon:'📐',cat:'מימוד',he:'מימוד מקביל',en:'Parallel Dimensioning',tab:'glossary',def:'כל המידות נמדדות מאותה נקודת בסיס — ללא הצטברות סובלנויות.'},
  {icon:'📐',cat:'מימוד',he:'מימוד בסיסי',en:'Baseline Dimensioning',tab:'glossary',def:'כמו מקביל, עם סימון Datum מפורש בנקודת האפס.'},
  {icon:'📐',cat:'מימוד',he:'מידה בסיסית',en:'Basic Dimension',tab:'glossary',def:'מידה ללא סובלנות ישירה (בתוך מסגרת), הסובלנות מוגדרת ב-FCF נפרד.'},
  {icon:'📐',cat:'מימוד',he:'קוטר',en:'Diameter',abbr:'⌀',tab:'glossary',def:'מידת רוחב מעגל מקצה לקצה דרך המרכז.'},
  {icon:'📐',cat:'מימוד',he:'רדיוס',en:'Radius',abbr:'R',tab:'glossary',def:'מרחק ממרכז מעגל לקצהו.'},
  {icon:'📐',cat:'מימוד',he:'פאזה',en:'Chamfer',abbr:'C',tab:'glossary',def:'שיפוע קטן בקצה חלק, למשל C2 = פאזה 2mm בזווית 45°.'},
  {icon:'📏',cat:'סובלנויות',he:'סובלנות',en:'Tolerance',tab:'glossary',def:'טווח הסטייה המותר ממידה נומינלית.'},
  {icon:'📏',cat:'סובלנויות',he:'דרגת דיוק',en:'IT Grade',tab:'glossary',def:'רמת דיוק ISO מ-IT01 (מדויק ביותר) עד IT18 (גס). IT7 = התאמות מועדפות.'},
  {icon:'📏',cat:'סובלנויות',he:'התאמה',en:'Fit',tab:'glossary',def:'היחס בין חור לציר — הזזה, מעבר, או לחץ.'},
  {icon:'📏',cat:'סובלנויות',he:'התאמת הזזה',en:'Clearance Fit',tab:'glossary',def:'רווח מובטח בין ציר לחור — מחליק ביד, למשל H7/f6.'},
  {icon:'📏',cat:'סובלנויות',he:'התאמת לחץ',en:'Interference Fit',tab:'glossary',def:'חפיפה קבועה — ציר גדול מהחור, דורש פרס/חימום, למשל H7/p6.'},
  {icon:'📏',cat:'סובלנויות',he:'התאמת מעבר',en:'Transition Fit',tab:'glossary',def:'ייתכן רווח קטן או חפיפה קלה, תלוי בערכים בפועל, למשל H7/k6.'},
  {icon:'📏',cat:'סובלנויות',he:'גודל נומינלי',en:'Nominal Size',tab:'glossary',def:'המידה הבסיסית המעוגלת, ללא סובלנות (למשל ⌀50).'},
  {icon:'⌖',cat:'GD&T',he:'מסגרת בקרת מאפיין',en:'Feature Control Frame',abbr:'FCF',tab:'glossary',def:'תיבה המכילה: סמל גיאומטרי | אזור סובלנות | Datum-ים | מוד. חומר.'},
  {icon:'⌖',cat:'GD&T',he:'מצב חומר מרבי',en:'Maximum Material Condition',abbr:'MMC',tab:'glossary',def:'מצב בו לחלק יש הכי הרבה חומר (חור הכי קטן / ציר הכי גדול). מאפשר בונוס סובלנות.'},
  {icon:'⌖',cat:'GD&T',he:'מצב חומר מינימלי',en:'Least Material Condition',abbr:'LMC',tab:'glossary',def:'מצב בו לחלק יש הכי פחות חומר (חור הכי גדול / ציר הכי קטן).'},
  {icon:'⌖',cat:'GD&T',he:'ללא קשר לגודל',en:'Regardless of Feature Size',abbr:'RFS',tab:'glossary',def:'הסובלנות חלה ללא קשר לגודל בפועל של המאפיין — ברירת המחדל כשאין M או L.'},
  {icon:'⌖',cat:'GD&T',he:'בונוס סובלנות',en:'Bonus Tolerance',tab:'glossary',def:'סובלנות נוספת המתקבלת כאשר מאפיין סוטה מ-MMC.'},
  {icon:'⌖',cat:'GD&T',he:'ישרות',en:'Straightness',tab:'glossary',def:'מאפיין צורה — סטיית קו/ציר מקו ישר. ללא Datum.'},
  {icon:'⌖',cat:'GD&T',he:'שטחיות',en:'Flatness',tab:'glossary',def:'מאפיין צורה — סטיית משטח ממישור. ללא Datum.'},
  {icon:'⌖',cat:'GD&T',he:'עגוליות',en:'Circularity',tab:'glossary',def:'מאפיין צורה — סטיית חתך עגול ממעגל מושלם. ללא Datum.'},
  {icon:'⌖',cat:'GD&T',he:'גליליות',en:'Cylindricity',tab:'glossary',def:'מאפיין צורה — שילוב ישרות+עגוליות+מקביליות לתחום גלילי שלם.'},
  {icon:'⌖',cat:'GD&T',he:'מקביליות',en:'Parallelism',tab:'glossary',def:'מאפיין כיוון — סטיית משטח/ציר ממקביל ל-Datum. Datum חובה.'},
  {icon:'⌖',cat:'GD&T',he:'ניצבות',en:'Perpendicularity',tab:'glossary',def:'מאפיין כיוון — סטייה מ-90° ביחס ל-Datum. Datum חובה.'},
  {icon:'⌖',cat:'GD&T',he:'זוויתיות',en:'Angularity',tab:'glossary',def:'מאפיין כיוון — סטייה מזווית נומינלית שאינה 0°/90°. Datum חובה.'},
  {icon:'⌖',cat:'GD&T',he:'מיקום',en:'Position',tab:'glossary',def:'הסמל הנפוץ ביותר — מגדיר מיקום תלת-ממדי של חור/ציר ביחס ל-Datum-ים, באזור גלילי.'},
  {icon:'⌖',cat:'GD&T',he:'ריכוזיות',en:'Concentricity',tab:'glossary',def:'מרכז חתך חייב להיות בסובלנות ביחס לציר Datum. הוסרה ב-ASME Y14.5-2018; במקומה Runout, Position או Profile. ב-ISO 1101 עדיין קיימת.'},
  {icon:'⌖',cat:'GD&T',he:'פרופיל קו',en:'Profile of a Line',tab:'glossary',def:'סובלנות על צורת קו חופשי דו-ממדי, כמו פרופיל כנף.'},
  {icon:'⌖',cat:'GD&T',he:'זריקה',en:'Runout',tab:'glossary',def:'נדנוד מרבי בחתך יחיד תוך סיבוב סביב Datum.'},
  {icon:'⌖',cat:'GD&T',he:'זריקה כוללת',en:'Total Runout',tab:'glossary',def:'כמו זריקה, אך לאורך כל הגליל — מחמיר יותר.'},
  {icon:'✨',cat:'גימור משטח',he:'חספוס ממוצע',en:'Roughness Average',abbr:'Ra',tab:'glossary',def:'מדד החספוס הנפוץ ביותר, ביחידות מיקרומטר. Ra 1.6 = ברירת המחדל.'},
  {icon:'✨',cat:'גימור משטח',he:'גובה חספוס ממוצע',en:'Mean Roughness Depth',abbr:'Rz',tab:'glossary',def:'ממוצע 5 הפסגות וה-5 השקעים הקיצוניים ביותר. לא ניתן להמרה מדויקת מ-Ra.'},
  {icon:'✨',cat:'גימור משטח',he:'דרגת חספוס',en:'Roughness Grade Number',abbr:'N-Grade',tab:'glossary',def:'סולם N1-N12 (ISO 1302, הוצא משימוש ב-ISO 21920 החדש). N6=Ra0.8, N7=Ra1.6.'},
  {icon:'✨',cat:'גימור משטח',he:'כיוון מרקם',en:'Lay',tab:'glossary',def:'הכיוון הדומיננטי של סימני העיבוד על המשטח (לדוגמה מקבילות בשחיקה).'},
  {icon:'🔩',cat:'הברגות',he:'קוטר נקוב',en:'Major Diameter',abbr:'d',tab:'glossary',def:'הקוטר הגדול ביותר בהברגה — נמדד בקודקודי החוט.'},
  {icon:'🔩',cat:'הברגות',he:'קוטר קטן',en:'Minor Diameter',abbr:'d1',tab:'glossary',def:'הקוטר הקטן ביותר בהברגה — נמדד בשקעי החוט.'},
  {icon:'🔩',cat:'הברגות',he:'קוטר פסיעה',en:'Pitch Diameter',abbr:'d2',tab:'glossary',def:'הקוטר התיאורטי שבו עובי החוט שווה לעובי החריץ.'},
  {icon:'🔩',cat:'הברגות',he:'צעד',en:'Pitch',abbr:'P',tab:'glossary',def:'המרחק בין שני חוטי הברגה עוקבים, ב-mm.'},
  {icon:'🔩',cat:'הברגות',he:'צעד גס',en:'Coarse Thread',tab:'glossary',def:'צעד ברירת המחדל בהברגה מטרית, לא מצוין בנפרד. M12=M12×1.75.'},
  {icon:'🔩',cat:'הברגות',he:'צעד עדין',en:'Fine Thread',tab:'glossary',def:'צעד קטן יותר, תמיד מצוין במפורש, לשימוש ברטט/דפנות דקות.'},
  {icon:'🔩',cat:'הברגות',he:'קוטר קידוח להברזה',en:'Tap Drill Size',tab:'glossary',def:'קוטר הקידוח לפני חיתוך הברגה פנימית = D − P.'},
  {icon:'⚡',cat:'ריתוך',he:'רגל ריתוך',en:'Weld Leg',tab:'glossary',def:'אורך הניצב במשולש מתכת הריתוך, נמדד מפינת החיבור.'},
  {icon:'⚡',cat:'ריתוך',he:'ריתוך פילה',en:'Fillet Weld',tab:'glossary',def:'ריתוך חיבור ניצב ללא הכנת קצה. הנפוץ ביותר.'},
  {icon:'⚡',cat:'ריתוך',he:'ריתוך חריץ',en:'Groove Weld',tab:'glossary',def:'ריתוך הדורש הכנת קצה (V, U, J), לחיבורים עבים.'},
  {icon:'⚡',cat:'ריתוך',he:'קו הפנייה',en:'Reference Line',tab:'glossary',def:'הקו האופקי בסמל ריתוך עליו מצוין הסמל הגיאומטרי.'},
  {icon:'⚡',cat:'ריתוך',he:'צד החץ',en:'Arrow Side',tab:'glossary',def:'הצד אליו מצביע החץ בקו ההפניה — ריתוך מתחת לקו = צד החץ.'},
  {icon:'🔧',cat:'הרכבה',he:'בלון',en:'Balloon',tab:'glossary',def:'עיגול עם מספר המסמן חלק בשרטוט הרכבה, תואם לטור ב-BOM.'},
  {icon:'🔧',cat:'הרכבה',he:'קו מפנה',en:'Leader Line',tab:'glossary',def:'קו המחבר בלון/הערה לחלק הספציפי בציור.'},
  {icon:'🔧',cat:'הרכבה',he:'חלק סטנדרטי',en:'Standard Part',tab:'glossary',def:'בורג, אום, שייבה או מסב — לא מצוירים, מוזמנים לפי תקן (ISO/DIN).'},
  {icon:'📖',cat:'קיצורים',he:'טיפוסי',en:'Typical',abbr:'TYP',tab:'glossary',def:'המידה/הדרישה חלה על כל המקומות הדומים בשרטוט.'},
  {icon:'📖',cat:'קיצורים',he:'מידת עזר',en:'Reference',abbr:'REF',tab:'glossary',def:'מידה לנוחות בלבד — אינה מחייבת בייצור.'},
  {icon:'📖',cat:'קיצורים',he:'לא לפי קנה מידה',en:'Not to Scale',abbr:'NTS',tab:'glossary',def:'המידה הזו אינה תואמת את קנה המידה הגרפי של הציור.'},
  {icon:'📖',cat:'קיצורים',he:'אלא אם צוין אחרת',en:'Unless Otherwise Specified',abbr:'U.O.S',tab:'glossary',def:'הדרישה הכללית חלה אלא אם נכתב אחרת באותו אזור.'},
  {icon:'📖',cat:'קיצורים',he:'מרבי',en:'Maximum',abbr:'MAX',tab:'glossary',def:'הערך הגבוה ביותר המותר.'},
  {icon:'📖',cat:'קיצורים',he:'מזערי',en:'Minimum',abbr:'MIN',tab:'glossary',def:'הערך הנמוך ביותר המותר.'},
  {icon:'📖',cat:'קיצורים',he:'לכל העומק',en:'Through',abbr:'THRU',tab:'glossary',def:'החור/התכונה עוברים לכל עובי החלק.'},
  {icon:'📖',cat:'קיצורים',he:'שקע חרוטי',en:'Countersink',abbr:'CSK',tab:'glossary',def:'הרחבה חרוטית בפתח חור להתאמת ראש בורג שטוח.'},
  {icon:'📖',cat:'קיצורים',he:'שקע גלילי',en:'Counterbore',abbr:'CBORE',tab:'glossary',def:'הרחבה גלילית בפתח חור להתאמת ראש בורג שקוע.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'קשיות רוקוול',en:'Rockwell Hardness',abbr:'HRC',tab:'glossary',def:'מדד קשיות נפוץ למתכות מוקשות, סולם C (לחומרים קשים).'},
  {icon:'🧲',cat:'טיפול בחומר',he:'ניטרוד',en:'Nitriding',tab:'glossary',def:'טיפול חום המחדיר חנקן למשטח לקשיות גבוהה ללא עיוות.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'אנודיזציה',en:'Anodizing',tab:'glossary',def:'ציפוי חמצני חשמלי לאלומיניום, להגנה מקורוזיה.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'ציפוי קדמיום',en:'Cadmium Plating',tab:'glossary',def:'ציפוי הגנה לפלדה בתעופה ובביטחון. אסור על טיטניום. רעיל.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'ריכוך (אנילינג)',en:'Annealing',tab:'glossary',def:'חימום ואיטי קירור להפחתת קשיות ומתחים פנימיים, הגמשת החומר לעיבוד.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'הרפיה (טמפרינג)',en:'Tempering',tab:'glossary',def:'חימום חוזר לאחר הקשחה, להפחתת שבריריות תוך שמירה על קשיות.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'הפגת מתחים',en:'Stress Relieving',tab:'glossary',def:'חימום מתון להפחתת מתחים פנימיים שנוצרו בעיבוד/ריתוך, ללא שינוי קשיות משמעותי.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'הקשחת משטח',en:'Case Hardening',tab:'glossary',def:'הקשחת שכבה דקה חיצונית בלבד, תוך שמירת ליבה רכה וגמישה.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'פסיבציה',en:'Passivation',tab:'glossary',def:'טיפול כימי המסיר ברזל חופשי משטח אל-חלד לשיפור עמידות קורוזיה.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'חמצון שחור',en:'Black Oxide',tab:'glossary',def:'ציפוי כימי דק, שחור, להגנה קלה מקורוזיה ולהפחתת השתקפות.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'גילוון',en:'Galvanizing',tab:'glossary',def:'ציפוי אבץ (טבילה חמה או חשמלי) להגנה מקורוזיה בפלדה.'},
  {icon:'🧲',cat:'טיפול בחומר',he:'צביעה באבקה',en:'Powder Coating',tab:'glossary',def:'ציפוי אבקת פולימר הנצרבת בתנור, עמיד ואחיד יותר מצבע נוזלי.'},
  {icon:'⌖',cat:'GD&T',he:'מאפיין סימטריה',en:'Symmetry',tab:'glossary',def:'מגדיר שמרכז מאפיין נמצא על מישור/ציר סימטריה ביחס ל-Datum. הוסר ב-ASME Y14.5-2018; במקומו Position על המישור החציוני או Profile. ב-ISO 1101 עדיין קיים.'},
  {icon:'⌖',cat:'GD&T',he:'פרופיל משטח',en:'Profile of a Surface',tab:'glossary',def:'כמו פרופיל קו אך בתלת-ממד — מגדיר סובלנות על צורת משטח שלם.'},
  {icon:'⌖',cat:'GD&T',he:'מצב וירטואלי',en:'Virtual Condition',tab:'glossary',def:'הגבול הקיצוני המשולב (גודל + מיקום/צורה) בו מאפיין יכול להיות תוך עמידה בכל הדרישות.'},
  {icon:'⌖',cat:'GD&T',he:'עקרון המעטפת',en:'Envelope Principle',tab:'glossary',def:'ברירת המחדל (Rule #1): גודל מאפיין שולט גם בצורתו — לא יכול לחרוג ממעטפת בגודל MMC.'},
  {icon:'⌖',cat:'GD&T',he:'מסגרת ייחוס Datum',en:'Datum Reference Frame',abbr:'DRF',tab:'glossary',def:'מערכת קואורדינטות תלת-ממדית הנבנית מ-3 Datums (ראשי/שני/שלישי) לקיבוע מלא של החלק למדידה.'},
  {icon:'⌖',cat:'GD&T',he:'יעד Datum',en:'Datum Target',tab:'glossary',def:'נקודה/קו/אזור ספציפי על משטח גס (כמו יציקה) המשמש כ-Datum, כשלא ניתן להשתמש במשטח שלם.'},
  {icon:'⌖',cat:'GD&T',he:'אזור סובלנות חד-צדדי',en:'Unilateral Tolerance',tab:'glossary',def:'סובלנות הנפרשת לכיוון אחד בלבד מהמידה הנומינלית (למשל +0.2/0).'},
  {icon:'⌖',cat:'GD&T',he:'אזור סובלנות דו-צדדי',en:'Bilateral Tolerance',tab:'glossary',def:'סובלנות הנפרשת לשני הכיוונים מהמידה הנומינלית (±0.1).'},
  {icon:'📏',cat:'סובלנויות',he:'סטייה עליונה',en:'Upper Deviation',abbr:'ES/es',tab:'glossary',def:'ההפרש בין הגבול העליון המותר לבין המידה הנומינלית.'},
  {icon:'📏',cat:'סובלנויות',he:'סטייה תחתונה',en:'Lower Deviation',abbr:'EI/ei',tab:'glossary',def:'ההפרש בין הגבול התחתון המותר לבין המידה הנומינלית.'},
  {icon:'📏',cat:'סובלנויות',he:'קו אפס',en:'Zero Line',tab:'glossary',def:'קו הייחוס במערכת ISO ממנו נמדדות הסטיות העליונה/תחתונה (=המידה הנומינלית).'},
  {icon:'📏',cat:'סובלנויות',he:'שיטת בסיס-חור',en:'Hole Basis System',tab:'glossary',def:'שיטת התאמות הנפוצה ביותר — החור תמיד H (גודל מינימלי קבוע), והציר משתנה לפי ההתאמה הרצויה.'},
  {icon:'📏',cat:'סובלנויות',he:'שיטת בסיס-ציר',en:'Shaft Basis System',tab:'glossary',def:'שיטה חלופית — הציר קבוע (h), והחור משתנה. פחות נפוצה.'},
  {icon:'📏',cat:'סובלנויות',he:'החלפיות',en:'Interchangeability',tab:'glossary',def:'יכולת להחליף חלק בחלק זהה אחר מאותו קו ייצור מבלי להתאים ידנית — מטרת מערכת הסובלנויות כולה.'},
  {icon:'📏',cat:'סובלנויות',he:'מאפיין גודל',en:'Feature of Size',tab:'glossary',def:'מאפיין (חור, ציר, חריץ) שניתן למדוד לו גודל יחיד — בניגוד למשטח שטוח בודד.'},
  {icon:'✨',cat:'גימור משטח',he:'גליות (Waviness)',en:'Waviness',tab:'glossary',def:'סטיות גליות ארוכות-טווח במשטח, גסות יותר מחספוס (Roughness) — נגרמות מרעידות מכונה או עיוות.'},
  {icon:'✨',cat:'גימור משטח',he:'אורך דגימה',en:'Sampling Length',tab:'glossary',def:'קטע אורך קצוב לאורכו נמדד Ra, כדי לסנן גלים ארוכים (Waviness) מהחישוב.'},
  {icon:'✨',cat:'גימור משטח',he:'אורך חיתוך',en:'Cutoff Length',abbr:'λc',tab:'glossary',def:'פילטר אורך-גל המפריד בין חספוס לגליות במדידת המשטח.'},
  {icon:'✨',cat:'גימור משטח',he:'מרקם משטח',en:'Surface Texture',tab:'glossary',def:'המונח הכולל: חספוס + גליות + כיוון מרקם (Lay) + פגמים מקומיים.'},
  {icon:'🔩',cat:'הברגות',he:'הברגה ימנית',en:'Right-Hand Thread',abbr:'RH',tab:'glossary',def:'ברירת המחדל — מתברגת בסיבוב עם כיוון השעון.'},
  {icon:'🔩',cat:'הברגות',he:'הברגה שמאלית',en:'Left-Hand Thread',abbr:'LH',tab:'glossary',def:'מתברגת נגד כיוון השעון, תמיד מצוינת במפורש בשרטוט.'},
  {icon:'🔩',cat:'הברגות',he:'דרגת הברגה',en:'Thread Class',tab:'glossary',def:'רמת דיוק/סובלנות ההברגה, למשל 6g (ציר) או 6H (חור) במערכת ISO.'},
  {icon:'🔩',cat:'הברגות',he:'הליכה',en:'Lead',tab:'glossary',def:'המרחק שבו האום מתקדם בסיבוב שלם אחד. בהברגה חד-תחילית, Lead=Pitch.'},
  {icon:'🔩',cat:'הברגות',he:'מספר תחילות',en:'Number of Starts',tab:'glossary',def:'כמה חוטי הברגה מקבילים יש לאורך הבורג — בורג רב-תחילתי מתקדם מהר יותר לסיבוב.'},
  {icon:'🔩',cat:'הברגות',he:'הברגת אקמה',en:'Acme Thread',tab:'glossary',def:'פרופיל הברגה טרפזי (29°) אמריקאי, לתמסורת כוח ותנועה ליניארית.'},
  {icon:'🔩',cat:'הברגות',he:'בורג מקדח עצמי',en:'Self-Tapping Screw',tab:'glossary',def:'בורג היוצר את ההברגה הפנימית בעצמו בעת ההברגה לתוך חור חלק.'},
  {icon:'⚡',cat:'ריתוך',he:'ריתוך גב',en:'Backing Weld',tab:'glossary',def:'תפר תמיכה בצד הנגדי לתפר העיקרי, לפני או אחרי ריתוך החריץ הראשי.'},
  {icon:'⚡',cat:'ריתוך',he:'ריתוך פקק',en:'Plug Weld',tab:'glossary',def:'ריתוך דרך חור עגול בלוח עליון אל לוח תחתון, ממלא את החור כולו.'},
  {icon:'⚡',cat:'ריתוך',he:'ריתוך חריץ ארוך',en:'Slot Weld',tab:'glossary',def:'כמו ריתוך פקק אך דרך חריץ מאורך במקום חור עגול.'},
  {icon:'⚡',cat:'ריתוך',he:'ריתוך תפר',en:'Seam Weld',tab:'glossary',def:'תפר רציף ארוך, נפוץ בריתוך התנגדות (גלגלת) לפחים.'},
  {icon:'⚡',cat:'ריתוך',he:'חדירה',en:'Penetration',tab:'glossary',def:'העומק שאליו מגיע היתוך המתכת הבסיסית — חדירה לא מספקת מחלישה את התפר.'},
  {icon:'⚡',cat:'ריתוך',he:'שורש התפר',en:'Root',tab:'glossary',def:'הנקודה העמוקה ביותר בתפר, הקרובה ביותר לצד הנגדי לריתוך.'},
  {icon:'⚡',cat:'ריתוך',he:'אצבע התפר',en:'Toe',tab:'glossary',def:'הנקודה בה משטח התפר נפגש עם המתכת הבסיסית — נקודה רגישה לסדקים.'},
  {icon:'⚡',cat:'ריתוך',he:'גרון התפר',en:'Throat',tab:'glossary',def:'המרחק הקצר ביותר ממקור התפר לפניו — קובע את חוזק ריתוך הפינה בפועל.'},
  {icon:'⚡',cat:'ריתוך',he:'ריתוך מסביב (שדה)',en:'Field Weld',tab:'glossary',def:'ריתוך המבוצע באתר ההרכבה הסופי, לא במפעל — מסומן בדגל מיוחד בסמל.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'הזמנת שינוי הנדסי',en:'Engineering Change Order',abbr:'ECO',tab:'glossary',def:'מסמך רשמי המתעד ומאשר שינוי בשרטוט/מוצר לאחר שחרור לייצור.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'הודעת שינוי הנדסי',en:'Engineering Change Notice',abbr:'ECN',tab:'glossary',def:'הודעה המפיצה שינוי שאושר לכל הגורמים הרלוונטיים (ייצור, רכש, איכות).'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'כפי שיוצר',en:'As-Built',tab:'glossary',def:'מצב סופי בפועל של המוצר/שרטוט, לרבות שינויים שבוצעו בשטח שלא תועדו מראש.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'תיקון בעט אדום',en:'Redline',tab:'glossary',def:'סימון שינוי ידני זמני על עותק שרטוט, לפני עדכון רשמי במערכת.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'הרכבת משנה',en:'Sub-Assembly',tab:'glossary',def:'קבוצת חלקים המורכבת יחד כיחידת ביניים, לפני הרכבה בהרכבה הסופית.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'מיוצר מ-',en:'Make From',tab:'glossary',def:'הערה המציינת שחלק מיוצר מתוך מק`ט קיים אחר (חיתוך/עיבוד) ולא מחומר גלם ישיר.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'איפה משתמשים',en:'Where Used',tab:'glossary',def:'דוח/שדה המראה באילו הרכבות מופיע חלק נתון — חשוב לניתוח השפעת שינוי.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'בדיקת פריט ראשון',en:'First Article Inspection',abbr:'FAI',tab:'glossary',def:'בדיקה מקיפה ומתועדת של הפריט הראשון שיוצא מקו ייצור חדש, מול כל דרישות השרטוט.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מכונת מדידה תלת-ממדית',en:'Coordinate Measuring Machine',abbr:'CMM',tab:'glossary',def:'מכונה הממפה נקודות במרחב במגע/אופטי, למדידת GD&T וממדים מורכבים בדיוק גבוה.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'מד עובר-לא עובר',en:'Go / No-Go Gauge',tab:'glossary',def:'כלי בדיקה מהיר: צד אחד חייב להיכנס/לעבור (Go), הצד השני אסור (No-Go) — ללא קריאת מספר.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'תעודת התאמה',en:'Certificate of Conformance',abbr:'CoC',tab:'glossary',def:'מסמך מהיצרן המאשר שהמוצר עומד בדרישות השרטוט/תקן הרלוונטי.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'כיול',en:'Calibration',tab:'glossary',def:'בדיקה והתאמה תקופתית של כלי מדידה מול תקן ייחוס, להבטחת דיוק.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'יכולת תהליך',en:'Process Capability',abbr:'Cpk',tab:'glossary',def:'מדד סטטיסטי המראה האם תהליך הייצור מסוגל לעמוד בסובלנות הנדרשת באופן עקבי.'},
  {icon:'📖',cat:'קיצורים',he:'שיטוח מקומי',en:'Spot Face',abbr:'SF',tab:'glossary',def:'יישור מעגלי קטן סביב חור, ליצירת משטח ישיבה שטוח לאום/ראש בורג.'},
  {icon:'📖',cat:'קיצורים',he:'עומק',en:'Depth',abbr:'DP',tab:'glossary',def:'מסמן את עומק חור/חריץ במידה.'},
  {icon:'📖',cat:'קיצורים',he:'מרווח שווה',en:'Equally Spaced',abbr:'EQ SP',tab:'glossary',def:'מספר תכונות (חורים) מפוזרות במרחקים שווים זו מזו, ללא צורך לציין כל מיקום בנפרד.'},
  {icon:'📖',cat:'קיצורים',he:'מקומות',en:'Places',abbr:'PL / PLCS',tab:'glossary',def:'מציין כמה פעמים אותה דרישה חוזרת, למשל `4 PLCS`.'},
  {icon:'📖',cat:'קיצורים',he:'קוטר פנימי',en:'Inside Diameter',abbr:'ID',tab:'glossary',def:'הקוטר הפנימי של חלק חלול, כמו צינור.'},
  {icon:'📖',cat:'קיצורים',he:'קוטר חיצוני',en:'Outside Diameter',abbr:'OD',tab:'glossary',def:'הקוטר החיצוני של חלק, כמו צינור או גליל.'},
  {icon:'📖',cat:'קיצורים',he:'עובי דופן',en:'Wall Thickness',abbr:'WT',tab:'glossary',def:'ההפרש בין OD ל-ID חלקי 2, בחלק חלול.'},
  {icon:'📖',cat:'קיצורים',he:'כנדרש',en:'As Required',abbr:'AR',tab:'glossary',def:'הכמות אינה קבועה מראש ונקבעת לפי הצורך בפועל (למשל שכבות צבע).'},
  {icon:'📖',cat:'קיצורים',he:'גימור מלא',en:'Finish All Over',abbr:'FAO',tab:'glossary',def:'כל המשטחים של הפריט מעובדים/מגומרים, ללא יוצא מן הכלל.'},
  {icon:'📖',cat:'קיצורים',he:'מרכז',en:'Centerline',abbr:'CL',tab:'glossary',def:'ראו `קו מרכז` — קיצור נפוץ באנגלית לאותו מושג.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'קובץ נטיבי',en:'Native File',tab:'glossary',def:'קובץ CAD בפורמט המקורי של התוכנה (SLDPRT, CATPart) — שמור פרמטרים ועריכה מלאה.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'קובץ נייטרלי',en:'Neutral File',abbr:'STEP/IGES',tab:'glossary',def:'פורמט גיאומטריה אוניברסלי (STEP, IGES) להעברה בין תוכנות CAD שונות, ללא עץ פרמטרים.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'הגדרת מוצר מבוססת-מודל',en:'Model-Based Definition',abbr:'MBD',tab:'glossary',def:'גישה מודרנית בה כל מידע הייצור (PMI) חי בתוך מודל ה-CAD התלת-ממדי, במקום בשרטוט 2D נפרד.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'מידע ייצור מוצר',en:'Product Manufacturing Information',abbr:'PMI',tab:'glossary',def:'כל הנתונים הלא-גיאומטריים (מידות, GD&T, חומר, הערות) המוטמעים במודל ה-CAD ב-MBD.'},
  {icon:'⌖',cat:'GD&T',he:'ישרות',en:'Straightness',abbr:'—',tab:'glossary',def:'מאפיין גיאומטרי — מגדיר כמה ציר/קו סוטה מקו ישר. FCF: ⏤. ללא Datum.'},
  {icon:'⌖',cat:'GD&T',he:'שטחיות',en:'Flatness',abbr:'—',tab:'glossary',def:'מאפיין גיאומטרי — סטייה של משטח מישור אידיאלי. FCF: □. ללא Datum.'},
  {icon:'⌖',cat:'GD&T',he:'עגוליות',en:'Circularity (Roundness)',abbr:'—',tab:'glossary',def:'מאפיין גיאומטרי — סטייה של חתך עגול מעיגול מושלם. FCF: ○. ללא Datum.'},
  {icon:'⌖',cat:'GD&T',he:'גליליות',en:'Cylindricity',abbr:'—',tab:'glossary',def:'מאפיין גיאומטרי — משלב עגוליות+ישרות+מקביליות על גליל. FCF: ⌭. ללא Datum.'},
  {icon:'⌖',cat:'GD&T',he:'מקביליות',en:'Parallelism',abbr:'—',tab:'glossary',def:'מאפיין כיוון — פני השטח/הציר מקבילים ל-Datum בתוך אזור. Datum חובה.'},
  {icon:'⌖',cat:'GD&T',he:'ניצבות',en:'Perpendicularity',abbr:'⊥',tab:'glossary',def:'מאפיין כיוון — ניצב ל-Datum ב-90°. Datum חובה. FCF: ⊥.'},
  {icon:'⌖',cat:'GD&T',he:'זוויתיות',en:'Angularity',abbr:'∠',tab:'glossary',def:'מאפיין כיוון — זווית מוגדרת (לא 0° ולא 90°) מ-Datum. Datum חובה.'},
  {icon:'⌖',cat:'GD&T',he:'מיקום',en:'Position',abbr:'⌖',tab:'glossary',def:'מאפיין מיקום — הכי חשוב! מגדיר מיקום נקודה/ציר/פני שטח. ⌀ = אזור גלילי. Datum חובה.'},
  {icon:'⌖',cat:'GD&T',he:'ריכוזיות',en:'Concentricity',abbr:'◎',tab:'glossary',def:'מיקום ציר/מרכז ביחס ל-Datum. בוטל ב-ASME 2018 → Position במקום.'},
  {icon:'⌖',cat:'GD&T',he:'סימטריה',en:'Symmetry',abbr:'≡',tab:'glossary',def:'מיקום מישור חציוני ביחס ל-Datum. בוטל ב-ASME 2018 → Position במקום.'},
  {icon:'⌖',cat:'GD&T',he:'פרופיל קו',en:'Line Profile',abbr:'⌒',tab:'glossary',def:'מאפיין פרופיל — סטייה של קו 2D מפרופיל תיאורטי. עם/בלי Datum.'},
  {icon:'⌖',cat:'GD&T',he:'פרופיל משטח',en:'Surface Profile',abbr:'⌓',tab:'glossary',def:'מאפיין פרופיל — סטייה של משטח 3D מפרופיל תיאורטי. הנפוץ יותר מפרופיל קו.'},
  {icon:'⌖',cat:'GD&T',he:'זריקה',en:'Circular Runout',abbr:'↗',tab:'glossary',def:'זריקה מעגלית — DTI על חתך אחד בסיבוב מלא. Datum חובה (ציר).'},
  {icon:'⌖',cat:'GD&T',he:'זריקה כוללת',en:'Total Runout',abbr:'⌰',tab:'glossary',def:'DTI על כל אורך החלק בסיבוב מלא. מחמיר יותר מ-Circular Runout.'},
  {icon:'⌖',cat:'GD&T',he:'MMC — מצב חומר מרבי',en:'Maximum Material Condition',abbr:'Ⓜ',tab:'glossary',def:'Ⓜ = בחורים: קוטר קטן ביותר. בציר: קוטר גדול ביותר. מאפשר בונוס סובלנות.'},
  {icon:'⌖',cat:'GD&T',he:'LMC — מצב חומר מזערי',en:'Least Material Condition',abbr:'Ⓛ',tab:'glossary',def:'Ⓛ = בחורים: קוטר גדול ביותר. בציר: קוטר קטן ביותר.'},
  {icon:'⌖',cat:'GD&T',he:'RFS — ללא קשר לגודל',en:'Regardless of Feature Size',abbr:'Ⓢ',tab:'glossary',def:'Ⓢ = ברירת מחדל ב-ASME. GD&T חל בכל גודל. אין בונוס סובלנות.'},
  {icon:'⌖',cat:'GD&T',he:'Virtual Condition — תנאי וירטואלי',en:'Virtual Condition',abbr:'VC',tab:'glossary',def:'הגבול הקיצוני: חור VC = MMC − GD&T. ציר VC = MMC + GD&T.'},
  {icon:'⌖',cat:'GD&T',he:'Datum — נקודת ייחוס',en:'Datum',abbr:'—',tab:'glossary',def:'משטח/נקודה/ציר תיאורטי המשמש כייחוס למדידת GD&T. A=ראשי(3 נקודות), B=שני(2), C=שלישי(1).'},
  {icon:'⌖',cat:'GD&T',he:'FCF — מסגרת בקרת מאפיין',en:'Feature Control Frame',abbr:'FCF',tab:'glossary',def:'המסגרת המרובעת על שרטוט: [סמל|ערך|Datum]. הלב של GD&T.'},
  {icon:'⌖',cat:'GD&T',he:'True Position',en:'True Position',abbr:'TP',tab:'glossary',def:'המיקום התיאורטי המושלם של מאפיין. Position מודד סטייה ממנו.'},
  {icon:'⌖',cat:'GD&T',he:'Bonus Tolerance — בונוס סובלנות',en:'Bonus Tolerance',abbr:'—',tab:'glossary',def:'תוספת סובלנות כשחלק ב-MMC. בונוס = |גודל בפועל − MMC|. Ⓜ מפעיל.'},
  {icon:'📏',cat:'סובלנויות',he:'IT Grade — דרגת סובלנות',en:'International Tolerance Grade',abbr:'IT',tab:'glossary',def:'ISO 286. IT1-IT18. IT7=נפוץ (30μm ל-⌀50mm). ↑מספר = ↑סובלנות = ↓דיוק.'},
  {icon:'📏',cat:'סובלנויות',he:'התאמת הזזה',en:'Clearance Fit',abbr:'—',tab:'glossary',def:'תמיד רווח בין ציר לחור. H7/f6, H7/g6, H7/h6. ניתן להרכבה ביד.'},
  {icon:'📏',cat:'סובלנויות',he:'התאמת מעבר',en:'Transition Fit',abbr:'—',tab:'glossary',def:'ייתכן רווח או חפיפה. H7/js6, H7/k6, H7/m6. הרכבה בפטיש קל.'},
  {icon:'📏',cat:'סובלנויות',he:'התאמת לחץ',en:'Interference Fit',abbr:'—',tab:'glossary',def:'תמיד חפיפה — ציר גדול מחור. H7/p6, H7/s6. נדרש פרס/חימום.'},
  {icon:'📏',cat:'סובלנויות',he:'H7/f6 — התאמת הזזה רגילה',en:'H7/f6 Running Fit',abbr:'—',tab:'glossary',def:'התאמת הזזה נפוצה. רווח +25 עד +66μm (⌀50mm). ציר ב-bush.'},
  {icon:'📏',cat:'סובלנויות',he:'עצמאות — Independence Principle',en:'Independence Principle',abbr:'—',tab:'glossary',def:'ISO 8015. גודל וגיאומטריה עצמאיים. ברירת מחדל ISO. ASME: Envelope Principle.'},
  {icon:'📏',cat:'סובלנויות',he:'Envelope Principle',en:'Envelope Principle',abbr:'—',tab:'glossary',def:'ASME Rule #1. פריט ממדי חייב להיות בתוך מעטפת ב-MMC. לא חל ב-ISO ללא ⓔ.'},
  {icon:'✨',cat:'גימור משטח',he:'Rt — גובה מרבי',en:'Total Height Rt',abbr:'Rt',tab:'glossary',def:'מרחק בין הפסגה הגבוהה ביותר לשקע העמוק ביותר. Rt ≈ 6-8×Ra.'},
  {icon:'✨',cat:'גימור משטח',he:'Lay — כיוון מרקם',en:'Surface Lay Direction',abbr:'—',tab:'glossary',def:'כיוון הסימון: = מקביל · ⊥ ניצב · × צולב · M רב-כיווני · C מעגלי · R רדיאלי.'},
  {icon:'✨',cat:'גימור משטח',he:'N-Grade — דרגת N',en:'N Grade Surface Finish',abbr:'N',tab:'glossary',def:'N1-N12. N7=Ra 1.6μm (ברירת מחדל). N1=Ra 0.025μm (מראה). הוצא מ-ISO 21920.'},
  {icon:'✨',cat:'גימור משטח',he:'ISO 21920 — תקן גימור חדש',en:'ISO 21920 Surface Texture',abbr:'—',tab:'glossary',def:'החליף את ISO 1302 ב-2022. פרמטרים P,R,W במקום N-Grade.'},
  {icon:'✨',cat:'גימור משטח',he:'Lay Symbol — סמל גימור',en:'Surface Finish Symbol',abbr:'—',tab:'glossary',def:'✓=עיבוד חובה · ⊙=ללא עיבוד. מיקום: ימין=Ra · מתחת=שיטה · שמאל=אורך גל.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'מהירות חיתוך',en:'Cutting Speed',abbr:'Vc',tab:'glossary',def:'Vc [m/min] = π×D×n/1000. מהירות יחסית בין כלי לחומר. ↑Vc ↑שחיקת כלי.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'הזנה לשן',en:'Feed per Tooth',abbr:'fz',tab:'glossary',def:'fz [mm/שן]. כמות חומר שכלי שן אחת מסיר בסיבוב. נע בין 0.01-0.5mm.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'קצב הסרת חומר',en:'Material Removal Rate',abbr:'MRR',tab:'glossary',def:'MRR = ae×ap×Vf [mm³/min]. ae=רוחב, ap=עומק, Vf=מהירות שולחן.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Built-Up Edge',en:'Built-Up Edge',abbr:'BUE',tab:'glossary',def:'חלקיקי חומר שמצטברים על קצה הכלי. גורמים לגמר גרוע ושחיקה. אל-מגיב טמפ. נמוכה.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Chatter — רטט כלי',en:'Tool Chatter Vibration',abbr:'—',tab:'glossary',def:'רטט של כלי הגורם לגמר גלי ורעש. תיקון: ↑קשיחות, ↓ap, שינוי RPM.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'עומק חיתוך צירי',en:'Axial Depth of Cut',abbr:'ap',tab:'glossary',def:'ap [mm]. עומק כרסום לאורך ציר הכלי. ↑ap ↑עומס.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'עומק חיתוך רדיאלי',en:'Radial Width of Cut',abbr:'ae',tab:'glossary',def:'ae [mm]. רוחב כרסום. ae=D = Slotting (מלא). ae=0.1D = Finishing.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'חריטה — Turning',en:'Turning Operation',abbr:'—',tab:'glossary',def:'עיבוד על מחרטה. חלק מסתובב, כלי מזין. לחלקים עגולים/ציריים.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'כרסום — milling',en:'Milling Operation',abbr:'—',tab:'glossary',def:'עיבוד על מרכז עיבוד. כלי מסתובב, חלק מזין. לחלקים מישוריים ומורכבים.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'קידוח — drilling',en:'Drilling Operation',abbr:'—',tab:'glossary',def:'יצירת חורים. Vc = π×D×n/1000. פ = D−P (מטרי).'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Climb Milling',en:'Climb Milling Down-cut',abbr:'—',tab:'glossary',def:'כלי מסתובב באותו כיוון כמו הזנת החלק. גמר טוב יותר. שימוש ב-CNC.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Conventional Milling',en:'Conventional Milling Up-cut',abbr:'—',tab:'glossary',def:'כלי מסתובב נגד כיוון ההזנה. לאבק CNC ישן. גמר פחות טוב.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'EDM — חיתוך ניצוצי',en:'Electrical Discharge Machining',abbr:'EDM',tab:'glossary',def:'הסרת חומר בניצוצות חשמליים. לחומרים קשים/מורכבים. Ra 0.8-6.3μm.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Wire EDM',en:'Wire EDM WEDM',abbr:'WEDM',tab:'glossary',def:'חיתוך בחוט נחושת/מוליבדן. דיוק ±0.005mm. לפרופילים מורכבים.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'שחיקה — Grinding',en:'Grinding Operation',abbr:'—',tab:'glossary',def:'הסרת חומר בגלגל שחיקה. Ra 0.1-1.6μm. לדיוק גבוה ואחרי ט`ח.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'הונינג — Honing',en:'Honing Operation',abbr:'—',tab:'glossary',def:'שיפור דיוק ממדי וגמר פנים חורים. Ra 0.1-0.8μm. גלי סיכה!'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'לאפינג — Lapping',en:'Lapping Operation',abbr:'—',tab:'glossary',def:'גמר שטחים מישוריים/כדוריים. Ra 0.025-0.2μm. אבקת שחיקה + לחץ.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'G-code',en:'G-code CNC Programming',abbr:'—',tab:'glossary',def:'שפת תכנות CNC. G00=מהיר, G01=ליניארי, G02/G03=קשתי. M03=ספינדל.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'CAM — ייצור בסיוע מחשב',en:'Computer Aided Manufacturing',abbr:'CAM',tab:'glossary',def:'תוכנה ליצירת נתיבי כלי אוטומטיים מ-CAD. Mastercam, Siemens NX, Fusion 360.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Insert — אינסרט קרביד',en:'Carbide Insert Indexable',abbr:'—',tab:'glossary',def:'להב קרביד מתחלף לאינסרט הולדר. ISO CNMG/WNMG/SNMG. 4-8 צלעות שימוש.'},
  {icon:'🧱',cat:'חומרים',he:'RM — חוזק מתיחה',en:'Ultimate Tensile Strength',abbr:'UTS / Rm',tab:'glossary',def:'המאמץ המרבי לפני שבר. [MPa]. הצמד: SF = Sy/σ ≥ 1.5.'},
  {icon:'🧱',cat:'חומרים',he:'Rp0.2 — גבול זרימה',en:'Yield Strength 0.2% Offset',abbr:'Sy',tab:'glossary',def:'המאמץ בו החומר עובר לאזור פלסטי. 0.2% עיבור שיורי. [MPa].'},
  {icon:'🧱',cat:'חומרים',he:'התארכות',en:'Elongation at Break',abbr:'A',tab:'glossary',def:'הארכה יחסית עד שבר [%]. מדד לגמישות. A>5% = דקטילי. A<2% = שביר.'},
  {icon:'🧱',cat:'חומרים',he:'צפיפות',en:'Density',abbr:'ρ',tab:'glossary',def:'מסה ליחידת נפח [g/cm³]. פלדה=7.85, Al=2.71, Ti=4.43, CFRP=1.55.'},
  {icon:'🧱',cat:'חומרים',he:'מוליכות תרמית',en:'Thermal Conductivity',abbr:'λ',tab:'glossary',def:'העברת חום [W/m·K]. Cu=390, Al=167, פלדה=50, SS=16, Ti=6.7 — Ti מבודד חום!'},
  {icon:'🧱',cat:'חומרים',he:'מקדם התפשטות תרמית',en:'Coefficient of Thermal Expansion',abbr:'CTE/α',tab:'glossary',def:'התארכות יחסית לדרגת חום [μm/m·K]. Al=23, פלדה=12, Ti=8.6, Invar=1.5.'},
  {icon:'🧱',cat:'חומרים',he:'קשיות HRC',en:'Hardness Rockwell C',abbr:'HRC',tab:'glossary',def:'מדד קשיות. פלדה מוקשחת: HRC 58-65. פלדה Q&T: HRC 28-42. כלים: HRC 60-65.'},
  {icon:'🧱',cat:'חומרים',he:'קשיות HB',en:'Hardness Brinell',abbr:'HB/HBW',tab:'glossary',def:'כדור 10mm תחת 3000kgf. RM≈3.45×HB [MPa] (קירוב). לחומרים רכים-בינוניים.'},
  {icon:'🧱',cat:'חומרים',he:'קשיות HV',en:'Hardness Vickers',abbr:'HV',tab:'glossary',def:'פירמידה יהלום 136°. מתאים לכל חומר כולל ציפויים. HV 100 = HB 95 ≈.'},
  {icon:'🧱',cat:'חומרים',he:'Work Hardening — התקשות עבודה',en:'Work Hardening Strain Hardening',abbr:'—',tab:'glossary',def:'עלייה בקשיות כתוצאה מעיבוד פלסטי קר. SS 304 + אל-חלד = Work Hardening חזק!'},
  {icon:'🧱',cat:'חומרים',he:'Fatigue — עייפות',en:'Fatigue',abbr:'—',tab:'glossary',def:'כשל תחת עומסים מחזוריים. S-N curve. Endurance Limit = גבול עייפות אינסופי.'},
  {icon:'🧱',cat:'חומרים',he:'Endurance Limit — גבול עייפות',en:'Endurance Limit',abbr:'Se',tab:'glossary',def:'מאמץ שמתחתיו החומר לא יכשל גם לאחר אינסוף מחזורים. פלדה: Se≈0.5×Sut.'},
  {icon:'🧱',cat:'חומרים',he:'Toughness — קשיחות',en:'Toughness',abbr:'KIC',tab:'glossary',def:'אנרגיה לפני שבר. שטח מתחת לעקומת σ-ε. ↑RA + ↑UTS = ↑Toughness.'},
  {icon:'🧱',cat:'חומרים',he:'CFRP — פחמן אפוקסי',en:'Carbon Fiber Reinforced Polymer',abbr:'CFRP',tab:'glossary',def:'UD: E=135GPa, RM=1500MPa, ρ=1.55. מוליך חשמל! קורוזיה עם Al.'},
  {icon:'🧱',cat:'חומרים',he:'GFRP — זכוכית אפוקסי',en:'Glass Fiber Reinforced Polymer',abbr:'GFRP',tab:'glossary',def:'E=40GPa, RM=1000MPa, ρ=1.90. זול מ-CFRP. לא מוליך. גופי סירות.'},
  {icon:'🧱',cat:'חומרים',he:'Metal Matrix Composite',en:'Metal Matrix Composite',abbr:'MMC',tab:'glossary',def:'Al/SiC: E=100-120GPa, RM=400-500MPa. E גבוה מ-Al ב-50%. PCD לעיבוד בלבד.'},
  {icon:'🧱',cat:'חומרים',he:'PEEK — פולימר הנדסי עליון',en:'Polyether Ether Ketone',abbr:'PEEK',tab:'glossary',def:'RM=100MPa, E=3.6GPa, Tmax=260°C. מלך הפלסטיקים. תעופה, רפואה, כימיה.'},
  {icon:'🧱',cat:'חומרים',he:'PTFE — טפלון',en:'Polytetrafluoroethylene',abbr:'PTFE',tab:'glossary',def:'μ=0.04 — הנמוך ביותר! Tmax=260°C. Cold Flow תחת עומס. Universal resistance.'},
  {icon:'⚡',cat:'ריתוך',he:'TIG — ריתוך טונגסטן',en:'TIG Welding GTAW',abbr:'TIG',tab:'glossary',def:'Gas Tungsten Arc Welding. אלקטרוד W בלתי-מתכלה. איכות גבוהה. Al, SS, Ti.'},
  {icon:'⚡',cat:'ריתוך',he:'MIG/MAG — ריתוך תיל',en:'MIG MAG Welding GMAW',abbr:'MIG',tab:'glossary',def:'תיל מתכלה + גז. MIG=ארגון (Al). MAG=CO₂/מעורב (פלדה). מהיר וזול.'},
  {icon:'⚡',cat:'ריתוך',he:'SMAW — ריתוך מקל',en:'Shielded Metal Arc Welding',abbr:'SMAW',tab:'glossary',def:'ריתוך מקל (אלקטרוד מצופה). E7018, E6013. גמיש, לשטח. לא CNC.'},
  {icon:'⚡',cat:'ריתוך',he:'FCAW — ריתוך ליבה',en:'Flux Core Arc Welding',abbr:'FCAW',tab:'glossary',def:'תיל עם ליבת פלוקס. מהיר, חוצה חלודה. לבנייה ולחץ.'},
  {icon:'⚡',cat:'ריתוך',he:'SAW — ריתוך שקוע',en:'Submerged Arc Welding',abbr:'SAW',tab:'glossary',def:'קשת מתחת לפלוקס גרגירי. חדירה עמוקה. לוחות עבים. לא רואים קשת.'},
  {icon:'⚡',cat:'ריתוך',he:'EBW — ריתוך קרן אלקטרונים',en:'Electron Beam Welding',abbr:'EBW',tab:'glossary',def:'ריתוך ואקום בקרן אלקטרונים. HAZ=0.1mm. לחומרים רגישים ודיוק מרבי.'},
  {icon:'⚡',cat:'ריתוך',he:'Laser Welding — ריתוך לייזר',en:'Laser Beam Welding',abbr:'LBW',tab:'glossary',def:'ריתוך לייזר. HAZ קטן, מהיר, דיוק גבוה. לפחים דקים ואלקטרוניקה.'},
  {icon:'⚡',cat:'ריתוך',he:'WPS — מפרט תהליך ריתוך',en:'Welding Procedure Specification',abbr:'WPS',tab:'glossary',def:'מסמך המגדיר פרמטרי ריתוך. AWS D1.1. PQR = Procedure Qualification Record.'},
  {icon:'⚡',cat:'ריתוך',he:'HAZ — אזור מושפע חום',en:'Heat Affected Zone',abbr:'HAZ',tab:'glossary',def:'אזור שהושפע מחום הריתוך אך לא נמס. תכונות משתנות! שבר נפוץ כאן.'},
  {icon:'⚡',cat:'ריתוך',he:'Interpass Temperature',en:'Interpass Temperature',abbr:'—',tab:'glossary',def:'טמפרטורה מרבית בין ריצות ריתוך. 4140: 300°C. מונעת Hydrogen Cracking.'},
  {icon:'⚡',cat:'ריתוך',he:'PWHT — טיפול חום לאחר ריתוך',en:'Post Weld Heat Treatment',abbr:'PWHT',tab:'glossary',def:'Stress Relief 600-650°C/1-2h. לאחר ריתוך פלדות סגסוגת. מפחית מתחות שיוריים.'},
  {icon:'⚡',cat:'ריתוך',he:'IGC — קורוזיה בין-גרגרית',en:'Intergranular Corrosion',abbr:'IGC',tab:'glossary',def:'קורוזיה בגבולות גרגרים ב-SS לאחר חשיפה ל-450-850°C. מניעה: L grade / Ti stabilized.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Austenitizing — אוסטניטיזציה',en:'Austenitizing',abbr:'—',tab:'glossary',def:'חימום פלדה לאזור גמא (800-950°C). שלב הכרחי לפני Quenching.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Martensite — מרטנסיט',en:'Martensite',abbr:'—',tab:'glossary',def:'מבנה גבישי קשה שנוצר ב-Quenching. קשיות גבוהה אך שביר. Tempering מרכך.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Bainite — ביאניט',en:'Bainite',abbr:'—',tab:'glossary',def:'מבנה ביניים בין Perlite ל-Martensite. קשיות+קשיחות. Austempering מייצר.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Pearlite — פרליט',en:'Pearlite',abbr:'—',tab:'glossary',def:'מבנה פריטי+צימנטיט. Annealing מייצר. רך, נפוץ בפלדה מנורמלת.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Retained Austenite — אוסטניט שיורי',en:'Retained Austenite',abbr:'RA',tab:'glossary',def:'אוסטניט שלא התמר ב-Quench. ↓קשיות ↑אי-יציבות. Cryogenic מתמר RA.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Case Depth — עומק שכבה',en:'Case Depth',abbr:'—',tab:'glossary',def:'עומק שכבת הציפוי/הקשחה. Carburize: 0.5-3mm. Nitriding: 0.1-0.5mm.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Jominy Test — בדיקת הקשחיות',en:'Jominy End Quench Test',abbr:'—',tab:'glossary',def:'בדיקת Hardenability. מקרר קצה מוט ובוחן קשיות לאורכו. 4340 > 4140 > 1045.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Hardenability — הקשחיות',en:'Hardenability',abbr:'—',tab:'glossary',def:'יכולת חומר להקשיח לעומק ב-Quenching. ↑Cr, Ni, Mo = ↑Hardenability.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Salt Bath — אמבט מלח',en:'Salt Bath Heat Treatment',abbr:'—',tab:'glossary',def:'חימום/קירור בתמיסת מלחים נמסים. אחיד מאוד. Martempering בנוסף.'},
  {icon:'🔥',cat:'טיפולי חום',he:'QPQ — ניטרוד קמבינציה',en:'Quench Polish Quench',abbr:'QPQ',tab:'glossary',def:'Salt Bath Nitrocarburizing + ניצות + Salt Bath שוב. HV 900+. עמידות קורוזיה + בלאי.'},
  {icon:'🎨',cat:'ציפויים',he:'DFT — עובי סרט יבש',en:'Dry Film Thickness',abbr:'DFT',tab:'glossary',def:'עובי ציפוי לאחר יבוש [μm]. מידה ב-Elcometer. מינימום DFT בספקים: 50-75μm.'},
  {icon:'🎨',cat:'ציפויים',he:'WFT — עובי סרט רטוב',en:'Wet Film Thickness',abbr:'WFT',tab:'glossary',def:'WFT = DFT / (% Solids). נמדד מיד לאחר ריסוס בטבעת Nordson.'},
  {icon:'🎨',cat:'ציפויים',he:'Adhesion Test',en:'Adhesion Test Cross-Cut',abbr:'—',tab:'glossary',def:'בדיקת הדבקות ציפוי. ISO 2409 Cross Cut / ISO 4624 Pull-off. 0-5 (0=מושלם).'},
  {icon:'🎨',cat:'ציפויים',he:'Salt Spray Test',en:'Salt Spray Test NSS',abbr:'SST',tab:'glossary',def:'ASTM B117. חשיפה ל-5% NaCl. להשוואה בין ציפויים, לא לחיזוי אורך חיים.'},
  {icon:'🎨',cat:'ציפויים',he:'Anodize Type II',en:'Anodize Type II Sulfuric',abbr:'—',tab:'glossary',def:'MIL-A-8625 II. 1.8-25μm. חומצה גופרתית. מבודד חשמלי. צבעוני. הנפוץ ביותר.'},
  {icon:'🎨',cat:'ציפויים',he:'Alodine 1200 — Chromate',en:'Alodine Chromate Conversion',abbr:'—',tab:'glossary',def:'MIL-DTL-81706. Al. מוליך חשמלית! + עמידות קורוזיה + בסיס לצבע. צהוב/ירוק.'},
  {icon:'🎨',cat:'ציפויים',he:'TiN — ניטריד טיטניום',en:'Titanium Nitride TiN PVD',abbr:'TiN',tab:'glossary',def:'PVD. 2-5μm. HV 2300. Tmax 500°C. זהב. כלי חיתוך בסיסי.'},
  {icon:'🎨',cat:'ציפויים',he:'TiAlN — ניטריד Ti-Al',en:'Titanium Aluminum Nitride TiAlN',abbr:'TiAlN',tab:'glossary',def:'PVD. HV 3300. Tmax 900°C. כרסום מהיר יבש. SS, Ni alloys.'},
  {icon:'🎨',cat:'ציפויים',he:'DLC — פחמן דמוי יהלום',en:'Diamond Like Carbon',abbr:'DLC',tab:'glossary',def:'PACVD. HV 3000-5000. μ=0.08. חיכוך נמוך מאוד. Al, רפואה.'},
  {icon:'🎨',cat:'ציפויים',he:'HVOF — ריסוס תרמי מהיר',en:'High Velocity Oxygen Fuel',abbr:'HVOF',tab:'glossary',def:'WC-Co, CrC. דחיסה גבוהה, חמצון נמוך. עמידות בלאי מרבית. שיקום מוטות.'},
  {icon:'🎨',cat:'ציפויים',he:'Electroless Nickel',en:'Electroless Nickel Plating',abbr:'EN',tab:'glossary',def:'MIL-C-26074. אחיד על צורות מורכבות! HV 500-700 (בסיסי) / HV 1000 (חישול 400°C).'},
  {icon:'🎨',cat:'ציפויים',he:'Powder Coating',en:'Powder Coating',abbr:'—',tab:'glossary',def:'60-120μm. VOC=0. אפייה 180-200°C. 6 סוגים: Epoxy/Polyester/PU/TGIC/Fluoropolymer.'},
  {icon:'🎨',cat:'ציפויים',he:'Phosphate — פוספאט',en:'Phosphate Conversion Coating',abbr:'—',tab:'glossary',def:'MIL-DTL-16232. מנגן/אבץ. בסיס לצבע + ↓שחיקה + ↓השתקפות. כלי נשק.'},
  {icon:'🎨',cat:'ציפויים',he:'Passivation — פסיבציה',en:'Passivation Stainless Steel',abbr:'—',tab:'glossary',def:'AMS 2700. חומצה ניטרית/לימון. הסרת Fe חופשי מ-SS אחרי עיבוד. לא ציפוי — ניקוי!'},
  {icon:'🔩',cat:'הברגות',he:'TPI — חוטים לאינץ',en:'Threads Per Inch',abbr:'TPI',tab:'glossary',def:'מספר חוטים לאינץ. UNC=גס (נמוך TPI). UNF=עדין (גבוה TPI). 1/4`-20 = 20 TPI.'},
  {icon:'🔩',cat:'הברגות',he:'d2 — קוטר פסיעה',en:'Pitch Diameter',abbr:'d2',tab:'glossary',def:'d2 = D − 0.6495×P. הקוטר שבו רוחב חוט = רוחב שקע. המדד הקריטי!'},
  {icon:'🔩',cat:'הברגות',he:'d1 — קוטר ליבה',en:'Minor Diameter',abbr:'d1',tab:'glossary',def:'d1 = D − 1.2269×P. קוטר שורש ההברגה. קוטר קידוח ≈ D−P.'},
  {icon:'🔩',cat:'הברגות',he:'Pitch — צעד הברגה',en:'Thread Pitch',abbr:'P',tab:'glossary',def:'מרחק בין חוטים סמוכים [mm]. M10: P=1.5 (גס). M10×1.25 (עדין).'},
  {icon:'🔩',cat:'הברגות',he:'BSP — הברגת צנרת בריטית',en:'British Standard Pipe',abbr:'BSP/BSPP',tab:'glossary',def:'60° (לא 55°! שגיאה נפוצה). G = ישר (BSPP). R = חרוטי (BSPT). ה-G נפוץ בישראל.'},
  {icon:'🔩',cat:'הברגות',he:'Helicoil — הכנסת הברגה',en:'Helicoil Thread Insert',abbr:'—',tab:'glossary',def:'סליל SS המוכנס בחור מורחב. משחזר הברגה + מחזק אלומיניום.'},
  {icon:'🔩',cat:'הברגות',he:'Locking Thread — הברגה נועלת',en:'Locking Thread Insert Spiralock',abbr:'—',tab:'glossary',def:'Spiralock: ≥90° wedge root. מניעת שחרור מרטט ללא Loctite. תעופה.'},
  {icon:'🔩',cat:'הברגות',he:'Acme Thread',en:'Acme Thread Trapezoidal American',abbr:'ACME',tab:'glossary',def:'29°. ¾`-6 ACME. ברגי הנעה אמריקאי. נפוץ במחרטות ישנות.'},
  {icon:'🔩',cat:'הברגות',he:'Trapezoidal Thread',en:'Trapezoidal Thread Metric',abbr:'Tr',tab:'glossary',def:'30°. Tr 20×4. ברגי הנעה מטרי. מחרטות, מדחסים.'},
  {icon:'🔵',cat:'מסבים',he:'Dynamic Load Rating',en:'Dynamic Load Rating',abbr:'C',tab:'glossary',def:'C [kN] — עומס דינמי בסיסי מ-catalog. L10 = (C/P)^p × 10⁶.'},
  {icon:'🔵',cat:'מסבים',he:'Static Load Rating',en:'Static Load Rating',abbr:'C0',tab:'glossary',def:'C0 [kN] — עומס סטטי. לגוגות ולמסבים בסיבוב איטי.'},
  {icon:'🔵',cat:'מסבים',he:'Equivalent Dynamic Load',en:'Equivalent Dynamic Load',abbr:'P',tab:'glossary',def:'P = X×Fr + Y×Fa. X,Y מ-catalog. כש-Fa/Fr ≤ e: P=Fr.'},
  {icon:'🔵',cat:'מסבים',he:'Deep Groove Ball Bearing',en:'Deep Groove Ball Bearing DGBB',abbr:'DGBB',tab:'glossary',def:'6xxx. הנפוץ ביותר! רדיאל+צירי. עד 16,000 RPM. 6205=⌀25mm bore.'},
  {icon:'🔵',cat:'מסבים',he:'Angular Contact Bearing',en:'Angular Contact Ball Bearing',abbr:'ACBB',tab:'glossary',def:'7xxx. בזוגות! ספינדל. 15°/25°/40°. רדיאל+צירי גבוה.'},
  {icon:'🔵',cat:'מסבים',he:'Tapered Roller Bearing',en:'Tapered Roller Bearing',abbr:'TRB',tab:'glossary',def:'3xxxx. עומסים כבדים. חייב Preload! ציר רכב, כרסומת.'},
  {icon:'🔵',cat:'מסבים',he:'NLGI 2 — דרגת גריז',en:'NLGI 2 Grease Grade',abbr:'NLGI 2',tab:'glossary',def:'ברירת מחדל. −20 עד +120°C. מינרלי. מילוי 30-50% מנפח חלל.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'מודול m',en:'Module Gear',abbr:'m',tab:'glossary',def:'m = dp/z. יחידה בסיסית לגלגלי שיניים מטריים. ISO 54: 1,1.25,1.5,2,2.5,3,4,5,6,8,10.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'קוטר מסתיים',en:'Pitch Diameter',abbr:'dp',tab:'glossary',def:'dp = m×z. הקוטר הבסיסי. מרחק מרכזים: a = m×(z1+z2)/2.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Addendum — ראש שן',en:'Addendum',abbr:'ha',tab:'glossary',def:'ha = m. גובה השן מעל קוטר מסתיים. da = dp + 2×m.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Dedendum — שורש שן',en:'Dedendum',abbr:'hf',tab:'glossary',def:'hf = 1.25×m. גובה השן מתחת קוטר מסתיים. df = dp − 2.5×m. כאן נשבר!'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'זווית לחץ',en:'Pressure Angle',abbr:'α',tab:'glossary',def:'20° = סטנדרט. 14.5° = ישן. 25° = עומסים כבדים. db = dp×cos(α).'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Undercutting — חיתוך-תחת',en:'Gear Undercutting',abbr:'—',tab:'glossary',def:'פגיעה בבסיס השן כשz<17 (20°). מחליש את השן. פתרון: Profile Shift.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Lewis Stress — מאמץ שן Lewis',en:'Lewis Bending Stress',abbr:'σ',tab:'glossary',def:'σ = Ft×Kv/(b×m×Y). Y=מקדם צורה (0.245-0.422). Kv=דינמי.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Profile Shift — הזזת פרופיל',en:'Profile Shift',abbr:'x',tab:'glossary',def:'הזזת הכלי ביחס לגלגל. x>0 = הוצאה. x<0 = הכנסה. מונעת Undercutting.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'AGMA Quality',en:'AGMA Gear Quality Standard',abbr:'AGMA',tab:'glossary',def:'Q6-Q13. Q6=כללי, Q10=דיוק, Q13=אולטרא. DIN 1-12 (הפוך).'},
  {icon:'💧',cat:'אטמים',he:'O-ring Squeeze',en:'O-ring Compression Squeeze',abbr:'—',tab:'glossary',def:'לחיצה אחוזית = (d2−h)/d2×100. סטטי 18-30%, הלוכי 10-20%.'},
  {icon:'💧',cat:'אטמים',he:'O-ring Fill',en:'O-ring Groove Fill',abbr:'—',tab:'glossary',def:'אחוז נפח O-ring מנפח החריץ. 65-80%. מעל 80% = Extrusion בחום.'},
  {icon:'💧',cat:'אטמים',he:'AS568',en:'AS568 O-ring Standard Size',abbr:'AS568',tab:'glossary',def:'תקן אמריקאי לגדלי O-ring. -006 עד -475. d1=קוטר פנימי, d2=חוט.'},
  {icon:'💧',cat:'אטמים',he:'Backup Ring',en:'Backup Ring Anti-Extrusion',abbr:'—',tab:'glossary',def:'טבעת קשיחה, לרוב PTFE, בצד הלחץ הנמוך של טבעת O. סוגרת את המרווח ומונעת שחול. בודקים צורך מ-100 bar בערך.'},
  {icon:'💧',cat:'אטמים',he:'NBR/Buna-N',en:'Nitrile Rubber NBR',abbr:'NBR',tab:'glossary',def:'−40 עד +120°C. מצוין לשמן מינרלי ודלק. הנפוץ ביותר. לא למים+קיטור.'},
  {icon:'💧',cat:'אטמים',he:'FKM/Viton',en:'Fluoroelastomer Viton FKM',abbr:'FKM',tab:'glossary',def:'−20 עד +200°C. ביטחוני, כימיה. עמיד חומצות. יקר מ-NBR פי 5.'},
  {icon:'💧',cat:'אטמים',he:'EPDM',en:'Ethylene Propylene Diene Monomer',abbr:'EPDM',tab:'glossary',def:'−50 עד +150°C. מים, קיטור, בלמים. לא לשמן מינרלי! רכבים.'},
  {icon:'🌀',cat:'קפיצים',he:'Spring Rate',en:'Spring Rate Stiffness',abbr:'k',tab:'glossary',def:'k = G×d⁴/(8×D³×n) [N/mm]. δ=F/k. ↑d ↑k (בחזקת 4!).'},
  {icon:'🌀',cat:'קפיצים',he:'Wahl Correction Factor',en:'Wahl Correction Factor',abbr:'Kw',tab:'glossary',def:'Kw = (4C-1)/(4C-4) + 0.615/C. מתקן עקמומיות+גזירה ישירה בקפיץ.'},
  {icon:'🌀',cat:'קפיצים',he:'Spring Index',en:'Spring Index C',abbr:'C',tab:'glossary',def:'C = D/d. אידיאלי 4-12. C<4 קשה לייצור. C>12 לא יציב (Buckling).'},
  {icon:'🌀',cat:'קפיצים',he:'Free Length',en:'Free Length',abbr:'Lf',tab:'glossary',def:'אורך קפיץ ללא עומס. Ls=Solid Length (דחיסה מלאה) = n×d+d (קצוות סגורים).'},
  {icon:'🌀',cat:'קפיצים',he:'Solid Length',en:'Solid Height Length',abbr:'Ls',tab:'glossary',def:'Ls = (n+2)×d (קצוות סגורים). הקפיץ לא יכול להיות קצר יותר.'},
  {icon:'🌀',cat:'קפיצים',he:'Buckling קפיץ',en:'Spring Buckling',abbr:'—',tab:'glossary',def:'קיפוף צידי כשL/D>4. פתרון: מנחה פנימי/חיצוני. גם שני עמודות תמיכה.'},
  {icon:'🧪',cat:'קורוזיה',he:'קורוזיה גלוונית',en:'Galvanic Corrosion',abbr:'—',tab:'glossary',def:'קורוזיה מהירה כשחומרים שונים במגע + אלקטרוליט. בסביבה רגילה, הפרש של יותר מ-0.25 V במדד האנודי = סכנה.'},
  {icon:'🧪',cat:'קורוזיה',he:'Pitting Corrosion',en:'Pitting Corrosion',abbr:'—',tab:'glossary',def:'חורים עמוקים מקומיים. SS בסביבת כלוריד. PREN מנבא עמידות. מסוכן!'},
  {icon:'🧪',cat:'קורוזיה',he:'SCC — שבר קורוזיה-מתח',en:'Stress Corrosion Cracking',abbr:'SCC',tab:'glossary',def:'שבר תחת מתח+קורוזיה. Al 7075 = רגיש. SS ב-KOH. Ti = עמיד מאוד.'},
  {icon:'🧪',cat:'קורוזיה',he:'Crevice Corrosion',en:'Crevice Corrosion',abbr:'—',tab:'glossary',def:'קורוזיה בחריצים סגורים (בורגים, מגע). SS רגיש. מניעה: sealant.'},
  {icon:'🧪',cat:'קורוזיה',he:'Erosion Corrosion',en:'Erosion Corrosion',abbr:'—',tab:'glossary',def:'קורוזיה+שחיקה יחד. ציוד שאיבה, מחזירי חום. Ni-Al Bronze = עמיד.'},
  {icon:'🧪',cat:'קורוזיה',he:'Dezincification',en:'Dezincification',abbr:'—',tab:'glossary',def:'שאיבת Zn מפליז בסביבת מים/קיטור. מניעה: Naval Brass (C464) + Sn.'},
  {icon:'🧪',cat:'קורוזיה',he:'Faying Surface Sealant',en:'Faying Surface Sealant',abbr:'—',tab:'glossary',def:'אטימה בין שטחים מגעיים. מניעת קורוזיה גלוונית. PR-1422/PR-1776. תעופה חובה.'},
  {icon:'🖨️',cat:'AM/3D',he:'DMLS — ריתוך לייזר מתכת',en:'Direct Metal Laser Sintering',abbr:'DMLS',tab:'glossary',def:'Ti64, SS 316L, Al Si10Mg, Inconel. ±0.1mm. Ra 6-15μm. תעופה, ביטחון.'},
  {icon:'🖨️',cat:'AM/3D',he:'SLM — המסת לייזר סלקטיבית',en:'Selective Laser Melting',abbr:'SLM',tab:'glossary',def:'כמו DMLS — המסה מלאה. ↑צפיפות. ↑מתחות שיוריים. Stress Relief חובה.'},
  {icon:'🖨️',cat:'AM/3D',he:'FDM — FDM — הדפסת שיכוב',en:'Fused Deposition Modeling',abbr:'FDM',tab:'glossary',def:'ABS, PLA, PEEK, Ultem. ±0.5mm. Ra 12-50μm. זול, מהיר, אניזוטרופי.'},
  {icon:'🖨️',cat:'AM/3D',he:'SLS — SLS — ליבוד לייזר',en:'Selective Laser Sintering',abbr:'SLS',tab:'glossary',def:'Nylon PA12, PA11, TPU. ±0.3mm. ללא תמיכות! חלקים תפקודיים.'},
  {icon:'🖨️',cat:'AM/3D',he:'SLA — סטריאוליתוגרפיה',en:'Stereolithography',abbr:'SLA',tab:'glossary',def:'Resin UV. ±0.1mm. Ra 1.6-6.3μm. דיוק גבוה. שביר. ייגים, רפואה.'},
  {icon:'🖨️',cat:'AM/3D',he:'HIP — לחץ חם',en:'Hot Isostatic Pressing',abbr:'HIP',tab:'glossary',def:'900-1200°C + 100-200MPa. סוגר פורוזיטי ב-AM מתכת. ↑תכונות מכניות.'},
  {icon:'🖨️',cat:'AM/3D',he:'Overhang — תליית AM',en:'Overhang Angle AM',abbr:'—',tab:'glossary',def:'עד 45° ללא תמיכות. 30° בטוח. מעל 45° = תמיכות חובה (DMLS/FDM).'},
  {icon:'🖨️',cat:'AM/3D',he:'Lattice Structure',en:'Lattice Structure AM',abbr:'—',tab:'glossary',def:'מבנה סריג ב-AM. ↓משקל 40-60% עם ↑חוזק/נפח. ייחודי ל-AM!'},
  {icon:'🖨️',cat:'AM/3D',he:'Support Removal',en:'Support Structure Removal',abbr:'—',tab:'glossary',def:'הסרת תמיכות לאחר הדפסה. DMLS: כלים/חיתוך. FDM: ידני/ממיס.'},
  {icon:'💧',cat:'הידראוליקה',he:'עיקרון פסקל',en:'Pascal Principle',abbr:'—',tab:'glossary',def:'לחץ מועבר שווה בכל כיוון בנוזל. F=P×A. יתרון מכני = A2/A1.'},
  {icon:'💧',cat:'הידראוליקה',he:'ספיקה הידראולית',en:'Hydraulic Flow Rate',abbr:'Q',tab:'glossary',def:'Q [L/min] = A[m²] × v[m/s] × 60,000. הספק kW = P[bar] × Q[L/min] / 600.'},
  {icon:'💧',cat:'הידראוליקה',he:'Check Valve — שסתום חד-כיווני',en:'Check Valve Non Return',abbr:'—',tab:'glossary',def:'זרימה בכיוון אחד בלבד. מניעת זרימה חוזרת. Ball/Poppet/Swing type.'},
  {icon:'💧',cat:'הידראוליקה',he:'Directional Control Valve',en:'Directional Control Valve 4/3',abbr:'DCV',tab:'glossary',def:'שסתום כיוון 4/2 או 4/3. שולט בכיוון הבוכנה. Normally Open/Closed.'},
  {icon:'💧',cat:'הידראוליקה',he:'ISO VG — ויסקוזיטי שמן',en:'ISO Viscosity Grade',abbr:'ISO VG',tab:'glossary',def:'VG 32/46=הידראוליקה. VG 100-680=תיבות הילוכים. ויסקוזיטי mm²/s @40°C.'},
  {icon:'💧',cat:'הידראוליקה',he:'EP Additive',en:'Extreme Pressure Additive',abbr:'EP',tab:'glossary',def:'תוסף לשמן לתיבות הילוכים/הידראוליקה. מגן בלחץ קיצוני. Worm Gear = EP חובה!'},
  {icon:'📐',cat:'ניתוח עומסים',he:'מאמץ כיפוף',en:'Bending Stress',abbr:'σ',tab:'glossary',def:'σ = M×c/I [MPa]. M=מומנט, c=מרחק מציר ניטראלי, I=מומנט אינרציה.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'מאמץ גזירה',en:'Shear Stress',abbr:'τ',tab:'glossary',def:'τ = T×r/J (פיתול) [MPa]. J=מומנט אינרציה פולרי. J_solid=πD⁴/32.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'מומנט אינרציה',en:'Second Moment of Area',abbr:'I',tab:'glossary',def:'I_rect = b×h³/12. I_circle = π×D⁴/64. I_hollow = π(D⁴-d⁴)/64.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'Kt — ריכוז מאמצים',en:'Stress Concentration Factor',abbr:'Kt',tab:'glossary',def:'σ_max = Kt × σ_nom. חור = Kt≈3. חריץ מפתח = Kt≈2.5-3. ↑r → ↓Kt.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'מקדם בטיחות',en:'Safety Factor',abbr:'SF/n',tab:'glossary',def:'SF = Sy/σ_max. סטטי: 1.5-2.5. עייפות: 2-4. ביטחוני קריטי: 4-10.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'קורה פשוטה',en:'Simply Supported Beam',abbr:'—',tab:'glossary',def:'M_max = P×L/4 (מרכז). δ_max = P×L³/(48×E×I). שני תומכים.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'קורה קנטילבר',en:'Cantilever Beam',abbr:'—',tab:'glossary',def:'M_max = P×L (שורש). δ_max = P×L³/(3×E×I). צד אחד קבוע.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'Free Body Diagram',en:'Free Body Diagram',abbr:'FBD',tab:'glossary',def:'דיאגרמת גוף חופשי. כל כוחות + מומנטים על גוף בודד. שלב ראשון בניתוח.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'Principal Stress',en:'Principal Stress',abbr:'σ1, σ2',tab:'glossary',def:'מאמצים ראשיים = מישורים ללא גזירה. σ1,2 = σ/2 ± √((σ/2)²+τ²).'},
  {icon:'📊',cat:'FMEA/איכות',he:'RPN — מספר עדיפות סיכון',en:'Risk Priority Number',abbr:'RPN',tab:'glossary',def:'RPN = S×O×D. מקסימום 1000. סף פעולה: >100 (כללי) / >50 (ביטחוני).'},
  {icon:'📊',cat:'FMEA/איכות',he:'Severity — חומרה',en:'FMEA Severity',abbr:'S',tab:'glossary',def:'1=אין השפעה. 5=בינוני. 9=מסכן חיים ללא אזהרה. 10=קטסטרופלי.'},
  {icon:'📊',cat:'FMEA/איכות',he:'Occurrence — תדירות',en:'FMEA Occurrence',abbr:'O',tab:'glossary',def:'1=בלתי אפשרי. 5=בינוני. 10=כמעט בטוח. הסתברות הכשל להתרחש.'},
  {icon:'📊',cat:'FMEA/איכות',he:'Detection — גילוי',en:'FMEA Detection',abbr:'D',tab:'glossary',def:'1=גילוי בטוח. 5=בינוני. 10=בלתי אפשרי לגלות. ↑D → ↑RPN.'},
  {icon:'📊',cat:'FMEA/איכות',he:'FTA — עץ כשל',en:'Fault Tree Analysis',abbr:'FTA',tab:'glossary',def:'Top-Down. AND/OR gates. P(AND)=P₁×P₂. IEC 61025. משלים FMEA.'},
  {icon:'📊',cat:'FMEA/איכות',he:'FMEA — ניתוח מצבי כשל',en:'Failure Mode and Effects Analysis',abbr:'FMEA',tab:'glossary',def:'MIL-STD-1629A (ביטחוני). IEC 60812 (אזרחי). AIAG/VDA 2019 (רכב).'},
  {icon:'📊',cat:'FMEA/איכות',he:'Cpk — יכולת תהליך',en:'Process Capability Index Cpk',abbr:'Cpk',tab:'glossary',def:'Cpk = min(CPU,CPL). ≥1.33=טוב. ≥1.67=Six Sigma. <1.0=פסולות צפויות!'},
  {icon:'📊',cat:'FMEA/איכות',he:'SPC — בקרה סטטיסטית',en:'Statistical Process Control',abbr:'SPC',tab:'glossary',def:'Control Charts. UCL/LCL = μ±3σ. Nelson Rules לאיתור חריגות. Western Electric.'},
  {icon:'📊',cat:'FMEA/איכות',he:'R&R — חזרתיות ורבייה',en:'Gauge Repeatability and Reproducibility',abbr:'GR&R',tab:'glossary',def:'MSA. %R&R <10%=מצוין. 10-30%=מקובל. >30%=בעיה! ndc≥5.'},
  {icon:'📊',cat:'FMEA/איכות',he:'FAI — בדיקה ראשונה',en:'First Article Inspection',abbr:'FAI',tab:'glossary',def:'AS9102. 100% ממדים, CoC חומר, תעודות תהליכים. חתימה מהנדס.'},
  {icon:'📊',cat:'FMEA/איכות',he:'CoC — תעודת התאמה',en:'Certificate of Conformance',abbr:'CoC',tab:'glossary',def:'חייב: שם+מספר חלק · Rev · Lot/Heat · Material Standard · חתימה.'},
  {icon:'📝',cat:'ניהול שינויים',he:'ECO — הוראת שינוי הנדסי',en:'Engineering Change Order',abbr:'ECO',tab:'glossary',def:'מסמך המאשר שינוי בשרטוט/BOM. תהליך: ECR → ניתוח → אישור Board → יישום.'},
  {icon:'📝',cat:'ניהול שינויים',he:'ECR — בקשת שינוי',en:'Engineering Change Request',abbr:'ECR',tab:'glossary',def:'שלב ראשון בתהליך שינוי. גורם + השפעות + עלות + זמן. לפני ECO.'},
  {icon:'📝',cat:'ניהול שינויים',he:'Rev Control — ניהול גרסאות',en:'Revision Control',abbr:'Rev',tab:'glossary',def:'A,B,C... (לא I,O,Q,S,X,Z!). Rev - = טרם שינוי. P = Preliminary.'},
  {icon:'📝',cat:'ניהול שינויים',he:'Where-Used — שימוש ב',en:'Where-Used',abbr:'—',tab:'glossary',def:'רשימת כל המכלולים/שרטוטים שמשתמשים בחלק. חיוני בניתוח השפעת שינוי.'},
  {icon:'📝',cat:'ניהול שינויים',he:'Baseline — קו בסיס',en:'Configuration Baseline',abbr:'—',tab:'glossary',def:'הגדרת מצב מאושר של מוצר. FBL/DBL/PBL. Config Management.'},
  {icon:'📝',cat:'ניהול שינויים',he:'PLM — ניהול מחזור חיים',en:'Product Lifecycle Management',abbr:'PLM',tab:'glossary',def:'תוכנה לניהול שרטוטים, BOM, תהליכים. Windchill, Teamcenter, Agile.'},
  {icon:'📝',cat:'תעופה/ביטחוני',he:'ITAR — בקרת יצוא ביטחוני',en:'International Traffic in Arms',abbr:'ITAR',tab:'glossary',def:'USML רגולציה אמריקאית. חייב סימון על שרטוטים ביטחוניים. ECCN.'},
  {icon:'📝',cat:'תעופה/ביטחוני',he:'EAR — בקרת יצוא אזרחי',en:'Export Administration Regulations',abbr:'EAR',tab:'glossary',def:'כפול שימוש ואזרחי. ECCN. Commerce Control List. חופשי/מוגבל/אסור.'},
  {icon:'📝',cat:'ניהול שינויים',he:'MIL-STD-100',en:'MIL-STD-100 Engineering Drawing',abbr:'—',tab:'glossary',def:'תקן ביטחוני לשרטוטים הנדסיים. כותרת, REV, אותיות אסורות, סמלים.'},
  {icon:'🔩',cat:'קשיחים',he:'קשיח חוט',en:'Wire Thread Insert',abbr:'STI',tab:'glossary',def:'Insert סלילי מנירוסטה המוחדר לקדח STI - מחזק הברגה ב-Al ומגן מפני קורוזיה גלוואנית.'},
  {icon:'🔩',cat:'קשיחים',he:'מברז STI',en:'STI Tap',abbr:'STI',tab:'glossary',def:'מברז מיוחד להברזת חורי Helicoil - גדול מסטנדרט. אסור להשתמש במברז רגיל!'},
  {icon:'🔩',cat:'קשיחים',he:'קשיח מוצק',en:'Solid Insert / Keensert',tab:'glossary',def:'Insert מוצק מנירוסטה עם מפתחות נעילה הנדחסים לחומר המארח - חוזק Pull-out גבוה מ-Helicoil.'},
  {icon:'🔩',cat:'קשיחים',he:'מפתחות נעילה',en:'Locking Keys',tab:'glossary',def:'פינים בקשיח Keensert שננעצים בחומר אחרי ההברגה ומונעים סיבוב. שניים במידות קטנות, ארבעה בגדולות.'},
  {icon:'🔩',cat:'קשיחים',he:'אום עיוור',en:'Rivet Nut / Blind Nut',tab:'glossary',def:'קשיח המוחדר מצד אחד בלבד - מתרחב מאחורי הלוח ויוצר הברגה בחומר דק ללא גישה לצד האחר.'},
  {icon:'🔩',cat:'קשיחים',he:'Nutsert',en:'Nutsert',tab:'glossary',def:'שם מסחרי ל-Rivet Nut - אום מתרחב לחיבור בפח דק.'},
  {icon:'🔩',cat:'קשיחים',he:'Self-Clinching',en:'Self-Clinching Fastener',abbr:'PEM',tab:'glossary',def:'קשיח לחיצה לגיליונות מתכת דקים - לחץ מכני גורם לחומר לזרום סביב ה-Insert וננעל.'},
  {icon:'🔩',cat:'קשיחים',he:'קשיח פלסטיק',en:'Plastic Insert',tab:'glossary',def:'קשיח הברגה לחומרים פולימריים - מסוגים: Ultrasonic, Heat-Set, Press-in, Expansion.'},
  {icon:'🔩',cat:'קשיחים',he:'Heat-Set Insert',en:'Heat-Set Insert',tab:'glossary',def:'קשיח לפלסטיק המוחדר בחום (מלחם/תנור) - נמס הפלסטיק סביבו ונועל. נפוץ ב-3D Print.'},
  {icon:'🔩',cat:'קשיחים',he:'Ultrasonic Insert',en:'Ultrasonic Insert',tab:'glossary',def:'קשיח לפלסטיק תרמו-פלסטי המוחדר בויברציה 20-40kHz - חום מקומי ממיס את הפלסטיק סביב ה-Insert.'},
  {icon:'🔩',cat:'קשיחים',he:'Rosan Insert',en:'Rosan Insert',abbr:'MS51989',tab:'glossary',def:'קשיח או פין מוברג לתעופה שננעל בטבעת משוננת, למשל MS51989.'},
  {icon:'🔩',cat:'קשיחים',he:'כוח שליפה',en:'Pull-out Force',tab:'glossary',def:'הכוח הצירי הנדרש לשלוף קשיח מהחומר המארח - פרמטר המפתח לבחירת סוג הקשיח.'},
  {icon:'🔩',cat:'קשיחים',he:'Tangless Insert',en:'Tangless Insert',abbr:'NASM 21209-3T',tab:'glossary',def:'גרסת Helicoil ללא לשון לשבירה - נדרש כלי הכנסה מיוחד. נפוץ בתעופה וחללים קשי גישה.'},
  {icon:'🔩',cat:'קשיחים',he:'Spiralock',en:'Spiralock',abbr:'MIL-DTL-18240',tab:'glossary',def:'הברגה פנימית עם מסלול 30 רחב - נועלת עצמית תחת רטט ללא Nyloc/Loctite.'},
  {icon:'📋',cat:'תקנים',he:'ASME Y14.5',en:'ASME Y14.5',abbr:'GD&T',tab:'glossary',def:'תקן GD&T אמריקאי - המהדורה הנוכחית 2018 ביטלה Symmetry ו-Concentricity לטובת Position.'},
  {icon:'📋',cat:'תקנים',he:'ISO 1101',en:'ISO 1101',abbr:'GPS',tab:'glossary',def:'תקן GD&T אירופאי - Independence Principle כברירת מחדל, שונה מ-ASME Rule #1.'},
  {icon:'📋',cat:'תקנים',he:'ISO 286',en:'ISO 286',tab:'glossary',def:'תקן מערכת התאמות וסובלנויות IT grades - מגדיר 18 דרגות דיוק ואותיות חוג/ציר.'},
  {icon:'📋',cat:'תקנים',he:'ISO 2768',en:'ISO 2768',tab:'glossary',def:'סובלנות כללית לשרטוט - Part 1: ממדים f/m/c/v, Part 2: GD&T כללי H/K/L.'},
  {icon:'📋',cat:'תקנים',he:'AWS D1.1',en:'AWS D1.1',tab:'glossary',def:'תקן ריתוך מבני פלדה של American Welding Society - הנפוץ ביותר בבנייה ובתעשייה.'},
  {icon:'📋',cat:'תקנים',he:'ISO 5817',en:'ISO 5817',tab:'glossary',def:'דרגות איכות ריתוך היתוך: B גבוה, C בינוני, D נמוך - מגדיר אי-התאמות מותרות.'},
  {icon:'📋',cat:'תקנים',he:'MIL-A-8625',en:'MIL-A-8625',tab:'glossary',def:'תקן אנודיזציה אמריקאי: Type I כרומי, Type II גופרתי, Type III קשה Hard Anodize.'},
  {icon:'📋',cat:'תקנים',he:'AS9100',en:'AS9100',abbr:'QMS',tab:'glossary',def:'תקן ניהול איכות לתעשיית התעופה - מבוסס ISO 9001 עם דרישות נוספות לביטחוניות ורכיבים קריטיים.'},
  {icon:'📋',cat:'תקנים',he:'IATF 16949',en:'IATF 16949',tab:'glossary',def:'תקן QMS לתעשיית הרכב - כולל APQP, PPAP, FMEA, MSA, SPC כחלק חובה.'},
  {icon:'📋',cat:'תקנים',he:'AMS 2700',en:'AMS 2700',tab:'glossary',def:'תקן פסיבציה לפלדת אל-חלד - מגדיר 7 שיטות לפי סוג הפלדה וסביבת השימוש.'},
  {icon:'📋',cat:'תקנים',he:'AMS 2759',en:'AMS 2759',tab:'glossary',def:'תקן טיפול חום לפלדות - מגדיר טמפרטורות, זמנים ותנאי קירור לסוגי פלדה שונים.'},
  {icon:'📋',cat:'תקנים',he:'NASM 21209',en:'NASM 21209',tab:'glossary',def:'תקן Helicoil Wire Thread Insert לתעופה - מחליף MIL-I-8846.'},
  {icon:'📋',cat:'תקנים',he:'NASM 33537',en:'NASM 33537',tab:'glossary',def:'תקן שמגדיר את מידות החור וההרכבה לקשיח סליל, כמו Helicoil.'},
  {icon:'📋',cat:'תקנים',he:'ISO 898-1',en:'ISO 898-1',tab:'glossary',def:'תקן דרגות חוזק בורגים: 4.6/5.8/8.8/10.9/12.9 - מגדיר Rm ו-Rp0.2 לכל דרגה.'},
  {icon:'📋',cat:'תקנים',he:'ISO 3506',en:'ISO 3506',tab:'glossary',def:'תקן בורגי אל-חלד: A2-70/A2-80/A4-70/A4-80 - A2=304, A4=316.'},
  {icon:'📋',cat:'תקנים',he:'EN 10025',en:'EN 10025',tab:'glossary',def:'תקן אירופאי לפלדות מבניות: S235/S275/S355/S420/S460 - מגדיר הרכב כימי ומכאני.'},
  {icon:'📋',cat:'תקנים',he:'ISO 9001',en:'ISO 9001',abbr:'QMS',tab:'glossary',def:'תקן מערכת ניהול איכות - המהדורה הנוכחית 2015 מבוססת על גישת סיכונים Risk-Based Thinking.'},
  {icon:'📋',cat:'תקנים',he:'AQAP 2110',en:'AQAP 2110',abbr:'NATO',tab:'glossary',def:'תקן איכות NATO לספקים ביטחוניים - מקביל ISO 9001 עם דרישות הגנה נוספות.'},
  {icon:'📋',cat:'תקנים',he:'DIN 8140',en:'DIN 8140',tab:'glossary',def:'תקן גרמני ל-Wire Thread Inserts (Helicoil) - מקביל NASM 21209 באירופה.'},
  {icon:'📋',cat:'תקנים',he:'NAS1130',en:'NAS1130',tab:'glossary',def:'תקן תעופה לקשיח סליל בלי לשון (Tangless).'},
  {icon:'📋',cat:'תקנים',he:'ISO 10360',en:'ISO 10360',abbr:'CMM',tab:'glossary',def:'תקן בדיקת דיוק CMM - מגדיר את שיטת הבדיקה ומדדי הדיוק לכל CMM.'},
  {icon:'📋',cat:'תקנים',he:'AMS 2430',en:'AMS 2430',tab:'glossary',def:'תקן Shot Peening לתעופה - מגדיר עוצמה (Almen Intensity), כיסוי ובקרת תהליך.'},
  {icon:'📋',cat:'תקנים',he:'AMS 2750',en:'AMS 2750',tab:'glossary',def:'תקן כיול תנורי טיפול חום Pyrometry - מגדיר דרגות כיול A/B/C/D לתנורים.'},
  {icon:'📊',cat:'SPC/איכות',he:'יכולת תהליך',en:'Process Capability',abbr:'Cp/Cpk',tab:'glossary',def:'מדד המשווה את רוחב הפיזור הטבעי של תהליך לרוחב הסובלנות. Cp ללא מיקום, Cpk כולל מיקום.'},
  {icon:'📊',cat:'SPC/איכות',he:'Cp',en:'Process Capability Index',abbr:'Cp',tab:'glossary',def:'יכולת תהליך ללא התחשבות במיקום: Cp=(USL-LSL)/6s. 1.33 ומעלה מקובל, 1.67 ומעלה Six Sigma.'},
  {icon:'📊',cat:'SPC/איכות',he:'Cpk',en:'Process Capability Index',abbr:'Cpk',tab:'glossary',def:'יכולת תהליך כולל מיקום: Cpk=min[(USL-x)/3s,(x-LSL)/3s]. 1.33 ומעלה נדרש ב-IATF.'},
  {icon:'📊',cat:'SPC/איכות',he:'DPMO',en:'Defects Per Million Opportunities',abbr:'DPMO',tab:'glossary',def:'פגמים למיליון הזדמנויות - מדד Six Sigma. Cpk=1.33 נותן DPMO כ-63, Cpk=1.67 נותן DPMO כ-0.57.'},
  {icon:'📊',cat:'SPC/איכות',he:'Six Sigma',en:'Six Sigma',abbr:'6s',tab:'glossary',def:'מתודולוגיית שיפור תהליכים - 6 סיגמא = DPMO קטן מ-3.4, כלומר 99.99966% תקינות. כולל DMAIC כמחזור שיפור.'},
  {icon:'📊',cat:'SPC/איכות',he:'DMAIC',en:'DMAIC',tab:'glossary',def:'מחזור Six Sigma: Define, Measure, Analyze, Improve, Control. שיטת פתרון בעיות מונחת נתונים.'},
  {icon:'📊',cat:'SPC/איכות',he:'GRR',en:'Gauge Repeatability & Reproducibility',abbr:'GRR',tab:'glossary',def:'ניתוח מערכת מדידה MSA: שונות ציוד (EV) + שונות מפעיל (AV). אחוז GRR מהסובלנות, מקסימום 10% מצוין, מעל 30% לא מקובל.'},
  {icon:'📊',cat:'SPC/איכות',he:'TUR',en:'Test Uncertainty Ratio',abbr:'TUR',tab:'glossary',def:'יחס סובלנות לאי-ודאות מדידה: TUR=T/(2U). 4:1 ומעלה לפי ANSI Z540.3.'},
  {icon:'📊',cat:'SPC/איכות',he:'AQL',en:'Acceptable Quality Level',abbr:'AQL',tab:'glossary',def:'רמת פגמים מרבית מקובלת בדגימה - ISO 2859. רמה II נפוצה, AQL=1.0% נפוץ לחלקים מכאניים.'},
  {icon:'📊',cat:'SPC/איכות',he:'MSA',en:'Measurement System Analysis',abbr:'MSA',tab:'glossary',def:'ניתוח מערכת המדידה - כולל Bias, Linearity, Stability, GRR. AIAG MSA 4th Edition.'},
  {icon:'📊',cat:'SPC/איכות',he:'SPC',en:'Statistical Process Control',abbr:'SPC',tab:'glossary',def:'שליטה סטטיסטית בתהליך בעזרת גרפי בקרה X-bar/R, I-MR - גילוי ותגובה לשונות מיוחדת.'},
  {icon:'📊',cat:'SPC/איכות',he:'UCL/LCL',en:'Upper/Lower Control Limit',abbr:'UCL/LCL',tab:'glossary',def:'גבולות בקרה בגרף שליטה - 3 סיגמא מהממוצע. שונה מגבולות הסובלנות USL/LSL!'},
  {icon:'📊',cat:'SPC/איכות',he:'Ppk',en:'Preliminary Process Capability',abbr:'Ppk',tab:'glossary',def:'יכולת תהליך ראשונית לפני כינון - משתמש בסיגמא כוללת. Ppk קטן מ-Cpk מעיד על חוסר יציבות.'},
  {icon:'📊',cat:'SPC/איכות',he:'FAI',en:'First Article Inspection',abbr:'FAI',tab:'glossary',def:'בדיקת חלק ראשון לפי AS9102 - מדידה ותיעוד של כל מידה בשרטוט לפני ייצור סדרתי.'},
  {icon:'📊',cat:'SPC/איכות',he:'PPAP',en:'Production Part Approval Process',abbr:'PPAP',tab:'glossary',def:'תהליך אישור חלק לייצור ברכב (IATF) - 18 אלמנטים כולל PFMEA, Control Plan, MSA, Cpk.'},
  {icon:'📊',cat:'SPC/איכות',he:'Control Plan',en:'Control Plan',tab:'glossary',def:'תוכנית בקרה המתארת אמצעי ניטור ובקרה בכל שלב ייצור - חלק מ-APQP/PPAP.'},
  {icon:'📊',cat:'SPC/איכות',he:'APQP',en:'Advanced Product Quality Planning',abbr:'APQP',tab:'glossary',def:'מתודולוגיית תכנון איכות מוצר מתקדמת ברכב - 5 שלבים מרעיון לייצור המוני.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'HSS',en:'High Speed Steel',abbr:'HSS',tab:'glossary',def:'פלדת כלים במהירות גבוהה M2/M42 - עד 600 מעלות. זול מקרביד, מתאים למקדחות, פרזות, מברזים.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'קרביד מצוקד',en:'Cemented Carbide / Hardmetal',abbr:'WC-Co',tab:'glossary',def:'כלי WC-Co - קשה פי 3 מ-HSS, עד 1000 מעלות. משמש להשחלות, מסרקים ומקדחות מוצקות.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'CBN',en:'Cubic Boron Nitride',abbr:'CBN',tab:'glossary',def:'כלי חיתוך לפלדות קשות מעל 45HRC - קשיות שנייה ליהלום. ל-Hard Turning Hard Turning.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'PCD',en:'Polycrystalline Diamond',abbr:'PCD',tab:'glossary',def:'כלי יהלום פוליקריסטלי לחומרים לא פרוסים: Al, Cu, CFRP, פלסטיק. אסור לפלדה כי C מגיב.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'ציפוי TiN',en:'TiN Coating',abbr:'TiN',tab:'glossary',def:'ציפוי PVD זהוב על כלי HSS/קרביד - מפחית חיכוך, מאריך חיים פי 2-4.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'ציפוי TiAlN',en:'TiAlN Coating',abbr:'TiAlN',tab:'glossary',def:'ציפוי PVD לחיתוך יבש ומהיר - יוצר שכבת Al2O3 מגנה בחום. עדיף לפלדות ו-Ti.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'DLC',en:'Diamond-Like Carbon',abbr:'DLC',tab:'glossary',def:'ציפוי פחמן אמורפי - חיכוך נמוך מאוד. מצוין ל-Al/Cu ומגנסיום. קשיות 2000-5000HV.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'MRR',en:'Material Removal Rate',abbr:'MRR',tab:'glossary',def:'קצב הסרת חומר: MRR=Vc*fn*ap (מ`מ מקובן לדקה). מדד ליעילות עיבוד.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'Wiper Insert',en:'Wiper Insert',tab:'glossary',def:'לבינה עם רדיוס Wiper - מאפשרת הזנה כפולה עם אותו Ra. משפרת פרודוקטיביות בחריטה.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'SNMG/CNMG',en:'Insert Designation',abbr:'ISO 1832',tab:'glossary',def:'מיון לבינות לפי ISO 1832: S=מרובע, C=משולש, T=משולש, R=עגול. SNMG120408 = ריבוע 12 מ`מ, R0.8.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'חיתוך יבש',en:'Dry Machining',tab:'glossary',def:'עיבוד ללא נוזל קירור - דורש כלים בציפוי TiAlN. יתרונות: סביבה ועלות. חסרון: חום גבוה.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'MQL',en:'Minimum Quantity Lubrication',abbr:'MQL',tab:'glossary',def:'סיכה בכמות מינימלית כ-50 מ`ל לשעה - פשרה בין יבש לרטוב. מפחית קירור ב-95%.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'Chatter',en:'Chatter / Machining Vibration',tab:'glossary',def:'רטט עצמי בעיבוד - גורם לסימוני גל וקיצור חיי כלי. נפתר בשינוי Vc/fn, גיזום, Stability Lobe Diagram.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'Tool Life',en:'Taylor Tool Life Equation',tab:'glossary',def:'משוואת טיילור VcTn=C - n כ-0.25 ל-HSS, n כ-0.5 לקרביד. הכפלת Vc מקצרת חיי כלי פי 2 בחזקת 1/n.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'HSM',en:'High Speed Machining',abbr:'HSM',tab:'glossary',def:'עיבוד במהירויות גבוהות מאוד - Al מעל 1000 מ/דקה. החום עובר לשבב לא לחלק. דורש ספינדל מהיר.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'EDM',en:'Electrical Discharge Machining',abbr:'EDM',tab:'glossary',def:'עיבוד בפריקות חשמליות - מחורר כל מוליך ללא קשר לקשיות. Wire-EDM לחיתוך, Sinker-EDM לשקעים.'},
  {icon:'🔵',cat:'מסבים',he:'מסב כדורים',en:'Deep Groove Ball Bearing',abbr:'DGBB',tab:'glossary',def:'מסב 6xxx - נושא עומסים רדיאליים וצירויים קלים. הנפוץ ביותר. חיי L10 מחושבים לפי C/P בחזקת 3.'},
  {icon:'🔵',cat:'מסבים',he:'מסב מגע זוויתי',en:'Angular Contact Ball Bearing',tab:'glossary',def:'מסב 7xxx - נושא Fa משמעותי בזווית 15/25/40 מעלות. מותקן בזוגות פנים-מול-פנים X או גב-לגב O.'},
  {icon:'🔵',cat:'מסבים',he:'מסב גלילים גליליים',en:'Cylindrical Roller Bearing',abbr:'CRB',tab:'glossary',def:'מסב Nxxx - קשיחות רדיאלית גבוהה, אינו נושא Fa סוגי N/NU. C גבוה מכדורים לאותו מידה.'},
  {icon:'🔵',cat:'מסבים',he:'מסב גלילים חרוטיים',en:'Tapered Roller Bearing',abbr:'TRB',tab:'glossary',def:'מסב 32xxx - נושא Fa+Fr גבוהים, חייב Preload. נפוץ בצירי רכב וגירבוקסים כבדים.'},
  {icon:'🔵',cat:'מסבים',he:'מסב כדורי כפול',en:'Spherical Roller Bearing',abbr:'SRB',tab:'glossary',def:'מסב 22/23xxx - מפצה על אי-יישור ציר. נושא עומסים כבדים, סימניה חיצונית כדורית.'},
  {icon:'🔵',cat:'מסבים',he:'עומס דינמי',en:'Dynamic Load Rating',abbr:'C',tab:'glossary',def:'C - עומס קבוע שהמסב יכול לשאת ל-L10=10^6 סיבובים. מקטלוג. יחידות kN.'},
  {icon:'🔵',cat:'מסבים',he:'עומס סטטי',en:'Static Load Rating',abbr:'C0',tab:'glossary',def:'C0 - עומס מקסימום בתנאים סטטיים. P0/C0 מקסימום 0.5 רגיל. קריטי לעומסי הלם.'},
  {icon:'🔵',cat:'מסבים',he:'עומס שקול',en:'Equivalent Dynamic Load',abbr:'P',tab:'glossary',def:'P = X*Fr + Y*Fa - משקלל עומס רדיאלי וצירי לפי גורמי X,Y מהקטלוג.'},
  {icon:'🔵',cat:'מסבים',he:'Preload מסב',en:'Bearing Preload',tab:'glossary',def:'הידוק ראשוני של מסב להסרת לשחה פנימית - משפר דיוק ומונע החלקה. קריטי במסבי ציר.'},
  {icon:'🔵',cat:'מסבים',he:'Clearance מסב',en:'Bearing Internal Clearance',abbr:'C2/C3/C4',tab:'glossary',def:'לשחה פנימית: C2 מצומצם, CN רגיל, C3 רחב, C4 רחב מאוד. C3 נפוץ לטמפרטורות גבוהות.'},
  {icon:'🔵',cat:'מסבים',he:'ABEC',en:'ABEC Precision Grade',abbr:'ABEC',tab:'glossary',def:'דרגות דיוק ABEC 1/3/5/7/9 - מקביל ISO P0/P6/P5/P4/P2. ABEC5 מספיק לציר CNC.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'FAR',en:'Federal Aviation Regulations',abbr:'FAR',tab:'glossary',def:'תקנות התעופה הפדרלי האמריקאי - מגדיר דרישות תכן, ייצור וסמכות.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'DER',en:'Designated Engineering Representative',abbr:'DER',tab:'glossary',def:'מהנדס מוסמך FAA לאישור מסמכים טכניים - נדרש לפרויקטי תעופה מאושרים.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'MRB',en:'Material Review Board',abbr:'MRB',tab:'glossary',def:'ועדת בדיקת חומר לחלקים חריגים - מחליטה: Use-as-is, Rework, Scrap או Return.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Key Characteristic',en:'Key Characteristic',abbr:'KC',tab:'glossary',def:'מאפיין קריטי שסטיה בו מסכנת בטיחות/ביצועים - מסומן בשרטוט, מחייב SPC ו-100% בדיקה.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Hi-Lok',en:'Hi-Lok Fastener',abbr:'HL18',tab:'glossary',def:'בורג תעופה עם כוס נעילה Collar - מהיר התקנה, מוגדר מומנט, נפוץ בסרפדות מטוסים.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Cherrymax',en:'Cherrymax Rivet',tab:'glossary',def:'מסמר עיוור לתעופה - גישה חד-צדדית, חוזק גבוה כמסמר מוצק, מאושר FAA.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Alodine',en:'Alodine / Chromate Conversion',abbr:'MIL-C-5541',tab:'glossary',def:'ציפוי המרה כרומטי (Alodine 1200) לאלומיניום - הגנת קורוזיה ומוליכות חשמלית.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Shot Peening',en:'Shot Peening',abbr:'AMS 2430',tab:'glossary',def:'ירי כדוריות פלדה/זכוכית ליצירת מאמצי לחץ בשכבת פני השטח - מאריך חיי עייפות. Almen test לבקרה.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Almen Strip',en:'Almen Strip',abbr:'SAE J442',tab:'glossary',def:'פס פלדה סטנדרטי המשמש לבדיקת עוצמת Shot Peening - מדידת קשת הפס = Almen Intensity.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Counterfeit Parts',en:'Counterfeit Parts',tab:'glossary',def:'חלקים מזויפים - בעיה קריטית בתעופה. AS6081 מגדיר נהלי מניעה ובדיקה לספקים.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Traceability',en:'Traceability',tab:'glossary',def:'יכולת מעקב אחר חלק לאורך שרשרת האספקה - מספר Heat, Lot, תעודת מוצא. חובה בתעופה.'},
  {icon:'🧮',cat:'מחשבונים',he:'לחץ Hertz',en:'Hertz Contact Stress',tab:'glossary',def:'לחץ מגע בין שתי גיאומטריות: p0 = F/(pi*a*b) לכדורים. קריטי לגלגלי שיניים, מסבים ומגשרים.'},
  {icon:'🧮',cat:'מחשבונים',he:'נוסחת Lewis',en:'Lewis Equation',tab:'glossary',def:'חוזק שן של גלגל שיניים: sigma = Ft*Kv/(m*b*Y). Y = מקדם Lewis תלוי מספר שיניים. בסיס תכן גלגלי שיניים.'},
  {icon:'🧮',cat:'מחשבונים',he:'Wahl Factor',en:'Wahl Correction Factor',abbr:'Kw',tab:'glossary',def:'מקדם תיקון קפיץ לחיצה: Kw=(4C-1)/(4C-4)+0.615/C. C=D/d. מתקן מאמץ גזירה בכריכה.'},
  {icon:'🧮',cat:'מחשבונים',he:'Spring Index',en:'Spring Index',abbr:'C',tab:'glossary',def:'C=D/d (קוטר ממוצע לקוטר חוט). C קטן מ-4 קשה לייצור, C גדול מ-12 נוטה להתעקם. אופטימלי 6-9.'},
  {icon:'🧮',cat:'מחשבונים',he:'L10h',en:'L10 Bearing Life',abbr:'L10h',tab:'glossary',def:'שעות חיי מסב בהן 90% ישרדו: L10h=(10^6/60n)*(C/P)^p. p=3 כדורים, p=3.33 גלגורות.'},
  {icon:'🧮',cat:'מחשבונים',he:'Belleville Washer',en:'Belleville Spring Washer',abbr:'DIN 2093',tab:'glossary',def:'צלחת קפיץ חרוטית - יחס h0/t קובע ליניאריות: h0/t<0.4 כמעט ליניארי, h0/t=1.41 נקודת אפס.'},
  {icon:'🧮',cat:'מחשבונים',he:'Faraday ציפוי',en:'Faraday Electroplating',tab:'glossary',def:'חישוב עובי ציפוי אלקטרוכימי: m = I*t*M/(n*F). F = 96485 קולון. עובי = נפח/שטח.'},
  {icon:'🔧',cat:'הרכבה',he:'Poka-Yoke',en:'Poka-Yoke',tab:'glossary',def:'מניעת שגיאות בהרכבה בדרך עיצובית - פין-עיוות, מפתח, צורה א-סימטרית. גורם להרכבה נכונה בלבד.'},
  {icon:'🔧',cat:'הרכבה',he:'Torque-to-Yield',en:'Torque-to-Yield Bolt',abbr:'TTY',tab:'glossary',def:'בורג המוהדק מעבר לגבול האלסטיות - מחליף חד-פעמי. נפוץ בראשי מנוע ורוכסנים מבניים.'},
  {icon:'🔧',cat:'הרכבה',he:'Preload בורג',en:'Bolt Preload',tab:'glossary',def:'כוח הידוק ראשוני בבורג - 70-90% מ-Fy*As. מונע התרופפות ושומר על חיבור הדוק.'},
  {icon:'🔧',cat:'הרכבה',he:'חיתוך חוט',en:'Thread Stripping',tab:'glossary',def:'כשל בהברגה בגזירה - מונע על ידי עומק הברגה מינימלי 1D בפלדה, 2D באלומיניום.'},
  {icon:'🔧',cat:'הרכבה',he:'Safety Wire',en:'Safety Wire / Lockwire',abbr:'MS33540',tab:'glossary',def:'חיווט נירוסטה 0.8 מ`מ המחבר בורגים ומונע התרופפות רוטציונית - נפוץ בתעופה ומנועים.'},
  {icon:'🔧',cat:'הרכבה',he:'Nyloc Nut',en:'Nyloc / Prevailing Torque Nut',tab:'glossary',def:'אום עם טבעת ניילון - מונע התרופפות על ידי חיכוך. שימוש חד-פעמי מומלץ, עד 120 מעלות בלבד.'},
  {icon:'🔧',cat:'הרכבה',he:'Loctite Threadlocker',en:'Threadlocker',tab:'glossary',def:'דבק אנאירובי לנעילת הברגות: 222 חלש, 243 בינוני, 263 חזק, 270 מקסימום. נקה חלק לפני.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'G-Code',en:'G-Code / NC Program',tab:'glossary',def:'קוד CNC - G0 מהיר, G1 הזנה לינארית, G2/G3 עקומה. M3 ספינדל קדימה, M30 סיום תוכנית.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Tool Offset',en:'Tool Length Offset',abbr:'H/D',tab:'glossary',def:'קיזוז כלי במכונת CNC: H אורך, D רדיוס. מאפשר שימוש בכלים שונים ללא שינוי תוכנית.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Runout',en:'Tool Runout',abbr:'TIR',tab:'glossary',def:'סטייה רדיאלית של כלי הסיבוב ממרכז הציר - משפיע על Ra ועל אורך חיי הכלי. מקסימום 0.005-0.01 מ`מ.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Surface Integrity',en:'Surface Integrity',tab:'glossary',def:'מצב שכבת פני השטח לאחר עיבוד: Ra, מאמצי שארית, עיוות מבני, מיקרו-סדקים. קריטי לעייפות.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Trochoidal Milling',en:'Trochoidal Milling',tab:'glossary',def:'מסלול חיתוך מעגלי מתגלגל - ae קטן מאוד, ap גדול. מצוין לחומרים קשים וחריצים עמוקים.'},
  {icon:'🧪',cat:'קורוזיה',he:'קורוזיה גלוואנית',en:'Galvanic Corrosion',tab:'glossary',def:'קורוזיה בין שני מתכות שונות בנוכחות אלקטרוליט - הפער בפוטנציאל EMF קובע עוצמה. Al+פלדה=בעיה.'},
  {icon:'🧪',cat:'קורוזיה',he:'קורוזיה בקיזיון',en:'Crevice Corrosion',tab:'glossary',def:'קורוזיה מואצת בפינות צרות - ריכוז O2 נמוך יוצר אנודה. נפוץ בחיבורי בורגים.'},
  {icon:'🧪',cat:'קורוזיה',he:'Pitting',en:'Pitting Corrosion',tab:'glossary',def:'קורוזיה נקודתית - שכיחה באל-חלד 304 בנוכחות כלוריד. נמנעת על ידי SS 316 (Mo) או ציפוי.'},
  {icon:'🧪',cat:'קורוזיה',he:'Salt Spray Test',en:'Salt Spray Test',abbr:'ASTM B117',tab:'glossary',def:'בדיקת עמידות בסביבה מלוחה 5% NaCl - 100 שעות בסיס, 500 שעות טוב, 1000 שעות מצוין לחלקי חוץ.'},
  {icon:'🧪',cat:'קורוזיה',he:'SCC',en:'Stress Corrosion Cracking',abbr:'SCC',tab:'glossary',def:'סדיקה ממאמצי מתיחה בסביבה קורוזיבית - 7075-T6 רגיש ב-NaCl, SS 304 בכלוריד.'},
  {icon:'🧪',cat:'קורוזיה',he:'IGC',en:'Intergranular Corrosion',abbr:'IGC',tab:'glossary',def:'קורוזיה גבולות גרגרים - שכיחה בנירוסטה 304 לא מרוסנת. מונעת בשימוש ב-304L/316L.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'EO',en:'Engineering Order',abbr:'EO',tab:'glossary',def:'הוראת הנדסה המתעדת שינוי ספציפי בשרטוט - מוגדרת תאריך, מחבר ואישורים נדרשים.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'PDM',en:'Product Data Management',abbr:'PDM',tab:'glossary',def:'מערכת ניהול נתוני מוצר - SolidWorks PDM, Windchill, Teamcenter. מנהלת גרסאות ו-BOM.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'PLM',en:'Product Lifecycle Management',abbr:'PLM',tab:'glossary',def:'ניהול מחזור חיים מוצר מגרסה ראשונה עד הוצאה משימוש - כולל PDM, ERP, שינויים ומסמכים.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'MBD',en:'Model-Based Definition',abbr:'MBD',tab:'glossary',def:'הגדרת מוצר מלאה ב-3D CAD כולל GD&T - מבטל שרטוטים דו-ממדיים. ASME Y14.41 / ISO 16792.'},
  {icon:'📄',cat:'ניהול שרטוטים',he:'Digital Twin',en:'Digital Twin',tab:'glossary',def:'עותק דיגיטלי של מוצר פיזי עם נתוני חיישנים בזמן אמת - מאפשר ניטור ותחזוקה מנבאת.'}
,
{icon:'📏',cat:'בדיקה ואיכות',he:'שיטת שלושת החוטים',en:'Three-Wire Thread Measurement Method',tab:'inspection',sub:'gauges',def:'עיקרון: חוט אחד בצד אחד של ההברגה ושניים בצד הנגדי. מודדים במיקרומטר מעל החוטים · חוט מיטבי, 60°: W = 0.57735 × P · קוטר הפסיעה: d2 = M − 3W + 0.86603 × P · למה מיטבי: נוגע בצלע בדיוק בקו הפסיעה, ולכן שגיאת זווית כמעט לא משפיעה'},

// ── חיבורים ──
  {icon:'🔩',cat:'חיבורים',he:'בורג משושה ISO 4014/4017',en:'Hex Bolt DIN 931/933',tab:'fasteners',sub:'bolts',def:'הבורג הקלאסי. 4014=הברגה חלקית, 4017=מלאה. מפתח חיצוני.'},
  {icon:'🔩',cat:'חיבורים',he:'בורג אלן SHCS — ISO 4762 / DIN 912',en:'Socket Head Cap Screw',tab:'fasteners',sub:'bolts',def:'הנפוץ בהנדסה. ראש גלילי+Allen. 8.8/10.9/12.9. CBORE חובה.'},
  {icon:'🔩',cat:'חיבורים',he:'בורג אלן ראש נמוך DIN 7984',en:'Low Head Socket Cap Screw',tab:'fasteners',sub:'bolts',def:'ראש נמוך למרווח מוגבל. ⚠️ כושר עומס מופחת: לא מהדקים לפי טבלת המומנטים הרגילה.'},
  {icon:'🔩',cat:'חיבורים',he:'בורג כפתור BHCS — ISO 7380',en:'Button Head Socket Cap Screw',tab:'fasteners',sub:'bolts',def:'ראש מעוגל. ⚠️ הראש נושא 80% מההברגה, והבורג מסומן עם 0 לפני הדרגה, למשל 010.9.'},
  {icon:'🔩',cat:'חיבורים',he:'בורג שקוע FHCS — ISO 10642',en:'Flat Head Countersunk Screw',tab:'fasteners',sub:'bolts',def:'ראש חרוטי 90°, ובאינץ׳ 82°. ⚠️ הראש נושא 80% מההברגה, כמו בורג כפתור.'},
  {icon:'🔩',cat:'חיבורים',he:'בורג כתף ISO 7379',en:'Shoulder Screw Stripper Bolt',tab:'fasteners',sub:'bolts',def:'כתף מושחזת בסובלנות h8 או f9. משמש ציר או מרווח. דרגה 012.9.'},
  {icon:'🔩',cat:'חיבורים',he:'בורג אוגן DIN 6921',en:'Flange Bolt Serrated',tab:'fasteners',sub:'bolts',def:'משושה עם אוגן שמחליף שייבה ומפזר את הלחץ.'},
  {icon:'🔩',cat:'חיבורים',he:'Stud Bolt — ASTM A193 B7',en:'Stud Bolt Double End',tab:'fasteners',sub:'bolts',def:'מוט מוברג בשני קצוות. אוגנים ומכלי לחץ. לא בולה הברגה.'},
  {icon:'🔩',cat:'חיבורים',he:'Set Screw — בורג כיוון DIN 913-916',en:'Set Screw Grub Screw',tab:'fasteners',sub:'bolts',def:'ללא ראש. נועל חלק על ציר. Cup/Cone/Dog/Flat Point.'},
  {icon:'🔩',cat:'חיבורים',he:'Hi-Lok — חיבור תעופתי HL18',en:'Hi-Lok Aerospace Fastener',tab:'fasteners',sub:'bolts',def:'פין וקולר. המשושה של הקולר נתלש במומנט הנכון, ולכן ההידוק אחיד בלי בדיקת מומנט.'},
  {icon:'⬡',cat:'חיבורים',he:'אום משושה ISO 4032 / DIN 934',en:'Hex Nut Standard',tab:'fasteners',sub:'nuts',def:'הבסיסית. דרגה 8 לבורג 8.8, 10 לבורג 10.9, 12 לבורג 12.9. מותרת אום מדרגה גבוהה יותר, ולא מדרגה נמוכה יותר.'},
  {icon:'⬡',cat:'חיבורים',he:'אום Nyloc DIN 985',en:'Nyloc Prevailing Torque Nut',tab:'fasteners',sub:'nuts',def:'טבעת ניילון — נעילה עצמית. עד כ-121°C (250°F). שימוש חוזר כל עוד נשמר מומנט הגרר.'},
  {icon:'⬡',cat:'חיבורים',he:'אום אוגן DIN 6923',en:'Flange Nut Serrated',tab:'fasteners',sub:'nuts',def:'דיסק מובנה מחליף שייבה. Serrated=נעילה. סטנדרט ברכב.'},
  {icon:'⬡',cat:'חיבורים',he:'אום Castle DIN 935 + Cotter Pin',en:'Castle Slotted Nut',tab:'fasteners',sub:'nuts',def:'חריצים+סיכת ביטחון = נעילה חיובית. מסבים, גלגלים.'},
  {icon:'⬡',cat:'חיבורים',he:'אום מתכתית נועלת DIN 980V Stover',en:'All Metal Locking Nut',tab:'fasteners',sub:'nuts',def:'כתר מעוות. לטמפ גבוהה, במקום Nyloc מעל כ-121°C (250°F).'},
  {icon:'⬡',cat:'חיבורים',he:'אום A194 2H — אוגנים ולחץ',en:'ASTM A194 Heavy Hex Nut',tab:'fasteners',sub:'nuts',def:'צמד עם A193 B7. כבדה ומוקשית. מכלי לחץ.'},
  {icon:'◎',cat:'חיבורים',he:'שייבה שטוחה ISO 7089/7090',en:'Flat Washer Standard Hardened',tab:'fasteners',sub:'washers',def:'200 HV לברגים עד 8.8, 300 HV עד 10.9. ISO 7090 היא אותה שייבה עם פאזה. ISO 7091 רכה (100 HV) ומתאימה עד 6.8.'},
  {icon:'◎',cat:'חיבורים',he:'★ Nord-Lock — שייבת טריז',en:'Nord-Lock Wedge Locking Washer',tab:'fasteners',sub:'washers',def:'זוג שייבות שננעלות בטריז. נבדקת בבדיקת Junker (DIN 65151, DIN 25201-4). לשימוש חוזר, לברגים עד 12.9.'},
  {icon:'◎',cat:'חיבורים',he:'⚠️ שייבת קפיץ DIN 127 — לא מונעת!',en:'Split Lock Washer Ineffective',tab:'fasteners',sub:'washers',def:'התקן בוטל. נכשלת בבדיקת Junker: כשהבורג הדוק היא שטוחה ומתנהגת כמו שייבה רגילה.'},
  {icon:'◎',cat:'חיבורים',he:'Belleville — שייבת צלחת DIN 2093',en:'Belleville Disc Spring Washer',tab:'fasteners',sub:'washers',def:'קפיץ ששומר Preload ומפצה על התפשטות ושקיעה. התקן היום: DIN EN 16983.'},
  {icon:'📌',cat:'חיבורים',he:'פין כיוון Dowel — DIN 6325 / ISO 8734',en:'Dowel Pin Locating',tab:'fasteners',sub:'pins',def:'מושחז m6, מוקשה 60 ±2 HRC. ליישור מדויק. שני פינים: אחד עגול ואחד Diamond.'},
  {icon:'📌',cat:'חיבורים',he:'פין קפיצי Roll Pin — DIN 1481',en:'Spring Roll Pin',tab:'fasteners',sub:'pins',def:'צינור עם חריץ, 420–560 HV. ננעל בחיכוך בקדח רגיל. חליפי ל-ISO 8752, מלבד סובלנות האורך.'},
  {icon:'📌',cat:'חיבורים',he:'טבעת עצירה Circlip — DIN 471/472',en:'Retaining Ring Circlip Snap Ring',tab:'fasteners',sub:'pins',def:'קפיצית בחריץ. 471=חיצוני, 472=פנימי. עומס צירי מוגבל!'},
  {icon:'📌',cat:'חיבורים',he:'סיכה מפוצלת (Cotter Pin) — DIN 94',en:'Split Cotter Pin Safety',tab:'fasteners',sub:'pins',def:'רגליים מתכופפות. נועלת אום כתר ופין Clevis. חד-פעמית.'},
  {icon:'⊙',cat:'חיבורים',he:'ניט מוצק — AN470/AN426 תעופה',en:'Solid Rivet Aerospace',tab:'fasteners',sub:'rivets',def:'דורש גישה משני הצדדים. סגסוגת 2117: חוזק גזירה 179 MPa. היום MS20470 ו-MS20426.'},
  {icon:'⊙',cat:'חיבורים',he:'ניט עיוור Pop Rivet',en:'Blind Pop Rivet',tab:'fasteners',sub:'rivets',def:'גישה מצד אחד. לא לחלק נושא עומס: הגזע נשלף, או מוחזק בחיכוך בלבד. לפח ולשילוט.'},
  {icon:'⊙',cat:'חיבורים',he:'ניט מבני Cherrymax/Huck',en:'Structural Blind Rivet',tab:'fasteners',sub:'rivets',def:'גישה מצד אחד. הגזע ננעל בטבעת ונשאר. CherryMAX מחליף ניט מוצק באותה מידה.'},
  {icon:'🔒',cat:'חיבורים',he:'Loctite 243 כחול — נעילה בינונית',en:'Threadlocker Medium Strength',tab:'fasteners',sub:'locking',def:'אנאירובי. פתיח בכלי. הסטנדרט! Active Surface.'},
  {icon:'🔒',cat:'חיבורים',he:'Loctite 271 אדום — נעילה חזקה',en:'Threadlocker High Strength',tab:'fasteners',sub:'locking',def:'קבוע! פתיח רק בחימום 250°C. לברגים שלא נפתחים.'},
  {icon:'🔒',cat:'חיבורים',he:'Safety Wire — חיווט בטיחות MS33540',en:'Safety Wire Lockwire',tab:'fasteners',sub:'locking',def:'תיל SS 0.8mm. נעילה חיובית. תעופה סטנדרט. כיוון סגירה!'},
  {icon:'🔒',cat:'חיבורים',he:'Nord-Lock — נעילת טריז',en:'Nord-Lock Wedge Lock',tab:'fasteners',sub:'locking',def:'Junker Test מאושר. רב-פעמי. 10.9/12.9 OK. המחליף ל-DIN 127.'},
  {icon:'🔧',cat:'חיבורים',he:'טבלת מומנטי הידוק M4-M24',en:'Torque Table Metric Bolts',tab:'fasteners',sub:'torque',def:'T=K·Fi·d, Fi=0.75·As·Sp (Shigley). K=0.20 אבץ, 0.18 משומן. M8-8.8=25Nm, M10=50, M12=88.'},
  {icon:'🔧',cat:'חיבורים',he:'סדר הידוק כוכב Star Pattern',en:'Bolt Tightening Sequence',tab:'fasteners',sub:'torque',def:'הצלבה ב-3 מעברים לפי ASME PCC-1: 20-30%, 50-70%, 100%, ואז מעבר היקפי. לא סדרתי!'},
  {icon:'🔧',cat:'חיבורים',he:'K-Factor — מקדם חיכוך הברגה',en:'Nut Factor K Torque Coefficient',tab:'fasteners',sub:'torque',def:'K=0.30 שחור, 0.20 אבץ, 0.18 משומן (Shigley). שימון באותו מומנט מעלה את ה-Preload.'},
  {icon:'📐',cat:'חיבורים',he:'Preload — כוח הידוק ראשוני',en:'Bolt Preload Clamping Force',tab:'fasteners',sub:'preload',def:'לפי Shigley: 0.75·Fp לחיבור שמפרקים, 0.90·Fp לחיבור קבוע. בלי Preload הבורג נושא כל מחזור עומס במלואו.'},
  {icon:'📐',cat:'חיבורים',he:'Torque-Angle — הידוק מדויק',en:'Torque Angle Tightening Method',tab:'fasteners',sub:'preload',def:'מומנט התחלתי ואז זווית. לפי VDI 2230: αA 1.2 – 1.4 (±9% עד ±17%). מדויק ממפתח מומנט (±25% לפי NASA).'},
  {icon:'📐',cat:'חיבורים',he:'TTY — Torque to Yield',en:'Torque to Yield Bolt',tab:'fasteners',sub:'preload',def:'הידוק מעבר לזרימה — Preload מקסימלי. בורג חד-פעמי! ראשי מנוע.'},
  {icon:'💪',cat:'חיבורים',he:'דרגה 8.8 ★ — הסטנדרט המבני',en:'Property Class 8.8',tab:'fasteners',sub:'grades',def:'UTS 800 · Sy 640 MPa. מוטבע 8.8 על ראש. מקבילה: SAE Grade 5.'},
  {icon:'💪',cat:'חיבורים',he:'דרגה 10.9 — מוקשה',en:'Property Class 10.9',tab:'fasteners',sub:'grades',def:'UTS 1040 · Sy 940 MPa. מכונות כבדות. מקבילה: SAE Grade 8.'},
  {icon:'💪',cat:'חיבורים',he:'דרגה 12.9 — מקסימום',en:'Property Class 12.9',tab:'fasteners',sub:'grades',def:'UTS 1220 · Sy 1100 MPa (מינימום, ISO 898-1). ⚠️ סיכון Hydrogen Embrittlement: מועדף ציפוי פתיתי אבץ.'},
  {icon:'💪',cat:'חיבורים',he:'A2-70 / A4-80 — נירוסטה',en:'Stainless Steel Bolt Grades',tab:'fasteners',sub:'grades',def:'A2=304, A4=316. 70/80=UTS. חלש מ-8.8 — אל תחליף 1:1!'},
  {icon:'💪',cat:'חיבורים',he:'ASTM A193 B7 + A194 2H — לחץ',en:'Pressure Vessel Studs',tab:'fasteners',sub:'grades',def:'4140 Q&T. הצמד לאוגנים ומכלי לחץ. B7M ל-Sour Service (HRC≤22).'},
// FX-SEARCH:start
  {icon:'🔩',cat:'חיבורים',he:'דיאגרמת חיבור מוברג',en:'Bolted Joint Diagram stiffness load factor',tab:'fasteners',sub:'design',def:'קשיחות הבורג מול החלקים: Fb = Fi + C·P. עומס הפרדה ו-preload מומלץ.'},
  {icon:'🔩',cat:'חיבורים',he:'מקדם המומנט K',en:'Nut Factor K torque coefficient',tab:'fasteners',sub:'design',def:'T = K·F·d. ערכי K לפי ציפוי ושימון, מ-Shigley ומ-NASA RP-1228.'},
  {icon:'🔩',cat:'חיבורים',he:'מקדם ההידוק αA ופיזור preload',en:'Tightening Factor alpha A preload scatter VDI 2230',tab:'fasteners',sub:'design',def:'פיזור ה-preload לפי שיטת ההידוק: NASA ו-VDI 2230.'},
  {icon:'🔩',cat:'חיבורים',he:'הידוק עד כניעה',en:'Yield-Controlled Tightening VDI 2230',tab:'fasteners',sub:'design',def:'הידוק לתחום הפלסטי ושלבי החישוב של VDI 2230 ברמת מושגים.'},
  {icon:'🔩',cat:'חיבורים',he:'שיטות הידוק ובקרה',en:'Tightening Methods torque angle tensioner DTI ultrasonic',tab:'fasteners',sub:'methods',def:'מפתח מומנט, מומנט וזווית, מותחן הידראולי, שייבות אינדיקציה ומדידת התארכות.'},
  {icon:'🔩',cat:'חיבורים',he:'מותחן הידראולי לברגים',en:'Hydraulic Bolt Tensioner',tab:'fasteners',sub:'methods',def:'מתיחה צירית בלחץ שמן, בלי פיתול ובלי חיכוך הברגה. מ-M20 ומעלה.'},
  {icon:'🔩',cat:'חיבורים',he:'כללי עבודה עם מפתח מומנט',en:'Torque Wrench Rules calibration FAA AC 43.13-1B',tab:'fasteners',sub:'methods',def:'כיול שנתי, הברגות נקיות ויבשות, הוספת מומנט הגרר של אום נועל.'},
  {icon:'🔩',cat:'חיבורים',he:'התרופפות ברגים ברעידות',en:'Bolt Self-Loosening Junker vibration',tab:'fasteners',sub:'failures',def:'התרופפות מתחילה מהחלקה רוחבית. ההגנה הראשונה היא preload מספיק.'},
  {icon:'🔩',cat:'חיבורים',he:'עייפות ברגים',en:'Bolt Fatigue failure',tab:'fasteners',sub:'failures',def:'מקומות השבר האופייניים ומה מאריך את חיי העייפות של בורג.'},
  {icon:'🔩',cat:'חיבורים',he:'פריכות מימן בברגים',en:'Hydrogen Embrittlement fasteners 10.9 12.9 ISO 4042',tab:'fasteners',sub:'failures',def:'שבר מושהה בברגים קשים אחרי ציפוי אלקטרוליטי. ספי ISO 4042 ואפייה.'},
  {icon:'🔩',cat:'חיבורים',he:'היתפסות הברגה (Galling)',en:'Thread Galling stainless titanium anti-seize',tab:'fasteners',sub:'failures',def:'היתפסות בנירוסטה ובטיטניום, ואיך מונעים אותה.'},
  {icon:'🔩',cat:'חיבורים',he:'חילוץ בורג שבור',en:'Broken Bolt Removal extractor left-hand drill EDM',tab:'fasteners',sub:'failures',def:'סדר פעולות: שמן חודר, ריתוך אום, מקדח שמאלי, מחלץ, EDM.'},
  {icon:'🔩',cat:'חיבורים',he:'ציפויי ברגים: אבץ, גלוון חם, פתיתי אבץ',en:'Fastener Coatings zinc HDG zinc flake Geomet Dacromet',tab:'fasteners',sub:'platings',def:'עובי, ערפל מלח וסיכון פריכות מימן לפי ISO 4042, ISO 10684, ISO 10683.'},
  {icon:'🔩',cat:'חיבורים',he:'תכונות מכניות ISO 898-1',en:'ISO 898-1 Mechanical Properties proof stress Sp',tab:'fasteners',sub:'platings',def:'Rm, כניעה, Sp וקשיות לכל דרגת חוזק, 4.6 עד 12.9.'},
  {icon:'🔩',cat:'חיבורים',he:'Hi-Lok, Lockbolt ומהדקי תעופה',en:'Hi-Lok Lockbolt Huck Blind Bolt aerospace fasteners',tab:'fasteners',sub:'aero',def:'מה עושה כל מהדק מיוחד, גישה, פירוק ושימוש.'},
  {icon:'🔩',cat:'חיבורים',he:'ברגי תעופה AN, MS, NAS',en:'AN MS NAS Aircraft Bolts',tab:'fasteners',sub:'aero',def:'סדרות ברגי תעופה ושימושן לפי FAA AC 43.13-1B, וכללי נעילה.'},
  {icon:'🔩',cat:'חיבורים',he:'מהדק רבע סיבוב ובורג שבוי',en:'Quarter-Turn Fastener Captive Screw',tab:'fasteners',sub:'aero',def:'מהדקים לפנלים שנפתחים לעיתים קרובות.'},
  {icon:'🔩',cat:'חיבורים',he:'כבישה וכיווץ',en:'Press Fit Shrink Fit contact pressure',tab:'fasteners',sub:'nonbolt',def:'לחץ מגע, מומנט מועבר וכוח צירי בהתאמת לחץ.'},
  {icon:'🔩',cat:'חיבורים',he:'ריתוך מול ברגים מול הדבקה',en:'Welding vs Bolting vs Adhesive Bonding',tab:'fasteners',sub:'nonbolt',def:'השוואת שיטות חיבור: פירוק, יתרונות ומגבלות.'},
  {icon:'🔩',cat:'חיבורים',he:'מדריך בחירת מהדק',en:'Fastener Selection Guide',tab:'fasteners',sub:'select',def:'איזה מהדק לאיזה מצב, בטבלה אחת.'},
  {icon:'🔩',cat:'חיבורים',he:'מה מייקר חיבור',en:'Fastener Joint Cost Drivers estimating',tab:'fasteners',sub:'select',def:'הפעולות שמייקרות חיבור, ואיך מורידים עלות.'},
  {icon:'🔩',cat:'חיבורים',he:'מפת תקנים ISO מול DIN',en:'ISO vs DIN Fastener Standards cross reference',tab:'fasteners',sub:'stdmap',def:'ISO 4014/DIN 931, ISO 4762/DIN 912 ועוד, ושינוי רוחב המפתח.'},
  {icon:'🔩',cat:'חיבורים',he:'חורי מעבר ISO 273',en:'Clearance Holes ISO 273 fine medium coarse',tab:'fasteners',sub:'stdmap',def:'קוטר חור מעבר M3 עד M30 בשלוש סדרות.'},
  {icon:'🔩',cat:'חיבורים',he:'ברגים באינצ\'ים UNC / UNF',en:'Inch Bolts UNC UNF wrench size stress area',tab:'fasteners',sub:'stdmap',def:'חוטים לאינץ\', שטח מאמץ, מפתח משושה ומפתח אלן.'},
  {icon:'🔩',cat:'חיבורים',he:'אורך אחיזה בהברגה',en:'Thread Engagement Length',tab:'fasteners',sub:'stdmap',def:'כללי אצבע לפי חומר, והפניה למחשבון.'},
  {icon:'🔩',cat:'חיבורים',he:'מחשבון מומנט מתוך preload',en:'Torque from Preload Calculator',tab:'fasteners',sub:'fcalc',def:'מומנט הידוק לפי מידה, דרגה, K ושיטת הידוק.'},
  {icon:'🔩',cat:'חיבורים',he:'מחשבון עומס מותר בבורג',en:'Bolt Allowable Load Calculator tension shear',tab:'fasteners',sub:'fcalc',def:'עומס הוכחה, עומס שבר ותסבולת תכן לפי EN 1993-1-8.'},
  {icon:'🔩',cat:'חיבורים',he:'מחשבון אורך אחיזה מינימלי',en:'Minimum Thread Engagement Calculator',tab:'fasteners',sub:'fcalc',def:'אורך ההברגה הנדרש לפי דרגת הבורג וחוזק החומר.'},
// FX-SEARCH:end

// ── סובלנויות: הרחבה ──
  {icon:'🔤',cat:'סובלנויות',he:'Hole Basis — שיטת בסיס-חור',en:'Hole Basis System',tab:'tol',sub:'sys',def:'החור תמיד H — ההתאמה נקבעת ע"י בחירת הציר. השיטה הנפוצה — חורים מיוצרים בכלים סטנדרטיים.'},
  {icon:'🔤',cat:'סובלנויות',he:'Shaft Basis — שיטת בסיס-ציר',en:'Shaft Basis System',tab:'tol',sub:'sys',def:'הציר תמיד h — הבית משתנה. משמש כשהציר פריט מדף מוכן (מוט מוכסף).'},
  {icon:'🔤',cat:'סובלנויות',he:'טבלת אותיות סטייה A-ZC / a-zc',en:'Deviation Letter Table',tab:'tol',sub:'sys',def:'a-h=רווח, js-n=מעבר, p-zc=חפיפה. h/H=אפס בדיוק על הקו הנומינלי.'},
  {icon:'🔗',cat:'סובלנויות',he:'H8/f7, H8/e8, H9/d9 — התאמות ריצה',en:'H8 Clearance Fits',tab:'tol',sub:'fits',def:'רווח ב-⌀50: H8/f7 25–89 μm, H8/e8 50–128, H9/d9 80–204. H8/f7 לציר במסב החלקה, H9/d9 למהירות גבוהה ושינויי טמפרטורה.'},
  {icon:'🔗',cat:'סובלנויות',he:'H9/h9, H11/c11 — התאמות מסחריות',en:'H9 H11 Commercial Fits',tab:'tol',sub:'fits',def:'רווח ב-⌀50: H9/h9 0–124 μm, H11/h11 0–320, H11/c11 130–450. H11/c11 לצירי דלת, לכלוך וקורוזיה.'},
  {icon:'⛓️',cat:'סובלנויות',he:'Worst Case — מקרה גרוע ביותר',en:'Worst Case Tolerance Stack',tab:'tol',sub:'stack',def:'Gap=Σnominal±Σtolerances. בטוח לחלוטין אך יקר. תעופה, בטיחות קריטית.'},
  {icon:'⛓️',cat:'סובלנויות',he:'RSS — Root Sum Square',en:'RSS Statistical Tolerance Stack',tab:'tol',sub:'stack',def:'נוסחה: T = √(T1² + T2² + … + Tn²) · דוגמה: ארבעה חלקים של ±0.1: Worst Case ±0.4, RSS ±0.2 · הרווח: √n בסובלנויות שוות: פי 2 בארבעה חלקים, פי 3 בתשעה · כמה עובר: 99.73%, אם ההנחות מתקיימות · ההנחות: התפלגות נורמלית, ממורכזת, 3σ בתוך הסובלנות, חלקים…'},
  {icon:'⛓️',cat:'סובלנויות',he:'דוגמה מספרית Stack-up — 3 חלקים',en:'Stack-up Numerical Example',tab:'tol',sub:'stack',def:'דוגמה מחושבת: בית, מרווחן וציר. Worst Case ±0.23 mm, RSS ±0.137 mm, צר בכ-40%.'},
  {icon:'⛓️',cat:'סובלנויות',he:'Selective Assembly — הרכבה סלקטיבית',en:'Selective Assembly',tab:'tol',sub:'stack',def:'מיון חלקים לקבוצות והתאמה. פותר Stack-up שלא נסגר בלי הידוק ייצור.'},
  {icon:'🇺🇸',cat:'סובלנויות',he:'RC1–RC9 — Running Sliding Clearance',en:'ANSI RC Fit Class',tab:'tol',sub:'ansi',def:'התאמות רווח ב-ASME B4.1. RC1 בלי חופש מורגש, RC3 מהירות נמוכה, RC5 ו-RC6 מהירות גבוהה או עומס כבד, RC7 הפרשי חום, RC8 ו-RC9 רווח גדול.'},
  {icon:'🇺🇸',cat:'סובלנויות',he:'LC/LT/LN — Locational Fits',en:'ANSI Locational Fit Classes',tab:'tol',sub:'ansi',def:'התאמות מיקום. LC עם רווח, LT מעבר, LN עם חפיפה. LN נותנת קשיחות ויישור, לא העברת מומנט.'},
  {icon:'🇺🇸',cat:'סובלנויות',he:'FN1–FN5 — Force / Shrink Fit',en:'ANSI FN Force Fit Class',tab:'tol',sub:'ansi',def:'FN1 לחץ קל. FN2 חלקי פלדה רגילים, FN3 חלקים כבדים, FN4 ו-FN5 למאמץ גבוה או לכיווץ בחימום.'},
  {icon:'💰',cat:'סובלנויות',he:'דרגת IT לפי תהליך עיבוד — עלות וסובלנות',en:'Tolerance Cost Curve',tab:'tol',sub:'cost',def:'IT14–16 יציקה, IT11–13 חריטה וכרסום גסים, IT8–10 CNC רגיל, IT7 גמר, IT6 השחזה והונינג, IT5 השחזה עדינה ולפינג.'},
  {icon:'🧮',cat:'סובלנויות',he:'מחשבון גבולות התאמה',en:'Fit Limits Calculator',tab:'tol',sub:'calc',def:'חישוב גבולות חור/ציר וסוג התאמה (הזזה/מעבר/לחץ) מתוך ES/EI/es/ei.'},
  {icon:'🧮',cat:'סובלנויות',he:'מחשבון Stack-up — WC/RSS',en:'Stack-up Calculator',tab:'tol',sub:'calc',def:'חישוב אוטומטי Worst Case מול RSS עד 5 חוליות + אחוז חיסכון.'},

// ── עיבוד מכני: הרחבה ──
  {icon:'📉',cat:'עיבוד מכני',he:'Taylor Tool Life — חיי כלי',en:'Taylor Tool Life Equation',tab:'machining',sub:'vc',def:'Vc×Tⁿ=C. העלאת Vc ב-20% מקצרת חיי כלי ב-50% (n≈0.25 קרביד).'},
  {icon:'➡️',cat:'עיבוד מכני',he:'הזנה לשן fz לפי חומר',en:'Feed per Tooth by Material',tab:'machining',sub:'feed',def:'טבלת fz מומלץ לפי חומר וקוטר כלי — Al/פלדה/SS/Ti/Inconel.'},
  {icon:'🌀',cat:'עיבוד מכני',he:'Chip Thinning — פיצוי הזנה',en:'Chip Thinning Compensation',tab:'machining',sub:'feed',def:'ae קטן = שבב דק בפועל. ב-ae=10%D מכפילים את fz ב-1.67.'},
  {icon:'🧮',cat:'עיבוד מכני',he:'מחשבון RPM/Feed/MRR',en:'Machining Calculator',tab:'machining',sub:'formulas',def:'חישוב חי של סל"ד, מהירות שולחן וקצב הסרת חומר מפרמטרי חיתוך.'},
  {icon:'🧭',cat:'עיבוד מכני',he:'kc — לחץ חיתוך ספציפי',en:'Specific Cutting Force kc',tab:'machining',sub:'formulas',def:'קובע כוח והספק נדרש. אלומיניום 500-900, Inconel 2800-3500 N/mm².'},
  {icon:'💎',cat:'עיבוד מכני',he:'גיאומטריית שינית — בחירה',en:'Insert Geometry Selection',tab:'machining',sub:'tools',def:'זווית חוד, Chip Breaker, רדיוס חוד — בחירה לפי יישום.'},
  {icon:'🎯',cat:'עיבוד מכני',he:'קידוד ISO שינית — CNMG',en:'ISO Insert Code Decoding',tab:'machining',sub:'tools',def:'פענוח קוד: CNMG120408 = צורה+חופש+סובלנות+שפה+עובי+רדיוס.'},
  {icon:'🚿',cat:'עיבוד מכני',he:'Through-Tool Coolant — קירור דרך כלי',en:'Through Spindle Coolant',tab:'machining',sub:'coolant',def:'20-70bar דרך חורים בכלי. חובה לקידוח עמוק L/D>5.'},
  {icon:'📋',cat:'עיבוד מכני',he:'פרמטרים לאלומיניום',en:'Aluminum Machining Parameters',tab:'machining',sub:'bymat',def:'Vc 200-600, fz 0.065 (⌀10). BUE=הבעיה העיקרית — העלה Vc.'},
  {icon:'📋',cat:'עיבוד מכני',he:'פרמטרים לטיטניום',en:'Titanium Machining Parameters',tab:'machining',sub:'bymat',def:'Vc 30-75 נמוכה! מוליכות תרמית נמוכה = חום בכלי. Trochoidal מומלץ.'},
  {icon:'📋',cat:'עיבוד מכני',he:'פרמטרים ל-Inconel/סופר-אלוי',en:'Inconel Machining Parameters',tab:'machining',sub:'bymat',def:'Vc 20-50. Work Hardening קשה. Trochoidal כמעט חובה.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'פרמטרים לחריטת גמר',en:'Turning Finish Parameters',tab:'machining',sub:'byproc',def:'ap=0.3-1.5mm, fn=0.1-0.25. Wiper Insert = הזנה כפולה באותו Ra.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'פרמטרים לכרסום Trochoidal',en:'Trochoidal Milling Parameters',tab:'machining',sub:'byproc',def:'ae=5-15%D, ap=1-3×D. MRR גבוה ב-30-300% לחומרים קשים.'},
  {icon:'🔍',cat:'עיבוד מכני',he:'אבחון שבב לא נשבר',en:'Chip Control Problem Diagnosis',tab:'machining',sub:'trouble',def:'Chip Breaker לא מתאים, fz נמוך מדי. פתרון: העלה fz, שנה גיאומטריה.'},
  {icon:'🔍',cat:'עיבוד מכני',he:'אבחון BUE — הצטברות על כלי',en:'BUE Diagnosis',tab:'machining',sub:'trouble',def:'Vc נמוך מדי, חומר דביק. פתרון: העלה Vc, ציפוי DLC, קירור מספק.'},
  {icon:'🔍',cat:'עיבוד מכני',he:'אבחון Chatter — רטט',en:'Chatter Diagnosis',tab:'machining',sub:'trouble',def:'תדר עצמי, Overhang גדול. פתרון: שנה RPM, הקטן ap, הידוק טוב יותר.'},
  {icon:'🔍',cat:'עיבוד מכני',he:'אבחון בלאי כלי מהיר',en:'Fast Tool Wear Diagnosis',tab:'machining',sub:'trouble',def:'Vc גבוה מדי, ציפוי לא מתאים. פתרון: הפחת Vc לפי Taylor, שדרג ציפוי.'},

// ── עומסים/FMEA/שינויים: הרחבה ──
  {icon:'🔄',cat:'ניתוח עומסים',he:'Endurance Limit — גבול עייפות',en:'Fatigue Endurance Limit',tab:'stress',sub:'fatigue',def:'בפלדה: 0.5 × Sut, עד 700 MPa. לאלומיניום אין גבול. לטיטניום יש, אבל מעל 10 מיליון מחזורים הוא לא מובטח.'},
  {icon:'🔄',cat:'ניתוח עומסים',he:'Marin Factors — מקדמי תיקון Se',en:'Marin Correction Factors',tab:'stress',sub:'fatigue',def:'ka גימור, kb גודל, kc עומס (כיפוף 1, צירי 0.85, פיתול 0.59), kd טמפרטורה, ke אמינות (99.9%: 0.753). מעובד שבבית ב-Sut של 600 MPa: ka = 0.83.'},
  {icon:'🔄',cat:'ניתוח עומסים',he:'Goodman Diagram — עומס משולב',en:'Goodman Fatigue Diagram',tab:'stress',sub:'fatigue',def:'σa/Se+σm/Sut=1/SF. מאמץ ממוצע חיובי מזיק, שלילי (לחיצה) משפר עייפות.'},
  {icon:'📏',cat:'ניתוח עומסים',he:'Euler Buckling — קריסת עמוד',en:'Euler Column Buckling',tab:'stress',sub:'buckling',def:'Pcr = π²EI/(KL)². K מומלץ לתכן: מפורקים 1, רתומים 0.65, רתום ומפורק 0.80, רתום וחופשי 2.1. הכפלת האורך: רבע מהעומס.'},
  {icon:'🧮',cat:'ניתוח עומסים',he:'מחשבון Euler Buckling',en:'Buckling Calculator',tab:'stress',sub:'calc2',def:'חישוב חי של Pcr ויחס רזות לפי E, קוטר, אורך, ותנאי קצה.'},
  {icon:'🧮',cat:'ניתוח עומסים',he:'מחשבון Von Mises',en:'Von Mises Calculator',tab:'stress',sub:'calc2',def:'חישוב חי של מאמץ שקול ומקדם בטיחות מ-σ, τ, Sy.'},
  {icon:'💻',cat:'ניתוח עומסים',he:'מתי צריך FEA?',en:'When to Use FEA',tab:'stress',sub:'fea',def:'גיאומטריה מורכבת/עומסים משולבים → FEA. פשוט וברור → חישוב ידני מספיק.'},
  {icon:'🎯',cat:'ניתוח עומסים',he:'מקדמי בטיחות לפי יישום',en:'Safety Factors by Application',tab:'stress',sub:'sf',def:'מכונה רגילה 2–2.5 מול Sy · מטוסי תובלה 1.5 על עומס הגבול · הרמה: שרשרת 4, כבל פלדה 5, רצועת טקסטיל 7 · מכל לחץ ASME VIII Div. 1: 3.5 על חוזק המתיחה'},
// SX-SEARCH:start
  {icon:'📊',cat:'ניתוח עומסים',he:'עקומת מאמץ-עיבור',en:'Stress-Strain Curve Hooke modulus yield',tab:'stress',sub:'basics',def:'מאמץ, עיבור, חוק Hooke, E, Sy ו-Sut.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'חוזק מול קשיחות',en:'Strength vs Stiffness',tab:'stress',sub:'basics',def:'חוזק תלוי בחומר, קשיחות תלויה ב-E ובגיאומטריה.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'תכונות חתך: I, Z, A',en:'Section Properties moment of inertia section modulus',tab:'stress',sub:'sections',def:'נוסחאות למלבן, עיגול, צינור, פרופיל חלול ופרופיל I.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'משפט הצירים המקבילים',en:'Parallel Axis Theorem',tab:'stress',sub:'sections',def:'I = Ic + A·d² לחתך מורכב.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'מקרי קורה נוספים',en:'Beam Cases off-centre load fixed-fixed four-point bending',tab:'stress',sub:'morebeams',def:'עומס לא מרכזי, שני עומסים, זיז עם מומנט, קורה רתומה.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'מאמץ גזירה בקורה',en:'Beam Shear Stress VQ/Ib',tab:'stress',sub:'morebeams',def:'τ = V·Q/(I·b), ומרבי לפי צורת החתך.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'עומס פתאומי ונפילה',en:'Impact Load Suddenly Applied Load factor',tab:'stress',sub:'morebeams',def:'עומס פתאומי מכפיל את המאמץ. מקדם הגדלה בנפילה.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'תאוריות כשל',en:'Failure Theories von Mises Tresca Coulomb-Mohr',tab:'stress',sub:'failure',def:'איזו תאוריה לחומר משיך ואיזו לפריך.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'מקדמי Marin',en:'Marin Factors endurance limit ka kb kc kd ke',tab:'stress',sub:'fatcalc',def:'חישוב גבול העייפות של חלק אמיתי, עם ערכים מ-Shigley.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'Goodman, Gerber ו-Miner',en:'Goodman Gerber Soderberg Miner Rule',tab:'stress',sub:'fatcalc',def:'מאמץ ממוצע, חיים סופיים ונזק מצטבר.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'פין ואוזן',en:'Pin and Lug shear bearing tear-out',tab:'stress',sub:'loads',def:'ארבע בדיקות: גזירה, מעיכה, חתך נטו וקריעה.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'מכל לחץ דק דופן',en:'Thin-Walled Pressure Vessel hoop stress',tab:'stress',sub:'loads',def:'מאמץ היקפי p·r/t ומאמץ אורכי p·r/(2t).'},
  {icon:'📊',cat:'ניתוח עומסים',he:'מאמץ תרמי',en:'Thermal Stress',tab:'stress',sub:'loads',def:'σ = E·α·ΔT כשההתפשטות מנועה.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'דוגמאות פתורות בחוזק',en:'Worked Examples stress analysis',tab:'stress',sub:'examples',def:'זיז, ציר בכיפוף ופיתול, קריסה ועייפות, עם מספרים.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'רשימת בדיקה לחישוב חוזק',en:'Strength Calculation Checklist',tab:'stress',sub:'examples',def:'שבע בדיקות לפני שמאשרים חישוב.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'מחשבון תכונות חתך',en:'Section Properties Calculator',tab:'stress',sub:'scalc',def:'A, I, Z ו-r לחמש צורות חתך.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'מחשבון עייפות Marin-Goodman',en:'Fatigue Calculator Marin Goodman',tab:'stress',sub:'scalc',def:'גבול עייפות של החלק ומקדם בטיחות.'},
  {icon:'📊',cat:'ניתוח עומסים',he:'מחשבון חיבור פין',en:'Pin Joint Calculator',tab:'stress',sub:'scalc',def:'גזירה, מעיכה, חתך נטו וקריעה החוצה.'},
// CL-SEARCH:start
  {icon:'⭕',cat:'גימור משטח',he:'שטח C — Circular Lay למשטח איטום',en:'Circular Lay C surface sealing face seal lay symbol',tab:'surface',sub:'symbols',def:'סימני עיבוד מעגליים סביב מרכז המשטח, כדי שלא יחצו את קו האיטום. חריטת פנים, או כרסום במסלול מעגלי.'},
// CL-SEARCH:end
// RFM-SEARCH:start
  {icon:'📡',cat:'גימור משטח',he:'חלקי RF — עיבוד מוליכי גל וחללים',en:'RF machining waveguide cavity filter skin effect split block',tab:'surface',sub:'specs',def:'בתדר גבוה הזרם זורם רק על פני המתכת, ולכן גימור הדפנות, רדיוסי הפינה ומיקום קו החיבור קובעים את הביצועים.'},
// RFM-SEARCH:end
// SX-SEARCH:end
  {icon:'🆕',cat:'FMEA',he:'AIAG-VDA Action Priority — טבלת AP',en:'Action Priority AP',tab:'fmea',sub:'aiag',def:'H, M או L לפי S, אחר כך O ואחר כך D. S 9–10 עם O 2–3: H כש-D הוא 7–10, M כש-D הוא 5–6, L מתחת. כש-O הוא 1 תמיד L.'},
  {icon:'🔀',cat:'FMEA',he:'DFMEA מול PFMEA',en:'DFMEA vs PFMEA',tab:'fmea',sub:'types',def:'DFMEA=בודק תכן לפני ייצור. PFMEA=בודק תהליך ייצור. DFMEA קודם בזמן.'},
  {icon:'🔧',cat:'FMEA',he:'5-Why — חמשת הלמה',en:'5-Why Root Cause',tab:'fmea',sub:'tools',def:'שואלים למה עד גורם שורש אמיתי. אשמת עובד כמעט אף פעם לא שורש.'},
  {icon:'🔧',cat:'FMEA',he:'8D Problem Solving',en:'8D Methodology',tab:'fmea',sub:'tools',def:'D1 צוות→D3 בלימה 24h→D4 שורש מאומת→D7 מניעה מערכתית.'},
  {icon:'📜',cat:'FMEA',he:'תקני FMEA — MIL-STD-1629A, IEC 60812, AIAG & VDA',en:'FMEA Standards Comparison',tab:'fmea',sub:'stds',def:'MIL-STD-1629A בוטל ב-1998. IEC 60812:2018 כללי. AIAG & VDA 2019 לרכב. AS13004 לתעופה. ARP5580 לביטחון ולתעשייה.'},
  {icon:'💾',cat:'ניהול שינויים',he:'PLM — Product Lifecycle Management',en:'PLM System',tab:'changes',sub:'plm',def:'מקור אמת אחד: CAD+BOM+ECO+חתימות. Windchill, Teamcenter.'},
  {icon:'📐',cat:'ניהול שינויים',he:'Baseline — קו בסיס תצורה',en:'Configuration Baseline',tab:'changes',sub:'plm',def:'FBL/ABL/PBL. מרגע קיבוע — כל שינוי רק דרך ECO.'},
  {icon:'📝',cat:'ניהול שינויים',he:'Deviation מול Waiver',en:'Deviation vs Waiver',tab:'changes',sub:'deviation',def:'Deviation=אישור מראש לחריגה. Waiver=אישור בדיעבד אחרי שכבר יוצר חריג.'},
  {icon:'🔍',cat:'ניהול שינויים',he:'MRB — Material Review Board',en:'Material Review Board',tab:'changes',sub:'mrb',def:'Use-As-Is / Rework / Repair / Scrap. סמכות UAI רק למוסמכים!'},
  {icon:'🔗',cat:'ניהול שינויים',he:'Where-Used — ניתוח השפעה',en:'Where-Used Analysis',tab:'changes',sub:'eco',def:'לפני כל ECO: איפה עוד החלק חי? PLM נותן תשובה בלחיצה.'},
  // === 305 NEW GLOSSARY TERMS (expansion to 1000) ===
  {icon:'🔩',cat:'הברגות',he:'UNC — הברגה מאוחדת גסה',en:'Unified National Coarse Thread',abbr:'UNC',tab:'glossary',def:'הברגה אינצ`ית סטנדרטית גסה — ברירת המחדל האמריקאית. 1/4-20 UNC = 20 TPI.'},
  {icon:'🔩',cat:'הברגות',he:'UNF — הברגה מאוחדת עדינה',en:'Unified National Fine Thread',abbr:'UNF',tab:'glossary',def:'הברגה אינצ`ית עדינה — לרטט, כיוון מדויק, ודפנות דקות. 1/4-28 UNF = 28 TPI.'},
  {icon:'🔩',cat:'הברגות',he:'UNEF — הברגה מאוחדת עדינה במיוחד',en:'Unified National Extra Fine Thread',abbr:'UNEF',tab:'glossary',def:'צעד עדין ביותר — לצינורות דקי-דופן, מכשור, ותעופה. 1/2-28 UNEF.'},
  {icon:'🔩',cat:'הברגות',he:'UNJ — הברגה מחוזקת תעופתית',en:'Unified National J-Series Thread',abbr:'UNJ',tab:'glossary',def:'הברגה עם רדיוס שורש מוגדר (0.15011P) — עמידות עייפות גבוהה. MIL-S-8879.'},
  {icon:'🔩',cat:'הברגות',he:'UNS — הברגה מיוחדת',en:'Unified National Special Thread',abbr:'UNS',tab:'glossary',def:'שילוב קוטר-צעד לא סטנדרטי — כשאין מידה מתאימה ב-UNC/UNF/UNEF.'},
  {icon:'🔩',cat:'הברגות',he:'BSW — הברגת וויטוורת`',en:'British Standard Whitworth',abbr:'BSW',tab:'glossary',def:'ההברגה הבריטית ההיסטורית — זווית 55°, פסגה ושורש מעוגלים. הוחלפה ב-BSP.'},
  {icon:'🔩',cat:'הברגות',he:'BA — הברגה בריטית זעירה',en:'British Association Thread',abbr:'BA',tab:'glossary',def:'הברגה מטרית-כמעט בזווית 47.5° למכשור עדין. BA0 (6mm) עד BA16 (0.79mm).'},
  {icon:'🔩',cat:'הברגות',he:'הברגת באטרס',en:'Buttress Thread',tab:'glossary',def:'פרופיל א-סימטרי (7°/45°): חזק בכיוון אחד. ברגי יציקת לחץ, תותחים.'},
  {icon:'🔩',cat:'הברגות',he:'הברגה מרובעת',en:'Square Thread',tab:'glossary',def:'פרופיל ריבועי 0° — יעילות מרבית להעברת כוח. קשה לייצור, הוחלפה ב-ACME.'},
  {icon:'🔩',cat:'הברגות',he:'הברגת נוקל',en:'Knuckle Thread',tab:'glossary',def:'פרופיל עגול — עמיד לפגיעות ולכלוך. פקקי בקבוקים, ציוד כבד, רכבות.'},
  {icon:'🔩',cat:'הברגות',he:'חריץ הפגת הברגה',en:'Thread Relief / Undercut',tab:'glossary',def:'חריץ צר בסוף ההברגה המאפשר למברז/כלי לצאת נקי. DIN 76.'},
  {icon:'🔩',cat:'הברגות',he:'אורך השקעת הברגה',en:'Thread Engagement Length',abbr:'Le',tab:'glossary',def:'אורך ההברגה הפעיל בין בורג לאום. 1D פלדה, 1.5D אלומיניום, 2D פלסטיק.'},
  {icon:'🔩',cat:'הברגות',he:'Galling — נעילה בהברגה',en:'Thread Galling Cold Welding',tab:'glossary',def:'ריתוך קר בין בורג לאום (במיוחד נירוסטה!) — נתקע לצמיתות. מניעה: שימון!'},
  {icon:'🔩',cat:'הברגות',he:'Stud Bolt — בורג דו-ראשי',en:'Stud Bolt Double End',tab:'glossary',def:'מוט מוברג משני הצדדים ללא ראש — לאוגנים ולהרכבות חוזרות תכופות.'},
  {icon:'🔩',cat:'הברגות',he:'מברז ספירלי',en:'Spiral Point Tap Gun Tap',tab:'glossary',def:'מברז עם חריצי שבב קדימה — דוחף שבבים לפני המברז. מצוין לחורים עוברים.'},
  {icon:'🔩',cat:'הברגות',he:'מברז חליל ספירלי',en:'Spiral Flute Tap',tab:'glossary',def:'מברז עם חריצים מפותלים — מושך שבבים למעלה. לחורים עיוורים בלבד.'},
  {icon:'🏭',cat:'יציקה',he:'יציקת שעווה אבודה',en:'Investment Casting / Lost Wax',tab:'glossary',def:'דגם שעווה → מעטפת קרמית → יציקת מתכת. דיוק ±0.1mm, צורות מורכבות, כמעט כל סגסוגת.'},
  {icon:'🏭',cat:'יציקה',he:'יציקת לחץ',en:'Die Casting',tab:'glossary',def:'הזרקת מתכת נמסה לתבנית פלדה בלחץ גבוה. סדרות גדולות, דיוק גבוה, Al/Zn/Mg.'},
  {icon:'🏭',cat:'יציקה',he:'יציקת חול',en:'Sand Casting',tab:'glossary',def:'יציקה לתבנית חול — הזולה ביותר, כל גודל וכל סגסוגת. סובלנות ±1-3mm.'},
  {icon:'🏭',cat:'יציקה',he:'יציקה במעטפת',en:'Shell Molding',tab:'glossary',def:'חול מצופה שרף נשרף על דגם חם — מעטפת דקה מדויקת. בין חול ל-Investment.'},
  {icon:'🏭',cat:'יציקה',he:'יציקת צנטריפוגה',en:'Centrifugal Casting',tab:'glossary',def:'תבנית מסתובבת — כוח צנטריפוגלי דוחף מתכת לדפנות. צינורות, בושים, גלילים.'},
  {icon:'🏭',cat:'יציקה',he:'מערכת הזנה',en:'Gating System Runner Sprue',tab:'glossary',def:'מערכת תעלות (ספרו, ראנר, שער) המובילה מתכת נוזלית לחלל התבנית.'},
  {icon:'🏭',cat:'יציקה',he:'מזין (Riser)',en:'Riser / Feeder',tab:'glossary',def:'מאגר מתכת נוזלית שמפצה על כיווץ בהתמצקות — מונע שקערוריות (Shrinkage).'},
  {icon:'🏭',cat:'יציקה',he:'כיווץ יציקה',en:'Casting Shrinkage Allowance',tab:'glossary',def:'הגלם מצטמק בקירור — הדגם/תבנית גדולים מהחלק הסופי. פלדה: ~2%, Al: ~1.3%.'},
  {icon:'🏭',cat:'יציקה',he:'נקבוביות יציקה',en:'Casting Porosity Gas Shrinkage',tab:'glossary',def:'חללים ביציקה: גז כלוא (כדוריים) או כיווץ (מסועפים). מחלישים. NDT לגילוי.'},
  {icon:'🏭',cat:'יציקה',he:'קו חלוקה',en:'Parting Line',abbr:'PL',tab:'glossary',def:'קו מפגש חצאי התבנית — תמיד נשאר סימן (Flash). למקם באזור לא קריטי.'},
  {icon:'🔨',cat:'חישול',he:'חישול פתוח',en:'Open Die Forging',tab:'glossary',def:'חישול בין פטיש/סדן שטוחים ללא תבנית סגורה — לחלקים ענקיים ייחודיים.'},
  {icon:'🔨',cat:'חישול',he:'חישול תבנית סגורה',en:'Closed Die / Impression Die Forging',tab:'glossary',def:'חומר נדחס לתבנית בצורת החלק — Grain Flow מובנה, חוזק מירבי, סדרות.'},
  {icon:'🔨',cat:'חישול',he:'זרימת גרגר',en:'Grain Flow Direction',tab:'glossary',def:'כיוון סיבי המתכת בחישול — עוקב אחרי צורת החלק ומחזק אותו בכיוון העומס.'},
  {icon:'🔨',cat:'חישול',he:'Flash — שפם חישול',en:'Forging Flash',tab:'glossary',def:'עודף חומר שנדחק מחוץ לתבנית — נגזר ב-Trimming Die. שומר על מילוי מלא.'},
  {icon:'🔨',cat:'חישול',he:'חישול קר',en:'Cold Forging / Cold Heading',tab:'glossary',def:'עיצוב בטמפרטורת חדר — דיוק גבוה, גימור מצוין, התקשות עבודה. ברגים!'},
  {icon:'🔨',cat:'חישול',he:'חישול חם',en:'Hot Forging',tab:'glossary',def:'חישול מעל טמפ` רקריסטליזציה (1100-1250°C לפלדה) — כוחות נמוכים, צורות מורכבות.'},
  {icon:'💨',cat:'פניאומטיקה',he:'FRL — יחידת טיפול אוויר',en:'Filter Regulator Lubricator Unit',abbr:'FRL',tab:'glossary',def:'פילטר + וסת לחץ + משמן — מכין אוויר דחוס נקי, יבש ומשומן. כניסה לכל מערכת.'},
  {icon:'💨',cat:'פניאומטיקה',he:'צילינדר פניאומטי',en:'Pneumatic Air Cylinder',tab:'glossary',def:'בוכנה הנעה באוויר דחוס: פעולה יחידה (קפיץ-חזרה) או כפולה. ISO 15552/6432.'},
  {icon:'💨',cat:'פניאומטיקה',he:'שסתום כיוון פניאומטי',en:'Pneumatic Directional Valve 5/2 5/3',tab:'glossary',def:'5/2 (5 פתחים, 2 מצבים) לצילינדר כפול. סולנואיד 24VDC/220VAC או ידני.'},
  {icon:'💨',cat:'פניאומטיקה',he:'וסת לחץ',en:'Pressure Regulator',tab:'glossary',def:'מוריד לחץ מהקו הראשי ל-Working Pressure יציב. 6 bar = הסטנדרט הפניאומטי.'},
  {icon:'💨',cat:'פניאומטיקה',he:'מחולל ואקום',en:'Venturi Vacuum Generator Ejector',tab:'glossary',def:'אוויר דחוס יוצר ואקום בעזרת אפקט ונטורי — פשוט, קטן, ללא חלקים נעים.'},
  {icon:'💨',cat:'פניאומטיקה',he:'נקודת טל',en:'Dew Point Compressed Air',tab:'glossary',def:'הטמפרטורה בה מים מתעבים מהאוויר הדחוס. מייבש מוריד ל-3°C (רפריגרנט) או -40°C (Desiccant).'},
  {icon:'🔧',cat:'צנרת',he:'Schedule צנרת',en:'Pipe Schedule Wall Thickness',abbr:'Sch',tab:'glossary',def:'ה-Schedule קובע עובי דופן: Sch40=סטנדרט, Sch80=כפול, Sch160=לחץ גבוה. OD קבוע!'},
  {icon:'🔧',cat:'צנרת',he:'NPS/DN — קוטר נומינלי צנרת',en:'Nominal Pipe Size / Diamètre Nominal',abbr:'NPS/DN',tab:'glossary',def:'NPS (אינצ`י) / DN (מטרי) — שם הצינור, לא קוטר אמיתי! NPS 2 = DN 50 = OD 60.3mm.'},
  {icon:'🔧',cat:'צנרת',he:'אוגן',en:'Flange ANSI/ASME',tab:'glossary',def:'דיסק מחורר לחיבור מתפרק בצנרת — Rating: 150/300/600/900/1500/2500. ASME B16.5.'},
  {icon:'🔧',cat:'צנרת',he:'Gasket אוגן',en:'Flange Gasket Sealing',tab:'glossary',def:'אטם בין אוגנים: Spiral Wound (הנפוץ), Sheet (זול), RTJ (לחץ גבוה).'},
  {icon:'🔧',cat:'צנרת',he:'P&ID — דיאגרמת צנרת ומכשור',en:'Piping and Instrumentation Diagram',abbr:'P&ID',tab:'glossary',def:'השרטוט המרכזי של מפעל/תהליך: כל הצנרת, שסתומים, מכשור ובקרה בסמלים.'},
  {icon:'🔧',cat:'צנרת',he:'Socket Weld — ריתוך שקע',en:'Socket Weld Fitting',abbr:'SW',tab:'glossary',def:'צינור נכנס לשקע ומרותך מבחוץ — לקטרים קטנים (עד NPS 2). מרווח 1.5mm חובה!'},
  {icon:'🔧',cat:'צנרת',he:'Butt Weld Fitting — חיבור ריתוך ישיר',en:'Butt Weld Pipe Fitting',abbr:'BW',tab:'glossary',def:'ברכיים, T-ים, ומצמצמים מרותכים ישירות לצינור — ללא חריץ פנימי. הנקי ביותר.'},
  {icon:'📏',cat:'כלי מדידה',he:'מיקרומטר',en:'Outside Micrometer',tab:'glossary',def:'מדידה חיצונית בדיוק 0.01mm (דיגיטלי 0.001). הבורג המדוד הקלאסי. 0-25/25-50/50-75mm.'},
  {icon:'📏',cat:'כלי מדידה',he:'קליבר / מד-זחיח',en:'Vernier / Dial / Digital Caliper',tab:'glossary',def:'מדידה אוניברסלית: חוץ/פנים/עומק/שלב. דיוק 0.02-0.03mm. הכלי הראשון שלומדים.'},
  {icon:'📏',cat:'כלי מדידה',he:'מחוון חוגה',en:'Dial Test Indicator / DTI',abbr:'DTI',tab:'glossary',def:'מחט על קפיץ מודדת תזוזה: 0.01 או 0.001mm. TIR, Runout, יישור. כלי המחרטה!'},
  {icon:'📏',cat:'כלי מדידה',he:'Bore Gauge — מד חורים',en:'Bore Gauge Dial Bore Indicator',tab:'glossary',def:'מודד קוטר חור פנימי בדיוק 0.01mm — שני מגעים מתרחבים + מחוון. כיול מול Ring.'},
  {icon:'📏',cat:'כלי מדידה',he:'Snap Gauge — מד מהיר',en:'Snap Gauge / Adjustable Limit Gauge',tab:'glossary',def:'Go/NoGo לצירים: מצמד לסתות מוגדר — עובר/לא עובר ללא קריאת מספר.'},
  {icon:'📏',cat:'כלי מדידה',he:'משטח שיש',en:'Surface Plate Granite',tab:'glossary',def:'משטח ייחוס שטוח (גרניט, 1-3μm) — בסיס לכל מדידת גובהים ושטחיות.'},
  {icon:'📏',cat:'כלי מדידה',he:'Sine Bar — מד זוויות',en:'Sine Bar / Sine Plate',tab:'glossary',def:'מוט מדויק + שני גלילים: בניית זוויות מדויקות מבלוקי מדידה. sin(α)=h/L.'},
  {icon:'📏',cat:'כלי מדידה',he:'Gauge Block — בלוקי מדידה',en:'Gauge Block / Slip Gauge / Jo Block',tab:'glossary',def:'בלוקי פלדה/קרביד מלוטשים: מידות בדיוק ±0.05-0.5μm. בסיס כיול אוניברסלי.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'חיתוך לייזר',en:'Laser Cutting',tab:'glossary',def:'Fiber/CO₂ לייזר חותך פח עד 25mm פלדה, 15mm SS, 20mm Al. דיוק ±0.1mm, Ra 3-6μm.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'חיתוך סילון מים',en:'Waterjet Cutting Abrasive',tab:'glossary',def:'מים 4000bar + גרגרי גרנט חותכים כל חומר עד 200mm. אפס HAZ! ±0.1mm.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'חיתוך פלזמה',en:'Plasma Cutting',tab:'glossary',def:'קשת פלזמה 20,000°C חותכת מתכת מוליכה עד 50mm. מהיר אך גס. HAZ גדול.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'כיפוף פח',en:'Sheet Metal Bending Press Brake',tab:'glossary',def:'כיפוף בפרס בלמים (Press Brake): V-Die+Punch. רדיוס כיפוף מינימלי = עובי החומר.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'שליפה עמוקה',en:'Deep Drawing',tab:'glossary',def:'משיכת פח לכוס/חרוט בתבנית — פחיות, כיורים, חלקי רכב. D/d>2 = שליפה עמוקה.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'הבלטה/גיזור',en:'Stamping Blanking Punching',tab:'glossary',def:'חיתוך צורות מפח בפרס — Blanking (החלק) / Punching (החור). Progressive Die לסדרות.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'אקסטרוזיה',en:'Metal Extrusion',tab:'glossary',def:'דחיקת מתכת דרך מטריצה — פרופילים אינסופיים. Al הנפוץ ביותר. חתך חופשי!'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'חיתוך כימי',en:'Chemical Milling / Photochemical Etching',abbr:'PCM',tab:'glossary',def:'הסרת חומר בחומצה דרך מסכה — לפחים דקים, אפס Burr, אפס מאמצים.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'FSW — ריתוך חיכוך סיבובי',en:'Friction Stir Welding',abbr:'FSW',tab:'glossary',def:'כלי מסתובב ממרח חומר ללא היתוך — חיבור מצב מוצק. אלומיניום מושלם!'},
  {icon:'⚡',cat:'אלקטרומכני',he:'בורג כדורים',en:'Ball Screw Linear Drive',tab:'glossary',def:'בורג הנעה עם גלגלי כדורים — חיכוך 0.01 (מול 0.3 בורג רגיל!). ציר CNC סטנדרט.'},
  {icon:'⚡',cat:'אלקטרומכני',he:'מסילה ליניארית',en:'Linear Guide / Linear Rail',abbr:'LM Guide',tab:'glossary',def:'מסילה + עגלה עם גלגולי כדור/גליל — תנועה חלקה וקשיחה. כל מכונת CNC.'},
  {icon:'⚡',cat:'אלקטרומכני',he:'סרוו מוטור',en:'Servo Motor AC',tab:'glossary',def:'מנוע AC+Encoder = שליטה מדויקת במיקום, מהירות ומומנט. הלב של CNC ורובוטיקה.'},
  {icon:'⚡',cat:'אלקטרומכני',he:'מנוע צעדים',en:'Stepper Motor',tab:'glossary',def:'מנוע שמסתובב בצעדים מדויקים (1.8°=200/סיבוב) — פשוט וזול. מדפסות 3D, CNC קטן.'},
  {icon:'⚡',cat:'אלקטרומכני',he:'Encoder — מקודד סיבובי',en:'Rotary Encoder Position Feedback',tab:'glossary',def:'חיישן מיקום זוויתי: Incremental (פולסים) או Absolute (ערך מוחלט). משוב לסרוו.'},
  {icon:'⚡',cat:'אלקטרומכני',he:'צימוד',en:'Shaft Coupling Types',tab:'glossary',def:'מחבר שני צירים: Rigid (מדויק), Jaw/Spider (משכך), Bellows (גמיש+דיוק), Oldham (היסט).'},
  {icon:'⚙️',cat:'טריבולוגיה',he:'טריבולוגיה',en:'Tribology Friction Wear Lubrication',tab:'glossary',def:'מדע החיכוך, השחיקה והסיכה — המקצוע שחוסך מיליארדים בשחיקה.'},
  {icon:'⚙️',cat:'טריבולוגיה',he:'מקדם חיכוך',en:'Coefficient of Friction',abbr:'μ',tab:'glossary',def:'F_friction = μ × F_normal. פלדה/פלדה יבש: 0.6. משומן: 0.1-0.15. PTFE: 0.04.'},
  {icon:'⚙️',cat:'טריבולוגיה',he:'משטרי סיכה',en:'Lubrication Regimes Stribeck',tab:'glossary',def:'Boundary (מגע!), Mixed (חלקי), Hydrodynamic (מרחף על סרט). עקומת Stribeck.'},
  {icon:'⚙️',cat:'טריבולוגיה',he:'Galling — ריתוך קר',en:'Galling Adhesive Wear Seizure',tab:'glossary',def:'ריתוך מיקרוסקופי בין משטחים — נתקעים. SS, Ti, Al רגישים. מניעה: חומרים שונים + סיכה.'},
  {icon:'⚙️',cat:'טריבולוגיה',he:'PV Limit — גבול P×V',en:'PV Limit Bearing Material',abbr:'PV',tab:'glossary',def:'מכפלת לחץ×מהירות = מדד ביצועי חומר מסב: PV [MPa·m/s]. מעל הגבול = כשל תרמי.'},
  {icon:'💻',cat:'סימולציה',he:'FEA — אלמנטים סופיים',en:'Finite Element Analysis',abbr:'FEA',tab:'glossary',def:'חלוקת מודל לאלפי אלמנטים קטנים ופתרון משוואות מאמצים/עיבורים בכל אחד. ANSYS, SolidWorks Sim.'},
  {icon:'💻',cat:'סימולציה',he:'Mesh — רשת אלמנטים',en:'FEA Mesh Quality',tab:'glossary',def:'חלוקת הגיאומטריה לאלמנטים: Tet (משולש-כדורי), Hex (מלבני-כדורי). גודל ואיכות קובעים.'},
  {icon:'💻',cat:'סימולציה',he:'תנאי שפה',en:'Boundary Conditions FEA',abbr:'BC',tab:'glossary',def:'עיגונים (Fixed/Pinned/Roller) ועומסים (Force/Pressure/Moment) — מגדירים את הבעיה. שגיאה כאן = הכל שגוי.'},
  {icon:'💻',cat:'סימולציה',he:'תדר עצמי',en:'Natural Frequency / Resonance',abbr:'fn',tab:'glossary',def:'fn = (1/2π)√(k/m). כשתדר עירור = fn → תהודה → הגברה הרסנית! Modal Analysis מוצאת.'},
  {icon:'⚙️',cat:'CNC',he:'Work Coordinate System',en:'Work Coordinate System G54-G59',abbr:'WCS',tab:'glossary',def:'מערכת קואורדינטות החלק (G54-G59) — מיקום האפס של החלק על המכונה.'},
  {icon:'⚙️',cat:'CNC',he:'Touch Probe — גשש מדידה',en:'Machine Tool Touch Probe',tab:'glossary',def:'גשש שנכנס לספינדל ומודד את החלק על המכונה — WCS אוטומטי, מדידה In-Process.'},
  {icon:'⚙️',cat:'CNC',he:'Tombstone — מצבת עבודה',en:'Tombstone Multi-Face Fixture',tab:'glossary',def:'בלוק אנכי עם 4 פנים לחיבור חלקים — מכפיל תפוקה ב-HMC. 4 Setups בסיבוב אחד.'},
  {icon:'⚙️',cat:'CNC',he:'Soft Jaws — לסתות רכות',en:'Soft Jaws Custom Chuck Jaws',tab:'glossary',def:'לסתות אלומיניום/פלדה רכה הנחרטות לצורת החלק — אחיזה מושלמת ללא סימנים.'},
  {icon:'⚙️',cat:'CNC',he:'ER Collet — קולט ER',en:'ER Collet Toolholding System',abbr:'ER',tab:'glossary',def:'ER11-ER40: קולט עם 8-16 חריצים המתכווצים סביב שוק הכלי. טווח אחיזה ±0.5mm.'},
  {icon:'⚙️',cat:'CNC',he:'Shrink Fit Holder — מחזיק כיווץ',en:'Shrink Fit Toolholder',tab:'glossary',def:'שוק הכלי נכנס בחימום — TIR <3μm, קשיחות מרבית, איזון G2.5@25000. HSM חובה.'},
  {icon:'🔬',cat:'ואקום',he:'דרגות ואקום',en:'Vacuum Level Classification',tab:'glossary',def:'Rough (1-10⁻³ mbar), High (10⁻³-10⁻⁷), Ultra-High (<10⁻⁷). שימושים שונים לכל דרגה.'},
  {icon:'🔬',cat:'ואקום',he:'Outgassing — פליטת גז',en:'Vacuum Outgassing',tab:'glossary',def:'שחרור גזים ממשטחי חומרים בוואקום — המגבלה העיקרית להשגת ואקום גבוה.'},
  {icon:'🔬',cat:'ואקום',he:'חיבורי ואקום',en:'Vacuum Fittings KF CF VCR',tab:'glossary',def:'KF (Quick Clamp, O-ring): עד 10⁻⁸ mbar. CF (ConFlat, מתכת-מתכת): UHV. VCR: גז טהור.'},
  {icon:'⚙️',cat:'DFM',he:'Wall Thickness מינימלי',en:'Minimum Wall Thickness Design',tab:'glossary',def:'עובי דופן מינימלי: פלדה 1mm, Al 0.8mm, פלסטיק 0.5-1mm, יציקת לחץ 0.8mm.'},
  {icon:'⚙️',cat:'DFM',he:'חור מינימלי',en:'Minimum Hole Size Design',tab:'glossary',def:'קוטר מינימלי: מקדח קרביד ⌀0.5mm, HSS ⌀1mm, יציקת לחץ ⌀0.8mm, PCM ⌀0.1mm.'},
  {icon:'⚙️',cat:'DFM',he:'רדיוס פינה פנימית',en:'Internal Corner Radius Design',tab:'glossary',def:'כרסום: R פינה ≥ R כלי. R=0 דורש EDM! כלל: R ≥ 1mm (ובכיס עמוק R ≥ 3mm).'},
  {icon:'🔩',cat:'חיבורים',he:'פין כיוון',en:'Dowel Pin / Locating Pin',tab:'glossary',def:'פין מושחז h6 המבטיח יישור מדויק בין שני חלקים. שניים מספיקים: עגול + Diamond.'},
  {icon:'🔩',cat:'חיבורים',he:'Retaining Ring — טבעת עצירה',en:'Retaining Ring / Circlip Snap Ring',tab:'glossary',def:'טבעת קפיצית בחריץ שמונעת תזוזה צירית של ציר או מסב. DIN 471 (חיצוני), DIN 472 (פנימי).'},
  {icon:'🔩',cat:'חיבורים',he:'מפתח וחריץ',en:'Key and Keyway Woodruff',tab:'glossary',def:'מפתח (DIN 6885) מעביר מומנט בין ציר לגלגל. חריץ בשניהם. Side Fit הנפוץ.'},
  {icon:'🔩',cat:'חיבורים',he:'Spline — שיניים',en:'Spline Involute / Serration',tab:'glossary',def:'שיניים על ציר המעבירות מומנט גבוה עם מרכוז מצוין. Involute (שן אבולוונט) הנפוץ.'},
  {icon:'🔩',cat:'חיבורים',he:'Set Screw — בורג כיוון',en:'Set Screw / Grub Screw',tab:'glossary',def:'בורג ללא ראש שנכנס לחלוטין בחור — נועל חלק על ציר בלחץ נקודתי.'},
  {icon:'🔩',cat:'חיבורים',he:'Shoulder Screw — בורג כתף',en:'Shoulder Bolt / Stripper Bolt',tab:'glossary',def:'בורג עם גליל מדויק (h6) בין הראש להברגה — משמש כציר, מכוון, או מרווחן.'},
  {icon:'💧',cat:'אטמים',he:'Lip Seal — אטם שפה',en:'Lip Seal / Oil Seal / Radial Shaft Seal',tab:'glossary',def:'אטם גומי עם שפה על קפיץ — שומר שמן בפנים ולכלוך בחוץ. DIN 3760/3761.'},
  {icon:'💧',cat:'אטמים',he:'Mechanical Seal — אטם מכני',en:'Mechanical Face Seal',tab:'glossary',def:'שני טבעות מלוטשות (סיבוב+נייחת) — אטימת ציר משאבות בלחץ. אפס דליפה מתוכננת.'},
  {icon:'💧',cat:'אטמים',he:'V-Ring — אטם V',en:'V-Ring Rotary Seal',tab:'glossary',def:'טבעת גומי שיושבת על הציר (לא בחריץ!) ושפתה נוגעת בכתף — מונעת כניסת לכלוך.'},
  {icon:'💧',cat:'אטמים',he:'Spring Energized Seal',en:'Spring Energized PTFE Seal',tab:'glossary',def:'אטם PTFE עם קפיץ פנימי — לטמפרטורות קיצוניות (−250 עד +315°C), כימיקלים, ואקום.'},
  {icon:'📋',cat:'תקנים',he:'ISO 4762 / DIN 912',en:'Socket Head Cap Screw',abbr:'SHCS',tab:'glossary',def:'בורג אלן ראש גלילי — הנפוץ ביותר בהנדסה. M3-M30. 8.8/10.9/12.9.'},
  {icon:'📋',cat:'תקנים',he:'ISO 7380 — בורג כפתור',en:'Button Head Socket Cap Screw',abbr:'BHCS',tab:'glossary',def:'ראש נמוך ורחב ומעוגל — אסתטי, בטוח (ללא קצוות), מומנט נמוך יותר מ-SHCS.'},
  {icon:'📋',cat:'תקנים',he:'ISO 10642 — בורג שקוע',en:'Flat Head Socket Cap Screw Countersunk',abbr:'FHCS',tab:'glossary',def:'ראש חרוטי 90° (ISO) שנכנס לתוך CSK — פני השטח שטוחים לאחר הרכבה.'},
  {icon:'📋',cat:'תקנים',he:'DIN 934 / ISO 4032 — אום משושה',en:'Hex Nut Standard',tab:'glossary',def:'אום משושה סטנדרטית — גובה ≈ 0.8d. 8/10/12. Nyloc = DIN 985, Flange = DIN 6923.'},
  {icon:'📋',cat:'תקנים',he:'ISO 7089/7090 — שייבה שטוחה',en:'Flat Washer Standard',tab:'glossary',def:'שייבה שטוחה מחלקת כוח ומגנה על פני השטח. 200HV (7090) או 100HV (7089).'},
  {icon:'📋',cat:'תקנים',he:'DIN 6912 — בורג אלן ראש נמוך',en:'Thin / Low Head Socket Cap Screw',tab:'glossary',def:'גובה ראש חצי מ-DIN 912 — לאזורים צפופים. מומנט מקסימלי נמוך יותר!'},
  {icon:'📋',cat:'תקנים',he:'ASME B16.5 — אוגנים',en:'ASME B16.5 Pipe Flanges',tab:'glossary',def:'תקן אוגנים NPS 1/2-24: Rating 150-2500, ממדים, חומרים, ואטמים.'},
  {icon:'🧱',cat:'חומרים',he:'17-4 PH — נירוסטה מרטנזיטית מוקשית',en:'17-4 PH Precipitation Hardening SS',tab:'glossary',def:'SS מוקשית: Sy=1000MPa + עמידות קורוזיה כמו 304. תעופה, רפואה, שסתומים.'},
  {icon:'🧱',cat:'חומרים',he:'Beryllium Copper — נחושת בריליום',en:'Beryllium Copper Alloy C17200',abbr:'BeCu',tab:'glossary',def:'נחושת + 2% Be: HRC 40 + מוליכות. כלי Non-Sparking, קפיצים, אלקטרודות, תבניות.'},
  {icon:'🧱',cat:'חומרים',he:'Phosphor Bronze — ברונזה זרחן',en:'Phosphor Bronze C510/C544',tab:'glossary',def:'נחושת + בדיל + זרחן: עמידות שחיקה + גמישות. קפיצים, גלגלי שיניים, בושים.'},
  {icon:'🧱',cat:'חומרים',he:'Tool Steel D2 — פלדת כלים',en:'Tool Steel D2 Cold Work',tab:'glossary',def:'פלדת כלים עבודה קרה: 12% כרום, HRC 58-62, עמידות שחיקה מצוינת. סכינים, תבניות, Punches.'},
  {icon:'🧱',cat:'חומרים',he:'Tool Steel H13',en:'Hot Work Tool Steel H13',tab:'glossary',def:'פלדת כלים עבודה חמה: HRC 44-52. תבניות יציקת לחץ, חישול, אקסטרוזיה.'},
  {icon:'🧱',cat:'חומרים',he:'Maraging Steel — פלדת מריג`ינג',en:'Maraging Steel 250/300/350',tab:'glossary',def:'18% Ni + Co + Mo + Ti: Sy 1700-2400MPa ללא פחמן! ריתוך מצוין, עיוות אפסי ב-HT.'},
  {icon:'📊',cat:'SPC/איכות',he:'Nelson Rules — כללי נלסון',en:'Nelson Rules SPC',tab:'glossary',def:'8 כללים לזיהוי דפוסים חריגים בגרף בקרה: מעבר ±3σ, 7 עולים, 2/3 מעבר ±2σ, וכו`.'},
  {icon:'📊',cat:'SPC/איכות',he:'Gage R&R — חזרתיות מדידה',en:'Gage R&R Study',abbr:'GRR',tab:'glossary',def:'מחקר MSA: 10 חלקים × 3 בודקים × 3 חזרות = שונות ציוד (EV) + בודקים (AV).'},
  {icon:'📊',cat:'SPC/איכות',he:'OEE — יעילות ציוד',en:'Overall Equipment Effectiveness',abbr:'OEE',tab:'glossary',def:'OEE = Availability × Performance × Quality. World Class ≥ 85%. המדד התפעולי המרכזי.'},
  {icon:'🔩',cat:'חיבורים',he:'ניט עיוור',en:'Blind Rivet Pop Rivet',tab:'glossary',def:'מסמר עם גזע נשלף — גישה מצד אחד בלבד! פח, פלסטיק, שילוט. לא מבני.'},
  {icon:'🔩',cat:'חיבורים',he:'Cotter Pin — סיכת ביטחון',en:'Split Pin / Cotter Pin',tab:'glossary',def:'סיכה מפוצלת שנכנסת לחור בבורג/פין ומתכופפת — מניעת שחרור ויזואלית.'},
  {icon:'🧱',cat:'חומרים',he:'Residual Stress — מאמץ שיורי',en:'Residual / Internal Stress',tab:'glossary',def:'מאמצים `קפואים` בחלק ללא עומס חיצוני: ריתוך, עיבוד, HT, גלילה קרה. משתחררים = עיוות!'},
  {icon:'🧱',cat:'חומרים',he:'Hydrogen Embrittlement',en:'Hydrogen Embrittlement Delayed Fracture',abbr:'HE',tab:'glossary',def:'מימן אטומי חודר לפלדה מוקשית → שבר פתאומי מושהה. ניקוי חומצי/ציפוי → Bake!'},
  {icon:'🧱',cat:'חומרים',he:'Weldability — ריתוכיות',en:'Weldability Carbon Equivalent',abbr:'CE',tab:'glossary',def:'CE = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15. CE<0.4 ריתוך חופשי. CE>0.6 = קדם-חימום חובה!'},
  {icon:'🧱',cat:'חומרים',he:'Stress Area — שטח מאמץ',en:'Tensile Stress Area of Thread',abbr:'As',tab:'glossary',def:'שטח החתך האפקטיבי לחישוב חוזק בורג: As = π/4 × ((d2+d3)/2)². M10: As=58mm².'},
  {icon:'🧱',cat:'חומרים',he:'דרגת חוזק בורג',en:'Bolt Property Class ISO 898',tab:'glossary',def:'הקוד X.Y על ראש הבורג: X×100=UTS[MPa], Sy=X×Y×10. 8.8: UTS=800, Sy=640.'},
  {icon:'📏',cat:'כלי מדידה',he:'Laser Interferometer',en:'Laser Interferometer Machine Calibration',tab:'glossary',def:'מודד מרחקים בדיוק 0.5ppm (0.5μm למטר!) — כיול צירי CNC, רשתות, ושחיקת ברגים.'},
  {icon:'📏',cat:'כלי מדידה',he:'Optical Comparator',en:'Optical Comparator / Profile Projector',tab:'glossary',def:'מקרין צל מוגדל (10-100×) של חלק על מסך — משווה לתבנית/DXF. פרופילים, הברגות.'},
  {icon:'📏',cat:'כלי מדידה',he:'CMM — מכונת מדידה',en:'Coordinate Measuring Machine',abbr:'CMM',tab:'glossary',def:'גשש (Touch/Scanning/Laser) ממפה נקודות ב-3D — הכלי היחיד ל-GD&T אמיתי. דיוק 1-3μm.'},
  {icon:'📏',cat:'כלי מדידה',he:'Torque Wrench — מפתח מומנט',en:'Torque Wrench Click / Digital',tab:'glossary',def:'מפתח עם הגבלת מומנט: Click (מכני, ±4%), Digital (±2%), Dial (חזותי). כיול שנתי!'},
  {icon:'📏',cat:'כלי מדידה',he:'Feeler Gauge — מד מרווחים',en:'Feeler Gauge Blade Set',tab:'glossary',def:'סט להבים דקים (0.02-1.0mm) למדידת מרווחים: Backlash, Clearance, שטחיות גסה.'},
  {icon:'📏',cat:'כלי מדידה',he:'Radius Gauge — מד רדיוסים',en:'Radius / Fillet Gauge Set',tab:'glossary',def:'סט תבניות בצורת R — מצמידים לפינה ורואים אם יש אור. R1-R25 טיפוסי.'},
  {icon:'📏',cat:'כלי מדידה',he:'Surface Plate Level',en:'Granite Surface Plate Leveling',tab:'glossary',def:'פלס מדויק (0.02mm/m) ליישור שולחן השיש — ללא יישור, כל מדידת גובהים שגויה!'},
  {icon:'📏',cat:'כלי מדידה',he:'Digital Height Gauge',en:'Digital Height Gauge 2D',tab:'glossary',def:'מד גובהים דיגיטלי עם מחשב מובנה: גבהים, מרחקים, קטרים, מידות פנימיות. ±0.01mm.'},
  {icon:'📏',cat:'כלי מדידה',he:'Autocollimator',en:'Autocollimator Angle Measurement',tab:'glossary',def:'מדידת זוויות בדיוק 0.1 שנייה קשת (0.5μm/m!) — יישור מכונות, Flatness מסילות.'},
  {icon:'📏',cat:'כלי מדידה',he:'Hardness Tester',en:'Hardness Testing Machine',tab:'glossary',def:'מדידת קשיות: Rockwell (מהיר, HRC), Brinell (גס), Vickers (אוניברסלי), Leeb (נייד).'},
  {icon:'📏',cat:'כלי מדידה',he:'Gauge Block Set',en:'Gauge Block Set Grades',tab:'glossary',def:'ערכת 87/112 בלוקים: כל מידה 0.5-100mm. Grade 0 לכיול, Grade 1 לבדיקה, Grade 2 לייצור.'},
  {icon:'📏',cat:'כלי מדידה',he:'Runout Check — בדיקת זריקה',en:'Runout Setup Check',tab:'glossary',def:'DTI על חלק/כלי מסתובב: TIR = סטייה מרבית. יישור צ`אק 4 לסתות, ציר ב-V-Block.'},
  {icon:'🔩',cat:'הברגות',he:'NPTF — הברגת צנרת יבשה',en:'National Pipe Taper Fuel Dryseal',abbr:'NPTF',tab:'glossary',def:'NPT ללא חומר איטום — החוטים מעוכים לאטימה מכנית. דלקים, גזים, לחץ גבוה.'},
  {icon:'🔩',cat:'הברגות',he:'NPSM — הברגת צנרת ישרה',en:'National Pipe Straight Mechanical',abbr:'NPSM',tab:'glossary',def:'הברגת צנרת ישרה (לא חרוטית) — לחיבור מכני בלבד, לא לאטימה. אטימה ב-O-ring.'},
  {icon:'🔩',cat:'הברגות',he:'JIS — הברגת צנרת יפנית',en:'JIS Pipe Thread Japanese',abbr:'JIS',tab:'glossary',def:'JIS B0203: דומה ל-BSP אך שונה מעט — לא תואמת! נפוצה בציוד יפני ישן.'},
  {icon:'🔩',cat:'הברגות',he:'Thread Pitch Gauge — מד צעדים',en:'Thread Pitch Gauge',tab:'glossary',def:'סט להבים משוננים למדידת צעד הברגה — מטרי (0.25-6mm) ואינצ`י (8-56 TPI).'},
  {icon:'🔩',cat:'הברגות',he:'Thread Wire — חוטי מדידה',en:'Thread Measuring Wire Set',tab:'glossary',def:'סט חוטים מדויקים למדידת Pitch Diameter בשיטת 3 חוטים. Best Wire = 0.577×P.'},
  {icon:'🏭',cat:'יציקה',he:'Lost Foam — קצף אבוד',en:'Lost Foam Casting',tab:'glossary',def:'דגם פוליסטירן שנשרף בזמן היציקה — ללא חלוקה, ללא ליבות, צורות חופשיות.'},
  {icon:'🏭',cat:'יציקה',he:'MIM — הזרקת מתכת',en:'Metal Injection Molding',abbr:'MIM',tab:'glossary',def:'אבקת מתכת + קושר פלסטי → הזרקה → Debind → Sintering. חלקים קטנים ומורכבים בסדרות.'},
  {icon:'🏭',cat:'יציקה',he:'Squeeze Casting — יציקת לחיצה',en:'Squeeze Casting',tab:'glossary',def:'מתכת נמסה נלחצת בתבנית סגורה בלחץ 50-150MPa — אפס נקבוביות, תכונות כמו חישול.'},
  {icon:'🔨',cat:'חישול',he:'Ring Rolling — גלגול טבעות',en:'Ring Rolling Seamless',tab:'glossary',def:'טבעת חמה מגולגלת בין גלילים — קוטר גדל, דופן דקה. טבעות מסבים, אוגנים, גלגלי שיניים.'},
  {icon:'🔨',cat:'חישול',he:'Swaging — ריקוע צנרת',en:'Swaging Rotary Forming',tab:'glossary',def:'כיווץ צינור/מוט סביב מטריצה בהקשות מסתובבות מהירות — חיבור כבלים, חידוד.'},
  {icon:'💨',cat:'פניאומטיקה',he:'Quick Exhaust — פליטה מהירה',en:'Quick Exhaust Valve',abbr:'QEV',tab:'glossary',def:'שסתום מקומי שמפנה אוויר ישירות לאטמוספרה — מהירות צילינדר כפולה ויותר.'},
  {icon:'💨',cat:'פניאומטיקה',he:'Flow Control Valve — בקר ספיקה',en:'Pneumatic Flow Control Valve One-Way',tab:'glossary',def:'חונק בכיוון אחד, חופשי בשני — שולט במהירות צילינדר. Meter-Out הנפוץ.'},
  {icon:'💨',cat:'פניאומטיקה',he:'Gripper — אוחז פניאומטי',en:'Pneumatic Gripper Parallel Angular',tab:'glossary',def:'אוחז חלקים: Parallel (לסתות מקבילות) או Angular (מספריים). 2/3 אצבעות.'},
  {icon:'🔧',cat:'צנרת',he:'Tube vs Pipe — צינור מול צנרת',en:'Tube vs Pipe Difference',tab:'glossary',def:'Tube: נמדד ב-OD×Wall (ממדי אמיתיים!). Pipe: נמדד ב-NPS (נומינלי שרירותי!). אל תערבב.'},
  {icon:'🔧',cat:'צנרת',he:'Swagelok — חיבור דחיסה',en:'Compression Fitting Swagelok',tab:'glossary',def:'חיבור צנרת ללא ריתוך: 2 Ferrules נדחסות על הצינור ואוטמות. Swagelok = השם הגנרי.'},
  {icon:'🔧',cat:'צנרת',he:'Steam Trap — מלכודת קיטור',en:'Steam Trap Types',tab:'glossary',def:'מסירה קונדנסט ואוויר ממערכת קיטור — תוך שמירת הקיטור בפנים. 3 סוגים עיקריים.'},
  {icon:'🧱',cat:'חומרים',he:'Inconel 718',en:'Inconel 718 Superalloy',tab:'glossary',def:'Ni-Cr-Fe סגסוגת-על: Sy=1035MPa ב-650°C! להבי טורבינה, חלל, גרעין. עיבוד קשה מאוד.'},
  {icon:'🧱',cat:'חומרים',he:'Hastelloy C-276',en:'Hastelloy C-276 Corrosion Resistant',tab:'glossary',def:'Ni-Mo-Cr: עמידות כימית כמעט מוחלטת — חומצות, בסיסים, כלורידים. הכימאי.'},
  {icon:'🧱',cat:'חומרים',he:'Monel 400',en:'Monel 400 Ni-Cu Alloy',tab:'glossary',def:'67%Ni + 30%Cu: עמידות מי-ים מצוינת + חומצה פלואורית. ימי, כימי, נפט.'},
  {icon:'🧱',cat:'חומרים',he:'A286 — סופר-אלוי ברזל',en:'A286 Iron-Base Superalloy',tab:'glossary',def:'Fe-25Ni-15Cr: ברגים חמים עד 700°C. AS חיסכוני מ-Inconel. AMS 5731/5737.'},
  {icon:'🧱',cat:'חומרים',he:'Waspaloy',en:'Waspaloy Nickel Superalloy',tab:'glossary',def:'Ni-Cr-Co-Mo: גלגלי טורבינה עד 750°C. Sy=795MPa. Creep מצוין.'},
  {icon:'🧱',cat:'חומרים',he:'POM / Delrin — אצטל',en:'Polyoxymethylene Acetal',abbr:'POM',tab:'glossary',def:'פלסטיק הנדסי: קשיח, חזק, חיכוך נמוך. גלגלי שיניים, בושים, מכוונים. עיבוד מעולה!'},
  {icon:'🧱',cat:'חומרים',he:'PA6/PA66 — ניילון',en:'Nylon Polyamide PA6 PA66',abbr:'PA',tab:'glossary',def:'חזק, קשיח, עמיד שחיקה. סופג מים 2-8%! = שינוי מידות. גלגלי שיניים, בושים, כבלים.'},
  {icon:'🧱',cat:'חומרים',he:'UHMWPE — פוליאתילן מולקולרי',en:'Ultra High Molecular Weight Polyethylene',abbr:'UHMWPE',tab:'glossary',def:'הפלסטיק הזול עם שחיקה הנמוכה ביותר! מפרקים מלאכותיים, מסילות, מגלשות.'},
  {icon:'🔬',cat:'ואקום',he:'משאבת ואקום',en:'Vacuum Pump Types',tab:'glossary',def:'Rotary Vane (Rough), Turbo (High), Ion (UHV). Roots Blower מאיץ. כל טווח = משאבה אחרת.'},
  {icon:'🔬',cat:'ואקום',he:'Leak Rate — קצב דליפה',en:'Vacuum Leak Rate Units',tab:'glossary',def:'יחידה: mbar·L/s. אטימה טובה: <10⁻⁶. He Leak Test מגלה עד 10⁻¹². Leak = שונה מ-Outgassing!'},
  {icon:'⚙️',cat:'DFM',he:'Fillet vs Chamfer',en:'Fillet vs Chamfer Design Choice',tab:'glossary',def:'Fillet (עיגול) מפזר מאמצים — לעייפות. Chamfer (שיפוע) זול ומהיר — לשבירת חדות.'},
  {icon:'💧',cat:'אטמים',he:'Spiral Wound Gasket',en:'Spiral Wound Gasket ASME B16.20',abbr:'SWG',tab:'glossary',def:'פס SS מפותל עם PTFE/גרפיט — הגסקט הסטנדרטי לאוגני לחץ 150-2500#.'},
  {icon:'💧',cat:'אטמים',he:'Metal C-Ring',en:'Metal C-Ring Seal',tab:'glossary',def:'טבעת מתכת בצורת C נלחצת ואוטמת — לחץ גבוה, טמפרטורה קיצונית, ואקום.'},
  {icon:'📋',cat:'תקנים',he:'ISO 4014/4017 — בורג משושה',en:'Hex Head Bolt ISO 4014 Full Thread',tab:'glossary',def:'4014: הברגה חלקית + גוף חלק. 4017: הברגה מלאה. הבורג הקלאסי הכי נפוץ.'},
  {icon:'📋',cat:'תקנים',he:'DIN 7984 — בורג אלן ראש נמוך',en:'Low Head Socket Cap Screw DIN 7984',tab:'glossary',def:'גובה ראש 60% מ-DIN 912 — לחללים מוגבלים. 8.8/10.9. Allen קטן = מומנט מוגבל!'},
  {icon:'📋',cat:'תקנים',he:'ISO 7379 — בורג כתף',en:'Shoulder Screw ISO 7379',tab:'glossary',def:'גליל h6 מדויק + ראש אלן + הברגה קצרה. ציר, מכוון, מרווחן. 12.9.'},
  {icon:'📋',cat:'תקנים',he:'DIN 6885 — מפתח מקביל',en:'Parallel Key DIN 6885',tab:'glossary',def:'מפתח מלבני להעברת מומנט ציר-גלגל. גודל לפי ⌀ ציר: ⌀20→6×6, ⌀30→8×7.'},
  {icon:'📋',cat:'תקנים',he:'ASME B31.3 — צנרת תהליך',en:'ASME B31.3 Process Piping',tab:'glossary',def:'קוד צנרת תהליך: תכן, חומרים, הרכבה, בדיקה. Hydrotest 1.5×Design. NDT לפי Fluid Service.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'FBD — דיאגרמת גוף חופשי',en:'Free Body Diagram',abbr:'FBD',tab:'glossary',def:'בידוד גוף + ציור כל הכוחות + פתרון שיווי-משקל. שלב 1 בכל ניתוח. ΣF=0, ΣM=0.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'Mohr Circle — עיגול מוהר',en:'Mohr Circle Stress Transformation',tab:'glossary',def:'ייצוג גרפי של מצב מאמצים: מוצא מאמצים ראשיים, גזירה מקסימלית, וכיוון.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'Euler Buckling — קריסת אוילר',en:'Euler Column Buckling Formula',tab:'glossary',def:'Pcr = π²EI/(KL)². K=1 (Pinned), K=0.5 (Fixed), K=2 (Cantilever). Slenderness Ratio: KL/r.'},
  {icon:'⚙️',cat:'DFM',he:'שמור מרחק — clearance',en:'Assembly Clearance Design',tab:'glossary',def:'מרווח מינימלי לכלים: Allen M8 = 20mm, מברגה = 50mm, יד = 100mm. תכנן גישה!'},
  {icon:'🔩',cat:'חיבורים',he:'Spring Washer — שייבת קפיץ',en:'Spring Lock Washer DIN 127',tab:'glossary',def:'שייבה מפוצלת — מונעת התרופפות? שנוי במחלוקת. DIN 127. נפוצה אך לא מומלצת.'},
  {icon:'🔩',cat:'חיבורים',he:'Nord-Lock — שייבת טריז',en:'Nord-Lock Wedge Locking Washer',tab:'glossary',def:'זוג שייבות עם שיניים טריזיות — נעילה חיובית מובטחת. Junker Test מאושר. המחליפה ל-DIN 127.'},
  {icon:'🔩',cat:'חיבורים',he:'Washer Face — אוגן בורג',en:'Flange Bolt / Flange Nut',tab:'glossary',def:'בורג/אום עם דיסק מובנה שמחליף שייבה — מחלק כוח, חוסך חלק, מהיר.'},
  {icon:'🔩',cat:'חיבורים',he:'Taper Lock — חבק קוני',en:'Taper Lock / QD Bushing',tab:'glossary',def:'בוש קוני שנועל גלגלת/גלגל שיניים על ציר — הידוק בבורגים, פירוק קל.'},
  {icon:'💻',cat:'סימולציה',he:'CFD — דינמיקת זורמים חישובית',en:'Computational Fluid Dynamics',abbr:'CFD',tab:'glossary',def:'סימולציית זרימה ומעבר חום: ANSYS Fluent, OpenFOAM, SolidWorks Flow. Mesh חשוב מאוד!'},
  {icon:'💻',cat:'סימולציה',he:'Modal Analysis — ניתוח מודלי',en:'Modal Analysis Vibration',tab:'glossary',def:'מציאת תדרי עצמיים וצורות Mode של מבנה. שלב ראשון בכל ניתוח רטט.'},
  {icon:'📊',cat:'SPC/איכות',he:'Cp — יכולת פוטנציאלית',en:'Process Potential Index Cp',abbr:'Cp',tab:'glossary',def:'Cp = (USL−LSL)/6σ. כמה פעמים הפיזור נכנס בסובלנות, ללא מיקום. Cp=1.33 נדרש.'},
  {icon:'📊',cat:'SPC/איכות',he:'Control Chart — גרף בקרה',en:'X-bar R Chart I-MR Chart',tab:'glossary',def:'X̄-R: ממוצע+טווח של תת-קבוצות (3-5). I-MR: פרט בודד+טווח נע. UCL/LCL = ±3σ.'},
  {icon:'📊',cat:'SPC/איכות',he:'Western Electric Rules',en:'Western Electric Rules SPC',tab:'glossary',def:'4 כללים מקוריים לזיהוי חוסר שליטה: 1 מעבר 3σ, 2/3 מעבר 2σ, 4/5 מעבר 1σ, 8 באותו צד.'},
  {icon:'🔧',cat:'הרכבה',he:'Anti-Seize — משחת מגן',en:'Anti-Seize Compound',tab:'glossary',def:'משחה מתכתית (Cu/Ni/MoS₂) על הברגות — מונעת Galling, Seizing, וקורוזיה גלוונית.'},
  {icon:'🔧',cat:'הרכבה',he:'Flange Alignment — יישור אוגנים',en:'Flange Alignment Tolerance',tab:'glossary',def:'אוגנים חייבים יישור ±1mm ומקביליות ±1°/m לפני הידוק — אחרת הגסקט נכשל.'},
  {icon:'🔧',cat:'הרכבה',he:'Loctite — נעילת הברגות',en:'Threadlocker Loctite Grades',tab:'glossary',def:'דבק אנאירובי: 222 (סגול, חלש), 243 (כחול, בינוני — הסטנדרט), 271 (אדום, חזק). מתקשה בהברגה.'},
  {icon:'🔧',cat:'הרכבה',he:'Adhesive Bonding — הדבקה מבנית',en:'Structural Adhesive Bonding',tab:'glossary',def:'הדבקה כחיבור מבני: Epoxy (חזק), Acrylic (מהיר), PU (גמיש), Cyanoacrylate (מיידי).'},
  {icon:'🔧',cat:'הרכבה',he:'Press Fit — לחיצה',en:'Press Fit / Interference Fit Assembly',tab:'glossary',def:'חפיפה מוגדרת: ציר גדול מחור. הרכבה: פרס הידראולי או חימום/קירור. H7/p6 קל, H7/s6 כבד.'},
  {icon:'🔧',cat:'הרכבה',he:'Torque-Angle — מומנט-זווית',en:'Torque Angle Tightening Method',tab:'glossary',def:'הידוק בשני שלבים: Snug Torque (50-70%) ואז Angle Turn (30-180°). מדויק מ-Torque לבד.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'CAGE Code — קוד ספק',en:'CAGE Code NATO Supplier',abbr:'CAGE',tab:'glossary',def:'קוד 5 תווים המזהה ספק ביטחוני באופן ייחודי עולמית. מופיע בכותרת שרטוטים.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Effectivity — תחולה',en:'Effectivity Serial / Date / Lot',tab:'glossary',def:'מתי שינוי נכנס לתוקף: מ-Serial Number X, מתאריך Y, או מ-Lot Z. שדה קריטי ב-ECO.'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'Deviation / Waiver',en:'Engineering Deviation Waiver',tab:'glossary',def:'Deviation: אישור מראש לחריגה (לפני ייצור). Waiver: אישור בדיעבד (חלק כבר יוצר חריג).'},
  {icon:'✈️',cat:'תעופה/ביטחוני',he:'STC — תעודת סוג משלימה',en:'Supplemental Type Certificate',abbr:'STC',tab:'glossary',def:'אישור FAA/EASA לשינוי בתכן מטוס מאושר — התקנת ציוד, שינוי מבנה, שדרוג.'},
  {icon:'🧪',cat:'כימיה',he:'Loctite Retaining — הדבקת מסבים',en:'Loctite Retaining Compound',tab:'glossary',def:'641 (בינוני) / 648 (חזק) — ממלא מרווח בין ציר/בית למסב. מחליף התאמת לחץ.'},
  {icon:'🧪',cat:'כימיה',he:'RTV Silicone — סיליקון',en:'RTV Silicone Sealant Gasket Maker',abbr:'RTV',tab:'glossary',def:'גומי סיליקון שמתקשה באוויר — Formed In Place Gasket. −60 עד +315°C. עמיד שמן.'},
  {icon:'🧪',cat:'כימיה',he:'Anti-Seize — משחת אל-תיפס',en:'Anti-Seize Compound Types',tab:'glossary',def:'Copper (עד 980°C), Nickel (נירוסטה/מזון), Moly (גרעין/ואקום), Ceramic (1400°C).'},
  {icon:'🧪',cat:'כימיה',he:'Cutting Fluid — נוזל קירור',en:'Cutting Fluid Coolant Types',tab:'glossary',def:'Emulsion (5-10% שמן במים) הנפוץ. Synthetic (ללא שמן). Neat Oil (שמן טהור — שחיקה, הברגה).'},
  {icon:'🧪',cat:'כימיה',he:'Threadlocker — נועל הברגות',en:'Anaerobic Threadlocker',tab:'glossary',def:'דבק מתקשה בהעדר אוויר בתוך הברגה: 222 חלש, 243 בינוני, 271/277 חזק. Loctite = המותג.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Knurling — חריצון',en:'Knurling Diamond Straight',tab:'glossary',def:'הטבעת דפוס יהלומי/ישר על משטח גלילי — אחיזה ידנית, התאמת לחץ בפלסטיק.'},
  {icon:'🎨',cat:'ציפויים',he:'Electroplating — ציפוי גלווני',en:'Electroplating Electrodeposition',tab:'glossary',def:'ציפוי מתכת בזרם חשמלי: Ni, Cr, Zn, Au, Ag. עובי 5-50μm. לא אחיד בגיאומטריה מורכבת!'},
  {icon:'🎨',cat:'ציפויים',he:'Hard Chrome — כרום קשה',en:'Hard Chrome Industrial Chrome Plating',tab:'glossary',def:'כרום 25-250μm, HV 850-1050. עמידות שחיקה מצוינת. בוכנות, גלילים, תבניות. Cr6+ מסרטן!'},
  {icon:'🎨',cat:'ציפויים',he:'Zinc Plating — ציפוי אבץ',en:'Zinc Electroplating',abbr:'Zn',tab:'glossary',def:'5-25μm אבץ גלווני + פסיבציה כרומט. הנפוץ לברגים ופח. 96-200h Salt Spray.'},
  {icon:'📏',cat:'סובלנויות',he:'Tolerance Stack Analysis',en:'Tolerance Stack-Up 1D 2D 3D',tab:'glossary',def:'חישוב הצטברות סובלנויות במכלול: WC (סכום), RSS (סטטיסטי), Monte Carlo (מדויק).'},
  {icon:'🔧',cat:'הרכבה',he:'Shim — מרווחן',en:'Shim Spacer Adjustable',tab:'glossary',def:'פס דק (0.05-2mm) לכיוון מרווח/יישור. SS/Al/פליז/פלסטיק. Peelable Shim = שכבות נפרדות.'},
  {icon:'💧',cat:'אטמים',he:'Gasket — אטם שטוח',en:'Gasket Static Seal',tab:'glossary',def:'אטם שטוח בין שני משטחים בקבועי חיבור: גומי, PTFE, גרפיט, מתכת. סטטי בלבד.'},
  {icon:'🔧',cat:'צנרת',he:'Flareless Fitting — חיבור ללא אוזן',en:'Flareless Tube Fitting MS33656',tab:'glossary',def:'חיבור צנרת תעופתי: Sleeve נחתך לתוך הצינור בהידוק. ללא Flare, מתפרק חוזר.'},
  {icon:'⚙️',cat:'עיבוד שבבי',he:'Climb vs Conventional Milling',en:'Climb Milling vs Conventional Milling',tab:'glossary',def:'Climb (מטפס): שבב עבה→דק, גימור טוב, מועדף ב-CNC. Conventional: דק→עבה, בטוח בידני.'},
  {icon:'⚙️',cat:'עיבוד שבבי',he:'Chip Load',en:'Chip Load per Tooth / Feed per Tooth',abbr:'fz',tab:'glossary',def:'fz = F/(n×Z). עובי שבב לשן. מתחת למינימום = Rubbing ← חום ← כלי שבור!'},
  {icon:'⚙️',cat:'עיבוד שבבי',he:'Coolant Through Tool',en:'Through Spindle Coolant TSC',abbr:'TSC',tab:'glossary',def:'קירור דרך הספינדל והכלי ← נוזל/אוויר מגיע ישירות לקצה החיתוך. 20-70 bar.'},
  {icon:'⚙️',cat:'עיבוד שבבי',he:'Tap — מברז',en:'Tapping Hand Machine Forming',tab:'glossary',def:'כלי לחיתוך הברגה פנימית: Hand (חריצים ישרים), Machine (ספירלי), Form (ללא שבב!).'},
  {icon:'🧱',cat:'חומרים',he:'Duplex SS — נירוסטה דו-פאזית',en:'Duplex Stainless Steel 2205',tab:'glossary',def:'50% אוסטניט + 50% פריט = חוזק כפול מ-316L + עמידות Pitting מצוינת. כימי, ימי.'},
  {icon:'🧱',cat:'חומרים',he:'PEEK',en:'Polyether Ether Ketone',abbr:'PEEK',tab:'glossary',def:'הפלסטיק ההנדסי הגבוה: 260°C רציף, כימי, רפואי. מחליף מתכת! יקר מאוד.'},
  {icon:'🧱',cat:'חומרים',he:'Tungsten Carbide',en:'Cemented Carbide WC-Co',abbr:'WC',tab:'glossary',def:'WC + קובלט מלחם: HV 1500+, E=600GPa. כלי חיתוך, תבניות שחיקה, שסתומים.'},
  {icon:'🧱',cat:'חומרים',he:'Inconel 625',en:'Inconel 625 Corrosion Fatigue',tab:'glossary',def:'Ni-Cr-Mo-Nb: עמידות קורוזיה + עייפות מצוינת. ריתוך מצוין. ימי, כימי, תעופה.'},
  {icon:'🧱',cat:'חומרים',he:'15-5 PH — נירוסטה מוקשית',en:'15-5 PH Precipitation Hardening SS',tab:'glossary',def:'15%Cr + 5%Ni + 3%Cu: כמו 17-4PH אבל עדיף בלחיצה חופשית (VAR). תעופה, רפואה.'},
  {icon:'🧱',cat:'חומרים',he:'Tool Steel A2',en:'Air Hardening Tool Steel A2',tab:'glossary',def:'פלדת כלים Air-Hardening: HRC 57-62, יותר חזקה מ-D2, פחות עמידות שחיקה. סכינים, Punches.'},
  {icon:'⚡',cat:'ריתוך',he:'WPS — מפרט ריתוך',en:'Welding Procedure Specification',abbr:'WPS',tab:'glossary',def:'מסמך שמגדיר כל פרמטר ריתוך: תהליך, חומר מילוי, גז, זרם, מהירות, חימום. WPS→PQR→WPQ.'},
  {icon:'⚡',cat:'ריתוך',he:'PWHT — טיפול חום אחרי ריתוך',en:'Post Weld Heat Treatment',abbr:'PWHT',tab:'glossary',def:'חימום 600-750°C אחרי ריתוך — הורדת מאמצים שיוריים, מיתון HAZ. ASME VIII חובה מעל עובי מסוים.'},
  {icon:'💧',cat:'הידראוליקה',he:'Accumulator — מצבר',en:'Hydraulic Accumulator Bladder',tab:'glossary',def:'מאגר לחץ הידראולי: שלפוחית גז (N₂) סופגת הלמים, מפצה דליפות, ומספקת ספיקת שיא.'},
  {icon:'💧',cat:'הידראוליקה',he:'Servo Valve — שסתום סרוו',en:'Hydraulic Servo Valve Proportional',tab:'glossary',def:'שסתום הידראולי עם שליטה אנלוגית מדויקת בספיקה ולחץ. 4-20mA / ±10V. Moog = השם.'},
  {icon:'💧',cat:'הידראוליקה',he:'Cylinder — צילינדר הידראולי',en:'Hydraulic Cylinder Tie Rod Mill',tab:'glossary',def:'בוכנה הנעה בשמן: Tie-Rod (מפורק), Mill Type (מוצק — חזק). ISO 6020/6022. עד 350bar.'},
  {icon:'🌀',cat:'קפיצים',he:'Belleville Washer — שייבת קפיץ חרוטית',en:'Belleville Washer / Disc Spring',tab:'glossary',def:'דיסק חרוטי שמתפשט בלחץ — כוח גבוה בהתכווצות קטנה. ערימה בסדרה/מקביל.'},
  {icon:'🌀',cat:'קפיצים',he:'Wave Spring — קפיץ גל',en:'Wave Spring / Crest-to-Crest',tab:'glossary',def:'קפיץ שטוח מגולי — גובה חצי מקפיץ רגיל! מסבים, Clutch, מכסים. Smalley.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Backlash — משחק',en:'Gear Backlash',tab:'glossary',def:'מרווח בין שיניים משולבות: AGMA 7-8 = 0.05-0.1mm. אפס Backlash = Split Gear או Spring-Loaded.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Module — מודול',en:'Gear Module m',abbr:'m',tab:'glossary',def:'m = d/Z = P/π. גודל השן. m=1 שן 3.14mm, m=3 שן 9.42mm. מטרי! אינצ`י: DP = 25.4/m.'},
  {icon:'🔵',cat:'מסבים',he:'Bearing Preload',en:'Bearing Preload Method',tab:'glossary',def:'כוח צירי מוקדם על מסב — מבטל משחק, מגדיל קשיחות, משפר דיוק. עיגון מרווחן/קפיץ/אום.'},
  {icon:'🔵',cat:'מסבים',he:'מסב מחט',en:'Needle Roller Bearing',tab:'glossary',def:'גלילים דקים וארוכים (L/D>3) — עומס רדיאלי גבוה בגובה מינימלי. Drawn Cup הנפוץ.'},
  {icon:'📋',cat:'תקנים',he:'ASTM A193 — ברגי לחץ',en:'ASTM A193 High Temp Bolting',tab:'glossary',def:'B7 (4140 Q&T, Sy=724): הבורג הסטנדרטי למכלי לחץ + אוגנים. אום: A194 2H.'},
  {icon:'📋',cat:'תקנים',he:'ASTM A36 / S235',en:'Structural Steel A36 S235',tab:'glossary',def:'פלדה מבנית בסיסית: Sy=250MPa. זולה, ריתוכית, זמינה. 90% מהמבנים בעולם.'},
  {icon:'📋',cat:'תקנים',he:'ASME VIII — מכלי לחץ',en:'ASME Boiler Pressure Vessel Code Section VIII',tab:'glossary',def:'קוד תכן וייצור מכלי לחץ. Div 1: סטנדרטי (Design by Rule). Div 2: FEA (Design by Analysis).'},
  {icon:'📋',cat:'תקנים',he:'ISO 2768 — סובלנויות כלליות',en:'ISO 2768 General Tolerances',tab:'glossary',def:'סובלנויות לממדים ללא ציון: f (Fine), m (Medium), c (Coarse). ±0.1-±0.5mm לפי גודל.'},
  {icon:'📐',cat:'ניתוח עומסים',he:'Safety Factor — מקדם ביטחון',en:'Safety Factor / Factor of Safety',abbr:'SF/FoS',tab:'glossary',def:'SF = Sy/σ_actual. SF=2 כללי, 3 עייפות, 4 שרשראות/מנופים, 1.5 תעופה (עם FEA).'},
  {icon:'📐',cat:'ניתוח עומסים',he:'Fatigue Limit — סף עייפות',en:'Fatigue Endurance Limit',abbr:'Se',tab:'glossary',def:'מאמץ שמתחתיו הפלדה חיה `לנצח` (>10⁷ מחזורים). Se ≈ 0.5×UTS. אלומיניום: אין סף!'},
  {icon:'📐',cat:'ניתוח עומסים',he:'Stress Concentration — ריכוז מאמצים',en:'Stress Concentration Factor Kt',abbr:'Kt',tab:'glossary',def:'Kt = σ_max/σ_nominal. חור: Kt≈3, Keyway: Kt≈2.5, Fillet R/d=0.1: Kt≈2. רדיוס = הפתרון!'},
  {icon:'✂️',cat:'כלי חיתוך',he:'Indexable Insert — שינית',en:'Indexable Carbide Insert',tab:'glossary',def:'פליטת קרביד עם 2-8 חודים: מגיעה ← נועלת ← עובדת ← מסובבת ← זורקים. ISO קידוד.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'End Mill Types',en:'End Mill Flat Ball Corner',tab:'glossary',def:'Flat (ישר), Ball Nose (כדורי — 3D), Corner Radius (רדיוס — חוזק!), Roughing (שבב קצר).'},
  {icon:'🔍',cat:'בדיקות',he:'MT — בדיקה מגנטית',en:'Magnetic Particle Testing',abbr:'MT',tab:'glossary',def:'מגנט + אבקה פלואורסצנטית מגלה סדקים על ושליד פני השטח בחומרים פרומגנטיים (פלדה, ברזל).'},
  {icon:'🔍',cat:'בדיקות',he:'DPT — בדיקת חדירה',en:'Dye Penetrant Testing / LPI',abbr:'PT/DPT',tab:'glossary',def:'נוזל חודר לסדקים → ניגוב → Developer שולף ← סימן אדום/פלואורסצנטי. פני שטח בלבד. כל חומר!'},
  {icon:'💰',cat:'תמחיר',he:'MOQ — כמות מינימלית',en:'Minimum Order Quantity',abbr:'MOQ',tab:'glossary',def:'כמות הזמנה מינימלית: יציקה 100+, חישול 500+, Die Casting 5000+. Setup קובע!'},
  {icon:'💰',cat:'תמחיר',he:'RFQ — בקשה להצעת מחיר',en:'Request for Quotation',abbr:'RFQ',tab:'glossary',def:'חבילת מסמכים לספק: שרטוט, מפרט חומר, כמות, לוח זמנים, דרישות איכות. הבסיס לכל הזמנה.'},
  {icon:'⌖',cat:'GD&T',he:'Datum Feature Simulator',en:'Datum Feature Simulator',tab:'glossary',def:'הגוף הפיזי שמייצג את ה-Datum: Surface Plate = A, V-Block = B, Pin = C. לא החלק — המכשיר!'},
  {icon:'📏',cat:'כלי מדידה',he:'Rockwell Hardness',en:'Rockwell Hardness Scale HRC HRB',abbr:'HRC',tab:'glossary',def:'HRC (חרוט יהלום, 150kg) לקשים: 20-70. HRB (כדור 1/16", 100kg) לרכים: 20-100. מהיר!'},
  {icon:'🔩',cat:'הברגות',he:'Thread Class — דרגת הברגה',en:'Thread Fit Class 2A 3A 6g 6H',tab:'glossary',def:'סובלנות ההברגה: Class 2A/2B (75% מהשימושים), 3A/3B (תעופה). מטרי: 6g/6H (רגיל), 4h6h/4H5H (דיוק).'},
  {icon:'⚙️',cat:'DFM',he:'Design for Assembly — DFA',en:'Design for Assembly DFA',abbr:'DFA',tab:'glossary',def:'תכן להרכבה: פחות חלקים, Poka-Yoke, גישה לכלים, כיוון אחד. Boothroyd-Dewhurst.'},
  {icon:'📊',cat:'FMEA/איכות',he:'DFMEA — ניתוח כשלים בתכן',en:'Design FMEA',abbr:'DFMEA',tab:'glossary',def:'ניתוח שיטתי של כשלים אפשריים בתכן: מה יכול להיכשל, כמה חמור, כמה צפוי. RPN = S×O×D.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Spur Gear — גלגל ישר',en:'Spur Gear Straight Tooth',tab:'glossary',def:'שיניים ישרות מקבילות לציר — הפשוט ביותר. רועש ב-RPM גבוה. עומס על שן אחת.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Internal Gear — גלגל פנימי',en:'Internal Ring Gear',tab:'glossary',def:'שיניים בצד הפנימי של טבעת — תמסורת פלנטרית, התאמה Harmonic. קומפקטי.'},
  {icon:'⚙️',cat:'גלגלי שיניים',he:'Crown Gear — גלגל כתר',en:'Crown / Face Gear',tab:'glossary',def:'שיניים על הפנים (לא ההיקף) — מסובב 90° עם Spur Gear. פשוט מ-Bevel.'},
  {icon:'🔵',cat:'מסבים',he:'Spherical Plain Bearing',en:'Spherical Plain Bearing Rod End',tab:'glossary',def:'מסב כדורי ללא גלגול — פני שטח כדוריים מחליקים. מפצה אי-יישור. Rod End נפוץ.'},
  {icon:'🔵',cat:'מסבים',he:'Linear Bearing — מסב ליניארי',en:'Linear Ball Bushing',tab:'glossary',def:'מסב כדורים לתנועה ליניארית על ציר מושחז — LM8UU, LM12UU. ציר h5, בית H7.'},
  {icon:'🎨',cat:'ציפויים',he:'Chrome Plating — כרום דקורטיבי',en:'Decorative Chrome Plating',tab:'glossary',def:'ניקל 20-40μm + כרום 0.25μm — מראה מבריק. ברזים, גלגלי רכב, אביזרים.'},
  {icon:'🎨',cat:'ציפויים',he:'Thermal Spray — ריסוס תרמי',en:'Thermal Spray Coating Overview',tab:'glossary',def:'משפחת ציפויים: Plasma, HVOF, Arc, Flame. עובי 0.1-2mm, כל חומר על כל מצע.'},
  {icon:'🧪',cat:'קורוזיה',he:'Corrosion Rate — קצב קורוזיה',en:'Corrosion Rate mm/year mpy',tab:'glossary',def:'מ"מ/שנה (מטרי) או mpy (אינצ`י). <0.05 מצוין, 0.05-0.5 טוב, >1.0 לא מקובל.'},
  {icon:'🧪',cat:'קורוזיה',he:'Cathodic Protection — הגנה קתודית',en:'Cathodic Protection CP',abbr:'CP',tab:'glossary',def:'שתי שיטות: SACP (אנודות מקריבות Zn/Mg/Al) או ICCP (זרם מוטבע). מגנה צנרת ומבנים.'},
  {icon:'⌖',cat:'GD&T',he:'GD&T Symbols Chart',en:'GD&T 12 Symbols Reference (ASME Y14.5-2018)',tab:'glossary',def:'12 סמלים לפי ASME Y14.5-2018: 4 צורה (⏤⏥○⌭), 3 כיוון (∥⊥∠), 1 מיקום (⌖), 2 פרופיל (⌒⌓), 2 זריקה (↗⌰). ריכוזיות (◎) וסימטריה (⌯) הוסרו ב-2018 וקיימות ב-ISO 1101.'},
  {icon:'⌖',cat:'GD&T',he:'Composite FCF',en:'Composite Feature Control Frame',tab:'glossary',def:'שתי שורות FCF: עליונה = מיקום Pattern מול Datums, תחתונה = יחס בין חורים בלבד.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'Powder Metallurgy — מתכת אבקה',en:'Powder Metallurgy PM Sintering',abbr:'PM',tab:'glossary',def:'אבקת מתכת נלחצת בתבנית + Sinter. Near Net Shape, צפיפות 85-95%. גלגלי שיניים, בושים, פילטרים.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'Electroforming — אלקטרופורמינג',en:'Electroforming',tab:'glossary',def:'בניית חלק מתכתי שלם בציפוי על מנדרל ← הסרת המנדרל. ללא כלים! Ni, Cu.'},
  {icon:'🔧',cat:'הרכבה',he:'Bolt Circle — מעגל ברגים',en:'Bolt Circle Diameter BCD PCD',abbr:'BCD/PCD',tab:'glossary',def:'מעגל דמיוני שעליו מרוכזים חורי הברגים. BCD + מספר חורים = ייעוד אחד (ברגי גלגל: 5×114.3).'},
  {icon:'🔧',cat:'הרכבה',he:'Interference Fit Assembly',en:'Press Fit Shrink Fit Assembly',tab:'glossary',def:'חפיפה מוגדרת: H7/p6 (קל), H7/s6 (כבד). הרכבה: פרס, חימום בית, קירור ציר.'},
  {icon:'🔍',cat:'בדיקות',he:'Hydrostatic Test',en:'Hydrostatic Pressure Test',tab:'glossary',def:'בדיקת לחץ במים: 1.5× Design (ASME B31.3). הבטוחה ביותר — נוזל לא דחיס = אין פיצוץ.'},
  {icon:'🔍',cat:'בדיקות',he:'Radiographic Testing',en:'Radiographic Testing X-Ray RT',abbr:'RT',tab:'glossary',def:'צילום רנטגן/גמא של ריתוכים — רואים נקבוביות, כלאים, חוסר היתוך. ASME V Art.2.'},
  {icon:'💨',cat:'פניאומטיקה',he:'Air Motor — מנוע אוויר',en:'Pneumatic Air Motor',tab:'glossary',def:'מנוע מונע אוויר דחוס: Vane (הנפוץ) או Piston. מנוע-אוויר חסין פיצוץ, קל, מהירות גבוהה.'},
  {icon:'⚙️',cat:'DFM',he:'Design for CNC — תכן ל-CNC',en:'Design for CNC Machining Rules',tab:'glossary',def:'כללים: R פינה ≥ כלי, L/D חור ≤ 5, עובי דופן ≥ 1mm, Draft 0° (יתרון!), מינימום Setups.'},
  {icon:'📋',cat:'תקנים',he:'NACE MR0175 — נפט חמוץ',en:'NACE MR0175 Sour Service',tab:'glossary',def:'חומרים ל-H₂S (Sour Gas): HRC ≤ 22 לפלדה פחמנית! אל-חלד: Duplex, 316L. מגביל קשיות.'},
  {icon:'📋',cat:'תקנים',he:'PED — ציוד לחץ אירופי',en:'Pressure Equipment Directive 2014/68/EU',abbr:'PED',tab:'glossary',def:'הדירקטיבה האירופית לציוד לחץ: סיווג I-IV לפי PS×V, חומרים, ותהליכים מאושרים. CE Mark.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Straightening — יישור',en:'Shaft Straightening Press',tab:'glossary',def:'יישור ציר עקום בפרס: DTI → לחץ → חזרה אלסטית → חזרה. TIR מטרה × 3 = Over-Press.'},
  {icon:'🔥',cat:'טיפולי חום',he:'Stress Relief — הפגת מתחים',en:'Thermal Stress Relief Vibratory',tab:'glossary',def:'חימום 550-650°C/1-2h (פלדה) להורדת מאמצים פנימיים. גם: VSR (ויברציה — ללא תנור).'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'Cryogenic Deflash',en:'Cryogenic Deflashing',tab:'glossary',def:'הקפאת גומי/פלסטיק ב-LN₂ + ירי כדורים — מסיר Flash/Burr ללא פגיעה בחלק.'},
  {icon:'🧱',cat:'חומרים',he:'Superalloy',en:'Superalloy Nickel Cobalt Iron Base',tab:'glossary',def:'סגסוגות-על לטמפרטורות מעל 600°C: Ni-Base (718, 625, Waspaloy), Co-Base (Stellite), Fe-Base (A286).'},
  {icon:'💰',cat:'תמחיר',he:'Lean Manufacturing',en:'Lean Manufacturing Waste Elimination',tab:'glossary',def:'ייצור רזה: 8 בזבוזים (DOWNTIME). 5S, Kanban, Value Stream Map, SMED. Toyota.'},
  {icon:'💰',cat:'תמחיר',he:'5S — סדר במפעל',en:'5S Workplace Organization',abbr:'5S',tab:'glossary',def:'Sort, Set, Shine, Standardize, Sustain. הבסיס לכל Lean. אם הרצפה מבולגנת — שום שיטה לא תעבוד.'},
  {icon:'💰',cat:'תמחיר',he:'SMED — החלפה מהירה',en:'Single Minute Exchange of Die',abbr:'SMED',tab:'glossary',def:'מטרה: Setup בפחות מ-10 דקות! הפרדת Internal (מכונה עומדת) מ-External (מכונה רצה).'},
  {icon:'🔩',cat:'הברגות',he:'NPTF Dryseal',en:'National Pipe Taper Fuel',abbr:'NPTF',tab:'glossary',def:'NPT משופר — אוטם מתכת-מתכת ללא טפלון. לדלק, חמצן, גזים. ANSI B1.20.3.'},
  {icon:'🔩',cat:'הברגות',he:'BSPT — הברגה בריטית חרוטית',en:'British Standard Pipe Taper',abbr:'BSPT/Rp',tab:'glossary',def:'הגרסה החרוטית של BSP: 1:16 ב-55°. אוטמת בחוט. הנפוצה בישראל לצנרת!'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'Ultrasonic Cleaning',en:'Ultrasonic Cleaning',tab:'glossary',def:'ניקוי בגלים 20-40kHz: בועות ואקום מתפוצצות על פני השטח ומסירות לכלוך. חלקי דיוק, רפואי.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'Deburring — הסרת גרדים',en:'Deburring Methods',tab:'glossary',def:'הסרת Burr: ידני (סכין/מברשת), Tumbling (שפשוף בגליל), Thermal (TEM), Electrochemical (ECM).'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Balancing — איזון דינמי',en:'Dynamic Balancing Rotor',tab:'glossary',def:'הוספת/הסרת משקל לביטול רטט סיבובי. G2.5 (ISO 1940) = כללי. G1 = דיוק.'},
  {icon:'🎨',cat:'ציפויים',he:'Electrolytic Polishing',en:'Electropolishing',abbr:'EP',tab:'glossary',def:'ליטוש אלקטרוכימי: מסיר 5-25μm מהפסגות בנירוסטה. Ra↓50%, מבריק, פסיבציה מובנית.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Abrasive Flow Machining',en:'Abrasive Flow Machining AFM',abbr:'AFM',tab:'glossary',def:'דבק אברזיבי נדחף דרך תעלות פנימיות — מלטש/מסיר Burr במקומות שאי אפשר להגיע. AM!'},
  {icon:'🎨',cat:'ציפויים',he:'Chemical Vapor Deposition',en:'Chemical Vapor Deposition CVD',abbr:'CVD',tab:'glossary',def:'ציפוי מגזים ב-800-1050°C: TiC, TiCN, Al₂O₃ רב-שכבתי. על Inserts קרביד. עבה מ-PVD.'},
  {icon:'🎨',cat:'ציפויים',he:'PVD — ציפוי פיזי',en:'Physical Vapor Deposition PVD',abbr:'PVD',tab:'glossary',def:'ציפוי בואקום 200-500°C: TiN, TiAlN, AlCrN, DLC. 2-5μm. על End Mills, Inserts, רפואי.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Surface Grinder',en:'Surface Grinding Machine',tab:'glossary',def:'שחיקת משטחים שטוחים — Ra 0.1-0.8, שטחיות 0.005mm. אחרי הקשיה. גלגל Al₂O₃ או CBN.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Cylindrical Grinder',en:'Cylindrical Grinding OD ID',tab:'glossary',def:'שחיקת צירים (OD) וחורים (ID) — IT5-IT6, Ra 0.1-0.4. Between Centers או Chucking.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Hobbing — חיתוך גלגלי שיניים',en:'Gear Hobbing',tab:'glossary',def:'Hob (כלי סליל) מסתובב מסונכרן עם הגלגל — חותך שיניים אבולוונט. תהליך הייצור העיקרי לגלגלי שיניים.'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Gear Grinding',en:'Gear Profile Grinding Generating',tab:'glossary',def:'שחיקת שיניים אחרי הקשיה — DIN 3-5 (מדויק ביותר). Profile (צורה) או Generating (מתגלגל).'},
  {icon:'⚙️',cat:'עיבוד מכני',he:'Centerless Grinding',en:'Centerless Grinding Thrufeed Infeed',tab:'glossary',def:'שחיקת צירים ללא מרכזים — Thrufeed (עובר ברציפות) או Infeed (עומד). סדרות!'},
  {icon:'✂️',cat:'כלי חיתוך',he:'Reamer — מרחיב',en:'Reaming Precision Hole Finishing',tab:'glossary',def:'כלי רב-שיניים להגדלת ודיוק חור קדוח: H7 בקלות. Stock: 0.1-0.3mm. HSS/קרביד.'},
  {icon:'✂️',cat:'כלי חיתוך',he:'Broach — משיכן',en:'Broaching Internal External',tab:'glossary',def:'כלי רב-שיניים במשיכה/דחיפה אחת: חריץ מפתח, Spline, משושה פנימי. שניות!'},
  {icon:'✂️',cat:'כלי חיתוך',he:'Countersink Tool',en:'Countersink Deburring Tool',abbr:'CSK',tab:'glossary',def:'כלי חרוטי 60/82/90/120° ליצירת שקע לבורג שקוע או הסרת Burr. Single/3-Flute.'},
  {icon:'⚙️',cat:'CNC',he:'Live Tooling — כלים מונעים',en:'Live Tooling CNC Lathe',tab:'glossary',def:'כלים מסתובבים על מחרטת CNC: כרסום, קידוח לרוחב, הברגה — ללא העברה למרכז עיבוד!'},
  {icon:'⚙️',cat:'CNC',he:'Post Processor',en:'CNC Post Processor CAM',tab:'glossary',def:'מתרגם נתיבי CAM לשפת הבקר (Fanuc/Siemens/Heidenhain). כל מכונה = Post שונה!'},
  {icon:'⚙️',cat:'CNC',he:'Fixture Design — תכנון מתקן',en:'CNC Fixture Jig Design Principles',tab:'glossary',def:'3-2-1 Principle: 3 נקודות (מישור) + 2 (קו) + 1 (נקודה) = 6 DOF. Clamp, לא מעוות!'},
  {icon:'⚙️',cat:'CNC',he:'Workholding — אחיזת חלקים',en:'Workholding Chuck Vise Collet',tab:'glossary',def:'צ`אק (3/4 לסתות), מלחציים (Kurt), קולט (ER/5C), ואקום, מגנט, Fixture ייעודי.'},
  {icon:'⚙️',cat:'CNC',he:'Simulation — סימולציית CNC',en:'CNC Machining Simulation Verification',tab:'glossary',def:'Vericut / CAM Simulation: מריץ את התוכנית וירטואלית — מגלה התנגשויות לפני שהמכונה נהרסת!'},
  {icon:'⚙️',cat:'CNC',he:'Probing Cycle — מחזור מדידה',en:'In-Process Probing Measurement',tab:'glossary',def:'גשש על הספינדל מודד את החלק בין פעולות: WCS עדכון, בדיקת מידות, Adaptive Machining.'},
  {icon:'🔍',cat:'בדיקה ואיכות',he:'Gauge R&R Study',en:'Gauge Repeatability Reproducibility Study',abbr:'GRR',tab:'glossary',def:'מחקר MSA: 10 חלקים × 3 בודקים × 3 חזרות. %GRR<10% מצוין, >30% לא מקובל.'},
  {icon:'📊',cat:'SPC/איכות',he:'DOE — תכנון ניסויים',en:'Design of Experiments',abbr:'DOE',tab:'glossary',def:'שיטה סטטיסטית לבדיקת השפעת מספר גורמים בו-זמנית: Full Factorial, Fractional, Taguchi.'},
  {icon:'🔩',cat:'חיבורים',he:'Spline — Involute Spline',en:'Involute Spline DIN 5480',tab:'glossary',def:'שיניים אבולוונט על ציר — מעביר מומנט גבוה עם מרכוז מצוין. DIN 5480, SAE.'},
  {icon:'⚙️',cat:'טריבולוגיה',he:'Tribology — טריבולוגיה מושגים',en:'Tribology Wear Mechanisms',tab:'glossary',def:'מנגנוני שחיקה: Adhesive (Galling), Abrasive (שפשוף), Fatigue (Pitting), Corrosive (שילוב).'},
  {icon:'⚙️',cat:'DFM',he:'Near Net Shape',en:'Near Net Shape Manufacturing',abbr:'NNS',tab:'glossary',def:'תהליך המייצר צורה קרובה לגמר: BTF 1.1-2. Investment Cast, MIM, PM, Precision Forge, AM.'},
  {icon:'🔨',cat:'חישול',he:'Precision Forging — חישול מדויק',en:'Precision / Net Shape Forging',tab:'glossary',def:'חישול בסובלנות ±0.1-0.5mm — כמעט ללא עיבוד שבבי. Flashless, Near Net Shape.'},
  {icon:'🏭',cat:'יציקה',he:'Permanent Mold — יציקת תבנית קבועה',en:'Permanent Mold Gravity Casting',tab:'glossary',def:'יציקה לתבנית מתכת בכוח כובד — דיוק ואיכות בין חול ל-Die Casting. Al/Cu.'},
  {icon:'🏭',cat:'תהליכי ייצור',he:'Vibratory Finishing — גימור ויברציה',en:'Vibratory Tumbling Mass Finishing',tab:'glossary',def:'חלקים + Media אברזיבי בגליל רוטט/מרטט — הסרת Burr, חלקון, ניקוי. סדרות!'},
  {icon:'⚡',cat:'ריתוך',he:'Vacuum Brazing — הלחמה בואקום',en:'Vacuum Brazing Furnace',tab:'glossary',def:'הלחמה קשה בתנור ואקום: חומר מילוי נמס ונכנס בנימיות ללא Flux. מצוין לנירוסטה, Ti, סופר-אלוי.'},
  {icon:'⚡',cat:'אלקטרומכני',he:'LVDT — חיישן תזוזה',en:'Linear Variable Differential Transformer',abbr:'LVDT',tab:'glossary',def:'חיישן אנלוגי למדידת תזוזה ליניארית ±0.1μm. ללא חיכוך, ללא בלאי, אינסופי!'},
  {icon:'📏',cat:'כלי מדידה',he:'Tribometer — מד חיכוך',en:'Tribometer Pin-on-Disc',tab:'glossary',def:'מכשיר למדידת מקדם חיכוך ושחיקה: Pin-on-Disc, Ball-on-Flat, Block-on-Ring. ASTM G99.'}
];;

document.getElementById('gsearch').addEventListener('input',function(){
  const q=this.value.trim().toLowerCase();
  const ov=document.getElementById('soverlay');
  if(!q){ov.classList.remove('active');return;}
  ov.classList.add('active');
  const results=[];

  // חומרים — שם, קבוצה, תיאור מלא, נכסים
  MATS.filter(m=>{
    const full=(m.name+' '+m.group+' '+m.det+' '+Object.values(m.props).join(' ')).toLowerCase();
    return full.includes(q);
  }).slice(0,12).forEach(m=>results.push({
    icon:'🧱',cat:'חומרים — '+m.group,
    he:m.name,en:m.group,
    def:Object.entries(m.props).slice(0,4).map(([k,v])=>k+': '+v).join(' · '),
    tab:'materials',
    matId:m.id
  }));

  // GD&T — סמל, שם, פירוש מלא
  GDT_DATA.filter(s=>{
    const full=(s.sym+' '+s.name+' '+s.en+' '+s.detail).toLowerCase();
    return full.includes(q);
  }).slice(0,6).forEach(s=>results.push({
    icon:'⌖',cat:'GD&T',
    he:s.sym+' — '+s.name,en:s.en,
    def:s.detail.split('\n')[0].replace(/<[^>]+>/g,''),
    tab:'gdt'
  }));

  // מילון — כל השדות
  GLOSSARY.filter(t=>{
    const full=(t.he+' '+escH(t.en)+' '+(t.abbr||'')+' '+t.def+' '+t.cat).toLowerCase();
    return full.includes(q);
  }).slice(0,10).forEach(t=>results.push({
    icon:'📖',cat:'מילון — '+t.cat,
    he:t.he+(t.abbr?' ('+t.abbr+')':''),en:t.en,
    def:t.def,tab:'glossary'
  }));

  // אינדקס סטטי — כל שאר הלשוניות
  STATIC_INDEX.filter(item=>{
    const full=(item.he+' '+item.en+' '+item.def+' '+item.cat).toLowerCase();
    return full.includes(q);
  }).slice(0,20).forEach(item=>results.push(item));

  if(!results.length){
    ov.innerHTML='<div style="color:var(--muted);text-align:center;padding:40px;font-size:15px">לא נמצאו תוצאות עבור "<b style=\'color:var(--text)\'">'+this.value+'</b>"<br><span style=\'font-size:12px\'>נסה מונח אחר או עיין ישירות בלשוניות</span></div>';
    return;
  }

  ov.innerHTML='<div style="margin-bottom:12px;font-size:12px;color:var(--muted)">נמצאו '+results.length+' תוצאות עבור "<b style=\'color:var(--text)\'">'+this.value+'</b>" — לחץ על תוצאה לניווט</div>'+
    '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px">'+
    results.map(r=>`<div class="sri" style="cursor:${r.tab?'pointer':'default'}" onclick="navigateToResult('${r.tab||"home"}','${r.sub||""}','${r.matId||(r.tab==='glossary'?encodeURIComponent(r.he):'')}')">
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px">
        <span style="font-size:15px">${r.icon}</span>
        <span style="font-size:10px;color:var(--blue)">${r.cat}</span>${r.sub?`<span style="font-size:9px;color:var(--muted);margin-right:4px"> › ${r.sub}</span>`:''}
      </div>
      <div class="sri-he">${r.he}</div>
      <div class="sri-en">${r.en}</div>
      <div class="sri-def">${r.def}</div>${r.matId?'<div style="font-size:10px;color:var(--green);margin-top:4px">→ לחץ לפרטים מלאים</div>':''}
    </div>`).join('')+'</div>';
});

document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.getElementById('soverlay').classList.remove('active');document.getElementById('gsearch').value='';}});

function initGDT(){

  const g=document.getElementById('gdt-grid');
  const co=['צורה','כיוון','מיקום','פרופיל','זריקה','הוסר'];
  const cl={'צורה':'צורה — Form (ללא Datum)','כיוון':'כיוון — Orientation (Datum חובה)','מיקום':'מיקום — Location (Datum חובה)','פרופיל':'פרופיל — Profile','זריקה':'זריקה — Runout (Datum חובה)','הוסר':'הוסרו ב-ASME Y14.5-2018 — לשרטוטים ישנים ול-ISO 1101'};
  let activeId=null;
  co.forEach(cat=>{
    const items=GDT_DATA.filter(s=>s.cat===cat);if(!items.length)return;
    const h=document.createElement('div');h.className='gdt-cat-hdr';h.textContent=cl[cat];g.appendChild(h);
    const row=document.createElement('div');row.className='gdt-row';
    items.forEach(s=>{
      const d=document.createElement('div');d.className='sym-card';
      d.setAttribute('data-id',s.en);
      d.innerHTML=`<div class="sym-icon">${s.sym}</div><div class="sym-name">${s.name}</div><div class="sym-en">${s.en}</div>`;
      d.onclick=()=>{
        const wasThis=(activeId===s.en);
        // Remove existing inline panel
        const existing=g.querySelector('.gdt-inline-det');
        if(existing)existing.remove();
        document.querySelectorAll('.sym-card').forEach(x=>x.classList.remove('sel'));
        if(wasThis){activeId=null;return;}
        activeId=s.en;
        d.classList.add('sel');
        const animHtml=gdtAnimSVG(s.anim)?`<div class="gdt-anim">${gdtAnimSVG(s.anim)}</div>`:'';
        const panel=document.createElement('div');
        panel.className='gdt-inline-det';
        panel.style.cssText='width:100%;background:var(--surface);border:1px solid var(--blue);border-radius:10px;padding:16px;margin:6px 0 10px;animation:fadeIn .2s ease;box-sizing:border-box';
        panel.innerHTML=animHtml+`<div style="font-size:15px;font-weight:800;color:var(--blue);margin-bottom:10px">${s.sym} — ${s.name} <span style="font-size:12px;color:var(--muted);font-weight:400">${s.en}</span></div><div style="font-size:12px;line-height:2;color:var(--muted)">${s.detail.replace(/\n/g,'<br>')}</div>`;
        // Insert after the row containing the clicked card
        row.insertAdjacentElement('afterend',panel);
        panel.scrollIntoView({behavior:'smooth',block:'nearest'});
      };
      row.appendChild(d);
    });g.appendChild(row);
  });
  // Hide old static det
  const det=document.getElementById('gdt-det');if(det)det.style.display='none';

}

function initMaterials(){

  const catBar=document.getElementById('mat-cats');
  const matCats=['הכל','פלדת פחמן','פלדת סגסוגת','פלדת כלים','פלדת מבנה','נירוסטה אוסטניטית','נירוסטה מרטנסיטית','נירוסטה PH','נירוסטה דופלקס','נירוסטה פריטי','ניקל וסגסוגות','טיטניום','אלומיניום','אלומיניום יציקה','נחושת ופליז','ברונזה','ברזל יציקה','ברזל כדורי (SG)','מגנזיום','מתכות מיוחדות','סגסוגות קובלט','אלסטומרים','ייצור תוסף (AM)','פולימרים','קרמיקה וקרביד','חומרים מורכבים'];
  const catMap={
  'פלדת פחמן':['1018','1020','1040','1045','1060','1080','1095','1144','12l14','1010','1050','1215','music_wire','wcb','lcc'],
  'פלדת סגסוגת':['4130','4140','4340','8620','9310','4150','6150','300m','4330v','4620','4142','16mncr5','20mncr5','18crnimo76','31crmov9','nitralloy135m','d6ac','ncd16_35','cdv6_15','cdv13_32','wc6'],
  'פלדת כלים':['o1','a2','d2','h13','m2','p20','maraging300','s7tool','steel52100','steel5160','aermet100','hy80','h11','m42','cpm_s30v','w1','t15','cpm10v','h21','maraging250','maraging350','d3','a7','s1','m7','cpm3v','asp2023','asp2030','stavax_esr','m50','steel_12738','steel_12312','steel_12767'],
  'פלדת מבנה':['a36','s355','s275','s420','s690','api5l_x65','a516_70','a387_gr22','hardox400','a572_50','a514','armox500t','hadfield','rha','hardox500'],
  'נירוסטה אוסטניטית':['302','201','301','303','304','304h','309','310','316','316ti','317l','321','347','ss254smo','nitronic60','nitronic50','ss316lvm','cf8m','al6xn'],
  'נירוסטה מרטנסיטית':['410','431','416','420','440a','440c','ss14418','ca6nm','aisi422','aisi403','aisi440b','aisi414'],
  'נירוסטה PH':['174ph','155ph','138ph','ph157mo','a286','ph177','custom465','custom455','custom450'],
  'נירוסטה דופלקס':['2205','2507','904l','duplex2304','zeron100','cd3mn','ldx2101','f255','uns_s32950'],
  'נירוסטה פריטי':['aisi430','aisi409','aisi434','aisi439','aisi444','aisi446','aisi405','aisi441','aisi442','aisi445'],
  'ניקל וסגסוגות':['monelk500','inconel625','inconel718','hast','monel','waspaloy','haynes282','hastelloyX','invar36','kovar','nitinol','elgiloy','stellite6','inconel600','rene41','hastb3','nickel200','incoloy800','incoloy825','hastelloyC22','inconelX750','haynes230','nimonic80a','incoloy909','inconel617','alloy20','alloy42','inconel601','inconel713c','monel_r405','inconel725','marm247'],
  'טיטניום':['ti1','ti2','ti64','ti64eli','ti325','ti5553','ti15v3cr','ti6242','ti10_2_3','ticp4','tigr7','tigr12','ti67nb','ti6246','tibetac','ti811','ti662','tial4822','ti_gr6','ti17'],
  'אלומיניום':['al1100','al1050','al1350','al2011','al2014','al2017','al2024','al2025','al2195','al2219','al2618','al3003','al3004','al3105','al4043','al4047','al5005','al5052','al5083','al5086','al5182','al5657','al5754','al6005','al6013','al6061','al6063','al6082','al6101','al7050','al7068','al7075','al7085','al7150','al7175','al8090','alclad2024','scalmalloy','al5356','al5454','al5456','al6060','al6262','al6351','al7005','al7010','al7020','al7049','al7055','al7449','al2055','al2060','al2099','al2196','al1060','al1145','al1200','al3005','al3104','al4032','al4004','al5251','al5059','al6009','al6111','al6016','al7003','al8006','al8079','al7475','al2124','al2050','al2519','al7022'],
  'אלומיניום יציקה':['acast380','acast356','acast319','acast413','acast201','acast242','acast390','acast360','mic6','acast357','acast206','acast355','acast535'],
  'נחושת ופליז':['c110','c220','c260','c280','c360','c464','glidcop','berylco25','c101','c706','c353','cuzn39pb3','cucrzr','c102','c145','c377','c715','c752','c17510','c836','c18000','c17500','c69300','c17300'],
  'ברונזה':['c510','c521','c614','c630','c655','c932','c954','c863','c544','c955','c958','toughmet3','c90500','c93700'],
  'ברזל יציקה':['gci','dci','wci','malleable_ci','adi','cgi','ni_resist','ni_hard','a48_class20','a48_class30','a48_class40','a48_class50'],
  'ברזל כדורי (SG)':['sgi_60_40_18','sgi_80_55_06','sgi_100_70_03','sgi_65_45_12','sgi_120_90_02','simo_di','sgi_70_50_05'],
  'מגנזיום':['az31','az91','az61','az80','zk60','we43','am60','ez33','elektron21','ze41'],
  'מתכות מיוחדות':['molybdenum','tantalum','za8','babbitt','tungsten','zirconium','beryllium','l605','niobium','zamak3','zamak5','wha','cuw','hiperco50','mumetal','ni48','pureiron','elecsteel','ndfeb_n42','smco_2_17','alnico5','tzm','c103','germanium','znse','si_ir','zns','caf2','za27','ta10w','rhenium'],
  'סגסוגות קובלט':['stellite21','mp35n','haynes188','t800','stellite12','stellite1','cocrmo_f75'],
  'אלסטומרים':['nbr','epdm','fkm','silicone','hnbr','ffkm','cr','fvmq','fepm','iir','acm','aem','csm','pu_cast','nr','eco','sbr'],
  'ייצור תוסף (AM)':['am_ti64','am_316l','am_inconel718','am_maraging300','am_alsi10mg','am_174ph','am_in625','am_cucrzr','am_cocr_mp1'],
  'פולימרים':['peek','pom','pa6','ptfe','pc','abs','uhmwpe','pvdf','pei','psu','pmma','hdpe','pp','torlon','pps','vespel','tpu','lcp','pvc_ind','pa66','pa12','pbt','peek_cf30','pekk','ppsu','pfa','fep','pctfe','etfe','pet','pa46','ppa','pa6_cast','ptfe_gf25','ptfe_bronze','peek_gf30','ptfe_carbon','pbi','pa66_gf30','pps_gf40','nylatron_gsm','peek_hpv','delrin_af','cpvc','noryl','ectfe','pes','pei_gf30','santoprene'],
  'קרמיקה וקרביד':['wc_co','sic','alumina','si3n4','zro2','pcd','pcbn','b4c','macor','sapphire','aln','hbn','fusedsilica','borosilicate','cermet','edm3_graphite','zerodur','spinel','alon'],
  'חומרים מורכבים':['cfrp-ud','cfrp-qi','gfrp-ud','gfrp-woven','aramid','ccarbon','honeycomb-al','honeycomb-nomex','mmc-alsic','basalt','cmc','kevlar_km2','g10fr4','phenolic','dyneema_hb','quartz_ce','rohacell_pmi','silica_phenolic','g11'],
};
  let matActiveCat='הכל';
  catCats=catBar;
  matCats.forEach(c=>{
    const ch=document.createElement('div');ch.className='cat-chip'+(c==='הכל'?' active':'');ch.textContent=c;
    ch.onclick=()=>{matActiveCat=c;document.querySelectorAll('#mat-cats .cat-chip').forEach(x=>x.classList.remove('active'));ch.classList.add('active');buildMats();};
    catBar.appendChild(ch);
  });
  const g=document.getElementById('mat-grid');
  
const MAKERS_URL={
  'ArcelorMittal':'https://www.arcelormittal.com',
  'SSAB':'https://www.ssab.com',
  'Nucor':'https://www.nucor.com',
  'CMC Steel':'https://www.cmc.com',
  'Riva Group':'https://www.rivagroup.com',
  'Dillinger':'https://www.dillinger.de',
  'Industeel':'https://www.industeel.info',
  'Nippon Steel':'https://www.nipponsteel.com',
  'POSCO':'https://www.posco.co.kr',
  'JFE Steel':'https://www.jfe-steel.co.jp',
  'ThyssenKrupp':'https://www.thyssenkrupp-steel.com',
  'Celsa':'https://www.gcelsa.com',
  'TimkenSteel':'https://www.timkensteel.com',
  'Ovako':'https://www.ovako.com',
  'Schmolz':'https://www.swiss-steel-group.com',
  'Böhler':'https://www.bohler.at',
  'Uddeholm':'https://www.uddeholm.com',
  'Hitachi':'https://www.hitachi-metals.co.jp',
  'Villares':'https://www.villares.com.br',
  'Carpenter':'https://www.cartech.com',
  'Carpenter Technology':'https://www.cartech.com',
  'Universal Stainless':'https://www.univstainless.com',
  'Outokumpu':'https://www.outokumpu.com',
  'Acerinox':'https://www.acerinox.com',
  'Aperam':'https://www.aperam.com',
  'Avesta Sheffield':'https://www.outokumpu.com',
  'AK Steel':'https://www.aksteel.com',
  'ATI':'https://www.atimetals.com',
  'Special Metals':'https://www.specialmetals.com',
  'Haynes International':'https://www.haynesintl.com',
  'Haynes Int.':'https://www.haynesintl.com',
  'VDM':'https://www.vdm-metals.com',
  'VDM Metals':'https://www.vdm-metals.com',
  'Allegheny':'https://www.atimetals.com',
  'Sandvik':'https://www.sandvik.com',
  'Precision Castparts':'https://www.precast.com',
  'TIMET':'https://www.timet.com',
  'VSMPO-AVISMA':'https://www.vsmpo-avisma.ru',
  'VSMPO':'https://www.vsmpo-avisma.ru',
  'Kobe Steel':'https://www.kobelco.co.jp',
  'Alcoa':'https://www.alcoa.com',
  'Novelis':'https://www.novelis.com',
  'Constellium':'https://www.constellium.com',
  'Aleris':'https://www.aleris.com',
  'Hydro':'https://www.hydro.com',
  'UACJ':'https://www.uacj.co.jp',
  'Norsk':'https://www.hydro.com',
  'Aurubis':'https://www.aurubis.com',
  'Wieland':'https://www.wieland.com',
  'Olin Brass':'https://www.olinbrass.com',
  'Olin':'https://www.olinbrass.com',
  'Mueller Industries':'https://www.muellerindustries.com',
  'Mueller':'https://www.muellerindustries.com',
  'Diehl':'https://www.diehl.com',
  'KME':'https://www.kme.com',
  'Lebronze':'https://www.lebronze.com',
  'National Bronze':'https://www.nationalbronze.com',
  'Bunting':'https://www.buntingmagnetics.com',
  'Atlas Bronze':'https://www.atlasbronze.com',
  'Concast Metal':'https://www.concastmetal.com',
  'Columbia Metals':'https://www.columbiametals.co.uk',
  'Materion':'https://www.materion.com',
  'Georg Fischer':'https://www.georgfischer.com',
  'Waupaca Foundry':'https://www.waupacafoundry.com',
  'American Cast Iron':'https://www.acipco.com',
  'Grede':'https://www.grede.com',
  'Tenaris':'https://www.tenaris.com',
  'Vallourec':'https://www.vallourec.com',
  'EVRAZ':'https://www.evraz.com',
  'Magnesium Elektron':'https://www.magnesium-elektron.com',
  'Dead Sea Magnesium':'https://www.dsmag.co.il',
  'Meridian':'https://www.meridian-mag.com',
  'Hobart':'https://www.hobartbrothers.com',
  'Lincoln':'https://www.lincolnelectric.com',
  'ESAB':'https://www.esab.com',
  'Kennametal':'https://www.kennametal.com',
  'Ceratizit':'https://www.ceratizit.com',
  'Sandvik Coromant':'https://www.sandvik.coromant.com',
  'H.C. Starck':'https://www.hcstarck.com',
  'Plansee':'https://www.plansee.com',
  'Climax Molybdenum':'https://www.climaxmolybdenum.com',
  'Fort Wayne Metals':'https://www.fwmetals.com',
  'Nitinol Devices':'https://www.nitinol.com',
  'NDC':'https://www.nitinol.com',
  'Toray':'https://www.toray.com',
  'Hexcel':'https://www.hexcel.com',
  'Solvay':'https://www.solvay.com',
  'Solvay Cytec':'https://www.solvay.com',
  'Teijin':'https://www.teijin.com',
  'Owens Corning':'https://www.owenscorning.com',
  'Johns Manville':'https://www.jm.com',
  'AGY':'https://www.agy.com',
  'Victrex':'https://www.victrex.com',
  'Evonik':'https://www.evonik.com',
  'DuPont':'https://www.dupont.com',
  'BASF':'https://www.basf.com',
  'Lanxess':'https://www.lanxess.com',
  'DSM':'https://www.dsm.com',
  'Covestro':'https://www.covestro.com',
  'SABIC':'https://www.sabic.com',
  'LG Chem':'https://www.lgchem.com',
  'Trinseo':'https://www.trinseo.com',
  'Celanese':'https://www.celanese.com',
  'Arkema':'https://www.arkema.com',
  'AGC':'https://www.agc.com',
  'Chemours':'https://www.chemours.com',
  'Daikin':'https://www.daikin.com',
  '3M Dyneon':'https://www.3m.com',
  'Röhm':'https://www.roehm.com',
  'LyondellBasell':'https://www.lyondellbasell.com',
  'Dow':'https://www.dow.com',
  'Borealis':'https://www.borealisgroup.com',
  'Kyocera':'https://www.kyocera.com',
  'CoorsTek':'https://www.coorstek.com',
  'Saint-Gobain':'https://www.saint-gobain.com',
  'APWorks':'https://www.apworks.de',
  'Heraeus':'https://www.heraeus.com',
  'Elgiloy Specialty Metals':'https://www.elgiloy.com',
  'Southwire':'https://www.southwire.com',
  'Nexans':'https://www.nexans.com',
  'Prysmian':'https://www.prysmian.com',
  'Kamenny Vek':'https://www.kamenny-vek.com',
  'Mafic':'https://www.mafic.com',
  'SKF Steel':'https://www.ovako.com',
  'Sanyo Special Steel':'https://www.sanyo-steel.co.jp',
  'SGL Carbon':'https://www.sglcarbon.com',
  'Toyo Tanso':'https://www.toyotanso.com',
  'Mersen':'https://www.mersen.com',
  'Alcoa (קניינית)':'https://www.alcoa.com',
  'Constellium (קניינית)':'https://www.constellium.com',
  'Boostec':'https://www.boostec.com',
  'Denka':'https://www.denka.co.jp',
  'NGK Metals':'https://www.ngkmetals.com',
  'IBC Advanced Alloys':'https://www.ibcadvancedalloys.com',
  'Intermet':'https://www.intermet.com',
  'Nemak':'https://www.nemak.com',
  'Martinrea Honsel':'https://www.martinrea.com',
  'Shiloh Industries':'https://www.shiloh.com',
  'Ryobi':'https://www.ryobidie.com',
  'Eastern Alloys':'https://www.eazl.com',
  'Waupaca':'https://www.waupacafoundry.com',
  'Quadrant':'https://www.quadrantplastics.com',
  'RTP Company':'https://www.rtpcompany.com',
  'Vitro':'https://www.vitro.com',
  'PPG Fiber Glass':'https://www.ppg.com',
  'Euro Composites':'https://www.euro-composites.com',
  'Plascore':'https://www.plascore.com',
  'Alucoil':'https://www.alucoil.com',
  'Cabot':'https://www.cabotcorp.com',
  'Schmolz+Bickenbach':'https://www.swiss-steel-group.com',
  'Diehl':'https://www.diehl.com',
  'Harris Products':'https://www.harrisproductsgroup.com',
  'Lucas-Milhaupt':'https://www.lucasmilhaupt.com',
  'Babbitt Metal':'https://www.babbittmetal.com',
  'Glyco':'https://www.glyco.de',
  'Federal-Mogul':'https://www.tenneco.com',
  'National Starch':'https://www.ashland.com',
  'Valbruna':'https://www.valbruna.com',
  'Kaiser':'https://www.kaiseraluminum.com',
  'Kaiser Aluminum':'https://www.kaiseraluminum.com'
};

function makerLink(name){
  const n=name.trim();
  const url=MAKERS_URL[n];
  if(url)return '<a href="'+url+'" target="_blank" rel="noopener" style="color:var(--blue);text-decoration:none;border-bottom:1px solid var(--blue);padding-bottom:1px;white-space:nowrap" title="'+n+'">'+n+'</a>';
  return '<span style="white-space:nowrap">'+n+'</span>';
}

window.filterAlFam=function(fam,btn){
  document.querySelectorAll('.al-fam-btn').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  window._alFamFilter=fam;
  buildMats();
}

function buildMats(){
    g.innerHTML='';
    const bar=document.getElementById('al-fam-bar');
    const isAl=matActiveCat==='אלומיניום';
    if(bar)bar.style.display=isAl?'flex':'none';
    if(!isAl)window._alFamFilter='all';
    let show=matActiveCat==='הכל'?MATS:MATS.filter(m=>catMap[matActiveCat]&&catMap[matActiveCat].includes(m.id));
    const af=window._alFamFilter||'all';
    if(isAl&&af!=='all'){
    show=show.filter(m=>{
      const f=m.alFam||(m.id.match(/^al([1-8])/)?m.id.match(/^al([1-8])/)[1]+'xxx':(m.id==='scalmalloy'||m.id==='alclad2024'?'special':'other'));
      return f===af;
    });
  }
    let activeId=null;
    show.forEach(m=>{
      const d=document.createElement('div');d.className='mat-card';
      d.setAttribute('data-id',m.id);
      d.innerHTML=`<div style="font-size:13px;font-weight:700">${m.name}</div><div style="font-size:10px;color:${m.color};margin-top:2px">${m.group}</div><div style="font-size:10px;color:var(--muted);margin-top:3px;opacity:0.7">&#9660; לחץ לפרטים</div>`;
      d.onclick=()=>{
        // Remove any existing inline panel
        const existing=g.querySelector('.mat-inline-det');
        const wasThis=(activeId===m.id);
        if(existing)existing.remove();
        document.querySelectorAll('.mat-card').forEach(x=>{x.classList.remove('active');x.querySelector('div:last-child').innerHTML='&#9660; לחץ לפרטים';});
        if(wasThis){activeId=null;return;}
        activeId=m.id;
        d.classList.add('active');
        d.querySelector('div:last-child').innerHTML='&#9650; סגור';
        // Build inline panel
        const panel=document.createElement('div');
        panel.className='mat-inline-det';
        panel.style.cssText='grid-column:1/-1;background:var(--surface);border:1px solid var(--green);border-radius:10px;padding:16px;margin:4px 0 8px;animation:fadeIn .2s ease';
        panel.innerHTML=`
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <div style="font-size:16px;font-weight:800;color:${m.color}">${m.name}</div>
            <div style="font-size:11px;color:var(--muted);background:var(--card);padding:3px 10px;border-radius:12px">${m.group}</div>
          </div>
          <div class="prop-grid">${Object.entries(m.props).map(([k,v])=>`<div class="prop-box"><div class="prop-lbl">${k}</div><div class="prop-val">${v}</div></div>`).join('')}</div>
          ${m.mach||m.weld?`<div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px">
            ${m.mach?`<div style="background:var(--card);border:1px solid var(--border);border-radius:8px;padding:6px 12px;font-size:11px"><span style="color:var(--muted)">&#9881; עיבודיות: </span><b style="color:var(--text)">${m.mach}</b></div>`:''}
            ${m.weld?`<div style="background:var(--card);border:1px solid var(--border);border-radius:8px;padding:6px 12px;font-size:11px"><span style="color:var(--muted)">&#9889; ריתוכיות: </span><b style="color:${'מצוינת'===m.weld?'var(--green)':'טובה'===m.weld?'var(--blue)':'בינונית'===m.weld?'var(--orange)':'var(--red)'}">${m.weld}</b></div>`:''}
          </div>`:''}
          ${m.equiv?`<div style="margin:8px 0;padding:8px 12px;background:var(--card);border-radius:8px;font-size:11px"><span style="color:var(--muted);font-weight:700">&#127760; שקילות בינלאומיות: </span>${Object.entries(m.equiv).map(([k,v])=>`<span style="margin-left:10px"><b style="color:var(--blue)">${k}</b> <span style="color:var(--text)">${v}</span></span>`).join('')}</div>`:''}
          ${m.stds?`<div style="margin:4px 0;padding:8px 12px;background:var(--card);border-radius:8px;font-size:11px"><span style="color:var(--muted);font-weight:700">&#128216; תקנים: </span><span style="color:var(--text)">${m.stds}</span></div>`:''}
          ${m.forms?`<div style="margin:4px 0;padding:8px 12px;background:var(--card);border-radius:8px;font-size:11px"><span style="color:var(--muted);font-weight:700">&#128230; צורות זמינות: </span><span style="color:var(--text)">${m.forms}</span></div>`:''}
          ${m.makers?`<div style="margin:4px 0 8px;padding:8px 12px;background:var(--card);border-radius:8px;font-size:11px"><span style="color:var(--muted);font-weight:700">&#127981; יצרנים מובילים: </span>${m.makers.split(' · ').map(n=>makerLink(n)).join(' <span style="color:var(--muted)">·</span> ')}</div>`:''}
          <div style="margin-top:10px;font-size:12px;line-height:1.9;color:var(--muted);border-top:1px solid var(--border);padding-top:10px">${m.det}</div>`;
        // Insert panel after the clicked card
        d.insertAdjacentElement('afterend',panel);
        panel.scrollIntoView({behavior:'smooth',block:'nearest'});
      };
      g.appendChild(d);
    });
    // Hide old static mat-det
    const det=document.getElementById('mat-det');if(det)det.style.display='none';
  }
  buildMats();
}

(function(){
  const bar=document.getElementById('gcats');
  GCATS.forEach(c=>{
    const ch=document.createElement('div');ch.className='cat-chip'+(c==='הכל'?' active':'');ch.textContent=c;
    ch.onclick=()=>{gActiveCat=c;document.querySelectorAll('.cat-chip').forEach(x=>x.classList.remove('active'));ch.classList.add('active');filterG();};
    bar.appendChild(ch);
  });filterG();
})();
function escH(s){if(!s)return '';return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function showSingleGlossTerm(term){
  const norm = s => (s||'').trim().toLowerCase();
  const match = GLOSSARY.find(t => norm(t.he) === norm(term));
  if(!match){ return false; }
  const gcDiv = document.getElementById('gcats');
  if(gcDiv) gcDiv.style.display = 'none';
  const gs = document.getElementById('gs');
  if(gs) gs.value = term;
  const gl = document.getElementById('glist');
  const gc = document.getElementById('gcount');
  if(gc) gc.textContent = 'תוצאה עבור "' + match.he + '"';
  const expDiv = match.expand ? '<div class="gi-expand" id="gx-single" style="display:block">'+escH(match.expand)+'</div>' : '';
  gl.innerHTML = '<div class="gi" style="border-color:var(--blue)">'+
    '<div style="display:flex;justify-content:space-between;align-items:flex-start">'+
    '<div><div class="gi-he">'+escH(match.he)+'</div>'+
    '<div class="gi-en">'+match.en+(match.abbr?' · <span class="gi-abbr">'+match.abbr+'</span>':'')+'</div></div></div>'+
    '<div class="gi-def">'+escH(match.def)+'</div>'+
    expDiv+
    '<div style="margin-top:12px"><a href="#" onclick="const g=document.getElementById(\'gcats\');if(g)g.style.display=\'\';document.getElementById(\'gs\').value=\'\';filterG();return false;" style="font-size:11px;color:var(--blue);text-decoration:none">← חזרה לכל המילון</a></div>'+
    '</div>';
  return true;
}

function filterG(){
  var q=(document.getElementById('gs').value||'').toLowerCase();
  var gl=document.getElementById('glist');
  if(!gl||!GLOSSARY.length)return;
  var gcDiv=document.getElementById('gcats');
  if(gcDiv&&gcDiv.children.length<=1){
    var cats=[];
    GLOSSARY.forEach(function(e){if(cats.indexOf(e.cat)<0)cats.push(e.cat)});
    cats.sort();
    cats.forEach(function(c){
      var b=document.createElement('button');
      b.className='cat-chip';
      b.setAttribute('data-cat',c);
      b.textContent=c;
      b.onclick=function(){setGCat(this)};
      gcDiv.appendChild(b);
    });
  }
  var items=GLOSSARY;
  if(gActiveCat!=='הכל')items=items.filter(function(t){return t.cat===gActiveCat});
  if(q)items=items.filter(function(t){return t.he.toLowerCase().indexOf(q)>=0||t.en.toLowerCase().indexOf(q)>=0||(t.abbr&&t.abbr.toLowerCase().indexOf(q)>=0)||t.def.toLowerCase().indexOf(q)>=0});
  var gc=document.getElementById('gcount');
  if(gc)gc.textContent=items.length+' מתוך '+GLOSSARY.length+' מונחים';
  if(!items.length){gl.innerHTML='<div style="color:var(--muted);padding:16px">לא נמצאו מונחים</div>';return;}
  var html='';
  for(var i=0;i<items.length;i++){
    var t=items[i];
    var arrow=t.expand?'<span class="gi-arr">▼</span>':'';
    var expDiv=t.expand?'<div class="gi-expand" id="gx-'+i+'" style="display:none">'+escH(t.expand)+'</div>':'';
    html+='<div class="gi"'+(t.expand?' onclick="toggleGlossExpand('+i+',this)" style="cursor:pointer"':'')+'>'+
      '<div style="display:flex;justify-content:space-between;align-items:flex-start">'+
      '<div><div class="gi-he">'+escH(t.he)+'</div>'+
      '<div class="gi-en">'+t.en+(t.abbr?' · <span class="gi-abbr">'+t.abbr+'</span>':'')+'</div></div>'+
      arrow+'</div>'+
      '<div class="gi-def">'+escH(t.def)+'</div>'+
      expDiv+'</div>';
  }
  gl.innerHTML=html;
}
// ── BEARING CALCULATOR ──
function calcBearing(){
  const C=parseFloat(document.getElementById('br-c').value)||0;
  const Fr=parseFloat(document.getElementById('br-fr').value)||0;
  const Fa=parseFloat(document.getElementById('br-fa').value)||0;
  const e=parseFloat(document.getElementById('br-e').value)||0.3;
  const Y=parseFloat(document.getElementById('br-y').value)||1.8;
  const n=parseFloat(document.getElementById('br-n').value)||1450;
  const p=parseFloat(document.getElementById('br-type').value)||3;
  const P = Fa/Fr > e ? 0.56*Fr + Y*Fa : Fr;
  const ratio = (C*1000)/P;
  const L10rev = Math.pow(ratio, p) * 1e6;
  const L10h = L10rev / (60*n);
  const el = document.getElementById('br-result');
  if(!(P>0) || !(C>0)){ el.innerHTML = 'הזן עומס (Fr או Fa) ודירוג עומס C גדולים מ-0.'; return; }
  el.innerHTML = `עומס שקול P = <b>${P.toFixed(0)} N</b> · L10 = <b>${Math.round(L10h).toLocaleString()} שעות</b> · C/P = <b>${ratio.toFixed(2)}</b><br><small style="color:var(--muted)">L10(מיליון סיבובים) = ${(L10rev/1e6).toFixed(1)}M</small>`;
}

function decodeBearing(){
  const num = document.getElementById('br-num').value.trim().toUpperCase();
  const el = document.getElementById('br-decode');
  let type='', series='', bore='', note='';
  const match = num.match(/^([A-Z]*)(\d)(\d)(\d{2})(.*)$/);
  if(!match){el.innerHTML='<span style="color:var(--red)">פורמט לא מזוהה</span>';return;}
  const prefix=match[1], w=match[2], d=match[3], boreCode=match[4], suffix=match[5];
  const types={'6':'Deep Groove Ball','7':'Angular Contact Ball','1':'Self-Aligning Ball','2':'Spherical Roller','3':'Tapered Roller (שורה ראשונה)','N':'Cylindrical Roller NU','NU':'Cylindrical NU','NJ':'Cylindrical NJ','51':'Thrust Ball'};
  const series2={'0':'Extra Light Width','1':'Extra Light','2':'Light','3':'Medium','4':'Heavy'};
  const boreN=parseInt(boreCode);
  if(boreN<=03) bore=['10mm','12mm','15mm','17mm'][boreN]||boreCode;
  else bore=(boreN*5)+'mm';
  const fullType=prefix||w;
  const suffixMap={ZZ:'שני מגני מתכת',RS:'אטם גומי אחד','2RS':'שני אטמי גומי',C3:'לוז גדול (C3)',C4:'לוז גדול מאוד',B:'זווית קשר 40°',P5:'דיוק P5',P6:'דיוק P6'};
  const suffixDesc=Object.entries(suffixMap).filter(([k])=>suffix.includes(k)).map(([,v])=>v).join(' · ')||'Standard';
  el.innerHTML=`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
      <div><b style="color:var(--blue)">סוג:</b> ${types[fullType]||types[w]||'—'}</div>
      <div><b style="color:var(--orange)">סדרה:</b> ${series2[d]||d}</div>
      <div><b style="color:var(--green)">קוטר פנימי:</b> ${bore}</div>
      <div><b style="color:var(--purple)">תוספות:</b> ${suffixDesc}</div>
    </div>`;
}

// ── GEAR CALCULATORS ──
function calcGear(){
  const m=parseFloat(document.getElementById('gr-m').value)||2;
  const z=parseInt(document.getElementById('gr-z').value)||20;
  const a=parseFloat(document.getElementById('gr-a').value)||20;
  const b=parseFloat(document.getElementById('gr-b').value)||30;
  const aRad=a*Math.PI/180;
  const dp=m*z, da=dp+2*m, df=dp-2.5*m, db=dp*Math.cos(aRad);
  const h=2.25*m, p=Math.PI*m;
  document.getElementById('gr-result').innerHTML=
    `dp=<b>${dp.toFixed(2)}mm</b> · da=<b>${da.toFixed(2)}mm</b> · df=<b>${df.toFixed(2)}mm</b> · db=<b>${db.toFixed(2)}mm</b><br>גובה שן h=<b>${h.toFixed(2)}mm</b> · צעד p=<b>${p.toFixed(3)}mm</b> · b/m=<b>${(b/m).toFixed(1)}</b>`;
}

function calcGearPair(){
  const m=parseFloat(document.getElementById('gp-m').value)||2;
  const z1=parseInt(document.getElementById('gp-z1').value)||18;
  const z2=parseInt(document.getElementById('gp-z2').value)||54;
  const n1=parseFloat(document.getElementById('gp-n1').value)||1450;
  const i=z2/z1, a=m*(z1+z2)/2, n2=n1/i;
  const dp1=m*z1, dp2=m*z2;
  document.getElementById('gp-result').innerHTML=
    `יחס העברה i=<b>${i.toFixed(3)}</b> · מרחק מרכזים a=<b>${a.toFixed(1)}mm</b> · n₂=<b>${n2.toFixed(0)} RPM</b><br>dp₁=<b>${dp1}mm</b> · dp₂=<b>${dp2}mm</b>`;
}

function calcGearLewis(){
  const m=parseFloat(document.getElementById('gl-m').value)||2;
  const b=parseFloat(document.getElementById('gl-b').value)||30;
  const Ft=parseFloat(document.getElementById('gl-ft').value)||2000;
  const Y=parseFloat(document.getElementById('gl-y').value)||0.308;
  const Kv=parseFloat(document.getElementById('gl-kv').value)||1.3;
  const sigma=Ft*Kv/(b*m*Y);
  const status = '· השווה למאמץ המותר של החומר שלך';
  document.getElementById('gl-result').innerHTML=
    `מאמץ כיפוף: <b>${sigma.toFixed(1)} MPa</b> ${status}<br><small style="color:var(--muted)">σ = Ft×Kv / (b×m×Y) = ${Ft}×${Kv} / (${b}×${m}×${Y})</small>`;
}

function calcRack(){
  const m=parseFloat(document.getElementById('rp-m').value)||2;
  const z=parseInt(document.getElementById('rp-z').value)||20;
  const n=parseFloat(document.getElementById('rp-n').value)||100;
  const dp=m*z;
  const v=Math.PI*dp*n/60000;
  const travel_per_rev=Math.PI*dp;
  document.getElementById('rp-result').innerHTML=
    `dp Pinion=<b>${dp}mm</b> · מהירות ליניארית=<b>${v.toFixed(3)} m/s</b> · נסיעה/סיבוב=<b>${travel_per_rev.toFixed(2)}mm</b>`;
}

// ── O-RING CALCULATOR ──
function calcOring(){
  const d2=parseFloat(document.getElementById('or-d2').value)||3.53;
  const h=parseFloat(document.getElementById('or-h').value)||2.95;
  const w=parseFloat(document.getElementById('or-w').value)||4.8;
  const type=document.getElementById('or-type').value;
  const squeeze=((d2-h)/d2*100);
  const glandArea=h*w;
  const orArea=Math.PI*(d2/2)**2;
  const fill=(orArea/glandArea*100);
  const sqR = ({static_internal:[18,25],static_face:[20,30],dynamic_axial:[10,20],dynamic_rotary:[0,10]})[type] || [10,20];   // squeeze ranges per Marco Rubber (see the squeeze card)
  const sqOk = squeeze>=sqR[0] && squeeze<=sqR[1];
  const fillOk = fill<=80;
  const sqColor = sqOk?'var(--green)':'var(--red)';
  const fillColor = fillOk?'var(--green)':'var(--red)';
  document.getElementById('or-result').innerHTML=
    `לחיצה: <b style="color:${sqColor}">${squeeze.toFixed(1)}%</b> ${sqOk?'✅':'⚠️'} · מילוי: <b style="color:${fillColor}">${fill.toFixed(1)}%</b> ${fillOk?'✅':'⚠️'}<br>עומק חריץ h=<b>${h}mm</b> · חוט d₂=<b>${d2}mm</b>`;
}
function calcFit(){
  const nom=parseFloat(document.getElementById('ft-nom').value)||50;
  const ES=parseFloat(document.getElementById('ft-es').value)||0;
  const EI=parseFloat(document.getElementById('ft-ei').value)||0;
  const es=parseFloat(document.getElementById('ft-esh').value)||0;
  const ei=parseFloat(document.getElementById('ft-eih').value)||0;
  const holeMax=nom+ES/1000, holeMin=nom+EI/1000;
  const shaftMax=nom+es/1000, shaftMin=nom+ei/1000;
  const clearMax=holeMax-shaftMin, clearMin=holeMin-shaftMax;
  const isClearance = clearMin>=0;
  const isInterference = clearMax<=0;
  const fitType = isClearance?'הזזה (Clearance)':(isInterference?'לחץ (Interference)':'מעבר (Transition)');
  const fitColor = isClearance?'var(--green)':(isInterference?'var(--red)':'var(--blue)');
  document.getElementById('ft-result').innerHTML=
    `חור: <b>⌀${holeMin.toFixed(3)} – ${holeMax.toFixed(3)}mm</b> · ציר: <b>⌀${shaftMin.toFixed(3)} – ${shaftMax.toFixed(3)}mm</b><br>`+
    `טווח התאמה: <b>${clearMin>=0?'+':''}${(clearMin*1000).toFixed(0)}μm עד ${clearMax>=0?'+':''}${(clearMax*1000).toFixed(0)}μm</b><br>`+
    `סוג התאמה: <b style="color:${fitColor}">${fitType}</b>`;
}
function calcStackup(){
  const vals=[1,2,3,4,5].map(i=>parseFloat(document.getElementById('su-'+i).value)||0).filter(v=>v!==0);
  if(!vals.length){document.getElementById('su-result').innerHTML='הכנס לפחות ערך אחד';return;}
  const wc=vals.reduce((a,b)=>a+Math.abs(b),0);
  const rss=Math.sqrt(vals.reduce((a,b)=>a+b*b,0));
  const savings=((wc-rss)/wc*100);
  document.getElementById('su-result').innerHTML=
    `חוליות בשימוש: <b>${vals.length}</b><br>`+
    `Worst Case: <b style="color:var(--red)">±${wc.toFixed(3)}mm</b><br>`+
    `RSS (סטטיסטי): <b style="color:var(--green)">±${rss.toFixed(3)}mm</b><br>`+
    `חיסכון ברוחב הסובלנות: <b>${savings.toFixed(0)}%</b>`;
}
function calcFitCentral(){
  const nom=parseFloat(document.getElementById('ft2-nom').value)||50;
  const ES=parseFloat(document.getElementById('ft2-es').value)||0;
  const EI=parseFloat(document.getElementById('ft2-ei').value)||0;
  const es=parseFloat(document.getElementById('ft2-esh').value)||0;
  const ei=parseFloat(document.getElementById('ft2-eih').value)||0;
  const holeMax=nom+ES/1000, holeMin=nom+EI/1000;
  const shaftMax=nom+es/1000, shaftMin=nom+ei/1000;
  const clearMax=holeMax-shaftMin, clearMin=holeMin-shaftMax;
  const isClearance = clearMin>=0;
  const isInterference = clearMax<=0;
  const fitType = isClearance?'הזזה (Clearance)':(isInterference?'לחץ (Interference)':'מעבר (Transition)');
  const fitColor = isClearance?'var(--green)':(isInterference?'var(--red)':'var(--blue)');
  document.getElementById('ft2-result').innerHTML=
    `חור: <b>⌀${holeMin.toFixed(3)} – ${holeMax.toFixed(3)}mm</b> · ציר: <b>⌀${shaftMin.toFixed(3)} – ${shaftMax.toFixed(3)}mm</b><br>`+
    `טווח התאמה: <b>${clearMin>=0?'+':''}${(clearMin*1000).toFixed(0)}μm עד ${clearMax>=0?'+':''}${(clearMax*1000).toFixed(0)}μm</b><br>`+
    `סוג התאמה: <b style="color:${fitColor}">${fitType}</b>`;
}

function calcStackupCentral(){
  const vals=[1,2,3,4,5].map(i=>parseFloat(document.getElementById('su2-'+i).value)||0).filter(v=>v!==0);
  if(!vals.length){document.getElementById('su2-result').innerHTML='הכנס לפחות ערך אחד';return;}
  const wc=vals.reduce((a,b)=>a+Math.abs(b),0);
  const rss=Math.sqrt(vals.reduce((a,b)=>a+b*b,0));
  const savings=((wc-rss)/wc*100);
  document.getElementById('su2-result').innerHTML=
    `חוליות בשימוש: <b>${vals.length}</b><br>`+
    `Worst Case: <b style="color:var(--red)">±${wc.toFixed(3)}mm</b><br>`+
    `RSS (סטטיסטי): <b style="color:var(--green)">±${rss.toFixed(3)}mm</b><br>`+
    `חיסכון ברוחב הסובלנות: <b>${savings.toFixed(0)}%</b>`;
}

function calcGdtPosZone(){
  const base=parseFloat(document.getElementById('gdz-base').value)||0.2;
  const mmc=parseFloat(document.getElementById('gdz-mmc').value)||10;
  const actual=parseFloat(document.getElementById('gdz-actual').value)||10;
  const type=document.getElementById('gdz-type').value;
  let bonus;
  if(type==='hole'){
    bonus = actual - mmc;
  } else {
    bonus = mmc - actual;
  }
  bonus = Math.max(0, bonus);
  const total = base + bonus;
  document.getElementById('gdz-result').innerHTML=
    `בונוס סובלנות: <b style="color:var(--orange)">+${bonus.toFixed(3)}mm</b><br>`+
    `אזור סובלנות כולל: <b style="color:var(--green);font-size:16px;font-weight:800">⌀${total.toFixed(3)}mm</b><br>`+
    `<span style="color:var(--muted);font-size:11px">בסיס ⌀${base.toFixed(3)} + בונוס ${bonus.toFixed(3)}</span>`;
}

function calcUnitConv(group, source){
  if(group==='len'){
    if(source==='mm'){ const mm=parseFloat(document.getElementById('uc2-mm').value)||0; document.getElementById('uc2-in').value=(mm/25.4).toFixed(4); }
    else { const inch=parseFloat(document.getElementById('uc2-in').value)||0; document.getElementById('uc2-mm').value=(inch*25.4).toFixed(3); }
  } else if(group==='stress'){
    if(source==='mpa'){ const mpa=parseFloat(document.getElementById('uc2-mpa').value)||0; document.getElementById('uc2-psi').value=(mpa*145.038).toFixed(0); }
    else { const psi=parseFloat(document.getElementById('uc2-psi').value)||0; document.getElementById('uc2-mpa').value=(psi/145.038).toFixed(2); }
  } else if(group==='torque'){
    if(source==='nm'){ const nm=parseFloat(document.getElementById('uc2-nm').value)||0; document.getElementById('uc2-lbft').value=(nm*0.737562).toFixed(3); }
    else { const lbft=parseFloat(document.getElementById('uc2-lbft').value)||0; document.getElementById('uc2-nm').value=(lbft/0.737562).toFixed(3); }
  } else if(group==='temp'){
    if(source==='c'){ const c=parseFloat(document.getElementById('uc2-c').value)||0; document.getElementById('uc2-f').value=(c*9/5+32).toFixed(1); }
    else { const f=parseFloat(document.getElementById('uc2-f').value)||0; document.getElementById('uc2-c').value=((f-32)*5/9).toFixed(1); }
  }
}

function calcTapDrill(){
  const D=parseFloat(document.getElementById('tap-d').value)||10;
  const P=parseFloat(document.getElementById('tap-p').value)||1.5;
  const eng=parseFloat(document.getElementById('tap-eng').value)||75;
  // drill = D - %*P/76.98 (Sandvik Coromant)
  const drill = D - eng*P/76.98;
  document.getElementById('tap-result').innerHTML=
    `קוטר קדח: <b style="color:var(--green);font-size:16px;font-weight:800">⌀${drill.toFixed(2)}mm</b><br>`+
    `<span style="color:var(--muted);font-size:11px">M${D}×${P} @ ${eng}% אחיזה — בעיגול ל-0.1: ⌀${(Math.round(drill*10)/10).toFixed(1)}mm</span>`;
}

function calcRaFinish(){
  const fn=parseFloat(document.getElementById('raf-fn').value)||0.15;
  const r=parseFloat(document.getElementById('raf-r').value)||0.8;
  const ra = (fn*fn)/(32*r)*1000, rz = (fn*fn)/(8*r)*1000;
  let quality, color;
  if(ra<=0.8){quality='גמר עדין מאוד';color='var(--green)';}
  else if(ra<=1.6){quality='גמר טוב';color='var(--green)';}
  else if(ra<=3.2){quality='כללי';color='var(--yellow)';}
  else {quality='גס';color='var(--orange)';}
  document.getElementById('raf-result').innerHTML=
    `Ra צפוי: <b style="color:${color};font-size:16px;font-weight:800">${ra.toFixed(2)}μm</b> — ${quality}<br>`+
    `<span style="color:var(--muted);font-size:11px">Rz צפוי (שיא לעמק): <b>${rz.toFixed(2)}μm</b> · Ra≈fn²/(32×Rε)×1000, Rz≈fn²/(8×Rε)×1000. Wiper Insert = הזנה כפולה באותו Ra</span>`;
}

function calcVonMisesCentral(){
  const s=parseFloat(document.getElementById('vm2-s').value)||0;
  const t=parseFloat(document.getElementById('vm2-t').value)||0;
  const Sy=parseFloat(document.getElementById('vm2-sy').value)||350;
  const sv=Math.sqrt(s*s+3*t*t);
  const SF=Sy/sv;
  const sfColor = SF>=2?'var(--green)':(SF>=1.2?'var(--yellow)':'var(--red)');
  document.getElementById('vm2-result').innerHTML=
    `מאמץ Von Mises (σv): <b>${sv.toFixed(1)}</b> MPa<br>`+
    `מקדם בטיחות (SF): <b style="color:${sfColor}">${isFinite(SF)?SF.toFixed(2):'∞'}</b>${SF<1?' ⚠️ כשל!':''}`;
}

function calcFatigueGoodman(){
  const sa=parseFloat(document.getElementById('fat-sa').value)||0;
  const sm=parseFloat(document.getElementById('fat-sm').value)||0;
  const Se=parseFloat(document.getElementById('fat-se').value)||300;
  const Sut=parseFloat(document.getElementById('fat-sut').value)||600;
  const usage = sa/Se + sm/Sut;
  const SF = 1/usage;
  const sfColor = SF>=2?'var(--green)':(SF>=1?'var(--yellow)':'var(--red)');
  document.getElementById('fat-result').innerHTML=
    `יחס ניצול Goodman: <b>${(usage*100).toFixed(1)}%</b><br>`+
    `מקדם בטיחות עייפות (SF): <b style="color:${sfColor};font-size:16px;font-weight:800">${isFinite(SF)?SF.toFixed(2):'∞'}</b>${SF<1?' ⚠️ כשל עייפות צפוי!':''}`;
}

function calcPressFit(){
  const delta=parseFloat(document.getElementById('pf-delta').value)||0.04;
  const D=parseFloat(document.getElementById('pf-d').value)||50;
  const alpha=parseFloat(document.getElementById('pf-alpha').value)||0.0000115;
  const margin=parseFloat(document.getElementById('pf-margin').value)||30;
  const dT_min = delta/(alpha*D);
  const dT_total = dT_min + margin;
  document.getElementById('pf-result').innerHTML=
    `ΔT מינימלי (רק לחפיפה): <b>${dT_min.toFixed(0)}°C</b><br>`+
    `ΔT מומלץ (עם מרווח): <b style="color:var(--green);font-size:16px;font-weight:800">${dT_total.toFixed(0)}°C</b><br>`+
    `<span style="color:var(--muted);font-size:11px">חמם את הבית ב-${dT_total.toFixed(0)}°C מעל הטמפרטורה שלו לפני ההרכבה</span>`;
}


function calcMchSpeedFeed(){
  const Vc=parseFloat(document.getElementById('mc-vc').value)||150;
  const D=parseFloat(document.getElementById('mc-d').value)||10;
  const fz=parseFloat(document.getElementById('mc-fz').value)||0.08;
  const z=parseFloat(document.getElementById('mc-z').value)||4;
  const ap=parseFloat(document.getElementById('mc-ap').value)||3;
  const ae=parseFloat(document.getElementById('mc-ae').value)||5;
  const n = (Vc*1000)/(Math.PI*D);
  const Vf = fz*z*n;
  const MRR = (ae*ap*Vf)/1000;
  document.getElementById('mc-result').innerHTML=
    `RPM (n): <b style="color:var(--blue)">${n.toFixed(0)}</b> סל"ד<br>`+
    `מהירות שולחן (Vf): <b style="color:var(--blue)">${Vf.toFixed(0)}</b> mm/min<br>`+
    `קצב הסרת חומר (MRR): <b style="color:var(--green)">${MRR.toFixed(1)}</b> cm³/min`;
}
function calcStrBuckling(){
  const E=(parseFloat(document.getElementById('bk-e').value)||200)*1000;
  const D=parseFloat(document.getElementById('bk-d').value)||20;
  const L=parseFloat(document.getElementById('bk-l').value)||800;
  const K=parseFloat(document.getElementById('bk-k').value)||1;
  const I=Math.PI*Math.pow(D,4)/64;
  const A=Math.PI*Math.pow(D/2,2);
  const r=Math.sqrt(I/A);
  const slenderness=(K*L)/r;
  const Pcr=(Math.PI**2*E*I)/Math.pow(K*L,2);
  const regime = slenderness>126 ? 'Euler (קשיחות שולטת)' : 'מתחת ל-126: העומס האמיתי עלול להיות נמוך יותר. בודקים לפי Johnson עם Sy';
  document.getElementById('bk-result').innerHTML=
    `Pcr (עומס קריטי): <b style="color:var(--red)">${Pcr.toFixed(0)}</b> N<br>`+
    `יחס רזות (KL/r): <b>${slenderness.toFixed(1)}</b><br>`+
    `תחום: <b style="color:var(--blue)">${regime}</b>`;
}
function calcVonMises(){
  const s=parseFloat(document.getElementById('vm-s').value)||0;
  const t=parseFloat(document.getElementById('vm-t').value)||0;
  const Sy=parseFloat(document.getElementById('vm-sy').value)||350;
  const sv=Math.sqrt(s*s+3*t*t);
  const SF=Sy/sv;
  const sfColor = SF>=2?'var(--green)':(SF>=1.2?'var(--yellow)':'var(--red)');
  document.getElementById('vm-result').innerHTML=
    `מאמץ Von Mises (σv): <b>${sv.toFixed(1)}</b> MPa<br>`+
    `מקדם בטיחות (SF): <b style="color:${sfColor}">${isFinite(SF)?SF.toFixed(2):'∞'}</b>${SF<1?' ⚠️ כשל!':''}`;
}




// ── SPRING CALCULATOR ──
function calcSpring(){
  const d=parseFloat(document.getElementById('sp-d').value)||3;
  const D=parseFloat(document.getElementById('sp-D').value)||25;
  const n=parseFloat(document.getElementById('sp-n').value)||8;
  const G=parseFloat(document.getElementById('sp-G').value)||80;
  const F=parseFloat(document.getElementById('sp-f').value)||100;
  const k=(G*1000*Math.pow(d,4))/(8*Math.pow(D,3)*n);
  const delta=F/k;
  const C=D/d;
  const Kw=(4*C-1)/(4*C-4)+0.615/C;
  const tau=Kw*8*F*D/(Math.PI*Math.pow(d,3));
  document.getElementById('sp-result').innerHTML=
    `k=<b>${k.toFixed(2)} N/mm</b> · δ=<b>${delta.toFixed(2)} mm</b> · C=<b>${C.toFixed(1)}</b> · Kw=<b>${Kw.toFixed(3)}</b> · τ=<b>${tau.toFixed(1)} MPa</b>`;
}

// ── HYDRAULICS CALCULATOR ──
function calcHydro(){
  var p=parseFloat(document.getElementById('hy-p').value)||200;
  var D=parseFloat(document.getElementById('hy-d').value)||63;
  var d=parseFloat(document.getElementById('hy-rod').value)||36;
  var q=parseFloat(document.getElementById('hy-q').value)||40;
  var Aext=Math.PI*D*D/4; // mm^2
  var Aret=Math.PI*(D*D-d*d)/4;
  var Fext=p*0.1*Aext; // N (bar*0.1 = N/mm^2)
  var Fret=p*0.1*Aret;
  var vExt=(q*1000000/60)/Aext; // mm/s from L/min
  var vRet=(q*1000000/60)/Aret;
  var pwr=p*q/600; // kW
  var r=document.getElementById('hy-result');
  if(r){
    r.innerHTML='<table style="font-size:12px;width:100%">'+
    '<tr><td><b>כוח הרחבה (Push)</b></td><td>'+(Fext/1000).toFixed(1)+' kN</td></tr>'+
    '<tr><td><b>כוח כיווץ (Pull)</b></td><td>'+(Fret/1000).toFixed(1)+' kN</td></tr>'+
    '<tr><td><b>מהירות הרחבה</b></td><td>'+vExt.toFixed(0)+' mm/s</td></tr>'+
    '<tr><td><b>מהירות כיווץ</b></td><td>'+vRet.toFixed(0)+' mm/s</td></tr>'+
    '<tr><td><b>הספק נדרש</b></td><td>'+pwr.toFixed(2)+' kW</td></tr>'+
    '</table>';
  }
}
function calcHydroPower(){
  var p=parseFloat(document.getElementById('hy-p2').value)||180;
  var q=parseFloat(document.getElementById('hy-q2').value)||60;
  var eff=parseFloat(document.getElementById('hy-eff').value)||90;
  var hydKw=p*q/600;
  var motorKw=hydKw/(eff/100);
  var motorHp=motorKw*1.341;
  var r=document.getElementById('hy-result2');
  if(r){
    r.innerHTML='<table style="font-size:12px;width:100%">'+
    '<tr><td><b>הספק הידראולי</b></td><td>'+hydKw.toFixed(2)+' kW</td></tr>'+
    '<tr><td><b>הספק מנוע נדרש</b></td><td>'+motorKw.toFixed(2)+' kW ('+motorHp.toFixed(1)+' HP)</td></tr>'+
    '<tr><td colspan="2" style="font-size:10px;color:var(--muted)">בחר מנוע גדול ~10-15% מהחישוב לרזרבה</td></tr>'+
    '</table>';
  }
}

function calcBuckling(){
  var d=parseFloat(document.getElementById('hy-bd').value)||36;
  var L=parseFloat(document.getElementById('hy-bl').value)||800;
  var K=parseFloat(document.getElementById('hy-bk').value)||1;
  var F=parseFloat(document.getElementById('hy-bf').value)||30;
  var E=210000; // MPa steel
  var I=Math.PI*Math.pow(d,4)/64; // mm^4
  var Le=K*L;
  var Pcr=(Math.PI*Math.PI*E*I)/(Le*Le); // N
  var PcrKn=Pcr/1000;
  var SF=PcrKn/F;
  var ok=SF>=3;
  var r=document.getElementById('hy-result3');
  if(r){
    r.innerHTML='<table style="font-size:12px;width:100%">'+
    '<tr><td><b>כוח קריטי (Euler)</b></td><td style="color:'+(ok?'var(--green)':'var(--red)')+'">'+PcrKn.toFixed(1)+' kN</td></tr>'+
    '<tr><td><b>מקדם בטיחות</b></td><td style="color:'+(ok?'var(--green)':'var(--red)')+'"><b>'+SF.toFixed(2)+'x</b></td></tr>'+
    '</table>'+
    '<div style="margin-top:8px;padding:8px;background:var(--bg);border-radius:6px;font-size:11px">'+
    (ok?'<span style="color:var(--green);font-weight:700">✅ יציב — SF≥3</span>':'<span style="color:var(--red);font-weight:700">⚠️ סיכון Buckling! הגדל קוטר מוט או הקטן מהלך</span>')+
    '</div>';
  }
}

function calcAccumulator(){
  var P1=parseFloat(document.getElementById('hy-p1').value)||200;
  var P2=parseFloat(document.getElementById('hy-p2b').value)||150;
  var dV=parseFloat(document.getElementById('hy-dv').value)||2;
  var P0=parseFloat(document.getElementById('hy-p0').value)||135;
  // V0 = dV / (P0/P2 - P0/P1)  (isothermal approx)
  var V0=dV/((P0/P2)-(P0/P1));
  var r=document.getElementById('hy-result4');
  if(r){
    if(V0<=0||!isFinite(V0)){
      r.innerHTML='<div style="color:var(--red)">בדוק נתונים — P0 חייב להיות נמוך מ-P2</div>';
      return;
    }
    r.innerHTML='<table style="font-size:12px;width:100%">'+
    '<tr><td><b>נפח אקומולטור נדרש</b></td><td><b>'+V0.toFixed(2)+' L</b></td></tr>'+
    '<tr><td colspan="2" style="font-size:10px;color:var(--muted)">חישוב איזותרמי מקורב — לפעולה מהירה הוסף 20-30%</td></tr>'+
    '</table>';
  }
}


// ── FMEA CALCULATOR ──
function calcFMEA(){
  const S=parseInt(document.getElementById('fm-s').value)||5;
  const O=parseInt(document.getElementById('fm-o').value)||3;
  const D=parseInt(document.getElementById('fm-d').value)||4;
  const RPN=S*O*D;
  const color=RPN>=200?'var(--red)':RPN>=100?'var(--orange)':RPN>=50?'var(--yellow)':'var(--green)';
  const status=RPN>=200?'❌ פעולה מיידית!':RPN>=100?'⚠️ נדרשת פעולה':RPN>=50?'⚠️ ביטחוני — בדוק':' ✅ תקין';
  document.getElementById('fm-result').innerHTML=
    `RPN = <b style="color:${color};font-size:22px">${RPN}</b> ${status}<br><small style="color:var(--muted)">S(${S}) × O(${O}) × D(${D}) = ${RPN}</small>`;
}

// ── BEAM BENDING CALCULATOR ──
function calcBeam(){
  const type=document.getElementById('bm-type').value;
  const P=parseFloat(document.getElementById('bm-p').value)||1000;
  const L=parseFloat(document.getElementById('bm-l').value)||500;
  const sec=document.getElementById('bm-sec').value;
  const b=parseFloat(document.getElementById('bm-b').value)||30;
  const h=parseFloat(document.getElementById('bm-h').value)||50;
  let M,I,c,delta_coef;
  if(type==='ss'){M=P*L/4;delta_coef=P*L**3/48;}
  else if(type==='cant'){M=P*L;delta_coef=P*L**3/3;}
  else{M=P*L/8;delta_coef=P*L**3/192;}
  if(sec==='rect'){I=b*h**3/12;c=h/2;}
  else if(sec==='circle'){I=Math.PI*b**4/64;c=b/2;}
  else{I=Math.PI*(b**4-h**4)/64;c=b/2;}
  const sigma=M*c/I;
  const E=200000;
  const delta=delta_coef/(E*I);
  document.getElementById('bm-result').innerHTML=
    `M_max=<b>${(M/1000).toFixed(2)} N·m</b> · σ=<b>${sigma.toFixed(1)} MPa</b> · δ_max=<b>${delta.toFixed(3)} mm</b><br><small style="color:var(--muted)">I=${I.toFixed(0)} mm⁴ · c=${c.toFixed(1)} mm (E=200GPa)</small>`;
}

// ── SHAFT TORSION CALCULATOR ──
function calcShaft(){
  const T=parseFloat(document.getElementById('sh-t').value)||100;
  const D=parseFloat(document.getElementById('sh-d').value)||40;
  const di=parseFloat(document.getElementById('sh-di').value)||0;
  const M=parseFloat(document.getElementById('sh-m').value)||50;
  const J=Math.PI*(D**4-di**4)/32;
  const I=Math.PI*(D**4-di**4)/64;
  const r=D/2;
  const tau=(T*1000*r)/J;
  const sigma=(M*1000*r)/I;
  const vonM=Math.sqrt(sigma**2+3*tau**2);
  document.getElementById('sh-result').innerHTML=
    `τ=<b>${tau.toFixed(1)} MPa</b> · σ_כיפוף=<b>${sigma.toFixed(1)} MPa</b> · Von Mises=<b>${vonM.toFixed(1)} MPa</b><br><small style="color:var(--muted)">J=${J.toFixed(0)} mm⁴ · SF (Sy=600MPa) = ${(600/vonM).toFixed(2)}</small>`;
}


// ═══════════════════════════════════════════
// BOM FULL — מלא
// ═══════════════════════════════════════════
let fullBomItems = [];

function addFullBomRow(){
  const name = document.getElementById('bom-fn').value.trim();
  if(!name){alert('הכנס שם פריט');return;}
  const matVal = document.getElementById('bom-fm').value;
  const [matName, rho] = matVal.split('|');
  const coatVal = document.getElementById('bom-fc').value;
  const [coatName, coatPrice] = coatVal.split('|');
  const qty = parseInt(document.getElementById('bom-fq').value)||1;
  const price = parseFloat(document.getElementById('bom-fp').value)||0;
  const weight = parseFloat(document.getElementById('bom-fw').value)||0;
  const coating = coatName==='ללא'?0:parseFloat(coatPrice)||0;
  fullBomItems.push({name,mat:matName,coat:coatName,coatPrice:coating,qty,price,weight,id:Date.now()});
  document.getElementById('bom-fn').value='';
  document.getElementById('bom-fp').value='';
  document.getElementById('bom-fw').value='';
  renderFullBom();
}

function removeFullBomRow(id){
  fullBomItems = fullBomItems.filter(i=>i.id!==id);
  renderFullBom();
}

function renderFullBom(){
  const tbl = document.getElementById('bom-full-table');
  const tot = document.getElementById('bom-totals');
  if(!fullBomItems.length){
    tbl.innerHTML='<div style="color:var(--muted);font-size:12px;text-align:center;padding:20px">טרם נוספו פריטים</div>';
    tot.style.display='none';return;
  }
  let totalCost=0, totalWeight=0;
  tbl.innerHTML=`<table>
    <tr><th>#</th><th>פריט</th><th>חומר</th><th>ציפוי</th><th>כמות</th><th>מחיר/יח'</th><th>ציפוי/יח'</th><th>סה"כ</th><th>משקל (ג')</th><th></th></tr>
    ${fullBomItems.map((item,i)=>{
      const lineTotal=(item.price+item.coatPrice)*item.qty;
      const lineWeight=item.weight*item.qty;
      totalCost+=lineTotal; totalWeight+=lineWeight;
      return `<tr>
        <td style="color:var(--muted)">${i+1}</td>
        <td><b>${item.name}</b></td>
        <td style="color:var(--blue)">${item.mat}</td>
        <td style="color:var(--muted);font-size:11px">${item.coat}</td>
        <td style="text-align:center">${item.qty}</td>
        <td>${item.price.toLocaleString()} ₪</td>
        <td style="color:var(--muted)">${item.coatPrice?item.coatPrice+' ₪':'—'}</td>
        <td style="color:var(--orange);font-weight:700">${lineTotal.toLocaleString()} ₪</td>
        <td style="color:var(--muted)">${lineWeight?lineWeight.toFixed(0)+' g':'—'}</td>
        <td><button onclick="removeFullBomRow(${item.id})" style="background:none;border:none;color:var(--red);cursor:pointer;font-size:14px">✕</button>
  <button class="cat-chip" data-cat="טיב שטח" onclick="setGCat(this)">✦ טיב שטח</button>
  <button class="cat-chip" data-cat="DFM" onclick="setGCat(this)">🏗️ DFM</button>
  <button class="cat-chip" data-cat="בדיקות לחץ" onclick="setGCat(this)">🔬 בדיקות לחץ</button>
  <button class="cat-chip" data-cat="קריוגניקה" onclick="setGCat(this)">🧊 קריוגניקה</button>
  <button class="cat-chip" data-cat="תמחיר" onclick="setGCat(this)">💰 תמחיר</button>
  <button class="cat-chip" data-cat="עיבוד שבבי" onclick="setGCat(this)">⚙️ עיבוד שבבי</button></td>
      </tr>`;
    }).join('')}
    <tr style="background:var(--surface);font-weight:700">
      <td colspan="7" style="text-align:left;color:var(--muted)">סה"כ (${fullBomItems.length} פריטים)</td>
      <td style="color:var(--orange);font-size:15px">${totalCost.toLocaleString()} ₪</td>
      <td style="color:var(--green)">${totalWeight?totalWeight.toFixed(0)+' g':'—'}</td>
      <td></td>
    </tr>
  </table>`;
  tot.style.display='block';
  tot.innerHTML=`
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-bottom:12px">
      <div class="prop-box"><div class="prop-lbl">סה"כ עלות חלקים</div><div class="prop-val">${totalCost.toLocaleString()} ₪</div></div>
      <div class="prop-box"><div class="prop-lbl">עלות ממוצעת/פריט</div><div class="prop-val">${(totalCost/fullBomItems.length).toFixed(0)} ₪</div></div>
      <div class="prop-box"><div class="prop-lbl">משקל כולל</div><div class="prop-val">${totalWeight?(totalWeight/1000).toFixed(3)+' kg':'—'}</div></div>
      <div class="prop-box"><div class="prop-lbl">מספר פריטים</div><div class="prop-val">${fullBomItems.length}</div></div>
    </div>
    <div style="display:flex;gap:8px">
      <button onclick="exportBomPDF()" style="background:var(--red);color:#fff;border:none;border-radius:6px;padding:8px 18px;font-weight:700;cursor:pointer">📄 ייצוא PDF</button>
      <button onclick="copyBomText()" style="background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:8px 14px;color:var(--text);cursor:pointer">📋 העתק טקסט</button>
    </div>`;
}

function clearBom(){
  if(!fullBomItems.length||confirm('למחוק את כל ה-BOM?')){fullBomItems=[];renderFullBom();}
}

function copyBomText(){
  let txt = 'BOM — רשימת חומרים\n' + '='.repeat(50) + '\n';
  fullBomItems.forEach((item,i)=>{
    txt += `${i+1}. ${item.name} | ${item.mat} | ${item.coat} | כמות: ${item.qty} | מחיר: ${((item.price+item.coatPrice)*item.qty).toLocaleString()} ₪\n`;
  });
  const total = fullBomItems.reduce((s,i)=>(s+(i.price+i.coatPrice)*i.qty),0);
  txt += '='.repeat(50) + '\nסה"כ: ' + total.toLocaleString() + ' ₪';
  navigator.clipboard.writeText(txt).then(()=>alert('BOM הועתק ללוח!'));
}

function exportBomPDF(){
  const total = fullBomItems.reduce((s,i)=>(s+(i.price+i.coatPrice)*i.qty),0);
  const totalW = fullBomItems.reduce((s,i)=>(s+i.weight*i.qty),0);
  const rows = fullBomItems.map((item,i)=>`
    <tr>
      <td>${i+1}</td><td><b>${item.name}</b></td><td>${item.mat}</td><td>${item.coat}</td>
      <td style="text-align:center">${item.qty}</td>
      <td style="text-align:left">${item.price.toLocaleString()} ₪</td>
      <td style="text-align:left">${item.coatPrice?item.coatPrice+' ₪':'—'}</td>
      <td style="text-align:left;font-weight:700;color:#d97706">${((item.price+item.coatPrice)*item.qty).toLocaleString()} ₪</td>
      <td style="text-align:left">${item.weight?item.weight.toFixed(0)+' g':'—'}</td>
    </tr>`).join('');
  const w = window.open('','_blank');
  w.document.write(`<!DOCTYPE html><html dir="rtl"><head><meta charset="UTF-8">
  <title>BOM — METAL HUB</title>
  <style>
    body{font-family:'Arial',sans-serif;direction:rtl;padding:30px;color:#1a1a2e;font-size:13px}
    h1{color:#1e40af;font-size:22px;margin-bottom:4px}
    .sub{color:#666;margin-bottom:20px;font-size:12px}
    table{width:100%;border-collapse:collapse;margin-top:16px}
    th{background:#1e40af;color:#fff;padding:8px 10px;text-align:right;font-size:12px}
    td{padding:7px 10px;border-bottom:1px solid #e5e7eb;font-size:12px}
    tr:nth-child(even)td{background:#f8fafc}
    .total-row td{background:#fef3c7;font-weight:700;border-top:2px solid #d97706}
    .summary{display:flex;gap:20px;margin-top:20px;flex-wrap:wrap}
    .s-box{border:1px solid #ddd;border-radius:8px;padding:12px 18px;min-width:130px}
    .s-label{font-size:11px;color:#666}
    .s-val{font-size:18px;font-weight:700;color:#1e40af}
    .footer{margin-top:30px;font-size:10px;color:#999;border-top:1px solid #eee;padding-top:10px}
    @media print{body{padding:15px}}
  </style></head><body>
  <h1>📋 BOM — רשימת חומרים</h1>
  <div class="sub">METAL HUB · ${new Date().toLocaleDateString('he-IL')} · ${fullBomItems.length} פריטים</div>
  <table>
    <tr><th>#</th><th>שם פריט</th><th>חומר</th><th>ציפוי</th><th>כמות</th><th>מחיר/יח'</th><th>ציפוי/יח'</th><th>סה"כ</th><th>משקל</th></tr>
    ${rows}
    <tr class="total-row">
      <td colspan="7" style="text-align:left">סה"כ (${fullBomItems.length} פריטים)</td>
      <td>${total.toLocaleString()} ₪</td>
      <td>${totalW?(totalW/1000).toFixed(3)+' kg':'—'}</td>
    </tr>
  </table>
  <div class="summary">
    <div class="s-box"><div class="s-label">עלות כוללת</div><div class="s-val">${total.toLocaleString()} ₪</div></div>
    <div class="s-box"><div class="s-label">ממוצע לפריט</div><div class="s-val">${(total/fullBomItems.length).toFixed(0)} ₪</div></div>
    ${totalW?`<div class="s-box"><div class="s-label">משקל כולל</div><div class="s-val">${(totalW/1000).toFixed(3)} ק"ג</div></div>`:''}
  </div>
  <div class="footer">METAL HUB | metal.kushmar.com | נוצר ${new Date().toLocaleString('he-IL')}</div>
  <scr'+'ipt>window.onload=()=>setTimeout(()=>window.print(),300)</scr'+'ipt>
  </body></html>`);
  w.document.close();
}

function calcTh(){
  if(!document.getElementById('th-d'))return; // the thread calculator now lives on threads.html
  const D=parseFloat(document.getElementById('th-d').value),P=parseFloat(document.getElementById('th-p').value)||getP(D);
  if(!D)return;
  document.getElementById('th-r').innerHTML=`<b>M${D}×${P}</b> · d2(פסיעה)=${(D-0.6495*P).toFixed(3)}mm · d1(קטן)=${(D-1.2269*P).toFixed(3)}mm · <b>קידוח: ⌀${(D-P).toFixed(2)}mm</b>`;
}
function calcDr(){
  const D=parseFloat(document.getElementById('dr-d').value),P=parseFloat(document.getElementById('dr-p').value)||getP(D);
  if(!D)return;
  document.getElementById('dr-r').innerHTML=`M${D}×${P} → <b>קידוח: ⌀${(D-P).toFixed(2)}mm</b> · d2=${(D-0.6495*P).toFixed(3)}mm · d1=${(D-1.2269*P).toFixed(3)}mm`;
}
function calcRpm(){
  const Vc=parseFloat(document.getElementById('rpm-vc').value)||0,D=parseFloat(document.getElementById('rpm-d').value)||1;
  const n=Math.round(Vc*1000/(Math.PI*D));
  document.getElementById('rpm-r').innerHTML=`<b>n = ${n.toLocaleString()} RPM</b> · Vc=${Vc} m/min · D=${D}mm`;
}
function wtLabel(lid,iid,txt){ // the visible label and the screen-reader name of the field change together
  document.getElementById(lid).textContent=txt;
  const i=document.getElementById(iid);
  if(i&&i.hasAttribute('aria-label'))i.setAttribute('aria-label',i.getAttribute('aria-label').replace(/[^:]*$/,' '+txt));
}
function shapeChange(){
  const s=document.getElementById('wt-sh').value;
  wtLabel('wt-l1','wt-d1',s==='rect'||s==='plate'?'רוחב (mm)':s==='hex'?'קוטר מפתח (mm)':'קוטר (mm)');
  wtLabel('wt-l2','wt-d2','אורך (mm)');
  wtLabel('wt-l3','wt-d3',s==='rect'?'גובה (mm)':s==='plate'?'עובי (mm)':'עובי דופן (mm)');
  document.getElementById('wt-g3').style.display=(s==='tube'||s==='rect'||s==='plate')?'flex':'none';
  calcWt();
}
function calcWt(){
  const s=document.getElementById('wt-sh').value,d1=+document.getElementById('wt-d1').value||0,d2=+document.getElementById('wt-d2').value||0,d3=+document.getElementById('wt-d3').value||5,rho=+document.getElementById('wt-mt').value||7.85;
  let v=0;
  if(s==='bar')v=Math.PI*(d1/2)**2*d2;
  else if(s==='rect')v=d1*d3*d2;   // width × height × length
  else if(s==='tube')v=Math.PI*((d1/2)**2-((d1/2)-d3)**2)*d2;
  else if(s==='plate')v=d1*d2*d3;  // width × length × thickness
  else if(s==='hex')v=(Math.sqrt(3)/2)*d1**2*d2;
  const kg=v/1e6*rho;   // mm³ → dm³ (litres) × g/cm³ = kg
  document.getElementById('wt-r').innerHTML=`נפח: <b>${(v/1e3).toFixed(2)} cm³</b> · משקל: <b>${kg.toFixed(3)} ק"ג</b> (${(kg*1000).toFixed(0)}g)`;
}
const UC_OPTIONS = {
  length:[
    {f:'mm_cm',l:'mm → cm',fn:v=>v/10,u:'cm'},
    {f:'cm_mm',l:'cm → mm',fn:v=>v*10,u:'mm'},
    {f:'mm_in',l:"mm → אינץ'",fn:v=>v/25.4,u:'in'},
    {f:'in_mm',l:"אינץ' → mm",fn:v=>v*25.4,u:'mm'},
    {f:'mm_m',l:'mm → m',fn:v=>v/1000,u:'m'},
    {f:'m_mm',l:'m → mm',fn:v=>v*1000,u:'mm'},
    {f:'in_ft',l:"אינץ' → ft",fn:v=>v/12,u:'ft'},
    {f:'ft_in',l:"ft → אינץ'",fn:v=>v*12,u:'in'},
    {f:'ft_m',l:'ft → m',fn:v=>v*0.3048,u:'m'},
    {f:'m_ft',l:'m → ft',fn:v=>v/0.3048,u:'ft'},
    {f:'um_mm',l:'μm → mm',fn:v=>v/1000,u:'mm'},
    {f:'mm_um',l:'mm → μm',fn:v=>v*1000,u:'μm'},
    {f:'um_uin',l:'μm → μin',fn:v=>v*39.37,u:'μin'},
    {f:'uin_um',l:'μin → μm',fn:v=>v/39.37,u:'μm'},
  ],
  force:[
    {f:'n_kn',l:'N → kN',fn:v=>v/1000,u:'kN'},
    {f:'kn_n',l:'kN → N',fn:v=>v*1000,u:'N'},
    {f:'n_kgf',l:'N → kgf',fn:v=>v/9.8067,u:'kgf'},
    {f:'kgf_n',l:'kgf → N',fn:v=>v*9.8067,u:'N'},
    {f:'kn_lbf',l:'kN → lbf',fn:v=>v*224.809,u:'lbf'},
    {f:'lbf_kn',l:'lbf → kN',fn:v=>v/224.809,u:'kN'},
    {f:'n_lbf',l:'N → lbf',fn:v=>v*0.2248,u:'lbf'},
    {f:'lbf_n',l:'lbf → N',fn:v=>v*4.4482,u:'N'},
    {f:'kgf_lbf',l:'kgf → lbf',fn:v=>v*2.20462,u:'lbf'},
    {f:'tonf_kn',l:'tonf → kN',fn:v=>v*9.8067,u:'kN'},
    {f:'kn_tonf',l:'kN → tonf',fn:v=>v/9.8067,u:'tonf'},
  ],
  pressure:[
    {f:'mpa_psi',l:'MPa → PSI',fn:v=>v*145.038,u:'PSI'},
    {f:'psi_mpa',l:'PSI → MPa',fn:v=>v/145.038,u:'MPa'},
    {f:'mpa_bar',l:'MPa → bar',fn:v=>v*10,u:'bar'},
    {f:'bar_mpa',l:'bar → MPa',fn:v=>v/10,u:'MPa'},
    {f:'bar_psi',l:'bar → PSI',fn:v=>v*14.5038,u:'PSI'},
    {f:'psi_bar',l:'PSI → bar',fn:v=>v/14.5038,u:'bar'},
    {f:'mpa_kgmm2',l:'MPa → kgf/mm²',fn:v=>v/9.8067,u:'kgf/mm²'},
    {f:'kgmm2_mpa',l:'kgf/mm² → MPa',fn:v=>v*9.8067,u:'MPa'},
    {f:'mpa_gpa',l:'MPa → GPa',fn:v=>v/1000,u:'GPa'},
    {f:'gpa_mpa',l:'GPa → MPa',fn:v=>v*1000,u:'MPa'},
    {f:'kpa_psi',l:'kPa → PSI',fn:v=>v*0.14504,u:'PSI'},
    {f:'mpa_ksi',l:'MPa → ksi',fn:v=>v*0.14504,u:'ksi'},
    {f:'ksi_mpa',l:'ksi → MPa',fn:v=>v*6.8948,u:'MPa'},
    {f:'atm_mpa',l:'atm → MPa',fn:v=>v*0.10133,u:'MPa'},
    {f:'mpa_atm',l:'MPa → atm',fn:v=>v/0.10133,u:'atm'},
  ],
  torque:[
    {f:'nm_lbft',l:'N·m → lbf·ft',fn:v=>v*0.7376,u:'lbf·ft'},
    {f:'lbft_nm',l:'lbf·ft → N·m',fn:v=>v/0.7376,u:'N·m'},
    {f:'nm_lbin',l:'N·m → lbf·in',fn:v=>v*8.8507,u:'lbf·in'},
    {f:'lbin_nm',l:'lbf·in → N·m',fn:v=>v/8.8507,u:'N·m'},
    {f:'nm_kgfm',l:'N·m → kgf·m',fn:v=>v/9.8067,u:'kgf·m'},
    {f:'kgfm_nm',l:'kgf·m → N·m',fn:v=>v*9.8067,u:'N·m'},
    {f:'nm_kgfcm',l:'N·m → kgf·cm',fn:v=>v*10.197,u:'kgf·cm'},
    {f:'knm_nm',l:'kN·m → N·m',fn:v=>v*1000,u:'N·m'},
    {f:'nmm_nm',l:'N·mm → N·m',fn:v=>v/1000,u:'N·m'},
  ],
  temp:[
    {f:'c_f',l:'°C → °F',fn:v=>v*9/5+32,u:'°F'},
    {f:'f_c',l:'°F → °C',fn:v=>(v-32)*5/9,u:'°C'},
    {f:'c_k',l:'°C → K',fn:v=>v+273.15,u:'K'},
    {f:'k_c',l:'K → °C',fn:v=>v-273.15,u:'°C'},
    {f:'f_k',l:'°F → K',fn:v=>(v-32)*5/9+273.15,u:'K'},
    {f:'k_f',l:'K → °F',fn:v=>(v-273.15)*9/5+32,u:'°F'},
  ],
  mass:[
    {f:'kg_lb',l:'kg → lb',fn:v=>v*2.20462,u:'lb'},
    {f:'lb_kg',l:'lb → kg',fn:v=>v/2.20462,u:'kg'},
    {f:'g_oz',l:'g → oz',fn:v=>v*0.03527,u:'oz'},
    {f:'oz_g',l:'oz → g',fn:v=>v/0.03527,u:'g'},
    {f:'g_lb',l:'g → lb',fn:v=>v/453.592,u:'lb'},
    {f:'kg_g',l:'kg → g',fn:v=>v*1000,u:'g'},
    {f:'ton_kg',l:'ton → kg',fn:v=>v*1000,u:'kg'},
    {f:'kg_ton',l:'kg → ton',fn:v=>v/1000,u:'ton'},
    {f:'lb_oz',l:'lb → oz',fn:v=>v*16,u:'oz'},
  ],
  area:[
    {f:'mm2_cm2',l:'mm² → cm²',fn:v=>v/100,u:'cm²'},
    {f:'cm2_mm2',l:'cm² → mm²',fn:v=>v*100,u:'mm²'},
    {f:'mm2_in2',l:'mm² → in²',fn:v=>v/645.16,u:'in²'},
    {f:'in2_mm2',l:'in² → mm²',fn:v=>v*645.16,u:'mm²'},
    {f:'m2_ft2',l:'m² → ft²',fn:v=>v*10.764,u:'ft²'},
    {f:'ft2_m2',l:'ft² → m²',fn:v=>v/10.764,u:'m²'},
    {f:'cm2_in2',l:'cm² → in²',fn:v=>v/6.4516,u:'in²'},
  ],
  volume:[
    {f:'mm3_cm3',l:'mm³ → cm³',fn:v=>v/1000,u:'cm³'},
    {f:'cm3_mm3',l:'cm³ → mm³',fn:v=>v*1000,u:'mm³'},
    {f:'cm3_L',l:'cm³ → L',fn:v=>v/1000,u:'L'},
    {f:'L_cm3',l:'L → cm³',fn:v=>v*1000,u:'cm³'},
    {f:'mm3_in3',l:'mm³ → in³',fn:v=>v/16387.06,u:'in³'},
    {f:'in3_mm3',l:'in³ → mm³',fn:v=>v*16387.06,u:'mm³'},
    {f:'L_gal',l:'L → US Gal',fn:v=>v*0.2642,u:'gal'},
    {f:'gal_L',l:'US Gal → L',fn:v=>v*3.7854,u:'L'},
    {f:'m3_L',l:'m³ → L',fn:v=>v*1000,u:'L'},
  ],
  speed:[
    {f:'mmin_ms',l:'m/min → m/s',fn:v=>v/60,u:'m/s'},
    {f:'ms_mmin',l:'m/s → m/min',fn:v=>v*60,u:'m/min'},
    {f:'mmin_ftmin',l:'m/min → ft/min',fn:v=>v*3.2808,u:'ft/min'},
    {f:'mmin_inmin',l:'m/min → in/min',fn:v=>v*39.37,u:'in/min'},
    {f:'ms_kmh',l:'m/s → km/h',fn:v=>v*3.6,u:'km/h'},
    {f:'kmh_ms',l:'km/h → m/s',fn:v=>v/3.6,u:'m/s'},
    {f:'ms_mph',l:'m/s → mph',fn:v=>v*2.2369,u:'mph'},
    {f:'sfm_mmin',l:'SFM → m/min',fn:v=>v*0.3048,u:'m/min'},
    {f:'mmin_sfm',l:'m/min → SFM',fn:v=>v/0.3048,u:'SFM'},
  ],
  roughness:[
    {f:'ra_um_uin',l:'Ra: μm → μin',fn:v=>v*39.37,u:'μin'},
    {f:'ra_uin_um',l:'Ra: μin → μm',fn:v=>v/39.37,u:'μm'},
    {f:'rz_um_uin',l:'Rz: μm → μin',fn:v=>v*39.37,u:'μin'},
    {f:'ra_rz',l:'Ra → Rz (×4 קירוב)',fn:v=>v*4,u:'μm Rz'},
    {f:'rz_ra',l:'Rz → Ra (÷4)',fn:v=>v/4,u:'μm Ra'},
    {f:'ra_rq',l:'Ra → Rq (×1.11)',fn:v=>v*1.11,u:'μm Rq'},
    {f:'n7_ra',l:'N7 → Ra',fn:v=>1.6,u:'μm (N7=Ra 1.6)'},
  ],
  hardness:[
    {f:'hrc_hb',l:'HRC → HB (קירוב)',fn:v=>{const t=[[20,226],[25,253],[30,286],[35,327],[40,371],[45,421],[50,481],[55,543],[60,614],[65,739]];for(let i=0;i<t.length-1;i++){if(v>=t[i][0]&&v<=t[i+1][0]){const r=(v-t[i][0])/(t[i+1][0]-t[i][0]);return Math.round(t[i][1]+(t[i+1][1]-t[i][1])*r);}};return 0;},u:'HB'},
    {f:'hb_rm',l:'HB → RM (~)',fn:v=>Math.round(v*3.45),u:'MPa RM ~'},
    {f:'rm_hb',l:'RM → HB (~)',fn:v=>Math.round(v/3.45),u:'HB ~'},
    {f:'hv_hb',l:'HV → HB (~)',fn:v=>Math.round(v*0.95),u:'HB ~'},
    {f:'hb_hv',l:'HB → HV (~)',fn:v=>Math.round(v*1.05),u:'HV ~'},
  ],
  energy:[
    {f:'j_cal',l:'J → cal',fn:v=>v*0.2388,u:'cal'},
    {f:'cal_j',l:'cal → J',fn:v=>v*4.1868,u:'J'},
    {f:'kj_kcal',l:'kJ → kcal',fn:v=>v*0.2388,u:'kcal'},
    {f:'kwh_kj',l:'kWh → kJ',fn:v=>v*3600,u:'kJ'},
    {f:'kj_kwh',l:'kJ → kWh',fn:v=>v/3600,u:'kWh'},
    {f:'j_ftlbf',l:'J → ft·lbf',fn:v=>v*0.7376,u:'ft·lbf'},
  ],
};

function updateUcOptions(){
  const cat=document.getElementById('uc-cat').value;
  const sel=document.getElementById('uc-f');
  sel.innerHTML=UC_OPTIONS[cat].map(o=>`<option value="${o.f}">${o.l}</option>`).join('');
  calcUc();
}

function calcUc(){
  const v=parseFloat(document.getElementById('uc-v').value)||0;
  const cat=document.getElementById('uc-cat')?.value||'length';
  const f=document.getElementById('uc-f').value;
  const opts=UC_OPTIONS[cat];
  if(!opts){return;}
  const opt=opts.find(o=>o.f===f);
  if(!opt){return;}
  const result=opt.fn(v);
  const r=typeof result==='number'?result.toFixed(6).replace(/\.?0+$/,''):result;
  document.getElementById('uc-r').innerHTML=`${v} → <b>${r} ${opt.u}</b>`;
}
function calcTl(){
  const n=+document.getElementById('tl-n').value||0,p=+document.getElementById('tl-p').value||0,m=+document.getElementById('tl-m').value||0;
  document.getElementById('tl-r').innerHTML=`מקסימום: <b>${(n+p).toFixed(4)}mm</b> · מינימום: <b>${(n-m).toFixed(4)}mm</b> · טווח: <b>${(p+m).toFixed(4)}mm</b> · אמצע: ${(n+(p-m)/2).toFixed(4)}mm`;
}
function calcTq(){
  const D=+document.getElementById('tq-d').value||0,F=+document.getElementById('tq-f').value*1000||0,K=+document.getElementById('tq-k').value||0.2;
  const T=(K*D*F/1000);
  document.getElementById('tq-r').innerHTML=`מומנט הידוק: <b>${T.toFixed(1)} N·m</b> · T = K(${K}) × D(${D}mm) × F(${F/1000}kN)`;
}



calcTh();calcDr();calcRpm();calcWt();updateUcOptions();calcTl();calcTq();
document.addEventListener('DOMContentLoaded',function(){var bb=document.getElementById('back-home-btn');if(bb)bb.style.display='none';});

// === CALC MODULE ===
function showCalc(id,btn){
  document.querySelectorAll('.calc-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.calc-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('calc-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

// ====== MACHINING ======
function calcMachining(){
  const matVc=document.getElementById('m-vc-mat').value;
  let vc=parseFloat(document.getElementById('m-vc').value)||120;
  if(matVc!=='custom') vc=parseFloat(matVc);
  document.getElementById('m-vc').value=vc;
  const d=parseFloat(document.getElementById('m-d').value)||50;
  const fn=parseFloat(document.getElementById('m-fn').value)||0.2;
  const ap=parseFloat(document.getElementById('m-ap').value)||2;
  const rpm=(1000*vc)/(Math.PI*d);
  const vf=rpm*fn;
  const mrr=vc*fn*ap*1000;
  document.getElementById('m-res1').innerHTML=
    `<b>RPM:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${rpm.toFixed(0)}</span><br>
     <b>Vf:</b> ${vf.toFixed(0)} mm/min<br>
     <b>MRR:</b> ${mrr.toFixed(0)} mm³/min<br>
     <small style="color:var(--muted)">RPM = 1000×Vc / (π×D)</small>`;
  document.getElementById('tc-rpm').value=rpm.toFixed(0);
  document.getElementById('tc-fn').value=fn;
  document.getElementById('fc-vc').value=vc;
  if(document.getElementById('fc-fn')){document.getElementById('fc-fn').value=fn;document.getElementById('fc-ap').value=ap;}
}

function calcMachiningTime(){
  const L=parseFloat(document.getElementById('tc-len').value)||200;
  const rpm=parseFloat(document.getElementById('tc-rpm').value)||764;
  const fn=parseFloat(document.getElementById('tc-fn').value)||0.2;
  const passes=parseInt(document.getElementById('tc-pass').value)||1;
  const vf=rpm*fn;
  const tc=(L/vf)*passes;
  const tcMin=tc.toFixed(2);
  const tcSec=(tc*60).toFixed(1);
  document.getElementById('m-res2').innerHTML=
    `<b>Vf:</b> ${vf.toFixed(0)} mm/min<br>
     <b>זמן עיבוד:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${tcMin} דקות</span> (${tcSec} שניות)<br>
     <b>${passes} מעברים:</b> סה"כ ${(tc*passes).toFixed(2)} דקות`;
}

function calcCuttingForce(){
  const sel=document.getElementById('fc-kc');
  const kc1=parseFloat(sel.value)||1500;
  const mc=parseFloat(sel.options[sel.selectedIndex].getAttribute('data-mc'))||0.25;
  const fn=parseFloat(document.getElementById('fc-fn').value)||0.2;
  const ap=parseFloat(document.getElementById('fc-ap').value)||2;
  const kr=Math.min(90,Math.max(10,parseFloat(document.getElementById('fc-kr').value)||90));
  const vc=parseFloat(document.getElementById('fc-vc').value)||120;
  const eta=(parseFloat(document.getElementById('fc-eta').value)||80)/100;
  // Sandvik: chip thickness hm = fn·sin(κr), kc = kc1·hm^(−mc); Fc = kc·ap·fn; Pc = vc·ap·fn·kc / (60·10³)
  const hm=fn*Math.sin(kr*Math.PI/180);
  const kc=kc1*Math.pow(hm,-mc);
  const Fc=kc*ap*fn;
  const Pc=vc*ap*fn*kc/60000;
  const Pm=Pc/eta;
  const col=Pm>15?'var(--red)':Pm>7?'var(--orange)':'var(--green)';
  document.getElementById('m-res3').innerHTML=
    `<b>kc:</b> ${kc.toFixed(0)} N/mm² <small style="color:var(--muted)">(hm = ${hm.toFixed(3)} mm)</small><br>
     <b>Fc:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${Fc.toFixed(0)} N</span><br>
     <b>הספק נטו בחיתוך:</b> ⁦${Pc.toFixed(2)} kW⁩<br>
     <b>הספק נדרש מהמנוע:</b> <span style="color:${col};font-weight:700">⁦${Pm.toFixed(2)} kW⁩</span><br>
     <small style="color:var(--muted)">kc = kc1 × hm^(−mc) · Fc = kc × ap × fn · Pc = Vc × ap × fn × kc / 60000</small>`;
}

function calcSineBarNew(){
  const Ls=[100,125,150,200,250];
  const L=parseFloat(document.getElementById('c-sb-l').value)||150;
  const a=parseFloat(document.getElementById('sb-a').value)||30;
  const h=L*Math.sin(a*Math.PI/180);
  document.getElementById('m-res4').innerHTML=
    `<b>h (גובה שקע):</b> <span style="color:var(--green);font-size:16px;font-weight:800">${h.toFixed(4)} mm</span><br>
     <small style="color:var(--muted)">h = ${L}mm × sin(${a}°) = ${h.toFixed(4)}mm</small>`;
}

function calcDrillTap(){
  const sv=document.getElementById('dr-size').value.split(',');
  const d=parseFloat(sv[0]),p=parseFloat(sv[1]);
  const depth=parseFloat(document.getElementById('dr-depth').value)||1.5;
  const mat=document.getElementById('dr-mat').value;
  const drillDiam=(d-p).toFixed(2);
  const depthMm=(d*depth).toFixed(1);
  const matMap={al:'Al — Vc=12-20 m/min',steel:'פלדת פחמן — Vc=15-24 m/min',ss:'SS 316 — Vc=4-5 m/min',ci:'ברזל יציקה — Vc=9-27 m/min'};
  document.getElementById('m-res5').innerHTML=
    `<b>קדח:</b> <span style="color:var(--green);font-size:16px;font-weight:800">⌀${drillDiam}mm</span><br>
     <b>עומק הברגה:</b> ${depthMm}mm (${depth}×D)<br>
     <b>עומק קידוח:</b> ${(d*depth+4*p).toFixed(1)}mm (ללא חוד המקדח)<br>
     <b>חומר:</b> <span style="color:var(--muted)">${matMap[mat]}</span>`;
}

function calcRpmToVc(){
  const rpm=parseFloat(document.getElementById('rv-rpm').value)||1000;
  const d=parseFloat(document.getElementById('rv-d').value)||50;
  const vc=(Math.PI*d*rpm)/1000;
  document.getElementById('m-res6').innerHTML=
    `<b>Vc:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${vc.toFixed(1)} m/min</span><br>
     <b>=${(vc/60).toFixed(2)} m/s</b>`;
}

function copyRpmToTime(){
  const r1=document.getElementById('m-res1').innerText;
  const m=r1.match(/RPM:\s*([\d.]+)/);
  if(m){document.getElementById('tc-rpm').value=parseFloat(m[1]).toFixed(0);calcMachiningTime();}
}
function copyVcToForce(){
  const vc=document.getElementById('m-vc').value;
  document.getElementById('fc-vc').value=vc;calcCuttingForce();
}

// ====== MECHANICS ======
function calcShaftFull(){
  const P=parseFloat(document.getElementById('sh-p').value)||7.5;
  const n=parseFloat(document.getElementById('sh-n').value)||1450;
  const tau_sel=parseFloat(document.getElementById('sh-tau').value)||60;
  const tau_c=parseFloat(document.getElementById('sh-tau-c').value)||60;
  const tau=tau_sel||tau_c;
  const SF=parseFloat(document.getElementById('sh-sf').value)||2;
  const T=(P*60*1000)/(2*Math.PI*n);
  const tau_allow=tau/SF;
  const d=Math.pow((16*T)/(Math.PI*tau_allow),1/3);
  const d_std=[10,12,15,17,20,25,30,35,40,45,50,55,60,70,80,90,100];
  const d_round=d_std.find(x=>x>=d)||Math.ceil(d/5)*5;
  document.getElementById('mec-res1').innerHTML=
    `<b>T:</b> ${T.toFixed(1)} N·m<br>
     <b>d מינימום:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${d.toFixed(1)} mm</span><br>
     <b>מידה תקנית:</b> <span style="color:var(--yellow,#fde047);font-weight:700">⌀${d_round}mm</span><br>
     <small style="color:var(--muted)">τ_allow=${tau_allow.toFixed(0)} MPa</small>`;
}

function calcBeamFull(){
  const type=document.getElementById('c-bm-type').value;
  const L=parseFloat(document.getElementById('c-bm-l').value)||500;
  const F=parseFloat(document.getElementById('bm-f').value)||1000;
  const E=parseFloat(document.getElementById('bm-e').value)||210;
  const I=parseFloat(document.getElementById('bm-i').value)||100000;
  const c=parseFloat(document.getElementById('bm-c').value)||25;
  let Mmax,delta,label;
  switch(type){
    case 'ss_center': Mmax=F*L/4; delta=F*Math.pow(L,3)/(48*E*1000*I); label='Simply Supported - P Center'; break;
    case 'ss_udl':    Mmax=F*L/8; delta=5*F*Math.pow(L,3)/(384*E*1000*I); label='Simply Supported - UDL'; break;
    case 'cant_end':  Mmax=F*L;   delta=F*Math.pow(L,3)/(3*E*1000*I); label='Cantilever - P End'; break;
    case 'cant_udl':  Mmax=F*L/2; delta=F*Math.pow(L,3)/(8*E*1000*I); label='Cantilever - UDL'; break;
    default:          Mmax=F*L/4; delta=F*Math.pow(L,3)/(48*E*1000*I); label='';
  }
  const sigma=(Mmax*c)/I;
  document.getElementById('mec-res2').innerHTML=
    `<b>${label}</b><br>
     <b>M_max:</b> ${(Mmax/1000).toFixed(2)} N·m<br>
     <b>σ_max:</b> <span style="color:var(--green);font-size:15px;font-weight:800">${sigma.toFixed(1)} MPa</span><br>
     <b>δ_max:</b> <span style="color:var(--yellow,#fde047);font-weight:700">${delta.toFixed(3)} mm</span>`;
}

function calcHertz(){
  const type=document.getElementById('hz-type').value;
  const F=parseFloat(document.getElementById('hz-f').value)||1000;
  const R1=parseFloat(document.getElementById('hz-r1').value)||10;
  const R2=parseFloat(document.getElementById('hz-r2').value)||99999;
  const E=parseFloat(document.getElementById('hz-e').value)||210;
  const nu=parseFloat(document.getElementById('hz-nu').value)||0.3;
  const Estar=E*1000/(2*(1-nu*nu));
  const R2eff=R2>9000?1e12:R2;
  const Rstar=1/(1/R1+1/R2eff);
  let p0,a,res;
  if(type==='sphere_flat'||type==='sphere_sphere'){
    a=Math.pow((3*F*Rstar)/(4*Estar),1/3);
    p0=(3*F)/(2*Math.PI*a*a);
    res=`<b>a (רדיוס מגע):</b> ${a.toFixed(3)} mm<br><b>p₀ (לחץ מקסימום):</b> <span style="color:var(--green);font-size:15px;font-weight:800">${(p0/1).toFixed(0)} MPa</span>`;
  } else {
    const b=Math.pow((4*F*Rstar)/(Math.PI*Estar),0.5);
    p0=(2*F)/(Math.PI*b);
    res=`<b>b (רוחב מגע):</b> ${b.toFixed(3)} mm<br><b>p₀ (לחץ מקסימום):</b> <span style="color:var(--green);font-size:15px;font-weight:800">${p0.toFixed(0)} MPa</span>`;
  }
  document.getElementById('mec-res3').innerHTML=res;
}

function shapeChangeCalc(){
  const sh=document.getElementById('wt-sh').value;
  const unitEl=document.getElementById('wt-unit');
  const unit=unitEl?unitEl.value:'mm';
  const u = unit==='in' ? '(inch)' : '(mm)';
  const l1=document.getElementById('wt-l1');
  const l2=document.getElementById('wt-l2');
  const l3=document.getElementById('wt-l3');
  const g3=document.getElementById('wt-g3');
  const g4=document.getElementById('wt-g4');
  switch(sh){
    case 'bar':   l1.textContent='קוטר '+u; l2.textContent='אורך '+u; g3.style.display='none'; g4.style.display='none'; break;
    case 'rect':  l1.textContent='רוחב '+u; l2.textContent='גובה '+u; l3.textContent='אורך '+u; g3.style.display='block'; g4.style.display='none'; break;
    case 'tube':  l1.textContent='קוטר חיצוני '+u; l2.textContent='אורך '+u; l3.textContent='עובי דופן '+u; g3.style.display='block'; g4.style.display='none'; break;
    case 'plate': l1.textContent='אורך '+u; l2.textContent='רוחב '+u; l3.textContent='עובי '+u; g3.style.display='block'; g4.style.display='none'; break;
    case 'hex':   l1.textContent='מקצה למקצה '+u; l2.textContent='אורך '+u; g3.style.display='none'; g4.style.display='none'; break;
    case 'ring':  l1.textContent='OD '+u; l2.textContent='אורך '+u; l3.textContent='עובי דופן '+u; g3.style.display='block'; g4.style.display='none'; break;
  }
  calcWtNew();
}

function calcWtNew(){
  const sh=document.getElementById('wt-sh').value;
  const unitEl=document.getElementById('wt-unit');
  const unit=unitEl?unitEl.value:'mm';
  const toMM = unit==='in' ? 25.4 : 1;
  const d1=(parseFloat(document.getElementById('wt-d1').value)||50)*toMM;
  const d2=(parseFloat(document.getElementById('wt-d2').value)||100)*toMM;
  const d3=(parseFloat(document.getElementById('wt-d3').value)||5)*toMM;
  const d4=(parseFloat(document.getElementById('wt-d4').value)||30)*toMM;
  const qty=parseInt(document.getElementById('wt-qty').value)||1;
  const rho=parseFloat(document.getElementById('wt-mt').value)||7.85;
  let vol=0;
  switch(sh){
    case 'bar':  vol=Math.PI*Math.pow(d1/2,2)*d2; break;
    case 'rect': vol=d1*d2*d3; break;
    case 'tube': vol=Math.PI*(Math.pow(d1/2,2)-Math.pow(d1/2-d3,2))*d2; break;
    case 'plate':vol=d1*d2*d3; break;
    case 'hex':  vol=Math.pow(d1,2)*Math.sqrt(3)/2*d2; break;
    case 'ring': vol=Math.PI*(Math.pow(d1/2,2)-Math.pow(d1/2-d3,2))*d2; break;
  }
  const massEach=vol*rho*1e-6;
  const massTotal=massEach*qty;
  document.getElementById('mec-res4').innerHTML=
    `<b>נפח ליחידה:</b> ${(vol/1000).toFixed(1)} cm³<br>
     <b>משקל ליחידה:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${massEach.toFixed(3)} kg</span> (${(massEach*1000).toFixed(1)} גרם)<br>
     ${qty>1?`<b>משקל כולל (${qty} יח\'):</b> <span style="color:var(--orange);font-size:16px;font-weight:800">${massTotal.toFixed(3)} kg</span><br>`:''}
     <span style="color:var(--muted);font-size:11px">ρ=${rho} g/cm³${unit==='in'?' · מידות הוזנו באינץ\' והומרו ל-mm':''}</span>`;
}

function calcTorque(){
  const sv=document.getElementById('tq-size').value.split(',');
  const d=parseFloat(sv[0]),p=parseFloat(sv[1]);
  const gv=document.getElementById('tq-grade').value.split(',');
  const fy=parseFloat(gv[0]);
  const K=parseFloat(document.getElementById('tq-k').value)||0.20;
  const pct=(parseFloat(document.getElementById('tq-pct').value)||70)/100;
  const As=Math.PI/4*Math.pow(d-0.9382*p,2);
  const F=As*fy*pct;
  const T=K*F*d/1000;
  document.getElementById('mec-res5').innerHTML=
    `<b>As:</b> ${As.toFixed(1)} mm²<br>
     <b>F (כוח הידוק):</b> ${(F/1000).toFixed(2)} kN<br>
     <b>T הידוק:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${T.toFixed(1)} N·m</span>`;
}

// ====== GEARS ======
function calcGearNew(){
  const m=parseFloat(document.getElementById('c-gr-m').value)||2;
  const z=parseInt(document.getElementById('c-gr-z').value)||20;
  const a=parseFloat(document.getElementById('c-gr-a').value)||20;
  const b=parseFloat(document.getElementById('c-gr-b').value)||30;
  const d=m*z; const da=d+2*m; const df=d-2.5*m; const rb=d/2*Math.cos(a*Math.PI/180);
  document.getElementById('gr-res1').innerHTML=
    `<b>d (PCD):</b> <span style="color:var(--green);font-weight:800">${d.toFixed(1)} mm</span><br>
     <b>da (OD):</b> ${da.toFixed(1)} mm · <b>df (root):</b> ${df.toFixed(1)} mm<br>
     <b>rb (base):</b> ${rb.toFixed(2)} mm · <b>p (pitch):</b> ${(Math.PI*m).toFixed(3)} mm`;
}

function calcGearPairNew(){
  const m=parseFloat(document.getElementById('c-gp-m').value)||2;
  const z1=parseInt(document.getElementById('c-gp-z1').value)||18;
  const z2=parseInt(document.getElementById('c-gp-z2').value)||54;
  const P=parseFloat(document.getElementById('gp-p').value)||5;
  const n1=parseFloat(document.getElementById('c-gp-n1').value)||1450;
  const ratio=z2/z1; const n2=n1/ratio;
  const T1=(P*60*1000)/(2*Math.PI*n1);
  const d1=m*z1; const Ft=(T1*1000)/(d1/2);
  const c=(m*(z1+z2))/2;
  document.getElementById('gr-res2').innerHTML=
    `<b>i (יחס):</b> ${ratio.toFixed(3)}<br>
     <b>n₂:</b> ${n2.toFixed(0)} RPM · <b>C:</b> ${c.toFixed(1)} mm<br>
     <b>T₁:</b> ${T1.toFixed(1)} N·m · <b>Ft:</b> <span style="color:var(--green);font-weight:800">${Ft.toFixed(0)} N</span>`;
  document.getElementById('c-gl-ft').value=Ft.toFixed(0);
}

function calcGearLewisNew(){
  const m=parseFloat(document.getElementById('c-gl-m').value)||2;
  const b=parseFloat(document.getElementById('c-gl-b').value)||30;
  const Ft=parseFloat(document.getElementById('c-gl-ft').value)||2000;
  const Y=parseFloat(document.getElementById('c-gl-y').value)||0.308;
  const Kv=parseFloat(document.getElementById('c-gl-kv').value)||1.3;
  const sigma=(Ft*Kv)/(m*b*Y);
  const col='var(--text)';
  document.getElementById('gr-res3').innerHTML=
    `<b>σ_b (Lewis):</b> <span style="color:${col};font-size:16px;font-weight:800">${sigma.toFixed(1)} MPa</span><br>
     <small style="color:var(--muted)">σ = Ft·Kv / (m·b·Y) | Y=${Y}<br>השווה למאמץ המותר של החומר שלך</small>`;
}

function calcRackNew(){
  const m=parseFloat(document.getElementById('c-rp-m').value)||2;
  const z=parseInt(document.getElementById('c-rp-z').value)||20;
  const n=parseFloat(document.getElementById('c-rp-n').value)||100;
  const d=m*z;
  const v=(Math.PI*d*n)/60000;
  document.getElementById('gr-res4').innerHTML=
    `<b>d Pinion:</b> ${d} mm<br>
     <b>מהירות Linear:</b> <span style="color:var(--green);font-weight:800">${v.toFixed(3)} m/s</span><br>
     <span style="color:var(--muted);font-size:11px">= ${(v*1000).toFixed(0)} mm/s · ${(v*60).toFixed(2)} m/min</span>`;
}

function calcPlanetaryNew(){
  const zS=parseInt(document.getElementById('c-pl-zs').value)||20;
  const zP=parseInt(document.getElementById('c-pl-zp').value)||20;
  const n=parseFloat(document.getElementById('c-pl-n').value)||1450;
  const P=parseFloat(document.getElementById('pl-p').value)||5;
  const zR=zS+2*zP;
  const i=1+zR/zS;
  const nOut=n/i;
  const Tout=(P*60*1000)/(2*Math.PI*nOut);
  document.getElementById('gr-res5').innerHTML=
    `<b>zR (Ring):</b> ${zR}<br>
     <b>i:</b> ${i.toFixed(3)} · <b>n_out:</b> ${nOut.toFixed(0)} RPM<br>
     <b>T_out:</b> <span style="color:var(--green);font-weight:800">${Tout.toFixed(1)} N·m</span>`;
}

function copyFtToLewis(){
  const r2=document.getElementById('gr-res2').innerText;
  const m=r2.match(/Ft:\s*([\d.]+)/);
  if(m){document.getElementById('c-gl-ft').value=parseFloat(m[1]).toFixed(0);calcGearLewisNew();}
}

// ====== BEARINGS ======
function calcBearFull2(){
  const C=parseFloat(document.getElementById('c-bc-c').value)||25.5;
  const Fr=parseFloat(document.getElementById('c-bc-fr').value)||5000;
  const Fa=parseFloat(document.getElementById('c-bc-fa').value)||1000;
  const e=parseFloat(document.getElementById('c-bc-e').value)||0.30;
  const Y=parseFloat(document.getElementById('c-bc-y').value)||1.8;
  const n=parseFloat(document.getElementById('c-bc-n').value)||1450;
  const p=parseFloat(document.getElementById('c-bc-type').value)||3;
  const ratio=Fa/Fr;
  const P=ratio>e?0.56*Fr+Y*Fa:Fr;
  const L10h=(1e6/(60*n))*Math.pow((C*1000)/P,p);
  const col=L10h>20000?'var(--green)':L10h>5000?'var(--orange)':'var(--red)';
  document.getElementById('br-res1').innerHTML=
    `<b>Fa/Fr:</b> ${ratio.toFixed(3)} ${ratio>e?'> e → X=0.56':'≤ e → X=1'}<br>
     <b>P:</b> ${(P/1000).toFixed(2)} kN<br>
     <b>L10h:</b> <span style="color:${col};font-size:16px;font-weight:800">${L10h.toFixed(0)} שעות</span><br>
     <small style="color:var(--muted)">${L10h>20000?'✅ טוב':L10h>5000?'⚠️ סביר':'❌ קצר — שקול C גדול יותר'}</small>`;
}

function calcNdm2(){
  const d=parseFloat(document.getElementById('c-ndm-d').value)||25;
  const D=parseFloat(document.getElementById('c-ndm-D').value)||52;
  const n=parseFloat(document.getElementById('c-ndm-n').value)||12000;
  const dm=(d+D)/2;
  const ndm=dm*n;
  let lub='',col='var(--green)';
  if(ndm<50000){lub='גריז (Grease) — ✅';col='var(--green)';}
  else if(ndm<250000){lub='גריז / שמן — ⚠️ תלוי';col='var(--yellow,#fde047)';}
  else{lub='שמן (Oil) נדרש! — ❌ גריז לא מספיק';col='var(--red)';}
  document.getElementById('br-res2').innerHTML=
    `<b>dm:</b> ${dm.toFixed(1)} mm<br>
     <b>ndm:</b> <span style="color:${col};font-size:16px;font-weight:800">${ndm.toFixed(0)}</span><br>
     <b>סיכה:</b> ${lub}`;
}

function decodeBear2(){
  const num=document.getElementById('bc-num2').value.trim().toUpperCase();
  if(!num){document.getElementById('br-res3').innerHTML='הכנס מספר מסב';return;}
  const typeMap={'6':'Deep Groove Ball','7':'Angular Contact Ball','N':'Cylindrical Roller','NU':'Cylindrical Roller','NN':'Double Row Cylindrical','23':'Spherical Roller','22':'Spherical Roller','32':'Tapered Roller','51':'Thrust Ball','53':'Thrust Ball'};
  const suffMap={'2RS':'Sealed both sides (Rubber)','ZZ':'Shielded both sides (Metal)','2Z':'Shielded both sides','RS':'Sealed one side','Z':'Shielded one side','C3':'Clearance C3 (loose)','C2':'Clearance C2 (tight)','P5':'Precision P5','P4':'Precision P4','B':'40° contact angle','P':'15° contact angle','NR':'Snap Ring Groove'};
  let type='',code='',suf=[];
  const pfx=num.match(/^([A-Z]+)/);
  const dig=num.match(/(\d{2,4})/);
  if(pfx) type=typeMap[pfx[1]]||pfx[1];
  else if(dig){ const t=num.charAt(0); type=typeMap[t]||'Unknown'; }
  if(dig){
    const dc=dig[1];
    if(dc.length===4){const s=parseInt(dc.substring(0,2));const bs=parseInt(dc.substring(2))*5;type+=' | Series '+s+' | bore '+bs+'mm';}
    else if(dc.length>=2){const s=parseInt(dc.charAt(0));const bcode=parseInt(dc.substring(1));
      let bore=bcode<=3?[10,12,15,17][bcode]:bcode*5;
      type+=' | Series '+s+' | bore '+bore+'mm';}
  }
  for(const [s,d2] of Object.entries(suffMap)){if(num.includes(s))suf.push(d2);}
  document.getElementById('br-res3').innerHTML=
    `<b style="color:var(--cyan,#67e8f9)">${num}</b><br><b>סוג:</b> ${type||'?'}<br>`+
    (suf.length?suf.map(s=>`<span class="mc-badge b-blue">${s}</span>`).join(' '):'');
}

// ====== SPRINGS ======
function calcSpringComp(){
  const d=parseFloat(document.getElementById('sp2-d').value)||3;
  const D=parseFloat(document.getElementById('sp2-D').value)||25;
  const n=parseFloat(document.getElementById('sp2-n').value)||8;
  const G=parseFloat(document.getElementById('sp2-G').value)||80;
  const F=parseFloat(document.getElementById('sp2-f').value)||100;
  const Lf=parseFloat(document.getElementById('sp2-lf').value)||80;
  const C=D/d;
  const Kw=(4*C-1)/(4*C-4)+0.615/C;
  const k=(G*1000*Math.pow(d,4))/(8*Math.pow(D,3)*n);
  const delta=F/k;
  const tau=Kw*(8*F*D)/(Math.PI*Math.pow(d,3));
  const Ls=(n+2)*d;
  const col=tau>800?'var(--red)':tau>600?'var(--orange)':'var(--green)';
  document.getElementById('sp-res1').innerHTML=
    `<b>k (קשיחות):</b> <span style="color:var(--green);font-size:15px;font-weight:800">${k.toFixed(2)} N/mm</span><br>
     <b>δ בF=${F}N:</b> ${delta.toFixed(2)} mm · <b>Ls:</b> ${Ls.toFixed(1)} mm<br>
     <b>τ (Wahl):</b> <span style="color:${col};font-weight:700">${tau.toFixed(0)} MPa</span> | C=${C.toFixed(1)} Kw=${Kw.toFixed(3)}`;
}

function calcTorsionSprNew(){
  const d=parseFloat(document.getElementById('st2-d').value)||3;
  const D=parseFloat(document.getElementById('st2-D').value)||25;
  const n=parseFloat(document.getElementById('st2-n').value)||8;
  const E=parseFloat(document.getElementById('st2-E').value)||207;
  const T=parseFloat(document.getElementById('st2-T').value)||500;
  const k=(E*1000*Math.pow(d,4))/(64*D*n);
  const theta=T/k*180/Math.PI;
  const sigma=(32*T)/(Math.PI*Math.pow(d,3));
  document.getElementById('sp-res2').innerHTML=
    `<b>k_T:</b> ${k.toFixed(2)} N·mm/°<br>
     <b>θ בT=${T}N·mm:</b> ${theta.toFixed(2)}°<br>
     <b>σ:</b> ${sigma.toFixed(0)} MPa`;
}

function calcBelleville(){
  const OD=parseFloat(document.getElementById('bv-od').value)||50;
  const ID=parseFloat(document.getElementById('bv-id').value)||25.4;
  const t=parseFloat(document.getElementById('bv-t').value)||2;
  const h0=parseFloat(document.getElementById('bv-h').value)||1.8;
  const E=parseFloat(document.getElementById('bv-e').value)||210;
  const arr=document.getElementById('bv-arr').value;
  const ratio=OD/ID;
  const K1=((ratio-1)/ratio)/((ratio+1)/(ratio-1)-2/Math.log(ratio));
  const Emod=E*1000;
  const deltaFull=h0;
  const F=(4*Emod/(1-0.3*0.3))*Math.pow(t,4)/(K1*Math.pow(OD/2,2))*deltaFull/t*((deltaFull/t-0.5)*deltaFull/t+1)*0.001;
  let Fout=F,note='';
  if(arr==='2p'){Fout=F*2;note='מקביל ×2 → כפול כוח';}
  else if(arr==='2s'){Fout=F;note='טורי ×2 → כפול תזוזה';}
  else if(arr==='4p'){Fout=F*4;note='מקביל ×4';}
  document.getElementById('sp-res3').innerHTML=
    `<b>F (צלחת אחת, נסיגה מלאה):</b> ~${F.toFixed(0)} N<br>
     <b>סידור:</b> ${Fout.toFixed(0)} N<br>
     <small style="color:var(--muted)">${note||'יחידה'} | h₀/t=${(h0/t).toFixed(2)}</small>`;
}

// ====== QUALITY ======
function calcCpkFull(){
  const usl=parseFloat(document.getElementById('c-cpk-usl').value)||10.1;
  const lsl=parseFloat(document.getElementById('c-cpk-lsl').value)||9.9;
  const mean=parseFloat(document.getElementById('c-cpk-mean').value)||10.02;
  const std=parseFloat(document.getElementById('cpk-std').value)||0.015;
  const cpu=(usl-mean)/(3*std);
  const cpl=(mean-lsl)/(3*std);
  const cpk=Math.min(cpu,cpl);
  const cp=(usl-lsl)/(6*std);
  const col=cpk>=1.67?'var(--green)':cpk>=1.33?'var(--yellow,#fde047)':cpk>=1.0?'var(--orange)':'var(--red)';
  const grade=cpk>=1.67?'Six Sigma ✅':cpk>=1.33?'✅ מקובל':cpk>=1.0?'⚠️ גבולי':'❌ לא מסוגל';
  document.getElementById('qc-res1').innerHTML=
    `<b>Cp:</b> ${cp.toFixed(3)} · <b>Cpu:</b> ${cpu.toFixed(3)} · <b>Cpl:</b> ${cpl.toFixed(3)}<br>
     <b>Cpk:</b> <span style="color:${col};font-size:18px;font-weight:800">${cpk.toFixed(3)}</span> — ${grade}`;
  document.getElementById('dpmo-cpk').value=cpk.toFixed(3);
  calcDPMOFull();
}

function calcDPMOFull(){
  const cpk=parseFloat(document.getElementById('dpmo-cpk').value)||1.33;
  const opp=parseInt(document.getElementById('dpmo-opp').value)||1;
  const z=cpk*3;
  const defect_rate=0.5*(1-erf(z/Math.sqrt(2)));
  const dpmo=defect_rate*1e6/opp;
  const sigma_lvl=z;
  function erf(x){const a=[0.254829592,-0.284496736,1.421413741,-1.453152027,1.061405429],p=0.3275911;const t=1/(1+p*Math.abs(x));const y=1-(((((a[4]*t+a[3])*t)+a[2])*t+a[1])*t+a[0])*t*Math.exp(-x*x);return x<0?-y:y;}
  const col=dpmo<3.4?'var(--green)':dpmo<233?'var(--yellow,#fde047)':dpmo<6210?'var(--orange)':'var(--red)';
  document.getElementById('qc-res2').innerHTML=
    `<b>Z:</b> ${z.toFixed(3)}σ<br>
     <b>DPMO:</b> <span style="color:${col};font-size:16px;font-weight:800">${dpmo.toFixed(1)}</span><br>
     <b>Yield:</b> ${(100-dpmo/10000).toFixed(4)}%`;
}

function calcGRRFull(){
  const EV=parseFloat(document.getElementById('grr-ev').value)||0.03;
  const AV=parseFloat(document.getElementById('grr-av').value)||0.02;
  const TV=parseFloat(document.getElementById('grr-tv').value)||0.12;
  const tol=parseFloat(document.getElementById('c-grr-tol').value)||0.2;
  const GRR=Math.sqrt(EV*EV+AV*AV);
  const pct_tv=GRR/TV*100;
  const pct_tol=GRR/tol*100;
  const col=pct_tol<=10?'var(--green)':pct_tol<=30?'var(--orange)':'var(--red)';
  const grade=pct_tol<=10?'✅ מצוין':pct_tol<=30?'⚠️ תלוי יישום':'❌ לא מקובל';
  document.getElementById('qc-res3').innerHTML=
    `<b>GRR:</b> ${GRR.toFixed(4)}<br>
     <b>%GRR/TV:</b> ${pct_tv.toFixed(1)}%<br>
     <b>%GRR/Tol:</b> <span style="color:${col};font-size:16px;font-weight:800">${pct_tol.toFixed(1)}%</span> — ${grade}`;
}

function calcTURFull(){
  const tol=parseFloat(document.getElementById('c-tur-tol').value)||0.1;
  const U=parseFloat(document.getElementById('c-tur-u').value)||0.005;
  const tur=tol/(2*U);
  const col=tur>=4?'var(--green)':tur>=2?'var(--orange)':'var(--red)';
  document.getElementById('qc-res4').innerHTML=
    `<b>TUR:</b> <span style="color:${col};font-size:18px;font-weight:800">${tur.toFixed(2)} : 1</span><br>
     <small>${tur>=4?'✅ ANSI Z540.3':tur>=2?'⚠️ ILAC G8':'❌ כלי מדידה לא מתאים'}</small>`;
}

function calcAQLFull(){
  // ISO 2859-1 / MIL-STD-105E, single sampling, normal inspection (table II-A). Letters A..R without I and O.
  var en='he'==='en';
  var N=parseInt(document.getElementById('c-aql-n').value)||100;
  var aql=document.getElementById('aql-q').value, key=String(parseFloat(aql));
  var level=document.getElementById('aql-lvl').value;
  var L='ABCDEFGHJKLMNPQR'.split('');
  var size=[2,3,5,8,13,20,32,50,80,125,200,315,500,800,1250,2000];
  var top=[8,15,25,50,90,150,280,500,1200,3200,10000,35000,150000,500000,Infinity];
  var codes={I:'AABCCDEFGHJKLMN',II:'ABCDEFGHJKLMNPQ',III:'BCDEFGHJKLMNPQR'}[level];
  var zero={'0.065':10,'0.25':7,'1':4,'0.1':9,'0.15':8,'0.4':6,'0.65':5,'1.5':3,'2.5':2,'4':1,'6.5':0}[key]; // letter whose plan has Ac = 0
  var acs=[1,2,3,5,7,10,14,21];
  var r=0; while(N>top[r]) r++;
  var code=codes[r], i=L.indexOf(code), k=i-zero, j, ac;
  if(k<=1){ j=zero; ac=0; }                 // arrow to the Ac = 0 plan
  else if(k===2){ j=zero+3; ac=1; }         // arrow down to the Ac = 1 plan
  else if(k<=10){ j=i; ac=acs[k-3]; }
  else { j=zero+10; ac=21; }                // arrow up to the last plan
  var n=size[j], all=n>=N, moved=j!==i;
  var G='<span style="color:var(--green);font-size:16px;font-weight:800">';
  var h='<b>'+(en?'Code letter:':'אות קוד:')+'</b> '+code;
  if(all){ h+='<br>'+G+(en?'Inspect all '+N+' parts':'בודקים את כל '+N+' החלקים')+'</span><br>'+(en?'The plan needs a sample as large as the lot.':'התוכנית דורשת מדגם בגודל המנה.'); }
  else {
    h+=' &nbsp;|&nbsp; <b>'+(en?'Sample size:':'גודל המדגם:')+'</b> '+G+'\u2066n = '+n+'\u2069</span><br>'+
      '<b>'+(en?'Accept':'מקבלים')+'</b> '+(en?(ac===0?'only with no defectives':'with up to '+ac+' defective'):(ac===0?'רק בלי פגומים':ac===1?'עד פגום אחד':'עד '+ac+' פגומים'))+' &nbsp;|&nbsp; <b>'+(en?'Reject':'דוחים')+'</b> '+(en?'from '+(ac+1):'מ-'+(ac+1)+' ומעלה');
    if(moved) h+='<br><small>'+(en?'The table arrow points to the plan of letter '+L[j]+'.':'חץ בטבלה מפנה לתוכנית של האות '+L[j]+'.')+'</small>';
  }
  h+='<br><small style="color:var(--muted)">'+(en?'Single sampling, normal inspection, ISO 2859-1. ':'דגימה יחידה, בדיקה רגילה, לפי \u2066ISO 2859-1\u2069. ')+'\u2066AQL '+key+'%\u2069, '+(en?'level ':'רמה ')+'\u2066'+level+'\u2069, \u2066N = '+N+'\u2069. '+(en?'Confirm against the edition in your contract.':'מאמתים מול המהדורה שבחוזה.')+'</small>';
  document.getElementById('qc-res5').innerHTML=h;
}


function calcFMEAFull(){
  const S=parseInt(document.getElementById('c-fm-s').value)||7;
  const O=parseInt(document.getElementById('c-fm-o').value)||5;
  const D=parseInt(document.getElementById('c-fm-d').value)||6;
  const RPN=S*O*D;
  const col=RPN>=200?'var(--red)':RPN>=100?'var(--orange)':RPN>=50?'var(--yellow,#fde047)':'var(--green)';
  const action=RPN>=200?'⛔ נדרשת פעולה מיידית!':RPN>=100?'⚠️ נדרש שיפור':RPN>=50?'📋 בדוק':'✅ מקובל';
  document.getElementById('qc-res6').innerHTML=
    `<b>RPN:</b> <span style="color:${col};font-size:24px;font-weight:800">${RPN}</span><br>
     <b>= S${S} × O${O} × D${D}</b><br>
     <span style="color:${col}">${action}</span>`;
}

function copyCpkToDpmo(){calcDPMOFull();}

// ====== COSTS ======
function calcPricingFull(){
  const mat=parseFloat(document.getElementById('pr-mat').value)||25;
  const wt=parseFloat(document.getElementById('pr-wt').value)||0.5;
  const tm=parseFloat(document.getElementById('pr-tm').value)||30;
  const mh=parseFloat(document.getElementById('pr-mh').value)||120;
  const setup=parseFloat(document.getElementById('pr-setup').value)||20;
  const qty=parseFloat(document.getElementById('pr-qty').value)||50;
  const oh=(parseFloat(document.getElementById('pr-oh').value)||30)/100;
  const mg=(parseFloat(document.getElementById('pr-mg').value)||20)/100;
  const matCost=mat*wt;
  const machCost=(tm/60)*mh;
  const setupCost=(setup/60)*mh/qty;
  const direct=matCost+machCost+setupCost;
  const total=direct*(1+oh)*(1+mg);
  document.getElementById('pr-res1').innerHTML=
    `<b>חומר:</b> ₪${matCost.toFixed(2)} · <b>מכונה:</b> ₪${machCost.toFixed(2)} · <b>הכנה:</b> ₪${setupCost.toFixed(2)}<br>
     <b>עלות ישירה:</b> ₪${direct.toFixed(2)}<br>
     <b>מחיר מכירה:</b> <span style="color:var(--green);font-size:16px;font-weight:800">₪${total.toFixed(2)}</span>`;
  document.getElementById('uc2-prod').value=total.toFixed(2);
}

function calcBOMFull(){
  const mat=parseFloat(document.getElementById('bm2-mat').value)||200;
  const lab=parseFloat(document.getElementById('bm2-lab').value)||150;
  const buy=parseFloat(document.getElementById('bm2-buy').value)||80;
  const oh=(parseFloat(document.getElementById('bm2-oh').value)||35)/100;
  const scr=(parseFloat(document.getElementById('bm2-scr').value)||3)/100;
  const direct=mat+lab+buy;
  const total=direct*(1+oh)*(1+scr);
  document.getElementById('pr-res2').innerHTML=
    `<b>ישיר:</b> ₪${direct.toFixed(2)}<br>
     <b>+תקורה+פסולת:</b> <span style="color:var(--green);font-size:16px;font-weight:800">₪${total.toFixed(2)}</span>`;
}

function calcUCFull(){
  const prod=parseFloat(document.getElementById('uc2-prod').value)||50;
  const tgt=parseFloat(document.getElementById('uc2-tgt').value)||80;
  const qty=parseFloat(document.getElementById('uc2-qty').value)||100;
  const ship=parseFloat(document.getElementById('uc2-ship').value)||2;
  const uc=prod+ship;
  const margin=(tgt-uc)/tgt*100;
  const total=uc*qty;
  const col=margin>20?'var(--green)':margin>10?'var(--yellow,#fde047)':'var(--red)';
  document.getElementById('pr-res3').innerHTML=
    `<b>עלות יחידה:</b> ₪${uc.toFixed(2)}<br>
     <b>שולי רווח:</b> <span style="color:${col};font-size:16px;font-weight:800">${margin.toFixed(1)}%</span><br>
     <b>סה"כ ${qty} יחידות:</b> ₪${total.toFixed(0)}`;
}

function copyProdToCost(){calcUCFull();}

// ====== FLUIDS ======
function calcHydroFull(){
  const type=document.getElementById('hy-type').value;
  const P=parseFloat(document.getElementById('c-hy-p').value)||100;
  const d=parseFloat(document.getElementById('c-hy-d').value)||50;
  const Q=parseFloat(document.getElementById('c-hy-q').value)||20;
  const eta=(parseFloat(document.getElementById('hy-eta').value)||85)/100;
  const A=Math.PI*Math.pow(d/2,2);
  let res='';
  if(type==='pressure'){
    const F=P*1e5*A*1e-6;
    const v=(Q/60000)/A*1000;
    res=`<b>כוח:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${(F/1000).toFixed(2)} kN</span><br><b>מהירות בוכנה:</b> ${v.toFixed(0)} mm/s`;
  } else if(type==='flow'){
    const v=(Q/60000)/A*1000;
    res=`<b>מהירות:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${v.toFixed(2)} m/s</span><br><b>= ${(v*1000).toFixed(0)} mm/s</b>`;
  } else {
    const kw=P*Q*1e5/60/1000000/eta;
    res=`<b>הספק משאבה:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${kw.toFixed(2)} kW</span>`;
  }
  document.getElementById('fl-res1').innerHTML=res;
}

function calcORingFull(){
  const d=parseFloat(document.getElementById('or-d').value)||3.5;
  const id=parseFloat(document.getElementById('c-or-id').value)||50;
  const app=document.getElementById('or-app').value;
  const mat=document.getElementById('or-mat').value;
  const compMap={'static_face':{min:15,max:30},'static_radial':{min:10,max:25},'dynamic':{min:10,max:20}};
  const comp=compMap[app]||{min:15,max:25};
  const groove_d=d*(1-comp.min/100);
  const groove_max=d*(1-comp.max/100);
  const matMap={NBR:'-40 עד 120°C · שמן/דלק',EPDM:'-40 עד 150°C · מים/גז',FKM:'-20 עד 200°C · כימיקלים',Silicone:'-60 עד 200°C · טמפ\' גבוהה'};
  document.getElementById('fl-res2').innerHTML=
    `<b>כיווץ:</b> ${comp.min}-${comp.max}%<br>
     <b>עומק חריץ:</b> ${groove_max.toFixed(3)}-${groove_d.toFixed(3)} mm<br>
     <b>רוחב חריץ:</b> ${(d*1.25).toFixed(2)} mm<br>
     <small style="color:var(--muted)">${mat}: ${matMap[mat]}</small>`;
}

function calcFaradayFull(){
  const I=parseFloat(document.getElementById('c-far-i').value)||10;
  const tMin=parseFloat(document.getElementById('c-far-t').value)||60;
  const pv=document.getElementById('far-proc').value.split(',');
  const [name,M,n_el,rho]=[pv[0],parseFloat(pv[1]),parseFloat(pv[2]),parseFloat(pv[3])];
  const A=parseFloat(document.getElementById('c-far-a').value)||100;
  const F_const=96485;
  const t=tMin*60;
  const mass=(I*t*M)/(n_el*F_const);
  const vol=mass/rho;
  const thickness=vol/A*10;
  document.getElementById('fl-res3').innerHTML=
    `<b>משקל ציפוי:</b> ${(mass*1000).toFixed(3)} מ"ג<br>
     <b>עובי:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${thickness.toFixed(2)} μm</span><br>
     <small style="color:var(--muted)">על ${A} cm² | ${name}</small>`;
}

// ====== ADHESIVES ======
function calcLoctiteFull(){
  const prod=document.getElementById('lt-prod').value.split(',')[0];
  // breakaway torque, M10 steel, ISO 10964 (datasheets)
  const M10={222:6,243:26,263:33,270:33,290:10};
  document.getElementById('ad-res1').innerHTML=
    `<b>Loctite ${prod} — M10</b><br>
     <b>מומנט שחרור:</b> <span style="color:var(--green);font-size:16px;font-weight:800">${M10[prod]} N·m</span>`;
}

function calcAdhesiveFull(){
  const tau=parseFloat(document.getElementById('ad-type').value)||12;
  const area=parseFloat(document.getElementById('ad-area').value)||500;
  const SF=parseFloat(document.getElementById('ad-sf').value)||3;
  const load=parseFloat(document.getElementById('ad-load').value)||3000;
  const Fmax=tau*area;
  const Fallow=Fmax/SF;
  const ok=Fallow>=load;
  const col=ok?'var(--green)':'var(--red)';
  const min_area=load*SF/tau;
  document.getElementById('ad-res2').innerHTML=
    `<b>F_max:</b> ${(Fmax/1000).toFixed(2)} kN<br>
     <b>F_allow (SF=${SF}):</b> <span style="color:${col};font-size:16px;font-weight:800">${(Fallow/1000).toFixed(2)} kN</span><br>
     ${ok?'✅ מספיק':'❌ לא מספיק — שטח מינימום: '+min_area.toFixed(0)+' mm²'}`;
}

// ====== INSERTS ======
function calcInsDrillFull(){
  const vals=(document.getElementById('ins2-size').value||'6,1.0,6.3').split(',');
  const d=parseFloat(vals[0]),pitch=parseFloat(vals[1]),sti=parseFloat(vals[2]);
  const mult=parseFloat(document.getElementById('ins2-depth').value)||1.5;
  const depth=(d*mult).toFixed(1);
  document.getElementById('ins-res1').innerHTML=
    `<b>STI Drill:</b> <span style="color:var(--green);font-size:16px;font-weight:800">⌀${sti}mm</span><br>
     <b>Standard Drill:</b> ⌀${(d-pitch).toFixed(2)}mm (לא ל-STI!)<br>
     <b>עומק ${mult}D:</b> ${depth}mm`;
}

function calcRivetNutFull(){
  const vals=(document.getElementById('rn2-size').value||'5,7.1').split(',');
  const size=parseInt(vals[0]),hole=parseFloat(vals[1]);
  const type=document.getElementById('rn2-type').value;
  const thick=parseFloat(document.getElementById('rn2-thick').value)||2.0;
  const grips={3:[0,2],4:[0,3],5:[0,3.5],6:[0,4],8:[0,5],10:[0,6],12:[0,6.5]};
  const g=grips[size]||[0,4];
  const ok=thick<=g[1];
  document.getElementById('ins-res2').innerHTML=
    (type==='hex'?`<b>חור:</b> משושה, מידות לפי גיליון היצרן<br>`:`<b>קוטר חור:</b> <span style="color:var(--green);font-size:16px;font-weight:800">⌀${hole}mm</span><br>`)+`
     <b>עובי ${thick}mm:</b> <span style="color:${ok?'var(--green)':'var(--red)'};font-weight:700">${ok?'✅ בטווח':'❌ מחוץ לטווח!'}</span>`;
}


function showMac(id,btn){
  document.querySelectorAll('.mac-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.mac-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('mac-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

function showPrs(id,btn){
  document.querySelectorAll('.prs-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.prs-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('prs-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

function showDfm(id,btn){
  document.querySelectorAll('.dfm-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.dfm-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('dfm-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

function showSrf(id,btn){
  document.querySelectorAll('.srf-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.srf-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('srf-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

function showPrc(id,btn){
  document.querySelectorAll('.prc-sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.prc-tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('prc-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}



function calcFullPrice(){
  const wt=parseFloat(document.getElementById('pc-wt').value)||0.3;
  const btf=parseFloat(document.getElementById('pc-btf').value)||1.3;
  const matPrice=parseFloat(document.getElementById('pc-mat').value)||38;
  const setupMin=parseFloat(document.getElementById('pc-setup').value)||45;
  const machMin=parseFloat(document.getElementById('pc-mach').value)||25;
  const rate=parseFloat(document.getElementById('pc-rate').value)||350;
  const qty=parseInt(document.getElementById('pc-qty').value)||20;
  const coat=parseFloat(document.getElementById('pc-coat').value)||0;
  const ht=parseFloat(document.getElementById('pc-ht').value)||0;
  const insp=parseFloat(document.getElementById('pc-insp').value)||15;
  const deb=parseFloat(document.getElementById('pc-deb').value)||8;
  const oh=(parseFloat(document.getElementById('pc-oh').value)||30)/100;
  const margin=(parseFloat(document.getElementById('pc-margin').value)||20)/100;
  
  const matCost=wt*btf*matPrice;
  const setupCost=(setupMin/60)*rate/qty;
  const machCost=(machMin/60)*rate;
  const finishCost=coat+ht+insp+deb;
  const directCost=matCost+setupCost+machCost+finishCost;
  const overheadAmt=directCost*oh;
  const fullCost=directCost+overheadAmt;
  const sellPrice=fullCost*(1+margin);
  const profitAbs=sellPrice-fullCost;
  
  document.getElementById('pc-r1').innerHTML=
    '<b>חומר:</b> '+wt+'ק\"ג × '+btf+' (BTF) × '+matPrice+'₪/ק\"ג = <b style=\"color:var(--green)\">'+matCost.toFixed(0)+'₪</b>';
  document.getElementById('pc-r2').innerHTML=
    '<b>Setup/חלק:</b> '+(setupMin)+' דק × '+rate+' ₪ לשעה ÷ '+qty+' = '+setupCost.toFixed(0)+'₪ · '+
    '<b>מכונה:</b> '+machMin+' דק × '+rate+' ₪ לשעה = '+machCost.toFixed(0)+'₪ · '+
    '<b style=\"color:var(--green)\">סה\"כ '+(setupCost+machCost).toFixed(0)+'₪</b>';
  document.getElementById('pc-r3').innerHTML=
    'ציפוי '+coat+'₪ + חום '+ht+'₪ + בדיקה '+insp+'₪ + Deburr '+deb+'₪ = <b style=\"color:var(--green)\">'+finishCost.toFixed(0)+'₪</b>';
  
  document.getElementById('pc-summary').innerHTML=
    '<table style=\"width:100%;font-size:12px\">'+
    '<tr><td>חומר גלם</td><td style=\"text-align:left\">'+matCost.toFixed(0)+'₪</td></tr>'+
    '<tr><td>Setup / חלק</td><td style=\"text-align:left\">'+setupCost.toFixed(0)+'₪</td></tr>'+
    '<tr><td>זמן מכונה</td><td style=\"text-align:left\">'+machCost.toFixed(0)+'₪</td></tr>'+
    '<tr><td>גמר + בדיקה</td><td style=\"text-align:left\">'+finishCost.toFixed(0)+'₪</td></tr>'+
    '<tr style=\"border-top:1px solid var(--border)\"><td><b>עלות ישירה</b></td><td style=\"text-align:left\"><b>'+directCost.toFixed(0)+'₪</b></td></tr>'+
    '<tr><td>תקורה '+(oh*100).toFixed(0)+'%</td><td style=\"text-align:left\">'+overheadAmt.toFixed(0)+'₪</td></tr>'+
    '<tr style=\"border-top:1px solid var(--border)\"><td><b>עלות מלאה</b></td><td style=\"text-align:left\"><b>'+fullCost.toFixed(0)+'₪</b></td></tr>'+
    '<tr><td>רווח '+(margin*100).toFixed(0)+'%</td><td style=\"text-align:left\">'+profitAbs.toFixed(0)+'₪</td></tr>'+
    '</table>'+
    '<div style=\"margin-top:10px;padding:12px;background:var(--bg);border-radius:6px;text-align:center\">'+
    '<div style=\"font-size:28px;font-weight:900;color:var(--green)\">₪'+sellPrice.toFixed(0)+' / חלק</div>'+
    '<div style=\"font-size:12px;color:var(--muted);margin-top:4px\">'+qty+' יחידות × ₪'+sellPrice.toFixed(0)+' = סה\"כ הזמנה ₪'+(sellPrice*qty).toFixed(0)+'</div>'+
    '</div>';
}

function loadPreset(p){
  const presets={
    pin:{wt:0.05,btf:1.1,mat:15,setup:15,mach:3,rate:300,qty:100,coat:0,ht:0,insp:0,deb:0,oh:25,margin:15,
         desc:'פין 12L14 ⌀8×40, מחרטה CNC, 100 יח'},
    bracket:{wt:0.25,btf:1.5,mat:38,setup:40,mach:18,rate:350,qty:30,coat:12,ht:0,insp:15,deb:8,oh:30,margin:20,
         desc:'סוגר Al 6061, VMC 3-ציר, 2 OPs, 30 יח'},
    shaft:{wt:0.8,btf:1.2,mat:18,setup:45,mach:35,rate:300,qty:15,coat:0,ht:15,insp:40,deb:8,oh:30,margin:20,
         desc:'ציר 4140 ⌀30×120, מחרטה CNC, Q&T, 15 יח'},
    housing:{wt:2.5,btf:2.0,mat:55,setup:90,mach:75,rate:450,qty:10,coat:18,ht:0,insp:100,deb:15,oh:35,margin:25,
         desc:'Housing SS 304, VMC 3-ציר גדול, 3 OPs, CMM, 10 יח'},
    aero:{wt:1.2,btf:4.0,mat:58,setup:120,mach:90,rate:700,qty:5,coat:25,ht:0,insp:100,deb:15,oh:40,margin:25,
         desc:'Bracket תעופה 7075, 5-ציר Sim, FAI+Anodize, 5 יח'},
    pocket:{wt:0.4,btf:1.8,mat:38,setup:50,mach:30,rate:350,qty:25,coat:12,ht:0,insp:15,deb:8,oh:30,margin:20,
         desc:'כיס פנימי Al 6061, VMC 3-ציר, 1 OP, אנודייז, 25 יח'},
    plate:{wt:1.8,btf:1.5,mat:55,setup:60,mach:45,rate:350,qty:15,coat:10,ht:0,insp:40,deb:8,oh:30,margin:20,
         desc:'פלטה SS 304 עם חורים ושוליים, VMC 3-ציר, 15 יח'},
    mold:{wt:5.0,btf:2.2,mat:18,setup:120,mach:180,rate:550,qty:1,coat:0,ht:25,insp:100,deb:30,oh:35,margin:25,
         desc:'תבנית 3D מ-4140, VMC 5-ציר, Ball Mill, 1 יח'},
    swiss:{wt:0.008,btf:1.15,mat:120,setup:90,mach:2,rate:450,qty:500,coat:10,ht:0,insp:15,deb:0,oh:30,margin:20,
         desc:'בורג רפואי 17-4PH, Swiss-Type, 500 יח'}
  };
  const d=presets[p]; if(!d) return;
  document.getElementById('pc-wt').value=d.wt;
  const btfSel=document.getElementById('pc-btf');
  for(let o of btfSel.options){if(parseFloat(o.value)==d.btf||Math.abs(parseFloat(o.value)-d.btf)<0.2){o.selected=true;break;}}
  const matSel=document.getElementById('pc-mat');
  for(let o of matSel.options){if(parseFloat(o.value)==d.mat){o.selected=true;break;}}
  document.getElementById('pc-setup').value=d.setup;
  document.getElementById('pc-mach').value=d.mach;
  const rateSel=document.getElementById('pc-rate');
  for(let o of rateSel.options){if(parseFloat(o.value)==d.rate){o.selected=true;break;}}
  document.getElementById('pc-qty').value=d.qty;
  const coatSel=document.getElementById('pc-coat');
  for(let o of coatSel.options){if(parseFloat(o.value)==d.coat){o.selected=true;break;}}
  const htSel=document.getElementById('pc-ht');
  for(let o of htSel.options){if(parseFloat(o.value)==d.ht){o.selected=true;break;}}
  const inspSel=document.getElementById('pc-insp');
  for(let o of inspSel.options){if(parseFloat(o.value)==d.insp){o.selected=true;break;}}
  const debSel=document.getElementById('pc-deb');
  for(let o of debSel.options){if(parseFloat(o.value)==d.deb){o.selected=true;break;}}
  document.getElementById('pc-oh').value=d.oh;
  document.getElementById('pc-margin').value=d.margin;
  calcFullPrice();
}

function toggleGlossExpand(idx, el){
  window.getSelection().removeAllRanges();
  const exp = document.getElementById('gx-'+idx);
  const arr = el.querySelector('.gi-arr');
  if(!exp) return;
  const open = exp.style.display !== 'none';
  exp.style.display = open ? 'none' : 'block';
  if(arr) arr.textContent = open ? '▼' : '▲';
  if(!open) el.classList.add('gi-open'); else el.classList.remove('gi-open');
}

function showSl(id,btn){
  document.querySelectorAll('.sl-sec').forEach(s=>s.classList.remove("active"));
  document.querySelectorAll('.sl-tab').forEach(t=>t.classList.remove("active"));
  const el=document.getElementById('sl-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
}

function setGCat(btn){
  document.querySelectorAll('.cat-chip').forEach(function(x){x.classList.remove('active')});
  btn.classList.add('active');
  gActiveCat=btn.getAttribute('data-cat');
  filterG();
}

function showHy(id,btn){
  document.querySelectorAll('.hy-sec').forEach(function(s){s.classList.remove('active')});
  document.querySelectorAll('.hy-tab').forEach(function(t){t.classList.remove('active')});
  var el=document.getElementById('hy-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
  if(id==='calc'){setTimeout(function(){calcHydro();calcHydroPower();calcBuckling();calcAccumulator();},50);}
}
