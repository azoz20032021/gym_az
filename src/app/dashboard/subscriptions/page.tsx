import type { Metadata } from "next";
import Link from "next/link";
import type { SubscriptionStatus } from "@prisma/client";
import { requireAdminGym } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { expireSubscriptions } from "@/lib/subscriptions";
import { SubscriptionButtons } from "@/components/dashboard/admin-buttons";
import { Avatar, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

const TABS: SubscriptionStatus[] = ["PENDING", "ACTIVE", "EXPIRED", "CANCELLED"];

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.admin.subsTitle };
}

export default async function SubscriptionsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { gym } = await requireAdminGym();
  const { t, locale } = await getI18n();
  const { status: raw } = await searchParams;
  const status = TABS.includes(raw as SubscriptionStatus) ? (raw as SubscriptionStatus) : "PENDING";
  await expireSubscriptions({ gymId: gym.id });

  const [subs, counts] = await Promise.all([
    prisma.subscription.findMany({
      where: { gymId: gym.id, status },
      include: { user: { select: { name: true, email: true, phone: true } }, plan: { select: { name: true, durationDays: true, currency: true } } },
      orderBy: status === "PENDING" ? { createdAt: "asc" } : { updatedAt: "desc" },
      take: 200,
    }),
    prisma.subscription.groupBy({ by: ["status"], where: { gymId: gym.id }, _count: true }),
  ]);

  return (
    <>
      <PageHeader title={t.admin.subsTitle} subtitle={t.admin.subsSubtitle} />
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((s) => {
          const n = counts.find((c) => c.status === s)?._count ?? 0;
          return (
            <Link
              key={s}
              href={`/dashboard/subscriptions?status=${s}`}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition",
                s === status ? "border-volt bg-volt text-volt-ink" : "border-line-2 text-muted hover:text-ink",
              )}
            >
              {t.dash.statuses[s]}
              <span className={cn("rounded-full px-1.5 text-xs", s === status ? "bg-volt-ink/15" : "bg-surface-2")}>{n}</span>
            </Link>
          );
        })}
      </div>

      <div className="card overflow-hidden">
        {subs.length === 0 ? (
          <p className="px-6 py-16 text-center text-sm text-muted">{status === "PENDING" ? t.admin.noPending : t.admin.noSubs}</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>{t.admin.member}</th>
                  <th>{t.member.plan}</th>
                  <th>{t.member.price}</th>
                  <th>{status === "PENDING" ? t.common.date : t.member.period}</th>
                  <th>{t.common.status}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {subs.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <Avatar name={s.user.name} size="sm" />
                        <div className="min-w-0">
                          <p className="font-medium">{s.user.name}</p>
                          <p className="text-xs text-muted" dir="ltr">
                            {s.user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      {s.plan.name}
                      <span className="block text-xs text-faint">
                        {s.plan.durationDays} {t.common.days}
                      </span>
                    </td>
                    <td className="whitespace-nowrap">{formatCurrency(s.pricePaid, locale, s.plan.currency)}</td>
                    <td className="whitespace-nowrap text-muted">
                      {status === "PENDING" ? formatDate(s.createdAt, locale) : `${formatDate(s.startDate, locale)} – ${formatDate(s.endDate, locale)}`}
                    </td>
                    <td>
                      <StatusBadge status={s.status} label={t.dash.statuses[s.status]} />
                    </td>
                    <td>
                      <SubscriptionButtons id={s.id} status={s.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
