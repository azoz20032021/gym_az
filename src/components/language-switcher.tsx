"use client";

import React from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { type Locale, localeNames, localeFlags } from "@/lib/i18n";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const [isOpen, setIsOpen] = React.useState(false);

  const locales: Locale[] = ["en", "ar", "tr"];

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-ghost"
        style={{ gap: "0.375rem", fontSize: "0.8rem" }}
      >
        <Globe size={16} />
        <span>{localeFlags[locale]}</span>
      </button>

      {isOpen && (
        <>
          <div
            style={{ position: "fixed", inset: 0, zIndex: 50 }}
            onClick={() => setIsOpen(false)}
          />
          <div
            style={{
              position: "absolute",
              top: "100%",
              right: 0,
              marginTop: "0.25rem",
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              padding: "0.25rem",
              minWidth: "140px",
              zIndex: 51,
              boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
            }}
            className="animate-scale-in"
          >
            {locales.map((l) => (
              <button
                key={l}
                onClick={() => {
                  setLocale(l);
                  setIsOpen(false);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  width: "100%",
                  padding: "0.5rem 0.75rem",
                  background: locale === l ? "rgba(109,40,217,0.15)" : "transparent",
                  color: locale === l ? "var(--primary)" : "var(--foreground)",
                  border: "none",
                  borderRadius: "calc(var(--radius-md) - 2px)",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontWeight: locale === l ? 600 : 400,
                  fontFamily: "inherit",
                  transition: "background 0.2s",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  if (locale !== l) e.currentTarget.style.background = "var(--secondary)";
                }}
                onMouseLeave={(e) => {
                  if (locale !== l) e.currentTarget.style.background = "transparent";
                }}
              >
                <span>{localeFlags[l]}</span>
                <span>{localeNames[l]}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
