"use client";

import { useActionState } from "react";
import { Plus } from "lucide-react";
import { addWeightLogAction } from "@/actions/member";
import { Alert, Field } from "@/components/ui/primitives";
import { SubmitButton } from "@/components/ui/client";
import { useErrorText, useI18n } from "@/lib/i18n/client";
import type { ActionState } from "@/lib/validators";

export function WeightForm({ today }: { today: string }) {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(addWeightLogAction, {});
  const f = state.fields ?? {};

  return (
    <form action={action} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label={t.member.weight} error={err(f.weight)}>
          <input name="weight" type="number" step="0.1" inputMode="decimal" className="input" aria-invalid={!!f.weight} required />
        </Field>
        <Field label={<>{t.member.bodyFat} <span className="text-faint">({t.common.optional})</span></>} error={err(f.bodyFat)}>
          <input name="bodyFat" type="number" step="0.1" inputMode="decimal" className="input" />
        </Field>
      </div>
      <Field label={t.common.date}>
        <input name="date" type="date" defaultValue={today} max={today} className="input" />
      </Field>
      <Field label={<>{t.member.notes} <span className="text-faint">({t.common.optional})</span></>}>
        <input name="notes" className="input" maxLength={120} />
      </Field>
      {state.ok && <Alert tone="success">{t.common.saved}</Alert>}
      <SubmitButton className="w-full">
        <Plus className="size-4" /> {t.member.addEntry}
      </SubmitButton>
    </form>
  );
}
