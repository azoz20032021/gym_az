import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { DayOfWeek } from "@prisma/client";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Locale = "en" | "ar" | "tr";

const intlTag: Record<Locale, string> = {
  en: "en-US",
  ar: "ar-IQ-u-nu-latn",
  tr: "tr-TR",
};

export function formatCurrency(amount: number, locale: Locale, currency = "USD") {
  return new Intl.NumberFormat(intlTag[locale], {
    style: "currency",
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatDate(date: Date | string, locale: Locale, opts?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(intlTag[locale], opts ?? { year: "numeric", month: "short", day: "numeric" }).format(
    new Date(date),
  );
}

export function formatNumber(n: number, locale: Locale, digits = 0) {
  return new Intl.NumberFormat(intlTag[locale], { maximumFractionDigits: digits }).format(n);
}

/** Replace {placeholders} in a translated string. */
export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

export function calculateBMI(weightKg: number, heightCm: number) {
  const m = heightCm / 100;
  return Math.round((weightKg / (m * m)) * 10) / 10;
}

export type BmiCategory = "under" | "normal" | "over" | "obese";
export function bmiCategory(bmi: number): BmiCategory {
  if (bmi < 18.5) return "under";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "over";
  return "obese";
}

export const bmiColor: Record<BmiCategory, string> = {
  under: "#60a5fa",
  normal: "#4ade80",
  over: "#fbbf24",
  obese: "#f87171",
};

/** Mifflin–St Jeor BMR × activity factor. */
export function calculateCalories(weight: number, height: number, age: number, gender: "male" | "female", activity: number) {
  const bmr = 10 * weight + 6.25 * height - 5 * age + (gender === "male" ? 5 : -161);
  return Math.round(bmr * activity);
}

export function daysRemaining(endDate: Date | string) {
  const diff = new Date(endDate).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86_400_000));
}

export function periodProgress(start: Date | string, end: Date | string) {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  return Math.min(100, Math.max(0, Math.round(((Date.now() - s) / (e - s)) * 100)));
}

export const DAYS: DayOfWeek[] = ["SATURDAY", "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];

export function todayDay(): DayOfWeek {
  const map: DayOfWeek[] = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
  return map[new Date().getDay()];
}

export function asStringArray(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export const FALLBACK_GYM_IMAGE =
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=70";

export function ageFrom(dob: Date | null | undefined) {
  return dob ? Math.floor((Date.now() - dob.getTime()) / (365.25 * 86_400_000)) : null;
}
