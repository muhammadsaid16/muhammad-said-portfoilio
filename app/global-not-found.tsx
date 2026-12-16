import DocumentLayout, { baseMetadata } from "./components/document-layout";
import NotFoundContent from "./components/not-found-content";
export const metadata = baseMetadata;
export default function GlobalNotFound() {
  return (
    <DocumentLayout locale="en">
      <NotFoundContent />
    </DocumentLayout>
  );
}
