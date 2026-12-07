import Link from "next/link";
import { Mark } from "./components/brand";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <Link href="/" className="brand">
        <Mark />
        <span>Muhammad Said</span>
      </Link>
      <span className="eyebrow">404 / A SMALL DETOUR</span>
      <h1 className="heading-1">
        Nothing here.
        <br />
        Plenty to explore.
      </h1>
      <p className="body-3">
        This page may have moved. Head back to explore my work.
      </p>
      <nav aria-label="Return to portfolio">
        <Link className="button" href="/">
          Back to home
        </Link>
      </nav>
    </main>
  );
}
