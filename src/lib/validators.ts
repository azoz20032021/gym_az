import { z } from "zod";

// Error messages are dictionary keys under `errors` (translated in the UI).

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

const optionalNumber = z
  .union([z.string(), z.number()])
  .optional()
  .transform((v, ctx) => {
    if (v === undefined || v === "") return undefined;
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) {
      ctx.addIssue({ code: "custom", message: "invalidNumber" });
      return z.NEVER;
    }
    return n;
  });

const requiredNumber = (min = 0) =>
  z.coerce.number({ message: "invalidNumber" }).refine((n) => Number.isFinite(n) && n >= min, "invalidNumber");

export const loginSchema = z.object({
  email: z.email("invalidEmail").trim().toLowerCase(),
  password: z.string().min(1, "required"),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "nameMin"),
    email: z.email("invalidEmail").trim().toLowerCase(),
    password: z.string().min(8, "passwordMin"),
    phone: optionalText,
    accountType: z.enum(["MEMBER", "ADMIN"]),
    gymName: optionalText,
    gymCity: optionalText,
    height: optionalNumber,
    currentWeight: optionalNumber,
    targetWeight: optionalNumber,
  })
  .superRefine((d, ctx) => {
    if (d.accountType === "ADMIN") {
      if (!d.gymName) ctx.addIssue({ code: "custom", path: ["gymName"], message: "required" });
      if (!d.gymCity) ctx.addIssue({ code: "custom", path: ["gymCity"], message: "required" });
    }
  });

export const profileSchema = z.object({
  name: z.string().trim().min(2, "nameMin"),
  phone: optionalText,
  gender: z.enum(["male", "female", ""]).optional(),
  dateOfBirth: optionalText,
  height: optionalNumber,
  currentWeight: optionalNumber,
  targetWeight: optionalNumber,
  bio: optionalText,
  specialty: optionalText,
});

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "required"),
    newPassword: z.string().min(8, "passwordMin"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, { path: ["confirmPassword"], message: "passwordMismatch" });

export const weightLogSchema = z.object({
  weight: requiredNumber(1),
  bodyFat: optionalNumber,
  notes: optionalText,
  date: optionalText,
});

export const exerciseSchema = z.object({
  name: z.string().trim().min(1, "required"),
  sets: z.coerce.number().int().min(1).max(20),
  reps: z.coerce.number().int().min(1).max(200),
  weight: z.coerce.number().min(0).max(1000).optional(),
  restSeconds: z.coerce.number().int().min(0).max(900).optional(),
  notes: z.string().trim().max(200).optional(),
});

export const DAY_VALUES = ["SATURDAY", "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"] as const;

export const workoutPlanSchema = z.object({
  memberId: z.string().min(1, "required"),
  dayOfWeek: z.enum(DAY_VALUES),
  title: z.string().trim().min(1, "required").max(80),
  notes: z.string().trim().max(500).optional(),
  exercises: z.array(exerciseSchema).min(1, "atLeastOneExercise").max(20),
});

export const planSchema = z.object({
  name: z.string().trim().min(2, "required").max(60),
  description: optionalText,
  durationDays: requiredNumber(1),
  price: requiredNumber(0),
  currency: z.string().trim().length(3).default("USD"),
  features: z
    .string()
    .optional()
    .transform((v) =>
      (v ?? "")
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  isPopular: z.boolean().default(false),
});

export const gymSchema = z.object({
  name: z.string().trim().min(2, "required").max(80),
  description: optionalText,
  image: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^https?:\/\//.test(v), "invalidUrl")
    .transform((v) => (v ? v : undefined)),
  address: optionalText,
  city: optionalText,
  phone: optionalText,
  email: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || z.email().safeParse(v).success, "invalidEmail")
    .transform((v) => (v ? v : undefined)),
  openingHours: optionalText,
  amenities: z
    .string()
    .optional()
    .transform((v) =>
      (v ?? "")
        .split(/[\n,،]/)
        .map((s) => s.trim())
        .filter(Boolean),
    ),
});

export const trainerSchema = z.object({
  name: z.string().trim().min(2, "nameMin"),
  email: z.email("invalidEmail").trim().toLowerCase(),
  password: z.string().min(8, "passwordMin"),
  phone: optionalText,
  specialty: optionalText,
});

export const contactSchema = z.object({
  gymId: z.string().min(1, "required"),
  name: z.string().trim().min(2, "nameMin").max(80),
  email: z.email("invalidEmail").trim(),
  phone: optionalText,
  subject: z.string().trim().min(2, "required").max(120),
  message: z.string().trim().min(10, "messageMin").max(2000),
});

export type FieldErrors = Record<string, string>;

export function zodFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export type ActionState = {
  ok?: boolean;
  error?: string; // errors.* key
  message?: string; // success key
  fields?: FieldErrors;
  values?: Record<string, string>;
};
