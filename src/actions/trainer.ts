"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { actionUser } from "@/lib/dal";
import { workoutPlanSchema, zodFieldErrors, type ActionState } from "@/lib/validators";

export async function saveWorkoutPlanAction(input: unknown): Promise<ActionState> {
  const trainer = await actionUser("TRAINER").catch(() => null);
  if (!trainer) return { error: "forbidden" };

  const parsed = workoutPlanSchema.safeParse(input);
  if (!parsed.success) {
    const fields = zodFieldErrors(parsed.error);
    return { fields, error: fields.exercises ?? (Object.keys(fields).some((k) => k.startsWith("exercises")) ? "required" : undefined) };
  }
  const d = parsed.data;

  const member = await prisma.user.findFirst({ where: { id: d.memberId, trainerId: trainer.id, role: "MEMBER" } });
  if (!member) return { error: "forbidden" };

  await prisma.$transaction([
    prisma.workoutPlan.deleteMany({ where: { memberId: member.id, dayOfWeek: d.dayOfWeek } }),
    prisma.workoutPlan.create({
      data: {
        memberId: member.id,
        trainerId: trainer.id,
        dayOfWeek: d.dayOfWeek,
        title: d.title,
        notes: d.notes || null,
        exercises: {
          create: d.exercises.map((ex, i) => ({
            name: ex.name,
            sets: ex.sets,
            reps: ex.reps,
            weight: ex.weight ?? null,
            restSeconds: ex.restSeconds ?? null,
            notes: ex.notes || null,
            order: i,
          })),
        },
      },
    }),
  ]);

  revalidatePath("/dashboard", "layout");
  return { ok: true, message: "planSaved" };
}

export async function deleteWorkoutPlanAction(id: string) {
  const trainer = await actionUser("TRAINER");
  await prisma.workoutPlan.deleteMany({ where: { id, member: { trainerId: trainer.id } } });
  revalidatePath("/dashboard", "layout");
}
