"use client";

import { useActionState } from "react";
import { CircleCheck, Send } from "lucide-react";
import { sendContactMessageAction } from "@/actions/contact";
import { Field } from "@/components/ui/primitives";
import { SubmitButton } from "@/components/ui/client";
import { useErrorText, useI18n } from "@/lib/i18n/client";
import type { ActionState } from "@/lib/validators";

export function ContactForm({
  gyms,
  fixedGymId,
  defaults,
  compact,
}: {
  gyms?: { id: string; name: string; city: string | null }[];
  fixedGymId?: string;
  defaults?: { name?: string; email?: string; phone?: string };
  compact?: boolean;
}) {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(sendContactMessageAction, {});
  const v = state.values ?? {};
  const f = state.fields ?? {};

  if (state.ok) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-success/30 bg-success/10 px-6 py-10 text-center">
        <CircleCheck className="size-10 text-success" />
        <p className="font-medium text-success">{t.contact.sent}</p>
      </div>
    );
  }

  return (
    <form action={action} className={compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"} noValidate>
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {fixedGymId ? (
        <input type="hidden" name="gymId" value={fixedGymId} />
      ) : (
        <Field label={t.contact.gym} error={err(f.gymId)} className="sm:col-span-2">
          <select name="gymId" defaultValue={v.gymId ?? ""} className="input" aria-invalid={!!f.gymId} required>
            <option value="" disabled>
              {t.contact.selectGym}
            </option>
            {gyms?.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
                {g.city ? ` — ${g.city}` : ""}
              </option>
            ))}
          </select>
        </Field>
      )}
      <Field label={t.common.name} error={err(f.name)}>
        <input name="name" defaultValue={v.name ?? defaults?.name} className="input" aria-invalid={!!f.name} required autoComplete="name" />
      </Field>
      <Field label={t.common.email} error={err(f.email)}>
        <input name="email" type="email" dir="ltr" defaultValue={v.email ?? defaults?.email} className="input" aria-invalid={!!f.email} required autoComplete="email" />
      </Field>
      <Field label={<>{t.common.phone} <span className="text-faint">({t.common.optional})</span></>}>
        <input name="phone" type="tel" dir="ltr" defaultValue={v.phone ?? defaults?.phone} className="input" autoComplete="tel" />
      </Field>
      <Field label={t.contact.subject} error={err(f.subject)}>
        <input name="subject" defaultValue={v.subject} className="input" aria-invalid={!!f.subject} required />
      </Field>
      <Field label={t.contact.message} error={err(f.message)} className="sm:col-span-2">
        <textarea name="message" rows={5} defaultValue={v.message} className="input" aria-invalid={!!f.message} required />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton className="w-full sm:w-auto">
          <Send className="size-4 rtl:-scale-x-100" />
          {t.contact.send}
        </SubmitButton>
      </div>
    </form>
  );
}
