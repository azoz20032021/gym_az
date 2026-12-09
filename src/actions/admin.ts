"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { actionAdminGym } from "@/lib/dal";
import { gymSchema, planSchema, trainerSchema, zodFieldErrors, type ActionState } from "@/lib/validators";

const DAY = 86_400_000;

function done() {
  revalidatePath("/dashboard", "layout");
}

// ---------- Subscriptions ----------

export async function approveSubscriptionAction(id: string) {
  const { gym } = await actionAdminGym();
  const sub = await prisma.subscription.findFirst({
    where: { id, gymId: gym.id, status: "PENDING" },
    include: { plan: true },
  });
  if (!sub) return;

  const now = new Date();
  // Carry over remaining time from an active membership at the same gym.
  const current = await prisma.subscription.findFirst({
    where: { userId: sub.userId, gymId: gym.id, status: "ACTIVE", endDate: { gt: now } },
    orderBy: { endDate: "desc" },
  });
  const start = current ? current.endDate : now;
  const end = new Date(start.getTime() + sub.plan.durationDays * DAY);

  await prisma.$transaction([
    // A member trains at one gym at a time — close memberships elsewhere.
    prisma.subscription.updateMany({
      where: { userId: sub.userId, status: "ACTIVE", gymId: { not: gym.id } },
      data: { status: "CANCELLED" },
    }),
    prisma.subscription.updateMany({
      where: { userId: sub.userId, status: "ACTIVE", gymId: gym.id },
      data: { status: "EXPIRED" },
    }),
    prisma.subscription.update({
      where: { id: sub.id },
      data: { status: "ACTIVE", startDate: now, endDate: end, pricePaid: sub.plan.price, approvedAt: now },
    }),
    prisma.user.update({
      where: { id: sub.userId },
      data: { gymId: gym.id },
    }),
  ]);

  // If the member moved gyms, drop the old coach assignment.
  const member = await prisma.user.findUnique({ where: { id: sub.userId }, include: { trainer: true } });
  if (member?.trainer && member.trainer.gymId !== gym.id) {
    await prisma.user.update({ where: { id: member.id }, data: { trainerId: null } });
  }
  done();
}

export async function rejectSubscriptionAction(id: string) {
  const { gym } = await actionAdminGym();
  await prisma.subscription.updateMany({ where: { id, gymId: gym.id, status: "PENDING" }, data: { status: "CANCELLED" } });
  done();
}

export async function cancelSubscriptionAction(id: string) {
  const { gym } = await actionAdminGym();
  await prisma.subscription.updateMany({ where: { id, gymId: gym.id, status: "ACTIVE" }, data: { status: "CANCELLED" } });
  done();
}

// ---------- Members ----------

export async function assignTrainerAction(memberId: string, trainerId: string) {
  const { gym } = await actionAdminGym();
  const member = await prisma.user.findFirst({ where: { id: memberId, gymId: gym.id, role: "MEMBER" } });
  if (!member) return;
  if (trainerId) {
    const trainer = await prisma.user.findFirst({ where: { id: trainerId, gymId: gym.id, role: "TRAINER" } });
    if (!trainer) return;
  }
  await prisma.user.update({ where: { id: member.id }, data: { trainerId: trainerId || null } });
  done();
}

export async function removeMemberAction(memberId: string) {
  const { gym } = await actionAdminGym();
  const member = await prisma.user.findFirst({ where: { id: memberId, gymId: gym.id, role: "MEMBER" } });
  if (!member) return;
  await prisma.$transaction([
    prisma.subscription.updateMany({
      where: { userId: member.id, gymId: gym.id, status: { in: ["ACTIVE", "PENDING"] } },
      data: { status: "CANCELLED" },
    }),
    prisma.user.update({ where: { id: member.id }, data: { gymId: null, trainerId: null } }),
  ]);
  done();
}

// ---------- Trainers ----------

export async function createTrainerAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { gym } = await actionAdminGym();
  const values = Object.fromEntries(["name", "email", "phone", "specialty"].map((k) => [k, String(fd.get(k) ?? "")]));
  const parsed = trainerSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error), values };
  const d = parsed.data;

  if (await prisma.user.findUnique({ where: { email: d.email } })) return { fields: { email: "emailTaken" }, values };

  await prisma.user.create({
    data: {
      name: d.name,
      email: d.email,
      passwordHash: await bcrypt.hash(d.password, 10),
      phone: d.phone,
      specialty: d.specialty,
      role: "TRAINER",
      gymId: gym.id,
    },
  });
  done();
  return { ok: true, message: "trainerAdded" };
}

export async function removeTrainerAction(trainerId: string) {
  const { gym } = await actionAdminGym();
  const trainer = await prisma.user.findFirst({ where: { id: trainerId, gymId: gym.id, role: "TRAINER" } });
  if (!trainer) return;
  await prisma.$transaction([
    prisma.user.updateMany({ where: { trainerId: trainer.id }, data: { trainerId: null } }),
    prisma.user.update({ where: { id: trainer.id }, data: { gymId: null } }),
  ]);
  done();
}

// ---------- Plans ----------

export async function savePlanAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { gym } = await actionAdminGym();
  const raw = Object.fromEntries(fd);
  const values = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, String(v)]));
  const parsed = planSchema.safeParse({ ...raw, isPopular: fd.get("isPopular") === "on" });
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error), values };
  const d = parsed.data;
  const id = String(fd.get("id") ?? "");

  const data = {
    name: d.name,
    description: d.description ?? null,
    durationDays: Math.round(d.durationDays),
    price: d.price,
    currency: d.currency.toUpperCase(),
    features: d.features,
    isPopular: d.isPopular,
  };

  if (d.isPopular) {
    await prisma.subscriptionPlan.updateMany({ where: { gymId: gym.id, NOT: { id } }, data: { isPopular: false } });
  }

  if (id) {
    const owned = await prisma.subscriptionPlan.findFirst({ where: { id, gymId: gym.id } });
    if (!owned) return { error: "forbidden" };
    await prisma.subscriptionPlan.update({ where: { id }, data });
  } else {
    await prisma.subscriptionPlan.create({ data: { ...data, gymId: gym.id } });
  }
  done();
  revalidatePath(`/gyms/${gym.id}`);
  return { ok: true, message: "saved" };
}

export async function togglePlanAction(id: string) {
  const { gym } = await actionAdminGym();
  const plan = await prisma.subscriptionPlan.findFirst({ where: { id, gymId: gym.id } });
  if (!plan) return;
  await prisma.subscriptionPlan.update({ where: { id }, data: { isActive: !plan.isActive } });
  done();
  revalidatePath(`/gyms/${gym.id}`);
}

export async function deletePlanAction(id: string): Promise<{ hidden?: boolean }> {
  const { gym } = await actionAdminGym();
  const plan = await prisma.subscriptionPlan.findFirst({ where: { id, gymId: gym.id }, include: { _count: { select: { subscriptions: true } } } });
  if (!plan) return {};
  if (plan._count.subscriptions > 0) {
    await prisma.subscriptionPlan.update({ where: { id }, data: { isActive: false } });
    done();
    return { hidden: true };
  }
  await prisma.subscriptionPlan.delete({ where: { id } });
  done();
  revalidatePath(`/gyms/${gym.id}`);
  return {};
}

// ---------- Gym profile ----------

export async function updateGymAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { gym } = await actionAdminGym();
  const parsed = gymSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  await prisma.gym.update({
    where: { id: gym.id },
    data: {
      name: d.name,
      description: d.description ?? null,
      image: d.image ?? null,
      address: d.address ?? null,
      city: d.city ?? null,
      phone: d.phone ?? null,
      email: d.email ?? null,
      openingHours: d.openingHours ?? null,
      amenities: d.amenities,
    },
  });
  done();
  revalidatePath("/gyms");
  revalidatePath(`/gyms/${gym.id}`);
  return { ok: true, message: "saved" };
}

// ---------- Messages ----------

export async function markMessageReadAction(id: string) {
  const { gym } = await actionAdminGym();
  await prisma.contactMessage.updateMany({ where: { id, gymId: gym.id }, data: { isRead: true } });
  done();
}

export async function deleteMessageAction(id: string) {
  const { gym } = await actionAdminGym();
  await prisma.contactMessage.deleteMany({ where: { id, gymId: gym.id } });
  done();
}
