export type Locale = "en" | "ar";
export const homePath = (locale: Locale) => (locale === "ar" ? "/ar" : "/");
export const projectPath = (locale: Locale, slug: string) =>
  `${locale === "ar" ? "/ar" : ""}/projects/${slug}`;

const arabic: Record<string, string> = {
  "Explore {name} browser demo": "استكشف ديمو {name}",
  "PROJECT OVERVIEW": "نظرة على المشروع",
  "Project overview": "نظرة على المشروع",
  "All projects": "كل المشاريع",
  "Full stack": "Full Stack",
  "Local first": "بيانات محلية",
  "Creative tools": "أدوات إبداعية",
  "Filter projects by type": "فلترة المشاريع حسب النوع",
  Technology: "التقنية",
  "All technologies": "كل التقنيات",
  "{count} of {total} projects": "{count} من {total} مشاريع",
  "Reset filters": "امسح الفلاتر",
  "No projects match this combination.": "مفيش مشروع مطابق للاختيارات دي.",
  "Try another technology or clear the filters to explore all projects.":
    "جرّب تقنية تانية أو امسح الفلاتر عشان تشوف كل المشاريع.",
  "Show all projects": "اعرض كل المشاريع",
  "WHAT I CAN HELP WITH": "أقدر أساعدك في إيه؟",
  "From a useful idea to a working product.": "من فكرة مفيدة لمنتج شغّال.",
  "Discuss your project": "نتكلم عن مشروعك",
  "Interfaces that feel considered.": "واجهات بتفاصيل مدروسة.",
  "Responsive React and Next.js interfaces, accessible components, and clear interaction states.":
    "واجهات React وNext.js مناسبة لكل الشاشات، بمكونات سهلة الاستخدام وحالات تفاعل واضحة.",
  "See the messaging workspace": "شوف واجهة المحادثات",
  "Applications beyond the screen.": "تطبيقات متكاملة ورا الشاشة.",
  "Full stack workflows connecting the interface to APIs, relational data, and real time updates.":
    "مسارات Full Stack بتربط الواجهة بخدمات API والبيانات العلائقية والتحديثات الفورية.",
  "Explore the system decisions": "استكشف قرارات بناء النظام",
  "Useful, even without a connection.": "مفيد حتى من غير اتصال.",
  "Local data, offline workflows, and browser based tools that keep personal information on the device.":
    "بيانات محلية ومسارات بتشتغل دون اتصال وأدوات داخل المتصفح بتخلي المعلومات الشخصية على الجهاز.",
  "Explore local processing": "استكشف المعالجة المحلية",
  "BEHIND THE INTERFACE": "ورا الواجهة",
  "How the pieces connect.": "أجزاء النظام بتتصل إزاي؟",
  "Try browser demo": "جرّب الديمو",
  "BROWSER DEMO AVAILABLE": "ديمو تفاعلي متاح",
  "Browser demo · Local sample data":
    "ديمو داخل المتصفح · بيانات تجريبية محلية",
  "Sharing image": "صورة المشاركة",
  "Open {name} sharing image": "افتح صورة مشاركة {name}",
  "Published projects link to their live sites. Imessage and ClinicBook also have public browser sandboxes with sample data. These previews keep data on the visitor’s device; they do not demonstrate the complete backend or real payments.":
    "المشاريع المنشورة ليها روابط مباشرة. Imessage وClinicBook ليهم ديموهات داخل المتصفح ببيانات تجريبية. البيانات بتفضل على جهاز الزائر، والديموهات لا تعرض الخادم الكامل أو مدفوعات حقيقية.",

  "Send a request to explore the response.":
    "ابعت طلب تجريبي عشان تشوف الاستجابة.",
  "Local-first team messaging with reliable delivery":
    "تواصل للفِرق مع حفظ محلي وتسليم موثوق",
  "A team messaging platform with workspaces, channels, direct conversations, threads, and a durable offline outbox. Combines ordered PostgreSQL messages, idempotent retries, event-based sync, and Redis-backed real-time delivery across API nodes.":
    "منصة تواصل بمساحات عمل وقنوات ومحادثات خاصة وردود مترابطة، مع قائمة إرسال محفوظة أثناء انقطاع الشبكة. تجمع ترتيب الرسائل في PostgreSQL، وإعادة المحاولة بدون تكرار، ومزامنة الأحداث، وتوصيل فوري بين خوادم API باستخدام Redis.",
  "باب الإتقان — local-first Quran memorization & retention":
    "باب الإتقان — حفظ القرآن ومراجعته على جهازك",
  "A privacy-first, offline-capable platform for Quran memorizers. Recitation is measured by on-device speech recognition (sherpa-onnx), reviews are scheduled with FSRS, and audio never leaves the device.":
    "منصة لحفظ القرآن تهتم بالخصوصية وتدعم العمل دون اتصال. تستخدم التعرف المحلي على الصوت عبر sherpa-onnx، وجدولة المراجعات باستخدام FSRS، مع بقاء التسجيلات على الجهاز.",
  "نقلة — Arabic chess coaching with Stockfish":
    "نقلة — مدرب شطرنج عربي باستخدام Stockfish",
  "A browser chess coach powered by Stockfish 19 through WebAssembly and a Web Worker. Combines move analysis, Arabic tactical explanations, adaptive practice, and spaced review, with progress saved on the device and games exportable as PGN.":
    "مدرب شطرنج داخل المتصفح يستخدم Stockfish 19 عبر WebAssembly وWeb Worker. يجمع تحليل النقلات والشرح العربي للأفكار التكتيكية والتدريب المتكيّف والمراجعة المتباعدة، مع حفظ التقدم على الجهاز وتصدير المباريات بصيغة PGN.",
  "Clinic appointments, from booking to follow-up":
    "مواعيد العيادات من الحجز للمتابعة",
  "A full stack clinic booking platform with patient, doctor, and admin dashboards. Combines schedule-based availability, booking conflict protection, real-time notifications, and a demo payment flow with signed webhooks.":
    "منصة لحجز مواعيد العيادات بلوحات للمريض والطبيب والإدارة. تجمع حساب المواعيد المتاحة، والحماية من تعارض الحجوزات، والإشعارات الفورية، ومسار دفع تجريبي بإشعارات webhook موقعة.",
  "Knowledge OS — spaced repetition & study hub":
    "مساحة للمذاكرة والمراجعة المتباعدة",
  "A knowledge OS built around subjects, decks and focus sessions. Runs fully offline on-device with IndexedDB, works as an installable PWA, and syncs nothing to a server.":
    "مساحة لتنظيم المواد وبطاقات المراجعة وجلسات التركيز. تعمل محليًا باستخدام IndexedDB، وقابلة للتثبيت كتطبيق PWA، دون مزامنة البيانات لخادم.",
  "SVG logo motion studio — 20 templates & browser video export":
    "استوديو تحريك شعارات SVG وتصدير الفيديو داخل المتصفح",
  "A client-side SVG logo motion studio with 20 procedural templates, geometry analysis, and bilingual EN/AR support. Customize colors, timing and framing, then export video or transparent frames locally in your browser.":
    "استوديو لتحريك شعارات SVG باستخدام ٢٠ قالبًا وتحليل الشكل، مع دعم العربي والإنجليزي. خصّص الألوان والتوقيت والإطار، وصدّر الفيديو أو الإطارات الشفافة محليًا داخل متصفحك.",
  "Installment & payment management": "قسطك — إدارة الأقساط والمدفوعات",
  "قسطك — a bilingual (Arabic-first) platform that helps merchants manage installments: tracking, collection priorities, risk analysis, and contracts. Built offline-first.":
    "منصة تبدأ بالعربية وتساعد التجار على إدارة الأقساط، من التتبع وأولويات التحصيل لتحليل المخاطر والعقود، مع دعم العمل دون اتصال.",
  "سند — internet issue evidence & complaint tracking":
    "سند — توثيق مشاكل الإنترنت ومتابعة الشكاوى",
  "A local-first tool for documenting internet issues in Egypt. Records connection measurements, saves dated photo evidence, tracks provider complaint numbers, and prepares printable reports, with records stored on the device.":
    "أداة محلية لتوثيق مشاكل الإنترنت في مصر. تسجّل قياسات الاتصال، وتحفظ صور الأدلة بالتاريخ، وتتابع أرقام شكاوى الشركات، وتجهّز تقارير للطباعة، مع حفظ السجلات على الجهاز.",
  "Local-first booking & client management workspace":
    "مساحة محلية لإدارة الحجوزات والعملاء",
  "A local-first booking and client management workspace with presets for clinics, gyms, freelancers, and salons. Keeps schedules, client details, and daily operations on-device in your browser with no account or cloud sync required.":
    "مساحة لإدارة الحجوزات والعملاء بإعدادات تناسب العيادات والصالات الرياضية والمستقلين والصالونات. تحفظ المواعيد وبيانات العملاء والعمليات اليومية على جهازك داخل المتصفح، دون حساب أو مزامنة سحابية.",
  "Offline-first life console — routines, money & goals":
    "مساحة يومية للعادات والفلوس والأهداف",
  "An offline-first life console: routines, money and goals, with a coach that reads the record. Built as a fast React + Vite app that keeps working without a network.":
    "تطبيق يعمل دون اتصال لتنظيم الروتين والمال والأهداف، مع مساعد يستند للسجل. مبني باستخدام React وVite ويستمر في العمل عند انقطاع الشبكة.",
  "What do you focus on?": "بتركّز على إيه؟",
  "Frontend first full stack development. I build polished products, developer tools, and web applications, with a focus on useful interfaces and local data.":
    "تطوير Full Stack باهتمام خاص بالواجهات. ببني منتجات وتطبيقات ويب وأدوات للمطورين، مع التركيز على واجهات مفيدة وبيانات محلية.",
  "What is your learning background?": "إيه خلفيتك في التعلّم؟",
  "My credentials include six IBM SkillsBuild certificates, three Claude Academy badges, the University of Helsinki’s Full Stack Open Next.js course, and Python fundamentals at Damanhour University.":
    "شهاداتي بتشمل ست شهادات من IBM SkillsBuild، وثلاث شارات من Claude Academy، وكورس Next.js من Full Stack Open بجامعة هلسنكي، وأساسيات Python بجامعة دمنهور.",
  "Are these credentials verifiable?": "ممكن أتحقق من الشهادات؟",
  "Yes. Each IBM credential and Claude Academy badge links to its verification page. You can also preview and open the original certificate and badge files in the credentials section.":
    "أيوه، كل شهادة IBM وشارة Claude Academy ليها رابط تحقق. وتقدر تشوف الشهادات والشارات الأصلية من قسم الشهادات.",
  "Are the projects still being developed?": "المشاريع لسه بتتطوّر؟",
  "Yes. My projects continue to evolve. Published projects link to their live sites, with source code where a public repository is available. Imessage and ClinicBook link to GitHub; ClinicBook is not deployed yet.":
    "أيوه، المشاريع بتتطوّر باستمرار. المشاريع المنشورة ليها روابط مباشرة، والكود متاح لما يكون فيه مستودع عام. Imessage وClinicBook ليهم روابط GitHub، وClinicBook لسه غير منشور.",
  "What was the NASA Space Apps experience?": "إيه تجربة NASA Space Apps؟",
  "I participated in the 2026 NASA Space Apps Challenge. My participation certificate recognizes efforts to address challenges on Earth and in space.":
    "شاركت في تحدي NASA Space Apps لعام ٢٠٢٦، وشهادة المشاركة بتوثّق المساهمة في العمل على تحديات مرتبطة بالأرض والفضاء.",
  "What kind of projects do you build?": "بتبني مشاريع من أي نوع؟",
  "My projects include Imessage for team messaging, Quran Cognitive OS for memorization, Naqla for chess coaching, ClinicBook for clinic appointments, Ruvren for studying, Kinetix Studio for SVG animation, Qestak for installments, Sanad for internet issue evidence, atelier.os for bookings, and Ledger for routines and finances.":
    "مشاريعي بتشمل Imessage لتواصل الفرق، وQuran Cognitive OS للحفظ، ونقلة للشطرنج، وClinicBook للعيادات، وRuvren للمذاكرة، وKinetix Studio لتحريك SVG، وقسطك للأقساط، وسند لتوثيق مشاكل الإنترنت، وatelier.os للحجوزات، وLedger للعادات والمال.",
  "How can we start a conversation?": "نتواصل إزاي؟",
  "Email me at newmosaeed@gmail.com or connect on LinkedIn. You can also explore my code and open a project discussion on GitHub.":
    "ابعتلي على newmosaeed@gmail.com أو اتواصل معايا على LinkedIn. تقدر كمان تستكشف الكود وتبدأ نقاش على GitHub.",

  "Muhammad Said": "محمد سعيد",
  "Muhammad Said home": "الصفحة الرئيسية لمحمد سعيد",
  "Independent web developer": "مطور ويب مستقل",
  "Main navigation": "التنقل الرئيسي",
  Work: "أعمالي",
  About: "عنّي",
  Credentials: "الشهادات",
  Contact: "تواصل",
  "Let’s talk": "نتكلم",
  "Skip to content": "انتقل للمحتوى",
  "DEVELOPER. THINKER. ALWAYS A LEARNER.": "مطور. فضولي. وباتعلّم كل يوم.",
  "Good ideas.": "أفكار مفيدة.",
  Thoughtfully: "بتفاصيل",
  "built.": "مدروسة.",
  "I’m Muhammad Said. I turn curiosity into useful digital experiences, from the first interaction to the logic behind it.":
    "أنا محمد سعيد. بحوّل فضولي لتجارب رقمية مفيدة، من أول تفاعل لحد المنطق اللي بيشغّلها.",
  "Explore my work": "شوف أعمالي",
  "A little code.": "شوية كود.",
  "A lot of intention.": "واهتمام بكل تفصيلة.",
  "THINK IT. BUILD IT. MAKE IT BETTER.": "فكّر. ابنِ. وحسّن.",
  "MS / IDENTITY": "MS / الهوية",
  "A foundation built on": "أساسه التعلّم",
  "learning by doing.": "بالتطبيق والتجربة.",
  "View credentials": "شوف الشهادات",
  "SELECTED WORK": "مشاريع مختارة",
  "Ideas out in the world.": "أفكار اتحوّلت لمنتجات.",
  "More on GitHub": "المزيد على GitHub",
  "IN ACTIVE DEVELOPMENT": "قيد التطوير",
  "NOT DEPLOYED": "غير منشور",
  "SOURCE AVAILABLE": "الكود متاح",
  "View live site": "افتح الموقع",
  "View source": "شوف الكود",
  "Read project story": "تفاصيل المشروع",
  "Watch demo": "شوف الديمو",
  "Visit {name} live website": "افتح موقع {name}",
  "Explore {name} source code on GitHub": "شوف كود {name} على GitHub",
  "Open {name} live site": "افتح موقع {name}",
  "View {name} source code": "شوف كود {name}",
  "{name} technologies": "تقنيات {name}",
  "A LITTLE ABOUT ME": "اعرفني أكتر",
  "The person": "الشخص",
  "behind the pixels.": "ورا التفاصيل.",
  "Developer & curious human": "مطور وفضولي بطبعي",
  "I like making complicated things feel simple. And making simple things feel considered.":
    "بحب أخلي الحاجات المعقدة بسيطة، وأدي الحاجات البسيطة الاهتمام اللي تستحقه.",
  "I’m a frontend first full stack developer. I build polished products, developer tools, and web applications, from responsive interfaces to local data and the services behind them.":
    "أنا مطور Full Stack باهتمام خاص بالواجهات. ببني تطبيقات وأدوات للمطورين، من واجهات مناسبة لكل الشاشات لحد تخزين البيانات والخدمات اللي وراها.",
  "Learning is part of my process. From IBM SkillsBuild and Claude Academy to Full Stack Open and NASA Space Apps, I keep finding new ways to turn what I know into something useful.":
    "التعلّم جزء من طريقتي. من IBM SkillsBuild وClaude Academy لحد Full Stack Open وNASA Space Apps، بحاول أطبّق اللي بتعلّمه في حاجات مفيدة.",
  "CONTINUOUSLY LEARNING": "رحلة تعلّم مستمرة",
  "Curiosity, with credentials.": "فضول وراه تعلّم.",
  "{count} milestones. One ongoing journey.": "{count} محطة في رحلة مكملة.",
  "Explore the learning behind the work.": "شوف التعلّم اللي ورا الشغل.",
  "Original certificates and badges included. IBM and Claude Academy credentials link directly to verification.":
    "الشهادات والشارات الأصلية متاحة، وشهادات IBM وClaude Academy ليها روابط تحقق مباشرة.",
  "HAVE SOMETHING IN MIND?": "عندك فكرة؟",
  "Good things start": "كل حاجة حلوة",
  "with a hello.": "بتبدأ بسلام.",
  "An idea, a collaboration, or a conversation.": "فكرة، تعاون، أو حتى نقاش.",
  "I’d love to hear what you’re thinking.": "يسعدني أسمع اللي بتفكّر فيه.",
  "DROP ME A LINE": "ابعتلي رسالة",
  "Built with care.": "مبني باهتمام.",
  "Always room to grow.": "ودايمًا فيه مجال نتطور.",
  "A SIMPLE APPROACH": "طريقة بسيطة",
  "Stay curious. Build with intention. Make something that makes a difference.":
    "خليك فضولي. ابنِ باهتمام. واعمل حاجة ليها أثر.",
  "THE WAY I LIKE TO WORK.": "دي الطريقة اللي بحب أشتغل بيها.",
  "THE PLAYGROUND": "مساحة للتجربة",
  "A little room to experiment.": "جرّب بنفسك.",
  "GO ON. TRY SOMETHING.": "اختار تجربة وابدأ.",
  "BEFORE YOU ASK": "قبل ما تسأل",
  "A few more things.": "حاجات تحب تعرفها.",
  "© 2026 Muhammad Said. Made with intention.":
    "© ٢٠٢٦ محمد سعيد. مبني باهتمام.",
  "Back to top": "ارجع لفوق",
  "Close navigation": "اقفل القائمة",
  "Open navigation": "افتح القائمة",
  "Mobile navigation": "قائمة التنقل",
  "Filter credentials": "تصفية الشهادات",
  "All credentials": "كل الشهادات",
  "Beyond IBM": "شهادات أخرى",
  "{count} credentials": "{count} شهادة",
  "Preview {title} certificate": "اعرض شهادة {title}",
  "View certificate": "اعرض الشهادة",
  "Close certificate preview": "اقفل عرض الشهادة",
  "Open original": "افتح الأصل",
  "Verify credential": "تحقق من الشهادة",
  "Certificate collection": "مجموعة الشهادات",
  "Scroll down to explore": "انزل لتستعرض الشهادات",
  "Explore the certificates": "استعرض الشهادات",
  "Previous certificates": "الشهادات السابقة",
  "Next certificates": "الشهادات التالية",
  "Choose interactive demo": "اختار تجربة تفاعلية",
  "Interface lab": "معمل الواجهات",
  "Response explorer": "مستكشف الاستجابات",
  "INTERACTIVE PORTFOLIO DEMO": "تجربة تفاعلية داخل البورتفليو",
  "Good design fits. Everywhere.": "تصميم مناسب لكل شاشة.",
  "A little logic behind the interface.": "شوية منطق ورا الواجهة.",
  "A small experiment in responsive layouts. Change the viewport and theme to see an interface adapt in real time.":
    "تجربة صغيرة للتصميم المتجاوب. غيّر حجم الشاشة والمظهر وشوف الواجهة بتتكيّف فورًا.",
  "Explore the shape of a JSON response. This local demo shows how structured data can become a clear, readable interface.":
    "استكشف استجابة JSON. التجربة المحلية دي بتوضح إزاي البيانات المنظمة تتحوّل لواجهة واضحة.",
  "Use light theme": "المظهر الفاتح",
  "Use dark theme": "المظهر الداكن",
  "LOCAL DEMO": "تجربة محلية",
  "Demo viewport size": "حجم شاشة التجربة",
  Mobile: "موبايل",
  Tablet: "تابلت",
  Desktop: "كمبيوتر",
  "Made to adapt.": "مرن بطبيعته.",
  "SMALL DETAILS. BIG DIFFERENCE.": "تفاصيل صغيرة. فرق كبير.",
  "A space for": "مساحة",
  "good ideas.": "للأفكار الحلوة.",
  "Thoughtfully built": "مبني باهتمام",
  Light: "فاتح",
  Dark: "داكن",
  layout: "عرض",
  theme: "مظهر",
  "Clear response": "امسح الاستجابة",
  "Send demo request": "جرّب الطلب",
  "Click “Send demo request” to explore a response.":
    "اضغط «جرّب الطلب» عشان تشوف الاستجابة.",
  "Sample data · Runs locally in your browser":
    "بيانات تجريبية · شغالة محليًا في متصفحك",
  "MY TOOLKIT": "الأدوات اللي بستخدمها",
  "The right tool for the idea.": "لكل فكرة أداتها المناسبة.",
  "Skill categories": "مجموعات المهارات",
  Frontend: "الواجهات",
  Backend: "الخدمات",
  Database: "البيانات",
  Tools: "الأدوات",
  "Infrastructure & Tools": "البنية والأدوات",
  "App Router foundation across Next.js apps":
    "أساس التوجيه في تطبيقات Next.js",
  "Component architecture across the board":
    "بناء الواجهات بمكونات قابلة لإعادة الاستخدام",
  "Strict types everywhere, no JS escape hatches": "أنواع TypeScript الصارمة",
  "Design system + utility styling": "تنسيق الواجهات ونظام التصميم",
  "Client state in Ruvren, atelier.os, and Kinetix Studio":
    "حالة الواجهة في Ruvren وatelier.os وKinetix Studio",
  "IndexedDB wrapper — the offline layer": "تخزين محلي باستخدام IndexedDB",
  "Scripts, tooling, and services": "سكربتات وأدوات وخدمات",
  "JavaScript runtime for servers & tooling":
    "تشغيل JavaScript للخوادم والأدوات",
  "HTTP servers and REST services": "خوادم HTTP وخدمات REST",
  "Interface design for client–server apps":
    "تصميم واجهات اتصال بين العميل والخادم",
  "Type-safe ORM for relational data": "ORM للبيانات العلائقية بأنواع آمنة",
  "Postgres platform + auth": "منصة Postgres وتسجيل الدخول",
  "Relational storage": "تخزين البيانات العلائقية",
  "Version control discipline": "إدارة إصدارات الكود",
  "Code hosting, actions, collaboration": "استضافة الكود والتعاون والأتمتة",
  "Static & frontend hosting": "استضافة المواقع والواجهات",
  "Primary hosting for the portfolio and live web apps":
    "استضافة البورتفليو والتطبيقات المنشورة",
  "Daily driver + deployment environments": "بيئة العمل اليومية والنشر",
  "Cross-platform development": "تطوير عبر أنظمة مختلفة",
  "Reduced motion enabled": "تقليل الحركة مفعّل",
  "Enable animations": "شغّل الحركة",
  "Pause animations": "وقّف الحركة",
  "Reduced motion is enabled in your system settings":
    "تقليل الحركة مفعّل من إعدادات النظام",
  "Reduced motion": "حركة مخفّضة",
  "Motion off": "الحركة متوقفة",
  "Motion on": "الحركة شغّالة",
  "LET’S BUILD SOMETHING USEFUL": "نبني حاجة مفيدة سوا",
  "Open to the next opportunity.": "جاهز للفرصة الجاية.",
  "Frontend and full stack work, from interface details to the services behind them.":
    "شغل Frontend وFull Stack، من تفاصيل الواجهة للخدمات اللي وراها.",
  "Discuss an opportunity": "نتكلم عن فرصة",
  "PROJECT STORIES": "تفاصيل المشاريع",
  "Back to projects": "ارجع للمشاريع",
  "The problem": "المشكلة",
  "My contribution": "مساهمتي",
  "Technical decisions": "القرارات التقنية",
  "Challenges and tradeoffs": "التحديات والاختيارات",
  "What it delivers": "النتيجة",
  "Explore the code": "استكشف الكود",
  "Project walkthrough": "جولة في المشروع",
  "Local interface demo with sample data. No public backend or server delivery is shown.":
    "عرض محلي للواجهة ببيانات تجريبية. الفيديو لا يعرض خادمًا منشورًا أو توصيل رسائل عبر الخادم.",
  "Local walkthrough with seeded sample accounts and simulated payments. Not a public deployment.":
    "عرض محلي بحسابات تجريبية ومدفوعات محاكاة. المشروع غير منشور للعامة.",
  "Video transcript": "وصف محتوى الفيديو",
  "More project stories": "تفاصيل مشاريع تانية",
  "Sources and further reading": "المصادر وتفاصيل أكتر",
  "Source available · Local demo": "الكود متاح · ديمو محلي",
  "Live beta": "نسخة تجريبية منشورة",
  "Live application": "تطبيق منشور",
};

export function translate(
  locale: Locale,
  text: string,
  values?: Record<string, string | number>,
): string {
  let result = locale === "ar" ? (arabic[text] ?? text) : text;
  for (const [key, value] of Object.entries(values ?? {}))
    result = result.replaceAll(`{${key}}`, String(value));
  return result;
}
export const localize =
  (locale: Locale) =>
  (text: string, values?: Record<string, string | number>) =>
    translate(locale, text, values);
