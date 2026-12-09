"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { actionUser } from "@/lib/dal";
import { passwordSchema, profileSchema, zodFieldErrors, type ActionState } from "@/lib/validators";

export async function updateProfileAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await actionUser().catch(() => null);
  if (!user) return { error: "forbidden" };
  const parsed = profileSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  const dob = d.dateOfBirth ? new Date(d.dateOfBirth) : null;

  await prisma.user.update({
    where: { id: user.id },
    data: {
      name: d.name,
      phone: d.phone ?? null,
      gender: d.gender || null,
      dateOfBirth: dob && !isNaN(dob.getTime()) ? dob : null,
      height: d.height ?? null,
      currentWeight: d.currentWeight ?? null,
      targetWeight: d.targetWeight ?? null,
      bio: d.bio ?? null,
      specialty: user.role === "TRAINER" ? (d.specialty ?? null) : undefined,
    },
  });
  revalidatePath("/", "layout");
  return { ok: true, message: "saved" };
}

export async function changePasswordAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await actionUser().catch(() => null);
  if (!user) return { error: "forbidden" };
  const parsed = passwordSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error) };

  const record = await prisma.user.findUnique({ where: { id: user.id } });
  if (!record || !(await bcrypt.compare(parsed.data.currentPassword, record.passwordHash))) {
    return { fields: { currentPassword: "wrongPassword" } };
  }
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(parsed.data.newPassword, 10) },
  });
  return { ok: true, message: "passwordUpdated" };
}
