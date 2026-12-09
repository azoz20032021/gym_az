"use client";

import { createContext, useContext } from "react";
import type { Locale } from "@/lib/utils";
import type { Dict } from "./en";

const I18nContext = createContext<{ locale: Locale; t: Dict } | null>(null);

export function I18nProvider({ locale, t, children }: { locale: Locale; t: Dict; children: React.ReactNode }) {
  return <I18nContext.Provider value={{ locale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}

/** Translate an `errors.*` key returned by a server action (falls back to the raw text). */
export function useErrorText() {
  const { t } = useI18n();
  return (key?: string) => (key ? ((t.errors as Record<string, string>)[key] ?? key) : undefined);
}
