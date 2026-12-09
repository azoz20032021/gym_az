"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/client";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useI18n();
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center px-4 text-center">
      <p className="h-display text-6xl text-volt">!</p>
      <h1 className="mt-4 text-2xl font-bold">{t.errors.errorTitle}</h1>
      <p className="mt-2 max-w-md text-muted">{t.errors.generic}</p>
      {error.digest && <p className="mt-2 font-mono text-xs text-faint">{error.digest}</p>}
      <div className="mt-8 flex gap-3">
        <button onClick={reset} className="btn btn-primary">
          {t.errors.tryAgain}
        </button>
        <Link href="/" className="btn btn-secondary">
          {t.errors.goHome}
        </Link>
      </div>
    </div>
  );
}
