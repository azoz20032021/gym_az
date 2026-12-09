"use client";

import { useTransition } from "react";
import { useFormStatus } from "react-dom";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n/client";

export function SubmitButton({
  children,
  className,
  pendingText,
}: {
  children: React.ReactNode;
  className?: string;
  pendingText?: string;
}) {
  const { pending } = useFormStatus();
  const { t } = useI18n();
  return (
    <button type="submit" disabled={pending} className={cn("btn btn-primary", className)}>
      {pending && <LoaderCircle className="size-4 animate-spin" />}
      {pending ? (pendingText ?? t.common.saving) : children}
    </button>
  );
}

/** A button that runs a server action, optionally after a confirm() prompt. */
export function ActionButton({
  action,
  confirmText,
  className,
  children,
  title,
  onDone,
}: {
  action: () => Promise<unknown>;
  confirmText?: string;
  className?: string;
  children: React.ReactNode;
  title?: string;
  onDone?: (result: unknown) => void;
}) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={pending}
      className={cn("btn btn-sm", className)}
      onClick={() => {
        if (confirmText && !window.confirm(confirmText)) return;
        start(async () => {
          const r = await action();
          onDone?.(r);
        });
      }}
    >
      {pending ? <LoaderCircle className="size-3.5 animate-spin" /> : children}
    </button>
  );
}
