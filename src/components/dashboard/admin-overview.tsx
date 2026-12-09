import Link from "next/link";
import { Hourglass, Inbox, UserRound, Users, Wallet } from "lucide-react";
import type { CurrentUser } from "@/lib/dal";
import { getOwnedGym } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { getI18n } from "@/lib/i18n/server";
import { expireSubscriptions } from "@/lib/subscriptions";
import { RevenueChart } from "@/components/charts";
import { SubscriptionButtons } from "@/components/dashboard/admin-buttons";
import { Avatar, PageHeader, StatCard } from "@/components/ui/primitives";
import { fmt, formatCurrency, formatDate } from "@/lib/utils";

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export async function AdminOverview({ user }: { user: CurrentUser }) {
  const { t, locale } = await getI18n();
  const gym = await getOwnedGym(user.id);
  if (!gym) return null;
  await expireSubscriptions({ gymId: gym.id });

  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const weekAhead = new Date(now.getTime() + 7 * 86_400_000);

  const [activeMembers, pendingCount, trainers, expiring, approved, pending, plan] = await Promise.all([
    prisma.subscription.findMany({ where: { gymId: gym.id, status: "ACTIVE" }, distinct: ["userId"], select: { userId: true } }),
    prisma.subscription.count({ where: { gymId: gym.id, status: "PENDING" } }),
    prisma.user.count({ where: { gymId: gym.id, role: "TRAINER" } }),
    prisma.subscription.count({ where: { gymId: gym.id, status: "ACTIVE", endDate: { lte: weekAhead } } }),
    prisma.subscription.findMany({
      where: { gymId: gym.id, approvedAt: { gte: sixMonthsAgo } },
      select: { approvedAt: true, pricePaid: true },
    }),
    prisma.subscription.findMany({
      where: { gymId: gym.id, status: "PENDING" },
      include: { user: { select: { name: true, email: true } }, plan: { select: { name: true, price: true, currency: true } } },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.subscriptionPlan.findFirst({ where: { gymId: gym.id }, select: { currency: true } }),
  ]);

  const currency = plan?.currency ?? "USD";
  const months = Array.from({ length: 6 }, (_, i) => monthKey(new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)));
  const revenue = months.map((m) => ({
    month: m,
    revenue: approved.filter((s) => s.approvedAt && monthKey(s.approvedAt) === m).reduce((a, s) => a + s.pricePaid, 0),
  }));
  const thisMonth = revenue[revenue.length - 1].revenue;

  return (
    <>
      <PageHeader
        title={fmt(t.dash.welcome, { name: user.name.split(" ")[0] })}
        subtitle={fmt(t.admin.overviewSubtitle, { gym: gym.name })}
        actions={
          <Link href={`/gyms/${gym.id}`} className="btn btn-secondary">
            {t.admin.viewPublic}
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} accent label={t.admin.activeMembers} value={activeMembers.length} />
        <StatCard icon={Wallet} label={t.admin.monthRevenue} value={formatCurrency(thisMonth, locale, currency)} />
        <StatCard icon={Inbox} label={t.admin.pendingRequests} value={pendingCount} />
        <StatCard icon={Hourglass} label={t.admin.expiringSoon} value={expiring} hint={`${t.admin.trainersCount}: ${trainers}`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <h2 className="mb-4 font-semibold">{t.admin.revenueChart}</h2>
          <RevenueChart data={revenue} currency={currency} />
        </div>
        <div className="card p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">{t.admin.recentRequests}</h2>
            <Link href="/dashboard/subscriptions" className="text-sm font-medium text-volt hover:underline">
              {t.common.viewAll}
            </Link>
          </div>
          {pending.length === 0 ? (
            <div className="flex flex-col items-center py-10 text-center text-sm text-muted">
              <UserRound className="mb-3 size-8 text-faint" />
              {t.admin.noPending}
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {pending.map((s) => (
                <li key={s.id} className="py-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={s.user.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{s.user.name}</p>
                      <p className="truncate text-xs text-muted">
                        {s.plan.name} · {formatCurrency(s.plan.price, locale, s.plan.currency)} · {formatDate(s.createdAt, locale)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <SubscriptionButtons id={s.id} status="PENDING" />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
