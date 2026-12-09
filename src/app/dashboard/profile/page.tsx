import type { Metadata } from "next";
import { requireUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { PasswordForm, ProfileForm } from "@/components/forms/profile-forms";
import { Avatar, PageHeader } from "@/components/ui/primitives";
import { fmt, formatDate } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.profile.title };
}

export default async function ProfilePage() {
  const user = await requireUser();
  const { t, locale } = await getI18n();
  const s = (v: number | string | null | undefined) => (v == null ? "" : String(v));

  return (
    <>
      <PageHeader title={t.profile.title} subtitle={t.profile.subtitle} />
      <div className="card mb-6 flex flex-wrap items-center gap-5 p-6">
        <Avatar name={user.name} size="lg" />
        <div>
          <p className="text-xl font-bold">{user.name}</p>
          <p className="text-sm text-muted">
            {t.dash.roles[user.role]} · {fmt(t.profile.memberSince, { date: formatDate(user.createdAt, locale) })}
          </p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h2 className="mb-5 font-semibold">{t.profile.personal}</h2>
          <ProfileForm
            values={{
              name: user.name,
              email: user.email,
              phone: s(user.phone),
              gender: s(user.gender),
              dateOfBirth: user.dateOfBirth ? user.dateOfBirth.toISOString().slice(0, 10) : "",
              height: s(user.height),
              currentWeight: s(user.currentWeight),
              targetWeight: s(user.targetWeight),
              bio: s(user.bio),
              specialty: s(user.specialty),
              role: user.role,
            }}
          />
        </div>
        <div className="card h-fit p-6">
          <h2 className="mb-5 font-semibold">{t.profile.changePassword}</h2>
          <PasswordForm />
        </div>
      </div>
    </>
  );
}
