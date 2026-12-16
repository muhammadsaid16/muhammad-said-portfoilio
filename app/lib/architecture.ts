import type { Locale } from "./localization";
type Text = Record<Locale, string>;
type Node = {
  id: string;
  title: Text;
  detail: Text;
  position: "client" | "local" | "core" | "data" | "worker";
};
const text = (en: string, ar: string): Text => ({ en, ar });
export type Architecture = {
  caption: Text;
  nodes: Node[];
  edges: { from: string; to: string; bidirectional?: boolean }[];
};
export const architectures: Record<string, Architecture> = {
  imessage: {
    caption: text(
      "The browser saves outgoing work in Dexie. NestJS commits canonical messages and change events to PostgreSQL; Redis carries live fanout between API nodes. Event reconciliation repairs missed socket updates. This describes the complete repository; the public browser demo runs locally without these server services.",
      "المتصفح بيحفظ الرسائل في Dexie قبل إرسالها. NestJS بيحفظ الرسائل والأحداث في PostgreSQL، وRedis بيوزّع التحديثات بين خوادم API. مزامنة الأحداث بتسترجع اللي فات من الاتصال الفوري. الرسم بيوضح المشروع الكامل؛ الديمو العام بيشتغل محليًا من غير خدمات الخادم.",
    ),
    nodes: [
      {
        id: "client",
        title: text("Next.js client", "واجهة Next.js"),
        detail: text(
          "Channels, threads, and Socket.IO",
          "القنوات والردود وSocket.IO",
        ),
        position: "client",
      },
      {
        id: "local",
        title: text("Dexie / IndexedDB", "Dexie / IndexedDB"),
        detail: text(
          "Account scoped cache and durable outbox",
          "تخزين محلي وقائمة إرسال محفوظة",
        ),
        position: "local",
      },
      {
        id: "core",
        title: text("NestJS API nodes", "خوادم NestJS API"),
        detail: text(
          "Authorization, retries, event sync",
          "الصلاحيات وإعادة المحاولة ومزامنة الأحداث",
        ),
        position: "core",
      },
      {
        id: "data",
        title: text("PostgreSQL", "PostgreSQL"),
        detail: text(
          "Transactional messages and event cursors",
          "حفظ الرسائل والأحداث داخل المعاملات",
        ),
        position: "data",
      },
      {
        id: "worker",
        title: text("Redis", "Redis"),
        detail: text(
          "Cross node fanout, presence, typing",
          "توزيع التحديثات والتواجد والكتابة",
        ),
        position: "worker",
      },
    ],
    edges: [
      { from: "client", to: "local", bidirectional: true },
      { from: "client", to: "core", bidirectional: true },
      { from: "core", to: "data", bidirectional: true },
      { from: "core", to: "worker", bidirectional: true },
    ],
  },
  "quran-cognitive-os": {
    caption: text(
      "Recitation stays in the browser. The interface feeds local speech recognition and reference alignment, while FSRS plans review and Dexie persists practice data. Speech model files must be available on the device.",
      "التسميع بيفضل داخل المتصفح. الواجهة بتربط التعرف المحلي على الصوت بمحاذاة النص المرجعي، وFSRS بيحدد المراجعات وDexie بيحفظ بيانات التدريب. ملفات نموذج الصوت لازم تكون متاحة على الجهاز.",
    ),
    nodes: [
      {
        id: "client",
        title: text("Next.js workspace", "مساحة Next.js"),
        detail: text("Mushaf and recitation sessions", "المصحف وجلسات التسميع"),
        position: "client",
      },
      {
        id: "local",
        title: text("Dexie / IndexedDB", "Dexie / IndexedDB"),
        detail: text(
          "Local progress and review records",
          "التقدم وسجلات المراجعة محليًا",
        ),
        position: "local",
      },
      {
        id: "core",
        title: text("sherpa-onnx / WASM", "sherpa-onnx / WASM"),
        detail: text(
          "Speech inference on the device",
          "التعرف على الصوت على الجهاز",
        ),
        position: "core",
      },
      {
        id: "data",
        title: text("Reference alignment", "محاذاة النص المرجعي"),
        detail: text(
          "Recognized output against Quran text",
          "مقارنة ناتج التعرف بالنص القرآني",
        ),
        position: "data",
      },
      {
        id: "worker",
        title: text("FSRS", "FSRS"),
        detail: text(
          "Next review and daily due queue",
          "المراجعة الجاية وقائمة اليوم",
        ),
        position: "worker",
      },
    ],
    edges: [
      { from: "client", to: "local", bidirectional: true },
      { from: "client", to: "core" },
      { from: "core", to: "data" },
      { from: "client", to: "worker", bidirectional: true },
    ],
  },
  naqla: {
    caption: text(
      "React keeps the board responsive while Stockfish runs in a Web Worker. chess.js validates moves, checked analysis feeds Arabic feedback and spaced practice, and progress is saved locally. No language model or account service is required.",
      "React بيعرض الرقعة وStockfish بيشتغل داخل Web Worker. chess.js بيتحقق من النقلات، والتحليل المتحقق منه بيدعم الشرح العربي والتدريب المتباعد، والتقدم بيتحفظ محليًا. التجربة مش محتاجة نموذج لغوي أو خدمة حسابات.",
    ),
    nodes: [
      {
        id: "client",
        title: text("React interface", "واجهة React"),
        detail: text("Board, lessons, and practice", "الرقعة والدروس والتدريب"),
        position: "client",
      },
      {
        id: "local",
        title: text("localStorage", "localStorage"),
        detail: text(
          "Progress, backups, and saved games",
          "التقدم والنسخ الاحتياطية والمباريات",
        ),
        position: "local",
      },
      {
        id: "core",
        title: text("chess.js", "chess.js"),
        detail: text(
          "Legal moves and board state",
          "النقلات القانونية وحالة الرقعة",
        ),
        position: "core",
      },
      {
        id: "data",
        title: text("Arabic coaching", "التدريب العربي"),
        detail: text(
          "Verified patterns and spaced practice",
          "أنماط متحقق منها وتدريب متباعد",
        ),
        position: "data",
      },
      {
        id: "worker",
        title: text("Stockfish 19 / WASM", "Stockfish 19 / WASM"),
        detail: text("Analysis in a Web Worker", "التحليل داخل Web Worker"),
        position: "worker",
      },
    ],
    edges: [
      { from: "client", to: "local", bidirectional: true },
      { from: "client", to: "core", bidirectional: true },
      { from: "core", to: "worker", bidirectional: true },
      { from: "worker", to: "data" },
    ],
  },
};
