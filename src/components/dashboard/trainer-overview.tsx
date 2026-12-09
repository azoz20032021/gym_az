import Link from "next/link";
import { CalendarDays, ClipboardList, TrendingUp, Users } from "lucide-react";
import type { CurrentUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { getTrainees } from "@/lib/trainer";
import { Avatar, EmptyState, PageHeader, ProgressBar, StatCard } from "@/components/ui/primitives";
import { fmt, formatNumber } from "@/lib/utils";

export async function TrainerOverview({ user }: { user: CurrentUser }) {
  const { t, locale } = await getI18n();
  const trainees = await getTrainees(user.id);
  const planDays = trainees.reduce((a, m) => a + m.planDays, 0);
  const withPlans = trainees.filter((m) => m.total > 0);
  const avg = withPlans.length ? Math.round(withPlans.reduce((a, m) => a + m.pct, 0) / withPlans.length) : 0;

  return (
    <>
      <PageHeader
        title={fmt(t.dash.welcome, { name: user.name.split(" ")[0] })}
        subtitle={t.trainer.overviewSubtitle}
        actions={
          <Link href="/dashboard/builder" className="btn btn-primary">
            <ClipboardList className="size-4" /> {t.trainer.buildPlan}
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={Users} accent label={t.trainer.totalTrainees} value={trainees.length} />
        <StatCard icon={CalendarDays} label={t.trainer.totalPlans} value={planDays} />
        <StatCard icon={TrendingUp} label={t.trainer.avgCompletion} value={`${avg}%`} />
      </div>

      <div className="mt-6">
        {trainees.length === 0 ? (
          <EmptyState icon={Users} title={t.trainer.noTrainees} text={t.trainer.noTraineesText} />
        ) : (
          <div className="card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">{t.trainer.myTrainees}</h2>
              <Link href="/dashboard/trainees" className="text-sm font-medium text-volt hover:underline">
                {t.common.viewAll}
              </Link>
            </div>
            <ul className="divide-y divide-line">
              {trainees.slice(0, 6).map((m) => (
                <li key={m.id} className="flex flex-wrap items-center gap-4 py-4">
                  <Avatar name={m.name} />
                  <div className="min-w-40 flex-1">
                    <p className="font-medium">{m.name}</p>
                    <p className="text-xs text-muted">
                      {m.latestWeight ? `${formatNumber(m.latestWeight, locale, 1)} ${t.common.kg}` : "—"}
                      {m.targetWeight ? ` → ${m.targetWeight} ${t.common.kg}` : ""} · {fmt(t.trainer.planDays, { n: m.planDays })}
                    </p>
                  </div>
                  <div className="w-full sm:w-48">
                    <div className="mb-1 flex justify-between text-xs text-muted">
                      <span>{t.trainer.completion}</span>
                      <span>{m.pct}%</span>
                    </div>
                    <ProgressBar value={m.pct} />
                  </div>
                  <Link href={`/dashboard/builder?member=${m.id}`} className="btn btn-secondary btn-sm">
                    {t.trainer.buildPlan}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
