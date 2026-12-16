import Link from "next/link";
export default function NotFound() {
  return (
    <main className="not-found-page">
      <span className="eyebrow">404</span>
      <h1 className="heading-1">الصفحة مش موجودة.</h1>
      <p className="body-3">تقدر ترجع وتشوف بقية المشاريع.</p>
      <Link className="button" href="/ar">
        ارجع للرئيسية
      </Link>
    </main>
  );
}
