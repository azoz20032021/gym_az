import Link from "next/link";
import { ArrowRight, CalendarDays, CircleCheck, Circle, Dumbbell, Hourglass, Phone, Scale, Search, Target } from "lucide-react";
import type { CurrentUser } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { getI18n } from "@/lib/i18n/server";
import { expireSubscriptions } from "@/lib/subscriptions";
import { WeightChart } from "@/components/charts";
import { Avatar, EmptyState, PageHeader, ProgressBar, StatCard } from "@/components/ui/primitives";
import { bmiCategory, bmiColor, calculateBMI, daysRemaining, fmt, formatDate, formatNumber, periodProgress, todayDay } from "@/lib/utils";

export async function MemberOverview({ user }: { user: CurrentUser }) {
  const { t, locale } = await getI18n();
  await expireSubscriptions({ userId: user.id });

  const today = todayDay();
  const [active, pending, trainer, todayPlan, exerciseStats, logs] = await Promise.all([
    prisma.subscription.findFirst({
      where: { userId: user.id, status: "ACTIVE" },
      include: { plan: true, gym: true },
      orderBy: { endDate: "desc" },
    }),
    prisma.subscription.findFirst({ where: { userId: user.id, status: "PENDING" }, include: { plan: true, gym: true } }),
    user.trainerId ? prisma.user.findUnique({ where: { id: user.trainerId }, select: { name: true, specialty: true, phone: true } }) : null,
    prisma.workoutPlan.findFirst({ where: { memberId: user.id, dayOfWeek: today }, include: { exercises: { orderBy: { order: "asc" } } } }),
    prisma.exercise.groupBy({ by: ["isCompleted"], where: { workoutPlan: { memberId: user.id } }, _count: true }),
    prisma.weightLog.findMany({ where: { userId: user.id }, orderBy: { date: "desc" }, take: 12 }),
  ]);

  const done = exerciseStats.find((s) => s.isCompleted)?._count ?? 0;
  const total = exerciseStats.reduce((a, s) => a + s._count, 0);
  const weekPct = total ? Math.round((done / total) * 100) : 0;

  const weight = user.currentWeight;
  const bmi = weight && user.height ? calculateBMI(weight, user.height) : null;
  const toGo = weight && user.targetWeight ? Math.abs(weight - user.targetWeight) : null;
  const chartData = [...logs].reverse().map((l) => ({ date: l.date.toISOString(), weight: l.weight }));
  const firstName = user.name.split(" ")[0];

  return (
    <>
      <PageHeader title={fmt(t.dash.welcome, { name: firstName })} subtitle={t.member.overviewSubtitle} />

      {!active && !pending && (
        <div className="mb-6">
          <EmptyState
            icon={Search}
            title={t.member.noGymTitle}
            text={t.member.noGymText}
            action={
              <Link href="/gyms" className="btn btn-primary">
                {t.member.findGym} <ArrowRight className="size-4 rtl:-scale-x-100" />
              </Link>
            }
          />
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Hourglass}
          accent
          label={t.member.membership}
          value={active ? fmt(t.member.daysLeft, { n: daysRemaining(active.endDate) }) : "—"}
          hint={active ? `${active.gym.name} · ${active.plan.name}` : pending ? t.member.pendingNote : t.member.noMembership}
        />
        <StatCard
          icon={Scale}
          label={t.member.currentWeight}
          value={weight ? `${formatNumber(weight, locale, 1)} ${t.common.kg}` : "—"}
          hint={toGo !== null ? (toGo < 0.5 ? t.member.goalReached : fmt(t.member.toGo, { n: formatNumber(toGo, locale, 1) })) : undefined}
        />
        <StatCard
          icon={Target}
          label={t.member.bmi}
          value={bmi ? <span style={{ color: bmiColor[bmiCategory(bmi)] }}>{formatNumber(bmi, locale, 1)}</span> : "—"}
          hint={bmi ? t.tools.bmiCats[bmiCategory(bmi)] : undefined}
        />
        <StatCard
          icon={CalendarDays}
          label={t.member.weeklyProgress}
          value={`${weekPct}%`}
          hint={fmt(t.member.exercisesDone, { done, total })}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* Today's workout */}
        <div className="card p-6 lg:col-span-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-muted">{t.dash.days[today]}</p>
              <h2 className="text-lg font-semibold">{t.member.todayWorkout}</h2>
            </div>
            <Link href="/dashboard/workouts" className="btn btn-secondary btn-sm">
              {t.member.openWorkouts}
            </Link>
          </div>
          {todayPlan ? (
            <>
              <p className="mt-5 text-xl font-bold text-volt">{todayPlan.title}</p>
              <ul className="mt-4 divide-y divide-line">
                {todayPlan.exercises.map((ex) => (
                  <li key={ex.id} className="flex items-center gap-3 py-3">
                    {ex.isCompleted ? <CircleCheck className="size-5 shrink-0 text-volt" /> : <Circle className="size-5 shrink-0 text-faint" />}
                    <span className={ex.isCompleted ? "flex-1 text-muted line-through" : "flex-1 font-medium"}>{ex.name}</span>
                    <span className="text-sm text-muted tabular-nums" dir="ltr">
                      {ex.sets}×{ex.reps}
                      {ex.weight ? ` · ${ex.weight}${t.common.kg}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="mt-6 flex items-center gap-4 rounded-xl bg-surface-2 p-5">
              <Dumbbell className="size-8 shrink-0 text-volt" />
              <div>
                <p className="font-semibold">{t.member.restDay}</p>
                <p className="text-sm text-muted">{t.member.restDayText}</p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6 lg:col-span-2">
          {/* Membership */}
          <div className="card p-6">
            <h2 className="font-semibold">{t.member.membership}</h2>
            {active ? (
              <>
                <p className="mt-3 text-sm text-muted">
                  {active.gym.name} · <span className="text-ink">{active.plan.name}</span>
                </p>
                <ProgressBar value={periodProgress(active.startDate, active.endDate)} className="mt-4" />
                <div className="mt-2 flex justify-between text-xs text-faint">
                  <span>{formatDate(active.startDate, locale)}</span>
                  <span>{fmt(t.member.expires, { date: formatDate(active.endDate, locale) })}</span>
                </div>
              </>
            ) : pending ? (
              <p className="mt-3 rounded-xl bg-warn/10 px-3 py-2.5 text-sm text-warn">
                {pending.gym.name} · {pending.plan.name} — {t.member.pendingNote}
              </p>
            ) : (
              <p className="mt-3 text-sm text-muted">{t.member.noMembership}</p>
            )}
            <Link href="/dashboard/subscription" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-volt hover:underline">
              {t.member.renew} <ArrowRight className="size-3.5 rtl:-scale-x-100" />
            </Link>
          </div>

          {/* Trainer */}
          <div className="card p-6">
            <h2 className="font-semibold">{t.member.trainer}</h2>
            {trainer ? (
              <div className="mt-4 flex items-center gap-3">
                <Avatar name={trainer.name} />
                <div className="flex-1">
                  <p className="font-medium">{trainer.name}</p>
                  {trainer.specialty && <p className="text-xs text-volt">{trainer.specialty}</p>}
                </div>
                {trainer.phone && (
                  <a href={`tel:${trainer.phone}`} className="btn btn-secondary btn-sm px-2.5" aria-label={t.common.phone}>
                    <Phone className="size-4" />
                  </a>
                )}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">{t.member.noTrainer}</p>
            )}
          </div>
        </div>
      </div>

      {chartData.length > 1 && (
        <div className="card mt-6 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">{t.member.chartTitle}</h2>
            <Link href="/dashboard/progress" className="text-sm font-medium text-volt hover:underline">
              {t.common.viewAll}
            </Link>
          </div>
          <WeightChart data={chartData} target={user.targetWeight} height={220} />
        </div>
      )}
    </>
  );
}
