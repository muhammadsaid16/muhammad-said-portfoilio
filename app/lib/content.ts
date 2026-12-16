import certificateData from "./certificates.json";
export const certificates = certificateData;
export type Certificate = (typeof certificates)[number];
export { default as projects } from "./projects.json";
export { default as stackGroups } from "./stack.json";
export const faqs = [
  [
    "What do you focus on?",
    "Frontend first full stack development. I build polished products, developer tools, and web applications, with a focus on useful interfaces and local data.",
  ],
  [
    "What is your learning background?",
    "My credentials include six IBM SkillsBuild certificates, three Claude Academy badges, the University of Helsinki’s Full Stack Open Next.js course, and Python fundamentals at Damanhour University.",
  ],
  [
    "Are these credentials verifiable?",
    "Yes. Each IBM credential and Claude Academy badge links to its verification page. You can also preview and open the original certificate and badge files in the credentials section.",
  ],
  [
    "Are the projects still being developed?",
    "Published projects link to their live sites. Imessage and ClinicBook also have public browser sandboxes with sample data. These previews keep data on the visitor’s device; they do not demonstrate the complete backend or real payments.",
  ],
  [
    "What was the NASA Space Apps experience?",
    "I participated in the 2026 NASA Space Apps Challenge. My participation certificate recognizes efforts to address challenges on Earth and in space.",
  ],
  [
    "What kind of projects do you build?",
    "My projects include Imessage for team messaging, Quran Cognitive OS for memorization, Naqla for chess coaching, ClinicBook for clinic appointments, Ruvren for studying, Kinetix Studio for SVG animation, Qestak for installments, Sanad for internet issue evidence, atelier.os for bookings, and Ledger for routines and finances.",
  ],
  [
    "How can we start a conversation?",
    "Email me at newmosaeed@gmail.com or connect on LinkedIn. You can also explore my code and open a project discussion on GitHub.",
  ],
];
