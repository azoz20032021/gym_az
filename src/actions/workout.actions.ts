import { prisma } from "@/lib/prisma";
import { workoutPlanSchema } from "@/lib/validators";
import { DayOfWeek } from "@prisma/client";

export async function createWorkoutPlan(trainerId: string, data: unknown) {
  try {
    const validated = workoutPlanSchema.parse(data);

    const plan = await prisma.workoutPlan.create({
      data: {
        trainerId,
        memberId: validated.memberId,
        dayOfWeek: validated.dayOfWeek as DayOfWeek,
        title: validated.title,
        notes: validated.notes,
        exercises: {
          create: validated.exercises.map((ex, index) => ({
            name: ex.name,
            sets: ex.sets,
            reps: ex.reps,
            weight: ex.weight || 0,
            notes: ex.notes,
            order: index + 1,
          })),
        },
      },
      include: {
        exercises: true,
      },
    });

    return { success: true, plan };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to create workout plan" };
  }
}

export async function getMemberWorkoutPlans(memberId: string) {
  try {
    const plans = await prisma.workoutPlan.findMany({
      where: { memberId },
      include: {
        exercises: {
          orderBy: { order: "asc" },
        },
        trainer: {
          select: { name: true, email: true },
        },
      },
    });
    return { success: true, plans };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to fetch plans" };
  }
}

export async function toggleExerciseCompletion(exerciseId: string, isCompleted: boolean) {
  try {
    const updated = await prisma.exercise.update({
      where: { id: exerciseId },
      data: {
        isCompleted,
        completedAt: isCompleted ? new Date() : null,
      },
    });
    return { success: true, exercise: updated };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to update exercise" };
  }
}
