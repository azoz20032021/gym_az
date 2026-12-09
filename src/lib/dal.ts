import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { readSession } from "@/lib/session";

/** Current signed-in user (fresh from the DB), or null. Cached per request. */
export const getCurrentUser = cache(async () => {
  const session = await readSession();
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.uid },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      gymId: true,
      trainerId: true,
      phone: true,
      gender: true,
      dateOfBirth: true,
      height: true,
      currentWeight: true,
      targetWeight: true,
      bio: true,
      specialty: true,
      createdAt: true,
    },
  });
  return user;
});

export type CurrentUser = NonNullable<Awaited<ReturnType<typeof getCurrentUser>>>;

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireRole(...roles: Role[]) {
  const user = await requireUser();
  if (!roles.includes(user.role)) redirect("/dashboard");
  return user;
}

/** The gym owned by the signed-in admin (each owner manages one gym). */
export const getOwnedGym = cache(async (ownerId: string) => {
  return prisma.gym.findFirst({ where: { ownerId }, orderBy: { createdAt: "asc" } });
});

export async function requireAdminGym() {
  const user = await requireRole("ADMIN");
  const gym = await getOwnedGym(user.id);
  if (!gym) redirect("/dashboard");
  return { user, gym };
}

/** Same checks for use inside server actions (throws instead of redirecting). */
export async function actionUser(...roles: Role[]) {
  const user = await getCurrentUser();
  if (!user) throw new Error("UNAUTHORIZED");
  if (roles.length && !roles.includes(user.role)) throw new Error("FORBIDDEN");
  return user;
}

export async function actionAdminGym() {
  const user = await actionUser("ADMIN");
  const gym = await getOwnedGym(user.id);
  if (!gym) throw new Error("FORBIDDEN");
  return { user, gym };
}
