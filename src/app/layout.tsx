import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitHub — Gym Management & Fitness Platform",
  description:
    "Join the best gyms, get personalized workout plans, track your progress, and manage your fitness journey — all in one platform.",
  keywords: ["gym", "fitness", "workout", "health", "training", "membership"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
