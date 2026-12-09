import type { Metadata } from "next";
import { Trash2, Users } from "lucide-react";
import { requireRole } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { deleteWorkoutPlanAction } from "@/actions/trainer";
import { WorkoutBuilder } from "@/components/dashboard/workout-builder";
import { ActionButton } from "@/components/ui/client";
import { EmptyState, PageHeader } from "@/components/ui/primitives";
import { DAYS } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.trainer.builderTitle };
}

export default async function BuilderPage({ searchParams }: { searchParams: Promise<{ member?: string }> }) {
  const user = await requireRole("TRAINER");
  const { t } = await getI18n();
  const { member } = await searchParams;

  const members = await prisma.user.findMany({
    where: { trainerId: user.id, role: "MEMBER" },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  if (members.length === 0) {
    return (
      <>
        <PageHeader title={t.trainer.builderTitle} subtitle={t.trainer.builderSubtitle} />
        <EmptyState icon={Users} title={t.trainer.noTrainees} text={t.trainer.noTraineesText} />
      </>
    );
  }

  const selected = members.find((m) => m.id === member) ?? members[0];
  const plans = await prisma.workoutPlan.findMany({
    where: { memberId: selected.id },
    include: { exercises: { orderBy: { order: "asc" } } },
  });
  const sorted = [...plans].sort((a, b) => DAYS.indexOf(a.dayOfWeek) - DAYS.indexOf(b.dayOfWeek));

  return (
    <>
      <PageHeader title={t.trainer.builderTitle} subtitle={t.trainer.builderSubtitle} />
      {/* key resets the builder state when switching trainee */}
      <WorkoutBuilder
        key={selected.id}
        members={members}
        memberId={selected.id}
        days={DAYS}
        existing={plans.map((p) => ({
          dayOfWeek: p.dayOfWeek,
          title: p.title,
          notes: p.notes,
          exercises: p.exercises.map((e) => ({
            name: e.name,
            sets: e.sets,
            reps: e.reps,
            weight: e.weight,
            restSeconds: e.restSeconds,
            notes: e.notes,
          })),
        }))}
      />

      <div className="card mt-6 p-6">
        <h2 className="font-semibold">
          {t.trainer.existingPlans} — <span className="text-volt">{selected.name}</span>
        </h2>
        {sorted.length === 0 ? (
          <p className="mt-3 text-sm text-muted">{t.trainer.noPlansYet}</p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((p) => {
              const done = p.exercises.filter((e) => e.isCompleted).length;
              return (
                <div key={p.id} className="rounded-xl border border-line bg-bg/40 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-volt">{t.dash.days[p.dayOfWeek]}</p>
                      <p className="font-semibold">{p.title}</p>
                    </div>
                    <ActionButton action={deleteWorkoutPlanAction.bind(null, p.id)} confirmText={t.common.confirmDelete} className="btn-ghost px-2 text-faint hover:text-danger" title={t.common.delete}>
                      <Trash2 className="size-4" />
                    </ActionButton>
                  </div>
                  <ul className="mt-2 space-y-0.5 text-xs text-muted">
                    {p.exercises.map((e) => (
                      <li key={e.id} className={e.isCompleted ? "text-success" : ""}>
                        {e.isCompleted ? "✓ " : "• "}
                        {e.name} <span dir="ltr">{e.sets}×{e.reps}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-[11px] text-faint">
                    {done}/{p.exercises.length} ✓
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
