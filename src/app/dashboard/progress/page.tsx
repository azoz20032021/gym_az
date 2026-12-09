import type { Metadata } from "next";
import { Trash2, TrendingDown, TrendingUp } from "lucide-react";
import { requireUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { deleteWeightLogAction } from "@/actions/member";
import { WeightChart } from "@/components/charts";
import { WeightForm } from "@/components/forms/weight-form";
import { BmiCalculator, CalorieCalculator } from "@/components/tools/calculators";
import { ActionButton } from "@/components/ui/client";
import { PageHeader } from "@/components/ui/primitives";
import { ageFrom, cn, formatDate, formatNumber } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.member.progressTitle };
}

export default async function ProgressPage() {
  const user = await requireUser();
  const { t, locale } = await getI18n();
  const logs = await prisma.weightLog.findMany({ where: { userId: user.id }, orderBy: { date: "asc" } });

  const first = logs[0];
  const last = logs[logs.length - 1];
  const change = first && last ? last.weight - first.weight : 0;
  const today = new Date().toISOString().slice(0, 10);
  const age = ageFrom(user.dateOfBirth);

  const summary = [
    { label: t.member.start, value: first ? `${formatNumber(first.weight, locale, 1)} ${t.common.kg}` : "—" },
    { label: t.member.latest, value: last ? `${formatNumber(last.weight, locale, 1)} ${t.common.kg}` : "—" },
    { label: t.member.target, value: user.targetWeight ? `${formatNumber(user.targetWeight, locale, 1)} ${t.common.kg}` : "—" },
  ];

  return (
    <>
      <PageHeader title={t.member.progressTitle} subtitle={t.member.progressSubtitle} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <div className="mb-5 flex flex-wrap items-center gap-x-8 gap-y-3">
            {summary.map((s) => (
              <div key={s.label}>
                <p className="text-xs text-muted">{s.label}</p>
                <p className="text-lg font-bold">{s.value}</p>
              </div>
            ))}
            {logs.length > 1 && (
              <div>
                <p className="text-xs text-muted">{t.member.change}</p>
                <p className={cn("flex items-center gap-1 text-lg font-bold", change <= 0 ? "text-success" : "text-warn")} dir="ltr">
                  {change <= 0 ? <TrendingDown className="size-4" /> : <TrendingUp className="size-4" />}
                  {change > 0 ? "+" : ""}
                  {formatNumber(change, locale, 1)} {t.common.kg}
                </p>
              </div>
            )}
          </div>
          {logs.length > 0 ? (
            <WeightChart data={logs.map((l) => ({ date: l.date.toISOString(), weight: l.weight }))} target={user.targetWeight} />
          ) : (
            <p className="py-20 text-center text-sm text-muted">{t.member.noLogs}</p>
          )}
        </div>

        <div className="card p-6">
          <h2 className="mb-4 font-semibold">{t.member.logWeight}</h2>
          <WeightForm today={today} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <BmiCalculator initialHeight={user.height} initialWeight={last?.weight ?? user.currentWeight} compact />
        <div className="card overflow-hidden">
          <h2 className="p-6 pb-2 font-semibold">{t.member.history}</h2>
          {logs.length === 0 ? (
            <p className="px-6 pb-6 text-sm text-muted">{t.member.noLogs}</p>
          ) : (
            <div className="table-wrap max-h-96 overflow-y-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>{t.common.date}</th>
                    <th>{t.member.weight}</th>
                    <th>{t.member.bodyFat}</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {[...logs].reverse().map((l) => (
                    <tr key={l.id}>
                      <td className="whitespace-nowrap text-muted">
                        {formatDate(l.date, locale)}
                        {l.notes && <span className="block text-xs text-faint">{l.notes}</span>}
                      </td>
                      <td className="font-semibold">{formatNumber(l.weight, locale, 1)}</td>
                      <td className="text-muted">{l.bodyFat ? `${formatNumber(l.bodyFat, locale, 1)}%` : "—"}</td>
                      <td className="text-end">
                        <ActionButton action={deleteWeightLogAction.bind(null, l.id)} confirmText={t.common.confirmDelete} className="btn-ghost px-2 text-faint hover:text-danger" title={t.common.delete}>
                          <Trash2 className="size-4" />
                        </ActionButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6">
        <CalorieCalculator initialHeight={user.height} initialWeight={last?.weight ?? user.currentWeight} initialAge={age} initialGender={user.gender} />
      </div>
    </>
  );
}
