"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession } from "@/lib/session";
import { loginSchema, registerSchema, zodFieldErrors, type ActionState } from "@/lib/validators";

function safeNext(next: FormDataEntryValue | null) {
  const v = typeof next === "string" ? next : "";
  return v.startsWith("/") && !v.startsWith("//") ? v : "/dashboard";
}

function pickValues(fd: FormData, keys: string[]) {
  const out: Record<string, string> = {};
  for (const k of keys) {
    const v = fd.get(k);
    if (typeof v === "string") out[k] = v;
  }
  return out;
}

export async function loginAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const values = pickValues(fd, ["email"]);
  const parsed = loginSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error), values };

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  const ok = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!user || !ok) return { error: "invalidCredentials", values };

  await createSession(user.id);
  redirect(safeNext(fd.get("next")));
}

export async function registerAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const values = pickValues(fd, ["name", "email", "phone", "accountType", "gymName", "gymCity", "height", "currentWeight", "targetWeight"]);
  const parsed = registerSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error), values };
  const d = parsed.data;

  const exists = await prisma.user.findUnique({ where: { email: d.email } });
  if (exists) return { fields: { email: "emailTaken" }, values };

  const passwordHash = await bcrypt.hash(d.password, 10);
  const user = await prisma.user.create({
    data: {
      name: d.name,
      email: d.email,
      passwordHash,
      phone: d.phone,
      role: d.accountType,
      height: d.height,
      currentWeight: d.currentWeight,
      targetWeight: d.targetWeight,
    },
  });

  if (d.accountType === "ADMIN") {
    await prisma.gym.create({
      data: {
        name: d.gymName!,
        city: d.gymCity,
        ownerId: user.id,
        amenities: [],
        openingHours: "06:00 – 23:00",
      },
    });
  } else if (d.currentWeight) {
    await prisma.weightLog.create({ data: { userId: user.id, weight: d.currentWeight } });
  }

  await createSession(user.id);
  redirect(d.accountType === "ADMIN" ? "/dashboard/gym" : safeNext(fd.get("next")));
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}
