import type { Metadata } from "next";
import { Dumbbell } from "lucide-react";
import { requireRole } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { EmptyState, PageHeader } from "@/components/ui/primitives";
import { WorkoutWeek } from "@/components/dashboard/workout-week";
import { DAYS, todayDay } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.member.workoutsTitle };
}

export default async function WorkoutsPage() {
  const user = await requireRole("MEMBER");
  const { t } = await getI18n();
  const plans = await prisma.workoutPlan.findMany({
    where: { memberId: user.id },
    include: { exercises: { orderBy: { order: "asc" } }, trainer: { select: { name: true } } },
  });

  return (
    <>
      <PageHeader title={t.member.workoutsTitle} subtitle={t.member.workoutsSubtitle} />
      {plans.length === 0 ? (
        <EmptyState icon={Dumbbell} title={t.member.noWorkouts} text={t.member.noWorkoutsText} />
      ) : (
        <WorkoutWeek
          days={DAYS}
          today={todayDay()}
          plans={plans.map((p) => ({
            id: p.id,
            title: p.title,
            dayOfWeek: p.dayOfWeek,
            notes: p.notes,
            trainerName: p.trainer.name,
            exercises: p.exercises.map((e) => ({
              id: e.id,
              name: e.name,
              sets: e.sets,
              reps: e.reps,
              weight: e.weight,
              restSeconds: e.restSeconds,
              notes: e.notes,
              isCompleted: e.isCompleted,
            })),
          }))}
        />
      )}
    </>
  );
}
