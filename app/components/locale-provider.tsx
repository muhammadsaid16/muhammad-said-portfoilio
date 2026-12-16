"use client";
import { createContext, useContext } from "react";
import { localize, type Locale } from "../lib/localization";
const LocaleContext = createContext<Locale>("en");
export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}
export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: localize(locale) };
}
