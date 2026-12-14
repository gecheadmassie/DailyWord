/* Daily Word — shared data. Used by the app (index.html) and the notification worker (sw.js).
   To add a verse, copy one { ... } block inside VERSES and edit it. */
const VERSES=[
{
"ra": "መዝሙረ ዳዊት 23፥1",
"re": "Psalms 23:1",
"am": "እግዚአብሔር እረኛዬ ነው፥ የሚያሳጣኝም የለም።",
"en": "The LORD is my shepherd; I shall not want.",
"th": "trust",
"aa": "ብቻዎን አይደሉም፤ አልተረሱምም። ዛሬ ያለዎትን አንድ በረከት አስበው ስለ እርሱ ያመስግኑ።",
"ae": "You are not alone or forgotten. Today, name one blessing you already have and give thanks for it."
},
{
"ra": "መዝሙረ ዳዊት 46፥1",
"re": "Psalms 46:1",
"am": "አምላካችን መጠጊያችንና ኃይላችን፥ ባገኘን በታላቅ መከራም ረዳታችን ነው።",
"en": "God is our refuge and strength, a very present help in trouble.",
"th": "strength",
"aa": "ችግር ሲመጣ መጀመሪያ ወደ እግዚአብሔር ይሩጡ። ከመጨነቅዎ በፊት ይጸልዩ።",
"ae": "When trouble comes, run to God first, not last. Pray before you worry."
},
{
"ra": "መዝሙረ ዳዊት 121፥2",
"re": "Psalms 121:2",
"am": "ረዳቴ ሰማይና ምድርን ከሠራ ከእግዚአብሔር ዘንድ ነው።",
"en": "My help cometh from the LORD, which made heaven and earth.",
"th": "hope",
"aa": "ረዳትዎ ከችግርዎ ይበልጣል። ዓይንዎን ከችግሩ አንሥተው ሰማይና ምድርን ወደ ሠራው ያቅኑ።",
"ae": "Your help is bigger than your problem. Lift your eyes from the problem to the One who made heaven and earth."
},
{
"ra": "መዝሙረ ዳዊት 27፥1",
"re": "Psalms 27:1",
"am": "እግዚአብሔር ብርሃኔና መድኃኒቴ ነው፤ የሚያስፈራኝ ማን ነው? እግዚአብሔር የሕይወቴ መታመኛዋ ነው፤ የሚያስደነግጠኝ ማን ነው?",
"en": "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
"th": "courage",
"aa": "እግዚአብሔር ብርሃንዎ ሲሆን ፍርሃት ያንሳል። ሲያዘገዩት የነበረውን አንድ ነገር ዛሬ በድፍረት ይጀምሩ።",
"ae": "Fear shrinks when God is your light. Take one brave step today that you have been putting off."
},
{
"ra": "መዝሙረ ዳዊት 37፥5",
"re": "Psalms 37:5",
"am": "መንገድህን ለእግዚአብሔር አደራ ስጥ፥ በእርሱም ታመን፥ እርሱም ያደርግልሃል።",
"en": "Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.",
"th": "trust",
"aa": "ዕቅድዎን ለእግዚአብሔር አደራ ይስጡ፤ የእርስዎን ድርሻ በታማኝነት ይሥሩ፤ ውጤቱን ለእርሱ ይተዉ።",
"ae": "Hand your plans to God, do your part faithfully, and leave the outcome to Him."
},
{
"ra": "መዝሙረ ዳዊት 119፥105",
"re": "Psalms 119:105",
"am": "ሕግህ ለእግሬ መብራት፥ ለመንገዴ ብርሃን ነው።",
"en": "Thy word is a lamp unto my feet, and a light unto my path.",
"th": "wisdom",
"aa": "መንገዱን በሙሉ ማየት አያስፈልግዎትም፤ ቀጣዩን እርምጃ ብቻ። ዛሬ ከመወሰንዎ በፊት ጥቂት ጥቅሶችን ያንብቡ።",
"ae": "You don’t need to see the whole road, only the next step. Read a few verses before you decide anything today."
},
{
"ra": "ምሳሌ 3፥5",
"re": "Proverbs 3:5",
"am": "በፍጹም ልብህ በእግዚአብሔር ታመን፥ በራስህም ማስተዋል አትደገፍ፤",
"en": "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
"th": "trust",
"aa": "የእኛ ማስተዋል ውሱን ነው፤ የእግዚአብሔር ግን አይደለም። ነገሩ ባይገባዎትም በእርሱ ይታመኑ።",
"ae": "Our understanding is limited; God’s is not. When it doesn’t make sense, trust Him anyway."
},
{
"ra": "ምሳሌ 3፥6",
"re": "Proverbs 3:6",
"am": "በመንገድህ ሁሉ እርሱን እወቅ፥ እርሱም ጎዳናህን ያቀናልሃል።",
"en": "In all thy ways acknowledge him, and he shall direct thy paths.",
"th": "wisdom",
"aa": "በትንሽ ውሳኔዎችም እግዚአብሔርን ያስቡ፦ በንግግርዎ፣ በሥራዎ፣ በገንዘብዎ፣ በጊዜዎ።",
"ae": "Invite God into the small decisions too: your words, your work, your money, your time."
},
{
"ra": "ምሳሌ 16፥3",
"re": "Proverbs 16:3",
"am": "ሥራህን ለእግዚአብሔር አደራ ስጥ፥ አሳብህም ትጸናለች።",
"en": "Commit thy works unto the LORD, and thy thoughts shall be established.",
"th": "work",
"aa": "የዛሬውን ሥራዎን በአጭር ጸሎት ይጀምሩ፤ ለእግዚአብሔር እንደሚሠሩ አድርገው ይሥሩት።",
"ae": "Start today’s work with a short prayer, and do it as if you were doing it for the Lord."
},
{
"ra": "ምሳሌ 15፥1",
"re": "Proverbs 15:1",
"am": "የለዘበች መልስ ቍጣን ትመልሳለች ሸካራ ቃል ግን ቍጣን ታስነሣለች።",
"en": "A soft answer turneth away wrath: but grievous words stir up anger.",
"th": "peace",
"aa": "በቁጣ ከመመለስዎ በፊት ቆም ይበሉ፤ ድምፅዎን ዝቅ ያድርጉ። የለዘበ ቃል ብዙ ጠብን ያበርዳል።",
"ae": "Before you answer in anger, pause and soften your voice. Gentle words end many quarrels."
},
{
"ra": "ኤርምያስ 29፥11",
"re": "Jeremiah 29:11",
"am": "ለእናንተ የማስባትን አሳብ እኔ አውቃለሁ፤ ፍጻሜና ተስፋ እሰጣችሁ ዘንድ የሰላም አሳብ ነው እንጂ የክፉ ነገር አይደለም።",
"en": "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
"th": "hope",
"aa": "ታሪክዎ ገና አላለቀም። እግዚአብሔር ለእርስዎ ያለው አሳብ የሰላምና የተስፋ ነው።",
"ae": "Your story is not over. God’s thoughts toward you are of peace and hope."
},
{
"ra": "ኢያሱ 1፥9",
"re": "Joshua 1:9",
"am": "በምትሄድበት ሁሉ አምላክህ እግዚአብሔር ከአንተ ጋር ነውና ጽና፥ አይዞህ፤ አትፍራ፥ አትደንግጥ ብዬ አላዘዝሁህምን?",
"en": "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
"th": "courage",
"aa": "ድፍረት ፍርሃት አለመኖር አይደለም፤ እግዚአብሔር ከእርስዎ ጋር እንደሚሄድ ማወቅ ነው።",
"ae": "Courage is not the absence of fear; it is knowing that God goes with you."
},
{
"ra": "መዝሙረ ዳዊት 118፥24",
"re": "Psalms 118:24",
"am": "እግዚአብሔር የሠራት ቀን ይህች ናት፤ ሐሤትን እናድርግ፥ በእርስዋም ደስ ይበለን።",
"en": "This is the day which the LORD hath made; we will rejoice and be glad in it.",
"th": "joy",
"aa": "ዛሬ ስጦታ ነው። ደስታን ይምረጡ፤ ለሚያስፈልገውም ሰው ያካፍሉ።",
"ae": "Today is a gift. Choose joy, and share it with someone who needs it."
},
{
"ra": "መዝሙረ ዳዊት 56፥3",
"re": "Psalms 56:3",
"am": "እኔ ግን ፈራሁ በአንተም ታመንሁ።",
"en": "What time I am afraid, I will trust in thee.",
"th": "courage",
"aa": "መፍራት ሰዋዊ ነው። በዚያች ቅጽበት ፍርሃትዎን ወደ ጸሎት ይለውጡት።",
"ae": "Feeling afraid is human. In that moment, turn your fear into a prayer."
},
{
"ra": "መዝሙረ ዳዊት 147፥3",
"re": "Psalms 147:3",
"am": "ልባቸውን የቈሰሉትን ይፈውሳል፥ ሕማማቸውንም ይጠግናል።",
"en": "He healeth the broken in heart, and bindeth up their wounds.",
"th": "comfort",
"aa": "ሌሎች የማያዩትን ቁስል እግዚአብሔር ያያል። ዛሬ የተሰበረውን ልብዎን ወደ እርሱ ያምጡ።",
"ae": "God sees the hurt that no one else sees. Bring Him your broken places today."
},
{
"ra": "ምሳሌ 17፥17",
"re": "Proverbs 17:17",
"am": "ወዳጅ በዘመኑ ሁሉ ይወድዳል፤ ወንድምም ለመከራ ይወለዳል።",
"en": "A friend loveth at all times, and a brother is born for adversity.",
"th": "love",
"aa": "ከጎን የማይለይ ወዳጅ ይሁኑ። በችግር ውስጥ ያለን ሰው ዛሬ ይደውሉለት ወይም ይጠይቁት።",
"ae": "Be the friend who stays. Call or visit someone who is going through a hard time."
},
{
"ra": "ማቴዎስ 5፥9",
"re": "Matthew 5:9",
"am": "የሚያስተራርቁ ብፁዓን ናቸው፥ የእግዚአብሔር ልጆች ይባላሉና።",
"en": "Blessed are the peacemakers: for they shall be called the children of God.",
"th": "peace",
"aa": "በአካባቢዎ ጠብ ካለ፣ ሰላምን የሚያመጡት እርስዎ ይሁኑ።",
"ae": "Where there is conflict around you, be the one who brings peace."
},
{
"ra": "ማቴዎስ 5፥8",
"re": "Matthew 5:8",
"am": "ልበ ንጹሖች ብፁዓን ናቸው፥ እግዚአብሔርን ያዩታልና።",
"en": "Blessed are the pure in heart: for they shall see God.",
"th": "wisdom",
"aa": "ወደ ልብዎ የሚገባውን ይጠብቁ፦ የሚያዩትን፣ የሚሰሙትንና የሚያሰላስሉትን።",
"ae": "Guard what enters your heart: what you watch, what you hear and what you dwell on."
},
{
"ra": "ማቴዎስ 6፥33",
"re": "Matthew 6:33",
"am": "ነገር ግን አስቀድማችሁ የእግዚአብሔርን መንግሥት ጽድቁንም ፈልጉ፥ ይህም ሁሉ ይጨመርላችኋል።",
"en": "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
"th": "trust",
"aa": "ዛሬ እግዚአብሔርን ያስቀድሙ፤ ሌላው ሁሉ በቦታው ይገኛል።",
"ae": "Put God first today, and let everything else find its right place."
},
{
"ra": "ማቴዎስ 11፥28",
"re": "Matthew 11:28",
"am": "እናንተ ደካሞች ሸክማችሁ የከበደ ሁሉ፥ ወደ እኔ ኑ፥ እኔም አሳርፋችኋለሁ።",
"en": "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
"th": "comfort",
"aa": "ሁሉን ብቻዎን መሸከም የለብዎትም። ወደ እርሱ ይምጡ፤ ዕረፍትም ያገኛሉ።",
"ae": "You don’t have to carry everything alone. Come to Him and rest."
},
{
"ra": "ሉቃስ 1፥37",
"re": "Luke 1:37",
"am": "ለእግዚአብሔር የሚሳነው ነገር የለምና።",
"en": "For with God nothing shall be impossible.",
"th": "hope",
"aa": "ለእርስዎ የማይቻል የሚመስለው ለእግዚአብሔር የሚሳነው አይደለም። መጸለይዎን አያቋርጡ።",
"ae": "What seems impossible to you is not impossible to God. Keep praying."
},
{
"ra": "ዮሐንስ 3፥16",
"re": "John 3:16",
"am": "በእርሱ የሚያምን ሁሉ የዘላለም ሕይወት እንዲኖረው እንጂ እንዳይጠፋ እግዚአብሔር አንድያ ልጁን እስኪሰጥ ድረስ ዓለሙን እንዲሁ ወዶአልና።",
"en": "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
"th": "love",
"aa": "እጅግ ይወደዳሉ። ይህ ፍቅር ዛሬ ሌሎችን በሚይዙበት መንገድ ይታይ።",
"ae": "You are deeply loved. Let that love shape how you treat others today."
},
{
"ra": "ሮሜ 12፥12",
"re": "Romans 12:12",
"am": "በተስፋ ደስ ይበላችሁ፤ በመከራ ታገሡ፤ በጸሎት ጽኑ፤",
"en": "Rejoicing in hope; patient in tribulation; continuing instant in prayer;",
"th": "hope",
"aa": "በመጠበቅ ጊዜ ተስፋ፣ በከባድ ቀናት ትዕግሥት፣ በሁሉም ጊዜ ጸሎት።",
"ae": "Hope while you wait, patience in the hard days, and prayer all the way through."
},
{
"ra": "ሮሜ 12፥21",
"re": "Romans 12:21",
"am": "ክፉውን በመልካም አሸንፍ እንጂ በክፉ አትሸነፍ።",
"en": "Be not overcome of evil, but overcome evil with good.",
"th": "kindness",
"aa": "በደልን በመልካም ይመልሱ። መልካም ከክፉ ይበረታል።",
"ae": "Answer a wrong with a kindness. Good is stronger than evil."
},
{
"ra": "1ኛ ቆሮንቶስ 16፥14",
"re": "1 Corinthians 16:14",
"am": "በእናንተ ዘንድ ሁሉ በፍቅር ይሁን።",
"en": "Let all your things be done with charity.",
"th": "love",
"aa": "ዛሬ በቤትም ሆነ በሥራ የሚያደርጉትን ሁሉ በፍቅር ያድርጉት።",
"ae": "Whatever you do today, at home or at work, do it with love."
},
{
"ra": "ገላትያ 6፥2",
"re": "Galatians 6:2",
"am": "ከእናንተ እያንዳንዱ የአንዱን ሸክም ይሸከም እንዲሁም የክርስቶስን ሕግ ፈጽሙ።",
"en": "Bear ye one another’s burdens, and so fulfil the law of Christ.",
"th": "kindness",
"aa": "ዙሪያዎን ይመልከቱ፤ ከባድ ሸክም የተሸከመ ማን ነው? በትንሹም ቢሆን እርዳታ ያቅርቡ።",
"ae": "Look around: who is carrying a heavy load? Offer help, even in a small way."
},
{
"ra": "ፊልጵስዩስ 4፥13",
"re": "Philippians 4:13",
"am": "ኃይልን በሚሰጠኝ በክርስቶስ ሁሉን እችላለሁ።",
"en": "I can do all things through Christ which strengtheneth me.",
"th": "strength",
"aa": "የእርስዎ ኃይል ሊያልቅ ይችላል፤ የእርሱ ግን አያልቅም። የዛሬውን ሥራ ከእርሱ ጋር ይጋፈጡ።",
"ae": "Your strength may run out, but His does not. Face today’s task together with Him."
},
{
"ra": "ዕብራውያን 13፥8",
"re": "Hebrews 13:8",
"am": "ኢየሱስ ክርስቶስ ትናንትና ዛሬ እስከ ለዘላለምም ያው ነው።",
"en": "Jesus Christ the same yesterday, and to day, and for ever.",
"th": "trust",
"aa": "ሰዎችና ዘመናት ይለዋወጣሉ፤ ኢየሱስ ግን አይለወጥም። ሕይወትዎን በሚጸናው ላይ ይገንቡ።",
"ae": "People and seasons change, but Jesus does not. Build your life on what lasts."
},
{
"ra": "1ኛ ጴጥሮስ 5፥7",
"re": "1 Peter 5:7",
"am": "እርሱ ስለ እናንተ ያስባልና የሚያስጨንቃችሁን ሁሉ በእርሱ ላይ ጣሉት።",
"en": "Casting all your care upon him; for he careth for you.",
"th": "comfort",
"aa": "ጭንቀቶችዎን አንድ በአንድ በጸሎት ይንገሩት፤ በእርሱም ዘንድ ይተዉአቸው።",
"ae": "Name your worries one by one in prayer, and leave them with Him."
},
{
"ra": "1ኛ ዮሐንስ 4፥19",
"re": "1 John 4:19",
"am": "እርሱ አስቀድሞ ወዶናልና እኛ እንወደዋለን።",
"en": "We love him, because he first loved us.",
"th": "love",
"aa": "እርሱ አስቀድሞ ስለወደደን እንወዳለን። ፍቅርን ለማይጠብቀው ሰው ያሳዩ።",
"ae": "We love because He loved us first. Show love to someone who doesn’t expect it."
},
{
"ra": "1ኛ ዮሐንስ 4፥8",
"re": "1 John 4:8",
"am": "ፍቅር የሌለው እግዚአብሔርን አያውቅም፥ እግዚአብሔር ፍቅር ነውና።",
"en": "He that loveth not knoweth not God; for God is love.",
"th": "love",
"aa": "ፍቅር እግዚአብሔርን እንደምናውቅ ግልጽ ምልክት ነው። ዛሬ ሥራዎ ይመስክረው።",
"ae": "Love is the clearest sign that we know God. Let your actions show it today."
}
];
const PRAYERS=[
{
"am": "ጌታ ሆይ፥ ስለዚህ አዲስ ቀን አመሰግንሃለሁ። እርምጃዬን ምራ፥ አንደበቴን ጠብቅ፥ ሥራዬም አንተን ያክብር። አሜን።",
"en": "Lord, thank You for this new day. Guide my steps, guard my words, and let my work honor You. Amen."
},
{
"am": "ጌታ ሆይ፥ ዛሬ ለማገኛቸው ሰዎች ሁሉ ትዕግሥትንና ደግ ልብን ስጠኝ። አሜን።",
"en": "Lord, give me patience and a kind heart toward everyone I meet today. Amen."
},
{
"am": "ጌታ ሆይ፥ በዚህ ቀን አጋማሽ በአንተ አርፋለሁ። ኃይሌን አድስ፥ ሰላምህንም ስጠኝ። አሜን።",
"en": "Lord, in the middle of this day I rest in You. Renew my strength and give me Your peace. Amen."
},
{
"am": "ጌታ ሆይ፥ ዛሬ የታመሙትን፥ ያዘኑትንና የተቸገሩትን አስብ፤ አጽናናቸውም። አሜን።",
"en": "Lord, remember those who are sick, sad or in need today, and comfort them. Amen."
},
{
"am": "ጌታ ሆይ፥ ስለ ዛሬው በረከት አመሰግንሃለሁ። የበደልኩትን ይቅር በለኝ፥ ቤቴንና ቤተሰቤን ባርክ። አሜን።",
"en": "Lord, thank You for today’s blessings. Forgive me where I fell short, and bless my home and family. Amen."
},
{
"am": "ጌታ ሆይ፥ ይህችን ሌሊት በእጅህ አደራ እሰጣለሁ። በእንቅልፋችን ጠብቀን። አሜን።",
"en": "Lord, into Your hands I give this night. Watch over us while we sleep. Amen."
}
];
/* ---------- Reminders ---------- */
/* Recommended times if the user picks none: 9 AM, 11 AM, 1 PM, 3 PM, 6 PM, 9 PM */
const DEFAULT_REMINDERS=[{t:'09:00',k:'v',a:0},{t:'11:00',k:'v',a:0},{t:'13:00',k:'v',a:0},{t:'15:00',k:'p',a:0},{t:'18:00',k:'v',a:0},{t:'21:00',k:'p',a:0}];
/* Time of day: 0 morning, 1 late morning, 2 midday, 3 afternoon, 4 evening, 5 night */
function dwBucket(h){return h>=4&&h<10?0:h<12&&h>=10?1:h>=12&&h<14?2:h>=14&&h<17?3:h>=17&&h<20?4:5}
const GREET=[['☀️','እንደምን አደሩ','Good morning'],['🌤','መልካም ቀን','Have a blessed day'],['🕊️','የቀትር ዕረፍት','A midday pause'],['🍃','ትንሽ ቆም ይበሉ','Take a quiet moment'],['🌇','እንደምን አመሹ','Good evening'],['🌙','ደህና እደሩ','Good night']];
/* "15:00" → "3:00 PM" and Ethiopian time "ከሰዓት 9:00" */
function dwTimeEn(t){let[h,m]=t.split(':').map(Number);const ap=h<12?'AM':'PM';h=h%12||12;return `${h}:${String(m).padStart(2,'0')} ${ap}`}
function dwTimeAm(t){const[h,m]=t.split(':').map(Number);const eh=((h+6)%12)||12,p=h>=6&&h<12?'ጠዋት':h===12?'ቀን':h>12&&h<18?'ከሰዓት':h===18?'ማታ':h>18?'ምሽት':'ሌሊት';return `${p} ${eh}:${String(m).padStart(2,'0')}`}
function dwDayIdx(now){return (now.getDate()-1)%VERSES.length}
/* i = position of this reminder in the day's list, so each reminder gets a different verse */
function dwVerseIdx(i,now){return (dwDayIdx(now)+i*5)%VERSES.length}
/* Builds the notification. k: 'v' verse+advice | 'p' prayer. lang: 'b' both | 'a' Amharic | 'e' English. name: optional */
function dwNote(r,lang,name,now){
 const h=+String(r.t||'09:00').slice(0,2),b=dwBucket(h),g=GREET[b],a=lang!=='e',e=lang!=='a';
 const nm=name?String(name).slice(0,24):'',hi=(a?g[1]+(nm?'፣ '+nm:''):'')+(a&&e?' · ':'')+(e?g[2]+(nm&&!a?', '+nm:''):'');
 if(r.k==='p'){const p=PRAYERS[b];
  return {title:'🙏 '+(a?'የጸሎት ሰዓት':'')+(a&&e?' · ':'')+(e?'Time to pray':'')+(nm?' — '+nm:''),
   body:[a?p.am:'',e?p.en:''].filter(Boolean).join('\n\n'),tag:'dw-'+r.t,url:'./#p'+b}}
 const i=dwVerseIdx(r.i||0,now),v=VERSES[i];
 return {title:g[0]+' '+hi,
  body:[a?v.am+' — '+v.ra+'\n💡 '+v.aa:'',e?v.en+' — '+v.re+'\n💡 '+v.ae:''].filter(Boolean).join('\n\n'),tag:'dw-'+r.t,url:'./#v'+i}}
/* compact form sent to the server: "0900v0,1500p1" (time, kind, alarm) */
function dwPack(list){return list.map(r=>r.t.replace(':','')+r.k+(r.a?1:0)).join(',')}
