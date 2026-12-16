import { localize, type Locale } from "../lib/localization";
const demos = {
  imessage: {
    poster: "/projects/imessage.webp",
    note: "Local interface demo with sample data. No public backend or server delivery is shown.",
    transcript: {
      en: "The local Imessage workspace opens on a sample channel. A sample message is composed and appears in the conversation. The walkthrough switches to the design channel and opens a thread. All conversations and presence shown are demo data.",
      ar: "مساحة Imessage المحلية بتفتح على قناة تجريبية. بنكتب رسالة تجريبية وبتظهر في المحادثة، ثم بنفتح قناة التصميم وواجهة الردود المترابطة. المحادثات وحالات التواجد المعروضة بيانات تجريبية.",
    },
  },
  clinicbook: {
    poster: "/projects/clinicbook-demo.webp",
    note: "Local walkthrough with seeded sample accounts and simulated payments. Not a public deployment.",
    transcript: {
      en: "The local ClinicBook application shows the doctor directory and a doctor's profile. A seeded patient account selects an available slot, confirms a booking, completes a simulated checkout, and opens the appointment dashboard. Data is seeded for demonstration; payments are simulated.",
      ar: "تطبيق ClinicBook المحلي بيعرض دليل الأطباء وصفحة طبيب. حساب مريض تجريبي بيختار موعد متاح، ويأكد الحجز، ويكمّل الدفع التجريبي، ثم بيفتح لوحة المواعيد. البيانات تجريبية والمدفوعات محاكاة.",
    },
  },
};
export function DemoVideo({
  project,
  locale,
}: {
  project: keyof typeof demos;
  locale: Locale;
}) {
  const demo = demos[project];
  const t = localize(locale);
  return (
    <figure className="demo-video">
      <video
        controls
        playsInline
        preload="none"
        poster={demo.poster}
        aria-label={`${project} — ${t("Project walkthrough")}`}
      >
        <source src={`/demos/${project}.mp4`} type="video/mp4" />
        <track
          default
          kind="captions"
          src={`/demos/${project}.${locale}.vtt`}
          srcLang={locale}
          label={locale === "en" ? "English" : "العربية"}
        />
        <a href={`/demos/${project}.mp4`}>{t("Watch demo")}</a>
      </video>
      <figcaption className="caption-2">{t(demo.note)}</figcaption>
      <details>
        <summary className="caption-1">{t("Video transcript")}</summary>
        <p className="body-3">{demo.transcript[locale]}</p>
      </details>
    </figure>
  );
}
