import "server-only";
import { prisma } from "@/lib/prisma";

/** Lazily flip ACTIVE memberships whose end date has passed to EXPIRED. */
export async function expireSubscriptions(where: { userId?: string; gymId?: string } = {}) {
  await prisma.subscription.updateMany({
    where: { ...where, status: "ACTIVE", endDate: { lt: new Date() } },
    data: { status: "EXPIRED" },
  });
}
