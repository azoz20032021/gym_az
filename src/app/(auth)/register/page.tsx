import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { RegisterForm } from "@/components/forms/auth-forms";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.common.signUp };
}

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string; type?: string }> }) {
  const [{ t }, { next, type }] = await Promise.all([getI18n(), searchParams]);
  return (
    <div className="animate-fade-up">
      <h1 className="text-3xl font-bold tracking-tight">{t.auth.registerTitle}</h1>
      <p className="mt-2 mb-8 text-muted">{t.auth.registerSubtitle}</p>
      <RegisterForm next={next} initialType={type === "owner" ? "ADMIN" : "MEMBER"} />
    </div>
  );
}
