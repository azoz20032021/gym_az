"use client";

import { useActionState, useEffect, useRef } from "react";
import { KeyRound, Save } from "lucide-react";
import { changePasswordAction, updateProfileAction } from "@/actions/profile";
import { Alert, Field } from "@/components/ui/primitives";
import { SubmitButton } from "@/components/ui/client";
import { useErrorText, useI18n } from "@/lib/i18n/client";
import type { ActionState } from "@/lib/validators";

export type ProfileValues = {
  name: string;
  email: string;
  phone: string;
  gender: string;
  dateOfBirth: string;
  height: string;
  currentWeight: string;
  targetWeight: string;
  bio: string;
  specialty: string;
  role: "ADMIN" | "TRAINER" | "MEMBER";
};

export function ProfileForm({ values }: { values: ProfileValues }) {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(updateProfileAction, {});
  const f = state.fields ?? {};
  const opt = <span className="text-faint">({t.common.optional})</span>;

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2" noValidate>
      <Field label={t.common.name} error={err(f.name)}>
        <input name="name" defaultValue={values.name} className="input" aria-invalid={!!f.name} required />
      </Field>
      <Field label={t.common.email}>
        <input value={values.email} dir="ltr" className="input" disabled readOnly />
      </Field>
      <Field label={<>{t.common.phone} {opt}</>}>
        <input name="phone" type="tel" dir="ltr" defaultValue={values.phone} className="input" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label={t.profile.gender}>
          <select name="gender" defaultValue={values.gender} className="input">
            <option value="">—</option>
            <option value="male">{t.tools.male}</option>
            <option value="female">{t.tools.female}</option>
          </select>
        </Field>
        <Field label={t.profile.dob}>
          <input name="dateOfBirth" type="date" defaultValue={values.dateOfBirth} className="input" />
        </Field>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:col-span-2">
        <Field label={t.auth.height} error={err(f.height)}>
          <input name="height" type="number" step="0.1" defaultValue={values.height} className="input" />
        </Field>
        <Field label={t.auth.currentWeight} error={err(f.currentWeight)}>
          <input name="currentWeight" type="number" step="0.1" defaultValue={values.currentWeight} className="input" />
        </Field>
        <Field label={t.auth.targetWeight} error={err(f.targetWeight)}>
          <input name="targetWeight" type="number" step="0.1" defaultValue={values.targetWeight} className="input" />
        </Field>
      </div>
      {values.role === "TRAINER" && (
        <Field label={t.profile.specialty} className="sm:col-span-2">
          <input name="specialty" defaultValue={values.specialty} className="input" />
        </Field>
      )}
      <Field label={<>{t.profile.bio} {opt}</>} className="sm:col-span-2">
        <textarea name="bio" rows={3} defaultValue={values.bio} className="input" maxLength={500} />
      </Field>
      <div className="space-y-3 sm:col-span-2">
        {state.ok && <Alert tone="success">{t.common.saved}</Alert>}
        <SubmitButton>
          <Save className="size-4" /> {t.common.save}
        </SubmitButton>
      </div>
    </form>
  );
}

export function PasswordForm() {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(changePasswordAction, {});
  const ref = useRef<HTMLFormElement>(null);
  const f = state.fields ?? {};

  useEffect(() => {
    if (state.ok) ref.current?.reset();
  }, [state]);

  return (
    <form ref={ref} action={action} className="space-y-4" noValidate>
      <Field label={t.profile.currentPassword} error={err(f.currentPassword)}>
        <input name="currentPassword" type="password" dir="ltr" className="input" aria-invalid={!!f.currentPassword} autoComplete="current-password" required />
      </Field>
      <Field label={t.profile.newPassword} error={err(f.newPassword)} hint={t.auth.passwordHint}>
        <input name="newPassword" type="password" dir="ltr" className="input" aria-invalid={!!f.newPassword} autoComplete="new-password" required />
      </Field>
      <Field label={t.profile.confirmPassword} error={err(f.confirmPassword)}>
        <input name="confirmPassword" type="password" dir="ltr" className="input" aria-invalid={!!f.confirmPassword} autoComplete="new-password" required />
      </Field>
      {state.ok && <Alert tone="success">{t.profile.passwordUpdated}</Alert>}
      <SubmitButton className="w-full">
        <KeyRound className="size-4" /> {t.profile.updatePassword}
      </SubmitButton>
    </form>
  );
}
