import type { Metadata } from "next";
import { Search, Users } from "lucide-react";
import { requireAdminGym } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { expireSubscriptions } from "@/lib/subscriptions";
import { AssignTrainerSelect, RemoveMemberButton } from "@/components/dashboard/admin-buttons";
import { Avatar, EmptyState, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { daysRemaining, fmt, formatDate } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.admin.membersTitle };
}

export default async function MembersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { gym } = await requireAdminGym();
  const { t, locale } = await getI18n();
  const { q = "" } = await searchParams;
  await expireSubscriptions({ gymId: gym.id });

  const [members, trainers] = await Promise.all([
    prisma.user.findMany({
      where: {
        gymId: gym.id,
        role: "MEMBER",
        ...(q.trim() ? { OR: [{ name: { contains: q.trim(), mode: "insensitive" } }, { email: { contains: q.trim(), mode: "insensitive" } }] } : {}),
      },
      orderBy: { name: "asc" },
      include: {
        subscriptions: {
          where: { gymId: gym.id },
          orderBy: { endDate: "desc" },
          take: 1,
          include: { plan: { select: { name: true } } },
        },
      },
    }),
    prisma.user.findMany({ where: { gymId: gym.id, role: "TRAINER" }, select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <PageHeader title={t.admin.membersTitle} subtitle={t.admin.membersSubtitle} />
      <form className="mb-5 flex max-w-md gap-2" role="search">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 size-4 -translate-y-1/2 text-faint" />
          <input name="q" defaultValue={q} placeholder={t.common.search} className="input ps-10" />
        </div>
        <button className="btn btn-secondary">{t.common.search}</button>
      </form>

      {members.length === 0 ? (
        <EmptyState icon={Users} title={t.admin.noMembers} />
      ) : (
        <div className="card overflow-hidden">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>{t.admin.member}</th>
                  <th>{t.member.membership}</th>
                  <th>{t.admin.assignTrainer}</th>
                  <th>{t.admin.joined}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {members.map((m) => {
                  const sub = m.subscriptions[0];
                  return (
                    <tr key={m.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar name={m.name} size="sm" />
                          <div className="min-w-0">
                            <p className="font-medium">{m.name}</p>
                            <p className="text-xs text-muted" dir="ltr">
                              {m.phone ?? m.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        {sub ? (
                          <div className="space-y-1">
                            <StatusBadge status={sub.status} label={t.dash.statuses[sub.status]} />
                            <p className="text-xs text-muted">
                              {sub.plan.name}
                              {sub.status === "ACTIVE" ? ` · ${fmt(t.member.daysLeft, { n: daysRemaining(sub.endDate) })}` : ""}
                            </p>
                          </div>
                        ) : (
                          <span className="text-faint">—</span>
                        )}
                      </td>
                      <td>
                        <AssignTrainerSelect memberId={m.id} trainerId={m.trainerId} trainers={trainers} />
                      </td>
                      <td className="whitespace-nowrap text-muted">{formatDate(m.createdAt, locale)}</td>
                      <td className="text-end">
                        <RemoveMemberButton id={m.id} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
