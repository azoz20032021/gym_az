import type { Metadata } from "next";
import { requireUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { MemberOverview } from "@/components/dashboard/member-overview";
import { TrainerOverview } from "@/components/dashboard/trainer-overview";
import { AdminOverview } from "@/components/dashboard/admin-overview";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.common.dashboard };
}

export default async function DashboardPage() {
  const user = await requireUser();
  if (user.role === "ADMIN") return <AdminOverview user={user} />;
  if (user.role === "TRAINER") return <TrainerOverview user={user} />;
  return <MemberOverview user={user} />;
}
