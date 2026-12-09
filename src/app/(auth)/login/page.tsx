import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { LoginForm } from "@/components/forms/auth-forms";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.common.signIn };
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const [{ t }, { next }] = await Promise.all([getI18n(), searchParams]);
  return (
    <div className="animate-fade-up">
      <h1 className="text-3xl font-bold tracking-tight">{t.auth.loginTitle}</h1>
      <p className="mt-2 mb-8 text-muted">{t.auth.loginSubtitle}</p>
      <LoginForm next={next} />
    </div>
  );
}
