import type { Metadata } from "next";
import Portfolio from "../../components/portfolio";
export const metadata: Metadata = {
  alternates: {
    canonical: "/ar",
    languages: { en: "/", ar: "/ar", "x-default": "/" },
  },
};
export default function ArabicHome() {
  return <Portfolio locale="ar" />;
}
