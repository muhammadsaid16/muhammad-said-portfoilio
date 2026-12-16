import DocumentLayout, { baseMetadata } from "../components/document-layout";
export const metadata = baseMetadata;
export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocumentLayout locale="en">{children}</DocumentLayout>;
}
