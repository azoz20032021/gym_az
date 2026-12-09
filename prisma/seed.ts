import { PrismaClient, Role, SubscriptionStatus, DayOfWeek } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Clean database
  await prisma.exercise.deleteMany();
  await prisma.workoutPlan.deleteMany();
  await prisma.weightLog.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.subscriptionPlan.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();
  await prisma.gym.deleteMany();

  const hashedPassword = await bcrypt.hash("password123", 10);

  // 1. Create Admin User (Gym Owner)
  const admin = await prisma.user.create({
    data: {
      name: "Ahmed Al-Rashid",
      email: "admin@fithub.com",
      passwordHash: hashedPassword,
      role: Role.ADMIN,
      phone: "+90 555 111 2222",
      height: 180,
      currentWeight: 85,
      targetWeight: 80,
    },
  });

  // 2. Create Gyms
  const gym1 = await prisma.gym.create({
    data: {
      name: "Iron Paradise",
      description: "Premium fitness center with state-of-the-art equipment, Olympic lifting platforms, and expert trainers.",
      address: "123 Fitness Ave, Downtown",
      city: "Istanbul",
      phone: "+90 555 123 4567",
      email: "info@ironparadise.com",
      ownerId: admin.id,
    },
  });

  const gym2 = await prisma.gym.create({
    data: {
      name: "FitZone Pro",
      description: "Modern gym with cardio zone, free weights, group classes, and personal training services.",
      address: "456 Power Street, City Center",
      city: "Baghdad",
      phone: "+964 770 123 4567",
      email: "info@fitzonepro.com",
      ownerId: admin.id,
    },
  });

  // 3. Create Subscription Plans for Gym 1
  const planBasic = await prisma.subscriptionPlan.create({
    data: {
      gymId: gym1.id,
      name: "Basic Monthly",
      description: "Access to gym floor and basic equipment",
      durationDays: 30,
      price: 29.99,
      currency: "USD",
      features: ["Gym Floor Access", "Locker Room", "Basic Equipment"],
    },
  });

  const planPro = await prisma.subscriptionPlan.create({
    data: {
      gymId: gym1.id,
      name: "Premium Monthly",
      description: "Full access with personal trainer sessions",
      durationDays: 30,
      price: 59.99,
      currency: "USD",
      features: ["Full Gym Access", "Personal Trainer (2x/week)", "Locker Room", "Sauna & Steam", "Group Classes"],
    },
  });

  const planElite = await prisma.subscriptionPlan.create({
    data: {
      gymId: gym1.id,
      name: "Annual Elite",
      description: "Best value — unlimited everything for a year",
      durationDays: 365,
      price: 499.99,
      currency: "USD",
      features: ["Unlimited Access", "Personal Trainer (4x/week)", "Nutrition Plan", "Body Composition Analysis", "Priority Booking", "Guest Passes (4/month)"],
    },
  });

  // 4. Create Trainer
  const trainer = await prisma.user.create({
    data: {
      name: "Coach Mehmet",
      email: "trainer@fithub.com",
      passwordHash: hashedPassword,
      role: Role.TRAINER,
      gymId: gym1.id,
      phone: "+90 555 333 4444",
      height: 185,
      currentWeight: 90,
      targetWeight: 88,
    },
  });

  // 5. Create Members
  const member1 = await prisma.user.create({
    data: {
      name: "Ali Hassan",
      email: "member@fithub.com",
      passwordHash: hashedPassword,
      role: Role.MEMBER,
      gymId: gym1.id,
      trainerId: trainer.id,
      phone: "+964 770 555 6666",
      height: 175,
      currentWeight: 78,
      targetWeight: 72,
    },
  });

  const member2 = await prisma.user.create({
    data: {
      name: "Sara Yilmaz",
      email: "sara@fithub.com",
      passwordHash: hashedPassword,
      role: Role.MEMBER,
      gymId: gym1.id,
      trainerId: trainer.id,
      phone: "+90 555 777 8888",
      height: 165,
      currentWeight: 65,
      targetWeight: 58,
    },
  });

  // 6. Create Subscriptions
  const startDate = new Date();
  const endDate = new Date();
  endDate.setDate(startDate.getDate() + 30);

  await prisma.subscription.create({
    data: {
      userId: member1.id,
      gymId: gym1.id,
      planId: planPro.id,
      status: SubscriptionStatus.ACTIVE,
      startDate: startDate,
      endDate: endDate,
    },
  });

  await prisma.subscription.create({
    data: {
      userId: member2.id,
      gymId: gym1.id,
      planId: planElite.id,
      status: SubscriptionStatus.ACTIVE,
      startDate: startDate,
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    },
  });

  // 7. Create Workout Plans & Exercises
  const workoutPlan = await prisma.workoutPlan.create({
    data: {
      memberId: member1.id,
      trainerId: trainer.id,
      title: "Chest & Triceps Mastery",
      dayOfWeek: DayOfWeek.MONDAY,
      notes: "Focus on controlled eccentric phase and explosive press.",
      exercises: {
        create: [
          { name: "Barbell Bench Press", sets: 4, reps: 10, weight: 65, notes: "Warm up with bar first", order: 1, isCompleted: true },
          { name: "Incline Dumbbell Press", sets: 3, reps: 12, weight: 26, notes: "30 degree bench angle", order: 2, isCompleted: true },
          { name: "Cable Flyes", sets: 3, reps: 15, weight: 15, notes: "Squeeze for 1 sec at peak", order: 3, isCompleted: false },
          { name: "Triceps Rope Pushdown", sets: 4, reps: 12, weight: 25, notes: "Keep elbows fixed", order: 4, isCompleted: false },
          { name: "Overhead Dumbbell Extension", sets: 3, reps: 10, weight: 22, notes: "Deep stretch", order: 5, isCompleted: false },
        ],
      },
    },
  });

  // 8. Create Weight Logs for Member 1
  const logDates = [60, 50, 40, 30, 20, 10, 0];
  const weights = [85.0, 83.8, 82.5, 81.0, 79.8, 78.5, 78.0];
  const bodyFats = [22.0, 21.2, 20.5, 19.5, 18.5, 17.5, 17.0];

  for (let i = 0; i < logDates.length; i++) {
    const d = new Date();
    d.setDate(d.getDate() - logDates[i]);
    await prisma.weightLog.create({
      data: {
        userId: member1.id,
        weight: weights[i],
        bodyFat: bodyFats[i],
        date: d,
        notes: i === 0 ? "Initial assessment" : i === logDates.length - 1 ? "Great progress!" : null,
      },
    });
  }

  console.log("✅ Database seeded successfully!");
  console.log("-----------------------------------------");
  console.log("Credentials (Password for all: password123):");
  console.log("👑 Admin:   admin@fithub.com");
  console.log("🏋️ Trainer: trainer@fithub.com");
  console.log("🏃 Member:  member@fithub.com");
  console.log("-----------------------------------------");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
