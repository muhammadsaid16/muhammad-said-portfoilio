import type { Metadata } from "next";
import DocumentLayout, { baseMetadata } from "../../components/document-layout";
export const metadata: Metadata = {
  ...baseMetadata,
  title: "محمد سعيد — مطور ويب",
  description:
    "مطور ويب يهتم بالتفاصيل وبناء تطبيقات مفيدة. استكشف مشاريع محمد سعيد وشهاداته وتواصل لمناقشة فرصة عمل أو تعاون.",
  openGraph: {
    ...baseMetadata.openGraph,
    locale: "ar_EG",
    title: "محمد سعيد — مطور ويب",
    description: "مشاريع وتجارب محمد سعيد في تطوير الويب.",
    url: "/ar",
  },
  twitter: {
    ...baseMetadata.twitter,
    title: "محمد سعيد — مطور ويب",
    description: "مشاريع وتجارب محمد سعيد في تطوير الويب.",
  },
};
export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocumentLayout locale="ar">{children}</DocumentLayout>;
}
