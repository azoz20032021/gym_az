import type { Metadata, Viewport } from "next";
import { Cairo, Inter, Oswald } from "next/font/google";
import { getI18n } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", weight: ["500", "600", "700"], display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: { default: `FitHub — ${t.home.heroBadge}`, template: "%s · FitHub" },
    description: t.home.heroSubtitle,
    keywords: ["gym", "fitness", "workout", "personal trainer", "membership", "نادي رياضي", "جيم"],
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, t, dir } = await getI18n();
  return (
    <html lang={locale} dir={dir} className={`${inter.variable} ${cairo.variable} ${oswald.variable}`}>
      <body>
        <I18nProvider locale={locale} t={t}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
