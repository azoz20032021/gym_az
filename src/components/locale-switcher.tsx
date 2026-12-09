"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Check, Globe } from "lucide-react";
import { setLocaleAction } from "@/actions/locale";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

const options = [
  { code: "ar", label: "العربية" },
  { code: "en", label: "English" },
  { code: "tr", label: "Türkçe" },
] as const;

export function LocaleSwitcher({ className, up = false }: { className?: string; up?: boolean }) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={t.common.language}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn("btn btn-ghost btn-sm gap-1.5", pending && "opacity-60")}
      >
        <Globe className="size-4" />
        <span className="uppercase">{locale}</span>
      </button>
      {open && (
        <div
          className={cn(
            "absolute end-0 z-50 w-40 overflow-hidden rounded-xl border border-line-2 bg-surface-2 p-1 shadow-2xl",
            up ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          {options.map((o) => (
            <button
              key={o.code}
              type="button"
              onClick={() => {
                setOpen(false);
                start(() => setLocaleAction(o.code));
              }}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-line"
            >
              {o.label}
              {locale === o.code && <Check className="size-4 text-volt" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
