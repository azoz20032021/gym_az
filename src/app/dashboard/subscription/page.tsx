import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CreditCard } from "lucide-react";
import { requireRole } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { expireSubscriptions } from "@/lib/subscriptions";
import { cancelPendingSubscriptionAction } from "@/actions/member";
import { ActionButton } from "@/components/ui/client";
import { EmptyState, PageHeader, ProgressBar, StatusBadge } from "@/components/ui/primitives";
import { daysRemaining, fmt, formatCurrency, formatDate, periodProgress } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.member.subTitle };
}

export default async function SubscriptionPage() {
  const user = await requireRole("MEMBER");
  const { t, locale } = await getI18n();
  await expireSubscriptions({ userId: user.id });

  const subs = await prisma.subscription.findMany({
    where: { userId: user.id },
    include: { plan: true, gym: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });
  const active = subs.find((s) => s.status === "ACTIVE");

  return (
    <>
      <PageHeader
        title={t.member.subTitle}
        subtitle={t.member.subSubtitle}
        actions={
          <Link href={active ? `/gyms/${active.gym.id}#plans` : "/gyms"} className="btn btn-primary">
            {t.member.renew} <ArrowRight className="size-4 rtl:-scale-x-100" />
          </Link>
        }
      />

      {active && (
        <div className="relative mb-6 overflow-hidden rounded-2xl border border-volt/40 bg-gradient-to-br from-volt/15 via-surface to-surface p-6 sm:p-8">
          <p className="eyebrow">{t.member.current}</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold">{active.plan.name}</h2>
              <p className="mt-1 text-muted">{active.gym.name}</p>
            </div>
            <div className="text-end">
              <p className="h-display text-5xl text-volt">{daysRemaining(active.endDate)}</p>
              <p className="text-sm text-muted">{t.common.days}</p>
            </div>
          </div>
          <ProgressBar value={periodProgress(active.startDate, active.endDate)} className="mt-6" />
          <div className="mt-2 flex justify-between text-xs text-muted">
            <span>{formatDate(active.startDate, locale)}</span>
            <span>{fmt(t.member.expires, { date: formatDate(active.endDate, locale) })}</span>
          </div>
        </div>
      )}

      {subs.length === 0 ? (
        <EmptyState
          icon={CreditCard}
          title={t.member.noHistory}
          text={t.member.noGymText}
          action={
            <Link href="/gyms" className="btn btn-primary">
              {t.member.findGym}
            </Link>
          }
        />
      ) : (
        <div className="card overflow-hidden">
          <h2 className="p-6 pb-2 font-semibold">{t.member.history}</h2>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>{t.member.gym}</th>
                  <th>{t.member.plan}</th>
                  <th>{t.member.period}</th>
                  <th>{t.member.price}</th>
                  <th>{t.common.status}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {subs.map((s) => (
                  <tr key={s.id}>
                    <td className="font-medium">
                      <Link href={`/gyms/${s.gym.id}`} className="hover:text-volt">
                        {s.gym.name}
                      </Link>
                    </td>
                    <td>{s.plan.name}</td>
                    <td className="whitespace-nowrap text-muted">
                      {s.status === "PENDING" ? `${s.plan.durationDays} ${t.common.days}` : `${formatDate(s.startDate, locale)} – ${formatDate(s.endDate, locale)}`}
                    </td>
                    <td className="whitespace-nowrap">{formatCurrency(s.pricePaid, locale, s.plan.currency)}</td>
                    <td>
                      <StatusBadge status={s.status} label={t.dash.statuses[s.status]} />
                    </td>
                    <td className="text-end">
                      {s.status === "PENDING" && (
                        <ActionButton action={cancelPendingSubscriptionAction.bind(null, s.id)} confirmText={t.common.confirmDelete} className="btn-danger">
                          {t.member.cancelRequest}
                        </ActionButton>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
