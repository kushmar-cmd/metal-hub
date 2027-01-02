/* "What's new" popup for the home page (he + en).
   To add an update: put a new entry at the top of WN (or add items to today's entry).
   d: date (YYYY-MM-DD) · g: groups · each group: he/en title, optional u (link), items [{he, en, u}]
   uhe (group or item): a link shown on the Hebrew page only, for content that has no English page yet */
(function () {
  var WN = [
 {
 "d": "2027-01-02",
 "g": [
  {
   "he": "כלי עבודה",
   "en": "Work tools",
   "u": "tools.html",
   "items": [
    {
     "he": "השוואת שתי מהדורות של שרטוט: מעלים את הישן ואת החדש (PDF, DXF או תמונה) ומקבלים את השינויים מסומנים על הציור וברשימה, עם מה לבדוק בכל אחד",
     "en": "Drawing revision compare: load the old and the new (PDF, DXF or an image) and get the changes marked on the drawing and in a list, with what to check for each",
     "u": "drawing-compare.html"
    },
    {
     "he": "בדיקת תעודת חומר: מעלים תעודה או מקלידים, ורואים מה בתוך הגבולות, מה חורג ומה חסר. 25 סגסוגות, ואפשר גם דרישה משלך",
     "en": "Material certificate check: load a certificate or type it, and see what is inside the limits, what is out and what is missing. 25 alloys, or your own requirement",
     "u": "material-cert.html"
    },
    {
     "he": "דף חדש מרכז את כל 12 כלי העבודה לפי מתי צריך אותם, ובדף הבית יש להם עכשיו אריח אחד",
     "en": "A new page gathers all 12 work tools by when you need them, and the home page now has one tile for them",
     "u": "tools.html"
    },
    {
     "he": "דירוגי IP: טבלת ההשוואה ל-NEMA נבדקה מול מקור חדש, והוסרו ממנה סוגים שלא מופיעים בו",
     "en": "IP ratings: the NEMA comparison was checked against a new source, and types that it does not list were removed",
     "u": "ip-rating.html"
    }
   ]
  }
 ]
},
{
  "d": "2027-01-01",
  "g": [
   {
    "he": "עשרה כלי עבודה חדשים",
    "en": "Ten new work tools",
    "items": [
     {
      "he": "ספריית כשלים: מסמנים מה רואים על חלק שבור ומקבלים את המנגנון הסביר ומה לבדוק, ולצד זה 11 מקרי כשל אמיתיים מדוחות חקירה",
      "en": "Failure library: tick what you see on a broken part and get the likely mechanism and what to check, with 11 real failures from investigation reports",
      "u": "failure-cases.html"
     },
     {
      "he": "אזעקות של בקרי CNC: מקלידים מספר של Fanuc, Haas או Siemens ומקבלים פירוש, מה לבדוק קודם ומתי לקרוא לשירות. אפשר להעתיק דיווח מוכן לתחזוקה",
      "en": "CNC control alarms: type a Fanuc, Haas or Siemens number and get the meaning, what to check first and when to call service, with a ready report for maintenance",
      "u": "cnc-alarms.html"
     },
     {
      "he": "דירוגי IP: מפענחים קוד כמו IP67, או בוחרים סביבה ומקבלים את הדירוג שצריך, עם אזהרות על שמן ונוזל קירור והשוואה ל-NEMA",
      "en": "IP ratings: decode a code such as IP67, or pick the surroundings and get the rating you need, with warnings about oil and coolant and a NEMA comparison",
      "u": "ip-rating.html"
     },
     {
      "he": "GD&T בתלת-ממד: מקלקלים בלוק, ציר, קדח או משטח עקום, ורואים על החלק את אזור הסובלנות ואילו דרישות נכשלות",
      "en": "GD&T in 3D: spoil a block, a shaft, a hole or a curved surface, and see the tolerance zone on the part and which requirements fail",
      "u": "gdt-3d.html"
     },
     {
      "he": "כלי מדידה וירטואליים: סוגרים קליבר, מיקרומטר, שעון מדידה, שעון מנוף או מד קדחים על חלק, קוראים ומקבלים הסבר שלב אחר שלב",
      "en": "Virtual measuring tools: close a caliper, a micrometer, a dial or test indicator or a bore gauge on a part, read it and get a step-by-step explanation",
      "u": "measuring-tools.html"
     },
     {
      "he": "מתכנן מתקן 3-2-1: גוררים תומכים ומהדקים, ומקבלים מקדם ביטחון, כוח הידוק ושגיאת מקום, עם סידור מוצע והורדה לאקסל",
      "en": "3-2-1 fixture planner: drag supports and clamps, and get a safety factor, the clamping force and the location error, with a suggested layout and a download to Excel",
      "u": "fixture-planner.html"
     },
     {
      "he": "סימולטור G-code: מדביקים תוכנית לכרסום או לחריטה, רואים את הכלי חותך את הגלם ומקבלים זמן מחזור וטעויות כמו תנועה מהירה בתוך החומר או חוסר ב-G43",
      "en": "G-code simulator: paste a milling or turning program, watch the tool cut the stock, and get the cycle time and mistakes such as a rapid through the material or a missing G43",
      "u": "gcode-simulator.html"
     },
     {
      "he": "טופס FAI לפי AS9102: השרטוט הופך לבלונים ולטופס 3 מלא, התוצאות נבדקות מול הגבולות, ושלושת הטפסים יורדים לאקסל. הקובץ לא יוצא מהמכשיר שלך",
      "en": "AS9102 FAI forms: the drawing becomes balloons and a filled Form 3, results are checked against the limits, and the three forms are saved to Excel. The file never leaves your device",
      "u": "fai-as9102.html"
     },
     {
      "he": "דף הכנה למכונה: טבלת הכלים נמלאת מתוך התוכנית, מסמנים את מקום האפס על ציור ומדפיסים דף מסודר למפעיל",
      "en": "Setup sheet: the tool table is filled from the program, the origin is marked on a drawing, and a clean sheet is printed for the operator",
      "u": "setup-sheet.html"
     },
     {
      "he": "פריסת חומר גלם: כמה חלקים ממוט או מלוח, תוכנית חיתוך למסור, פחת, משקל ומחיר חומר לחלק",
      "en": "Cutting stock: parts per bar or sheet, a saw cutting plan, scrap, weight and material cost per part",
      "u": "stock-cutting.html"
     }
    ]
   },
   {
    "he": "דגמי מכונות אינטראקטיביים חדשים",
    "en": "New interactive machine models",
    "items": [
     {"he": "דגם 155: מרכז עיבוד 3 צירים עם ציר רביעי מתפרק, לפי Haas VF-2 ושולחן סיבובי HRT210: הרכבה, יישור בשעון, ארבעה מישורים וחריץ סליל בהידוק אחד, ופירוק בחזרה ל-3 צירים", "en": "Model 155: 3-axis machining center with a removable 4th axis, after the Haas VF-2 and HRT210 rotary table: mounting, alignment with an indicator, four flats and a helical groove in one setup, and removal back to 3 axes", "u": "machine-vmc-4th-axis.html"},
     {"he": "דגם 154: קשיח Rosan עם טבעת נעילה, במכבש יד Dake Model 1: שיניים שנחתכות לאלומיניום, החלפת קשיח באותו חור וגרף מומנט", "en": "Model 154: Rosan ring-locked insert on a Dake Model 1 arbor press: teeth cutting into aluminum, replacing an insert in the same hole and a torque chart", "u": "machine-rosan-ring-lock-press.html"},
     {"he": "דגם 153: תיקון הברגה בבלוק מנוע עם Time-Sert, לפי הוראות ערכה 8313: לוח הובלה, מקדח מדורג, ברז וכלי החדרה, עם חתך שמראה איך תחתית הקשיח מתרחבת וננעלת", "en": "Model 153: engine block thread repair with Time-Sert, by the instructions of kit 8313: drill fixture, step drill, tap and insert driver, with a cut that shows how the bottom of the insert expands and locks", "u": "machine-time-sert-head-bolt-repair.html"},
     {"he": "דגם 152: מכונה להחדרת אינסרטים לפלסטיק בחום, לפי Model HP של SPIROL: המסת הפלסטיק סביב האינסרט, קצה קר מדי, אינסרט שנשלף בהידוק וגרף חוזק", "en": "Model 152: heat insert press for plastic, after the SPIROL Model HP: plastic melting around the insert, a tip that is too cold, an insert pulled out by its screw and a strength chart", "u": "machine-heat-insert-press.html"},
     {"he": "דגם 151: תא להחדרת אומי מסמרה, עם ראש חשמלי לפי RIVKLE Automation E של Böllhoff: הזנה, משיכה, אום שמסתובבת, הידוק לפי כוח ולפי מהלך וגרף כוחות", "en": "Model 151: blind rivet nut setting cell, with an electric head after the RIVKLE Automation E by Böllhoff: feeding, pulling, a nut that spins, setting by force and by stroke and a chart of forces", "u": "machine-rivet-nut-setting-cell.html"}
    ]
   }
  ]
 },
 {
  "d": "2026-12-31",
  "g": [
   {
    "he": "קשיחים והברגות",
    "en": "Thread inserts",
    "u": "inserts.html",
    "items": [
     {"he": "לשונית חדשה ל-ENSAT, הקשיח שחותך לעצמו הברגה: התקנה במכונה, מהירויות ומומנטים", "en": "A new tab for ENSAT, the insert that cuts its own thread: machine installation, speeds and torques", "u": "inserts.html"},
     {"he": "10 מונחים חדשים במילון: קינסרט, קשיח שמתרחב בהתקנה, לשון של קשיח סליל, מומנט סחרור, שליפה בהידוק ועוד", "en": "10 new glossary terms: key-locked insert, expanding insert, insert tang, torque-out, jack-out and more", "u": "glossary.html"}
    ]
   },
   {
    "he": "ציפויים: תהליכים חדשים",
    "en": "Coatings: new processes",
    "items": [
     {"he": "לשונית חדשה, ציפוי על פלסטיק: התהליך, פולימרטל מחיפה, מיגון EMI, אלומיניום בוואקום, אילו פלסטיקים מתאימים וחלקים מודפסים", "en": "A new tab, plating on plastics: the process, Polymertal of Haifa, EMI shielding, vacuum aluminum, which plastics suit and printed parts", "u": "coatings.html#sub=plas"},
     {"he": "חמישה כרטיסים: ריסוס קר, אלומיניום בוואקום (IVD), ציפוי במברשת, אנודייז טיטניום וניקל כימי עם טפלון, עם מקורות", "en": "Five cards: cold spray, IVD aluminum, brush plating, titanium anodize and electroless nickel with PTFE, with sources", "u": "coatings.html"}
    ]
   },
   {
    "he": "דגמי מכונות אינטראקטיביים חדשים",
    "en": "New interactive machine models",
    "items": [
     {"he": "דגם 150: מכבש להחדרת אומי PEM לפח, לפי PEMSERTER Series 4 של Haeger: זרימת המתכת לחריץ, לחיצה חזקה מדי וחלשה מדי, וחוזק לפי מידה וחומר", "en": "Model 150: insertion press for PEM nuts, after the Haeger PEMSERTER Series 4: metal flowing into the groove, too much and too little force, and strength by size and material", "u": "machine-pem-insertion-press.html"},
     {"he": "דגם 149: זרוע הברזה להחדרת קשיחי ENSAT, לפי SNIPER 400 של Volumec: חיתוך ההברגה, היפוך, קדח קטן מדי, קשיח הפוך, גרף מומנטים והזזת הזרוע ביד", "en": "Model 149: tapping arm for ENSAT inserts, after the Volumec SNIPER 400: cutting the thread, reversing, a hole that is too small, an insert upside down, a torque chart and moving the arm by hand", "u": "machine-ensat-tapping-arm.html"},
     {"he": "דגם 148: עמדה להחדרת קינסרטים עם הכלי 3352PT1 של Howmet: הברגה, לחיצת פינים, קשיח שבולט, הוצאה והחלפה, בורג תפוס וגרף חוזק", "en": "Model 148: Keensert installation bench with the Howmet 3352PT1 tool: screwing in, pressing the keys, an insert that stands out, removal and replacement, a seized bolt and a strength chart", "u": "machine-keensert-station.html"},
     {"he": "דגם 147: תחנה להחדרת הליקויל, לפי מערכת של Böllhoff: מזין, הברגה, שבירת לשון, בורג שנתקע בלשון, קשיח בלי לשון וגרף כוח שליפה", "en": "Model 147: Helicoil inserting station, after a system by Böllhoff: feeder, screwing in, tang breaking, a bolt that jams on the tang, a tangless insert and a pull-out chart", "u": "machine-helicoil-station.html"},
     {"he": "דגם 146: קו ציפוי מתכת על פלסטיק, סוג התהליך של פולימרטל מחיפה, תלת-ממד וגרסה קלה", "en": "Model 146: metal plating on plastics line, the type of process of Polymertal, Haifa, 3D and light version", "u": "machine-plating-on-plastics-line.html"},
     {"he": "דגם 145: קו ניקל כימי עם PTFE, תלת-ממד וגרסה קלה", "en": "Model 145: electroless nickel line with PTFE, 3D and light version", "u": "machine-electroless-nickel-ptfe-line.html"},
     {"he": "דגם 144: קו אנודייז צבעוני לטיטניום לפי הקו של ⁦Best Technology⁩, כל מתח נותן גוון אחר, בתלת-ממד ובגרסה קלה", "en": "Model 144: a titanium color anodizing line after Best Technology, every voltage gives another color, in 3D and in a light version", "u": "machine-titanium-anodizing-line.html"},
     {"he": "דגם 143: עמדת ציפוי במברשת (⁦Brush plating⁩) לפי ההתקנה של ⁦SIFCO⁩, תיקון קדח בציפוי ניקל בלי אמבט, בתלת-ממד ובגרסה קלה", "en": "Model 143: a brush plating station after the SIFCO setup, a bore repaired with nickel without a tank, in 3D and in a light version", "u": "machine-brush-plating-station.html"},
     {"he": "דגם 142: תא IVD לציפוי אלומיניום בוואקום לפי Ivadizer, תלת-ממד וגרסה קלה. ניקוי בפלזמה, סירות אידוי ומגירת חלקים", "en": "Model 142: IVD aluminum chamber after the Ivadizer, 3D and light. Glow cleaning, evaporator boats and a parts drawer", "u": "machine-ivd-aluminum-chamber.html"},
     {"he": "דגם 141: תא ריסוס קר (Cold Spray) לפי Impact EvoCSII, תלת-ממד וגרסה קלה. אקדח על רובוט ממלא שקעים בבית תמסורת ממגנזיום", "en": "Model 141: cold spray cell after the Impact EvoCSII, 3D and light. A robot gun fills pockets in a magnesium gearbox housing", "u": "machine-cold-spray-cell.html"},
     {"he": "קו צביעה קתודית KTL (Therma-Tron-X): הזרם מצמיד צבע לחלק, גם בתוך פרופיל חלול, עם הדגמה של חור אוורור", "en": "Cathodic electrocoat (KTL) line (Therma-Tron-X): current puts paint on the part, inside a hollow profile too, with a vent hole demo", "u": "machine-ktl-ecoat-line.html"},
     {"he": "תנור בור לקיטור (Lindberg/MPH): סל של פלדת Maraging מתקשה, ושכבת תחמוצת כהה נוצרת עליו", "en": "Steam atmosphere pit furnace (Lindberg/MPH): a basket of maraging steel hardens while a dark oxide layer forms on it", "u": "machine-steam-pit-furnace.html"}
    ]
   },
   {
    "he": "איזה תהליך מתאים לחלק שלי? גרסה מורחבת",
    "en": "Which process suits my part? Extended version",
    "u": "explore.html#part",
    "items": [
     {"he": "העלאת שרטוט: PDF, DXF או תמונה. הכלי מוצא מידות, סובלנויות, הברגות, חספוס וחומר, מסמן אותם בבלונים, ומציג מה חסר, מה מייקר ומה לשאול את המתכנן. הקובץ נשאר במכשיר שלך", "en": "Pick a drawing: PDF, DXF or a picture. The tool finds sizes, tolerances, threads, roughness and material, marks them with balloons, and shows what is missing, what adds cost and what to ask the designer. The file stays on your device", "u": "explore.html#part"},
     {"he": "תמחיר לחלק: חומר, זמן מכונה, הכנה, השחזה, ציפוי ובדיקה, מחיר לפי כמות, וכמה חוסכת כל הקלה בסובלנות. אפשר להכניס את התעריפים של המפעל", "en": "Cost estimate for the part: material, machine time, set-up, grinding, coating and inspection, price by quantity, and what each relaxed tolerance saves. You can enter the rates of your own shop", "u": "explore.html#part"},
     {"he": "השוואת מחירים: טבלה עם המחיר לחלק בכל התהליכים שיש להם תמחיר, ומאיזו כמות כל אחד הזול ביותר. נוסף תמחיר ל-EDM חוט, ואפשר להזין הצעת ספק ליציקה או לחישול ולראות מאיזו כמות היא משתלמת", "en": "Price comparison: one table with the price per part in every process that has an estimate, and the quantities where each is the cheapest. Wire EDM now has an estimate, and a supplier quote for casting or forging can be entered to see from which quantity it pays off", "u": "explore.html#part"},
     {"he": "התאמה מדויקת יותר: דרישה נפרדת לקדח, לקוטר ולמשטח, בחירה מתוך 500 חומרים, 60 תהליכים ומסלול ייצור מלא עם קישורים לדגמי המכונות", "en": "A more precise match: a separate requirement for a hole, a diameter and a face, a choice of 500 materials, 60 processes and a full route with links to the machine models", "u": "explore.html#part"}
    ]
   }
  ]
 },
 {
  "d": "2026-12-30",
  "g": [
   {
    "he": "דגמי מכונות אינטראקטיביים חדשים",
    "en": "New interactive machine models",
    "items": [
     {"he": "מכונת קפיצים: חוט ישר נדחף אל שתי אצבעות והופך לקפיץ. עם קפיץ חרוטי, השוואה בין קצוות פתוחים לסגורים, ושליטה ידנית בקוטר, בפסיעה ובעובי החוט. בתלת-ממד ובגרסה קלה", "en": "Spring coiling machine: a straight wire is pushed against two fingers and turns into a spring. With a conical spring, open ends against closed ends, and manual control of diameter, pitch and wire. In 3D and in a light version", "u": "machine-spring-coiling.html"}
    ]
   }
  ]
 },
 {
  "d": "2026-12-29",
  "g": [
   {
    "he": "דגמי מכונות אינטראקטיביים חדשים",
    "en": "New interactive machine models",
    "items": [
     {"he": "סופר-פיניש ללא מרכזים: מוטות בוכנה עוברים ברצף מתחת לעשר אבנים רוטטות, והחספוס יורד מ־\u2066Ra 0.30\u2069 לפחות מ־\u20660.05 µm\u2069. עם הדגמה של השחזה חלקה מדי. בתלת-ממד ובגרסה קלה", "en": "Centerless superfinishing: piston rods pass without a break under ten oscillating stones, and the roughness drops from Ra 0.30 to less than 0.05 µm. With a demonstration of a surface ground too smooth. In 3D and in a light version", "u": "machine-superfinishing.html"},
     {"he": "קידוח עמוק BTA עם קילוף וגלגול: קדח של 735 מ\"מ במעבר אחד, השבבים יוצאים דרך הצינור, ואז סכינים וגלגלות מחליקות את הדופן. בתלת-ממד ובגרסה קלה", "en": "BTA deep hole drilling with skiving and roller burnishing: a 735 mm bore in one pass, chips leave through the tube, then knives and rollers smooth the wall. In 3D and in a light version", "u": "machine-bta-deep-hole-drilling.html"}
    ]
   }
  ]
 },
 {
  "d": "2026-12-28",
  "g": [
   {
    "he": "דגמי מכונות אינטראקטיביים חדשים",
    "en": "New interactive machine models",
    "items": [
     {"he": "עיבוד אולטרסוני לזכוכית ולקרמיקה: קידוח בזכוכית קוורץ במקדח יהלום רועד, והשוואה של אותו קדח בלי ועם אולטרסאונד", "en": "Ultrasonic machining of glass and ceramics: drilling fused silica with a vibrating diamond drill, and the same hole without and with ultrasound", "u": "machine-ultrasonic-machining.html"},
     {"he": "מרכז חריטה-כרסום עם מניעת התנגשות: גל עם גלגל שיניים, מעבר לציר הנגדי ובקר שעוצר לפני המגע. אפשר לנסות להתנגש בשליטה ידנית", "en": "Turn-mill center with collision avoidance: a shaft with a gear, a transfer to the opposing spindle, and a control that stops before contact. Try to crash it in manual mode", "u": "machine-millturn-collision.html"},
     {"he": "מכונת העברה סיבובית (Rotary Transfer): 12 תחנות שעובדות בבת אחת, היפוך החלק והדגמה של צוואר בקבוק. בתלת-ממד ובגרסה קלה", "en": "Rotary transfer machine: 12 stations that work at once, inverting the part and a bottleneck demonstration. In 3D and in a light version", "u": "machine-rotary-transfer.html"},
     {"he": "מקצעה (Shaper): כלי שחותך בהליכה ומתרומם בחזרה. רואים מבפנים את מנגנון החזרה המהירה, ומכוונים מהלך, מהירות והזנה", "en": "Metal shaper: a tool that cuts on the way out and lifts on the way back. See the quick return mechanism inside, and set the stroke, speed and feed", "u": "machine-shaper.html"},
     {"he": "מחרטת יהלום אולטרה-מדויקת: דיסק אלומיניום הופך למראה בלי ליטוש. מכוונים את גובה הכלי, משנים הזנה ורואים את הסימנים בננומטרים", "en": "Ultra-precision diamond turning lathe: an aluminum disc becomes a mirror with no polishing. Set the tool height, change the feed and see the marks in nanometers", "u": "machine-diamond-turning-lathe.html"},
     {"he": "קו עיצוב בגלילים (Roll Forming): פח שטוח עובר 13 זוגות גלילים והופך לפרופיל אומגה. עם תרשים פרח והשוואה בין 6 ל-13 תחנות. בתלת-ממד ובגרסה קלה", "en": "Roll forming line: flat sheet passes 13 pairs of rolls and becomes an omega profile. With a flower pattern and a comparison of 6 and 13 stations. In 3D and in a light version", "u": "machine-roll-forming.html"},
     {"he": "ספקטרומטר ניצוץ (OES): מגלים ממה המתכת עשויה. שש מתכות להשוואה, ומוט אחד שסומן לא נכון. בתלת-ממד ובגרסה קלה", "en": "Spark OES spectrometer: find out what a metal is made of. Six metals to compare, and one bar that was marked wrong. In 3D and in a light version", "u": "machine-oes-spectrometer.html"},
     {"he": "מערגולת לגלגול פלדה חם: סלאב לוהט עובר הלוך ושוב בין גלילים ויורד מ־\u2066249\u2069 ל־\u206628.6\u2069 מ\"מ, בתלת-ממד ובגרסה קלה", "en": "Hot rolling mill: a glowing slab moves back and forth between rolls, from 249 down to 28.6 mm, in 3D and in a light version", "u": "machine-hot-rolling-mill.html"},
     {"he": "קו ניקוי אולטרסוני: סל חלקים עובר בין מכלים, ורואים איך בועות מוציאות שמן ושבבים מקדח עיוור, בתלת-ממד ובגרסה קלה", "en": "Ultrasonic cleaning line: a basket of parts moves between tanks, and you see how bubbles get oil and chips out of a blind hole, in 3D and in a light version", "u": "machine-ultrasonic-cleaning-line.html"},
     {"he": "מכונת בדיקת עייפות: מוט מסתובב כפוף עד שנוצר סדק, עם פני השבר ודיאגרמת \u2066S-N\u2069, בתלת-ממד ובגרסה קלה", "en": "Fatigue tester: a bent bar turns until a crack forms, with the broken face and the S-N diagram, in 3D and in a light version", "u": "machine-fatigue-tester.html"},
     {"he": "מכשיר הלם Charpy בתלת-ממד ובגרסה קלה: פטיש שובר דגימה עם חריץ, והמד מראה כמה אנרגיה נבלעה", "en": "Charpy impact tester in 3D and in a light version: a hammer breaks a notched specimen, and the dial shows the absorbed energy", "u": "machine-charpy-tester.html"},
     {"he": "משחזת הברגות בתלת-ממד ובגרסה קלה: אבן נוטה לזווית הסליל ומשחיזה חלזון של שלוש התחלות", "en": "Thread grinder in 3D and in a light version: a wheel tilts to the helix angle and grinds a worm with three starts", "u": "machine-thread-grinder.html"},
     {"he": "מכונת Power Skiving בתלת-ממד ובגרסה קלה: כלי נטוי מסתובב עם הטבעת וחותך שיניים פנימיות ברצף", "en": "Power skiving machine in 3D and in a light version: a tilted cutter turns with the ring and cuts internal teeth in one continuous motion", "u": "machine-power-skiving.html"},
     {"he": "מכונת עיבוד בזרימה שוחקת (AFM) בתלת-ממד ובגרסה קלה: משחה שוחקת עוברת דרך קדחים מצטלבים, מורידה גרדים ומחליקה את הדופן", "en": "Abrasive flow machine (AFM) in 3D and in a light version: abrasive media passes through crossing bores, removes burrs and smooths the walls", "u": "machine-abrasive-flow.html"},
     {"he": "מכשיר כיוון כלים (Tool Presetter): מצלמה מודדת אורך, קוטר וזריקה, והשוואה בין קולט שחוק למחזיק כיווץ", "en": "Tool presetter: a camera measures length, diameter and runout, with a comparison of a worn collet and a shrink fit holder", "u": "machine-tool-presetter.html"},
     {"he": "מכשיר מדידת עגוליות ומירכוזיות: מירכוז אוטומטי, סריקת שני קטרים, והשוואה בין זריקה למירכוזיות על שני חלקים", "en": "Roundness and concentricity tester: automatic centering, scanning two diameters, and a comparison of runout and concentricity on two parts", "u": "machine-roundness-tester.html"},
     {"he": "מכונת חיתוך גלגלי שיניים קוניים: ראש חיתוך עם מוטות קרביד, גלגול יוצר, חלוקה משן לשן והשוואה בין חריץ בלי גלגול ועם גלגול", "en": "Bevel gear cutting machine: a cutter head with carbide sticks, the generating roll, indexing from tooth to tooth, and a comparison of a slot without and with the roll", "u": "machine-bevel-gear-cutter.html"},
     {"he": "מכונת גלגול טבעות: גולם לוהט נדקק בין גליל למנדרל וגדל לטבעת בלי ריתוך. תלת־ממד וגרסה קלה", "en": "Ring rolling machine: a glowing blank is thinned between a roll and a mandrel and grows into a ring with no weld. In 3D, with a light version", "u": "machine-ring-rolling.html"},
     {"he": "בודק קשיות Vickers: לחיצת פירמידת יהלום, מדידת האלכסונים ופרופיל קשיות שמגלה את עומק השכבה המוקשית. תלת־ממד וגרסה קלה", "en": "Vickers hardness tester: pressing a diamond pyramid, measuring the diagonals, and a hardness profile that finds the case depth. In 3D, with a light version", "u": "machine-vickers-hardness-tester.html"},
     {"he": "קו בדיקה בנוזל חודר פלואורסצנטי (FPI): שבע תחנות, מהטבילה ועד הסדק שמאיר באור UV-A. תלת־ממד וגרסה קלה", "en": "Fluorescent penetrant inspection line (FPI): seven stations, from the dip to a crack that shines under UV-A light. In 3D, with a light version", "u": "machine-penetrant-inspection.html"},
     {"he": "מכונת ריתוך TIG היקפי: קשת טונגסטן מחברת שני צינורות נירוסטה בסיבוב אחד, עם חוט, ארגון מבפנים ובקרת אורך קשת. תלת־ממד וגרסה קלה", "en": "Circumferential TIG welding machine: a tungsten arc joins two stainless tubes in one turn, with wire, argon inside and arc length control. In 3D, with a light version", "u": "machine-tig-welding.html"}
    ]
   },
   {
    "he": "דגמי מכונות שנבנו מחדש",
    "en": "Rebuilt machine models",
    "items": [
     {"he": "מסמררת רדיאלית בתלת־ממד: כלי נוטה מתגלגל על קצה המסמרת ומעצב ראש סוגר, והחלק השקוף מראה את המסמרת בפנים", "en": "Radial riveting machine in 3D: a leaning tool rolls on the end of the rivet and forms the closing head, and the see-through part shows the rivet inside", "u": "machine-radial-riveting.html"},
     {"he": "מכבש סרוו להרכבה בלחץ בתלת־ממד: מיסב נלחץ לבית פלדה, ועקומת הכוח על המסך קובעת תקין או פסול", "en": "Servo press-fit station in 3D: a bearing is pressed into a steel housing, and the force curve on the screen decides OK or NOK", "u": "machine-servo-press-fit.html"},
     {"he": "מכבש קלינצ'ינג בתלת־ממד: פונץ' דוחף שני פחים למטריצה והם ננעלים זה בזה, ומחוגה מודדת את עובי התחתית", "en": "Clinching press in 3D: a punch pushes two sheets into a die and they lock together, and a caliper measures the bottom thickness", "u": "machine-clinching-press.html"},
     {"he": "מסור סרט אנכי בתלת־ממד: הלהב רץ על שני גלגלים וחותך מוט לשניים, הדלתות נפתחות להחלפת להב, ורואים מה קורה כשהמוביל גבוה מדי", "en": "Vertical band saw in 3D: the band runs over two wheels and cuts a bar in two, the doors open for a band change, and you see what happens when the guide is too high", "u": "machine-vertical-band-saw.html"}
    ]
   }
  ]
 },
 {
  "d": "2026-12-27",
  "g": [
   {
    "he": "החיפוש מבין יותר מילים",
    "en": "Search understands more words",
    "u": "explore.html",
    "items": [
     {"he": "אפשר לחפש במילים של הסדנה, בתעתיק ובאנגלית: אנודייז מוביל לאילגון, רימר למרחיב, אורינג לטבעת O, וכך גם מאות מילים נוספות. זה עובד בחיפוש החכם, בהצעות שמתחת לשורת החיפוש ובמילון", "en": "Search with workshop words and other names: circlip leads to Retaining Ring, viton to Fluoroelastomer, alodine to Chromate Conversion Coating, and hundreds more. It works in the smart search, in the suggestions under the search box and in the glossary", "u": "explore.html"},
     {"he": "פרקים מקורסי הווידאו מופיעים עכשיו בתוצאות החיפוש, וכל אחד נפתח ישר בפרק הנכון", "en": "Video course chapters now show up in the search results, and each one opens at the right chapter", "u": "explore.html"}
    ]
   },
   {
    "he": "כתובת חדשה לאתר",
    "en": "A new address for the site",
    "items": [
     {"he": "METAL HUB עבר לכתובת ⁦metal-hub.net⁩. קישורים לכתובת הקודמת ⁦metal.kushmar.com⁩ מובילים לכאן אוטומטית. אם התקנתם את האפליקציה, התקינו אותה מחדש מהכתובת החדשה", "en": "METAL HUB has moved to metal-hub.net. Links to the previous address, metal.kushmar.com, lead here automatically. If you installed the app, install it again from the new address"}
    ]
   },
   {
    "he": "דגמי מכונות שנבנו מחדש",
    "en": "Rebuilt machine models",
    "items": [
     {"he": "מסור דיסק קר בתלת־ממד: מוט יורד מהמחסן, נתפס ונחתך לחלקים, והשארית נופלת לקופסה נפרדת", "en": "Cold saw in 3D: a bar comes off the magazine, is clamped and cut into pieces, and the remnant drops into its own box", "u": "machine-cold-saw.html"},
     {"he": "מקדחת עמוד בתלת־ממד: מרכוז, קידוח והברזת M24, ורואים את הכלי בתוך בלוק שקוף", "en": "Pillar drill in 3D: centring, drilling and tapping M24, with the tool seen inside a see-through block", "u": "machine-pillar-drill.html"},
     {"he": "מכונת קידוח עמוק בתלת־ממד: מקדח תותח קודח 360 מ\"מ בפלטה שקופה, עם תותב הובלה ותומכים", "en": "Gun drilling machine in 3D: a gun drill goes 360 mm deep into a see-through plate, with a guide bushing and whip guides", "u": "machine-gun-drilling.html"},
     {"he": "מכונת סימון בלייזר בתלת־ממד: הקרן כותבת טקסט ומספר סידורי, ובחלון ההגדלה רואים איך הפולסים חופפים", "en": "Laser marking machine in 3D: the beam writes text and a serial number, and the magnifier shows how the pulses overlap", "u": "machine-laser-marking.html"},
     {"he": "עמדת אלקטרופוליש בתלת־ממד: פלטה יורדת לאמבט, הפסגות מתמוססות והמשטח נעשה חלק ומבריק", "en": "Electropolishing station in 3D: a plate goes into the tank, the peaks dissolve and the surface turns smooth and bright", "u": "machine-electropolishing.html"},
     {"he": "תא Shot Peening רובוטי בתלת־ממד: ירי כדוריות על חלקים מסתובבים, רצועת Almen ומערכת החזרת הכדורים", "en": "Robotic shot peening cell in 3D: peening rotating parts, Almen strip and shot recovery", "u": "machine-shot-peening.html"},
     {"he": "מכונת גימור ויברציה בתלת־ממד: קערה טבעתית על קפיצים, המדיה משחיקה את החלקים, והפרדה בנפה", "en": "Vibratory finishing machine in 3D: ring bowl on springs, media working the parts, and screen separation", "u": "machine-vibratory-finishing.html"},
     {"he": "עמדת בדיקת דליפה בירידת לחץ בתלת־ממד: שתי תחנות, הידוק ואטימה, מדידת ירידת הלחץ וסימון", "en": "Pressure decay leak test stand in 3D: two stations, clamping and sealing, pressure drop measurement and marking", "u": "machine-pressure-decay-leak-test.html"},
     {"he": "יחידת בדיקת דליפות בהליום בתלת־ממד: טעינה, שאיבת התא, מילוי הליום ומדידה", "en": "Helium leak testing unit in 3D: loading, pump-down, helium filling and measurement", "u": "machine-helium-leak-test.html"},
     {"he": "תא מבחן לחץ הידרוסטטי בתלת־ממד: טעינת צינור, מילוי, לחץ הוכחה וקריעה", "en": "Hydrostatic burst test chamber in 3D: loading a pipe, filling, proof pressure and rupture", "u": "machine-hydrostatic-burst-test.html"},
     {"he": "סורק CT תעשייתי בתלת־ממד: טעינה דרך הדלת, סריקה בסיבוב ושחזור חתך עם נקבוביות", "en": "Industrial CT in 3D: loading through the door, a rotating scan and a reconstructed slice with pores", "u": "machine-industrial-ct.html"},
     {"he": "ספסל בדיקה בחלקיקים מגנטיים בתלת־ממד: טעינת הציר, שני מגנוטים וסדקים שזוהרים באור UV-A", "en": "Magnetic particle bench in 3D: loading the shaft, two shots and cracks glowing under UV-A", "u": "machine-magnetic-particle-bench.html"},
     {"he": "מערכת בדיקה אולטרסונית בטבילה: דגם תלת-ממדי שרואים בו את הגשש סורק במים ואת מפת הפגמים נבנית", "en": "Ultrasonic immersion tank: a 3D model where the probe scans in water and the flaw map builds up", "u": "machine-ultrasonic-immersion-tank.html"},
     {"he": "מכונת flow forming: דגם תלת-ממדי שרואים בו את הדופן מידקקת והצינור מתארך", "en": "Flow forming machine: a 3D model where the wall thins and the tube grows", "u": "machine-flow-forming.html"},
     {"he": "תא MIM: דגם תלת-ממדי של הוצאת מקשר וסינטור, שרואים בו את החלק מתכווץ", "en": "MIM cell: a 3D model of debinding and sintering, where you watch the part shrink", "u": "machine-mim.html"},
     {"he": "קו יציקת חול: דגם תלת-ממדי של מכונת תבניות אנכית, שרשרת התבניות, המזיגה והניעור", "en": "Sand casting line: a 3D model of a vertical moulding machine, the mould string, pouring and shake-out", "u": "machine-sand-casting-line.html"},
     {"he": "יציקה בשעווה נעלמת: דגם תלת-ממדי של תא ציפוי עם רובוט, מכל תרחיף, חול וקרוסלת ייבוש", "en": "Investment casting: a 3D model of a shell-coating cell with a robot, slurry tank, stucco and drying carousel", "u": "machine-investment-casting.html"},
     {"he": "מכונת יציקה רציפה: דגם תלת-ממדי עם צריח מצקות, תבנית, קשת קירור וחיתוך בילטים", "en": "Continuous caster: a 3D model with a ladle turret, mould, cooling arc and billet cutting", "u": "machine-continuous-casting.html"},
     {"he": "מכבש אקסטרוזיה: דגם תלת-ממדי במקום הציור האיזומטרי, לפי קו ⁦1000⁩ טון של Jinrong, עם טעינת הבילט, שיחול הפרופיל, חיתוך השארית וקונטיינר שקוף כשהוא מלא", "en": "Extrusion press: a 3D model replaces the isometric drawing, after a Jinrong 1000-ton line, with billet loading, extrusion, butt shearing and a container that turns see-through when full", "u": "machine-extrusion-press.html"},
     {"he": "מגלגלת הברגות: דגם תלת-ממדי במקום הציור האיזומטרי, לפי ⁦Zhongyu Z28-80B⁩, עם הזנה מהמחסנית, שתי גלגלות, ההברגה שנוצרת והמוט שנופל לארגז", "en": "Thread rolling machine: a 3D model replaces the isometric drawing, after the Zhongyu Z28-80B, with feeding from the hopper, two dies, the thread forming and the rod dropping into the bin", "u": "machine-thread-rolling.html"},
     {"he": "מכופפת צינורות: דגם תלת-ממדי במקום הציור האיזומטרי, לפי ⁦Cansa CNC38 R3⁩, עם טעינה מהמחסנית, שלושה כיפופים והחלק שיוצא אל הארגז", "en": "Tube bender: a 3D model replaces the isometric drawing, after the Cansa CNC38 R3, with loading from the magazine, three bends and the part leaving into the bin", "u": "machine-tube-bender.html"},
     {"he": "מכבש חישול: דגם תלת-ממדי במקום הציור האיזומטרי, לפי ⁦Zhengxi Yz14S⁩, עם מתכת שממלאת את התבנית ותבניות שקופות בזמן המכה", "en": "Forging press: a 3D model replaces the isometric drawing, after the Zhengxi Yz14S, with metal filling the die and dies that turn transparent during the blow", "u": "machine-forging-press.html"},
     {"he": "מכונת הזרקת פלסטיק: דגם תלת-ממדי במקום הציור האיזומטרי, לפי ⁦Haitian Mars⁩, עם צילינדר חתוך ובורג שמסתובב ונסוג, חלק שנוצר בתבנית שקופה, פירוק להרכבות וחלון הגדלה", "en": "Injection moulding machine: a 3D model replaces the isometric drawing, after the Haitian Mars series, with a cut barrel and a screw that turns and retracts, a part forming in a see-through mould, an exploded view and a magnifier", "u": "machine-injection-molding.html"},
     {"he": "מכונת יציקת לחץ: דגם תלת-ממדי במקום הציור האיזומטרי, לפי ⁦YIZUMI HII⁩, עם זרועות toggle, שרוול הזרקה חתוך, מתכת שנראית דרך התבנית, פירוק להרכבות וחלון הגדלה", "en": "Die casting machine: a 3D model replaces the isometric drawing, after the YIZUMI HII series, with toggle links, a cut shot sleeve, metal seen through the die, an exploded view and a magnifier", "u": "machine-die-casting.html"},
     {"he": "תנור ואקום להלחמה קשה: דגם תלת-ממדי במקום הציור האיזומטרי, לפי ⁦SECO/WARWICK Vector⁩, עם דלת על ציר, אזור חם מתכתי, עגלת טעינה, פירוק להרכבות וחלון הגדלה", "en": "Vacuum brazing furnace: a 3D model replaces the isometric drawing, after the SECO/WARWICK Vector, with a hinged door, a metal hot zone, a loading cart, an exploded view and a magnifier", "u": "machine-vacuum-brazing-furnace.html"},
     {"he": "ריתוך בקרן אלקטרונים: דגם תלת-ממדי במקום הציור האיזומטרי, תא ואקום לפי ⁦pro-beam K 40⁩ עם תותח על הגג, עגלה שיוצאת על מסילות, פירוק להרכבות וחלון הגדלה", "en": "Electron beam welding: a 3D model replaces the isometric drawing, a vacuum chamber after the pro-beam K 40 with the gun on the roof, a carriage that runs out on rails, an exploded view and a magnifier", "u": "machine-electron-beam-welding.html"},
     {"he": "ריתוך FSW: דגם תלת-ממדי במקום הציור האיזומטרי, מכונת גשר לפי ⁦Grenzebach DSM 1400⁩ עם הכלי, סרגלי ההידוק, מסועי הגלילים, פירוק להרכבות וחלון הגדלה", "en": "Friction stir welding: a 3D model replaces the isometric drawing, a gantry after the Grenzebach DSM 1400 with the tool, clamping bars, roller conveyors, an exploded view and a magnifier", "u": "machine-friction-stir-welding.html"},
     {"he": "ריתוך נקודתי: דגם תלת-ממדי במקום הציור האיזומטרי, עם ראש press כמו ב-⁦TECNA TE4666NX⁩, מסוע עם מנשאים, יישור קצות האלקטרודות, פירוק להרכבות וחלון הגדלה", "en": "Spot welder: a 3D model replaces the isometric drawing, with a press-type head like the TECNA TE4666NX, a part conveyor, tip dressing, an exploded view and a magnifier", "u": "machine-spot-welder.html"},
     {"he": "ריתוך לייזר: דגם תלת-ממדי במקום הציור האיזומטרי, לפי מראה ⁦Perfect Laser PE-W2000A⁩: שולחן עם לוחות חזית, ראש ריתוך שנע מעל התפר, צ'ילר, בלון גז ומסכים, פירוק להרכבות וחלון הגדלה", "en": "Laser welding: a 3D model replaces the isometric drawing, after the look of the Perfect Laser PE-W2000A: table cabinet, welding head moving over the seam, chiller, gas bottle and screens, exploded view and magnifier", "u": "machine-laser-welding.html"},
     {"he": "ריתוך רובוטי: דגם תלת-ממדי במקום הציור האיזומטרי, רובוט לפי מראה ⁦FANUC ARC Mate 100iD⁩, מבער, מזין חוט, פוזיציונר שמסובב את החלק מתחת לקשת, תחנת שירות למבער, פירוק להרכבות וחלון הגדלה", "en": "Robotic welding: a 3D model replaces the isometric drawing, with a robot after the look of the FANUC ARC Mate 100iD, torch, wire feeder, a positioner that turns the part under the arc, torch service station, exploded view and magnifier", "u": "machine-robot-welding.html"},
     {"he": "מדפסת ⁦SLS⁩: דגם תלת-ממדי במקום הציור האיזומטרי, לפי מראה ⁦EOS FORMIGA P 110 Velocis⁩, עם מורח אבקה, מחממים, לייזר שמאחה את החלקים שכבה אחרי שכבה, מסגרת החלפה שיוצאת מהמכונה, פירוק להרכבות וחלון הגדלה", "en": "SLS printer: a 3D model replaces the isometric drawing, its outside after the EOS FORMIGA P 110 Velocis, with a powder recoater, heaters, a laser that sinters the parts layer by layer, an exchange frame that leaves the machine, exploded view and magnifier", "u": "machine-sls-printer.html"},
     {"he": "מדפסת ⁦SLA⁩: דגם תלת-ממדי במקום הציור האיזומטרי, לפי מראה ⁦3D Systems ProX 800⁩, עם אמבט שרף על עגלה, מעלית עם מזלגות, להב ציפוי, קרן לייזר שבונה את החלק שכבה אחרי שכבה, פירוק להרכבות וחלון הגדלה", "en": "SLA printer: a 3D model replaces the isometric drawing, its outside after the 3D Systems ProX 800, with a resin vat on a cart, a forked elevator, a recoater blade, a laser beam that builds the part layer by layer, exploded view and magnifier", "u": "machine-sla-printer.html"},
     {"he": "מדפסת ⁦FDM⁩: דגם תלת-ממדי במקום הציור האיזומטרי, לפי מראה ⁦Stratasys F370⁩, עם תא מחומם, ראש עם שתי פיות, מגירת חומרים, דלת שנפתחת בסוף הבנייה, מכל שטיפה, פירוק להרכבות וחלון הגדלה", "en": "FDM printer: a 3D model replaces the isometric drawing, its outside after the Stratasys F370, with the heated chamber, two-tip head, material drawer, a door that opens at the end of the build, wash tank, exploded view and magnifier", "u": "machine-fdm-printer.html"},
     {"he": "מכונת ⁦WAAM⁩ (ייצור בקשת וחוט): דגם תלת-ממדי במקום הציור האיזומטרי, לפי מראה ⁦Gefertec arc605⁩, עם גנטרי ומבער ריתוך, שולחן נוטה ומסתובב, תחנת ניקוי, פירוק להרכבות וחלון הגדלה", "en": "Wire arc additive manufacturing (WAAM) machine: a 3D model replaces the isometric drawing, its outside after the Gefertec arc605, with the gantry and welding torch, tilt-and-turn table, cleaning station, exploded view and magnifier", "u": "machine-wire-arc-additive.html"},
     {"he": "מדפסת מתכת Binder Jetting: דגם תלת-ממדי במקום הציור האיזומטרי, לפי מראה HP Metal Jet S100, עם יחידת בנייה על גלגלים, גליל פריסה, ראשי הדפסה, מנורות ייבוש, פירוק להרכבות וחלון הגדלה", "en": "Metal binder jetting printer: a 3D model replaces the isometric drawing, its outside after the HP Metal Jet S100, with the wheeled build unit, spreading roller, printheads, drying lamps, exploded view and magnifier", "u": "machine-metal-binder-jetting.html"},
     {"he": "מדפסת מתכת בקרן אלקטרונים (EBM): דגם תלת-ממדי במקום הציור האיזומטרי, לפי Spectra L, עם תא ואקום, מגרפה, מגן חום, מכל בנייה חתוך, פירוק להרכבות וחלון הגדלה", "en": "Electron beam metal printer (EBM): a 3D model replaces the isometric drawing, after the Spectra L, with the vacuum chamber, rake, heat shield, cut-open build tank, exploded view and magnifier", "u": "machine-ebm-powder-bed.html"},
     {"he": "מכונה היברידית (DED וכרסום): דגם תלת-ממדי במקום הציור האיזומטרי, עם ארון המכונה ומזין האבקה, שולחן נוטה ומסתובב, החלפה בין ראש הלייזר לכלי כרסום, פירוק להרכבות וחלון הגדלה", "en": "Hybrid machine (DED and milling): a 3D model replaces the isometric drawing, with the machine and powder feeder, a swivel rotary table, the swap between laser head and milling tool, an exploded view and a magnifier", "u": "machine-ded-hybrid.html"},
     {"he": "מדפסת מתכת (L-PBF): דגם תלת-ממדי במקום הציור האיזומטרי, עם ארון המכונה והמסנן, תא תהליך חתוך, מורח ולייזר, חלק שגדל שכבה אחר שכבה, פירוק להרכבות וחלון הגדלה של אמבט ההתכה", "en": "Metal 3D printer (L-PBF): a 3D model replaces the isometric drawing, with the machine and filter cabinets, a cut-away process chamber, recoater and laser, a part growing layer by layer, an exploded view and a magnifier on the melt pool", "u": "machine-metal-3d-printer.html"}
    ]
   }
  ]
 },
 {
  "d": "2026-12-26",
  "g": [
   {
    "he": "דגמי מכונות שנבנו מחדש",
    "en": "Rebuilt machine models",
    "items": [
     {"he": "מכבש איזוסטטי חם (HIP): דגם תלת-ממדי במקום הציור האיזומטרי, עם מכל לחץ בחתך, עול מלופף שמחליק מעל המכל, מנוף שטוען את הסל, פירוק להרכבות וחלון הגדלה של הנקבוביות", "en": "Hot isostatic press (HIP): a 3D model replaces the isometric drawing, with a cut-away pressure vessel, a wound yoke that slides over it, a hoist that loads the basket, an exploded view and a magnifier on the pores", "u": "machine-hot-isostatic-press.html"},
     {"he": "קו אמבטי מלח להקשיה לבייניט: דגם תלת-ממדי במקום הציור האיזומטרי, עם שני תנורי מלח, עגורן שמעביר את הסל, חתך לתוך האמבט, פירוק להרכבות וחלון הגדלה", "en": "Salt bath line for austempering: a 3D model replaces the isometric drawing, with two salt furnaces, a crane that transfers the basket, a cutaway into the bath, an exploded view and a magnifier", "u": "machine-salt-bath-line.html"},
     {"he": "תנור ניטרוד פלזמה: דגם תלת-ממדי במקום הציור האיזומטרי, עם פעמון שעובר בין שני בסיסים, זוהר פלזמה, חתך לתוך הפעמון, פירוק להרכבות וחלון הגדלה", "en": "Plasma nitriding furnace: a 3D model replaces the isometric drawing, with a bell that moves between two hearths, the plasma glow, a cutaway into the bell, an exploded view and a magnifier", "u": "machine-plasma-nitriding-furnace.html"},
     {"he": "תנור קרבורציה בור: דגם תלת-ממדי במקום הציור האיזומטרי, עם סל גלגלי שיניים, כיבוי בשמן, חתך לתוך הרטורטה, פירוק להרכבות וחלון הגדלה", "en": "Pit carburizing furnace: a 3D model replaces the isometric drawing, with a gear basket, oil quench, a cutaway into the retort, an exploded view and a magnifier", "u": "machine-pit-carburizing-furnace.html"},
     {"he": "תנור ואקום להקשיה: דגם תלת-ממדי במקום הציור האיזומטרי, עם טעינה מעגלה, כיבוי בגז, פירוק להרכבות וחלון הגדלה. תוקן אזור העבודה לפי Ipsen ל־⁦457 × 457 × 610 mm⁩", "en": "Vacuum hardening furnace: a 3D model replaces the isometric drawing, with loading from a cart, gas quench, an exploded view and a magnifier. The work zone was corrected per Ipsen to 457 × 457 × 610 mm", "u": "machine-vacuum-hardening-furnace.html"},
     {"he": "מכונת הקשיה באינדוקציה: דגם תלת-ממדי במקום הציור האיזומטרי, עם סריקת ציר דרך סליל וטבעת כיבוי, החלפת סליל, שליטה בהספק, בקצב ובתדר, פירוק להרכבות וחלון הגדלה.", "en": "Induction hardening machine: a 3D model replaces the isometric drawing, with a shaft scanned through a coil and quench ring, coil change, control of power, scan rate and frequency, an exploded view and a magnifier.", "u": "machine-induction-hardening.html"},
     {"he": "תנור כיבוי אטום: דגם תלת-ממדי במקום הציור האיזומטרי, עם טעינת מטען, חימום, כיבוי בשמן, הרפיה, פירוק להרכבות וחלון הגדלה של מבנה הפלדה.", "en": "Sealed quench furnace: a 3D model replaces the isometric drawing, with loading, heating, oil quench, tempering, an exploded view and a magnifier on the steel structure.", "u": "machine-heat-treat-furnace.html"},
     {"he": "מכונת ספינינג: דגם תלת-ממדי במקום הציור האיזומטרי, עם טעינת דיסק, מעברי גלגלת שהופכים אותו לכוס, חיתוך שפה, פריקה, פירוק להרכבות וחלון הגדלה.", "en": "Metal spinning machine: a 3D model replaces the isometric drawing, with blank loading, roller passes that turn the disc into a cup, rim trimming, unloading, an exploded view and a magnifier.", "u": "machine-metal-spinning.html"},
     {"he": "חיתוך צינורות בלייזר: דגם תלת-ממדי במקום הציור האיזומטרי, עם טעינת צינור, שני פוטרים, ראש חיתוך שעוקב אחרי הפינות, פריקה, פירוק להרכבות וחלון הגדלה.", "en": "Laser tube cutter: a 3D model replaces the isometric drawing, with tube loading, two chucks, a cutting head that follows the corners, unloading, an exploded view and a magnifier.", "u": "machine-laser-tube-cutter.html"},
     {"he": "מכבש תבנית פרוגרסיבית: דגם תלת-ממדי במקום הציור האיזומטרי, עם רצועה שעוברת תחנה אחר תחנה, מזין גלילים, בדיקת כוח, פירוק להרכבות וחלון הגדלה.", "en": "Progressive die press: a 3D model replaces the isometric drawing, with a strip advancing station by station, a roll feeder, a tonnage check, an exploded view and a magnifier.", "u": "machine-progressive-die-press.html"},
     {"he": "מכבש משיכה עמוקה: דגם תלת-ממדי במקום הציור האיזומטרי, עם משיכת כוס מדיסקית פח בתבנית חתוכה, מהדק דיסקית, קמטים וקריעה, פירוק להרכבות וחלון הגדלה.", "en": "Deep drawing press: a 3D model replaces the isometric drawing, drawing a cup from a sheet blank in a cut-away die, with the blank holder, wrinkling and tearing, an exploded view and a magnifier.", "u": "machine-deep-drawing-press.html"},
     {"he": "חיתוך בפלזמה: דגם תלת-ממדי במקום הציור האיזומטרי, עם שולחן להבים, גשר ומבער, ניקוב וחיתוך חלקים, הדגמת בקרת גובה, פירוק להרכבות וחלון הגדלה.", "en": "Plasma cutting: a 3D model replaces the isometric drawing, with the slat table, gantry and torch, piercing and cutting parts, a height control demo, an exploded view and a magnifier.", "u": "machine-plasma-cutter.html"},
     {"he": "מספרי גיליוטינה: דגם תלת-ממדי במקום הציור האיזומטרי, עם שולחן וזרועות תמיכה, לוחצים, להב משופע, מעצור אחורי, גזירת רצועות, הדגמת שיפוע, פירוק להרכבות וחלון הגדלה.", "en": "Guillotine shear: a 3D model replaces the isometric drawing, with the table and support arms, hold-downs, raked blade, back gauge, shearing strips, a rake demo, an exploded view and a magnifier.", "u": "machine-guillotine-shear.html"},
     {"he": "חיתוך בסילון מים: דגם תלת-ממדי במקום הציור האיזומטרי, עם מיכל מים, גשר, ראש חיתוך, משאבה ומיכל אברזיב, ניקוב וחיתוך חלק, חיתוך מתחת למים, הדגמת שיפוע, פירוק להרכבות וחלון הגדלה.", "en": "Waterjet: a 3D model replaces the isometric drawing, with the water tank, gantry, cutting head, pump and abrasive vessel, piercing and cutting a part, submerged cutting, a taper demo, an exploded view and a magnifier.", "u": "machine-waterjet.html"},
     {"he": "מערגלת פחים: דגם תלת-ממדי במקום הציור האיזומטרי, עם 4 גלילים, כיפוף מקדים, עירגול גליל, פתיחת בית הגליל ושליפה, פירוק להרכבות וחלון הגדלה על עובי הפח.", "en": "Plate roll: a 3D model replaces the isometric drawing, with four rolls, pre-bending, rolling a cylinder, drop end opening and unloading, an exploded view and a magnifier on the plate thickness.", "u": "machine-plate-roll.html"},
     {"he": "מנקבת צריח: דגם תלת-ממדי במקום הציור האיזומטרי, עם צריח עליון ותחתון, פטיש, עגלה עם מלחציים, סכין שנראית יורדת דרך צריח שקוף, ניקוב רצוף של שפה, פירוק להרכבות וחלון הגדלה.", "en": "Turret punch press: a 3D model replaces the isometric drawing, with upper and lower turrets, striker, carriage with clamps, the punch seen going down through a see-through turret, nibbling, an exploded view and a magnifier.", "u": "machine-turret-punch.html"},
     {"he": "מכופפת פחים: דגם תלת-ממדי במקום הציור האיזומטרי, עם קורה עליונה וסכין, מעצור אחורי, פח שמתכופף בשלושה כיפופים, תיקון קפיצה חוזרת, פירוק להרכבות וחלון הגדלה.", "en": "Press brake: a 3D model replaces the isometric drawing, with ram and punch, backgauge, a sheet bent in three bends, springback correction, an exploded view and a magnifier.", "u": "machine-press-brake.html"},
     {"he": "מכונת חיתוך בלייזר סיבי: דגם תלת-ממדי במקום הציור האיזומטרי, עם גשר וראש חיתוך, חלקים שנחתכים מהפח, החלפת פח, פיצוי חריץ, פירוק להרכבות וחלון הגדלה.", "en": "Fibre laser cutting machine: a 3D model replaces the isometric drawing, with a gantry and cutting head, parts cut from the sheet, sheet change, kerf compensation, an exploded view and a magnifier.", "u": "machine-laser-cutter.html"},
     {"he": "תא ריסוס תרמי HVOF: דגם תלת-ממדי במקום הציור האיזומטרי, עם רובוט ואקדח ריסוס, גל שמסתובב, מנוף, יניקה וחלון הגדלה על שכבת הציפוי.", "en": "HVOF thermal spray cell: a 3D model replaces the isometric drawing, with a robot and spray gun, a turning shaft, a crane, extraction and a magnifier on the coating.", "u": "machine-hvof-spray-cell.html"},
     {"he": "קו פסיבציה לנירוסטה: דגם תלת-ממדי במקום הציור האיזומטרי, עם שבעה מכלים, טרנספורטר שמעביר סל חלקים, מסועים וחלון הגדלה על פני המתכת.", "en": "Stainless steel passivation line: a 3D model replaces the isometric drawing, with seven tanks, a transporter carrying a basket of parts, conveyors and a magnifier on the metal surface.", "u": "machine-passivation-line.html"},
     {"he": "קו ציפוי המרה: דגם תלת-ממדי במקום הציור האיזומטרי, עם שלושה מכלים, משטחי גלילים שיורדים לאמבט, מסועים וסל חלקים.", "en": "Chromate conversion line: a 3D model replaces the isometric drawing, with three tanks, roller platforms that lower into the bath, conveyors and a basket of parts.", "u": "machine-conversion-coating-line.html"},
     {"he": "קו צביעה רטובה: דגם תלת-ממדי במקום הציור האיזומטרי, עם תא ריסוס עם וילון מים, תא אידוי, תנור ייבוש ומסוע עילי.", "en": "Wet paint line: a 3D model replaces the isometric drawing, with the water-curtain spray booth, the flash-off booth, the curing oven and the overhead conveyor.", "u": "machine-wet-paint-line.html"},
     {"he": "קו ציפוי אבקה: דגם תלת-ממדי במקום הציור האיזומטרי, עם תא ריסוס, אקדחים, תנור מנהרה ומסוע עילי.", "en": "Powder coating line: a 3D model replaces the isometric drawing, with the spray booth, the guns, the tunnel oven and the overhead conveyor.", "u": "machine-powder-coating.html"},
     {"he": "תא ציפוי PVD: דגם תלת-ממדי במקום הציור האיזומטרי, עם קתודות בדלת, קרוסלת כלים וחלון הגדלה על הציפוי.", "en": "PVD coating unit: a 3D model replaces the isometric drawing, with cathodes in the door, a tool carousel and a magnifier on the coating.", "u": "machine-pvd-coating.html"},
     {"he": "קו ציפוי גלווני (ניקל, כרום, אבץ): דגם תלת-ממדי במקום הציור האיזומטרי, עם אמבטים, אנודות, מנוף וחלון הגדלה על השכבה.", "en": "Electroplating line (nickel, chromium, zinc): a 3D model replaces the isometric drawing, with tanks, anodes, a hoist and a magnifier on the deposit.", "u": "machine-electroplating-line.html"},
     {"he": "יציקה צנטריפוגלית: דגם תלת-ממדי במקום הציור האיזומטרי, עם תבנית על גלגלים, עגלת יציקה, מצקת ושליפת היציקה.", "en": "Centrifugal casting: a 3D model replaces the isometric drawing, with a mold on wheels, a pouring cart, a ladle and extraction of the casting.", "u": "machine-centrifugal-casting.html"},
     {"he": "ארון התזה: דגם תלת-ממדי במקום הציור האיזומטרי, עם אקדח על זרוע מתכווננת, שולחן מסתובב וקולט אבק.", "en": "Blast cabinet: a 3D model replaces the isometric drawing, with a gun on an adjustable bracket, a turntable and a dust collector.", "u": "machine-blast-cabinet.html"},
     {"he": "קו השחרה: דגם תלת-ממדי במקום הציור האיזומטרי, של קו אוטומטי עם מנוף מתוכנת שטובל מתלה עם חלקים בשבעה מכלים.", "en": "Black oxide line: a 3D model replaces the isometric drawing, an automatic line where a programmable hoist dips a rack of parts into seven tanks.", "u": "machine-black-oxide-line.html"},
     {"he": "מסור סרט אוטומטי: דגם תלת-ממדי במקום הציור האיזומטרי, עם ראש מסור על שני עמודים, מלחצי הזנה, מגלש לחלקים וארון בקרה.", "en": "Automatic band saw: a 3D model replaces the isometric drawing, with the saw head on two columns, the shuttle vise, the chute for the pieces and the control cabinet.", "u": "machine-band-saw.html"},
     {"he": "מכונת איזון דינמי לרוטורים: דגם תלת-ממדי במקום הציור האיזומטרי, עם מגן נפתח, רוטור, הינע רצועה, משקולות תיקון וארון בקרה.", "en": "Dynamic balancing machine: a 3D model replaces the isometric drawing, with a sliding guard, the rotor, the belt drive, correction weights and the control cabinet.", "u": "machine-balancing-machine.html"},
     {"he": "קו אנודייז אוטומטי: דגם תלת-ממדי במקום הציור האיזומטרי, עם אמבטים, מנוף ומתלה פרופילים, וחלון הגדלה על השכבה.", "en": "Automatic anodizing line: a 3D model replaces the isometric drawing, with tanks, a hoist, a rack of profiles and a magnifier on the coating.", "u": "machine-anodizing-line.html"},
     {"he": "זרוע מדידה ניידת: דגם תלת-ממדי חדש לפי ⁦Hexagon Absolute Arm⁩, עם מדידת מישור וקדחים, החלפת גשוש וקיזוז רדיוס הכדור.", "en": "Portable measuring arm: a new 3D model after the Hexagon Absolute Arm, with plane and hole measurement, a probe change and ball radius compensation.", "u": "machine-measuring-arm.html"},
     {"he": "מד חספוס וקונטור: דגם תלת-ממדי חדש לפי ⁦Mitutoyo FORMTRACER Avant⁩, עם מדידת קונטור בחרט, החלפת גלאי ומדידת חספוס.", "en": "Contour and roughness tester: a new 3D model after the Mitutoyo FORMTRACER Avant, with contour tracing, a detector change and roughness measurement.", "u": "machine-contour-roughness-tester.html"},
     {"he": "מקרן פרופילים: דגם תלת-ממדי חדש לפי ⁦Mitutoyo PJ-A3010F-100⁩, עם צל החלק על המסך, מיקוד, מדידת קצוות וזווית והחלפת עדשה.", "en": "Profile projector: a new 3D model after the Mitutoyo PJ-A3010F-100, with the part shadow on the screen, focusing, edge and angle measurement and a lens change.", "u": "machine-profile-projector.html"},
     {"he": "בודק קשיות Rockwell: דגם תלת-ממדי חדש לפי ⁦Mitutoyo HR-530⁩, עם כוח מקדים וכוח מלא, קריאת HRC מתוך עומק החדירה, החלפת חודר והשוואת חלק רך לחלק קשה.", "en": "Rockwell hardness tester: a new 3D model after the Mitutoyo HR-530, with the preliminary and total forces, the HRC reading from the depth, an indenter change and a soft piece against a hardened one.", "u": "machine-rockwell-hardness-tester.html"},
     {"he": "מכונת בדיקת מתיחה: דגם תלת-ממדי חדש לפי ⁦ZwickRoell AllroundLine⁩, עם דגימה שנמתחת עד שבר, מד התארכות, עקומת מאמץ-עיבור ומדידת מודול אלסטיות.", "en": "Tensile testing machine: a new 3D model after the ZwickRoell AllroundLine, with a specimen pulled to fracture, an extensometer, the stress-strain curve and the modulus of elasticity.", "u": "machine-tensile-testing-machine.html"},
     {"he": "מכונת מדידה (CMM): דגם תלת-ממדי חדש לפי ⁦ZEISS CONTURA⁩, עם כיול גשוש על כדור ייחוס, מדידת קדח וגובה, החלפת גשוש וקיזוז רדיוס הכדור.", "en": "Coordinate measuring machine (CMM): a new 3D model after the ZEISS CONTURA, with probe qualification on a reference sphere, bore and height measurement, a stylus change and ball radius compensation.", "u": "machine-cmm.html"},
     {"he": "מרכז מדידת גלגלי שיניים: דגם תלת-ממדי חדש לפי ⁦Klingelnberg P 26⁩, עם גשוש שנוגע בפני השן, מדידת פרופיל, קו שן ופסיעה, והחלפת חרט.", "en": "Gear measuring center: a new 3D model after the Klingelnberg P 26, with a tracer touching the flank, profile, lead and pitch measurement, and a stylus change.", "u": "machine-gear-measuring-center.html"},
     {"he": "מכונת חריצה (Slotting): דגם תלת-ממדי חדש לפי ⁦CAMS 250 1ACT⁩, עם חריץ שנחתך בקדח, רכזת שקופה כשהכלי בתוכה וחלון הגדלה.", "en": "Slotting machine: a new 3D model after the CAMS 250 1ACT, cutting a keyway in a bore, with a see-through hub while the tool is inside and a magnifier.", "u": "machine-slotting.html"},
     {"he": "מכונת Gear Shaping: דגם תלת-ממדי חדש לפי ⁦Liebherr LS 80–280 F/E⁩, עם חיתוך שיניים פנימיות, ringloader, מסוע וחלון הגדלה.", "en": "Gear shaper: a new 3D model after the Liebherr LS 80-280 F/E, cutting internal teeth, with a ringloader, a conveyor and a magnifier.", "u": "machine-gear-shaper.html"},
     {"he": "משחזת גלגלי שיניים: דגם תלת-ממדי חדש לפי ⁦KAPP NILES KNG 5P expert⁩, עם השחזת מרווחי השן בזמן אמת, גשוש מדידה, יישור האבן וחלון הגדלה.", "en": "Gear grinding machine: a new 3D model after the KAPP NILES KNG 5P expert, with the tooth spaces ground in real time, probing, wheel dressing and a magnifier.", "u": "machine-gear-grinder.html"},
     {"he": "מכונת משיכה אנכית (broaching): דגם תלת-ממדי חדש לפי ⁦BMS Mini-Mate⁩, עם משיכת המשחל בזמן אמת, שולחן נוסע, מחזיר עליון וחלון הגדלה.", "en": "Vertical broaching machine: a new 3D model after the BMS Mini-Mate, with the broach pulled in real time, a shuttle table, an upper retriever and a magnifier.", "u": "machine-broaching.html"}
    ]
   }
  ]
 },
 {
  "d": "2026-12-25",
  "g": [
   {
    "he": "18 דגמים שנבנו מחדש",
    "en": "18 rebuilt models",
    "items": [
     {"he": "מכונת חיתוך גלגלי שיניים (hobbing): דגם תלת-ממדי חדש לפי ⁦Liebherr LC 180/280⁩, עם חיתוך השיניים בזמן אמת, הזזת hob וחלון הגדלה.", "en": "Gear hobbing machine: a new 3D model after the Liebherr LC 180/280, with the teeth cut in real time, hob shift and a magnifier.", "u": "machine-gear-hobbing.html"},
     {"he": "מכונת ECM: דגם תלת-ממדי חדש לפי ⁦EMAG ECM PTS 2500⁩, עם קתודה שוקעת, השוואת DC מול PECM ובדיקת אלקטרוליט.", "en": "ECM machine: a new 3D model after the EMAG ECM PTS 2500, with a sinking cathode, DC against PECM and an electrolyte check.", "u": "machine-ecm.html"},
     {"he": "מכונת חירור בניצוץ: דגם תלת-ממדי חדש לפי ⁦Sodick K1C⁩, עם קידוח ארבעה חורים, זיהוי פריצה והחלפת אלקטרודה.", "en": "Small hole drilling EDM: a new 3D model after the Sodick K1C, with four holes, breakthrough detection and electrode change.", "u": "machine-edm-hole-drilling.html"},
     {"he": "מכונת EDM שיקוע: דגם תלת-ממדי חדש לפי ⁦CHMER CM 323C⁩, עם מילוי שמן, חספוס בקפיצות שטיפה וגימור באורביט.", "en": "Sinker EDM: a new 3D model after the CHMER CM 323C, with oil filling, roughing with flushing jumps and orbit finishing.", "u": "machine-sinker-edm.html"},
     {"he": "מכונת EDM חוט: דגם תלת-ממדי חדש לפי ⁦FANUC ROBOCUT α-C400iC⁩, עם חיתוך פתח מלבני ופתח בזווית, השחלה אוטומטית והוצאת הליבות.", "en": "Wire EDM: a new 3D model after the FANUC ROBOCUT α-C400iC, cutting a rectangular and a tapered opening, with automatic threading and core removal.", "u": "machine-wire-edm.html"},
     {"he": "משחזת פנים: דגם תלת-ממדי חדש לפי ⁦STUDER S131⁩, עם השחזת קדח בטבעת מוקשה, יישור גלגל ביהלום ומדידה בגשש.", "en": "Internal grinder: a new 3D model after the STUDER S131, grinding the bore of a hardened ring, with diamond dressing and probe measuring.", "u": "machine-internal-grinder.html"},
     {"he": "משחזת קואורדינטות: דגם תלת-ממדי חדש לפי ⁦Moore 450⁩, עם השחזת קדחים בלוח תבנית מוקשה, איתור מרכז במחוון והשוואה עם ובלי תיקון שחיקה.", "en": "Jig grinder: a new 3D model after the Moore 450, grinding the holes of a hardened die plate, with indicator centring and a wear compensation comparison.", "u": "machine-jig-grinder.html"},
     {"he": "משחזת כלים: דגם תלת-ממדי חדש לפי ⁦ANCA MX7 Linear⁩, עם טעינת מוט קרביד, מדידה בגשוש, השחזת חריצים ושחרור והחלפת חבילת אבנים מהתוף.", "en": "Tool grinder: a new 3D model after the ANCA MX7 Linear, with blank loading, probing, flute and relief grinding and a wheel pack change from the drum.", "u": "machine-tool-grinder.html"},
     {"he": "משחזת ללא מרכזים: דגם תלת-ממדי חדש לפי ⁦Palmary PC-12S⁩, עם חלקים בהזנה רציפה בין שתי האבנים, יישור אבן והדגמה של גובה המרכז.", "en": "Centerless grinder: a new 3D model after the Palmary PC-12S, with through-feed parts between the two wheels, wheel dressing and a center height demo.", "u": "machine-centerless-grinder.html"},
     {"he": "מכונת לפינג שטוח: דגם תלת-ממדי חדש לפי ⁦Kemet 24⁩, עם שלוש טבעות, טעינה ופריקה של חלקים, בדיקת פסי אור ותיקון מישוריות הפלטה.", "en": "Flat lapping machine: a new 3D model after the Kemet 24, with three rings, part loading and unloading, a light band check and plate flatness correction.", "u": "machine-lapping.html"},
     {"he": "מכונת הונינג אנכית: דגם תלת-ממדי חדש לפי ⁦Sunnen SV-35⁩, עם קווי שתי וערב שנבנים בתוך הקדח, החלפת אבנים והחלפת שרוול.", "en": "Vertical honing machine: a new 3D model after the Sunnen SV-35, with crosshatch lines building up inside the bore, a stone change and a sleeve change.", "u": "machine-honing.html"},
     {"he": "משחזת עגולה חיצונית: דגם תלת-ממדי חדש לפי ⁦STUDER S33⁩, עם יישור האבן ביהלום, השחזות צלילה והשחזה אורכית, ניצוצות ונוזל קירור, והחלפת חלק בין המרכזים", "en": "External cylindrical grinder: a new 3D model after the STUDER S33, with diamond dressing, plunge and traverse grinding, sparks and coolant, and a part change between centres", "u": "machine-cyl-grinder.html"},
     {"he": "משחזת שטוחה CNC: דגם תלת-ממדי חדש לפי Okamoto ACC-63DX, עם ניצוצות ונוזל קירור, יישור האבן ביהלום והחלפת חלק על השולחן המגנטי.", "en": "CNC surface grinder: a new 3D model after the Okamoto ACC-63DX, with sparks and coolant, diamond dressing of the wheel and a part change on the magnetic chuck.", "u": "machine-surface-grinder.html"},
     {
      "he": "מחרטה אוטומטית רב-צירית: דגם תלת-ממדי חדש לפי INDEX MS52-6, עם אחד עשר תומכי כלים בצורת V סביב שישה מוטות. נוספו קידוח רוחבי בציר C וספינדל נגדי מתנדנד שמעבד את הצד השני של החלק. אפשר להזיז ביד תומך כלים ואת הספינדל המתנדנד. יש גם גרסה קלה",
      "en": "Multi-spindle automatic lathe: a new 3D model after the INDEX MS52-6, with eleven tool carriers in a V around six bars. A cross hole on the C axis was added, and a swivelling counter spindle that works on the other end of the part. A tool carrier and the swivelling spindle can be moved by hand. A light version is available too",
      "u": "machine-multispindle-lathe.html"
     },
     {
      "he": "מחרטה אנכית: דגם תלת-ממדי חדש לפי You Ji VTL-2500ATC+C, עם ראם אחד ומחסנית כלים. נוספו שמונה קדחים בציר C והחלפת הטבעת במנוף דרך הדלתות. אפשר להזיז ביד את הראם ואת הקורה. יש גם גרסה קלה",
      "en": "Vertical turning lathe: a new 3D model after the You Ji VTL-2500ATC+C, with one ram and a tool magazine. Eight holes on the C axis were added, and a crane changes the ring through the doors. The ram and the cross-rail can be moved by hand. A light version is available too",
      "u": "machine-vtl.html"
     },
     {
      "he": "מחרטת שוויץ: דגם תלת-ממדי חדש לפי Star SR-20RIV, עם שער הכלים שסביב תותב ההנחיה. נוספו שני שלבים: קדח בזווית ביחידה שעל ציר B, ועיבוד הצד האחורי ביחידה של 8 כלים. אפשר להזיז את שער הכלים ואת ראש הציר ביד. יש גם גרסה קלה",
      "en": "Swiss-type lathe: a new 3D model after the Star SR-20RIV, with the gantry of tools around the guide bushing. Two stages were added: a hole at an angle with the B-axis unit, and work on the back side at the 8-spindle unit. The gantry and the headstock can be moved by hand. A light version is available too",
      "u": "machine-swiss.html"
     },
     {
      "he": "מחרטה עם שני ספינדלים ושני צריחים ב-9 צירים: דגם תלת-ממדי חדש לפי Nakamura-Tome WY-150. שני הצריחים חורטים יחד ומכרסמים שני שטחים בבת אחת, הספינדל השני לוקח את החלק, והצד האחורי נגמר בזמן שהמוט מתקדם. אפשר להזיז את הצריח העליון ביד. יש גם גרסה קלה",
      "en": "9-axis lathe with two spindles and two turrets: a new 3D model after the Nakamura-Tome WY-150. Both turrets turn together and mill two flats at once, the second spindle takes the part, and its back is finished while the bar is fed. The upper turret can be moved by hand. A light version is available too",
      "u": "machine-twin-turret-9axis.html"
     },
     {
      "he": "מחרטה קונבנציונלית: דגם תלת-ממדי חדש לפי Colchester Student 2500 / Harrison M300. המפעיל מסובב את גלגלי היד, ונוספו חריץ יציאה והברגה ⁦M30×3.5⁩. אפשר גם לחרוט לבד. יש גם גרסה קלה",
      "en": "Conventional lathe: a new 3D model after the Colchester Student 2500 / Harrison M300. The operator turns the hand wheels, and a run-out groove and M30×3.5 threading were added. You can also turn a part yourself. A light version is available too",
      "u": "machine-conventional-lathe.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-24",
  "g": [
   {
    "he": "גרסה קלה לדגמי המחרטה והכרסומת",
    "en": "A light version of the lathe and mill models",
    "items": [
     {
      "he": "מחרטת CNC: אפשר לבחור בין תלת-ממד לגרסה קלה (ציור איזומטרי). דפדפן שמצייר בלי כרטיס מסך נפתח ישר בגרסה הקלה",
      "en": "CNC lathe: choose between 3D and a light version (isometric drawing). A browser that draws without a graphics card opens the light version",
      "u": "machine-lathe.html"
     },
     {
      "he": "כרסומת 3 צירים: אותה בחירה בין תלת-ממד לגרסה קלה",
      "en": "3-axis mill: the same choice between 3D and a light version",
      "u": "machine-vmc-3axis.html"
     }
    ]
   },
   {
    "he": "12 דגמים שנבנו מחדש",
    "en": "12 rebuilt models",
    "items": [
     {
      "he": "מרכז חריטה-כרסום ב-9 צירים: דגם תלת-ממדי חדש לפי Mazak INTEGREX i-200H ST. ראש כרסום מלמעלה וצריח תחתון מלמטה מחספסים יחד את אותו חלק, ואחרי ההעברה לספינדל השני הצריח גומר את הצד השני. מעבורת מביאה כלים ממחסנית של 38 כיסים. אפשר להזיז כל ציר ביד. יש גם גרסה קלה",
      "en": "9-axis turn-mill centre: a new 3D model after the Mazak INTEGREX i-200H ST. A milling head above and a lower turret below rough the same part together, and after the transfer to the second spindle the turret finishes the back. A shuttle brings tools from a 38-pocket magazine. Each axis can be moved by hand. A light version is available too",
      "u": "machine-multitask-9axis.html"
     },
     {
      "he": "מכונת חריטה-כרסום רב-משימתית: דגם תלת-ממדי חדש לפי Mazak INTEGREX i-200S, עם ראש כרסום על ציר B, שני ספינדלים ומחסנית שרשרת של 36 כלים. החלק נחרט, מוברג, מכורסם ונקדח בזווית, עובר לספינדל השני ונגמר משני הצדדים. אפשר להזיז כל ציר ביד. יש גם גרסה קלה",
      "en": "Multi-tasking mill-turn machine: a new 3D model after the Mazak INTEGREX i-200S, with a B-axis milling head, two spindles and a 36-tool chain magazine. The part is turned, threaded, milled and drilled at an angle, moves to the second spindle and is finished on both sides. Each axis can be moved by hand. A light version is available too",
      "u": "machine-millturn.html"
     },
     {
      "he": "מערכת פאלטים אוטומטית: דגם תלת-ממדי חדש לפי Hermle HS flex heavy מול מכונת C 32, עם 18 מקומות במחסן. יחידת השינוע נוסעת על מיטה, מסתובבת ומושיטה זרוע שתופסת את הפאלט, ובזמן העיבוד פאלט אחר מקבל גוש חדש בתחנת ההכנה. אפשר להזיז את היחידה ביד. יש גם גרסה קלה",
      "en": "Automatic pallet system: a new 3D model after the Hermle HS flex heavy in front of a C 32 machine, with 18 storage places. The handling unit travels on a bed, turns, and reaches out an arm that grips the pallet; while the machine cuts, another pallet gets a new block at the setup station. The unit can be moved by hand. A light version is available too",
      "u": "machine-pallet-system.html"
     },
     {
      "he": "תא אוטומציה עם רובוט: דגם תלת-ממדי חדש לפי Hermle RS 1 GEN2 עם שתי מכונות C 32. רובוט אחד לוקח פאלטים מהמחסן, טוען מכונה אחת בזמן שהשנייה מעבדת, ומוציא חלקים מוגמרים לתחנת ההכנה. אפשר לראות החלפת תפסנית ולהזיז את הרובוט ביד. יש גם גרסה קלה",
      "en": "Automation cell with a robot: a new 3D model after the Hermle RS 1 GEN2 with two C 32 machines. One robot takes pallets from the rack, loads one machine while the other one cuts, and brings finished parts to the setup station. See a gripper change and move the robot by hand. A light version is available too",
      "u": "machine-5axis-robot-cell.html"
     },
     {
      "he": "מרכז עיבוד 5 צירים עם ראש בקינמטיקה מקבילית: דגם תלת-ממדי חדש לפי Starrag Ecospeed F 1540. רואים איך שלושה הינעים בתוך התוף מזיזים ומטים את הספינדל, איך הפאלט מסתובב לאנכי, ואיך נפתחים כיסים וקיר נטוי בלוח אלומיניום. אפשר להטות את הראש ביד. יש גם גרסה קלה",
      "en": "5-axis machining centre with a parallel-kinematic head: a new 3D model after the Starrag Ecospeed F 1540. See how three drives inside the barrel move and tilt the spindle, how the pallet turns upright, and how pockets and a sloped wall are milled in an aluminium plate. The head can be tilted by hand. A light version is available too",
      "u": "machine-ecospeed-parallel-head.html"
     },
     {
      "he": "כרסומת ברך ידנית: דגם תלת-ממדי חדש לפי Bridgeport Series I, עם מפעיל שעובד ליד המכונה. רואים אותו מסובב את הידיות, קובע אפס, מכרסם, קודח בידית השרוול ומחליף כלי במוט המשיכה. אפשר להזיז כל ציר ביד עד מגע ולהטות את הראש. יש גם גרסה קלה",
      "en": "Manual knee mill: a new 3D model after the Bridgeport Series I, with an operator at work. Watch him turn the cranks, set zero, mill, drill with the quill lever and change the tool with the drawbar. Jog every axis by hand until it touches, and tilt the head. A light version is available too",
      "u": "machine-knee-mill.html"
     },
     {
      "he": "כרסומת גשר (גנטרי): דגם תלת-ממדי חדש לפי Zimmermann FZ33 compact, בחמישה צירים. רואים את הפורטל נע מעל שולחן קבוע, את הראש נוטה לכרסום דופן בזווית, לקידוח בקצה ולפאזה, ואת הקירור עובד. אפשר להזיז כל ציר ביד עד מגע. יש גם גרסה קלה",
      "en": "Gantry mill: a new 5-axis 3D model after the Zimmermann FZ33 compact. Watch the portal travel over a fixed table, the head tilt to mill a bevelled wall, drill the end face and cut a chamfer, and the coolant at work. Jog every axis by hand until it touches. A light version is available too",
      "u": "machine-gantry-mill.html"
     },
     {
      "he": "כרסומת בורינג אופקית ב-7 צירים: דגם תלת-ממדי חדש לפי Fermat WFT 13. רואים את הקנה נשלף ומעבד קדח משני צדי החלק, את המכונה לוקחת לבד ראש אוניברסלי מתחנת איסוף ומעבדת בזווית, ואפשר להזיז כל ציר ביד עד מגע. יש גם גרסה קלה",
      "en": "7-axis horizontal boring mill: a new 3D model after the Fermat WFT 13. Watch the quill extend and bore from both sides of the part, and the machine fetch a universal head from a pick-up station and work at an angle, and jog every axis by hand until it touches. A light version is available too",
      "u": "machine-hbm-7axis.html"
     },
     {
      "he": "מרכז עיבוד אופקי עם מחליף פאלטים: דגם תלת-ממדי חדש לפי Haas EC-400. רואים את המסגרת מרימה ומסובבת את שני הפאלטים עם הדלת שביניהם, את החלק מוחלף בעמדת הטעינה, ובורינג, קידוח והברזה באותה העמדה. יש גם גרסה קלה",
      "en": "Horizontal machining centre with a pallet changer: a new 3D model after the Haas EC-400. Watch the frame lift and turn both pallets with the door between them, the part being changed at the loading station, and boring, drilling and tapping in one setup. A light version is available too",
      "u": "machine-hmc-pallet.html"
     },
     {
      "he": "מרכז עיבוד בחמישה צירים: דגם תלת-ממדי חדש לפי Haas UMC-750, עם עריסה בציר B ופלטה בציר C. רואים את הכיפה נוצרת בחמישה צירים, את החלק פונה לשישה משטחים, ואפשר להזיז כל ציר ביד עד מגע. יש גם גרסה קלה",
      "en": "5-axis machining centre: a new 3D model after the Haas UMC-750, with a B-axis trunnion and a C-axis platter. Watch the dome being cut in five axes and the part turning to six flats, and jog every axis by hand until it touches. A light version is available too",
      "u": "machine-cnc-5axis.html"
     },
     {
      "he": "מחרטת CNC: דגם תלת-ממדי חדש לפי Haas ST-20. אפשר לסובב את המכונה בגרירה, לראות את החלק נחרט ומתברג מתחת לסכין, להחליף כלים בצריח של 12 עמדות ולהזיז כל ציר ביד עד מגע",
      "en": "CNC lathe: a new 3D model after the Haas ST-20. Turn the machine by dragging, watch the part being turned and threaded under the tool, change tools on a 12-station turret and jog every axis by hand until it touches",
      "u": "machine-lathe.html"
     },
     {
      "he": "כרסומת 3 צירים: דגם תלת-ממדי חדש לפי Haas VF-2SS. אפשר לסובב את המכונה בגרירה, לראות את הכלי נכנס לחומר ואת החלק נוצר, להחליף כלים ממחסנית של 30 כיסים ולהזיז כל ציר ביד",
      "en": "3-axis mill: a new 3D model after the Haas VF-2SS. Turn the machine by dragging, watch the tool enter the material and the part take shape, change tools from a 30-pocket magazine and jog every axis by hand",
      "u": "machine-vmc-3axis.html"
     }
    ],
    "u": "machines.html"
   }
  ]
 },
 {
  "d": "2026-12-23",
  "g": [
   {
    "he": "2 דגמי מכונות אינטראקטיביים חדשים",
    "en": "2 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "מכונת איזון דינמי לרוטורים: מדידה בשני מישורים, תיקון במשקולות ובדיקה מול הסבולת",
      "en": "Dynamic balancing machine for rotors: measuring in two planes, correcting with weights and checking against the tolerance",
      "u": "machine-balancing-machine.html"
     },
     {
      "he": "מרכז עיבוד 5 צירים עם ראש בקינמטיקה מקבילית: שלושה הינעים מזיזים ומטים את הספינדל, כיסים וצלעות דקות בחלק מטוס",
      "en": "5-axis machining centre with a parallel-kinematic head: three drives move and tilt the spindle, pockets and thin ribs in an aircraft part",
      "u": "machine-ecospeed-parallel-head.html"
     }
    ],
    "k": "models"
   },
   {
    "he": "חלון הגדלה חי ב-8 דגמי הבדיקות",
    "en": "A live magnifier in the 8 testing models",
    "u": "machines.html",
    "items": [
     {
      "he": "מתיחה: האטומים מתרחקים, מישור מחליק, צוואר נפתח והדגימה נשברת",
      "en": "Tensile test: atoms move apart, a plane slips, a neck opens and the specimen breaks",
      "u": "machine-tensile-testing-machine.html"
     },
     {
      "he": "קשיות Rockwell: החודר שוקע במתכת, והעומק שנשאר הוא התוצאה",
      "en": "Rockwell hardness: the indenter sinks into the metal, and the depth left is the result",
      "u": "machine-rockwell-hardness-tester.html"
     },
     {
      "he": "חלקיקים מגנטיים: איזה סדק מתגלה בכל כיוון מגנוט, ולמה צריך שניים",
      "en": "Magnetic particles: which crack shows in each direction of magnetization, and why two are needed",
      "u": "machine-magnetic-particle-bench.html"
     },
     {
      "he": "אולטרסאונד בטבילה: ההד מהפגם בתוך השער, ומפת סריקת C שנבנית",
      "en": "Immersion ultrasound: the echo from the flaw inside the gate, and the C-scan map being built",
      "u": "machine-ultrasonic-immersion-tank.html"
     },
     {
      "he": "CT תעשייתי: מהצל על הגלאי אל חתך שמראה את הנקבוביות",
      "en": "Industrial CT: from the shadow on the detector to a slice that shows the pores",
      "u": "machine-industrial-ct.html"
     },
     {
      "he": "דליפת הליום: מולקולות עוברות דרך הסדק אל הוואקום",
      "en": "Helium leak: molecules pass through the crack into the vacuum",
      "u": "machine-helium-leak-test.html"
     },
     {
      "he": "ירידת לחץ: מה בא מהתקררות האוויר ומה בא מהדליפה",
      "en": "Pressure decay: what comes from the air cooling and what comes from the leak",
      "u": "machine-pressure-decay-leak-test.html"
     },
     {
      "he": "לחץ ופיצוץ: הדופן נמתחת, מתנפחת ונקרעת, ולמה מים ולא אוויר",
      "en": "Pressure and burst: the wall stretches, bulges and splits, and why water and not air",
      "u": "machine-hydrostatic-burst-test.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי ב-7 דגמי החיבור המכני והמדידה",
    "en": "A live magnifier in the 7 mechanical joining and measuring models",
    "u": "machines.html",
    "items": [
     {
      "he": "מכבש clinching: איך שני פחים ננעלים זה בזה, ומה קורה כשהלחץ נמוך",
      "en": "Clinching press: how two sheets lock together, and what happens when the pressure is low",
      "u": "machine-clinching-press.html"
     },
     {
      "he": "ריווט רדיאלי: הכלי מתגלגל על המסמרת והראש נוצר, מול לחיצה ישרה",
      "en": "Radial riveting: the tool rolls on the rivet and the head is formed, against a straight press",
      "u": "machine-radial-riveting.html"
     },
     {
      "he": "כבישת מיסב: הלחץ בין הקדח למיסב, ועקומת הכוח מול החלונות",
      "en": "Bearing press-fit: the pressure between bore and bearing, and the force curve against its windows",
      "u": "machine-servo-press-fit.html"
     },
     {
      "he": "מכונת מדידה CMM: הכדור נוגע, ולמה מוסיפים את הרדיוס שלו",
      "en": "CMM: the ball touches the part, and why its radius is added",
      "u": "machine-cmm.html"
     },
     {
      "he": "זרוע מדידה: ארבע נגיעות בקדח, עיגול מותאם, ומרחק ממרכז למרכז",
      "en": "Measuring arm: four touches in a hole, a fitted circle, and the distance from centre to centre",
      "u": "machine-measuring-arm.html"
     },
     {
      "he": "פרופיל פרויקטור: קצה הצל על הצלב, פוקוס, רוחב וזווית",
      "en": "Profile projector: the edge of the shadow on the cross-hair, focus, width and angle",
      "u": "machine-profile-projector.html"
     },
     {
      "he": "מד קונטור וחספוס: החרט על המשטח, ומה המסנן עושה לפני חישוב Ra",
      "en": "Contour and roughness tester: the stylus on the surface, and what the filter does before Ra is worked out",
      "u": "machine-contour-roughness-tester.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי ב-9 דגמי גלגלי השיניים, השגמים והניסור",
    "en": "A live magnifier in the 9 gear, broaching, slotting and sawing models",
    "u": "machines.html",
    "items": [
     {
      "he": "עיבוד גלגלי שיניים ב-hobbing: כל שן של הכלי מורידה פס דק, וכך נוצרת הצלע המעוקלת",
      "en": "Gear hobbing: every tooth of the tool takes a thin strip, and so the curved flank is made",
      "u": "machine-gear-hobbing.html"
     },
     {
      "he": "עיבוד גלגלי שיניים ב-shaping: מהלך אחרי מהלך, ומה קורה כשההזנה גסה",
      "en": "Gear shaping: stroke after stroke, and what happens with a coarse feed",
      "u": "machine-gear-shaper.html"
     },
     {
      "he": "משחזת גלגלי שיניים: האבן במרווח השן, המרכוז, ויישור האבן",
      "en": "Gear grinder: the wheel in the tooth space, centring, and dressing the wheel",
      "u": "machine-gear-grinder.html"
     },
     {
      "he": "מרכז מדידה לגלגלי שיניים: הכדור נע על הצלע, וסטיות הפרופיל, קו השן והפסיעה",
      "en": "Gear measuring centre: the ball moves on the flank, and the profile, lead and pitch deviations",
      "u": "machine-gear-measuring-center.html"
     },
     {
      "he": "משיכה (broaching): כל שן בולטת יותר מקודמתה, והשבב מחכה בחלל",
      "en": "Broaching: every tooth stands out more than the last, and the chip waits in the gullet",
      "u": "machine-broaching.html"
     },
     {
      "he": "חריצת שגמים (slotting): חיתוך למטה, הרחקה למעלה, ומה קורה בלי הרחקה",
      "en": "Slotting: cutting on the way down, relief on the way up, and what happens without it",
      "u": "machine-slotting.html"
     },
     {
      "he": "מסור סרט אופקי: כמה שיניים נמצאות בחתך, ומה קורה כשהלהב עדין מדי",
      "en": "Horizontal band saw: how many teeth are in the cut, and what happens when the blade is too fine",
      "u": "machine-band-saw.html"
     },
     {
      "he": "מסור סרט אנכי: שיני הסרט במוט, ולמה מוביל גבוה גורם ללהב לסטות",
      "en": "Vertical band saw: the band teeth in the bar, and why a high guide lets the band drift",
      "u": "machine-vertical-band-saw.html"
     },
     {
      "he": "מסור דיסק: שיני הקרביד במוט, והזנה איטית בכניסה וביציאה",
      "en": "Circular cold saw: carbide teeth in the bar, and a slow feed at the entry and the exit",
      "u": "machine-cold-saw.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי ב-10 דגמי החריטה והקידוח",
    "en": "A live magnifier in the 10 turning and drilling models",
    "u": "machines.html",
    "items": [
     {
      "he": "מחרטת CNC: הפרופיל נחרט מעבר אחרי מעבר, ההברגה מעמיקה, והחלק מנותק מהמוט. תוקן גם ציור החלק ב-4 דגמי חריטה: מדרגות וחריצים נראים עכשיו כמדרגות, ולא כקונוס",
      "en": "CNC lathe: the profile is turned pass after pass, the thread gets deeper, and the part is cut off. The drawing of the part was corrected too in 4 turning models: steps and grooves now look like steps, not like a cone",
      "u": "machine-lathe.html"
     },
     {
      "he": "מחרטה שוויצרית: החיתוך צמוד לתותב ההנחיה, ולכן מוט דק לא מתכופף",
      "en": "Swiss lathe: the cut is right next to the guide bushing, so a thin bar does not bend",
      "u": "machine-swiss.html"
     },
     {
      "he": "מחרטה אנכית: פנים, קוטר חיצוני וקדח, ואיך הראם מתכופף כשהקורה גבוהה",
      "en": "Vertical lathe: face, outside diameter and bore, and how the ram bends when the rail is high",
      "u": "machine-vtl.html"
     },
     {
      "he": "מחרטה רב-צירית: מלווים מוט אחד בשש התחנות",
      "en": "Multi-spindle lathe: following one bar through the six stations",
      "u": "machine-multispindle-lathe.html"
     },
     {
      "he": "מחרטה קונבנציונלית: השבב, הפאזה והניתוק, וסימני ההזנה ב-⁦0.1⁩ מול ⁦0.3⁩ מ״מ לסיבוב",
      "en": "Conventional lathe: the chip, the chamfer and parting off, and the feed marks at 0.1 against 0.3 mm per turn",
      "u": "machine-conventional-lathe.html"
     },
     {
      "he": "חריטה-כרסום: משושה בצירי C ו-Y, והעברת החלק מפוטר לפוטר",
      "en": "Mill-turn: a hexagon with the C and Y axes, and the part passing from chuck to chuck",
      "u": "machine-millturn.html"
     },
     {
      "he": "רב-משימתית ב-9 צירים: שני כלים חותכים זה מול זה והכוחות מתאזנים",
      "en": "9-axis multitasking: two tools cut opposite each other and the forces balance out",
      "u": "machine-multitask-9axis.html"
     },
     {
      "he": "שני צריחים: שני שטחים נכרסמים בבת אחת, ואיך החלק עובר ספינדל לפני הקיטוע",
      "en": "Twin turret: two flats are milled at once, and how the part changes spindles before the cut-off",
      "u": "machine-twin-turret-9axis.html"
     },
     {
      "he": "קידוח עמוק: הנוזל שוטף את השבבים החוצה, ומה קורה כשהלחץ נמוך",
      "en": "Gun drilling: the coolant flushes the chips out, and what happens when the pressure is low",
      "u": "machine-gun-drilling.html"
     },
     {
      "he": "מקדחה עמודית: מרכוז, חור מוקדם, הרחבה והברזה, ואיך המפלט מוציא את הקונוס",
      "en": "Pillar drill: centring, a pilot hole, opening it up and tapping, and how the ejector frees the taper",
      "u": "machine-pillar-drill.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי ב-8 דגמי הכרסום",
    "en": "A live magnifier in the 8 milling models",
    "u": "machines.html",
    "items": [
     {
      "he": "כרסומת 3 צירים: השבב נקלף, נוגס, עולה בחריצי המקדח ונחתך בהברזה, ואיך מוט המשיכה אוחז בכלי",
      "en": "3-axis mill: the chip is peeled, bitten, lifted by the drill flutes and cut by the tap, and how the drawbar holds the tool",
      "u": "machine-vmc-3axis.html"
     },
     {
      "he": "כרסומת 5 צירים: למה מטים כרסום כדורי, ואיך קצה הכלי נשאר על הנקודה ב-⁦RTCP⁩",
      "en": "5-axis mill: why a ball mill is tilted, and how the tool tip stays on the point with RTCP",
      "u": "machine-cnc-5axis.html"
     },
     {
      "he": "בורינג אופקי: חתך לאורך הקדח, האינסרט הופך דופן גולמית לחלקה בהזנת הקנה",
      "en": "Horizontal boring: a section along the bore, where the insert turns a rough wall smooth as the quill feeds",
      "u": "machine-hbm-7axis.html"
     },
     {
      "he": "מרכז אופקי עם פאלטים: השבבים נופלים מהקדח, והפאלט משתחרר וננעל על קונוס המיקום",
      "en": "Horizontal centre with pallets: the chips fall out of the hole, and the pallet is released and locked on its cone",
      "u": "machine-hmc-pallet.html"
     },
     {
      "he": "תא רובוטי: מודול ⁦zero-point⁩ בחתך – האוויר משחרר והקפיצים נועלים",
      "en": "Robot cell: a zero-point module in section – air releases it and springs lock it",
      "u": "machine-5axis-robot-cell.html"
     },
     {
      "he": "מערכת פאלטים: הידוק הפאלט, ואחריו כל שן של הכרסום נוגסת פרוסה",
      "en": "Pallet system: the pallet is clamped, and then every tooth of the cutter bites a slice",
      "u": "machine-pallet-system.html"
     },
     {
      "he": "כרסומת גשר: שבב עבה בחספוס ודק בגימור, ומה קורה כששני צדי הגשר לא מסונכרנים. תוקן גם כיוון הגימור בכיסים: הכלי נע בכיוון ההזנה (climb)",
      "en": "Gantry mill: a thick chip in roughing and a thin one in finishing, and what happens when the two sides of the gantry are not coupled. The finishing direction in the pockets was corrected too: the tool now climb mills",
      "u": "machine-gantry-mill.html"
     },
     {
      "he": "כרסומת ברך: נגד כיוון ההזנה השן מתחילה דק, ובכיוון ההזנה (climb) היא מתחילה עבה והשולחן עלול לקפוץ",
      "en": "Knee mill: in conventional milling the tooth starts thin, and in climb milling it starts thick and the table may jump",
      "u": "machine-knee-mill.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי ב-8 דגמי ההשחזה",
    "en": "A live magnifier in the 8 grinding models",
    "u": "machines.html",
    "items": [
     {
      "he": "השחזה עגולה: כל גרגר חותך שבב, והשבבים נעשים דקים מהזנה גסה ועד ⁦spark-out⁩. ביישור היהלום חושף גרגרים חדים",
      "en": "Cylindrical grinding: every grain cuts a chip, and the chips get thinner from rough infeed to spark-out. In dressing the diamond exposes sharp grains",
      "u": "machine-cyl-grinder.html"
     },
     {
      "he": "השחזה שטוחה: שכבה אחרי שכבה, ומה קורה לחלק עקום על שולחן מגנטי. תוקן גם כיוון הניצוצות: הם תמיד עפים לאותו צד",
      "en": "Surface grinding: layer after layer, and what happens to a bowed part on a magnetic chuck. The sparks were corrected too: they always fly to the same side",
      "u": "machine-surface-grinder.html"
     },
     {
      "he": "הונינג: קווי ההצלבה נוצרים, והשיאים נחתכים בגמר",
      "en": "Honing: the crosshatch appears, and the peaks are cut in the finish",
      "u": "machine-honing.html"
     },
     {
      "he": "לפינג: גרגרים חופשיים מתגלגלים בין החלק לפלטה, ופסי האור מראים את המישוריות",
      "en": "Lapping: loose grains roll between the part and the plate, and the light bands show the flatness",
      "u": "machine-lapping.html"
     },
     {
      "he": "השחזה ללא מרכזים: החלק מתעגל כשהוא מעל קו המרכזים, ונשאר עם בליטות כשהוא עליו",
      "en": "Centerless grinding: the part gets round above the line of centres, and keeps its lobes on the line",
      "u": "machine-centerless-grinder.html"
     },
     {
      "he": "השחזת כלים: החריץ, השחרור וחריץ הקצה נוצרים בחתך הכלי",
      "en": "Tool grinding: the flute, the relief and the end gash appear in a section of the tool",
      "u": "machine-tool-grinder.html"
     },
     {
      "he": "משחזת קואורדינטות: הגלגל מקיף את הקדח וציר ⁦U⁩ מגדיל אותו עד המידה",
      "en": "Jig grinding: the wheel circles the hole, and the U axis brings it to size",
      "u": "machine-jig-grinder.html"
     },
     {
      "he": "השחזה פנימית: המוט מתכופף, והדופן מגיעה למידה רק במחזורי הגמר",
      "en": "Internal grinding: the quill bends, and the wall reaches size only in the spark-out strokes",
      "u": "machine-internal-grinder.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי ב-5 דגמי גימור פני השטח",
    "en": "A live magnifier in the 5 surface finishing models",
    "u": "machines.html",
    "items": [
     {
      "he": "גימור ויברציה: המדיה מורידה את הגרד, מעגלת את הקצה ומחליקה את המשטח, ובהפרדה היא נופלת דרך הנפה",
      "en": "Vibratory finishing: the media take the burr off, round the edge and smooth the surface, and fall through the screen in the separation step",
      "u": "machine-vibratory-finishing.html"
     },
     {
      "he": "ירי כדוריות (⁦Shot Peening⁩): כל פגיעה משאירה גומה, והשכבה הלחוצה נבנית מתחתיה. רואים גם את רצועת ⁦Almen⁩ מתקמרת אחרי השחרור",
      "en": "Shot peening: every hit leaves a dimple, and the compressed layer builds up under it. The Almen strip is also seen curving after its release",
      "u": "machine-shot-peening.html"
     },
     {
      "he": "אלקטרופוליש: הפסגות מתמוססות קודם, ובזרם נמוך מדי המשטח נאכל",
      "en": "Electropolishing: the peaks dissolve first, and when the current is too low the surface is etched",
      "u": "machine-electropolishing.html"
     },
     {
      "he": "ארון התזה: חרוזי הזכוכית שוברים את החלודה עד למתכת נקייה ומט",
      "en": "Blast cabinet: the glass beads break the rust until clean, matt metal is left",
      "u": "machine-blast-cabinet.html"
     },
     {
      "he": "סימון בלייזר: קו שבנוי מפולסים, עם חפיפה או עם רווחים, ומה קורה לנקודה מחוץ למוקד",
      "en": "Laser marking: a line made of pulses, overlapping or with gaps, and what happens to the spot out of focus",
      "u": "machine-laser-marking.html"
     }
    ]
   },
   {
    "he": "תיקון: מערכות צירים ימניות ב-22 דגמי מכונות",
    "en": "Correction: right-handed axes in 22 machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "הצירים בדגמים צוירו במערכת שמאלית. עכשיו הם מערכת ימנית, כמו בתקן ⁦ISO 841⁩, והתצוגה והשליטה הידנית תואמות",
      "en": "The axes in the models were drawn as a left-handed system. They are now right-handed, as in ISO 841, and the readout and manual control match",
      "u": "machine-vmc-3axis.html"
     },
     {
      "he": "כרסומת 3 צירים: קו המתאר נחתך עם כיוון השעון ודפנות הכיס נגדו: כרסום בכיוון ההזנה (⁦climb⁩) עם ⁦G41⁩ ו-⁦M03⁩",
      "en": "3-axis mill: the outline is cut clockwise and the pocket walls counter-clockwise, climb milling with G41 and M03",
      "u": "machine-vmc-3axis.html"
     },
     {
      "he": "5 צירים ובורינג אופקי: סימני ציר ההטיה והקוד של המישור המוטה תוקנו",
      "en": "5-axis mill and horizontal boring mill: the signs of the tilt axis and the tilted-plane code were corrected",
      "u": "machine-cnc-5axis.html"
     },
     {
      "he": "כרסומת ברך: כיווני השולחן בכרסום בכיוון ההזנה ובכרסום נגד כיוון ההזנה היו הפוכים, ותוקנו",
      "en": "Knee mill: the table directions for climb and conventional milling were swapped, and are now correct",
      "u": "machine-knee-mill.html"
     },
     {
      "he": "ריתוך חיכוך סיבובי (⁦FSW⁩): תוקנו כיוון הסיבוב בחלון ההגדלה והצד המתקדם והצד הנסוג בחתך",
      "en": "Friction stir welding: the rotation in the magnifier, and the advancing and retreating sides in the section, were corrected",
      "u": "machine-friction-stir-welding.html"
     },
     {
      "he": "חריצי הכלים מצוירים עכשיו כסליל ימני, גם במשחזת הכלים ובמחרטה",
      "en": "Tool flutes are now drawn as a right-hand helix, also in the tool grinder and the lathe",
      "u": "machine-tool-grinder.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי ב-11 דגמי עיבוד הפחים",
    "en": "A live magnifier in the 11 sheet-metal models",
    "u": "machines.html",
    "items": [
     {
      "he": "חיתוך בלייזר: הקרן ממיסה את חזית החריץ והגז נושף את המתכת. תוקן גם הדגם: קווים פנימיים נחתכים נגד כיוון השעון וקווי מתאר עם כיוון השעון, כמו שכתוב בתוכנית, ו-Y נמדד מהפינה הקדמית",
      "en": "Laser cutting: the beam melts the front of the kerf and the gas blows the metal out. The model was corrected too: inside lines are cut counter-clockwise and outlines clockwise, as the program says, and Y is measured from the front corner",
      "u": "machine-laser-cutter.html"
     },
     {
      "he": "פלזמה: הקשת בחריץ, השיפוע בדופן והקשת שמתארכת כשהפח מתרחק. תוקנו גם כיווני החיתוך ומערכת הצירים",
      "en": "Plasma: the arc in the kerf, the bevel of the wall, and the arc that gets longer when the plate moves away. The cutting directions and the axes were corrected too",
      "u": "machine-plasma-cutter.html"
     },
     {
      "he": "סילון מים: גרגרי האברזיב שוחקים את הפח, והפסים שנשארים בתחתית הדופן. תוקנו הצירים וקוד הקשתות של קו המתאר",
      "en": "Waterjet: the abrasive grains wear the plate away, and the striations that remain low on the wall. The axes and the arc code of the outline were corrected",
      "u": "machine-waterjet.html"
     },
     {
      "he": "כיפוף: הצד החיצוני נמתח, הפנימי נלחץ, והפח קופץ מעט חזרה",
      "en": "Press brake: the outside is stretched, the inside compressed, and the sheet springs back",
      "u": "machine-press-brake.html"
     },
     {
      "he": "ניקוב: שפת החור בהילוך איטי, והגלים שנשארים בכרסום-ניקוב",
      "en": "Punching: the edge of the hole in slow motion, and the ridges left by nibbling",
      "u": "machine-turret-punch.html"
     },
     {
      "he": "גיליוטינה: כיפוף, חדירה, סדק וגרד בשפה הגזורה",
      "en": "Guillotine: bending, penetration, crack and burr at the sheared edge",
      "u": "machine-guillotine-shear.html"
     },
     {
      "he": "מערגלת: מתיחה ולחיצה בפח שמתעגל. תוקנה שליפת הגליל, שהופיע ליד הגליל העליון במקום סביבו",
      "en": "Plate roll: stretch and compression in the plate as it curves. The unloading was repaired: the cylinder had appeared beside the top roll instead of around it",
      "u": "machine-plate-roll.html"
     },
     {
      "he": "משיכה עמוקה: הפח זורם על רדיוס התבנית, ומתי הוא מתקמט או נקרע",
      "en": "Deep drawing: the sheet flows over the die radius, and when it wrinkles or tears",
      "u": "machine-deep-drawing-press.html"
     },
     {
      "he": "סטמפה מתקדמת: חמש התחנות עובדות באותה מכה",
      "en": "Progressive die: five stations working in the same stroke",
      "u": "machine-progressive-die-press.html"
     },
     {
      "he": "לייזר לצינורות: הראש עולה עם פינת הצינור כדי לשמור על המרווח",
      "en": "Tube laser: the head rises with the corner of the tube to keep the gap",
      "u": "machine-laser-tube-cutter.html"
     },
     {
      "he": "ספינינג: הגלגלת מקפלת את הדופן ממעבר למעבר. תוקן כיוון ציר Z",
      "en": "Metal spinning: the roller folds the wall pass after pass. The direction of the Z axis was corrected",
      "u": "machine-metal-spinning.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי ב-12 דגמי היציקה והעיצוב",
    "en": "A live magnifier in the 12 casting and forming models",
    "u": "machines.html",
    "items": [
     {
      "he": "יציקת חול: גרגרי החול נדחסים והמתכת מתמצקת. גם הדגם עצמו תוקן: התבנית נשארת בתא עד שדוחפים אותה, הלוח המתרומם לא נוגע בשרשרת, והתבנית מתפרקת על הסבכה",
      "en": "Sand casting: the sand is packed and the metal freezes. The model itself was repaired too: the mould stays in the chamber until it is pushed out, the swing plate clears the string, and the mould breaks up on the grate",
      "u": "machine-sand-casting-line.html"
     },
     {
      "he": "יציקת לחץ: סילון המתכת דרך השער וההתמצקות תחת לחץ",
      "en": "Die casting: the jet of metal through the gate, and freezing under pressure",
      "u": "machine-die-casting.html"
     },
     {
      "he": "הזרקת פלסטיק: מילוי החלל, קיפאון השער ושקיעה מול צלע",
      "en": "Injection molding: filling the cavity, the gate freezing and a sink mark at a rib",
      "u": "machine-injection-molding.html"
     },
     {
      "he": "חישול: סיבי החומר מתעקמים לפי צורת התבנית",
      "en": "Forging: the grain flow bends with the shape of the die",
      "u": "machine-forging-press.html"
     },
     {
      "he": "כיפוף צינורות: הדופן נמתחת בחוץ ומתעבה בפנים",
      "en": "Tube bending: the wall stretches on the outside and thickens on the inside",
      "u": "machine-tube-bender.html"
     },
     {
      "he": "גלגול הברגה: החומר עולה מהשורש אל הקודקוד",
      "en": "Thread rolling: the metal rises from the root to the crest",
      "u": "machine-thread-rolling.html"
     },
     {
      "he": "אקסטרוזיה: הזרימה אל פתח התבנית והאזור המת",
      "en": "Extrusion: the flow into the die and the dead zone",
      "u": "machine-extrusion-press.html"
     },
     {
      "he": "יציקה רציפה: הקליפה שמתעבה בתבנית הנחושת",
      "en": "Continuous casting: the shell that thickens in the copper mould",
      "u": "machine-continuous-casting.html"
     },
     {
      "he": "יציקה בשעווה נעלמת: שכבות הקליפה הקרמית",
      "en": "Investment casting: the layers of the ceramic shell",
      "u": "machine-investment-casting.html"
     },
     {
      "he": "⁦MIM⁩: מגרגירי אבקה במקשר למתכת צפופה",
      "en": "MIM: from powder grains in a binder to dense metal",
      "u": "machine-mim.html"
     },
     {
      "he": "⁦Flow forming⁩: הדופן מתחת לגלגלת והגרגירים הנמתחים",
      "en": "Flow forming: the wall under the roller and the stretched grains",
      "u": "machine-flow-forming.html"
     },
     {
      "he": "יציקה צנטריפוגלית: התמצקות מבחוץ פנימה תחת סיבוב",
      "en": "Centrifugal casting: freezing from the outside in, under spin",
      "u": "machine-centrifugal-casting.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי בדגמי העיבוד בניצוץ (⁦EDM⁩)",
    "en": "A live magnifier in the spark erosion (EDM) models",
    "u": "machines.html",
    "items": [
     {
      "he": "חיתוך חוט: החוט בתוך החריץ, הניצוצות, המכתשים והפינה הפנימית המעוגלת",
      "en": "Wire EDM: the wire in its kerf, the sparks, the craters and the rounded inside corner",
      "u": "machine-wire-edm.html"
     },
     {
      "he": "שיקוע: מרווח הניצוץ בשמן, קפיצות השטיפה וגימור באורביט",
      "en": "Sinker EDM: the spark gap in oil, the flushing jumps and the orbiting finish",
      "u": "machine-sinker-edm.html"
     },
     {
      "he": "קידוח בניצוץ: קצה הצינור בתוך הקרביד, עד הפריצה בצד השני",
      "en": "EDM hole drilling: the tip of the tube inside the carbide, up to the breakthrough on the other side",
      "u": "machine-edm-hole-drilling.html"
     },
     {
      "he": "⁦ECM⁩: החלק מתמוסס ליונים, והמרווח מתייצב",
      "en": "ECM: the part dissolves into ions, and the gap settles",
      "u": "machine-ecm.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי בדגמי הייצור התוספתי",
    "en": "A live magnifier in the additive manufacturing models",
    "u": "machines.html",
    "items": [
     {
      "he": "מדפסת מתכת בלייזר: האבקה נמסה לאמבט שחודר לשכבות שמתחת, ובאנרגיה נמוכה נשארות נקבוביות",
      "en": "Laser powder bed: the powder melts into a pool that reaches the layers below, and at low energy pores stay",
      "u": "machine-metal-3d-printer.html"
     },
     {
      "he": "קרן אלקטרונים: חימום מוקדם שמדביק את הגרגירים, ואחריו ההתכה",
      "en": "Electron beam: a preheat that sticks the grains together, and then the melting",
      "u": "machine-ebm-powder-bed.html"
     },
     {
      "he": "⁦Binder Jetting⁩: טיפות מקשר נספגות בין הגרגירים ומתייבשות",
      "en": "Binder jetting: drops of binder soak in between the grains and dry",
      "u": "machine-metal-binder-jetting.html"
     },
     {
      "he": "היברידית ⁦DED⁩: האבקה נושפת לאמבט, ואז הכרסום מחליק את הדופן",
      "en": "Hybrid DED: powder is blown into the pool, and then milling smooths the wall",
      "u": "machine-ded-hybrid.html"
     },
     {
      "he": "קשת וחוט: תפר על תפר, וההמתנה לקירור בין השכבות",
      "en": "Wire and arc: bead on bead, and the wait for cooling between layers",
      "u": "machine-wire-arc-additive.html"
     },
     {
      "he": "⁦FDM⁩: הפסים החמים נדבקים לשכנים, והתמיכה מרוחקת",
      "en": "FDM: the hot roads stick to their neighbours, and the support is spaced apart",
      "u": "machine-fdm-printer.html"
     },
     {
      "he": "⁦SLA⁩: האור מקשה את השרף, ועומק ההקשיה מול עובי השכבה",
      "en": "SLA: light hardens the resin, and the cure depth against the layer thickness",
      "u": "machine-sla-printer.html"
     },
     {
      "he": "⁦SLS⁩: גרגירי הפלסטיק מתאחים, והאבקה מסביב תומכת בחלק",
      "en": "SLS: the plastic grains fuse, and the powder around supports the part",
      "u": "machine-sls-printer.html"
     }
    ]
   },
   {
    "he": "חלון ההגדלה בדגמי המכונות",
    "en": "The magnifier in the machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "כפתור \"חלון הגדלה\" מעל הציור מכבה ומדליק את החלון. הוא דלוק תמיד כשפותחים את הדף",
      "en": "A \"Magnifier\" button above the drawing turns the window off and on. It is always on when the page opens",
      "u": "machine-hvof-spray-cell.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי בדגמי הריתוך",
    "en": "A live magnifier in the welding models",
    "u": "machines.html",
    "items": [
     {
      "he": "ריתוך רובוטי: החוט נמס לאמבט, התפר מתמצק, ורואים את האזור המושפע מחום",
      "en": "Robotic welding: the wire melts into the pool, the seam solidifies, and you see the heat-affected zone",
      "u": "machine-robot-welding.html"
     },
     {
      "he": "ריתוך לייזר: תעלת אדים צרה ועמוקה, או אמבט רחב ורדוד כשהקרן לא ממוקדת",
      "en": "Laser welding: a narrow, deep keyhole, or a wide, shallow pool when the beam is out of focus",
      "u": "machine-laser-welding.html"
     },
     {
      "he": "ריתוך נקודתי: העדשה נמסה בין שני הפחים, גדלה ומתמצקת בלחץ",
      "en": "Spot welding: the nugget melts between the two sheets, grows and solidifies under force",
      "u": "machine-spot-welder.html"
     },
     {
      "he": "⁦FSW⁩: הפין מערבב את המתכת בלי להמיס אותה, והגרעינים מתעדנים",
      "en": "FSW: the pin stirs the metal without melting it, and the grains get finer",
      "u": "machine-friction-stir-welding.html"
     },
     {
      "he": "קרן אלקטרונים: עומק החדירה מול תחתית המפרק",
      "en": "Electron beam: the depth of the weld against the bottom of the joint",
      "u": "machine-electron-beam-welding.html"
     },
     {
      "he": "הלחמה בוואקום: המילוי הנוזלי נמשך למרווח ונקשר למתכת",
      "en": "Vacuum brazing: the liquid filler is drawn into the gap and bonds to the metal",
      "u": "machine-vacuum-brazing-furnace.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי בדגמי טיפולי החום",
    "en": "A live magnifier in the heat treatment models",
    "u": "machines.html",
    "items": [
     {
      "he": "תנור טיפול תרמי: פריט ופרליט הופכים לאוסטניט, למרטנזיט ולמרטנזיט מורפה",
      "en": "Heat treatment furnace: ferrite and pearlite turn to austenite, martensite and tempered martensite",
      "u": "machine-heat-treat-furnace.html"
     },
     {
      "he": "הקשיה באינדוקציה: חתך בדופן הציר, עם השכבה שמתחממת מול הסליל ומתקשה במים",
      "en": "Induction hardening: a section of the shaft wall, with the layer heating at the coil and hardening in the water",
      "u": "machine-induction-hardening.html"
     },
     {
      "he": "תנור ואקום: מבנה פלדת התבנית והגז שמעליה, מוואקום עד זרם החנקן",
      "en": "Vacuum furnace: the structure of the die steel and the gas above it, from vacuum to the nitrogen stream",
      "u": "machine-vacuum-hardening-furnace.html"
     },
     {
      "he": "צמנטציה: הפחמן חודר לשכבה, עם עקומת הפחמן והעומק",
      "en": "Carburizing: carbon goes into the case, with the carbon curve and the depth",
      "u": "machine-pit-carburizing-furnace.html"
     },
     {
      "he": "ניטרידציה בפלזמה: שכבת התרכובת ואזור הדיפוזיה נבנים",
      "en": "Plasma nitriding: the compound layer and the diffusion zone build up",
      "u": "machine-plasma-nitriding-furnace.html"
     },
     {
      "he": "אמבטי מלח: האוסטניט הופך לבייניט",
      "en": "Salt baths: austenite turns to bainite",
      "u": "machine-salt-bath-line.html"
     }
    ]
   },
   {
    "he": "חלון הגדלה חי בדגמי הציפויים",
    "en": "A live magnifier in the coating models",
    "u": "machines.html",
    "items": [
     {
      "he": "אנודייז: הנקבוביות גדלות, נצבעות ונאטמות",
      "en": "Anodizing: the pores grow, take up dye and are sealed",
      "u": "machine-anodizing-line.html"
     },
     {
      "he": "ציפוי גלווני: שכבות הניקל, הכרום והאבץ נבנות מיונים",
      "en": "Electroplating: the nickel, chromium and zinc layers build up from ions",
      "u": "machine-electroplating-line.html"
     },
     {
      "he": "⁦PVD⁩: ניקוי ביוני ארגון ובניית הניטריד בעמודות",
      "en": "PVD: argon ion cleaning and the nitride building up in columns",
      "u": "machine-pvd-coating.html"
     },
     {
      "he": "צביעה באבקה: גרגירים נצמדים, נמסים ומתקשים",
      "en": "Powder coating: grains stick, melt and harden",
      "u": "machine-powder-coating.html"
     },
     {
      "he": "צבע רטוב: הממס יוצא ושני הרכיבים נקשרים",
      "en": "Wet paint: the solvent leaves and the two components link",
      "u": "machine-wet-paint-line.html"
     },
     {
      "he": "ציפוי תמורה: שכבת הג'ל נבנית ומתייבשת",
      "en": "Conversion coating: the gel layer builds up and dries",
      "u": "machine-conversion-coating-line.html"
     },
     {
      "he": "פסיבציה: הברזל החופשי נמס ושכבת המגן נסגרת",
      "en": "Passivation: free iron dissolves and the protective film closes",
      "u": "machine-passivation-line.html"
     },
     {
      "he": "השחרה: גבישי המגנטיט גדלים ומתכסים בחומר איטום",
      "en": "Black oxide: magnetite crystals grow and are covered with sealant",
      "u": "machine-black-oxide-line.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-22",
  "g": [
   {
    "he": "דגמי מכונות אינטראקטיביים חדשים",
    "en": "New interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "מכבש איזוסטטי חם (⁦HIP⁩): ארגון חם בלחץ גבוה סוגר נקבוביות מיציקה ומהדפסה. המכל חתוך, ורואים את הנקבוביות נעלמות. כולל נקבובית פתוחה מול סגורה וחתך של העול",
      "en": "Hot isostatic press (HIP): hot argon at high pressure closes pores from casting and printing. The vessel is cut open and you see the pores disappear, with an open vs closed pore and a section of the yoke",
      "u": "machine-hot-isostatic-press.html"
     },
     {
      "he": "תא ריסוס תרמי HVOF: רובוט מרסס קרביד טונגסטן על מוט הידראולי כתחליף לכרום קשה, עם הגדלה של בניית הציפוי, השוואה בלי ועם אוויר קירור וחתך באקדח",
      "en": "HVOF thermal spray cell: a robot sprays tungsten carbide on a hydraulic rod as a hard chrome replacement, with a magnified view of the coating build-up, cooling air off vs on and a gun section",
      "u": "machine-hvof-spray-cell.html"
     }
    ]
   },
   {
    "he": "ערכים שנבדקו מול מקורות",
    "en": "Values checked against sources",
    "items": [
     {
      "he": "אטמים, תיקון בטיחות: אין גומי שמתאים לגז נוזלי. ⁦Viton⁩ סומן בטעות כמתאים ל-⁦LNG⁩ ולחנקן נוזלי",
      "en": "Seals, safety correction: no rubber suits liquefied gas. A Viton grade was wrongly marked as fit for LNG and liquid nitrogen",
      "u": "seals.html"
     },
     {
      "he": "מחשבונים, תיקון: בכמה מחשבונים הזנה של ⁦0⁩ חושבה כאילו נכתב שם ערך ברירת המחדל. למשל עומס צירי ⁦0⁩ במסב חושב כ-⁦1000 N⁩, ו\"ללא ביקורת\" בתמחור הוסיף ⁦15₪⁩",
      "en": "Calculators, correction: in several calculators an input of 0 was computed as the default value. For example a bearing axial load of 0 became 1000 N, and \"no inspection\" in pricing added ₪15",
      "u": "calc.html"
     },
     {
      "he": "מחשבונים, תיקון: אחוז ה-⁦GR&R⁩ מהסובלנות מחושב עכשיו לפי ⁦6σ⁩, ובלחץ מגע (הרץ) בגליל נוסף אורך המגע. קודם שניהם נתנו תוצאה שגויה",
      "en": "Calculators, correction: GR&R as a percentage of tolerance now uses 6σ, and Hertz contact for a cylinder now takes the contact length. Both gave wrong results before",
      "u": "calc.html"
     },
     {
      "he": "מפענח המסבים נכתב מחדש: מזהה גם מסבים קטנים (⁦608⁩), חביות, חרוטיים וגלילים, וקודי קדח ⁦00–03⁩",
      "en": "The bearing number decoder is rewritten: it now reads small bearings (608), spherical, tapered and cylindrical rollers, and bore codes 00–03",
      "u": "bearings.html"
     },
     {
      "he": "מחשבונים, תיקונים נוספים: התפשטות אינוואר (הייתה גבוהה פי ⁦4⁩), מקדם ⁦Y⁩ של ⁦Lewis⁩ בגלגלי שיניים, חריץ ⁦O-Ring⁩, גבולות הגריז במסבים, ומצבר הידראולי בפריקה מהירה",
      "en": "More calculator corrections: Invar expansion (was 4 times too high), the Lewis Y factor for gears, the O-ring groove, bearing grease limits, and a hydraulic accumulator in fast discharge",
      "u": "calc.html"
     },
     {
      "he": "ברגים ואומים, תיקון: אום מדרגה גבוהה יותר מותרת, ולא אום מדרגה נמוכה יותר. בדף נכתב ההפך",
      "en": "Bolts and nuts, correction: a higher class nut is allowed, a lower class nut is not. The page said the opposite",
      "u": "fasteners.html"
     },
     {
      "he": "מסבים, תיקון: מחשבון מרווח חידוש הגריז נתן מרווח קצר פי ⁦10⁩. מקדמי סוג המסב תוקנו לפי ⁦Noria⁩: ⁦10⁩ לכדורים, ⁦5⁩ לגלילים ו-⁦1⁩ לחרוטיים",
      "en": "Bearings, correction: the regreasing interval calculator gave an interval 10 times too short. The bearing-type factors now follow Noria: 10 for ball, 5 for cylindrical and 1 for tapered",
      "u": "bearings.html"
     },
     {
      "he": "אטמים, תיקון: טבלת חריצי ה-⁦O-Ring⁩ הוחלפה בערכים של ⁦Parker⁩ ושל ⁦ERIKS⁩. העומק היה שגוי בחוטים דקים ובחוט ⁦6.99⁩",
      "en": "Seals, correction: the O-Ring groove table was replaced with Parker and ERIKS values. The depth was wrong for thin cords and for the 6.99 cord",
      "u": "seals.html"
     },
     {
      "he": "תמחור, תיקון: ⁦AWS D1.1⁩ דורש בדיקה חזותית של כל הריתוכים. בדף נכתב בטעות ⁦PT⁩ כמינימום. ליד ⁦8⁩ טבלאות של מחירים וזמנים נוספו נתוני השוואה ממקורות ציבוריים",
      "en": "Pricing, correction: AWS D1.1 requires visual inspection of all welds. The page wrongly gave PT as the minimum. Comparison figures from public sources were added beside 8 price and lead time tables",
      "u": "pricing.html"
     },
     {
      "he": "מקורות: נבדקו כל קישורי המקור באתר, ו-⁦158⁩ קישורים שבורים טופלו: רובם הוחלפו בכתובת חדשה, בעותק שמור או במקור אחר",
      "en": "Sources: every source link on the site was checked, and 158 broken links were handled: most were replaced with a new address, an archived copy or another source"
     },
     {
      "he": "מקורות: ⁦27⁩ קישורים לאתרי העלאת מסמכים הוחלפו במקורות יציבים, כמו ⁦KHK⁩, ⁦DeFelsko⁩, ⁦TWI⁩ ו-⁦Machinery's Handbook⁩",
      "en": "Sources: 27 links to document-upload sites were replaced with stable sources such as KHK, DeFelsko, TWI and Machinery's Handbook"
     },
     {
      "he": "נוזלי קירור: ריכוז אמולסיה לפי סוג העיבוד, והנחיות לפי חומר",
      "en": "Coolants: emulsion concentration by operation, and advice by material",
      "u": "machining.html"
     },
     {
      "he": "ציפויים: טבלת הבחירה המהירה נכתבה מחדש, עם הערה על ⁦RoHS⁩ וכרום שש-ערכי",
      "en": "Coatings: the quick selection table was rewritten, with a note on RoHS and hexavalent chromium",
      "u": "coatings.html"
     },
     {
      "he": "ניתוח עומסים: נוסחאות החתך והקורה וארבע הדוגמאות חושבו מחדש, עם קישורים למקורות",
      "en": "Stress analysis: the section and beam formulas and the four worked examples were recalculated, with links to sources",
      "u": "stress.html"
     },
     {
      "he": "FMEA, תיקון: טבלת ה-⁦Action Priority⁩ הייתה שגויה בכמה שורות והוחלפה. גם ⁦S=9⁩ ו-⁦S=10⁩ תוקנו: עם אזהרה ובלי אזהרה",
      "en": "FMEA, correction: the Action Priority table was wrong in several rows and was replaced. S=9 and S=10 were also corrected: with and without warning",
      "u": "fmea.html"
     },
     {
      "he": "בדיקות לחץ: השוואת מים מול גז נכתבה מחדש, עם גורמי הלחץ לצנרת ולמכלים ועם אזהרות",
      "en": "Pressure tests: the water and gas comparison was rewritten, with pressure factors for piping and vessels and with warnings",
      "u": "pressure.html"
     },
     {
      "he": "מטלורגיה: טבלת גודל הגרגיר לפי ⁦ASTM E112⁩ חושבה מחדש, מ-⁦G 1⁩ עד ⁦G 14⁩",
      "en": "Metallurgy: the ASTM E112 grain size table was recalculated, from G 1 to G 14",
      "u": "metallurgy.html"
     },
     {
      "he": "הברגות: טבלת השוואה חדשה של ⁦11⁩ סוגים לפי תקן, זווית ושימוש",
      "en": "Threads: a new comparison table of 11 types by standard, angle and use",
      "u": "threads.html"
     },
     {
      "he": "ניהול שינויים: שדות כותרת השרטוט ואותיות ה-⁦REV⁩ לפי ⁦ASME Y14.35⁩",
      "en": "Change management: title block fields and REV letters per ASME Y14.35",
      "u": "changes.html"
     },
     {
      "he": "שרשראות גלילים, תיקון: ההספק שהיה רשום ל-⁦ANSI 40–120⁩ היה גבוה פי ⁦1.8–3.5⁩ מהדירוג של היצרנים. הערכים הוחלפו",
      "en": "Roller chains, correction: the power listed for ANSI 40–120 was 1.8 to 3.5 times the manufacturers' rating. The values were replaced",
      "u": "powertrans.html"
     },
     {
      "he": "שגמים: טבלת ⁦DIN 6885⁩ מלאה לצירים ⁦10–75 mm⁩, כולל עומק החריץ בציר וברכזת",
      "en": "Keys: a full DIN 6885 table for 10–75 mm shafts, with keyway depth in the shaft and the hub",
      "u": "powertrans.html"
     },
     {
      "he": "תקנים: טבלאות המקבילות של פלדה, נירוסטה ופלדות כלים נבדקו מול מקורות, וחוזק האלומיניום עודכן",
      "en": "Standards: the equivalents tables for steel, stainless and tool steel were checked against sources, and aluminum strength was updated",
      "u": "standards.html"
     },
     {
      "he": "קורוזיה: ערכי ⁦PREN⁩, שיטות הבדיקה והתקנים נכתבו מחדש עם מקורות",
      "en": "Corrosion: PREN values, test methods and standards were rewritten with sources",
      "u": "corrosion.html"
     },
     {
      "he": "GD&T, תיקון: פרופיל לא שווה מסומן ב-Ⓤ, והסימן Ⓢ הוסר מהטבלאות כי הוא כבר לא בתקן",
      "en": "GD&T, correction: an unequal profile is marked with Ⓤ, and Ⓢ was removed from the tables because it is no longer in the standard",
      "u": "gdt.html"
     },
     {
      "he": "GD&T: טבלאות הסמלים, מסגרת הסובלנות וכלל ⁦3-2-1⁩ נכתבו מחדש עם מקורות",
      "en": "GD&T: the symbol tables, the feature control frame and the 3-2-1 rule were rewritten with sources",
      "u": "gdt.html"
     },
     {
      "he": "סובלנויות: נוספו רווחים ב-⁦⌀50⁩ להתאמות ⁦H8, H9, H11⁩, וכל מחלקות ⁦RC1–RC9⁩ ו-⁦FN1–FN5⁩",
      "en": "Tolerances: clearances at ⌀50 were added for H8, H9 and H11 fits, and all classes RC1–RC9 and FN1–FN5",
      "u": "tol.html"
     },
     {
      "he": "סובלנויות: דרגות ⁦IT⁩ לפי תהליך עודכנו, מיציקה ועד לפינג",
      "en": "Tolerances: IT grades by process were updated, from casting to lapping",
      "u": "tol.html"
     },
     {
      "he": "אטמים: טווחי הטמפרטורה עודכנו לפי ⁦Parker⁩, וטבלת הלחץ המרבי לפי קשיות הוסרה, כי הלחץ תלוי במרווח. נוספו חתכי החוט לפי תקן",
      "en": "Seals: temperature ranges were updated per Parker, and the maximum pressure by hardness table was removed, because pressure depends on clearance. Cross sections by standard were added",
      "u": "seals.html"
     },
     {
      "he": "ברגים: סומן אילו ברגים נושאים פחות עומס בראש. בורג כפתור ובורג שקוע: ⁦80%⁩",
      "en": "Bolts: screws whose head carries less load are now marked. Button head and countersunk: 80%",
      "u": "fasteners.html"
     },
     {
      "he": "חוזק: מקדמי ⁦Kt⁩ חושבו מחדש מנוסחאות ⁦Roark⁩, ונוספו ערכים לחריץ שגם",
      "en": "Strength: Kt factors were recalculated from the Roark equations, and keyseat values were added",
      "u": "stress.html"
     },
     {
      "he": "הידראוליקה: לחצי עבודה, שסתומים, סינון ובחירת שמן לפי טמפרטורה נכתבו מחדש עם מקורות",
      "en": "Hydraulics: working pressures, valves, filtration and oil choice by temperature were rewritten with sources",
      "u": "hydraulics.html"
     },
     {
      "he": "מקדמי בטיחות, תיקון: ברצועות טקסטיל להרמה המקדם הוא ⁦7⁩, בכבל פלדה ⁦5⁩ ובשרשרת ⁦4⁩. קודם היה כתוב טווח אחד של ⁦4–6⁩",
      "en": "Safety factors, correction: for textile lifting slings the factor is 7, for wire rope 5 and for chain 4. Before, one range of 4–6 was given",
      "u": "stress.html"
     },
     {
      "he": "קריסה: לכל תנאי קצה נוסף מקדם ⁦K⁩ מומלץ לתכן, כי אין ריתום מושלם. המחשבון מזהיר עכשיו מתחת ליחס תמירות ⁦126⁩",
      "en": "Buckling: a recommended design K factor was added for each end condition, because no end is perfectly fixed. The calculator now warns below a slenderness ratio of 126",
      "u": "stress.html"
     },
     {
      "he": "עייפות: מקדמי ⁦Marin⁩ נבדקו מול מקורות. תוקן מה שנכתב על טיטניום: יש לו גבול עייפות, אבל הוא לא מובטח במספר מחזורים גבוה מאוד",
      "en": "Fatigue: the Marin factors were checked against sources. The text on titanium was corrected: it has a fatigue limit, but it is not guaranteed at very high cycle counts",
      "u": "stress.html"
     },
     {
      "he": "מחברים: טבלאות השייבות, הפינים והניטים נכתבו מחדש עם מקורות. תוקנו דרגות הקשיות של השייבות, קשיות פין הכיוון, ו-⁦E-Clip⁩ שכן דורשת חריץ",
      "en": "Fasteners: the washer, pin and rivet tables were rewritten with sources. The washer hardness classes, the dowel pin hardness and the E-clip, which does need a groove, were corrected",
      "u": "fasteners.html"
     },
     {
      "he": "הידראוליקה, בטיחות: אקומולטור ממלאים בחנקן בלבד. חמצן או אוויר עלולים לגרום לשרפה או לפיצוץ, והוא נשאר בלחץ גם כשהמשאבה כבויה",
      "en": "Hydraulics, safety: fill an accumulator with nitrogen only. Oxygen or air can cause fire or explosion, and it stays under pressure even with the pump off",
      "u": "hydraulics.html"
     },
     {
      "he": "הידראוליקה ופנאומטיקה: ⁦8⁩ כרטיסים נכתבו מחדש. יעדי הניקיון לשסתומים פרופורציונליים תוקנו, והתקן לאקומולטורים הוא ⁦EN 14359⁩",
      "en": "Hydraulics and pneumatics: 8 cards were rewritten. The cleanliness targets for proportional valves were corrected, and the accumulator standard is EN 14359",
      "u": "hydraulics.html"
     },
     {
      "he": "קפיצים: ⁦11⁩ כרטיסים נכתבו מחדש. תוקנו נוסחת התדר העצמי, תנאי הקריסה הצידית, מספר הכריכות הפעילות ושינוי הקוטר בקפיץ פיתול",
      "en": "Springs: 11 cards were rewritten. The natural frequency formula, the buckling condition, the active coil count and the diameter change of a torsion spring were corrected",
      "u": "springs.html"
     },
     {
      "he": "GD&T, תיקון: ⁦Rule #1⁩ תקף ב-⁦ASME⁩ בלבד. ב-⁦ISO⁩ ברירת המחדל היא עקרון העצמאות, ומבקשים מעטפת עם ⁦Ⓔ⁩",
      "en": "GD&T, correction: Rule #1 applies in ASME only. In ISO the default is independency, and the envelope is requested with Ⓔ",
      "u": "gdt.html"
     },
     {
      "he": "נכתבו מחדש גם צבע נגד אש, מתקן ואקום, ⁦Binder Jetting⁩, ⁦RSS⁩ וחישוב כיסוי של צבע",
      "en": "Also rewritten: intumescent paint, vacuum fixture, binder jetting, RSS and paint coverage calculation"
     },
     {
      "he": "בדיקת לחץ, תיקון בטיחות: המתכת צריכה להיות לפחות ⁦17°C⁩ מעל ⁦MDMT⁩, ולא ⁦5°C⁩. גם נוזל לא מבטל את הסכנה, כי אוויר לכוד אוגר אנרגיה",
      "en": "Pressure testing, safety correction: the metal should be at least 17°C above MDMT, not 5°C. Liquid does not remove the danger either, because trapped air stores energy",
      "u": "pressure.html"
     },
     {
      "he": "בדיקות לחץ, דליפה וואקום: ⁦16⁩ כרטיסים נכתבו מחדש ונבדקו. בין התיקונים: מקדם התכן בפיצוץ, הסף לניתוח עייפות, וקצב הקירור בקו קריוגני",
      "en": "Pressure, leak and vacuum testing: 16 cards were rewritten and checked. Among the corrections: the burst design margin, the fatigue analysis limit and the cooldown rate of a cryogenic line",
      "u": "pressure.html"
     },
     {
      "he": "טיב שטח: ⁦8⁩ כרטיסים נכתבו מחדש. תוקנו מיקומי האותיות ⁦a⁩ עד ⁦e⁩ בסימן שבשרטוט ועובי השכבה הלבנה",
      "en": "Surface finish: 8 cards were rewritten. The positions of letters a to e in the drawing symbol and the white layer thickness were corrected",
      "u": "surface.html"
     },
     {
      "he": "ביקורת איכות: ⁦9⁩ כרטיסים נכתבו מחדש, בהם ברינל, תרשימי בקרה ובדיקת הסכמה בין בודקים",
      "en": "Quality inspection: 9 cards were rewritten, among them Brinell, control charts and attribute agreement",
      "u": "inspection.html"
     },
     {
      "he": "טבעת גיבוי, תיקון בטיחות: הכרטיס אמר להרכיב אותה בצד הלחץ. המקום הנכון הוא צד הלחץ הנמוך, מול המרווח",
      "en": "Backup ring, safety correction: the card said to fit it on the pressure side. The right place is the low-pressure side, facing the gap",
      "u": "seals.html"
     },
     {
      "he": "אטמים: ⁦12⁩ כרטיסים נכתבו מחדש ונבדקו. בין התיקונים: קוד הצבעים של אטם ספירלי, הגבולות של ⁦U-cup⁩ ואטם ⁦PTFE⁩, ודליפה מותרת באטם מכני",
      "en": "Seals: 12 cards were rewritten and checked. Among the corrections: spiral wound gasket colors, the limits of U-cup and PTFE seals, and the leakage allowed in a mechanical seal",
      "u": "seals.html"
     },
     {
      "he": "קשיחי הברגה: ⁦18⁩ כרטיסים נכתבו מחדש. בין התיקונים: ⁦Time-Sert⁩ צריך מברז מיוחד, ⁦NASM33537⁩ ו-⁦NAS1130⁩ הם תקנים לקשיח סליל, ו-⁦SS⁩ של ⁦PEM⁩ הוא פלדה ולא נירוסטה",
      "en": "Threaded inserts: 18 cards were rewritten. Among the corrections: Time-Sert needs a special tap, NASM33537 and NAS1130 are coil insert standards, and SS from PEM is steel, not stainless",
      "u": "inserts.html"
     },
     {
      "he": "מקורות שלא נפתחים: כל הקישורים ל-⁦Scribd⁩ הוסרו מהאתר, ובמקומם יש מקורות פתוחים של גופי תקינה, יצרנים, אוניברסיטאות ואתרי מקצוע",
      "en": "Sources that do not open: every Scribd link was removed from the site and replaced with open sources from standards bodies, makers, universities and trade sites",
      "u": "coatings.html"
     },
     {
      "he": "דרגת דיוק לגלגל שיניים לפי מהירות, וערכי ⁦n⁩ במשוואת טיילור לחיי כלי: עודכנו לפי מקורות פתוחים",
      "en": "Gear accuracy grade by speed, and the n values in the Taylor tool life equation: updated to match open sources",
      "u": "gears.html"
     },
     {
      "he": "תקני ציפוי ומחברים, תיקון בטיחות: ⁦DEF STAN 03-2⁩ ו-⁦03-5⁩, ⁦MS21250⁩, ⁦AMS 2460⁩ ו-⁦AMS 5662⁩ הופיעו עם תיאור שגוי, והזמנה לפיהם הייתה נותנת מוצר אחר. תוקן גם זמן ההתחלה של אפיית מימן",
      "en": "Coating and fastener standards, safety correction: DEF STAN 03-2 and 03-5, MS21250, AMS 2460 and AMS 5662 had wrong descriptions, and ordering by them would have given a different product. The start time for a hydrogen bake was corrected too",
      "u": "standards.html"
     },
     {
      "he": "⁦ISO 2768:2026⁩: המהדורה החדשה לסבולות כלליות נוספה לדף התקנים, עם מה שהיא מחליפה ומה בוטל",
      "en": "ISO 2768:2026: the new edition for general tolerances was added to the standards page, with what it replaces and what was withdrawn",
      "u": "standards.html"
     },
     {
      "he": "מסבים: ⁦23⁩ כרטיסים נכתבו מחדש ונבדקו. בין התיקונים: קידוד מסב זוויתי וחרוטי, גבולות מהירות לגריז (גם במחשבון) וטמפרטורות גריז",
      "en": "Bearings: 23 cards were rewritten and checked. Among the corrections: angular contact and tapered bearing codes, grease speed limits (also in the calculator) and grease temperatures",
      "u": "bearings.html"
     },
     {
      "he": "חוזק שן, תיקון בטיחות: בכרטיס של נוסחת לואיס המקדם הדינמי ⁦Kv⁩ חילק במקום להכפיל, והמאמץ יצא נמוך מדי. תוקנה גם נוסחת ⁦AGMA⁩. המחשבון חישב נכון, וקיבל ערכי ⁦Kv⁩ לפי שיטת הייצור והמהירות",
      "en": "Tooth strength, safety correction: on the Lewis card the dynamic factor Kv divided instead of multiplying, so the stress came out too low. The AGMA formula was corrected too. The calculator was already right, and now has Kv values by manufacturing method and speed",
      "u": "gears.html"
     },
     {
      "he": "גלגלי שיניים: ⁦37⁩ כרטיסים נכתבו מחדש ונבדקו. בין התיקונים: קשיות ⁦4340⁩ אחרי ניטרוד, החופש בין השיניים, ברונזה לגלגל תולעת ושני סולמות הדיוק של ⁦AGMA⁩",
      "en": "Gears: 37 cards were rewritten and checked. Among the corrections: 4340 hardness after nitriding, backlash, worm wheel bronze and the two AGMA accuracy scales",
      "u": "gears.html"
     },
     {
      "he": "הברגות: ⁦31⁩ כרטיסים נכתבו מחדש ונבדקו. בין התיקונים: דיוק בורג כדורים ⁦C3⁩ ו-⁦C5⁩, קידוח למברז מעצב, ואזהרה על מומנט עם ⁦Anti-Seize⁩",
      "en": "Threads: 31 cards were rewritten and checked. Among the corrections: C3 and C5 ball screw accuracy, the drill for a forming tap, and a warning about torque with anti-seize",
      "u": "threads.html"
     },
     {
      "he": "ריתוך ⁦4140⁩ ו-⁦4340⁩, תיקון בטיחות: הן לא קלות לריתוך, וצריך חימום מוקדם גבוה יותר ממה שהופיע. נוספו גם ערכי החימום של ⁦AWS D1.1⁩ לפי עובי",
      "en": "Welding 4140 and 4340, safety correction: they are not easy to weld and need a higher preheat than was listed. The AWS D1.1 preheat values by thickness were also added",
      "u": "welding.html"
     },
     {
      "he": "טיפול חום אחרי ריתוך ⁦P11⁩, ⁦P22⁩ ו-⁦P91⁩: לכל פלדה טווח משלה, במקום טווח אחד גבוה מדי. תוקן גם הייבוש החוזר של ⁦E7018⁩",
      "en": "Post-weld heat treatment of P11, P22 and P91: each steel has its own range instead of one that was too high. E7018 redrying was corrected too",
      "u": "welding.html"
     },
     {
      "he": "כל ⁦30⁩ כרטיסי הריתוך נכתבו מחדש ונבדקו: תהליכים, חומרי מילוי, הכנת קצה, פגמים והסמכה",
      "en": "All 30 welding cards were rewritten and checked: processes, fillers, edge preparation, defects and qualification",
      "u": "welding.html"
     },
     {
      "he": "טיפולי חום באלומיניום, תיקון חשוב: זמן המעבר מהתנור למים הוא ⁦5–15⁩ שניות לפי העובי, ולא 30, והמים לא מעל ⁦38°C⁩",
      "en": "Aluminum heat treatment, important correction: the transfer from furnace to water is 5–15 seconds by thickness, not 30, and the water is not above 38°C",
      "u": "heat.html"
     },
     {
      "he": "ייצוב נירוסטה ⁦321⁩ ו-⁦347⁩: הטמפרטורה תוקנה לכ-⁦871°C⁩. הטווח הקודם היה בתוך האזור שפוגע בעמידות הקורוזיה",
      "en": "Stabilizing 321 and 347 stainless: the temperature was corrected to about 871°C. The previous range was inside the zone that harms corrosion resistance",
      "u": "heat.html"
     },
     {
      "he": "כל ⁦32⁩ כרטיסי טיפולי החום נבדקו מול מקורות: ריכוך, הקשיה, הרפיה, הקשיית שטח, הזדקנות והפגת מאמצים",
      "en": "All 32 heat treatment cards were checked against sources: annealing, hardening, tempering, case hardening, aging and stress relief",
      "u": "heat.html"
     },
     {
      "he": "קפיצים, תיקון בטיחות: המאמצים המרביים שהופיעו לחוטי קפיץ היו גבוהים מדי. במקומם מופיע המאמץ המותר ביחס לחוזק החוט בקוטר שלו, והמחשבון מפנה להשוואה הזאת",
      "en": "Springs, safety correction: the maximum stresses listed for spring wire were too high. They were replaced by the allowable stress relative to the wire strength at its diameter, and the calculator points to that comparison",
      "u": "springs.html"
     },
     {
      "he": "מסבים: תוקנו דרישות החספוס והעגוליות למושב, הגבולות של ⁦aISO⁩, והטמפרטורות של מסבי נירוסטה וקרמיקה, לפי היצרנים",
      "en": "Bearings: seat roughness and roundness, the aISO limits, and the temperatures of stainless and ceramic bearings were corrected per the makers",
      "u": "bearings.html"
     },
     {
      "he": "גלגלי שיניים: בחירת צמיגות השמן לפי ⁦AGMA 9005⁩. מאמצים מותרים, יחסים ויעילויות בלי מקור הוסרו",
      "en": "Gears: oil viscosity selection per AGMA 9005. Allowable stresses, ratios and efficiencies without a source were removed",
      "u": "gears.html"
     },
     {
      "he": "אטמי אוגנים, תמחור, קריוגניקה, ציפויי כלים ועוד: ערכים בלי מקור הוסרו או הוחלפו בערכים ממקור",
      "en": "Flange gaskets, pricing, cryogenics, tool coatings and more: values without a source were removed or replaced with sourced ones",
      "u": "seals.html"
     },
     {
      "he": "גזים, תיקון בטיחות: צבעי הגלילים בטבלה היו שגויים. בישראל חמצן הוא גוף ירוק עם כתף לבנה, ולא כחול. מזהים גז תמיד לפי התווית",
      "en": "Gases, safety correction: the cylinder colors in the table were wrong. In Israel oxygen is a green body with a white shoulder, not blue. Always identify a gas by its label",
      "u": "chem.html"
     },
     {
      "he": "תאימות כימית, תיקון בטיחות: אצטון פוגע ב-⁦Viton⁩ וב-⁦NBR⁩, וחומצת מלח פוגעת ב-⁦SS 316⁩. בטבלה הופיע רק סימן אזהרה",
      "en": "Chemical compatibility, safety correction: acetone attacks Viton and NBR, and hydrochloric acid attacks SS 316. The table showed only a caution mark",
      "u": "chem.html"
     },
     {
      "he": "מחשבון עובי הציפוי (פאראדיי) הציג עובי גדול פי ⁦100⁩ מהנכון, ותוקן. גם מחשבון ⁦Loctite⁩ עודכן לפי מדריכי היצרן",
      "en": "The plating thickness (Faraday) calculator showed a thickness 100 times too large and was corrected. The Loctite calculator was also updated per the maker's guides",
      "u": "chem.html"
     },
     {
      "he": "כימיה הנדסית: הדף נבדק מול מקורות. נוספו אזהרות על ⁦HF⁩, ניטל, ציאניד וממסים דליקים, וערכים בלי מקור הוסרו",
      "en": "Engineering chemistry: the page was checked against sources. Warnings on HF, nital, cyanide and flammable solvents were added, and values without a source were removed",
      "u": "chem.html"
     },
     {
      "he": "חיי עייפות, תיקון בטיחות: סימני עיבוד בניצב לעומס מקצרים את חיי החלק, ולכן מכוונים אותם במקביל לעומס. בדף נכתב ההפך",
      "en": "Fatigue life, safety correction: machining marks across the load shorten part life, so run them parallel to the load. The page said the opposite",
      "u": "inspection.html"
     },
     {
      "he": "מחשבון ⁦AQL⁩ תוקן בשני הדפים: מספרי הקבלה היו גבוהים מדי. למנה של ⁦500⁩ ב-⁦AQL 1.0⁩ בודקים ⁦50⁩ ומקבלים עד פגום אחד, ולא חמישה. מי שהשתמש בתוצאה הישנה צריך לבדוק שוב",
      "en": "The AQL calculator was corrected on both pages: acceptance numbers were too high. For a lot of 500 at AQL 1.0 you check 50 and accept up to one defective, not five. Recheck any plan based on the old result",
      "u": "inspection.html"
     },
     {
      "he": "בדיקה ואיכות: הדף נבדק מול מקורות. עודכנו ⁦ISO 9001:2026⁩, ⁦IA9100:2026⁩, ⁦AS9102 Rev C⁩ ומספרי ⁦Nadcap⁩, ותוקנו טבלת הקשיות ובחירת ה-⁦cutoff⁩. ערכים בלי מקור הוסרו",
      "en": "Inspection and quality: the page was checked against sources. ISO 9001:2026, IA9100:2026, AS9102 Rev C and the Nadcap numbers were updated, and the hardness table and cutoff selection were corrected. Values without a source were removed",
      "u": "inspection.html"
     },
     {
      "he": "תכן לייצור, תיקון בטיחות: הרפיית מאמצים ברעידות (⁦VSR⁩) אינה תחליף ל-⁦PWHT⁩ שהתקן דורש, למשל במכלי לחץ. בדף נכתב שזו חלופה",
      "en": "Design for manufacturing, safety correction: vibratory stress relief (VSR) does not replace PWHT required by a code, for example in pressure vessels. The page called it an alternative",
      "u": "dfm.html"
     },
     {
      "he": "תכן לייצור: כל הלשוניות נכתבו מחדש עם מקורות. תוקנו רדיוס הכיפוף של ⁦6061-T6⁩ (לפחות ⁦6t⁩), סוגי החריצים ב-⁦DIN 509⁩ וגודל ריתוך פילה. נוספה טבלה: כמה סובלנות מיקום צריך בורג. מחירים ומקדמי עלות בלי מקור הוסרו",
      "en": "Design for manufacturing: all tabs rewritten with sources. The bend radius of 6061-T6 (at least 6t), the DIN 509 groove types and the fillet weld size were corrected. New table: how much position tolerance a bolt needs. Prices and cost factors without a source were removed",
      "u": "dfm.html"
     },
     {
      "he": "עיבוד שבבי בטכנולוגיות ייצור: חריטה, כרסום, קידוח, השחזה, כלים, ⁦G-code⁩, אחיזה, קירור ומדידה נכתבו מחדש עם מקורות. נוספה אזהרה להגביל סל\"ד ב-⁦G50⁩ לפני ⁦G96⁩, ותוקנו נוסחת ההספק בכרסום ודוגמת חיי הכלי",
      "en": "Machining in manufacturing technologies: turning, milling, drilling, grinding, tools, G-code, workholding, coolant and measurement rewritten with sources. A warning to limit rpm with G50 before G96 was added, and the milling power formula and the tool life example were corrected",
      "u": "mfgtech.html"
     },
     {
      "he": "ניטים, תיקון בטיחות: מרחק מהקצה הוא לפחות ⁦2D⁩, ולפחות ⁦2.5D⁩ בראש שקוע (היה כתוב ⁦1.5D⁩)",
      "en": "Rivets, safety correction: edge distance is at least 2D, and at least 2.5D for countersunk heads (the page said 1.5D)",
      "u": "mfgtech.html"
     },
     {
      "he": "טכנולוגיות ייצור: השחזה, ארוזיה, מתקני אחיזה, הדפסה, הזרקת פלסטיק, כבישה ועבודת יד נכתבו מחדש עם מקורות. תוקנו תקני ההדפסה, נוסחת כוח הסגירה ונוסחת ה-Snap-fit",
      "en": "Manufacturing technologies: grinding, EDM, fixtures, printing, plastic injection, pressing and bench work rewritten with sources. Printing standards, the clamp force formula and the snap-fit formula were corrected",
      "u": "mfgtech.html"
     },
     {
      "he": "טכנולוגיות ייצור: חיתוך פחים, כיפוף, ניקוב, יציקה, חישול וגלגול נכתבו מחדש עם מקורות, וכל לשונית מציגה עכשיו את התהליך שלה",
      "en": "Manufacturing technologies: sheet cutting, bending, punching, casting, forging and rolling rewritten with sources, and each tab now shows its own process",
      "u": "mfgtech.html"
     },
     {
      "he": "ציפויים, תיקון בטיחות: קדמיום אסור על טיטניום ובמגע איתו, ואחרי קדמיום, ⁦Zn-Ni⁩ וניקל כימי אופים פלדה חזקה נגד פריכות מימן",
      "en": "Coatings, safety correction: cadmium is forbidden on titanium and in contact with it, and high-strength steel is baked after cadmium, Zn-Ni and electroless nickel against hydrogen embrittlement",
      "u": "coatings.html"
     },
     {
      "he": "ציפויים: הכרטיסים והטבלאות נכתבו מחדש: עובי, קשיות, טמפרטורה וחיכוך, עם קישור למקור",
      "en": "Coatings: cards and tables rewritten: thickness, hardness, temperature and friction, with source links",
      "u": "coatings.html"
     },
     {
      "he": "כרטיסי החומרים: מהירויות חיתוך מעודכנות, ומהירויות בלי מקור הוסרו",
      "en": "Material cards: updated cutting speeds, and speeds with no source removed",
      "u": "materials.html"
     },
     {
      "he": "עיבוד שבבי: מהירויות חיתוך, הזנות לשן ולסיבוב ונוסחת דילול השבב",
      "en": "Machining: cutting speeds, feeds per tooth and per revolution, and the chip thinning formula",
      "u": "machining.html"
     },
     {
      "he": "טיב פני שטח: חספוס לפי תהליך, חספוס תיאורטי בחריטה ובכרסום כדורי, וחספוס נדרש לפי שימוש",
      "en": "Surface finish: roughness by process, theoretical roughness in turning and ball milling, and required roughness by application",
      "u": "surface.html"
     },
     {
      "he": "הברגות: קדחי הברגה",
      "en": "Threads: tap drills",
      "u": "threads.html"
     },
     {
      "he": "סובלנויות: טבלאות הסבולות",
      "en": "Tolerances: the tolerance tables",
      "u": "tol.html"
     },
     {
      "he": "מחברים: מומנטי הידוק ומקדמי החיכוך בהידוק",
      "en": "Fasteners: tightening torques and nut factors",
      "u": "fasteners.html"
     },
     {
      "he": "קפיצים, מסבים וקשיחים: מקורות לכרטיסים, ותיקון קדחים לקשיחים",
      "en": "Springs, bearings and inserts: sources for the cards, and corrected drill sizes for inserts",
      "u": "inserts.html"
     },
     {
      "he": "טכנולוגיות ייצור ותכן לייצור: מקורות לכרטיסים, וטבלאות חריטה וכרסום מעודכנות",
      "en": "Manufacturing technologies and DFM: sources for the cards, and updated turning and milling tables",
      "u": "mfgtech.html"
     },
     {
      "he": "כימיה: מקורות לכרטיסים, ותיקונים בפסיבציה, בחומרי נגד היתפסות ובצבעי סרט ⁦PTFE⁩",
      "en": "Chemistry: sources for the cards, and corrections to passivation, anti-seize and PTFE tape colors",
      "u": "chem.html"
     },
     {
      "he": "מחשבונים: ברירות מחדל וערכים מתוקנים במומנט, בקדחי הברגה ובמהירות חיתוך",
      "en": "Calculators: corrected defaults and values for torque, tap drills and cutting speed",
      "u": "calc.html"
     },
     {
      "he": "תמחור: מחירים שאין להם מקור ציבורי מסומנים כהערכה",
      "en": "Pricing: prices with no public source are marked as estimates",
      "u": "pricing.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-21",
  "g": [
   {
    "he": "עדכונים באתר",
    "en": "Site updates",
    "items": [
     {
      "he": "אטמים: מחשבון טבעת ⁦O⁩ בודק את הלחיצה לפי סוג ההתקנה: סטטי, פנים, תנועה צירית או סיבוב",
      "en": "Seals: the O-ring calculator checks the squeeze by installation type: static, face, axial motion or rotary",
      "u": "calc.html"
     },
     {
      "he": "בדיקה ואיכות: מקורות לכרטיסים, ותיקונים בבלוקי כיול, במשטח גרניט ובטבלת הדגימה ⁦ISO 2859-1⁩",
      "en": "Inspection and quality: sources for the cards, and corrections to gauge blocks, the granite surface plate and the ISO 2859-1 sampling table",
      "u": "inspection.html"
     },
     {
      "he": "בכל דפי דגמי המכונות: חיפוש חכם, כפתור נושאים וכפתור נגישות בסרגל העליון",
      "en": "On every machine model page: smart search, topics menu and accessibility button in the top bar",
      "u": "machines.html"
     },
     {
      "he": "בחיפוש: מי שמקליד שם של נושא (למשל מסב) מקבל קודם את עמוד הנושא, והכתובת של החיפוש החכם מתעדכנת כדי שאפשר יהיה לשתף או לחזור אחורה",
      "en": "Search: typing a topic name (for example bearing) shows its topic page first, and the smart search address updates so a search can be shared or undone with Back",
      "u": "explore.html"
     },
     {
      "he": "בדף דגמי המכונות: סרגל עליון כמו בשאר האתר, עם חיפוש, כפתור נושאים, מצב יום/לילה ונגישות",
      "en": "Machine models page: the same top bar as the rest of the site, with search, topics, day/night mode and accessibility",
      "u": "machines.html"
     },
     {
      "he": "מחשבון True Position בלשונית המיקום בדף ה-GD&T: חור או פין, MMC, LMC או בלי סימן, עם בונוס, סבולת מותרת, מיקום בפועל ומצב וירטואלי",
      "en": "A True Position calculator in the position tab of the GD&T page: hole or pin, MMC, LMC or no modifier, with bonus, allowed tolerance, actual position and virtual condition",
      "u": "gdt.html"
     },
     {
      "he": "ב-GD&T: גרף של סבולת מיקום ללא תלות בגודל (⁦RFS⁩) מול ⁦MMC⁩, וסובלנות חד-צדדית ודו-צדדית על ציר אחד",
      "en": "In GD&T: a graph of position tolerance regardless of feature size (RFS) against MMC, and unilateral and bilateral tolerances on one scale",
      "u": "gdt.html"
     },
     {
      "he": "תעופה בדף התקנים, בלשונית הביטחוני: מחבר ⁦Hi-Lok⁩ לפני ואחרי שבירת המשושה, ניט עיוור ⁦CherryMAX⁩ בשלושה שלבים, ורצועת אלמן עם מד ועקומת רוויה",
      "en": "Aerospace on the standards page, defence tab: the Hi-Lok fastener before and after the hex shears, the CherryMAX blind rivet in three stages, and the Almen strip with its gauge and saturation curve",
      "u": "standards.html"
     },
     {
      "he": "ניהול שרטוטים בדף השינויים: עץ שרטוטים עם תתי-מכלולים ורשימת חלקים, ושרטוט טבלאי של משפחת פינים עם טבלת מק\"טים",
      "en": "Drawing management on the changes page: a drawing tree with sub-assemblies and a parts list, and a tabulated drawing of a pin family with its part number table",
      "u": "changes.html"
     },
     {
      "he": "רכיבים אלקטרומכניים: רצועת שיניים ומצמדי צירים בדף ההעברות, בורג כדורים ובורג הובלה, מסילה ליניארית ומקודד סיבובי בלשונית ה-⁦CNC⁩, וחיישן ⁦LVDT⁩ בשרטוטי המדידה",
      "en": "Electromechanical parts: timing belt and shaft couplings on the power transmission page, ball and lead screws, linear guide and rotary encoder in the CNC tab, and the LVDT in the measurement drawings",
      "u": "powertrans.html"
     },
     {
      "he": "כלי חיתוך בלשונית הגאומטריה והכלים: מקדח לולייני, מרחיב, סוגי כרסומי קצה, אינסרט ⁦Wiper⁩, מוט חריטה פנימית, קונוס ⁦BT⁩ מול ⁦HSK⁩ ומשוואת טיילור עם מחשבון חיי כלי",
      "en": "Cutting tools in the geometry and tools tab: twist drill, reamer, end mill types, wiper insert, boring bar, BT against HSK tapers and the Taylor equation with a tool life calculator",
      "u": "machining.html"
     },
     {
      "he": "קריוגניקה וואקום בדף הלחץ: מבנה גבישי ומעבר משיך-שביר, בידוד רב-שכבתי, שסתום עם מכסה מוארך, חיבורי ⁦KF⁩ ו-⁦CF⁩ ומשאבת ואקום, עם מחשבון כיווץ תרמי בקור",
      "en": "Cryogenics and vacuum on the pressure page: crystal structure and the ductile-brittle transition, multi-layer insulation, the extended bonnet valve, KF and CF fittings and a vacuum pump, with a cryogenic contraction calculator",
      "u": "pressure.html"
     },
     {
      "he": "טיב פני שטח: שרטוטים חדשים בלשונית השרטוטים: אורך סינון ⁦λc⁩ ואורך מדידה, ⁦Rq⁩ ו-⁦Rt⁩, אסימטריה ויחס חומר (עקומת אבוט), שטח מגע אמיתי, כוויית השחזה וסוגי גרדים",
      "en": "Surface texture: new drawings in the drawings tab: cutoff λc and evaluation length, Rq and Rt, skewness and material ratio (Abbott curve), real contact area, grinding burn and burr types",
      "u": "surface.html"
     },
     {
      "he": "סובלנויות והתאמות: שיטת בסיס-ציר מול בסיס-חור, התאמה ⁦H7/f6⁩, מאפיין גודל וגודל בפועל, עקרון העצמאות מול המעטפת והתאמת כיווץ, עם ארבע דוגמאות פתורות: ⁦H7/f6⁩, דרגת ⁦IT⁩ מהנוסחה, ⁦ISO 2768⁩ וטמפרטורת חימום",
      "en": "Tolerances and fits: shaft basis vs hole basis, the H7/f6 fit, feature of size and actual size, independence vs envelope, and shrink fits, with four worked examples: H7/f6, an IT grade from the formula, ISO 2768 and heating temperature",
      "u": "tol.html"
     },
     {
      "he": "צנרת בדף ההידראוליקה: צינור מול צנרת וסקדיול, אוגן ואטם, ריתוך שקע מול ריתוך קצה, חיבורי צינורות, דיאגרמת ⁦P&ID⁩, מלכודת קיטור ומכת מים, עם שתי דוגמאות פתורות",
      "en": "Piping on the hydraulics page: tube vs pipe and schedule, flange and gasket, socket vs butt weld, tube fittings, a P&ID, a steam trap and water hammer, with two worked examples",
      "u": "hydraulics.html"
     },
     {
      "he": "יציקה וייצור תוספתי: שרטוטים חדשים בדף טכנולוגיות הייצור: ארבע שיטות יציקה, תוספת התכווצות (עם מחשבון מידת דגם), נקבוביות ביציקה, היתוך לייזר במיטת אבקה, זווית תלייה ותמיכות, מבנה סריג, כבישה איזוסטטית חמה וחספוס של חלקים מודפסים",
      "en": "Casting and additive manufacturing: new drawings on the manufacturing page: four casting methods, shrinkage allowance (with a pattern size calculator), casting porosity, laser powder bed fusion, overhang angle and supports, lattice structures, hot isostatic pressing and as-built roughness",
      "u": "mfgtech.html"
     },
     {
      "he": "תהליכי ייצור: שרטוטים חדשים בלשונית השרטוטים: חישול חם, קר ומדויק, זרימת גרגר, גלגול טבעות, הידרופורמינג, מטלורגיית אבקה, כרסום כימי, אלקטרופורמינג, והסרת גרדים ושפות בהקפאה",
      "en": "Manufacturing processes: new drawings in the drawings tab: hot, cold and precision forging, grain flow, ring rolling, hydroforming, powder metallurgy, chemical milling, electroforming, and deburring and cryogenic deflashing",
      "u": "mfgtech.html"
     },
     {
      "he": "תמחיר: בלשונית נוסחאות ומדדים נוספו שרטוטים של עקומת למידה, מבנה הצעת מחיר, מדרגות מחיר לכמות וייצור עצמי או רכש, ומחשבונים לעקומת למידה, הצעת מחיר, מחירון לפי כמויות, הפחתת עלות כלים, תעריף שעת מכונה, תקורה, שיעור פסולת, ייצור או רכש ומשקל חומר גלם",
      "en": "Costing: the formulas tab now has drawings of the learning curve, quote breakdown, price breaks and make or buy, and calculators for the learning curve, a quote, a price list by quantity, tooling amortization, machine hour rate, overhead, scrap rate, make or buy and raw material weight",
      "u": "pricing.html"
     },
     {
      "he": "הברגות: שרטוטים חדשים בלשונית השרטוטים: הברגה פנימית וחיצונית, גסה ועדינה, NPT, הברגה עגולה, חריץ סיום, אורך השקעה, אחוז עומק חוט, גלם לגלגול, מדי עובר ולא-עובר, מד צעדים, בורג דו-צדדי ומחזור הברגה במחרטה, עם מחשבונים לאחוז עומק חוט, לגלם לגלגול ולאורך השקעה",
      "en": "Threads: new drawings in the drawings tab: internal and external thread, coarse and fine, NPT, round thread, undercut, engagement length, percentage of thread, rolling blank, go and no-go gauges, pitch gauge, stud and the lathe threading cycle, with calculators for percentage of thread, rolling blank and engagement length",
      "u": "threads.html"
     },
     {
      "he": "תכן לייצור (DFM): לשונית שרטוטים ודוגמאות חדשה: כללי תכן לעיבוד CNC, פינה פנימית והקלת פינה, מאפיין חתור, זווית שחרור, קרוב לצורה סופית, תוספת עיבוד ליציקה, שיפוע או רדיוס בקצוות, מניעת טעויות, מרווחים להרכבה ומקדם K בכיפוף פח, עם מחשבונים ליחס חומר גלם לחלק, לגודל יציקה ולאורך פריסה של פח",
      "en": "Design for manufacture (DFM): a new drawings and examples tab: CNC design rules, inside corners and corner relief, undercuts, draft angle, near net shape, machining allowance on castings, chamfer or fillet on edges, mistake-proofing, assembly clearance and the K-factor in sheet bending, with calculators for buy-to-fly ratio, raw casting size and sheet flat length",
      "u": "dfm.html"
     },
     {
      "he": "GD&T: שרטוטים חדשים בלשונית השרטוטים: מידה בסיסית וסמל מאפיין ייחוס, מדמה Datum, גבול חומר מרבי והזזת Datum, מסגרת בקרה מורכבת, דרישה בו-זמנית, הסימונים מסביב, \"בין\", CF, CZ ו-UF, ומצב חופשי, מצב מרוסן ומישור משיק, עם מחשבון הזזת Datum",
      "en": "GD&T: new drawings in the drawings tab: basic dimension and datum feature symbol, datum feature simulator, maximum material boundary and datum shift, the composite feature control frame, simultaneous requirement, the all-around, between, CF, CZ and UF symbols, and free state, restrained state and tangent plane, with a datum shift calculator",
      "u": "gdt.html"
     },
     {
      "he": "עיבוד שבבי: שרטוטים ודוגמאות חדשים בלשונית גאומטריה וכלים: קצב הסרת חומר, כפיפת כלי וזריקה, כרסום טרוכואידי, רמפה וכרסום פנים, קידוח מרכוז וקירור דרך הכלי, שובר שבבים, מהירות פני שטח קבועה, עודף לגמר, סופר-פיניש, יישור צירים ואיזון דינמי. בלשונית תכנות CNC: מסלול הכלי ב-G83, אפס מכונה ואפס עבודה, אינטרפולציה וכרסום הברגה, גשש ומכשיר כיוון כלים, אחיזת חלקים, קולט ER ומחזיק כיווץ, כלים מונעים וציר רביעי והתפשטות תרמית. מחשבונים לקצב הסרה, כפיפה, זריקה ו-G83",
      "en": "Machining: new drawings and examples in the geometry and tools tab: material removal rate, tool deflection and runout, trochoidal milling, ramping and face milling, spot drilling and through-tool coolant, chip breakers, constant surface speed, finishing allowance, superfinishing, shaft straightening and dynamic balancing. In the CNC programming tab: the G83 tool path, machine zero and work offsets, interpolation and thread milling, probes and tool presetters, workholding, ER collets and shrink-fit holders, live tooling and the fourth axis, and thermal growth. Calculators for removal rate, deflection, runout and G83",
      "u": "machining.html"
     },
     {
      "he": "מטלורגיה: לשונית שרטוטים חדשה: עקומת מאמץ–עיבור, יחס פואסון, שלוש שיטות קשיות, עייפות ועקומת S–N, זחילה, מאמץ שיורי, חומרים מרוכבים, התפשטות ומוליכות תרמית ופריכות מימן, עם מחשבונים לניסוי מתיחה, קשיות, התארכות תרמית ומשקל חלק",
      "en": "Metallurgy: a new drawings tab: the stress–strain curve, Poisson's ratio, three hardness methods, fatigue and the S–N curve, creep, residual stress, composites, thermal expansion and conductivity and hydrogen embrittlement, with calculators for tensile test results, hardness, thermal expansion and part mass",
      "u": "metallurgy.html"
     },
     {
      "he": "ריתוך: שרטוטים חדשים בלשונית השרטוטים: ארבעה תהליכי קשת בחתך, בליטת תיל, האזור המושפע מחום, טיפול חום אחרי ריתוך, ריתוך פקק, חריץ ותפר רציף, פגמים וסדק מימן, סטיית קשת, נענוע, מיגון שורש, ריקוע, הלחמה רכה ועיוות, עם מחשבון חימום מוקדם",
      "en": "Welding: new drawings in the drawings tab: four arc processes in section, stick-out, the heat-affected zone, PWHT, plug, slot and seam welds, defects and hydrogen cracking, arc blow, weaving, back purging, peening, soldering and distortion, with a preheat calculator",
      "u": "welding.html"
     },
     {
      "he": "קורס קריאת שרטוט: מקטע שרטוטים חדש מתחת לפרקים: גיליון וכותרת, היטל בזווית ראשונה ושלישית, סוגי קווים, חתכים, מבטים, מבט מפורק, שיטות מימוד, ציוני חורים והברגות, קווי תבנית וסמלי מימוד",
      "en": "Drawing reading course: a new drawings section under the chapters: sheet and title block, first and third angle projection, line types, sections, views, exploded view, dimensioning methods, hole and thread callouts, mold lines and dimensioning symbols",
      "u": "drawing-course.html"
     },
     {
      "he": "אטמים: לשונית חדשה עם שרטוטים של טבעת ⁦O⁩ בחריץ וטבעת גיבוי, אטם שפה, אטם מכני, אטם מבוך, אטם נוזל מגנטי, אטמי מוט ובוכנה ואטמים נוספים, עם מחשבון לחריץ של טבעת ⁦O⁩",
      "en": "Seals: a new tab with drawings of an O-ring gland and backup ring, lip seal, mechanical seal, labyrinth seal, ferrofluidic seal, rod and piston seals and more, with an O-ring gland calculator",
      "u": "seals.html"
     },
     {
      "he": "גלגלי שיניים: לשונית חדשה עם שרטוטים של מידות השן וזווית הלחץ, חופש, אינבולוטה, יחס מגע, חיתוך תחתי והסטת פרופיל, סוגי גלגלים וממסרה פלנטרית, עם מחשבונים לזוג גלגלים, למאמץ כפיפה לפי לואיס וליחס בממסרה פלנטרית",
      "en": "Gears: a new tab with drawings of tooth dimensions and pressure angle, backlash, the involute, contact ratio, undercut and profile shift, gear types and a planetary set, with gear pair, Lewis bending stress and planetary ratio calculators",
      "u": "gears.html"
     },
     {
      "he": "קפיצים: לשונית חדשה עם שרטוטים של מידות קפיץ לחיצה, קבוע ומקדם ⁦Wahl⁩, קריסה צידית וסוגי קפיצים, עם מחשבון לקפיץ לחיצה",
      "en": "Springs: a new tab with drawings of compression spring dimensions, rate and the Wahl factor, buckling and spring types, with a compression spring calculator",
      "u": "springs.html"
     },
     {
      "he": "חיבורים: שרטוטים לשיטות הידוק, נעילה וסימון, מהדקים מיוחדים, תלישה והתרופפות, סדר הידוק ויישור אוגנים, מפתח מומנט ומותחן, מפתח מקבילי ותותב חרוטי, הדבקה וחורי מעבר, עם מחשבונים למקדם ההידוק, התארכות בורג, כוח לחיצה, חימום מסבים וקוטר מעגל ברגים",
      "en": "Fasteners: drawings of tightening methods, locking and marking, special fasteners, stripping and loosening, tightening sequence and flange alignment, torque wrench and tensioner, parallel key and taper bush, bonding and clearance holes, with tightening factor, bolt elongation, press force, bearing heating and bolt circle calculators",
      "u": "fasteners.html"
     },
     {
      "he": "קשיחים: לשונית חדשה עם שרטוטים של ברגים מבריגים, מברז ⁦STI⁩, קשיח ללא לשון, ⁦Spiralock⁩, אום חרוט, מחבר לחיצה וקשיחים לפלסטיק, ומחשבון כוח שליפה",
      "en": "Inserts: a new tab with drawings of self-tapping screws, the STI tap, tangless inserts, Spiralock, rivet nuts, self-clinching fasteners and plastic inserts, and a pull-out strength calculator",
      "u": "inserts.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-20",
  "g": [
   {
    "he": "עדכונים באתר",
    "en": "Site updates",
    "items": [
     {
      "he": "בקרת איכות: לשונית חדשה לשרטוטי מטרולוגיה: מכשירי מדידה ידניים, זריקה, בלוקי מדידה, מד אוויר, אוטוקולימטור, אינטרפרומטר לייזר, בולבר ועקיבות, עם מחשבונים לבלוקי מדידה, ⁦GR&R⁩, אי-ודאות מדידה וטמפרטורת ייחוס",
      "en": "Inspection: a new metrology drawings tab: hand instruments, runout, gauge blocks, air gauge, autocollimator, laser interferometer, ballbar and traceability, with gauge block, GR&R, measurement uncertainty and reference temperature calculators",
      "u": "inspection.html"
     },
     {
      "he": "בדיקות לחץ: לשונית חדשה עם בדיקה הידרוסטטית, בדיקות דליפה בהליום ובדעיכת לחץ, שיטות בדיקה לא הורסות, בדיקת שרפי ובדיקת מתיחה, עם מחשבוני ⁦MAWP⁩, קצב דליפה ועובי על-קולי",
      "en": "Pressure testing: a new tab with the hydrostatic test, helium and pressure decay leak tests, non-destructive test methods, the Charpy test and the tensile test, with MAWP, leak rate and ultrasonic thickness calculators",
      "u": "pressure.html"
     },
     {
      "he": "איכות: עץ תקלות, דיאגרמת עצם הדג, ⁦5⁩ למה, ⁦RPN⁩, ניתוח פארטו ותכנון ניסויים ⁦2²⁩, עם מחשבונים לפארטו ולאפקטים",
      "en": "Quality tools: fault tree, fishbone, 5 Whys, RPN, Pareto analysis and a 2² DOE, with Pareto and effects calculators",
      "u": "fmea.html"
     },
     {
      "he": "בקרת איכות: לשונית חדשה לגרפי בקרה, כללי ⁦Nelson⁩, יכולת תהליך ושש סיגמא, דגימת קבלה ושרטוט בלונים, עם מחשבוני ⁦Cpk⁩, ⁦DPMO⁩ והסתברות קבלה",
      "en": "Inspection: a new tab for control charts, Nelson rules, process capability and Six Sigma, acceptance sampling and ballooned drawings, with Cpk, DPMO and acceptance calculators",
      "u": "inspection.html"
     },
     {
      "he": "טיפולים תרמיים: הרפיה והפגת מאמצים, מרטמפרינג ואוסטמפרינג, שיטות הקשיית שטח, עומק שכבה מוקשית (עם מחשבון), ניטרוד, איבוד פחמן והקשיה בהזדקנות",
      "en": "Heat treatment: tempering and stress relief, martempering and austempering, case hardening methods, case depth (with a calculator), nitriding, decarburization and precipitation hardening",
      "u": "heat.html"
     },
     {
      "he": "ציפויים: אילגון ואילגון קשה, עובי צבע רטוב ויבש, בדיקות הידבקות, ירי כדוריות, ציפוי גלווני עם מחשבון לפי חוק פאראדיי, ריסוס תרמי, ⁦CVD⁩ ו-⁦PVD⁩, מערכת צבע ומיסוך",
      "en": "Coatings: anodizing and hard anodizing, wet and dry film thickness, adhesion tests, shot peening, electroplating with a Faraday's law calculator, thermal spray, CVD and PVD, paint systems and masking",
      "u": "coatings.html"
     },
     {
      "he": "קורוזיה: תא גלווני והסדרה הגלוונית עם בדיקת התאמה בין מתכות, תשע צורות קורוזיה, ⁦PREN⁩, אוטם משטחי מגע, הגנה קתודית, וקצב קורוזיה ותוספת קורוזיה",
      "en": "Corrosion: galvanic cell and the galvanic series with a metal-pair check, nine forms of corrosion, PREN, faying surface sealant, cathodic protection, and corrosion rate and allowance",
      "u": "corrosion.html"
     },
     {
      "he": "מסבים: סוגי מסבים בחתך, מרווח ועומס מוקדם, אטמים, התאמות וזחילה, מגע הרץ, משטרי סיכה, ודוגמאות פתורות לבדיקת מסב, לחידוש גריז ולערך PV",
      "en": "Bearings: bearing types in section, clearance and preload, seals, fits and creep, Hertz contact, lubrication regimes, and worked examples for a bearing check, regreasing and PV",
      "u": "bearings.html"
     },
     {
      "he": "הידראוליקה ופנאומטיקה: עיקרון פסקל, צילינדר עם ריסון, משאבה וקוויטציה, שסתומים, מצבר, חישת עומס, צינור גמיש, יחידת טיפול באוויר, שסתום 5/2 ומחולל ואקום, עם דוגמאות פתורות",
      "en": "Hydraulics and pneumatics: Pascal's principle, a cushioned cylinder, pump and cavitation, valves, accumulator, load sensing, hose, air service unit, 5/2 valve and vacuum generator, with worked examples",
      "u": "hydraulics.html"
     },
     {
      "he": "חוזק חומרים: גוף חופשי, תרשימי גזירה ומומנט, מאמץ כפיפה וגזירה, מעגל מוהר, ריכוז מאמצים, חריץ שחרור, קריסה, מאמץ תרמי, מרכז גזירה, רשת אלמנטים ואופני רטט, עם דוגמאות פתורות",
      "en": "Strength of materials: free body, shear and moment diagrams, bending and shear stress, Mohr's circle, stress concentration, relief groove, buckling, thermal stress, shear centre, FE mesh and vibration modes, with worked examples",
      "u": "stress.html"
     },
     {
      "he": "עיבוד שבבי: לשונית גאומטריה וכלים עם פרמטרי חיתוך, כרסום בכיוון ההזנה ונגדו, זוויות הכלי, פעולות חריטה, קוד אינסרט, ודוגמה פתורה לשבב מודלל",
      "en": "Machining: a geometry and tools tab with cutting parameters, climb and conventional milling, tool angles, turning operations, the insert code, and a worked chip thinning example",
      "u": "machining.html"
     },
     {
      "he": "ריתוך: סוגי חיבורים, מבנה תפר פינה, הכנות קצה, סמל ריתוך, ודוגמאות פתורות להספק חום ולשווה ערך פחמן",
      "en": "Welding: joint types, fillet weld anatomy, edge preparations, the welding symbol, and worked heat input and carbon equivalent examples",
      "u": "welding.html"
     },
     {
      "he": "טכנולוגיות ייצור: תבנית חול בחתך, חישול, כיפוף, משיכה ואקסטרוזיה, ודוגמה פתורה לאורך פרישה בכיפוף",
      "en": "Manufacturing technologies: sand mould section, forging, bending, drawing and extrusion, and a worked flat-length example",
      "u": "mfgtech.html"
     },
     {
      "he": "בעיבוד שבבי, בריתוך ובטכנולוגיות ייצור: קישורים מכל תהליך לדגם האינטראקטיבי שלו",
      "en": "In machining, welding and manufacturing technologies: links from each process to its interactive model",
      "u": "machines.html"
     },
     {
      "he": "ברגים: שרטוטים של ראשי ברגים, אומים, דסקיות, פינים, קשיחים וניט עיוור, דיאגרמת חיבור מוברג, ודוגמה פתורה לכוח הידוק ולמומנט",
      "en": "Fasteners: drawings of screw heads, nuts, washers, pins, inserts and a blind rivet, a bolted joint diagram, and a worked preload and torque example",
      "u": "fasteners.html"
     },
     {
      "he": "סבולות גיאומטריות: כלל 1, מצב וירטואלי ומד פונקציונלי, אזור סבולת מוקרן, יעדי ייחוס, ודוגמה פתורה למיקום חור עם בונוס",
      "en": "GD&T: rule 1, virtual condition and functional gauge, projected tolerance zone, datum targets, and a worked hole-position example with bonus",
      "u": "gdt.html"
     },
     {
      "he": "מדידה: קריאת קליבר בנוניוס ומיקרומטר, עקרון אבה, מד עובר-לא עובר, ודוגמאות פתורות לסרגל סינוס ולשיטת שלושת החוטים",
      "en": "Inspection: reading a vernier caliper and a micrometer, the Abbe principle, go/no-go gauges, and worked sine bar and three-wire examples",
      "u": "inspection.html"
     },
     {
      "he": "הברגות: שרטוט הפרופיל המטרי, צעד והליכה, שש צורות שן ודרכי ייצור, ודוגמה פתורה לקוטר קידוח להברזה",
      "en": "Threads: the metric profile drawn, pitch and lead, six thread forms and how threads are made, and a worked tap drill example",
      "u": "threads.html"
     },
     {
      "he": "סובלנויות: שדות סובלנות בקנה מידה, סוגי התאמה, ודוגמאות פתורות להתאמה H7 בקוטר 40 ולשרשרת סובלנות",
      "en": "Tolerances: tolerance zones to scale, kinds of fit, and worked examples of an H7 fit at Ø40 and a tolerance stack-up",
      "u": "tol.html"
     },
     {
      "he": "טיב פני שטח: צורה, גליות וחספוס עם Ra ו-Rz, כיווני עיבוד, סימן טיב השטח, ודוגמה פתורה לחספוס ולגובה גלים",
      "en": "Surface finish: form, waviness and roughness with Ra and Rz, lay, the texture symbol, and a worked roughness and scallop example",
      "u": "surface.html"
     },
     {
      "he": "טיפולים תרמיים: לשונית דיאגרמות עם ברזל־פחמן, TTT עם כפתורי קצב קירור, ובדיקת ג׳ומיני",
      "en": "Heat treatment: a diagrams tab with iron-carbon, TTT with cooling-rate buttons, and the Jominy test",
      "u": "heat.html"
     },
     {
      "he": "עיבוד שבבי: שרטוטים של יצירת שבב, בלאי כלי ורטט, ודוגמה פתורה מחומר וקוטר עד סל\"ד, הספק וזמן מחזור",
      "en": "Machining: drawings of chip formation, tool wear and chatter, and a worked example from material and diameter to speed, power and cycle time",
      "u": "machining.html"
     },
     {
      "he": "דף הבית בסדר חדש: מהשרטוט, דרך החומר והייצור ועד הבדיקה. דגמי המכונות וקורסי הווידאו במשבצת הראשונה",
      "en": "The home page in a new order: from the drawing, through material and manufacturing, to inspection. Machine models and video courses share the first tile"
     },
     {
      "he": "דף קורסי וידאו: כל 9 הקורסים במקום אחד",
      "en": "A video courses page: all 9 courses in one place",
      "u": "courses.html"
     },
     {
      "he": "החיפוש בראש כל עמוד מציע תוך כדי הקלדה חומרים, מונחים, דגמי מכונות ופריטים מהאתר, ואפשר לבחור בחיצים או בנגיעה",
      "en": "The search box at the top of every page suggests materials, terms, machine models and site items as you type; pick one with the arrow keys or a tap"
     },
     {
      "he": "שדה סינון במסד 500 החומרים: הקלדה של 7075, 316 או טיטניום מצמצמת את הרשימה מיד",
      "en": "A filter box in the 500-material database: typing 7075, 316 or titanium narrows the list at once",
      "u": "materials.html"
     },
     {
      "he": "האתר נפתח בבהיר או בכהה לפי הגדרת המכשיר, וכפתור היום/לילה עדיין קובע. תוקנה ניגודיות טקסט במצב הבהיר ובמצב ניגודיות גבוהה",
      "en": "The site opens light or dark to match your device setting, and the day/night button still decides. Text contrast fixed in light mode and in high-contrast mode"
     },
     {
      "he": "קישור \"מצאת טעות בעמוד הזה? דווח לנו\" בתחתית כל עמוד תוכן, עם מייל מוכן שכולל את שם העמוד",
      "en": "A \"Found a mistake on this page? Report it\" link at the bottom of every content page, with a ready e-mail that names the page"
     },
     {
      "he": "GD&T לפי ASME Y14.5-2018: 12 מאפיינים, וריכוזיות וסימטריה מסומנות כמאפיינים שהוסרו בתקן",
      "en": "GD&T per ASME Y14.5-2018: 12 characteristics, with concentricity and symmetry marked as removed from the standard",
      "u": "gdt.html"
     }
    ]
   },
   {
    "he": "דגמי מכונות אינטראקטיביים חדשים",
    "en": "New interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "מסור דיסק לחיתוך מוטות (Cold saw) לפי KASTOspeed C 15",
      "en": "Cold saw (automatic circular saw for bars), after the KASTOspeed C 15",
      "u": "machine-cold-saw.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-19",
  "g": [
   {
    "he": "דגמי מכונות אינטראקטיביים חדשים",
    "en": "New interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "מדפסת SLA (לפי 3D Systems ProX 800): לייזר UV מצייר על פני שרף נוזלי, והחלק נבנה שכבה אחרי שכבה בתוך האמבט. עם הדגמה של עומק ההתקשות מול עובי השכבה",
      "en": "SLA printer (after the 3D Systems ProX 800): a UV laser draws on the surface of a liquid resin, and the part is built layer by layer in the vat. With a demo of cure depth against layer thickness",
      "u": "machine-sla-printer.html"
     },
     {
      "he": "מדפסת SLS (לפי EOS FORMIGA P 110 Velocis): לייזר CO₂ ממיס אבקת ניילון מחוממת, ושני חלקים נבנים בתוך האבקה בלי תמיכות. עם חלון התהליך ומה קורה כשהמצע קר מדי",
      "en": "SLS printer (after the EOS FORMIGA P 110 Velocis): a CO₂ laser melts heated nylon powder, and two parts are built in the powder with no supports. With the processing window and what happens when the bed is too cold",
      "u": "machine-sls-printer.html"
     },
     {
      "he": "מכונת עיבוד אלקטרוכימי ECM (לפי EMAG ECM PTS): קתודה בצורת להב שוקעת בחלק בלי לגעת בו, והמרווח מתייצב לפי חוק פאראדיי. עם השוואה בין DC ל-PECM",
      "en": "Electrochemical machining (ECM) machine (after the EMAG ECM PTS): a blade-shaped cathode sinks into the part without touching it, and the gap settles by Faraday's law. With DC against PECM",
      "u": "machine-ecm.html"
     },
     {
      "he": "מכונת חריצה (לפי CAMS 250 1ACT): הכלי נע למעלה ולמטה בתוך קדח של רכזת וחורץ חריץ שגם של 14 × 3.8 מ\"מ, שכבה בכל מהלך. עם הדגמה של חריצה עם הרחקת כלי ובלי",
      "en": "Slotting machine (after the CAMS 250 1ACT): the tool moves up and down in the bore of a hub and cuts a 14 × 3.8 mm keyway, one layer per stroke. With a demo of slotting with and without the tool lift",
      "u": "machine-slotting.html"
     },
     {
      "he": "מכונת יציקה צנטריפוגלית אופקית (לפי CCMCO Model M): ברונזה נשפכת לתבנית שמסתובבת על גלגלי תמיכה ונבנית לתותב בלי ליבה. עם חתך של מקדם G ומה קורה כשהתבנית איטית מדי",
      "en": "Horizontal centrifugal casting machine (after the CCMCO Model M): bronze is poured into a mold turning on trunnion wheels and builds a sleeve with no core. With a section of the G factor and what happens when the mold turns too slowly",
      "u": "machine-centrifugal-casting.html"
     },
     {
      "he": "משחזת קואורדינטות (לפי Moore 450 CPZ): גלגל קטן על טורבינת אוויר מקיף את מרכז הקדח ועולה ויורד בו, וארבעה קדחים בלוח מוקשה מושחזים למידה. עם הדגמה של תיקון שחיקת הגלגל בציר U",
      "en": "Jig grinder (after the Moore 450 CPZ): a small wheel on an air turbine circles the centre of the hole and moves up and down in it, and four holes in a hardened plate are ground to size. With a demo of wheel wear compensation on the U axis",
      "u": "machine-jig-grinder.html"
     },
     {
      "he": "משחזת פנים (לפי STUDER S131): גלגל קטן על מוט דק משחיז קדח בטבעת מוקשה, וצריח עם ארבעה צירים מביא גם גשש למדידה. עם הדגמה של כיפוף המוט ומחזורי גמר",
      "en": "Internal grinder (after the STUDER S131): a small wheel on a slender quill grinds a bore in a hardened ring, and a four-spindle turret also brings a probe to measure. With a demo of quill bending and spark-out",
      "u": "machine-internal-grinder.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-18",
  "g": [
   {
    "he": "METAL HUB כאפליקציה",
    "en": "METAL HUB as an app",
    "items": [
     {
      "he": "אפשר להתקין את האתר כאפליקציה ישר מהדפדפן, בטלפון ובמחשב, בלי חנות אפליקציות. דפים שכבר נפתחו נשמרים במכשיר ועובדים גם בלי רשת. הסרטונים מתנגנים מהשרת",
      "en": "The site can be installed as an app straight from the browser, on a phone or a computer, with no app store. Pages already opened are kept on the device and work offline. The videos play from the server",
      "u": "index.html"
     }
    ]
   },
   {
    "he": "4 דגמי מכונות אינטראקטיביים חדשים",
    "en": "4 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "תא בדיקת לחץ הידרוסטטי ופיצוץ (לפי AirMo TestMaster 30096HT): צינור נירוסטה עובר מילוי, בדיקת הוכחה והחזקה, ועלייה בלחץ עד שהוא נקרע",
      "en": "Hydrostatic pressure and burst test chamber (after the AirMo TestMaster 30096HT): a stainless pipe is filled, proof tested and held, and pressurised until it splits",
      "u": "machine-hydrostatic-burst-test.html"
     },
     {
      "he": "מערכת בדיקת דליפות בהליום עם תא ואקום (לפי DILO): בדיקה גסה, שאיבה, מילוי הליום ומדידה בספקטרומטר מסה, חלק תקין מול חלק דולף",
      "en": "Helium leak testing unit with a vacuum chamber (after DILO): gross check, pump-down, helium fill and a mass spectrometer reading, a sound part against a leaking one",
      "u": "machine-helium-leak-test.html"
     },
     {
      "he": "מכונת בדיקת דליפה בירידת לחץ עם שתי תחנות (לפי Logitech Automazione): מילוי, ייצוב ובדיקה, חלק אטום מול חלק דולף, וסימון תקין ופסול",
      "en": "Two-station pressure decay leak testing machine (after Logitech Automazione): fill, stabilise and test, a tight part against a leaking one, and OK/NOK marking",
      "u": "machine-pressure-decay-leak-test.html"
     },
     {
      "he": "מכונת סימון בלייזר סיב (לפי Trotec SpeedMarker 1600): מראות גלוונומטר ועדשת F-theta כותבות טקסט, מילוי ומספר סידורי על שני פלנג'ים, עם מציאת מוקד והשוואה בין סימון בלי חפיפה ועם חפיפה",
      "en": "Fiber laser marking machine (after the Trotec SpeedMarker 1600): galvo mirrors and an F-theta lens write text, a fill and a serial number on two flanges, with a focus finder and a mark without and with pulse overlap",
      "u": "machine-laser-marking.html"
     }
    ]
   },
   {
    "he": "קישורי העמקה בכל דפי המכונות",
    "en": "Further reading on every machine page",
    "u": "machines.html",
    "items": [
     {
      "he": "בתחתית כל אחד מ-102 דגמי המכונות נוספה שורת \"להעמקה\": הפרק המתאים בקורס הווידאו, הלשונית בדף הנושא, ו-3 עד 5 מונחים שנפתחים ישר במילון",
      "en": "Each of the 102 machine models now ends with a \"Further reading\" row: the matching video course chapter, the tab on the topic page, and 3 to 5 terms that open straight in the glossary",
      "u": "machine-cmm.html"
     }
    ]
   },
   {
    "he": "תוכן חדש בעיבוד מכני",
    "en": "New in Machining",
    "u": "machining.html",
    "items": [
     {
      "he": "לשונית תכנות CNC: קודי G ו-M, תוכנית לדוגמה עם הסבר לכל שורה, G71 במחרטה ואותו מחזור ב-Fanuc, Heidenhain ו-Siemens",
      "en": "CNC Programming tab: G and M codes, a sample program explained line by line, lathe G71, and the same cycle on Fanuc, Heidenhain and Siemens",
      "u": "machining.html#sub=cnc"
     },
     {
      "he": "לשונית בטיחות מכונות: ISO 12100, בורר PLr לפי ISO 13849-1, נעילה ותיוג והחקיקה בישראל",
      "en": "Machine Safety tab: ISO 12100, a PLr selector per ISO 13849-1, lockout/tagout and Israeli law",
      "u": "machining.html#sub=safety"
     }
    ]
   },
   {
    "he": "תוכן חדש בתמחיר",
    "en": "New in Pricing",
    "u": "pricing.html",
    "items": [
     {
      "he": "לשונית ייצור רזה: מחשבוני OEE, טאקט וחוק ליטל, SMED ו-5S",
      "en": "Lean Production tab: OEE, takt and Little's law calculators, SMED and 5S",
      "u": "pricing.html#sub=lean"
     },
     {
      "he": "לשונית רכש ושרשרת אספקה: בקשה להצעת מחיר, Incoterms 2020, תעודות EN 10204, FAI ובקרת ספקים",
      "en": "Purchasing & Supply Chain tab: RFQ checklist, Incoterms 2020, EN 10204 certificates, FAI and supplier control",
      "u": "pricing.html#sub=purchase"
     }
    ]
   },
   {
    "he": "4 מחשבונים חדשים ו-ISO 13715",
    "en": "4 new calculators and ISO 13715",
    "u": "calc.html",
    "items": [
     {
      "he": "זמן מחזור מתוך מאפייני החלק והסטת כלי בולט",
      "en": "Cycle time from part features and overhanging tool deflection",
      "u": "machining.html#sub=formulas"
     },
     {
      "he": "חוזק ריתוך מילוי (EN 1993-1-8, AWS D1.1)",
      "en": "Fillet weld strength (EN 1993-1-8, AWS D1.1)",
      "u": "welding.html#sub=prep"
     },
     {
      "he": "אורך הברגה מינימלי בחור מוברג",
      "en": "Minimum thread engagement in a tapped hole",
      "u": "threads.html#sub=tapping"
     },
     {
      "he": "סימון שוליים לא מוגדרים לפי ISO 13715",
      "en": "Undefined edge indication per ISO 13715",
      "u": "standards.html"
     },
     {
      "he": "11 מונחים חדשים במילון",
      "en": "11 new glossary terms",
      "u": "glossary.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-17",
  "g": [
   {
    "he": "כלי חדש: איזה תהליך מתאים לחלק שלי?",
    "en": "New tool: which process fits my part?",
    "u": "explore.html#part",
    "items": [
     {
      "he": "בוחרים חומר, צורה, גודל, כמות, דיוק וחספוס, ומקבלים 41 תהליכי ייצור מדורגים: מסלול עם שלב גמר כשצריך, דגמי המכונות לצפייה, פרק בקורס ומקור לכל נתון",
      "en": "Pick the material, shape, size, quantity, tolerance and roughness, and get 41 manufacturing processes ranked: a route with a finishing step when needed, the machine models to watch, a course chapter and a source for every figure",
      "u": "explore.html#part"
     },
     {
      "he": "נמצא בחיפוש החכם, בראש דף המכונות ובתפריט הנושאים",
      "en": "Find it in the smart search, at the top of the machines page and in the topics menu",
      "u": "machines.html"
     }
    ]
   },
   {
    "he": "3 דגמי מכונות אינטראקטיביים חדשים",
    "en": "3 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "משחזת כלים CNC בחמישה צירים (לפי ANCA MX7 Linear): כרסום נוצר ממוט קרביד, חריצים סליליים, שחרור היקפי וחריצי קצה",
      "en": "5-axis CNC tool grinder (after the ANCA MX7 Linear): an end mill made from a carbide blank, helical flutes, peripheral relief and end gashes",
      "u": "machine-tool-grinder.html"
     },
     {
      "he": "מכונת flow forming (לפי Leifeld ST 56-75 CNC): צינור נוצר על מנדרל בשלושה מעברים אחוריים של שלוש גלגלות",
      "en": "Flow forming machine (after the Leifeld ST 56-75 CNC): a tube formed on a mandrel in three backward passes of three rollers",
      "u": "machine-flow-forming.html"
     },
     {
      "he": "מכונת ספינינג CNC (לפי Leifeld SC 310): כוס אלומיניום מדיסק שטוח בכמה מעברים של גלגלת, חיתוך שפה ופליטה",
      "en": "CNC metal spinning machine (after the Leifeld SC 310): an aluminium cup from a flat blank in several roller passes, trimming and ejection",
      "u": "machine-metal-spinning.html"
     }
    ],
    "k": "models"
   }
  ]
 },
 {
  "d": "2026-12-16",
  "g": [
   {
    "he": "ציפוי קטפורטי",
    "en": "Cathodic electrocoating (KTL)",
    "items": [
     {
      "he": "כרטיס חדש בלשונית צבע ואבקה בקטגוריית הציפויים: תהליך, מתח, עובי, אפייה ומקורות",
      "en": "A new card in the paint and powder tab of the Coatings category: process, voltage, thickness, bake and sources",
      "u": "coatings.html"
     },
     {
      "he": "מונח חדש במילון: ציפוי קטפורטי (KTL)",
      "en": "A new glossary term: cathodic electrocoating (KTL)",
      "u": "glossary.html"
     }
    ]
   },
   {
    "he": "החיפוש בראש הדף עובר לחיפוש החכם",
    "en": "The search box at the top now opens the smart search",
    "u": "explore.html",
    "items": [
     {
      "he": "מקלידים בשדה בראש כל דף, לוחצים Enter, ודף החיפוש החכם נפתח עם התוצאות",
      "en": "Type in the box at the top of any page and press Enter: the smart search opens with the results",
      "u": "explore.html"
     }
    ]
   },
   {
    "he": "EDM חוט: קדחי התחלה ומסלול החוט",
    "en": "Wire EDM: start holes and the wire path",
    "u": "machine-wire-edm.html",
    "items": [
     {
      "he": "שלב חדש בתוכנית, N05: למה צריך קדח התחלה לכל מתאר סגור, והשחלת החוט דרכו כשרואים את החוט עובר בתוך הפלטה",
      "en": "A new program step, N05: why every closed contour needs a start hole, and the wire threaded through it, seen passing inside the plate",
      "u": "machine-wire-edm.html"
     },
     {
      "he": "כפתור \"מסלול החוט\": כל הדרך מהסליל, דרך סרוו המתיחה והמובילים, ועד גלגלות המשיכה ומיכל החוט המשומש",
      "en": "A \"Wire path\" button: the whole way from the spool, through the tension servo and the guides, to the pinch rollers and the used wire bin",
      "u": "machine-wire-edm.html"
     }
    ]
   },
   {
    "he": "15 דגמי מכונות אינטראקטיביים חדשים",
    "en": "15 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "קטגוריה חדשה, בדיקות חומר ובדיקות לא הורסות: מכונת מתיחה עם עקומת מאמץ-עיבור בזמן אמת",
      "en": "New category, materials testing and NDT: a tensile testing machine with a live stress-strain curve",
      "u": "machine-tensile-testing-machine.html"
     },
     {
      "he": "מערכת בדיקה אולטרסונית בטבילה עם סריקת C: פלטת אלומיניום נסרקת במים, ומפת C-scan מגלה חורים והפרדת שכבות",
      "en": "Ultrasonic immersion testing system with C-scan: an aluminium plate is scanned in water, and the C-scan map finds holes and a lamination",
      "u": "machine-ultrasonic-immersion-tank.html"
     },
     {
      "he": "שולחן בדיקה בחלקיקים מגנטיים: מגנוט מעגלי ואורכי של ציר פלדה, ובאור UV-A זוהרים הסדקים",
      "en": "Magnetic particle bench: circular and longitudinal magnetization of a steel shaft, and the cracks glow under UV-A",
      "u": "machine-magnetic-particle-bench.html"
     },
     {
      "he": "מערכת טומוגרפיה ממוחשבת תעשייתית (CT): יציקה מסתובבת בין מקור רנטגן לגלאי, וחתך משוחזר מגלה נקבוביות",
      "en": "Industrial CT system: a casting turns between an X-ray source and a detector, and a reconstructed slice shows its pores",
      "u": "machine-industrial-ct.html"
     },
     {
      "he": "מקדחה עמודית עם ראש הילוכים: חור מוברג M24 בארבעה שלבים, עם סיבובים לפי הקוטר",
      "en": "Geared pillar drill: an M24 threaded hole in four steps, with the speed chosen by the diameter",
      "u": "machine-pillar-drill.html"
     },
     {
      "he": "מכונת חירור בניצוץ לחורים קטנים: ארבעה חורים בקרביד, עם זיהוי פריצה ושחיקת אלקטרודה",
      "en": "Small hole drilling EDM: four holes in carbide, with breakthrough detection and electrode wear",
      "u": "machine-edm-hole-drilling.html"
     },
     {
      "he": "מכבש מכני עם סטמפה מתקדמת: רצועת פלדה בחמש תחנות, וכוח המכבש לפי הגובה במהלך",
      "en": "Mechanical press with a progressive die: a steel strip through five stations, and the press force by height in the stroke",
      "u": "machine-progressive-die-press.html"
     },
     {
      "he": "מכונת לייזר סיבי לחיתוך צינורות: הפוטרים מסובבים צינור מרובע, והראש עוקב אחרי הפינות",
      "en": "Fibre laser tube cutting machine: the chucks turn a square tube, and the head follows the corners",
      "u": "machine-laser-tube-cutter.html"
     },
     {
      "he": "עמדת אלקטרופוליש: הפלטה היא האנודה, הפסגות מתמוססות קודם וה-Ra יורד",
      "en": "Electropolishing station: the plate is the anode, the peaks dissolve first and Ra falls",
      "u": "machine-electropolishing.html"
     },
     {
      "he": "ארון התזה ידני: חלק חלוד הופך למט ונקי, וצריכת האוויר לפי סילון ולחץ",
      "en": "Manual blast cabinet: a rusty part turns matt and clean, and the air use by jet and pressure",
      "u": "machine-blast-cabinet.html"
     },
     {
      "he": "מסור סרט אנכי לפי DoALL 2013-V, עם מפעיל שחותך מוט מרובע לשניים",
      "en": "Vertical band saw after the DoALL 2013-V, with an operator who cuts a square bar in two",
      "u": "machine-vertical-band-saw.html"
     },
     {
      "he": "מחרטה קונבנציונלית לפי OPTIMUM TH 4610D: מפעיל מסובב את גלגלי היד ועושה חריטת פנים, מקדח מרכוז, חריטה בהזנה אוטומטית, פאזה וניתוק",
      "en": "Conventional lathe after the OPTIMUM TH 4610D: an operator turns the handwheels to face, centre drill, turn on power feed, chamfer and part off",
      "u": "machine-conventional-lathe.html"
     },
     {
      "he": "כרסומת קונבנציונלית עם מפעיל: מגע ואיפוס, מדרגה, חריץ, החלפת כלי במוט המשיכה וקידוח בשרוול, עם השוואה בין כרסום נגד כיוון ההזנה לכרסום בכיוון ההזנה",
      "en": "Conventional knee mill with an operator: touch off, a step, a slot, a drawbar tool change and quill drilling, with a comparison of conventional and climb milling",
      "u": "machine-knee-mill.html"
     },
     {
      "he": "מכבש סרוו להרכבה בלחץ: לחיצת מיסב לבית עם עקומת כוח–מהלך ושלושה חלונות, לימוד חלונות והשוואה בין התאמה תקינה, הדוקה ורופפת",
      "en": "Servo press for press-fit assembly: a bearing pressed into a housing with a force–distance curve and three windows, window teaching and a good / tight / loose comparison",
      "u": "machine-servo-press-fit.html"
     },
     {
      "he": "מכבש לחיבור במעיכה (Clinching): מהלך מהיר שעובר לבד למהלך כוח, חיבור עגול בשני פחים, מדידת עובי התחתית X והשוואה בין לחצי אוויר",
      "en": "Clinching press: a fast approach that switches by itself to the power stroke, a round joint in two sheets, measuring the bottom thickness X and a comparison of air pressures",
      "u": "machine-clinching-press.html"
     }
    ],
    "k": "models"
   }
  ]
 },
 {
  "d": "2026-12-15",
  "g": [
   {
    "he": "17 דגמי מכונות אינטראקטיביים חדשים",
    "en": "17 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "קו ציפוי גלווני (ניקל, כרום, אבץ)",
      "en": "Electroplating line (nickel, chromium, zinc)",
      "u": "machine-electroplating-line.html"
     },
     {
      "he": "תא ציפוי PVD בקשת קתודית: שאיבה, איכול, ציפוי וקירור, TiN ו-AlTiN",
      "en": "Cathodic arc PVD coating unit: pump-down, etching, coating and cooling, TiN and AlTiN",
      "u": "machine-pvd-coating.html"
     },
     {
      "he": "קו צביעה באבקה עם תנור קלייה: תלייה, ריסוס, קלייה ופריקה, החלפת צבע והארקה",
      "en": "Powder coating line with curing oven: hanging, spraying, curing and unloading, colour change and grounding",
      "u": "machine-powder-coating.html"
     },
     {
      "he": "קו צביעה רטובה בפוליאוריטן: ריסוס בתא עם וילון מים, flash-off וייבוש, ערבוב 5:1",
      "en": "Wet paint line for polyurethane: water-curtain spray booth, flash-off and curing, 5:1 mixing",
      "u": "machine-wet-paint-line.html"
     },
     {
      "he": "קו ציפוי תמורה לאלומיניום (Alodine): טבילה, שטיפה קרה ושטיפה חמה, תנודת הסל",
      "en": "Chromate conversion line for aluminium (Alodine): immersion, cold and hot rinse, basket oscillation",
      "u": "machine-conversion-coating-line.html"
     },
     {
      "he": "קו פסיבציה לנירוסטה: ניקוי אולטרסוני, חומצה ציטרית, שטיפות וייבוש, בדיקת נחושת",
      "en": "Passivation line for stainless steel: ultrasonic cleaning, citric acid, rinses and drying, copper test",
      "u": "machine-passivation-line.html"
     },
     {
      "he": "קו השחרה (Black Oxide): שבעה מכלים, ניקוי, הכנה, השחרה ואיטום",
      "en": "Black oxide line: seven tanks, cleaning, conditioning, blackening and sealing",
      "u": "machine-black-oxide-line.html"
     },
     {
      "he": "דגם שני של 9 צירים: מרכז חריטה עם שני ספינדלים ושני צריחים, עם ציר Y בכל צריח",
      "en": "A second 9-axis model: a twin-spindle, twin-turret turning centre with a Y axis on each turret",
      "u": "machine-twin-turret-9axis.html"
     },
     {
      "he": "בודק קשיות Rockwell: כוח מקדים, כוח מלא וקריאת הקשיות מעומק השקע",
      "en": "Rockwell hardness tester: preliminary force, total force and the hardness read from the indent depth",
      "u": "machine-rockwell-hardness-tester.html"
     },
     {
      "he": "פרופיל פרויקטור: צל מוגדל על מסך, מדידת רוחב וזווית",
      "en": "Profile projector: an enlarged shadow on a screen, measuring width and angle",
      "u": "machine-profile-projector.html"
     },
     {
      "he": "מד קונטור וחספוס: חרט שנגרר על החלק, רדיוס, זווית ו-Ra",
      "en": "Contour and surface roughness tester: a stylus drawn over the part, radius, angle and Ra",
      "u": "machine-contour-roughness-tester.html"
     },
     {
      "he": "זרוע מדידה ניידת: מקודד בכל מפרק, מישור, קדחים ומרחק",
      "en": "Portable measuring arm: an encoder in every joint, plane, holes and distance",
      "u": "machine-measuring-arm.html"
     },
     {
      "he": "מכונת מדידת גלגלי שיניים: פרופיל, קו השן ופסיעה",
      "en": "Gear measuring centre: profile, lead and pitch",
      "u": "machine-gear-measuring-center.html"
     },
     {
      "he": "תנור ואקום להקשיה: כיבוי בחנקן בלחץ, פני שטח וליבה",
      "en": "Vacuum hardening furnace: nitrogen quench under pressure, surface and core",
      "u": "machine-vacuum-hardening-furnace.html"
     },
     {
      "he": "תנור צמנטציה מסוג בור: העשרה, דיפוזיה וכיבוי בשמן, ועומק השכבה מחושב בזמן אמת",
      "en": "Pit carburizing furnace: boost, diffuse and oil quench, with the case depth worked out live",
      "u": "machine-pit-carburizing-furnace.html"
     },
     {
      "he": "תנור ניטרידציה בפלזמה: זוהר סביב החלקים, עומק ושכבה לבנה בזמן אמת",
      "en": "Plasma nitriding bell furnace: glow round the parts, depth and white layer worked out live",
      "u": "machine-plasma-nitriding-furnace.html"
     },
     {
      "he": "קו אמבטי מלח: הקשיה לבייניט של טבעות מיסבים, והזמן לפי טמפרטורת האמבט",
      "en": "Salt bath line: bainite hardening of bearing rings, with the time set by the bath temperature",
      "u": "machine-salt-bath-line.html"
     }
    ],
    "k": "models"
   }
  ]
 },
 {
  "d": "2026-12-14",
  "g": [
   {
    "he": "דפי אודות ותנאי שימוש",
    "en": "About and terms of use pages",
    "items": [
     {
      "he": "דף אודות: מה יש באתר ומי עומד מאחוריו",
      "en": "About page: what the site covers and who is behind it",
      "u": "about.html"
     },
     {
      "he": "תנאי שימוש, כולל שימוש על ידי מנועי חיפוש וסוכני AI",
      "en": "Terms of use, including use by search engines and AI agents",
      "u": "terms.html"
     }
    ]
   },
   {
    "he": "6 דגמי מכונות אינטראקטיביים חדשים",
    "en": "6 new interactive machine models",
    "items": [
     {
      "he": "מכונת ייצור תוספתי בקשת וחוט (WAAM)",
      "en": "Wire arc additive manufacturing machine (WAAM)",
      "u": "machine-wire-arc-additive.html"
     },
     {
      "he": "מדפסת FDM תעשייתית",
      "en": "Industrial FDM printer",
      "u": "machine-fdm-printer.html"
     },
     {
      "he": "מכונת גימור ויברציה: קטגוריה חדשה, גימור פני שטח",
      "en": "Vibratory finishing machine: a new category, surface finishing",
      "u": "machine-vibratory-finishing.html"
     },
     {
      "he": "תא Shot Peening רובוטי (ירי כדוריות), בקטגוריית גימור פני שטח",
      "en": "Robotic shot peening cell, in the surface finishing category",
      "u": "machine-shot-peening.html"
     },
     {
      "he": "הזרקת אבקת מתכת (MIM): הוצאת מקשר וסינטור",
      "en": "Metal injection moulding (MIM): debinding and sintering",
      "u": "machine-mim.html"
     },
     {
      "he": "קו אנודייז אוטומטי: קטגוריה חדשה, ציפויים",
      "en": "Automatic anodizing line: a new category, coatings",
      "u": "machine-anodizing-line.html"
     }
    ],
    "u": "machines.html",
    "k": "models"
   }
  ]
 },
 {
  "d": "2026-12-13",
  "g": [
   {
    "he": "קורס בקרת איכות: עכשיו גם באנגלית",
    "en": "Quality Control course: now in English too",
    "u": "quality-course.html",
    "items": [
     {
      "he": "כל 25 הפרקים, עם קריינות וכתוביות באנגלית",
      "en": "All 25 chapters, with English narration and subtitles",
      "u": "quality-course.html"
     }
    ]
   },
   {
    "he": "16 דגמי מכונות אינטראקטיביים חדשים",
    "en": "16 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "מכונת גלגול הברגות (Thread Rolling): שתי גלגלות שיוצרות הברגה בלי שבב",
      "en": "Thread rolling machine: two dies forming a thread with no chips",
      "u": "machine-thread-rolling.html"
     },
     {
      "he": "מכונת ריתוך FSW (Friction Stir Welding): כלי מסתובב שמרתך פחי אלומיניום בלי התכה",
      "en": "Friction stir welding machine (FSW): a turning tool that welds aluminium plates without melting",
      "u": "machine-friction-stir-welding.html"
     },
     {
      "he": "מכונת קידוח עמוק (Gun Drilling): מקדח תותח עם נוזל קירור בלחץ גבוה דרך המקדח",
      "en": "Gun drilling machine: a gun drill with high-pressure coolant through the tool",
      "u": "machine-gun-drilling.html"
     },
     {
      "he": "מכבש אקסטרוזיה: בילט אלומיניום חם שנדחף דרך תבנית ויוצא כפרופיל",
      "en": "Extrusion press: a hot aluminium billet pushed through a die into a section",
      "u": "machine-extrusion-press.html"
     },
     {
      "he": "מכונת יציקה רציפה (Continuous Casting): פלדה נוזלית שהופכת לגדיל ונחתכת לבילטים",
      "en": "Continuous casting machine: liquid steel becoming a strand and cut into billets",
      "u": "machine-continuous-casting.html"
     },
     {
      "he": "תא בניית קליפה ליציקה בשעווה נעלמת (Investment Casting)",
      "en": "Investment casting shell-building cell",
      "u": "machine-investment-casting.html"
     },
     {
      "he": "קו יציקת חול אוטומטי (Vertical Flaskless Moulding)",
      "en": "Automatic sand casting line (vertical flaskless moulding)",
      "u": "machine-sand-casting-line.html"
     },
     {
      "he": "מחרטה אנכית VTL (מחרטת קרוסלה)",
      "en": "Vertical turning lathe (VTL)",
      "u": "machine-vtl.html"
     },
     {
      "he": "כרסומת גשר (Gantry)",
      "en": "Gantry milling machine",
      "u": "machine-gantry-mill.html"
     },
     {
      "he": "מחרטה אוטומטית רב-צירית (Multi-Spindle)",
      "en": "Multi-spindle automatic lathe",
      "u": "machine-multispindle-lathe.html"
     },
     {
      "he": "מכונת מסמרות רדיאלית (Radial Riveting)",
      "en": "Radial riveting machine",
      "u": "machine-radial-riveting.html"
     },
     {
      "he": "מכונת ריתוך בקרן אלקטרונים (EBW)",
      "en": "Electron beam welding machine (EBW)",
      "u": "machine-electron-beam-welding.html"
     },
     {
      "he": "תנור ואקום להלחמה קשה (Vacuum Brazing)",
      "en": "Vacuum brazing furnace",
      "u": "machine-vacuum-brazing-furnace.html"
     },
     {
      "he": "מכונה היברידית: בנייה בלייזר ואבקה (DED) וכרסום 5 צירים",
      "en": "Hybrid machine: laser powder deposition (DED) and 5-axis milling",
      "u": "machine-ded-hybrid.html"
     },
     {
      "he": "מדפסת מתכת בקרן אלקטרונים (EB-PBF)",
      "en": "Electron beam metal printer (EB-PBF)",
      "u": "machine-ebm-powder-bed.html"
     },
     {
      "he": "מדפסת מתכת בהתזת חומר מקשר (Binder Jetting)",
      "en": "Metal binder jetting printer",
      "u": "machine-metal-binder-jetting.html"
     }
    ],
    "k": "models"
   },
   {
    "he": "דף המכונות האינטראקטיביות",
    "en": "Interactive machines page",
    "items": [
     {
      "he": "המכונות מחולקות לקטגוריות עם אייקונים, וכל קטגוריה נפתחת בדף משלה",
      "en": "Machines are grouped into categories with icons, each opening on its own page",
      "u": "machines.html"
     }
    ],
    "u": "machines.html"
   }
  ]
 },
 {
  "d": "2026-12-12",
  "g": [
   {
    "he": "7 דגמי מכונות אינטראקטיביים חדשים",
    "en": "7 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "מסור סרט אופקי אוטומטי",
      "en": "Automatic horizontal band saw",
      "u": "machine-band-saw.html"
     },
     {
      "he": "משחזת centerless בהזנה רציפה",
      "en": "Through-feed centerless grinder",
      "u": "machine-centerless-grinder.html"
     },
     {
      "he": "מכופפת צינורות CNC",
      "en": "CNC tube bender",
      "u": "machine-tube-bender.html"
     },
     {
      "he": "מכונת ריתוך נקודתי",
      "en": "Resistance spot welding machine",
      "u": "machine-spot-welder.html"
     },
     {
      "he": "מכונת הקשיה באינדוקציה (סריקה)",
      "en": "Induction hardening machine (scanner)",
      "u": "machine-induction-hardening.html"
     },
     {
      "he": "מכונת Gear Shaping לשיניים פנימיות",
      "en": "Gear shaper for internal teeth",
      "u": "machine-gear-shaper.html"
     },
     {
      "he": "מכבש משיכה עמוקה (Deep Drawing): פונץ', תבנית ומהדק, עם הדגמת קמטים וקריעה",
      "en": "Deep drawing press: punch, die and blank holder, with a wrinkling and tearing demo",
      "u": "machine-deep-drawing-press.html"
     }
    ],
    "k": "models"
   },
   {
    "he": "קורס וידאו חדש: בקרת איכות",
    "en": "New video course: Quality Control",
    "u": "quality-course.html",
    "items": [
     {
      "he": "25 פרקים, כשעתיים וארבעים דקות: מיסודות המדידה ועד אי התאמות, חקר שורש ומה מייקר את הבדיקה",
      "en": "25 chapters, about 2.5 hours, from measurement fundamentals to nonconformances, root cause analysis and what drives the cost of inspection",
      "u": "quality-course.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-10",
  "g": [
   {
    "he": "3 דגמי מכונות אינטראקטיביים חדשים",
    "en": "3 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "תא אוטומציה: שתי כרסומות 5 צירים ורובוט",
      "en": "Automation cell: two 5-axis mills and a robot",
      "u": "machine-5axis-robot-cell.html"
     },
     {
      "he": "מערכת פאלטים אוטומטית בתא סגור (10 פאלטים)",
      "en": "Automatic pallet system in an enclosed cell (10 pallets)",
      "u": "machine-pallet-system.html"
     },
     {
      "he": "מכונת חיתוך פלזמה CNC",
      "en": "CNC plasma cutting machine",
      "u": "machine-plasma-cutter.html"
     }
    ],
    "k": "models"
   }
  ]
 },
 {
  "d": "2026-12-09",
  "g": [
   {
    "he": "29 דגמי מכונות אינטראקטיביים חדשים",
    "en": "29 new interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "מרכז עיבוד CNC אנכי בשלושה צירים",
      "en": "3-axis vertical CNC machining centre",
      "u": "machine-vmc-3axis.html"
     },
     {
      "he": "כרסומת בורינג אופקית ב-7 צירים",
      "en": "7-axis horizontal boring mill",
      "u": "machine-hbm-7axis.html"
     },
     {
      "he": "מרכז עיבוד אופקי עם מחליף פאלטים",
      "en": "Horizontal machining centre with a pallet changer",
      "u": "machine-hmc-pallet.html"
     },
     {
      "he": "מחרטת CNC",
      "en": "CNC lathe",
      "u": "machine-lathe.html"
     },
     {
      "he": "מחרטה שוויצרית (ראש ציר נוסע)",
      "en": "Swiss-type lathe (sliding headstock)",
      "u": "machine-swiss.html"
     },
     {
      "he": "מרכז חריטה-כרסום רב-משימתי ב-9 צירים",
      "en": "9-axis multi-tasking turn-mill centre",
      "u": "machine-multitask-9axis.html"
     },
     {
      "he": "מכונת חיתוך גלגלי שיניים (Hobbing)",
      "en": "Gear hobbing machine",
      "u": "machine-gear-hobbing.html"
     },
     {
      "he": "מכונת broaching אנכית (משיכה פנימית)",
      "en": "Vertical broaching machine (internal pull)",
      "u": "machine-broaching.html"
     },
     {
      "he": "משחזת גלגלי שיניים (השחזת פרופיל)",
      "en": "Gear grinding machine (profile grinding)",
      "u": "machine-gear-grinder.html"
     },
     {
      "he": "משחזת עגולה חיצונית CNC",
      "en": "CNC external cylindrical grinder",
      "u": "machine-cyl-grinder.html"
     },
     {
      "he": "משחזת שטוחה CNC",
      "en": "CNC surface grinder",
      "u": "machine-surface-grinder.html"
     },
     {
      "he": "מכונת הונינג אנכית",
      "en": "Vertical honing machine",
      "u": "machine-honing.html"
     },
     {
      "he": "מכונת לפינג שטוח (Lapping)",
      "en": "Flat lapping machine",
      "u": "machine-lapping.html"
     },
     {
      "he": "מכונת חיתוך בלייזר סיבי",
      "en": "Fibre laser cutting machine",
      "u": "machine-laser-cutter.html"
     },
     {
      "he": "מכונת חיתוך בסילון מים (Waterjet)",
      "en": "Waterjet cutting machine",
      "u": "machine-waterjet.html"
     },
     {
      "he": "מכופפת CNC (Press brake)",
      "en": "CNC press brake",
      "u": "machine-press-brake.html"
     },
     {
      "he": "מנקבת צריח CNC (Turret punch)",
      "en": "CNC turret punch press",
      "u": "machine-turret-punch.html"
     },
     {
      "he": "מערגלת פחים (4 גלילים)",
      "en": "Plate bending machine (4-roll)",
      "u": "machine-plate-roll.html"
     },
     {
      "he": "מכונת EDM חוט",
      "en": "Wire EDM machine",
      "u": "machine-wire-edm.html"
     },
     {
      "he": "מכונת EDM שיקוע",
      "en": "Sinker EDM machine",
      "u": "machine-sinker-edm.html"
     },
     {
      "he": "תא ריתוך רובוטי (MIG/MAG)",
      "en": "Robotic welding cell (MIG/MAG)",
      "u": "machine-robot-welding.html"
     },
     {
      "he": "מכונת ריתוך לייזר CNC (גנטרי)",
      "en": "CNC laser welding machine (gantry)",
      "u": "machine-laser-welding.html"
     },
     {
      "he": "תנור טיפול תרמי (כיבוי אטום והרפיה)",
      "en": "Heat treatment furnace (sealed quench and temper)",
      "u": "machine-heat-treat-furnace.html"
     },
     {
      "he": "מכונת מדידה בקואורדינטות (CMM)",
      "en": "Coordinate measuring machine (CMM)",
      "u": "machine-cmm.html"
     },
     {
      "he": "מכונת יציקת לחץ (תא קר)",
      "en": "Die casting machine (cold chamber)",
      "u": "machine-die-casting.html"
     },
     {
      "he": "מכונת הזרקת פלסטיק",
      "en": "Injection moulding machine",
      "u": "machine-injection-molding.html"
     },
     {
      "he": "מכבש חישול הידראולי (חישול חם בתבנית)",
      "en": "Hydraulic forging press (hot die forging)",
      "u": "machine-forging-press.html"
     },
     {
      "he": "מדפסת מתכת (L-PBF, מצע אבקה ולייזר)",
      "en": "Metal 3D printer (L-PBF, laser powder bed fusion)",
      "u": "machine-metal-3d-printer.html"
     },
     {
      "he": "מספריים גיליוטינה הידראוליות לפח",
      "en": "Hydraulic guillotine shear",
      "u": "machine-guillotine-shear.html"
     }
    ],
    "k": "models"
   },
   {
    "he": "עוד עדכונים",
    "en": "More updates",
    "items": [
     {
      "he": "דף דגמי המכונות מסודר לפי קטגוריות",
      "en": "The machine models page is arranged by category",
      "u": "machines.html"
     },
     {
      "he": "כרסומת 3 צירים: שלב חדש של קונטור חיצוני, חספוס וגימור",
      "en": "3-axis machining centre: a new outside contour stage, roughing and finishing",
      "u": "machine-vmc-3axis.html"
     },
     {
      "he": "חיפוש חכם: דגמי המכונות עולים ראשונים במילים כלליות",
      "en": "Smart search: machine models come first for general words",
      "u": "explore.html"
     }
    ]
   }
  ]
 },
 {
  "d": "2026-12-08",
  "g": [
   {
    "he": "דגמי מכונות אינטראקטיביים ראשונים",
    "en": "First interactive machine models",
    "u": "machines.html",
    "items": [
     {
      "he": "מרכז עיבוד CNC בחמישה צירים",
      "en": "5-axis CNC machining centre",
      "u": "machine-cnc-5axis.html"
     },
     {
      "he": "מכונת חריטה-כרסום רב-משימתית",
      "en": "Multi-tasking mill-turn machine",
      "u": "machine-millturn.html"
     }
    ]
   },
   {
    "he": "תוכן חדש",
    "en": "New content",
    "items": [
     {
      "he": "מחברים: 9 לשוניות חדשות ו-3 מחשבונים",
      "en": "Fasteners: 9 new tabs and 3 calculators",
      "u": "fasteners.html"
     },
     {
      "he": "ניתוח עומסים: 8 לשוניות חדשות ו-3 מחשבונים",
      "en": "Stress analysis: 8 new tabs and 3 calculators",
      "u": "stress.html"
     },
     {
      "he": "דף המחשבונים: 96 מחשבונים במקום אחד",
      "en": "Calculators page: 96 calculators in one place",
      "u": "calc.html"
     },
     {
      "he": "גימור משטח: כרטיסים חדשים לשטח C (Circular Lay) ולחלקי RF",
      "en": "Surface finish: new cards for C lay (circular) and RF parts",
      "u": "surface.html"
     },
     {
      "he": "מילון: 13 מונחים חדשים",
      "en": "Glossary: 13 new terms",
      "u": "glossary.html"
     },
     {
      "he": "חיפוש: תוצאה מובילה ישר למחשבון או לכרטיס",
      "en": "Search: a result leads straight to the calculator or card",
      "u": "explore.html"
     }
    ]
   }
  ]
 }
];
  var en = /^\/en(\/|$)/.test(location.pathname) || document.documentElement.lang === "en";
  var base = en ? "/en/" : "/";
  var T = en ? { btn: "What's new?", title: "What's new on METAL HUB", close: "Close", all: "Open", openAll: "Open all", closeAll: "Close all", count: function (n) { return n === 1 ? "1 update" : n + " updates"; } } : { btn: "מה חדש?", title: "מה חדש ב-METAL HUB", close: "סגירה", all: "פתיחה", openAll: "לפתוח הכל", closeAll: "לסגור הכל", count: function (n) { return n === 1 ? "עדכון אחד" : n + " עדכונים"; } };
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmt(d) { var p = d.split("-"); return en ? Number(p[2]) + " " + MON[Number(p[1]) - 1] + " " + p[0] : Number(p[2]) + "." + Number(p[1]) + "." + p[0]; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  var css = "#wn-btn{flex:none;display:inline-flex;align-items:center;gap:6px;background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:999px;padding:5px 12px;font:600 13px var(--font,inherit);cursor:pointer;white-space:nowrap;position:relative}" +
    "#wn-btn:hover{border-color:var(--orange,#f08c00)}#wn-btn .wn-dot{width:8px;height:8px;border-radius:50%;background:var(--orange,#f08c00);display:none}#wn-btn.wn-new .wn-dot{display:inline-block}" +
    "@media(max-width:700px){#wn-btn{padding:4px 7px;font-size:11px}#wn-btn .wn-dot{display:none!important}#wn-btn.wn-new{border-color:var(--orange,#f08c00);color:var(--orange,#f08c00)}#wn-btn.wn-hide{display:none}}" +
    "#wn-ov{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.55);display:none;align-items:flex-start;justify-content:center;padding:64px 12px 16px}#wn-ov.wn-open{display:flex}" +
    "#wn-box{background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:14px;width:min(560px,100%);max-height:100%;display:flex;flex-direction:column;box-shadow:0 18px 60px rgba(0,0,0,.45);overflow:hidden}" +
    "#wn-box header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;border-bottom:1px solid var(--border)}#wn-box header h2{margin:0;font-size:17px}" +
    "#wn-x{background:none;border:1px solid var(--border);color:var(--text);border-radius:8px;width:32px;height:32px;font-size:16px;cursor:pointer;flex:none}" +
    "#wn-body{overflow:auto;padding:6px 16px 16px;-webkit-overflow-scrolling:touch}" +
    ".wn-day{margin-top:10px;border:1px solid var(--border);border-radius:10px;padding:0 12px}.wn-day[open]{padding-bottom:10px}.wn-day summary{cursor:pointer;list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:10px 0}.wn-day summary::-webkit-details-marker{display:none}.wn-day summary::after{content:\"\u25BE\";margin-inline-start:auto;color:var(--muted);transition:transform .15s;order:2}.wn-day[open] summary::after{transform:rotate(180deg)}.wn-n{font-size:12px;font-weight:700;color:var(--text)}.wn-sub{order:3;flex-basis:100%;font-size:12px;color:var(--muted);line-height:1.4;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}#wn-all{background:none;border:1px solid var(--border);color:var(--text);border-radius:8px;padding:0 10px;height:32px;font:600 12px var(--font,inherit);cursor:pointer;margin-inline-start:auto;flex:none}.wn-date{display:inline-block;font:700 12px var(--font,inherit);letter-spacing:.04em;color:var(--orange,#f08c00);border:1px solid var(--orange,#f08c00);border-radius:999px;padding:2px 10px}" +
    ".wn-g{margin:10px 0 0}.wn-g h3{margin:0 0 4px;font-size:14px}.wn-g h3 a{color:inherit;text-decoration:none;border-bottom:1px dotted var(--muted)}" +
    ".wn-g ul{margin:0;padding:0;list-style:none;display:block}.wn-g li{padding:6px 0;border-bottom:1px solid var(--border);font-size:13px;line-height:1.5}" +
    ".wn-g li a{color:var(--text);text-decoration:none;display:block}.wn-g li a:hover{color:var(--orange,#f08c00)}@media(max-width:520px){.wn-g ul{grid-template-columns:1fr}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var bar = document.getElementById("topbar");
  if (!bar) return;
  var btn = document.createElement("button");
  btn.id = "wn-btn"; btn.type = "button"; btn.setAttribute("aria-haspopup", "dialog");
  btn.innerHTML = '<span class="wn-dot" aria-hidden="true"></span>' + esc(T.btn);
  var anchor = bar.querySelector(".night-toggle") || bar.querySelector('a[title]');
  bar.insertBefore(btn, anchor);
  // the date plus the number of updates that day, so an update added later the same day marks the button again
  var latest = WN.length ? WN[0].d + "#" + WN[0].g.reduce(function (n, g) { return n + (g.items || []).length; }, 0) : "";
  var seen = "";
  try { seen = localStorage.getItem("wn-seen") || ""; } catch (e) {}
  if (latest && seen !== latest) btn.classList.add("wn-new");
  var html = "";
  /* each date is a section that opens and closes; only the newest date starts open, so the list stays short */
  WN.forEach(function (day, di) {
    var n = 0, heads = [];
    day.g.forEach(function (g) { n += (g.items || []).length; heads.push(en ? g.en : g.he); });
    html += '<details class="wn-day"' + (di === 0 ? " open" : "") + '><summary><span class="wn-date">' + fmt(day.d) + '</span><span class="wn-n">' + esc(T.count(n)) + '</span><span class="wn-sub">' + esc(heads.join(" · ")) + "</span></summary>";
    day.g.forEach(function (g) {
      var t = esc(en ? g.en : g.he);
      var gu = g.u || (en ? "" : g.uhe);
      html += '<div class="wn-g"><h3>' + (gu ? '<a href="' + base + gu + '">' + t + "</a>" : t) + "</h3><ul>";
      (g.items || []).forEach(function (it) { var x = esc(en ? it.en : it.he), iu = it.u || (en ? "" : it.uhe); html += "<li>" + (iu ? '<a href="' + base + iu + '">' + x + "</a>" : x) + "</li>"; });
      html += "</ul></div>";
    });
    html += "</details>";
  });
  var ov = document.createElement("div");
  ov.id = "wn-ov";
  ov.innerHTML = '<div id="wn-box" role="dialog" aria-modal="true" aria-labelledby="wn-title" dir="' + (en ? "ltr" : "rtl") + '"><header><h2 id="wn-title">' + esc(T.title) + '</h2><button id="wn-all" type="button">' + esc(T.openAll) + '</button><button id="wn-x" type="button" aria-label="' + esc(T.close) + '">✕</button></header><div id="wn-body">' + html + "</div></div>";
  document.body.appendChild(ov);
  function open() { ov.classList.add("wn-open"); btn.classList.remove("wn-new"); try { localStorage.setItem("wn-seen", latest); } catch (e) {} document.getElementById("wn-x").focus(); }
  function close() { ov.classList.remove("wn-open"); btn.focus(); }
  // on a phone the search field takes the button's place while it is in use
  var gs = document.getElementById("gsearch");
  if (gs) { gs.addEventListener("focus", function () { btn.classList.add("wn-hide"); }); gs.addEventListener("blur", function () { setTimeout(function () { btn.classList.remove("wn-hide"); }, 150); }); }
  btn.addEventListener("click", open);
  document.getElementById("wn-x").addEventListener("click", close);
  var allBtn = document.getElementById("wn-all");
  allBtn.addEventListener("click", function () {
    var ds = ov.querySelectorAll("details.wn-day"), k, any = false;
    for (k = 0; k < ds.length; k++) { if (!ds[k].open) { any = true; } }
    for (k = 0; k < ds.length; k++) { ds[k].open = any; }
    allBtn.textContent = any ? T.closeAll : T.openAll;
  });
  ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ov.classList.contains("wn-open")) close(); });
})();
