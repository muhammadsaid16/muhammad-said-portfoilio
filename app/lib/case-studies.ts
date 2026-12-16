import type { Locale } from "./localization";

type Text = { en: string; ar: string };
export type CaseStudy = {
  slug: string;
  intro: Text;
  problem: Text;
  contribution: Text;
  decisions: { title: Text; body: Text }[];
  tradeoff: Text;
  outcome: Text;
  flow: Text[];
  sources: { label: string; url: string }[];
};
const text = (en: string, ar: string): Text => ({ en, ar });
export const inLanguage = (value: Text, locale: Locale) => value[locale];

export const caseStudies: CaseStudy[] = [
  {
    slug: "imessage",
    intro: text(
      "Keeping team conversations usable when the connection is unreliable.",
      "محادثات فريق تفضل قابلة للاستخدام حتى مع اتصال غير مستقر.",
    ),
    problem: text(
      "A chat interface can look instant while losing work during a disconnect. Retries can duplicate messages, and reconnecting can miss edits to older messages. The challenge was to connect a responsive workspace to durable message history.",
      "واجهة المحادثة ممكن تبان سريعة، لكنها تفقد شغلك مع انقطاع الشبكة. إعادة المحاولة ممكن تكرّر الرسائل، والرجوع للاتصال ممكن يفوّت تعديلات قديمة. التحدي كان ربط واجهة سريعة بسجل رسائل محفوظ وقابل للمزامنة.",
    ),
    contribution: text(
      "Built the workspace interface and messaging flows across the Next.js client and NestJS services: channels, direct conversations, threads, a local cache, and an offline outbox.",
      "بنيت واجهة مساحة العمل ومسارات المحادثة بين عميل Next.js وخدمات NestJS: القنوات والمحادثات الخاصة والردود المترابطة والتخزين المحلي وقائمة الإرسال دون اتصال.",
    ),
    decisions: [
      {
        title: text("Save before sending", "احفظ قبل الإرسال"),
        body: text(
          "Dexie stores outgoing messages before a network attempt. A stable client message ID lets retries reconcile with the same server message.",
          "Dexie بيحفظ الرسالة قبل محاولة إرسالها. معرّف ثابت للرسالة بيسمح بربط المحاولات المتكررة بنفس الرسالة على الخادم.",
        ),
      },
      {
        title: text(
          "Separate message order from change order",
          "افصل ترتيب الرسائل عن ترتيب التغييرات",
        ),
        body: text(
          "PostgreSQL keeps distinct message and event cursors, so an edit or deletion remains discoverable after the original message has already synced.",
          "PostgreSQL بيحفظ مؤشرات منفصلة للرسائل والأحداث، عشان التعديل أو الحذف يفضل قابل للمزامنة حتى لو الرسالة الأصلية وصلت قبل كده.",
        ),
      },
      {
        title: text(
          "Recover beyond the socket",
          "استرجاع يتجاوز الاتصال الفوري",
        ),
        body: text(
          "Socket.IO and Redis provide live fanout; event reconciliation repairs missed updates. A live connection alone is not treated as proof that every change arrived.",
          "Socket.IO وRedis بيوصلوا التحديثات الفورية، ومزامنة الأحداث بتصلّح اللي فات. مجرد وجود اتصال مفتوح مش دليل إن كل تحديث وصل.",
        ),
      },
    ],
    tradeoff: text(
      "Offline storage improves continuity but retains a device cache. The local demo uses sample data and does not demonstrate backend delivery. Full server operation needs PostgreSQL, Redis, and configured authentication.",
      "التخزين المحلي بيحافظ على استمرارية الاستخدام، لكنه بيحتفظ بنسخة على الجهاز. الديمو المحلي ببيانات تجريبية ولا يثبت توصيل الخادم. التشغيل الكامل محتاج PostgreSQL وRedis وإعداد تسجيل الدخول.",
    ),
    outcome: text(
      "A team workspace with explicit queued states and a recovery path for interrupted conversations. The repository contains the server implementation and verification procedures; the walkthrough below focuses on the local interface.",
      "مساحة للفريق بحالات إرسال واضحة ومسار لاستعادة المحادثات بعد الانقطاع. المستودع فيه تنفيذ الخادم وخطوات التحقق، والفيديو هنا بيركّز على الواجهة المحلية.",
    ),
    flow: [
      text("Compose", "اكتب"),
      text("Dexie outbox", "قائمة Dexie"),
      text("NestJS + PostgreSQL", "NestJS + PostgreSQL"),
      text("Event sync", "مزامنة الأحداث"),
    ],
    sources: [
      {
        label: "Architecture & setup",
        url: "https://github.com/muhammadsaid16/Imessage#architecture",
      },
      {
        label: "Reliability & operations",
        url: "https://github.com/muhammadsaid16/Imessage/blob/main/docs/operations.md",
      },
    ],
  },
  {
    slug: "quran-cognitive-os",
    intro: text(
      "A private practice space for Quran recall, with speech assessment on the device.",
      "مساحة لحفظ القرآن ومراجعته بخصوصية، مع تقييم الصوت على الجهاز.",
    ),
    problem: text(
      "Memorization needs recall practice and timely review. A voice workflow also raises a privacy question: where does the recitation go? This project brings recall, local assessment, and a review queue into one interface.",
      "الحفظ محتاج استرجاع ومراجعة في الوقت المناسب. والتعامل مع الصوت بيطرح سؤال عن الخصوصية: التسجيل بيروح فين؟ المشروع بيجمع الاسترجاع والتقييم المحلي وقائمة المراجعة في واجهة واحدة.",
    ),
    contribution: text(
      "Developed a memorization workspace that combines the Mushaf interface, recitation sessions, on device speech processing, and scheduled review.",
      "طوّرت مساحة للحفظ بتجمع واجهة المصحف وجلسات التسميع ومعالجة الصوت محليًا والمراجعة المجدولة.",
    ),
    decisions: [
      {
        title: text("Process recitation locally", "عالج التسميع محليًا"),
        body: text(
          "Speech recognition runs through sherpa-onnx and WebAssembly. Audio stays on the device rather than being sent to a transcription service.",
          "التعرف على الصوت بيشتغل باستخدام sherpa-onnx وWebAssembly. التسجيل بيفضل على الجهاز بدل إرساله لخدمة تفريغ صوتي.",
        ),
      },
      {
        title: text("Schedule the next review", "جدول المراجعة الجاية"),
        body: text(
          "FSRS informs the review schedule, while local persistence keeps practice data available between sessions.",
          "FSRS بيساعد في تحديد مواعيد المراجعة، والتخزين المحلي بيحافظ على بيانات التدريب بين الجلسات.",
        ),
      },
      {
        title: text("Connect assessment to the page", "اربط التسميع بالصفحة"),
        body: text(
          "The recitation workflow aligns recognized output with reference text and supports voice based navigation within the visible Mushaf page.",
          "مسار التسميع بيحاذي ناتج التعرف مع النص المرجعي، وبيدعم الانتقال بالصوت داخل صفحة المصحف المعروضة.",
        ),
      },
    ],
    tradeoff: text(
      "Local speech models require an initial download and enough device resources. Offline availability depends on cached assets; recognition remains a practice aid rather than a substitute for a qualified teacher.",
      "نماذج الصوت المحلية محتاجة تنزيل أولي وموارد كافية على الجهاز. العمل دون اتصال بيعتمد على الملفات المحفوظة، والتعرف الصوتي وسيلة مساعدة للمراجعة لا تغني عن المعلّم.",
    ),
    outcome: text(
      "A deployed workspace for voice driven recall and scheduled review, with personal audio kept locally. The live application lets visitors explore the workflow directly.",
      "مساحة منشورة للتسميع بالصوت والمراجعة المجدولة، مع الاحتفاظ بالتسجيلات محليًا. النسخة المنشورة بتسمح بتجربة المسار مباشرة.",
    ),
    flow: [
      text("Recite", "سمّع"),
      text("Local recognition", "تعرف محلي"),
      text("Reference alignment", "محاذاة النص"),
      text("FSRS review", "مراجعة FSRS"),
    ],
    sources: [
      {
        label: "Project overview",
        url: "https://github.com/muhammadsaid16/Quran-project",
      },
      {
        label: "Specification & architecture",
        url: "https://github.com/muhammadsaid16/Quran-project/blob/main/docs/SPEC-v2.md",
      },
    ],
  },
  {
    slug: "naqla",
    intro: text(
      "An Arabic chess coach that turns a played move into the next practice opportunity.",
      "مدرب شطرنج عربي بيحوّل النقلات لفرص تدريب جديدة.",
    ),
    problem: text(
      "An engine can identify a stronger move without helping a learner understand it. Naqla connects playing, analysis, and follow up practice with Arabic explanations and local progress.",
      "المحرك يقدر يحدد نقلة أقوى من غير ما يوضّح فكرتها للمتعلّم. نقلة بيربط اللعب والتحليل والتدريب اللاحق بشرح عربي وتقدم محفوظ محليًا.",
    ),
    contribution: text(
      "Built the React training interface and its integration with Stockfish, legal move handling, analysis, adaptive practice, and saved progress.",
      "بنيت واجهة التدريب بـReact وربطها بـStockfish، والتحقق من النقلات، والتحليل، والتدريب المتكيّف، وحفظ التقدم.",
    ),
    decisions: [
      {
        title: text(
          "Keep the engine off the interface thread",
          "شغّل المحرك بعيد عن مسار الواجهة",
        ),
        body: text(
          "Stockfish 19 runs through WebAssembly in a Web Worker, while chess.js handles legal positions and moves.",
          "Stockfish 19 بيشتغل عبر WebAssembly داخل Web Worker، وchess.js بيتحقق من الأوضاع والنقلات القانونية.",
        ),
      },
      {
        title: text(
          "Explain only verified patterns",
          "اشرح الأنماط المتحقق منها",
        ),
        body: text(
          "Move comparisons use a shared analysis budget. Arabic tactical explanations are tied to checked patterns instead of generated claims about intent.",
          "مقارنة النقلات بتستخدم ميزانية تحليل متساوية. الشرح العربي مرتبط بأنماط تكتيكية تم التحقق منها، بدل تخمين نية اللاعب.",
        ),
      },
      {
        title: text("Bring mistakes back as practice", "حوّل الأخطاء لتدريب"),
        body: text(
          "Stable mistakes feed adaptive exercises and spaced review. Progress stays in localStorage, with backup export and import and PGN game export.",
          "الأخطاء المستقرة بتغذّي التمارين والمراجعة المتباعدة. التقدم محفوظ في localStorage مع تصدير واستيراد النسخ الاحتياطية، وتصدير المباريات بصيغة PGN.",
        ),
      },
    ],
    tradeoff: text(
      "Engine analysis costs device time and battery. Local storage avoids account setup but does not provide automatic cloud sync. Skill estimates are training feedback, not competitive Elo ratings.",
      "تحليل المحرك بيستهلك وقت وموارد الجهاز. التخزين المحلي مش محتاج حساب، لكنه مفيهوش مزامنة سحابية تلقائية. تقدير المهارة للتدريب، مش تصنيف Elo تنافسي.",
    ),
    outcome: text(
      "A live beta bringing chess play, openings, analysis, and targeted practice into an Arabic interface. Stockfish is the analysis engine; the project builds the learning experience around it.",
      "نسخة تجريبية منشورة بتجمع اللعب والافتتاحيات والتحليل والتدريب الموجّه في واجهة عربية. Stockfish هو محرك التحليل، والمشروع بيبني تجربة التعلّم حواليه.",
    ),
    flow: [
      text("Play", "العب"),
      text("Stockfish analysis", "تحليل Stockfish"),
      text("Arabic feedback", "شرح عربي"),
      text("Spaced practice", "تدريب متباعد"),
    ],
    sources: [
      {
        label: "Features & methodology",
        url: "https://github.com/muhammadsaid16/naqla",
      },
    ],
  },
];
