import { prisma } from "@/lib/prisma";
import { gymSchema } from "@/lib/validators";

export async function createGym(ownerId: string, data: unknown) {
  try {
    const validated = gymSchema.parse(data);
    const gym = await prisma.gym.create({
      data: {
        ownerId,
        name: validated.name,
        description: validated.description,
        address: validated.address,
        city: validated.city,
        phone: validated.phone,
        email: validated.email,
      },
    });
    return { success: true, gym };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to create gym" };
  }
}

export async function getAllGyms() {
  try {
    const gyms = await prisma.gym.findMany({
      where: { isActive: true },
      include: {
        plans: {
          where: { isActive: true },
        },
        _count: {
          select: { members: true },
        },
      },
    });
    return { success: true, gyms };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Failed to fetch gyms" };
  }
}
