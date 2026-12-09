import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import type { Locale } from "@/lib/utils";
import en, { type Dict } from "./en";
import ar from "./ar";
import tr from "./tr";

export const LOCALES: Locale[] = ["ar", "en", "tr"];
export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALE_COOKIE = "fh_locale";

const dictionaries: Record<Locale, Dict> = { en, ar, tr };

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (LOCALES as string[]).includes(v);
}

export const getLocale = cache(async (): Promise<Locale> => {
  const store = await cookies();
  const v = store.get(LOCALE_COOKIE)?.value;
  return isLocale(v) ? v : DEFAULT_LOCALE;
});

export const getI18n = cache(async () => {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale], dir: locale === "ar" ? ("rtl" as const) : ("ltr" as const) };
});

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
