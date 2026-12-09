import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["ADMIN", "TRAINER", "MEMBER"]).default("MEMBER"),
  gymId: z.string().optional(),
  phone: z.string().optional(),
  height: z.number().positive().optional(),
  currentWeight: z.number().positive().optional(),
  targetWeight: z.number().positive().optional(),
});

export const weightLogSchema = z.object({
  weight: z.number().positive("Weight must be greater than 0"),
  bodyFat: z.number().min(0).max(100).optional(),
  notes: z.string().optional(),
});

export const exerciseSchema = z.object({
  name: z.string().min(1, "Exercise name is required"),
  sets: z.number().int().positive("Sets must be at least 1"),
  reps: z.number().int().positive("Reps must be at least 1"),
  weight: z.number().nonnegative().optional(),
  notes: z.string().optional(),
  order: z.number().int().default(0),
});

export const workoutPlanSchema = z.object({
  memberId: z.string().min(1, "Member is required"),
  dayOfWeek: z.enum(["SATURDAY", "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"]),
  title: z.string().min(1, "Plan title is required"),
  notes: z.string().optional(),
  exercises: z.array(exerciseSchema).min(1, "At least one exercise is required"),
});

export const subscriptionPlanSchema = z.object({
  gymId: z.string().min(1, "Gym is required"),
  name: z.string().min(1, "Plan name is required"),
  description: z.string().optional(),
  durationDays: z.number().int().positive("Duration must be positive"),
  price: z.number().nonnegative("Price must be non-negative"),
  currency: z.string().default("USD"),
  features: z.array(z.string()).default([]),
});

export const gymSchema = z.object({
  name: z.string().min(1, "Gym name is required"),
  description: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
});
