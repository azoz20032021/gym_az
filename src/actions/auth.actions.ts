import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { loginSchema, registerSchema } from "@/lib/validators";

export async function loginUser(formData: unknown) {
  try {
    const validated = loginSchema.parse(formData);
    const user = await prisma.user.findUnique({
      where: { email: validated.email },
    });

    if (!user) {
      return { success: false, error: "User not found with this email" };
    }

    const isMatch = await bcrypt.compare(validated.password, user.passwordHash);
    if (!isMatch) {
      return { success: false, error: "Invalid password" };
    }

    return {
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        gymId: user.gymId,
      },
    };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Login failed" };
  }
}

export async function registerUser(formData: unknown) {
  try {
    const validated = registerSchema.parse(formData);
    const existing = await prisma.user.findUnique({
      where: { email: validated.email },
    });

    if (existing) {
      return { success: false, error: "Email already registered" };
    }

    const hashedPassword = await bcrypt.hash(validated.password, 10);
    const newUser = await prisma.user.create({
      data: {
        name: validated.name,
        email: validated.email,
        passwordHash: hashedPassword,
        role: validated.role,
        gymId: validated.gymId,
        phone: validated.phone,
        height: validated.height,
        currentWeight: validated.currentWeight,
        targetWeight: validated.targetWeight,
      },
    });

    return {
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    };
  } catch (err: unknown) {
    return { success: false, error: (err as Error).message || "Registration failed" };
  }
}
