/*! METAL HUB - process finder ("איזה תהליך מתאים לחלק שלי?"), a mode of the smart search page (part-finder.js).
 *  The user picks the material, the shape, the size, the quantity, the tightest tolerance and the roughness; the page suggests processes, with the finishing
 *  step a process needs, and links to the interactive machine models, the course chapter, the technologies page and the glossary.
 *  The data and its sources are in the file (generated). Hebrew (RTL) and English (LTR) pages, detected from <html lang>. */
(function () {
  'use strict';
  if (window.__mhPart) { return; }
  window.__mhPart = true;
  var D = {"P":[{"id":"turn","fam":"mach","he":"חריטה CNC","en":"CNC turning","shapes":["rot","tube"],"mats":["steel","stain","alu","ti","ni","cu","ci","plas","hard"],"q":[2,2,2,1],"it":[7,13],"ra":[0.8,6.3,0.05],"m":["machine-lathe","machine-conventional-lathe","machine-vtl","machine-millturn"],"ch":4,"sub":"machining","t":["חריטה","turning"],"why":{"he":"גוף סיבובי נוצר בחריטה ישירות ממוט או מחלק יצוק. בפלדה מוקשית: חריטה קשה בכלי CBN או קרמי.","en":"A rotational part is turned straight from bar or from a casting. In hardened steel: hard turning with CBN or ceramic tools."}},{"id":"swiss","fam":"mach","he":"מחרטה שוויצרית (Swiss-type)","en":"Swiss-type turning","shapes":["rot"],"mats":["steel","stain","alu","ti","cu","plas"],"size":["s"],"q":[0,1,2,2],"it":[7,13],"ra":[0.8,6.3,0.05],"m":["machine-swiss"],"ch":22,"sub":"machining","t":["מחרטה שוויצרית","swiss-type"],"why":{"he":"חלקים סיבוביים קטנים וארוכים ממוט, בסדרות, עם כרסום וקידוח באותה מכונה.","en":"Small, long rotational parts from bar, in series, with milling and drilling on the same machine."}},{"id":"multi","fam":"mach","he":"מחרטה אוטומטית רב-צירית","en":"Multi-spindle automatic lathe","shapes":["rot"],"mats":["steel","stain","alu","cu"],"size":["s","m"],"q":[0,0,1,2],"it":[7,13],"ra":[0.8,6.3,0.05],"m":["machine-multispindle-lathe"],"ch":4,"sub":"machining","t":["מחרטה רב-צירית","multi-spindle"],"why":{"he":"כמה צירים עובדים במקביל, ולכן היא מתאימה לכמויות גדולות מאוד של חלקים סיבוביים פשוטים.","en":"Several spindles work at once, so it suits very large quantities of simple rotational parts."}},{"id":"mill3","fam":"mach","he":"כרסום CNC בשלושה צירים","en":"3-axis CNC milling","shapes":["pris","flat"],"mats":["steel","stain","alu","ti","ni","cu","ci","plas","hard"],"q":[2,2,1,1],"it":[10,13],"ra":[1.6,6.3,0.4],"m":["machine-vmc-3axis","machine-knee-mill","machine-hmc-pallet","machine-gantry-mill"],"ch":5,"sub":"machining","t":["כרסום","milling"],"why":{"he":"גופים פריזמטיים, כיסים, משטחים וחורים מבלוק. בכמויות גדולות HMC עם פלטות. בפלדה מוקשית: כרסום קשה בכלים מתאימים.","en":"Prismatic bodies, pockets, faces and holes from a block. For large quantities an HMC with pallets. In hardened steel: hard milling with suitable tools."}},{"id":"mill5","fam":"mach","he":"כרסום בחמישה צירים","en":"5-axis milling","shapes":["c3d","pris","die"],"mats":["steel","stain","alu","ti","ni","cu","ci","plas","hard"],"q":[2,2,1,0],"it":[10,13],"ra":[1.6,6.3,0.4],"m":["machine-cnc-5axis","machine-5axis-robot-cell","machine-hbm-7axis"],"ch":21,"sub":"machining","t":["5 צירים","5-axis"],"why":{"he":"צורות מורכבות ומשטחים חופשיים בהעמדה אחת, בלי להעביר את החלק בין מתקנים.","en":"Complex shapes and free-form surfaces in one setup, without moving the part between fixtures."}},{"id":"millturn","fam":"mach","he":"חריטה-כרסום רב-משימתית","en":"Mill-turn multitasking","shapes":["rot"],"mats":["steel","stain","alu","ti","ni","cu","ci","plas"],"q":[1,2,2,1],"it":[7,13],"ra":[0.8,6.3,0.05],"m":["machine-millturn","machine-multitask-9axis","machine-twin-turret-9axis"],"ch":22,"sub":"machining","t":["חריטה-כרסום","mill-turn"],"why":{"he":"חלק סיבובי עם פאות, חורים צדדיים וכיסים יוצא גמור במכונה אחת.","en":"A rotational part with flats, side holes and pockets comes out finished on one machine."}},{"id":"broach","fam":"mach","he":"ברוצ'ינג (חיטוט)","en":"Broaching","shapes":["gear"],"mats":["steel","stain","alu","cu","ci","ti"],"q":[0,1,2,2],"it":[5,7],"ra":[1.6,3.2,0.8],"m":["machine-broaching"],"ch":9,"sub":"machining","t":["ברוצ'ינג","broaching","spline"],"why":{"he":"חריץ שגם, ספליין או פרופיל פנימי במהלך אחד. המשחל הוא כלי ייעודי, ולכן הוא משתלם בסדרות.","en":"A keyway, spline or inner profile in one stroke. The broach is a dedicated tool, so it pays in series."}},{"id":"hob","fam":"mach","he":"חיתוך גלגלי שיניים (Hobbing)","en":"Gear hobbing","shapes":["gear"],"mats":["steel","stain","alu","cu","ci","plas"],"q":[1,2,2,2],"it":null,"ra":null,"m":["machine-gear-hobbing"],"ch":10,"sub":"machining","t":["hobbing","גלגל שיניים"],"why":{"he":"גלגל שיניים חיצוני: ה-hob והגלגל מסתובבים יחד ויוצרים את השיניים בגלגול.","en":"An external gear: the hob and the gear turn together and generate the teeth."}},{"id":"shape","fam":"mach","he":"Gear Shaping","en":"Gear shaping","shapes":["gear"],"mats":["steel","stain","alu","cu","ci","plas"],"q":[1,2,2,1],"it":null,"ra":null,"m":["machine-gear-shaper"],"ch":10,"sub":"machining","t":["gear shaping","גלגל שיניים"],"why":{"he":"שיניים פנימיות או גלגל צמוד לכתף, שבהם hob לא נכנס.","en":"Internal teeth or a gear next to a shoulder, where a hob cannot reach."}},{"id":"wedm","fam":"edm","he":"EDM חוט","en":"Wire EDM","shapes":["flat","pris","die","gear","prof"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"],"q":[2,2,1,0],"it":null,"ra":[3.2,6.3,1.6],"m":["machine-wire-edm"],"ch":16,"sub":"edm","t":["wire edm","EDM חוט"],"why":{"he":"פרופיל חתוך לכל עובי החלק, גם בחומר מוקשה, עם פינות פנימיות חדות. צריך חור התחלה לצורה סגורה.","en":"A profile cut through the whole thickness, also in hardened material, with sharp inside corners. A closed shape needs a start hole."}},{"id":"sedm","fam":"edm","he":"EDM שיקוע","en":"Sinker EDM","shapes":["die","c3d"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"],"q":[2,2,1,0],"it":null,"ra":[3.2,6.3,1.6],"m":["machine-sinker-edm"],"ch":17,"sub":"edm","t":["sinker edm","EDM שיקוע"],"why":{"he":"חלל עיוור, צלעות דקות ופינות חדות בחומר קשה, לפי צורת האלקטרודה. הדרך הנפוצה לתבניות.","en":"A blind cavity, thin ribs and sharp corners in hard material, in the shape of the electrode. The usual route for moulds and dies."}},{"id":"cylg","fam":"fin","fin":true,"he":"השחזה עגולה","en":"Cylindrical grinding","shapes":["rot","tube"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"],"q":[2,2,2,2],"it":[5,7],"ra":[0.2,1.6,0.05],"m":["machine-cyl-grinder","machine-centerless-grinder"],"ch":8,"sub":"grinding","t":["השחזה","grinding"],"why":{"he":"גמר לקטרים מדויקים ולמושבי מסבים, גם אחרי הקשיה. בכמויות גדולות: השחזה ללא מרכזים.","en":"Finishing of precise diameters and bearing seats, also after hardening. For large quantities: centreless grinding."}},{"id":"surfg","fam":"fin","fin":true,"he":"השחזה שטוחה","en":"Surface grinding","shapes":["pris","flat"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"],"q":[2,2,2,1],"it":[5,6],"ra":[0.2,1.6,0.05],"m":["machine-surface-grinder"],"ch":8,"sub":"grinding","t":["השחזה שטוחה","surface grinding"],"why":{"he":"גמר למשטחים שטוחים ומקבילים, גם אחרי הקשיה.","en":"Finishing of flat, parallel faces, also after hardening."}},{"id":"hone","fam":"fin","fin":true,"he":"הונינג","en":"Honing","shapes":["tube"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"],"q":[1,2,2,2],"it":[4,5],"ra":[0.2,0.8,0.05],"m":["machine-honing"],"ch":23,"sub":"grinding","t":["הונינג","honing"],"why":{"he":"גמר לקדחים: קוטר, גליליות וחספוס, עם דפוס שתי וערב.","en":"Finishing of bores: diameter, cylindricity and roughness, with a cross-hatch pattern."}},{"id":"lap","fam":"fin","fin":true,"he":"לאפינג","en":"Lapping","shapes":["flat","pris","rot"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"],"q":[1,2,2,1],"it":[4,5],"ra":[0.2,0.4,0.025],"m":["machine-lapping"],"ch":23,"sub":"grinding","t":["לאפינג","lapping"],"why":{"he":"השטיחות והחספוס העדינים ביותר, למשטחי אטימה ולמשטחי מדידה.","en":"The finest flatness and roughness, for sealing faces and gauge faces."}},{"id":"gearg","fam":"fin","fin":true,"he":"השחזת גלגלי שיניים","en":"Gear grinding","shapes":["gear"],"mats":["steel","hard"],"q":[1,2,2,2],"it":null,"ra":null,"m":["machine-gear-grinder"],"ch":10,"sub":"grinding","t":["השחזת גלגלי שיניים","gear grinding"],"why":{"he":"גמר לשיניים אחרי הקשיה.","en":"Finishing of the teeth after hardening."}},{"id":"laser","fam":"sheet","he":"חיתוך לייזר","en":"Laser cutting","shapes":["flat","bent","tube"],"mats":["steel","stain","alu","cu","ti"],"q":[2,2,2,1],"it":null,"ra":[1.6,6.3,0.4],"m":["machine-laser-cutter","machine-laser-tube-cutter"],"ch":18,"sub":"cutting","t":["חיתוך לייזר","laser cutting"],"why":{"he":"חיתוך פרופיל וחורים בפח ובלוח בלי כלי ייעודי. גם צינורות ופרופילים במכונת צינורות.","en":"Cutting outlines and holes in sheet and plate with no dedicated tool. Tubes and profiles too, on a tube machine."}},{"id":"wj","fam":"sheet","he":"חיתוך במים (Waterjet)","en":"Waterjet cutting","shapes":["flat"],"mats":["steel","stain","alu","ti","ni","cu","ci","plas","hard"],"q":[2,2,1,0],"it":null,"ra":null,"m":["machine-waterjet"],"ch":19,"sub":"cutting","t":["waterjet","חיתוך במים"],"why":{"he":"חיתוך כמעט כל חומר בלי חום, גם בלוחות עבים ובחומר מוקשה.","en":"Cuts almost any material with no heat, also in thick plate and hardened material."}},{"id":"plasma","fam":"sheet","he":"חיתוך פלזמה","en":"Plasma cutting","shapes":["flat"],"mats":["steel","stain","alu","cu"],"q":[2,2,1,0],"it":null,"ra":null,"m":["machine-plasma-cutter"],"ch":20,"sub":"cutting","t":["פלזמה","plasma"],"why":{"he":"חיתוך מהיר של לוחות מתכת עבים. מתאים כשהקצה ממילא עובר עיבוד או ריתוך.","en":"Fast cutting of thick metal plate. Suits parts whose edge is machined or welded anyway."}},{"id":"punch","fam":"sheet","he":"ניקוב טורט","en":"Turret punching","shapes":["flat","bent"],"mats":["steel","stain","alu","cu"],"q":[1,2,2,1],"it":null,"ra":null,"m":["machine-turret-punch"],"ch":12,"sub":"punching","t":["ניקוב","punching"],"why":{"he":"הרבה חורים, תבליטים ולובוורים בפח בכלים סטנדרטיים מהצריח.","en":"Many holes, embosses and louvres in sheet with standard tools from the turret."}},{"id":"shear","fam":"sheet","he":"גיליוטינה","en":"Guillotine shear","shapes":["flat"],"mats":["steel","stain","alu","cu"],"q":[2,2,2,2],"it":null,"ra":null,"m":["machine-guillotine-shear"],"ch":11,"sub":"cutting","t":["גיליוטינה","shearing"],"why":{"he":"חיתוך ישר של פח לרצועות ולבלנקים.","en":"Straight cuts of sheet into strips and blanks."}},{"id":"brake","fam":"sheet","he":"כיפוף במכבש (Press Brake)","en":"Press brake bending","shapes":["bent"],"mats":["steel","stain","alu","cu","ti"],"q":[2,2,2,1],"it":null,"ra":null,"m":["machine-press-brake"],"ch":13,"sub":"bending","t":["כיפוף","press brake"],"why":{"he":"כיפוף פח חתוך לתעלות, תושבות וקופסאות. בדרך כלל אחרי חיתוך לייזר או ניקוב.","en":"Bending a cut sheet into channels, brackets and boxes. Usually after laser cutting or punching."}},{"id":"prog","fam":"sheet","he":"כלי עוקב (Progressive Die)","en":"Progressive die stamping","shapes":["flat","bent"],"mats":["steel","stain","alu","cu"],"size":["s","m"],"q":[0,0,1,2],"it":null,"ra":null,"m":["machine-progressive-die-press"],"ch":15,"sub":"punching","t":["כלי עוקב","progressive die"],"why":{"he":"חלק פח שלם בכל מהלך של המכבש. הכלי יקר, ולכן הוא משתלם רק בכמויות גדולות.","en":"A complete sheet part on every stroke of the press. The die is expensive, so it pays only in large quantities."}},{"id":"draw","fam":"sheet","he":"משיכה עמוקה","en":"Deep drawing","shapes":["cup"],"mats":["steel","stain","alu","cu"],"q":[0,1,2,2],"it":null,"ra":null,"m":["machine-deep-drawing-press"],"ch":15,"sub":"bending","t":["משיכה עמוקה","deep drawing"],"why":{"he":"כוס או גוף סגור מפח בלי תפר, בכלי ייעודי.","en":"A cup or closed body from sheet with no seam, in a dedicated tool."}},{"id":"spin","fam":"sheet","he":"ספינינג","en":"Metal spinning","shapes":["cup"],"mats":["steel","stain","alu","cu","ti","ni"],"q":[2,2,1,0],"it":null,"ra":null,"m":["machine-metal-spinning"],"ch":11,"sub":"bending","t":["ספינינג","metal spinning"],"why":{"he":"כוס, כיפה או קונוס מדיסק על מנדרל זול, בלי תבנית סגורה. מתאים לכמויות קטנות ובינוניות.","en":"A cup, dome or cone from a disc over a low-cost mandrel, with no closed die. Suits small and medium quantities."}},{"id":"ff","fam":"form","he":"Flow Forming","en":"Flow forming","shapes":["tube","cup"],"mats":["steel","stain","alu","ti","ni"],"q":[1,2,2,1],"it":null,"ra":null,"m":["machine-flow-forming"],"ch":null,"sub":"rolling","t":["flow forming","מנדרל"],"why":{"he":"צינור או כוס עם דופן דקה ומדויקת בלי תפר, מחלק גלם עבה וקצר על מנדרל.","en":"A tube or cup with a thin, precise wall and no seam, from a short thick preform on a mandrel."}},{"id":"roll","fam":"sheet","he":"ערגול לוחות","en":"Plate rolling","shapes":["tube"],"mats":["steel","stain","alu","cu"],"size":["m","l"],"q":[2,2,1,0],"it":null,"ra":null,"m":["machine-plate-roll"],"ch":14,"sub":"bending","t":["ערגול","plate rolling"],"why":{"he":"גליל או חצי גליל גדול מלוח. התפר נסגר בריתוך.","en":"A large cylinder or half-cylinder from plate. The seam is closed by welding."}},{"id":"tbend","fam":"form","he":"כיפוף צינורות","en":"Tube bending","shapes":["bend"],"mats":["steel","stain","alu","cu","ti"],"q":[2,2,2,1],"it":null,"ra":null,"m":["machine-tube-bender"],"ch":13,"sub":"bending","t":["כיפוף צינורות","tube bending"],"why":{"he":"צינור או מוט מכופף בכמה כיפופים, עם מנדרל לרדיוסים קטנים.","en":"A tube or rod with several bends, with a mandrel for small radii."}},{"id":"trol","fam":"form","he":"גלגול הברגות","en":"Thread rolling","shapes":["rot"],"mats":["steel","stain","alu","ti","cu"],"q":[0,1,2,2],"it":null,"ra":null,"feat":"thread","m":["machine-thread-rolling"],"ch":7,"sub":"rolling","t":["גלגול הברגה","thread rolling"],"why":{"he":"הברגה חיצונית בעיצוב ולא בחיתוך: הסיבים לא נחתכים, והתהליך מהיר בסדרות.","en":"An external thread formed rather than cut: the grain is not cut, and it is fast in series."}},{"id":"forge","fam":"form","he":"חישול בתבנית","en":"Closed-die forging","shapes":["rot","pris","c3d"],"mats":["steel","stain","alu","ti","ni","cu"],"q":[0,1,2,2],"it":null,"ra":[3.2,12.5,1.6],"m":["machine-forging-press"],"ch":2,"sub":"forging","t":["חישול","forging"],"why":{"he":"חלק חזק עם זרימת סיבים לפי הצורה. בדרך כלל עובר אחר כך עיבוד שבבי במשטחים המדויקים.","en":"A strong part with grain flow along the shape. Usually machined afterwards on the precise faces."}},{"id":"ext","fam":"form","he":"שיחול (אקסטרוזיה)","en":"Extrusion","shapes":["prof"],"mats":["alu","cu"],"q":[0,1,2,2],"it":null,"ra":[1.6,3.2,0.8],"m":["machine-extrusion-press"],"ch":3,"sub":"forging","t":["שיחול","extrusion"],"why":{"he":"פרופיל ארוך בחתך קבוע, נחתך לאורך. התבנית זולה יחסית.","en":"A long profile of constant section, cut to length. The die is relatively cheap."}},{"id":"die","fam":"cast","he":"יציקת לחץ","en":"Die casting","shapes":["c3d","pris"],"mats":["alu"],"size":["s","m"],"q":[0,0,1,2],"it":[14,14],"ra":[1.6,1.6,0.8],"m":["machine-die-casting"],"ch":1,"sub":"casting","t":["יציקת לחץ","die casting"],"why":{"he":"גוף מורכב עם דפנות דקות מאלומיניום (גם אבץ ומגנזיום), בתבנית פלדה יקרה. משתלם בכמויות גדולות.","en":"A complex thin-walled aluminium body (also zinc and magnesium) in an expensive steel die. Pays in large quantities."}},{"id":"inv","fam":"cast","he":"יציקה בשעווה אבודה","en":"Investment casting","shapes":["c3d","pris"],"mats":["steel","stain","alu","ti","ni","cu"],"size":["s","m"],"q":[0,2,2,1],"it":null,"ra":[3.2,3.2,0.8],"m":["machine-investment-casting"],"ch":1,"sub":"casting","t":["שעווה אבודה","investment casting"],"why":{"he":"צורה מורכבת קרובה למוגמר בכל סגסוגת, גם בנירוסטה, בטיטניום ובסגסוגות ניקל.","en":"A complex near-net shape in almost any alloy, also stainless, titanium and nickel alloys."}},{"id":"sand","fam":"cast","he":"יציקת חול","en":"Sand casting","shapes":["c3d","pris"],"mats":["ci","steel","stain","alu","cu"],"q":[1,2,2,1],"it":[16,16],"ra":[25,25,12.5],"m":["machine-sand-casting-line"],"ch":1,"sub":"casting","t":["יציקת חול","sand casting"],"why":{"he":"גוף יצוק בכל גודל, גם גדול מאוד, בכלי זול. המשטחים המדויקים עוברים עיבוד אחר כך.","en":"A cast body of any size, also very large, with low-cost tooling. The precise faces are machined afterwards."}},{"id":"mim","fam":"cast","he":"הזרקת מתכת (MIM)","en":"Metal injection moulding (MIM)","shapes":["c3d"],"mats":["steel","stain","ti","ni"],"size":["s"],"q":[0,0,1,2],"it":null,"ra":null,"m":["machine-mim"],"ch":null,"sub":"am3d","t":["MIM","metal injection molding"],"why":{"he":"חלק מתכת קטן ומורכב מאבקה בתבנית הזרקה, ואחר כך סינטור. משתלם בכמויות גדולות.","en":"A small complex metal part from powder in an injection mould, then sintered. Pays in large quantities."}},{"id":"dmls","fam":"am","he":"הדפסת מתכת בלייזר (L-PBF)","en":"Laser powder bed fusion (L-PBF)","shapes":["c3d"],"mats":["steel","stain","alu","ti","ni"],"size":["s","m"],"q":[2,2,0,0],"it":null,"ra":null,"m":["machine-metal-3d-printer"],"ch":24,"sub":"am3d","t":["dmls","ייצור תוספתי"],"why":{"he":"צורות שאי אפשר לעבד: תעלות פנימיות, סריגים ומבנים קלים, בלי כלי. המשטחים המדויקים עוברים עיבוד אחר כך.","en":"Shapes that cannot be machined: inner channels, lattices and light structures, with no tooling. The precise faces are machined afterwards."}},{"id":"ebm","fam":"am","he":"הדפסה בקרן אלקטרונים (EB-PBF)","en":"Electron beam powder bed fusion (EB-PBF)","shapes":["c3d"],"mats":["ti","ni"],"size":["s","m"],"q":[2,2,0,0],"it":null,"ra":null,"m":["machine-ebm-powder-bed"],"ch":24,"sub":"am3d","t":["EBM","ייצור תוספתי"],"why":{"he":"הדפסת טיטניום וסגסוגות ניקל בוואקום בטמפרטורה גבוהה.","en":"Printing titanium and nickel alloys in vacuum at high temperature."}},{"id":"bj","fam":"am","he":"הדפסה בקושר (Binder Jetting)","en":"Binder jetting","shapes":["c3d"],"mats":["steel","stain"],"size":["s"],"q":[1,2,1,0],"it":null,"ra":null,"m":["machine-metal-binder-jetting"],"ch":24,"sub":"am3d","t":["binder jetting","ייצור תוספתי"],"why":{"he":"חלקים קטנים מאבקה וקושר, ואחר כך סינטור. החלק מתכווץ בסינטור.","en":"Small parts from powder and binder, then sintered. The part shrinks in sintering."}},{"id":"waam","fam":"am","he":"הדפסה בקשת ריתוך (WAAM)","en":"Wire arc additive (WAAM)","shapes":["c3d"],"mats":["steel","stain","alu","ti","ni"],"size":["m","l"],"q":[2,1,0,0],"it":null,"ra":null,"m":["machine-wire-arc-additive","machine-ded-hybrid"],"ch":24,"sub":"am3d","t":["WAAM","ייצור תוספתי"],"why":{"he":"חלק גדול קרוב לצורה מחוט ריתוך, ואחר כך עיבוד שבבי.","en":"A large near-shape part from welding wire, then machined."}},{"id":"inj","fam":"plas","he":"הזרקת פלסטיק","en":"Injection moulding","shapes":["c3d","pris","cup"],"mats":["plas"],"q":[0,0,1,2],"it":null,"ra":null,"m":["machine-injection-molding"],"ch":null,"sub":"injection","t":["הזרקת פלסטיק","injection molding"],"why":{"he":"חלק פלסטיק מורכב בכל מחזור. התבנית יקרה, ולכן הוא משתלם בכמויות גדולות.","en":"A complex plastic part every cycle. The mould is expensive, so it pays in large quantities."}},{"id":"fdm","fam":"plas","he":"הדפסת פלסטיק (FDM)","en":"Plastic printing (FDM)","shapes":["c3d","pris"],"mats":["plas"],"q":[2,1,0,0],"it":null,"ra":null,"m":["machine-fdm-printer"],"ch":24,"sub":"am3d","t":["FDM","הדפסה תלת-ממדית"],"why":{"he":"אב טיפוס, מתקן או חלק בודד מפלסטיק בלי כלי.","en":"A prototype, a fixture or a single plastic part with no tooling."}}],"FEAT":[{"id":"deep","he":"חור עמוק וצר","en":"Deep, narrow hole","ops":[{"he":"קידוח עמוק (Gun Drilling)","en":"Deep hole drilling (gun drilling)","m":["machine-gun-drilling"],"t":["gun drilling","קידוח עמוק"],"mats":["steel","stain","alu","ti","ni","cu","ci","plas"]},{"he":"קידוח EDM לחורים קטנים","en":"EDM hole drilling","m":["machine-edm-hole-drilling"],"t":["EDM","קידוח"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"]}]},{"id":"hole","he":"חורים מדויקים","en":"Precise holes","ops":[{"he":"קידוח וריימר","en":"Drilling and reaming","m":["machine-pillar-drill","machine-vmc-3axis"],"t":["ריימר","reaming"],"mats":["steel","stain","alu","ti","ni","cu","ci","plas"],"it":[6,10],"ra":[1.6,3.2,0.8]},{"he":"הונינג לקדח","en":"Honing the bore","m":["machine-honing"],"t":["הונינג","honing"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"],"it":[4,5],"ra":[0.2,0.8,0.05]}]},{"id":"key","he":"חריץ שגם או ספליין פנימי","en":"Keyway or inner spline","ops":[{"he":"ברוצ'ינג","en":"Broaching","m":["machine-broaching"],"t":["ברוצ'ינג","broaching"],"mats":["steel","stain","alu","cu","ci","ti"]},{"he":"Gear Shaping","en":"Gear shaping","m":["machine-gear-shaper"],"t":["gear shaping"],"mats":["steel","stain","alu","cu","ci","plas"]},{"he":"EDM חוט","en":"Wire EDM","m":["machine-wire-edm"],"t":["wire edm"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"]}]},{"id":"thread","he":"הברגה חיצונית","en":"External thread","ops":[{"he":"גלגול הברגות","en":"Thread rolling","m":["machine-thread-rolling"],"t":["גלגול הברגה","thread rolling"],"mats":["steel","stain","alu","ti","cu"]},{"he":"חריטת הברגה","en":"Thread turning","m":["machine-lathe"],"t":["הברגה","threading"],"mats":["steel","stain","alu","ti","ni","cu","ci","plas","hard"]}]},{"id":"corner","he":"פינות פנימיות חדות","en":"Sharp inside corners","ops":[{"he":"EDM חוט","en":"Wire EDM","m":["machine-wire-edm"],"t":["wire edm"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"]},{"he":"EDM שיקוע","en":"Sinker EDM","m":["machine-sinker-edm"],"t":["sinker edm"],"mats":["steel","stain","alu","ti","ni","cu","ci","hard"]}]}],"SRC":{"mh":{"he":"Machinery's Handbook, מהדורה 31 – טבלה 8: קשר בין תהליכי עיבוד לדרגות IT (לפי ANSI/ASME B4.2)","en":"Machinery's Handbook, 31st ed. – Table 8: relation of machining processes to IT grades (after ANSI/ASME B4.2)","u":"https://online.flippingbook.com/view/954192180/755"},"xo":{"he":"Xometry – Limits & Fits: דרגות IT אופייניות לכל פעולת עיבוד (לפי אותה טבלה)","en":"Xometry – Limits & Fits: typical IT grades per machining operation (after the same table)","u":"https://xometry.pro/en/?p=131415"},"ra":{"he":"ASME B46.1 – חספוס שמתקבל בשיטות ייצור נפוצות (הטבלה כפי שמובאת בעזרה של Autodesk Inventor)","en":"ASME B46.1 – surface roughness produced by common production methods (the chart as given in the Autodesk Inventor help)","u":"https://help.autodesk.com/cloudhelp/2016/ENU/Inventor-Help/files/GUID-AB89A817-38AB-4DC0-8594-54847FB0034B.htm"},"iso":{"he":"ISO 286-1 – דרגות סובלנות סטנדרטיות IT (ויקיפדיה: IT Grade)","en":"ISO 286-1 – standard tolerance grades IT (Wikipedia: IT Grade)","u":"https://en.wikipedia.org/wiki/IT_Grade"},"ksu":{"he":"אוניברסיטת המלך סעוד – טבלת דרגות IT לפי שימוש: יציקת לחץ IT14, יציקת חול IT16","en":"King Saud University notes – IT grades by use: die casting IT14, sand casting IT16","u":"https://faculty.ksu.edu.sa/sites/default/files/iso_fit_tables_ams_feb13_16.pdf"},"cam":{"he":"אוניברסיטת קיימברידג' – השוואת עלויות של תהליכים: עלות כלי מול עלות ריצה וגודל סדרה","en":"University of Cambridge – comparing the costs of processing routes: tooling cost against running cost and batch size","u":"https://www-materials.eng.cam.ac.uk/mpsite/tutorial/non_IE/costs.html"}},"NAMES":{"machine-5axis-robot-cell":["תא אוטומציה: שתי כרסומות 5 צירים ורובוט","Automation cell: two 5-axis mills and a robot"],"machine-broaching":["מכונת broaching אנכית (משיכה פנימית)","Vertical broaching machine (internal pull)"],"machine-centerless-grinder":["משחזת centerless בהזנה רציפה","Through-feed centerless grinder"],"machine-cnc-5axis":["מרכז עיבוד CNC בחמישה צירים","5-axis CNC machining centre"],"machine-conventional-lathe":["מחרטה קונבנציונלית","Conventional lathe"],"machine-cyl-grinder":["משחזת עגולה חיצונית CNC","CNC external cylindrical grinder"],"machine-ded-hybrid":["מכונה היברידית: DED וכרסום 5 צירים","Hybrid machine: DED and 5-axis milling"],"machine-deep-drawing-press":["מכבש משיכה עמוקה (Deep Drawing)","Deep drawing press"],"machine-die-casting":["מכונת יציקת לחץ (תא קר)","Die casting machine (cold chamber)"],"machine-ebm-powder-bed":["מדפסת מתכת בקרן אלקטרונים (EB-PBF)","Electron beam metal printer (EB-PBF)"],"machine-edm-hole-drilling":["מכונת חירור בניצוץ","Small hole drilling EDM"],"machine-extrusion-press":["מכבש אקסטרוזיה (שיחול)","Extrusion press"],"machine-fdm-printer":["מדפסת FDM תעשייתית","Industrial FDM printer"],"machine-flow-forming":["מכונת Flow Forming (עיצוב צינורות בגלגלות)","CNC flow forming machine"],"machine-forging-press":["מכבש חישול הידראולי (חישול חם בתבנית)","Hydraulic forging press (hot die forging)"],"machine-gantry-mill":["כרסומת גשר (Gantry)","Gantry milling machine"],"machine-gear-grinder":["משחזת גלגלי שיניים (השחזת פרופיל)","Gear grinding machine (profile grinding)"],"machine-gear-hobbing":["מכונת חיתוך גלגלי שיניים (Hobbing)","Gear hobbing machine"],"machine-gear-shaper":["מכונת Gear Shaping לשיניים פנימיות","Gear shaper for internal teeth"],"machine-guillotine-shear":["מספריים גיליוטינה הידראוליות לפח","Hydraulic guillotine shear"],"machine-gun-drilling":["מכונת קידוח עמוק (Gun Drilling)","Gun drilling machine (deep hole drilling)"],"machine-hbm-7axis":["כרסומת בורינג אופקית ב-7 צירים","7-axis horizontal boring mill"],"machine-hmc-pallet":["מרכז עיבוד אופקי עם מחליף פאלטים","Horizontal machining centre with a pallet changer"],"machine-honing":["מכונת הונינג אנכית","Vertical honing machine"],"machine-injection-molding":["מכונת הזרקת פלסטיק","Injection moulding machine"],"machine-investment-casting":["יציקה בשעווה נעלמת (Investment Casting)","Investment casting (lost wax)"],"machine-knee-mill":["כרסומת קונבנציונלית","Conventional knee mill"],"machine-lapping":["מכונת לפינג שטוח (Lapping)","Flat lapping machine"],"machine-laser-cutter":["מכונת חיתוך בלייזר סיבי","Fibre laser cutting machine"],"machine-laser-tube-cutter":["לייזר לחיתוך צינורות","Laser tube cutter"],"machine-lathe":["מחרטת CNC","CNC lathe"],"machine-metal-3d-printer":["מדפסת מתכת (L-PBF, מצע אבקה ולייזר)","Metal 3D printer (L-PBF, laser powder bed fusion)"],"machine-metal-binder-jetting":["מדפסת מתכת בהתזת חומר מקשר (Binder Jetting)","Metal binder jetting printer"],"machine-metal-spinning":["מכונת ספינינג CNC (Metal Spinning)","CNC metal spinning machine"],"machine-millturn":["מכונת חריטה-כרסום רב-משימתית","Multi-tasking mill-turn machine"],"machine-mim":["הזרקת אבקת מתכת (MIM): הוצאת מקשר וסינטור","Metal injection moulding (MIM): debinding and sintering"],"machine-multispindle-lathe":["מחרטה אוטומטית רב-צירית","Multi-spindle automatic lathe"],"machine-multitask-9axis":["מרכז חריטה-כרסום רב-משימתי ב-9 צירים","9-axis multi-tasking turn-mill centre"],"machine-pillar-drill":["מקדחה עמודית","Pillar drilling machine"],"machine-plasma-cutter":["מכונת חיתוך פלזמה CNC","CNC plasma cutting machine"],"machine-plate-roll":["מערגלת פחים (4 גלילים)","Plate bending machine (4-roll)"],"machine-press-brake":["מכופפת CNC (Press brake)","CNC press brake"],"machine-progressive-die-press":["מכבש עם סטמפה מתקדמת","Progressive die press"],"machine-sand-casting-line":["קו יציקת חול אוטומטי (Sand Casting Line)","Automatic sand casting line"],"machine-sinker-edm":["מכונת EDM שיקוע","Sinker EDM machine"],"machine-surface-grinder":["משחזת שטוחה CNC","CNC surface grinder"],"machine-swiss":["מחרטה שוויצרית (ראש ציר נוסע)","Swiss-type lathe (sliding headstock)"],"machine-thread-rolling":["מכונת גלגול הברגות (Thread Rolling)","Thread rolling machine"],"machine-tube-bender":["מכופפת צינורות CNC","CNC tube bender"],"machine-turret-punch":["מנקבת צריח CNC (Turret punch)","CNC turret punch press"],"machine-twin-turret-9axis":["מרכז חריטה עם שני ספינדלים ושני צריחים (9 צירים)","Twin-spindle, twin-turret turning centre (9 axes)"],"machine-vmc-3axis":["מרכז עיבוד CNC אנכי בשלושה צירים","3-axis vertical CNC machining centre"],"machine-vtl":["מחרטה אנכית VTL","Vertical turning lathe (VTL)"],"machine-waterjet":["מכונת חיתוך בסילון מים (Waterjet)","Waterjet cutting machine"],"machine-wire-arc-additive":["מכונת ייצור תוספתי בקשת וחוט (WAAM)","Wire arc additive manufacturing machine (WAAM)"],"machine-wire-edm":["מכונת EDM חוט (חיתוך חוט)","Wire EDM machine"]}};
  function run() { try { init(); } catch (e) { if (window.console && console.warn) { console.warn('[part]', e); } } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }

  var doc = document;
  var HE = (doc.documentElement.getAttribute('lang') || 'he').toLowerCase().indexOf('he') === 0;
  var BASE = HE ? '/' : '/en/';
  var L = function (o) { return HE ? o.he : o.en; };
  var T = HE ? {
    tabSearch: 'חיפוש לפי מושג', tabPart: 'איזה תהליך מתאים לחלק שלי?',
    intro: 'בוחרים חומר, צורה, גודל, כמות, דיוק וחספוס, ומקבלים תהליכים מתאימים. לכל תהליך מוצג גם שלב הגמר שהוא צריך, ויש קישורים לדגם המכונה, לפרק בקורס ולמושגים במילון.',
    mat: 'חומר', shape: 'צורת החלק', size: 'גודל החלק', qty: 'כמות', tol: 'הסובלנות ההדוקה ביותר', ra: 'החספוס הנדרש (Ra)', feat: 'מאפיינים בחלק', flags: 'דרישות נוספות',
    dim: 'מידה נומינלית (מ״מ)', pm: 'סובלנות ± (מ״מ)', tolNone: 'אין דרישה מיוחדת', raNone: 'לא חשוב',
    need: 'כדי לקבל המלצות, בוחרים חומר וצורה.', res: 'תהליכים מתאימים', feats: 'פעולות למאפיינים שבחרת', notFit: 'תהליכים שלא מתאימים', src: 'מקורות',
    req: 'הדרישה', itReq: 'דרגת סובלנות נדרשת', itLoose: 'רופפת מ-IT16', itTight: 'הדוקה מ-IT3',
    qOk: 'כמות: מתאים', qMid: 'כמות: אפשרי', qBad: 'כמות: לא כלכלי',
    tOk: 'דיוק: בתנאים רגילים', tTight: 'דיוק: בגבול היכולת', tFin: 'דיוק: צריך שלב גמר', tBeyond: 'דיוק: מעבר ליכולת', tUnk: 'דיוק: לא צוין במקורות',
    rOk: 'חספוס: בתנאים רגילים', rTight: 'חספוס: אפשרי בתנאים מיוחדים', rFin: 'חספוס: צריך שלב גמר', rBeyond: 'חספוס: מעבר ליכולת', rUnk: 'חספוס: לא צוין במקורות',
    route: 'מסלול מוצע', models: 'דגם אינטראקטיבי', course: 'פרק בקורס', page: 'בעמוד הטכנולוגיות', terms: 'מושגים', pricing: 'תמחיר', tolPage: 'טבלת IT', raPage: 'חספוס לפי תהליך',
    data: 'נתונים', itData: 'IT {a}–{b}', raData: 'Ra {a}–{b} µm', share: 'קישור לבחירה הזו', copied: 'הקישור הועתק', reset: 'איפוס',
    why: { mat: 'החומר לא מתאים לתהליך', shape: 'הצורה לא מתאימה לתהליך', size: 'הגודל לא מתאים לתהליך', seam: 'נשאר תפר ריתוך' },
    note: 'המלצה ראשונית לפי טבלאות כלליות. לפי המקורות, היכולת בפועל תלויה בגודל, בחומר, בהעמדה ובמצב הכלי. ההתאמה לכמות היא הערכה איכותית של הדף לפי עלות הכלי, ולא נתון מספרי.',
    more: 'עוד {n}', none: 'לא נמצא תהליך שמתאים לכל הדרישות. אפשר לשנות את הצורה, את החומר או את הכמות.'
  } : {
    tabSearch: 'Search by term', tabPart: 'Which process suits my part?',
    intro: 'Pick the material, the shape, the size, the quantity, the accuracy and the roughness, and get the processes that fit. Each process shows the finishing step it needs, with links to the machine model, the course chapter and the glossary.',
    mat: 'Material', shape: 'Shape of the part', size: 'Size of the part', qty: 'Quantity', tol: 'Tightest tolerance', ra: 'Required roughness (Ra)', feat: 'Features of the part', flags: 'Other requirements',
    dim: 'Nominal size (mm)', pm: 'Tolerance ± (mm)', tolNone: 'No special requirement', raNone: 'Not important',
    need: 'Pick a material and a shape to get suggestions.', res: 'Processes that fit', feats: 'Operations for the features you picked', notFit: 'Processes that do not fit', src: 'Sources',
    req: 'Requirement', itReq: 'Required tolerance grade', itLoose: 'looser than IT16', itTight: 'tighter than IT3',
    qOk: 'Quantity: suits', qMid: 'Quantity: possible', qBad: 'Quantity: not economical',
    tOk: 'Accuracy: under normal conditions', tTight: 'Accuracy: at the limit', tFin: 'Accuracy: needs a finishing step', tBeyond: 'Accuracy: beyond capability', tUnk: 'Accuracy: not given in the sources',
    rOk: 'Roughness: under normal conditions', rTight: 'Roughness: possible under special conditions', rFin: 'Roughness: needs a finishing step', rBeyond: 'Roughness: beyond capability', rUnk: 'Roughness: not given in the sources',
    route: 'Suggested route', models: 'Interactive model', course: 'Course chapter', page: 'On the technologies page', terms: 'Terms', pricing: 'Cost estimating', tolPage: 'IT table', raPage: 'Roughness by process',
    data: 'Data', itData: 'IT {a}–{b}', raData: 'Ra {a}–{b} µm', share: 'Link to this choice', copied: 'Link copied', reset: 'Reset',
    why: { mat: 'the material does not suit the process', shape: 'the shape does not suit the process', size: 'the size does not suit the process', seam: 'a weld seam remains' },
    note: 'A first suggestion from general tables. According to the sources, the real capability depends on the size, the material, the workholding and the tool condition. The fit to the quantity is the page\'s qualitative judgement from the cost of the tooling, not a number.',
    more: '{n} more', none: 'No process fits all the requirements. Try another shape, material or quantity.'
  };
  var OPT = {
    mat: [['steel', 'פלדת פחמן וסגסוגת', 'Carbon and alloy steel'], ['stain', 'נירוסטה', 'Stainless steel'], ['alu', 'אלומיניום', 'Aluminium'], ['ti', 'טיטניום', 'Titanium'], ['ni', 'סגסוגות ניקל', 'Nickel alloys'],
      ['cu', 'נחושת ופליז', 'Copper and brass'], ['ci', 'ברזל יצוק', 'Cast iron'], ['hard', 'פלדה מוקשית', 'Hardened steel'], ['plas', 'פלסטיק', 'Plastic']],
    shape: [['rot', 'סיבובי', 'Rotational', 'גל, פין, תותב', 'shaft, pin, bush'], ['pris', 'פריזמטי', 'Prismatic', 'בלוק, גוף, תושבת', 'block, housing, bracket'], ['flat', 'פח שטוח', 'Flat sheet part', 'חיתוך מתאר וחורים', 'outline and holes'],
      ['bent', 'פח מכופף', 'Bent sheet part', 'תעלה, קופסה, תושבת', 'channel, box, bracket'], ['cup', 'כוס מפח', 'Cup from sheet', 'כוס, כיפה, קונוס', 'cup, dome, cone'], ['tube', 'צינור או גוף חלול', 'Tube or hollow body', 'דופן, קדח, תותב ארוך', 'wall, bore, long sleeve'],
      ['bend', 'צינור מכופף', 'Bent tube or rod', 'קו צנרת, מסגרת', 'pipe run, frame'], ['c3d', 'מורכב תלת-ממדי', 'Complex 3D', 'משטחים חופשיים, חללים פנימיים', 'free-form faces, inner cavities'],
      ['prof', 'פרופיל ארוך', 'Long profile', 'חתך קבוע לאורך', 'constant section'], ['gear', 'גלגל שיניים או ספליין', 'Gear or spline', 'שיניים חיצוניות או פנימיות', 'external or internal teeth'], ['die', 'חלל בחומר קשה', 'Cavity in hard material', 'תבנית, כלי', 'mould, die']],
    size: [['s', 'קטן', 'Small', 'עד 50 מ״מ', 'up to 50 mm'], ['m', 'בינוני', 'Medium', '50–500 מ״מ', '50–500 mm'], ['l', 'גדול', 'Large', 'מעל 500 מ״מ', 'over 500 mm']],
    qty: [['0', '1–10', '1–10'], ['1', '10–1,000', '10–1,000'], ['2', '1,000–10,000', '1,000–10,000'], ['3', 'מעל 10,000', 'over 10,000']],
    ra: [['12.5', '12.5'], ['6.3', '6.3'], ['3.2', '3.2'], ['1.6', '1.6'], ['0.8', '0.8'], ['0.4', '0.4'], ['0.2', '0.2'], ['0.1', '0.1'], ['0.05', '0.05']],
    flags: [['seam', 'בלי תפר ריתוך', 'No weld seam'], ['str', 'חוזק ועייפות גבוהים (זרימת סיבים)', 'High strength and fatigue (grain flow)']]
  };
  var FAM = { mach: ['עיבוד שבבי', 'Machining'], edm: ['עיבוד בניצוץ', 'EDM'], fin: ['גמר', 'Finishing'], sheet: ['פח וחיתוך', 'Sheet and cutting'], form: ['עיצוב', 'Forming'], cast: ['יציקה', 'Casting'], am: ['ייצור תוספתי', 'Additive'], plas: ['פלסטיק', 'Plastics'] };

  // ---- ISO 286-1: standard tolerance unit and grades (IT5–IT16 from the unit; IT3 and IT4 from the table, up to 500 mm) --------------------------------------
  var R = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150];
  var IT3 = [2, 2.5, 2.5, 3, 4, 4, 5, 6, 8, 10, 12, 13, 15], IT4 = [3, 4, 4, 5, 6, 7, 8, 10, 12, 14, 16, 18, 20];
  var MULT = { 5: 7, 6: 10, 7: 16, 8: 25, 9: 40, 10: 64, 11: 100, 12: 160, 13: 250, 14: 400, 15: 640, 16: 1000 };
  function rangeOf(d) { for (var k = 0; k < R.length; k++) { if (d <= R[k]) { return k; } } return -1; }
  function itTol(g, d) {   // µm
    var k = rangeOf(d); if (k < 0) { return null; }
    if (g === 3) { return k < 13 ? IT3[k] : null; } if (g === 4) { return k < 13 ? IT4[k] : null; }
    var lo = k === 0 ? 1 : R[k - 1], hi = R[k], dg = Math.sqrt(lo * hi), i = d <= 500 ? 0.45 * Math.cbrt(dg) + 0.001 * dg : 0.004 * dg + 2.1;
    return MULT[g] * i;
  }
  function reqIT(d, band) {   // the loosest grade whose tolerance still fits inside the band
    if (!(d > 0) || !(band > 0) || rangeOf(d) < 0) { return null; }
    for (var g = 16; g >= 3; g--) { var t = itTol(g, d); if (t != null && t <= band + 1e-9) { return { g: g, t: t }; } }
    return { g: 2, t: null };
  }

  // ---- state ---------------------------------------------------------------------------------------------------------------------------------------------------
  var S = { mat: '', shape: '', size: '', qty: '', d: '', pm: '', ra: '', feat: {}, flags: {} };
  function readHash() {
    var h = location.hash.replace(/^#/, ''); if (h.indexOf('part') !== 0) { return false; }
    S = { mat: '', shape: '', size: '', qty: '', d: '', pm: '', ra: '', feat: {}, flags: {} };
    h.split('&').slice(1).forEach(function (kv) {
      var p = kv.split('='), k = p[0], v = decodeURIComponent(p[1] || '');
      if (k === 'f') { v.split(',').forEach(function (x) { if (x) { S.feat[x] = 1; } }); } else if (k === 'x') { v.split(',').forEach(function (x) { if (x) { S.flags[x] = 1; } }); } else if (k in S) { S[k] = v; }
    });
    return true;
  }
  function hashOf() {
    var a = ['part']; ['mat', 'shape', 'size', 'qty', 'd', 'pm', 'ra'].forEach(function (k) { if (S[k]) { a.push(k + '=' + encodeURIComponent(S[k])); } });
    var f = Object.keys(S.feat).filter(function (k) { return S.feat[k]; }), x = Object.keys(S.flags).filter(function (k) { return S.flags[k]; });
    if (f.length) { a.push('f=' + f.join(',')); } if (x.length) { a.push('x=' + x.join(',')); }
    return '#' + a.join('&');
  }

  // ---- the logic -----------------------------------------------------------------------------------------------------------------------------------------------
  function has(a, v) { return a && a.indexOf(v) >= 0; }
  function termsOf(t) { return HE ? t : t.filter(function (x) { return !/[\u0590-\u05FF]/.test(x); }); }   /* the English smart search indexes English words only */
  function evaluate() {
    var req = { it: null, ra: S.ra ? parseFloat(S.ra) : null, band: null };
    var d = parseFloat(S.d), pm = parseFloat(S.pm);
    if (d > 0 && pm > 0) { req.band = 2 * pm * 1000; req.itr = reqIT(d, req.band); req.it = req.itr ? req.itr.g : null; }
    var band = S.qty === '' ? null : +S.qty, out = [], no = [];
    var FIN = D.P.filter(function (p) { return p.fin; });
    D.P.forEach(function (p) {
      if (p.fin) { return; }
      if (p.feat && !S.feat[p.feat]) { return; }
      if (!has(p.mats, S.mat)) { no.push([p, T.why.mat]); return; }
      if (!has(p.shapes, S.shape)) { no.push([p, T.why.shape]); return; }
      if (S.size && p.size && !has(p.size, S.size)) { no.push([p, T.why.size]); return; }
      if (S.flags.seam && p.id === 'roll') { no.push([p, T.why.seam]); return; }
      var r = { p: p, score: 0 };
      r.q = band == null ? null : p.q[band];
      r.score += r.q == null ? 10 : r.q * 10;
      r.tol = req.it == null ? 'na' : !p.it ? 'unk' : req.it >= p.it[1] ? 'ok' : req.it >= p.it[0] ? 'tight' : 'fin';
      r.rr = req.ra == null ? 'na' : !p.ra ? 'unk' : req.ra >= p.ra[0] ? 'ok' : req.ra >= p.ra[2] ? 'tight' : 'fin';
      if (r.tol === 'fin' || r.rr === 'fin') {
        var cands = FIN.filter(function (f) {
          if (!has(f.mats, S.mat) || !has(f.shapes, S.shape)) { return false; }
          if (r.tol === 'fin' && !(f.it && req.it >= f.it[0])) { return false; }
          if (req.ra != null && !(f.ra && req.ra >= f.ra[2])) { return false; }
          return true;
        });
        // the least precise finishing step that still reaches the requirement is the cheaper one
        cands.sort(function (a, b) { return ((b.it ? b.it[0] : 0) - (a.it ? a.it[0] : 0)) || ((b.ra ? b.ra[2] : 0) - (a.ra ? a.ra[2] : 0)); });
        r.fin = cands[0] || null;
        if (!r.fin) { if (r.tol === 'fin') { r.tol = 'beyond'; } if (r.rr === 'fin') { r.rr = 'beyond'; } }
      }
      var pts = { ok: 6, tight: 4, fin: 2, unk: 3, na: 3, beyond: -8 };
      r.score += pts[r.tol] + pts[r.rr];
      if (S.flags.str && (p.id === 'forge' || p.id === 'trol' || p.id === 'ff')) { r.score += 5; }
      if (S.flags.seam && (p.id === 'draw' || p.id === 'ff' || p.id === 'spin' || p.id === 'ext')) { r.score += 2; }
      out.push(r);
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return { req: req, ok: out, no: no };
  }

  // ---- rendering -----------------------------------------------------------------------------------------------------------------------------------------------
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function bdi(s) { return '<bdi>' + esc(s) + '</bdi>'; }
  function fmt(t, o) { return t.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function srcRef(k) { var i = Object.keys(D.SRC).indexOf(k) + 1; return '<a class="pf-ref" href="#pf-src-' + k + '" title="' + esc(L(D.SRC[k])) + '">[' + i + ']</a>'; }
  function mname(slug) { var n = D.NAMES[slug]; return n ? (HE ? n[0] : n[1]) : slug; }
  function links(p) {
    var h = '<div class="pf-links">';
    if (p.m && p.m.length) { h += '<div><b>' + T.models + ':</b> ' + p.m.filter(function (s) { return D.NAMES[s]; }).map(function (s) { return '<a href="' + BASE + s + '.html">' + esc(mname(s)) + '</a>'; }).join(' · ') + '</div>'; }
    var more = [];
    if (p.ch != null) { more.push('<a href="' + (HE ? '/manufacturing-course.html' : '/en/manufacturing-course-en.html') + '#ch=' + p.ch + '">🎬 ' + T.course + '</a>'); }
    if (p.sub) { more.push('<a href="' + BASE + 'mfgtech.html#sub=' + p.sub + '">📖 ' + T.page + '</a>'); }
    if (p.fam === 'mach' || p.fam === 'fin' || p.fam === 'edm') { more.push('<a href="' + BASE + 'pricing.html#sub=calc">💰 ' + T.pricing + '</a>'); }
    if (more.length) { h += '<div>' + more.join(' · ') + '</div>'; }
    if (p.t && termsOf(p.t).length) { h += '<div><b>' + T.terms + ':</b> ' + termsOf(p.t).map(function (t) { return '<a href="' + BASE + 'explore.html?q=' + encodeURIComponent(t) + '">' + bdi(t) + '</a>'; }).join(' · ') + '</div>'; }
    return h + '</div>';
  }
  function dataLine(p) {
    var a = [];
    if (p.it) { a.push(bdi(p.it[0] === p.it[1] ? 'IT' + p.it[0] : fmt(T.itData, { a: p.it[0], b: p.it[1] })) + ' ' + (p.it[0] >= 14 ? srcRef('ksu') : srcRef('mh') + srcRef('xo'))); }
    if (p.ra) { a.push(bdi(p.ra[0] === p.ra[1] ? 'Ra ' + p.ra[0] + ' µm' : fmt(T.raData, { a: p.ra[0], b: p.ra[1] })) + ' ' + srcRef('ra')); }
    return a.length ? '<div class="pf-data"><b>' + T.data + ':</b> ' + a.join(' · ') + '</div>' : '';
  }
  function chip(cls, text) { return '<li class="pf-c-' + cls + '">' + text + '</li>'; }
  function card(r, i) {
    var p = r.p, h = '<article class="pf-card"><div class="pf-head"><span class="pf-n">' + (i + 1) + '</span><h3>' + esc(L(p)) + '</h3><span class="pf-fam">' + FAM[p.fam][HE ? 0 : 1] + '</span></div>';
    h += '<p class="pf-why">' + esc(L(p.why)) + '</p><ul class="pf-chips">';
    if (r.q != null) { h += r.q === 2 ? chip('ok', T.qOk) : r.q === 1 ? chip('mid', T.qMid) : chip('bad', T.qBad); }
    var TT = { ok: ['ok', T.tOk], tight: ['mid', T.tTight], fin: ['mid', T.tFin], beyond: ['bad', T.tBeyond], unk: ['unk', T.tUnk] }, RR = { ok: ['ok', T.rOk], tight: ['mid', T.rTight], fin: ['mid', T.rFin], beyond: ['bad', T.rBeyond], unk: ['unk', T.rUnk] };
    if (TT[r.tol]) { h += chip(TT[r.tol][0], TT[r.tol][1]); } if (RR[r.rr]) { h += chip(RR[r.rr][0], RR[r.rr][1]); }
    h += '</ul>';
    if (r.fin) { h += '<p class="pf-route"><b>' + T.route + ':</b> ' + esc(L(p)) + (HE ? ' ← ' : ' → ') + esc(L(r.fin)) + '</p>'; }
    h += dataLine(p) + (r.fin ? '<div class="pf-data"><b>' + esc(L(r.fin)) + ':</b> ' + dataLine(r.fin).replace(/^<div class="pf-data"><b>[^<]*<\/b> /, '').replace(/<\/div>$/, '') + '</div>' : '') + links(p);
    if (r.fin) { h += '<details class="pf-finl"><summary>' + esc(L(r.fin)) + '</summary><p class="pf-why">' + esc(L(r.fin.why)) + '</p>' + links(r.fin) + '</details>'; }
    return h + '</article>';
  }
  function render() {
    var box = doc.getElementById('pf-out'); if (!box) { return; }
    try { history.replaceState(null, '', location.pathname + location.search + hashOf()); } catch (e) { /* ignore */ }
    paintForm();
    var ev = evaluate(), h = '';
    // the requirement, in words
    var reqTxt = [];
    if (ev.req.itr) { var g = ev.req.itr.g; var loose = g === 16 && ev.req.band > (itTol(16, +S.d) || 0) * 1.6; reqTxt.push(T.itReq + ': <b>' + bdi(loose ? T.itLoose : g < 3 ? T.itTight : 'IT' + g) + '</b>' + (!loose && g >= 3 && ev.req.itr.t ? ' (' + bdi('IT' + g + ' = ' + Math.round(ev.req.itr.t) + ' µm · Ø' + S.d + ' mm') + ') ' : ' ') + srcRef('iso') + ' · <a href="' + BASE + 'tol.html#sub=it">' + T.tolPage + '</a>'); }
    if (ev.req.ra != null) { reqTxt.push(bdi('Ra ' + S.ra + ' µm') + ' · <a href="' + BASE + 'surface.html#sub=process">' + T.raPage + '</a>'); }
    if (reqTxt.length) { h += '<div class="pf-req"><b>' + T.req + ':</b> ' + reqTxt.join(' · ') + '</div>'; }
    if (!S.mat || !S.shape) { box.innerHTML = h + '<p class="pf-need">' + T.need + '</p>' + sources(); return; }
    h += '<h2 class="pf-h">' + T.res + '</h2>';
    var top = ev.ok.filter(function (r) { return r.tol !== 'beyond' && r.rr !== 'beyond'; });
    if (!top.length) { h += '<p class="pf-need">' + T.none + '</p>'; }
    top.slice(0, 6).forEach(function (r, i) { h += card(r, i); });
    if (top.length > 6) { h += '<details class="pf-more"><summary>' + fmt(T.more, { n: top.length - 6 }) + '</summary>' + top.slice(6).map(function (r, i) { return card(r, i + 6); }).join('') + '</details>'; }
    // features
    var fs = D.FEAT.filter(function (f) { return S.feat[f.id]; });
    if (fs.length) {
      h += '<h2 class="pf-h">' + T.feats + '</h2>';
      fs.forEach(function (f) {
        var ops = f.ops.filter(function (o) { return has(o.mats, S.mat); });
        h += '<article class="pf-card pf-feat"><div class="pf-head"><h3>' + esc(L(f)) + '</h3></div>' + (ops.length ? ops.map(function (o) { return '<div class="pf-op"><b>' + esc(L(o)) + '</b>' + dataLine(o) + links(o) + '</div>'; }).join('') : '<p class="pf-why">' + T.why.mat + '</p>') + '</article>';
      });
    }
    var bad = ev.ok.filter(function (r) { return r.tol === 'beyond' || r.rr === 'beyond'; }).map(function (r) { return [r.p, r.tol === 'beyond' ? T.tBeyond : T.rBeyond]; }).concat(ev.no);
    if (bad.length) { h += '<details class="pf-more pf-no"><summary>' + T.notFit + ' (' + bad.length + ')</summary><ul>' + bad.map(function (b) { return '<li><b>' + esc(L(b[0])) + '</b>: ' + esc(b[1]) + '</li>'; }).join('') + '</ul></details>'; }
    box.innerHTML = h + '<p class="pf-note">' + T.note + ' ' + srcRef('xo') + srcRef('cam') + '</p>' + sources();
  }
  function sources() {
    return '<details class="pf-src"><summary>' + T.src + '</summary><ol>' + Object.keys(D.SRC).map(function (k) { return '<li id="pf-src-' + k + '"><a href="' + D.SRC[k].u + '" target="_blank" rel="noopener">' + esc(L(D.SRC[k])) + '</a></li>'; }).join('') + '</ol></details>';
  }

  // ---- the form ------------------------------------------------------------------------------------------------------------------------------------------------
  function group(key, title, opts, cls) {
    var h = '<fieldset class="pf-f ' + (cls || '') + '"><legend>' + title + '</legend><div class="pf-opts">';
    opts.forEach(function (o) { h += '<button type="button" class="pf-o" data-k="' + key + '" data-v="' + o[0] + '" aria-pressed="false"><span>' + esc(HE ? o[1] : o[2]) + '</span>' + (o[3] ? '<small>' + esc(HE ? o[3] : o[4]) + '</small>' : '') + '</button>'; });
    return h + '</div></fieldset>';
  }
  function form() {
    var h = '<p class="pf-intro">' + T.intro + '</p><div class="pf-form">';
    h += group('mat', T.mat, OPT.mat) + group('shape', T.shape, OPT.shape, 'pf-wide') + group('size', T.size, OPT.size) + group('qty', T.qty, OPT.qty.map(function (o) { return [o[0], o[1], o[2]]; }));
    h += '<fieldset class="pf-f"><legend>' + T.tol + '</legend><div class="pf-tol"><label>' + T.dim + '<input type="number" inputmode="decimal" min="0.1" max="3150" step="any" id="pf-d"></label><label>' + T.pm + '<input type="number" inputmode="decimal" min="0.0005" step="any" id="pf-pm"></label></div><output id="pf-itout" class="pf-itout"></output></fieldset>';
    h += group('ra', T.ra, OPT.ra.map(function (o) { return [o[0], o[1], o[1]]; }).concat([['', T.raNone, T.raNone]]));
    h += '<fieldset class="pf-f pf-wide"><legend>' + T.feat + '</legend><div class="pf-opts">' + D.FEAT.map(function (f) { return '<label class="pf-chk"><input type="checkbox" data-feat="' + f.id + '"> ' + esc(L(f)) + '</label>'; }).join('') + '</div></fieldset>';
    h += '<fieldset class="pf-f pf-wide"><legend>' + T.flags + '</legend><div class="pf-opts">' + OPT.flags.map(function (o) { return '<label class="pf-chk"><input type="checkbox" data-flag="' + o[0] + '"> ' + esc(HE ? o[1] : o[2]) + '</label>'; }).join('') + '</div></fieldset>';
    h += '</div><div class="pf-bar"><button type="button" class="pf-btn" id="pf-share">🔗 ' + T.share + '</button><button type="button" class="pf-btn" id="pf-reset">' + T.reset + '</button><span id="pf-msg" aria-live="polite"></span></div><div id="pf-out" aria-live="polite"></div>';
    return h;
  }
  function paintForm() {
    var root = doc.getElementById('xpart'); if (!root) { return; }
    root.querySelectorAll('.pf-o').forEach(function (b) { b.setAttribute('aria-pressed', String(S[b.dataset.k] === b.dataset.v && (b.dataset.v !== '' || b.dataset.k === 'ra'))); });
    root.querySelectorAll('[data-feat]').forEach(function (c) { c.checked = !!S.feat[c.dataset.feat]; });
    root.querySelectorAll('[data-flag]').forEach(function (c) { c.checked = !!S.flags[c.dataset.flag]; });
    var o = doc.getElementById('pf-itout'), d = parseFloat(S.d), pm = parseFloat(S.pm);
    if (o) { var r = d > 0 && pm > 0 ? reqIT(d, 2 * pm * 1000) : null; o.innerHTML = r ? bdi(r.g < 3 ? T.itTight : 'IT' + r.g) : ''; }
  }
  function wire(root) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest('.pf-o'); if (!b) { return; }
      var k = b.dataset.k; S[k] = S[k] === b.dataset.v && k !== 'ra' ? '' : b.dataset.v; render();
    });
    root.addEventListener('change', function (e) {
      var c = e.target; if (c.dataset.feat) { S.feat[c.dataset.feat] = c.checked ? 1 : 0; render(); } else if (c.dataset.flag) { S.flags[c.dataset.flag] = c.checked ? 1 : 0; render(); }
    });
    var di = doc.getElementById('pf-d'), pi = doc.getElementById('pf-pm');
    di.value = S.d; pi.value = S.pm;
    di.addEventListener('input', function () { S.d = di.value; render(); });
    pi.addEventListener('input', function () { S.pm = pi.value; render(); });
    doc.getElementById('pf-reset').addEventListener('click', function () { S = { mat: '', shape: '', size: '', qty: '', d: '', pm: '', ra: '', feat: {}, flags: {} }; di.value = ''; pi.value = ''; render(); });
    doc.getElementById('pf-share').addEventListener('click', function () {
      var u = location.origin + location.pathname + hashOf(), m = doc.getElementById('pf-msg');
      var done = function () { m.textContent = T.copied; setTimeout(function () { m.textContent = ''; }, 2500); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(u).then(done, function () { m.textContent = u; }); } else { m.textContent = u; }
    });
  }

  // ---- the mode switch on the smart search page ----------------------------------------------------------------------------------------------------------------
  var CSS = [
    '.pf-switch{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 12px}',
    '.pf-switch button{flex:1 1 220px;font:inherit;font-size:15px;font-weight:700;padding:12px 14px;border-radius:12px;border:2px solid var(--border);background:var(--card);color:var(--text);cursor:pointer}',
    '.pf-switch button[aria-selected="true"]{border-color:var(--blue);background:var(--surface);box-shadow:inset 0 -3px 0 var(--blue)}',
    '.pf-switch button:focus-visible,.pf-o:focus-visible,.pf-btn:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
    '#xpart{margin-top:4px}', '.pf-intro{color:var(--muted);font-size:14px;line-height:1.8;margin:0 0 12px}',
    '.pf-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px}',
    '.pf-f{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin:0;min-width:0}', '.pf-wide{grid-column:1/-1}',
    '.pf-f legend{font-weight:800;font-size:14px;padding:0 6px;color:var(--text)}',
    '.pf-opts{display:flex;flex-wrap:wrap;gap:6px}',
    '.pf-o{font:inherit;font-size:13px;padding:7px 10px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:start;line-height:1.3}',
    '.pf-o small{font-size:11px;color:var(--muted)}', '.pf-o[aria-pressed="true"]{border-color:var(--blue);background:var(--blue);color:#fff}', '.pf-o[aria-pressed="true"] small{color:#fff;opacity:.85}',
    '.pf-tol{display:flex;gap:10px;flex-wrap:wrap}', '.pf-tol label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted);flex:1 1 110px}',
    '.pf-tol input{font:inherit;font-size:15px;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);width:100%;box-sizing:border-box}',
    '.pf-itout{display:block;margin-top:6px;font-weight:800;color:var(--blue)}',
    '.pf-chk{display:flex;align-items:center;gap:6px;font-size:13px;padding:5px 8px;border:1px solid var(--border);border-radius:10px;background:var(--surface);cursor:pointer}',
    '.pf-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}', '.pf-btn{font:inherit;font-size:13px;padding:7px 12px;border-radius:10px;border:1px solid var(--border);background:var(--card);color:var(--text);cursor:pointer}',
    '#pf-msg{font-size:12px;color:var(--muted);word-break:break-all}',
    '.pf-req{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.9;margin:6px 0}',
    '.pf-need{color:var(--muted);font-size:14px;margin:12px 0}', '.pf-h{font-size:18px;font-weight:800;margin:16px 0 8px;color:var(--text)}',
    '.pf-card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin:0 0 10px}',
    '.pf-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}', '.pf-head h3{font-size:16px;font-weight:800;margin:0;color:var(--text)}',
    '.pf-n{width:26px;height:26px;border-radius:50%;background:var(--blue);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex:0 0 26px}',
    '.pf-fam{font-size:11px;color:var(--muted);border:1px solid var(--border);border-radius:999px;padding:2px 8px}',
    '.pf-why{font-size:13px;line-height:1.8;color:var(--text);margin:6px 0}',
    '.pf-chips{list-style:none;padding:0;margin:6px 0;display:flex;flex-wrap:wrap;gap:6px}', '.pf-chips li{font-size:12px;padding:3px 8px;border-radius:999px;border:1px solid var(--border)}',
    '.pf-c-ok{border-color:var(--green)!important;color:var(--green)}', '.pf-c-mid{border-color:var(--orange)!important;color:var(--orange)}', '.pf-c-bad{border-color:var(--red)!important;color:var(--red)}', '.pf-c-unk{color:var(--muted)}',
    '.pf-route{font-size:13px;margin:6px 0;padding:6px 10px;border-inline-start:3px solid var(--blue);background:var(--surface);border-radius:6px}',
    '.pf-data{font-size:12px;color:var(--muted);margin:4px 0}', '.pf-links{font-size:13px;line-height:1.9;margin-top:6px}', '.pf-links a,.pf-req a,.pf-src a{color:var(--blue);text-decoration:none}', '.pf-links a:hover{text-decoration:underline}',
    '.pf-ref{font-size:11px;color:var(--blue);text-decoration:none;vertical-align:super}',
    '.pf-finl{margin-top:6px;font-size:13px}', '.pf-finl summary,.pf-more summary,.pf-src summary{cursor:pointer;font-weight:700;color:var(--text)}',
    '.pf-more,.pf-src{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin:10px 0}', '.pf-more>.pf-card{margin-top:10px}',
    '.pf-no ul,.pf-src ol{margin:8px 0 0;padding-inline-start:20px;font-size:13px;line-height:1.8}', '.pf-op{border-top:1px dashed var(--border);padding-top:8px;margin-top:8px}', '.pf-op:first-of-type{border-top:0;margin-top:4px;padding-top:0}',
    '.pf-note{font-size:12px;color:var(--muted);line-height:1.8;margin:10px 0}',
    '@media(max-width:520px){.pf-switch button{font-size:14px;padding:10px}.pf-o{font-size:12.5px}}'
  ].join('\n');
  function setMode(part, root, sw) {
    sw.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-selected', String(i === (part ? 1 : 0))); b.tabIndex = (i === (part ? 1 : 0)) ? 0 : -1; });
    var xp = doc.getElementById('xpart');
    Array.prototype.forEach.call(root.children, function (n) { if (n !== sw && n !== xp) { if (part) { n.dataset.pfHid = '1'; n.style.setProperty('display', 'none', 'important'); } else if (n.dataset.pfHid) { n.style.removeProperty('display'); delete n.dataset.pfHid; } } });
    xp.hidden = !part;
    if (part) { if (!xp.dataset.ready) { xp.innerHTML = form(); wire(xp); xp.dataset.ready = '1'; } render(); }
    else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ } }
  }
  function init() {
    var root = doc.getElementById('xroot'); if (!root || doc.getElementById('xpart')) { return; }
    var st = doc.createElement('style'); st.id = 'pf-css'; st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st);
    var sw = doc.createElement('div'); sw.className = 'pf-switch'; sw.setAttribute('role', 'tablist');
    sw.innerHTML = '<button type="button" role="tab" id="pf-tab-s" aria-controls="xroot">🔎 ' + T.tabSearch + '</button><button type="button" role="tab" id="pf-tab-p" aria-controls="xpart">🧩 ' + T.tabPart + '</button>';
    root.insertBefore(sw, root.firstChild);
    var xp = doc.createElement('div'); xp.id = 'xpart'; xp.setAttribute('role', 'tabpanel'); xp.setAttribute('aria-labelledby', 'pf-tab-p'); xp.hidden = true;
    root.appendChild(xp);
    var b = sw.querySelectorAll('button');
    b[0].addEventListener('click', function () { setMode(false, root, sw); });
    b[1].addEventListener('click', function () { setMode(true, root, sw); });
    sw.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { var i = b[0] === doc.activeElement ? 1 : 0; b[i].focus(); b[i].click(); e.preventDefault(); } });
    var part = readHash();
    setMode(part, root, sw);
    addEventListener('hashchange', function () {
      if (location.hash.indexOf('#part') !== 0 || location.hash === hashOf()) { return; }
      readHash();
      var di = doc.getElementById('pf-d'), pi = doc.getElementById('pf-pm'); if (di) { di.value = S.d; pi.value = S.pm; }
      setMode(true, root, sw);
    });
  }
})();
