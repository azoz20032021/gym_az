import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Users } from "lucide-react";
import { requireRole } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { getTrainees } from "@/lib/trainer";
import { Avatar, EmptyState, PageHeader, ProgressBar } from "@/components/ui/primitives";
import { bmiCategory, bmiColor, calculateBMI, fmt, formatDate, formatNumber } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.trainer.traineesTitle };
}

export default async function TraineesPage() {
  const user = await requireRole("TRAINER");
  const { t, locale } = await getI18n();
  const trainees = await getTrainees(user.id);

  return (
    <>
      <PageHeader title={t.trainer.traineesTitle} subtitle={t.trainer.traineesSubtitle} />
      {trainees.length === 0 ? (
        <EmptyState icon={Users} title={t.trainer.noTrainees} text={t.trainer.noTraineesText} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {trainees.map((m) => {
            const bmi = m.latestWeight && m.height ? calculateBMI(m.latestWeight, m.height) : null;
            return (
              <div key={m.id} className="card p-6">
                <div className="flex items-start gap-4">
                  <Avatar name={m.name} size="lg" />
                  <div className="min-w-0 flex-1">
                    <p className="text-lg font-semibold">{m.name}</p>
                    <p className="truncate text-sm text-muted" dir="ltr">
                      {m.email}
                    </p>
                    {m.phone && (
                      <a href={`tel:${m.phone}`} className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink" dir="ltr">
                        <Phone className="size-3" /> {m.phone}
                      </a>
                    )}
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-surface-2 p-3">
                    <p className="text-xs text-muted">{t.trainer.latestWeight}</p>
                    <p className="mt-0.5 font-bold">{m.latestWeight ? formatNumber(m.latestWeight, locale, 1) : "—"}</p>
                    {m.latestDate && <p className="text-[10px] text-faint">{formatDate(m.latestDate, locale, { month: "short", day: "numeric" })}</p>}
                  </div>
                  <div className="rounded-xl bg-surface-2 p-3">
                    <p className="text-xs text-muted">{t.member.target}</p>
                    <p className="mt-0.5 font-bold">{m.targetWeight ?? "—"}</p>
                  </div>
                  <div className="rounded-xl bg-surface-2 p-3">
                    <p className="text-xs text-muted">{t.member.bmi}</p>
                    <p className="mt-0.5 font-bold" style={bmi ? { color: bmiColor[bmiCategory(bmi)] } : undefined}>
                      {bmi ? formatNumber(bmi, locale, 1) : "—"}
                    </p>
                  </div>
                </div>
                <div className="mt-5">
                  <div className="mb-1.5 flex justify-between text-xs text-muted">
                    <span>
                      {t.trainer.completion} · {fmt(t.trainer.planDays, { n: m.planDays })}
                    </span>
                    <span>{m.pct}%</span>
                  </div>
                  <ProgressBar value={m.pct} />
                </div>
                <Link href={`/dashboard/builder?member=${m.id}`} className="btn btn-secondary mt-5 w-full">
                  {t.trainer.buildPlan}
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
