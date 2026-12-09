import { prisma } from "@/lib/prisma";
import { subscriptionPlanSchema } from "@/lib/validators";
import { SubscriptionStatus } from "@prisma/client";

export async function createSubscriptionPlan(data: unknown) {
  try {
    const validated = subscriptionPlanSchema.parse(data);
    const plan = await prisma.subscriptionPlan.create({
      data: {
        gymId: validated.gymId,
        name: validated.name,
        description: validated.description,
        durationDays: validated.durationDays,
        price: validated.price,
        currency: validated.currency,
        features: validated.features,
      },
    });
    return { success: true, plan };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to create plan" };
  }
}

export async function requestSubscription(userId: string, gymId: string, planId: string) {
  try {
    const plan = await prisma.subscriptionPlan.findUnique({ where: { id: planId } });
    if (!plan) return { success: false, error: "Plan not found" };

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + plan.durationDays);

    const sub = await prisma.subscription.create({
      data: {
        userId,
        gymId,
        planId,
        status: SubscriptionStatus.PENDING,
        startDate,
        endDate,
      },
    });

    return { success: true, subscription: sub };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to request subscription" };
  }
}

export async function updateSubscriptionStatus(subscriptionId: string, status: SubscriptionStatus) {
  try {
    const sub = await prisma.subscription.update({
      where: { id: subscriptionId },
      data: { status },
    });
    return { success: true, subscription: sub };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to update subscription" };
  }
}
