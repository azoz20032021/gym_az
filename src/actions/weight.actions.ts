import { prisma } from "@/lib/prisma";
import { weightLogSchema } from "@/lib/validators";

export async function logWeight(userId: string, data: unknown) {
  try {
    const validated = weightLogSchema.parse(data);

    const log = await prisma.weightLog.create({
      data: {
        userId,
        weight: validated.weight,
        bodyFat: validated.bodyFat,
        notes: validated.notes,
      },
    });

    // Also update current weight on User model
    await prisma.user.update({
      where: { id: userId },
      data: { currentWeight: validated.weight },
    });

    return { success: true, log };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to log weight" };
  }
}

export async function getWeightHistory(userId: string) {
  try {
    const logs = await prisma.weightLog.findMany({
      where: { userId },
      orderBy: { date: "asc" },
    });
    return { success: true, logs };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to fetch weight history" };
  }
}
