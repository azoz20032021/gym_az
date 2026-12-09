"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { contactSchema, zodFieldErrors, type ActionState } from "@/lib/validators";

export async function sendContactMessageAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const values = Object.fromEntries(["gymId", "name", "email", "phone", "subject", "message"].map((k) => [k, String(fd.get(k) ?? "")]));
  // Honeypot: bots fill hidden fields, people don't.
  if (fd.get("website")) return { ok: true, message: "sent" };

  const parsed = contactSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: zodFieldErrors(parsed.error), values };

  const gym = await prisma.gym.findFirst({ where: { id: parsed.data.gymId, isActive: true } });
  if (!gym) return { fields: { gymId: "required" }, values };

  await prisma.contactMessage.create({ data: parsed.data });
  revalidatePath("/dashboard", "layout");
  return { ok: true, message: "sent", values: { gymId: parsed.data.gymId } };
}
