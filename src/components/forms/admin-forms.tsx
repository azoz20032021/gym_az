"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { Save, UserPlus } from "lucide-react";
import { createTrainerAction, savePlanAction, updateGymAction } from "@/actions/admin";
import { Alert, Field } from "@/components/ui/primitives";
import { SubmitButton } from "@/components/ui/client";
import { useErrorText, useI18n } from "@/lib/i18n/client";
import type { ActionState } from "@/lib/validators";

export function TrainerForm() {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(createTrainerAction, {});
  const f = state.fields ?? {};
  const v = state.ok ? {} : (state.values ?? {});

  return (
    <form action={action} className="space-y-4" noValidate>
      <Field label={t.common.name} error={err(f.name)}>
        <input name="name" defaultValue={v.name} className="input" aria-invalid={!!f.name} required />
      </Field>
      <Field label={t.common.email} error={err(f.email)}>
        <input name="email" type="email" dir="ltr" defaultValue={v.email} className="input" aria-invalid={!!f.email} required autoComplete="off" />
      </Field>
      <Field label={t.common.password} error={err(f.password)} hint={t.auth.passwordHint}>
        <input name="password" type="text" dir="ltr" className="input" aria-invalid={!!f.password} required autoComplete="new-password" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label={t.common.phone}>
          <input name="phone" type="tel" dir="ltr" defaultValue={v.phone} className="input" />
        </Field>
        <Field label={t.admin.specialty}>
          <input name="specialty" defaultValue={v.specialty} className="input" />
        </Field>
      </div>
      {state.ok && <Alert tone="success">{t.admin.trainerAdded}</Alert>}
      <SubmitButton className="w-full">
        <UserPlus className="size-4" /> {t.admin.addTrainer}
      </SubmitButton>
    </form>
  );
}

export type PlanFormValues = {
  id: string;
  name: string;
  description: string;
  durationDays: number;
  price: number;
  currency: string;
  features: string[];
  isPopular: boolean;
};

export function PlanForm({ plan }: { plan?: PlanFormValues }) {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(savePlanAction, {});
  const formRef = useRef<HTMLFormElement>(null);
  const f = state.fields ?? {};
  const v = state.values;

  useEffect(() => {
    if (state.ok && !plan) formRef.current?.reset();
  }, [state, plan]);

  return (
    <form ref={formRef} action={action} className="space-y-4" noValidate>
      {plan && <input type="hidden" name="id" value={plan.id} />}
      <Field label={t.admin.planName} error={err(f.name)}>
        <input name="name" defaultValue={v?.name ?? plan?.name} className="input" aria-invalid={!!f.name} required />
      </Field>
      <Field label={<>{t.admin.description} <span className="text-faint">({t.common.optional})</span></>}>
        <input name="description" defaultValue={v?.description ?? plan?.description} className="input" />
      </Field>
      <div className="grid grid-cols-3 gap-3">
        <Field label={t.admin.durationDays} error={err(f.durationDays)}>
          <input name="durationDays" type="number" min={1} defaultValue={v?.durationDays ?? plan?.durationDays ?? 30} className="input" required />
        </Field>
        <Field label={t.admin.price} error={err(f.price)}>
          <input name="price" type="number" min={0} step="0.01" defaultValue={v?.price ?? plan?.price} className="input" required />
        </Field>
        <Field label={t.admin.currency} error={err(f.currency)}>
          <select name="currency" defaultValue={v?.currency ?? plan?.currency ?? "USD"} className="input">
            {["USD", "IQD", "TRY", "EUR", "AED", "SAR"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label={t.admin.features} hint={t.admin.featuresHint}>
        <textarea name="features" rows={4} defaultValue={v?.features ?? plan?.features.join("\n")} className="input" />
      </Field>
      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" name="isPopular" defaultChecked={plan?.isPopular} className="size-4 accent-[#d4ff3f]" />
        {t.admin.popular}
      </label>
      {state.ok && <Alert tone="success">{t.common.saved}</Alert>}
      <div className="flex gap-2">
        <SubmitButton className="flex-1">
          <Save className="size-4" /> {plan ? t.common.save : t.common.create}
        </SubmitButton>
        {plan && (
          <Link href="/dashboard/plans" className="btn btn-secondary">
            {t.common.cancel}
          </Link>
        )}
      </div>
    </form>
  );
}

export type GymFormValues = {
  name: string;
  description: string;
  image: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  openingHours: string;
  amenities: string[];
};

export function GymForm({ gym }: { gym: GymFormValues }) {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(updateGymAction, {});
  const f = state.fields ?? {};

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2" noValidate>
      <Field label={t.admin.gymName} error={err(f.name)} className="sm:col-span-2">
        <input name="name" defaultValue={gym.name} className="input" aria-invalid={!!f.name} required />
      </Field>
      <Field label={t.admin.description} className="sm:col-span-2">
        <textarea name="description" rows={4} defaultValue={gym.description} className="input" />
      </Field>
      <Field label={t.admin.imageUrl} error={err(f.image)} className="sm:col-span-2">
        <input name="image" type="url" dir="ltr" defaultValue={gym.image} placeholder="https://…" className="input" aria-invalid={!!f.image} />
      </Field>
      <Field label={t.admin.address}>
        <input name="address" defaultValue={gym.address} className="input" />
      </Field>
      <Field label={t.admin.city}>
        <input name="city" defaultValue={gym.city} className="input" />
      </Field>
      <Field label={t.common.phone}>
        <input name="phone" type="tel" dir="ltr" defaultValue={gym.phone} className="input" />
      </Field>
      <Field label={t.common.email} error={err(f.email)}>
        <input name="email" type="email" dir="ltr" defaultValue={gym.email} className="input" aria-invalid={!!f.email} />
      </Field>
      <Field label={t.admin.openingHours}>
        <input name="openingHours" defaultValue={gym.openingHours} placeholder="06:00 – 23:00" className="input" />
      </Field>
      <Field label={t.admin.amenities} hint={t.admin.amenitiesHint}>
        <input name="amenities" defaultValue={gym.amenities.join(", ")} className="input" />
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
