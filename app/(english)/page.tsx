import type { Metadata } from "next";
import Portfolio from "../components/portfolio";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { en: "/", ar: "/ar", "x-default": "/" },
  },
};

export default function Home() {
  return <Portfolio />;
}
