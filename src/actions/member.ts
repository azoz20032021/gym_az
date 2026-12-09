"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { actionUser } from "@/lib/dal";
import { weightLogSchema, zodFieldErrors, type ActionState } from "@/lib/validators";

export async function requestSubscriptionAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await actionUser("MEMBER").catch(() => null);
  if (!user) return { error: "forbidden" };

  const planId = String(fd.get("planId") ?? "");
  const plan = await prisma.subscriptionPlan.findFirst({ where: { id: planId, isActive: true, gym: { isActive: true } } });
  if (!plan) return { error: "generic" };

  const pending = await prisma.subscription.findFirst({
    where: { userId: user.id, gymId: plan.gymId, status: "PENDING" },
  });
  if (pending) return { error: "alreadyPending" };

  await prisma.subscription.create({
    data: {
      userId: user.id,
      gymId: plan.gymId,
      planId: plan.id,
      status: "PENDING",
      startDate: new Date(),
      endDate: new Date(Date.now() + plan.durationDays * 86_400_000),
      pricePaid: plan.price,
    },
  });

  revalidatePath("/dashboard", "layout");
  revalidatePath(`/gyms/${plan.gymId}`);
  return { ok: true, message: "requestSent" };
}

export async function cancelPendingSubscriptionAction(id: string) {
  const user = await actionUser("MEMBER");
  await prisma.subscription.updateMany({
    where: { id, userId: user.id, status: "PENDING" },
    data: { status: "CANCELLED" },
  });
  revalidatePath("/dashboard", "layout");
}

export async function toggleExerciseAction(exerciseId: string, completed: boolean) {
  const user = await actionUser("MEMBER");
  await prisma.exercise.updateMany({
    where: { id: exerciseId, workoutPlan: { memberId: user.id } },
    data: { isCompleted: completed, completedAt: completed ? new Date() : null },
  });
  revalidatePath("/dashboard", "layout");
}

export async function resetWeekAction() {
  const user = await actionUser("MEMBER");
  await prisma.exercise.updateMany({
    where: { workoutPlan: { memberId: user.id } },
    data: { isCompleted: false, completedAt: null },
  });
  revalidatePath("/dashboard", "layout");
}

export async function addWeightLogAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await actionUser("MEMBER", "TRAINER", "ADMIN").catch(() => null);
  if (!user) return { error: "forbidden" };
  const parsed = weightLogSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error) };

  const { weight, bodyFat, notes, date } = parsed.data;
  // A date-only value for today means "now"; past dates are stored at midday.
  const todayIso = new Date().toISOString().slice(0, 10);
  const when = date && date !== todayIso ? new Date(`${date}T12:00:00`) : new Date();
  await prisma.weightLog.create({
    data: { userId: user.id, weight, bodyFat, notes, date: isNaN(when.getTime()) ? new Date() : when },
  });

  // Keep the profile's current weight in sync with the most recent entry.
  const latest = await prisma.weightLog.findFirst({ where: { userId: user.id }, orderBy: { date: "desc" } });
  if (latest) await prisma.user.update({ where: { id: user.id }, data: { currentWeight: latest.weight } });

  revalidatePath("/dashboard", "layout");
  return { ok: true, message: "saved" };
}

export async function deleteWeightLogAction(id: string) {
  const user = await actionUser();
  await prisma.weightLog.deleteMany({ where: { id, userId: user.id } });
  const latest = await prisma.weightLog.findFirst({ where: { userId: user.id }, orderBy: { date: "desc" } });
  if (latest) await prisma.user.update({ where: { id: user.id }, data: { currentWeight: latest.weight } });
  revalidatePath("/dashboard", "layout");
}
