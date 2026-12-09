import "server-only";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { asStringArray } from "@/lib/utils";

export type GymListItem = Awaited<ReturnType<typeof listGyms>>[number];

/** Public gym listing with member/trainer counts and the cheapest active plan. */
export async function listGyms(opts: { q?: string; city?: string; take?: number; orderByRating?: boolean } = {}) {
  const where: Prisma.GymWhereInput = { isActive: true };
  if (opts.q) where.name = { contains: opts.q, mode: "insensitive" };
  if (opts.city) where.city = opts.city;

  const gyms = await prisma.gym.findMany({
    where,
    take: opts.take,
    orderBy: opts.orderByRating ? [{ rating: "desc" }, { createdAt: "asc" }] : [{ createdAt: "asc" }],
    include: { plans: { where: { isActive: true }, select: { price: true, currency: true, durationDays: true } } },
  });

  const counts = await prisma.user.groupBy({
    by: ["gymId", "role"],
    where: { gymId: { in: gyms.map((g) => g.id) } },
    _count: true,
  });

  return gyms.map((g) => {
    const cheapest = [...g.plans].sort((a, b) => a.price / a.durationDays - b.price / b.durationDays)[0];
    return {
      id: g.id,
      name: g.name,
      description: g.description,
      image: g.image,
      city: g.city,
      address: g.address,
      rating: g.rating,
      amenities: asStringArray(g.amenities),
      members: counts.find((c) => c.gymId === g.id && c.role === "MEMBER")?._count ?? 0,
      trainers: counts.find((c) => c.gymId === g.id && c.role === "TRAINER")?._count ?? 0,
      fromPrice: cheapest ? { price: cheapest.price, currency: cheapest.currency, days: cheapest.durationDays } : null,
    };
  });
}

export async function listCities() {
  const rows = await prisma.gym.findMany({
    where: { isActive: true, city: { not: null } },
    select: { city: true },
    distinct: ["city"],
    orderBy: { city: "asc" },
  });
  return rows.map((r) => r.city!).filter(Boolean);
}

export async function platformStats() {
  const [gyms, members, trainers, exercises] = await Promise.all([
    prisma.gym.count({ where: { isActive: true } }),
    prisma.user.count({ where: { role: "MEMBER" } }),
    prisma.user.count({ where: { role: "TRAINER" } }),
    prisma.exercise.count(),
  ]);
  return { gyms, members, trainers, exercises };
}
