import "server-only";
import { prisma } from "@/lib/prisma";

/** Trainees of a coach with weekly completion and latest weight. */
export async function getTrainees(trainerId: string) {
  const members = await prisma.user.findMany({
    where: { trainerId, role: "MEMBER" },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      height: true,
      currentWeight: true,
      targetWeight: true,
      workoutPlans: { select: { id: true, exercises: { select: { isCompleted: true } } } },
      weightLogs: { orderBy: { date: "desc" }, take: 1, select: { weight: true, date: true } },
    },
  });

  return members.map((m) => {
    const all = m.workoutPlans.flatMap((p) => p.exercises);
    const done = all.filter((e) => e.isCompleted).length;
    return {
      id: m.id,
      name: m.name,
      email: m.email,
      phone: m.phone,
      height: m.height,
      targetWeight: m.targetWeight,
      latestWeight: m.weightLogs[0]?.weight ?? m.currentWeight,
      latestDate: m.weightLogs[0]?.date ?? null,
      planDays: m.workoutPlans.length,
      done,
      total: all.length,
      pct: all.length ? Math.round((done / all.length) * 100) : 0,
    };
  });
}
