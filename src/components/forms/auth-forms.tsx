"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { Building2, Eye, EyeOff, UserRound } from "lucide-react";
import { loginAction, registerAction } from "@/actions/auth";
import { Alert, Field } from "@/components/ui/primitives";
import { SubmitButton } from "@/components/ui/client";
import { useErrorText, useI18n } from "@/lib/i18n/client";
import type { ActionState } from "@/lib/validators";
import { cn } from "@/lib/utils";

function PasswordInput({ name, invalid, autoComplete }: { name: string; invalid?: boolean; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative" dir="ltr">
      <input
        name={name}
        type={show ? "text" : "password"}
        dir="ltr"
        className="input pe-11"
        aria-invalid={invalid}
        autoComplete={autoComplete}
        required
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute inset-y-0 end-0 flex w-11 items-center justify-center text-faint hover:text-ink"
        tabIndex={-1}
        aria-label="toggle password"
      >
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}

// Seeded demo accounts — see prisma/seed.ts and the README.
const DEMO = [
  { role: "ADMIN", email: "admin@fithub.com" },
  { role: "TRAINER", email: "trainer@fithub.com" },
  { role: "MEMBER", email: "member@fithub.com" },
] as const;
const DEMO_PASSWORD = "password123";

export function LoginForm({ next }: { next?: string }) {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(loginAction, {});
  const formRef = useRef<HTMLFormElement>(null);
  const f = state.fields ?? {};

  const fillDemo = (email: string) => {
    const form = formRef.current;
    if (!form) return;
    (form.elements.namedItem("email") as HTMLInputElement).value = email;
    (form.elements.namedItem("password") as HTMLInputElement).value = DEMO_PASSWORD;
  };

  return (
    <>
      <form ref={formRef} action={action} className="space-y-4" noValidate>
        {next && <input type="hidden" name="next" value={next} />}
        {state.error && <Alert tone="error">{err(state.error)}</Alert>}
        <Field label={t.common.email} error={err(f.email)}>
          <input name="email" type="email" dir="ltr" defaultValue={state.values?.email} className="input" aria-invalid={!!f.email} autoComplete="email" required />
        </Field>
        <Field label={t.common.password} error={err(f.password)}>
          <PasswordInput name="password" invalid={!!f.password} autoComplete="current-password" />
        </Field>
        <SubmitButton className="btn-lg w-full" pendingText="…">
          {t.common.signIn}
        </SubmitButton>
      </form>

      <div className="mt-8 rounded-2xl border border-dashed border-line-2 p-4">
        <p className="text-sm font-semibold">{t.auth.demoTitle}</p>
        <p className="text-xs text-muted">{t.auth.demoHint}</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {DEMO.map((d) => (
            <button key={d.role} type="button" onClick={() => fillDemo(d.email)} className="btn btn-secondary btn-sm">
              {t.dash.roles[d.role]}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-muted">
        {t.auth.noAccount}{" "}
        <Link href={next ? `/register?next=${encodeURIComponent(next)}` : "/register"} className="font-semibold text-volt hover:underline">
          {t.common.signUp}
        </Link>
      </p>
    </>
  );
}

export function RegisterForm({ next, initialType }: { next?: string; initialType: "MEMBER" | "ADMIN" }) {
  const { t } = useI18n();
  const err = useErrorText();
  const [state, action] = useActionState<ActionState, FormData>(registerAction, {});
  const v = state.values ?? {};
  const f = state.fields ?? {};
  const [type, setType] = useState<"MEMBER" | "ADMIN">((v.accountType as "MEMBER" | "ADMIN") || initialType);

  const types = [
    { value: "MEMBER" as const, icon: UserRound, title: t.auth.asMember, desc: t.auth.asMemberDesc },
    { value: "ADMIN" as const, icon: Building2, title: t.auth.asOwner, desc: t.auth.asOwnerDesc },
  ];

  return (
    <>
      <form action={action} className="space-y-4" noValidate>
        {next && <input type="hidden" name="next" value={next} />}
        <input type="hidden" name="accountType" value={type} />
        {state.error && <Alert tone="error">{err(state.error)}</Alert>}

        <div>
          <p className="label">{t.auth.accountType}</p>
          <div className="grid grid-cols-2 gap-3">
            {types.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => setType(o.value)}
                aria-pressed={type === o.value}
                className={cn(
                  "rounded-xl border p-4 text-start transition",
                  type === o.value ? "border-volt bg-volt/10" : "border-line-2 hover:border-faint",
                )}
              >
                <o.icon className={cn("size-5", type === o.value ? "text-volt" : "text-muted")} />
                <p className="mt-2 text-sm font-semibold">{o.title}</p>
                <p className="text-xs text-muted">{o.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <Field label={t.common.name} error={err(f.name)}>
          <input name="name" defaultValue={v.name} className="input" aria-invalid={!!f.name} autoComplete="name" required />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.common.email} error={err(f.email)}>
            <input name="email" type="email" dir="ltr" defaultValue={v.email} className="input" aria-invalid={!!f.email} autoComplete="email" required />
          </Field>
          <Field label={<>{t.common.phone} <span className="text-faint">({t.common.optional})</span></>}>
            <input name="phone" type="tel" dir="ltr" defaultValue={v.phone} className="input" autoComplete="tel" />
          </Field>
        </div>
        <Field label={t.common.password} error={err(f.password)} hint={t.auth.passwordHint}>
          <PasswordInput name="password" invalid={!!f.password} autoComplete="new-password" />
        </Field>

        {type === "ADMIN" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.auth.gymName} error={err(f.gymName)}>
              <input name="gymName" defaultValue={v.gymName} className="input" aria-invalid={!!f.gymName} required />
            </Field>
            <Field label={t.auth.gymCity} error={err(f.gymCity)}>
              <input name="gymCity" defaultValue={v.gymCity} className="input" aria-invalid={!!f.gymCity} required />
            </Field>
          </div>
        ) : (
          <fieldset>
            <legend className="label">
              {t.auth.bodyStats} <span className="text-faint">({t.common.optional})</span>
            </legend>
            <div className="grid grid-cols-3 gap-3">
              <Field error={err(f.height)}>
                <input name="height" type="number" inputMode="decimal" placeholder={t.auth.height} defaultValue={v.height} className="input" aria-label={t.auth.height} />
              </Field>
              <Field error={err(f.currentWeight)}>
                <input name="currentWeight" type="number" inputMode="decimal" placeholder={t.auth.currentWeight} defaultValue={v.currentWeight} className="input" aria-label={t.auth.currentWeight} />
              </Field>
              <Field error={err(f.targetWeight)}>
                <input name="targetWeight" type="number" inputMode="decimal" placeholder={t.auth.targetWeight} defaultValue={v.targetWeight} className="input" aria-label={t.auth.targetWeight} />
              </Field>
            </div>
          </fieldset>
        )}

        <SubmitButton className="btn-lg w-full" pendingText="…">
          {t.common.signUp}
        </SubmitButton>
      </form>
      <p className="mt-8 text-center text-sm text-muted">
        {t.auth.haveAccount}{" "}
        <Link href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"} className="font-semibold text-volt hover:underline">
          {t.common.signIn}
        </Link>
      </p>
    </>
  );
}
