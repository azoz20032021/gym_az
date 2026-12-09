"use client";

import { useActionState } from "react";
import { requestSubscriptionAction } from "@/actions/member";
import { SubmitButton } from "@/components/ui/client";
import { useI18n } from "@/lib/i18n/client";
import type { ActionState } from "@/lib/validators";
import { cn } from "@/lib/utils";

export function SubscribeForm({ planId, highlight }: { planId: string; highlight?: boolean }) {
  const { t } = useI18n();
  const [state, action] = useActionState<ActionState, FormData>(requestSubscriptionAction, {});

  const errorText =
    state.error === "alreadyPending" ? t.gym.alreadyPending : state.error ? (t.errors as Record<string, string>)[state.error] : null;

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="planId" value={planId} />
      {state.ok ? (
        <p className="rounded-xl bg-success/10 px-3 py-2.5 text-center text-sm font-medium text-success">{t.gym.requestSent}</p>
      ) : (
        <SubmitButton className={cn("w-full", !highlight && "btn-secondary")}>{t.gym.subscribe}</SubmitButton>
      )}
      {errorText && <p className="text-center text-xs font-medium text-danger">{errorText}</p>}
    </form>
  );
}
