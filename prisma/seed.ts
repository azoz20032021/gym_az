import { PrismaClient, type DayOfWeek } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const DAY = 86_400_000;
const daysAgo = (n: number) => new Date(Date.now() - n * DAY);
const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;

// Only men or people-free gym shots (see src/lib/images.ts).
const GYM_IMAGES = {
  dark: img("1593079831268-3381b0db4a77"),
  bright: img("1540497077202-7c8a3999166f"),
  industrial: img("1623874514711-0f321325f318"),
  studio: img("1576678927484-cc907957088c"),
  machines: img("1570829460005-c840387bb1ca"),
};

async function main() {
  console.log("🌱 Seeding FitHub…");

  await prisma.contactMessage.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.workoutPlan.deleteMany();
  await prisma.weightLog.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.subscriptionPlan.deleteMany();
  await prisma.user.updateMany({ data: { gymId: null, trainerId: null } });
  await prisma.gym.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  // ---------- Owners ----------
  const owner = (name: string, email: string, phone: string) =>
    prisma.user.create({ data: { name, email, passwordHash, role: "ADMIN", phone } });

  const admin = await owner("Ahmed Al-Rashid", "admin@fithub.com", "+964 770 111 2222");
  const owner2 = await owner("Karim Haddad", "karim@fitzonepro.com", "+964 770 333 4444");
  const owner3 = await owner("Murat Demir", "murat@titanstrength.com", "+90 555 987 6543");
  const owner4 = await owner("Yousef Nasser", "yousef@flexfit.com", "+971 50 123 4567");
  const owner5 = await owner("Hassan Jaber", "hassan@ironcore.com", "+964 750 222 3333");

  // ---------- Gyms ----------
  const iron = await prisma.gym.create({
    data: {
      name: "Iron Paradise",
      ownerId: admin.id,
      city: "Baghdad",
      address: "14 Ramadan St, Al-Mansour",
      phone: "+964 770 123 4567",
      email: "info@ironparadise.com",
      openingHours: "Sat–Thu 06:00 – 24:00 · Fri 14:00 – 22:00",
      image: GYM_IMAGES.dark,
      rating: 4.9,
      description:
        "Premium strength & conditioning club with Olympic lifting platforms, a full turf zone, and certified coaches who write every member a personal program.",
      amenities: ["Olympic platforms", "Turf zone", "Sauna", "Locker rooms", "Free parking", "Protein bar", "Wi-Fi"],
    },
  });
  const fitzone = await prisma.gym.create({
    data: {
      name: "FitZone Pro",
      ownerId: owner2.id,
      city: "Erbil",
      address: "100m Street, near Family Mall",
      phone: "+964 750 123 4567",
      email: "info@fitzonepro.com",
      openingHours: "Daily 07:00 – 23:00",
      image: GYM_IMAGES.bright,
      rating: 4.6,
      description: "Bright, modern gym with a huge cardio deck, free-weights area and group classes every evening.",
      amenities: ["Cardio deck", "Group classes", "Showers", "Parking", "Air conditioning"],
    },
  });
  const titan = await prisma.gym.create({
    data: {
      name: "Titan Strength",
      ownerId: owner3.id,
      city: "Istanbul",
      address: "Barbaros Blv. 45, Beşiktaş",
      phone: "+90 555 987 6543",
      email: "info@titanstrength.com",
      openingHours: "Daily 05:00 – 01:00",
      image: GYM_IMAGES.industrial,
      rating: 4.8,
      description: "Hardcore bodybuilding and powerlifting gym — calibrated plates, competition benches and contest-prep coaching.",
      amenities: ["Powerlifting racks", "Calibrated plates", "Posing room", "Supplement store", "Lockers"],
    },
  });
  const flex = await prisma.gym.create({
    data: {
      name: "FlexFit Club",
      ownerId: owner4.id,
      city: "Dubai",
      address: "Al Wasl Rd, Jumeirah",
      phone: "+971 50 123 4567",
      email: "info@flexfit.com",
      openingHours: "Daily 06:00 – 22:00",
      image: GYM_IMAGES.studio,
      rating: 4.7,
      description: "Boutique functional-training club: HIIT, kettlebells, mobility and small-group personal training.",
      amenities: ["HIIT studio", "Kettlebells", "Recovery room", "Towels", "Smoothie bar"],
    },
  });
  const ironcore = await prisma.gym.create({
    data: {
      name: "IronCore Gym",
      ownerId: owner5.id,
      city: "Basra",
      address: "Al-Jazaer St, Basra Center",
      phone: "+964 780 555 6666",
      email: "info@ironcore.com",
      openingHours: "Sat–Thu 08:00 – 23:00",
      image: GYM_IMAGES.machines,
      rating: 4.5,
      description: "Friendly neighbourhood gym with full machine circuits, free weights and affordable plans for students.",
      amenities: ["Machine circuit", "Free weights", "Student discount", "Parking"],
    },
  });

  // ---------- Plans ----------
  const plan = (gymId: string, name: string, durationDays: number, price: number, features: string[], isPopular = false, description?: string) =>
    prisma.subscriptionPlan.create({ data: { gymId, name, durationDays, price, features, isPopular, description } });

  const ironBasic = await plan(iron.id, "Basic", 30, 35, ["Gym floor access", "Locker room", "Free assessment"], false, "Everything you need to train on your own.");
  const ironPremium = await plan(iron.id, "Premium", 30, 60, ["Everything in Basic", "Personal coach", "Weekly program updates", "Sauna access"], true, "Train with a coach who writes your program.");
  const ironElite = await plan(iron.id, "Elite — 3 months", 90, 150, ["Everything in Premium", "Nutrition plan", "Monthly body scan", "Guest passes"], false, "Best value for committed lifters.");
  await plan(fitzone.id, "Monthly", 30, 30, ["Full gym access", "Group classes"], true);
  await plan(fitzone.id, "Quarterly", 90, 80, ["Full gym access", "Group classes", "1 PT session"]);
  await plan(titan.id, "Lifter", 30, 45, ["24/7 access", "Powerlifting area"], true);
  await plan(titan.id, "Contest prep", 90, 240, ["Coach check-ins", "Posing practice", "Diet plan"]);
  await plan(flex.id, "Drop-in pack", 30, 99, ["12 classes", "Recovery room"], true);
  await plan(ironcore.id, "Student", 30, 20, ["Gym access", "Student ID required"], true);
  await plan(ironcore.id, "Standard", 30, 28, ["Gym access", "Lockers"]);

  // ---------- Trainers ----------
  const trainer = (name: string, email: string, gymId: string, specialty: string, bio: string, phone?: string) =>
    prisma.user.create({ data: { name, email, passwordHash, role: "TRAINER", gymId, specialty, bio, phone } });

  const coach = await trainer(
    "Mustafa Kareem",
    "trainer@fithub.com",
    iron.id,
    "Strength & hypertrophy",
    "10 years coaching. Former national-level powerlifter. Loves turning beginners into confident lifters.",
    "+964 770 555 0001",
  );
  const coach2 = await trainer("Omar Saleh", "omar@ironparadise.com", iron.id, "Fat loss & conditioning", "HIIT and conditioning specialist, certified nutrition coach.");
  await trainer("Ali Fadhil", "ali.f@fitzonepro.com", fitzone.id, "Functional training", "Helps busy professionals move and feel better.");
  await trainer("Emre Kaya", "emre@titanstrength.com", titan.id, "Bodybuilding prep", "IFBB pro card holder with 40+ contest preps.");
  await trainer("Rami Aziz", "rami@flexfit.com", flex.id, "Mobility & HIIT", "Mobility-first coaching for long-term results.");

  // ---------- Members ----------
  const member = (name: string, email: string, opts: { height: number; weight: number; target: number; gymId?: string; trainerId?: string; phone?: string; dob?: string }) =>
    prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "MEMBER",
        phone: opts.phone,
        gender: "male",
        dateOfBirth: opts.dob ? new Date(opts.dob) : undefined,
        height: opts.height,
        currentWeight: opts.weight,
        targetWeight: opts.target,
        gymId: opts.gymId,
        trainerId: opts.trainerId,
      },
    });

  const ali = await member("Ali Hassan", "member@fithub.com", { height: 178, weight: 82.4, target: 76, gymId: iron.id, trainerId: coach.id, phone: "+964 771 000 1111", dob: "1997-04-12" });
  const others = await Promise.all([
    member("Zaid Mahmoud", "zaid@example.com", { height: 182, weight: 91, target: 84, gymId: iron.id, trainerId: coach.id }),
    member("Haider Abbas", "haider@example.com", { height: 175, weight: 70, target: 75, gymId: iron.id, trainerId: coach.id }),
    member("Yasser Ibrahim", "yasser@example.com", { height: 170, weight: 88, target: 78, gymId: iron.id, trainerId: coach2.id }),
    member("Mohammed Taha", "mohammed@example.com", { height: 185, weight: 95, target: 88, gymId: iron.id }),
    member("Ahmed Salim", "ahmed.s@example.com", { height: 176, weight: 79, target: 74, gymId: iron.id, trainerId: coach2.id }),
    member("Bilal Qasim", "bilal@example.com", { height: 180, weight: 84, target: 80, gymId: iron.id }),
  ]);
  const [zaid, haider, yasser, mohammed, ahmedS, bilal] = others;
  // People who requested a membership but aren't approved yet
  const newcomer1 = await member("Sajjad Kamil", "sajjad@example.com", { height: 174, weight: 77, target: 72 });
  const newcomer2 = await member("Mustafa Adel", "mustafa.a@example.com", { height: 181, weight: 99, target: 88 });

  // ---------- Subscriptions (spread over 6 months for revenue chart) ----------
  const sub = (userId: string, p: { id: string; gymId: string; price: number; durationDays: number }, status: "ACTIVE" | "EXPIRED" | "PENDING" | "CANCELLED", startedDaysAgo: number) => {
    const start = daysAgo(startedDaysAgo);
    return prisma.subscription.create({
      data: {
        userId,
        gymId: p.gymId,
        planId: p.id,
        status,
        startDate: start,
        endDate: new Date(start.getTime() + p.durationDays * DAY),
        pricePaid: p.price,
        approvedAt: status === "PENDING" ? null : start,
        createdAt: new Date(start.getTime() - DAY),
      },
    });
  };

  await sub(ali.id, ironPremium, "EXPIRED", 160);
  await sub(ali.id, ironPremium, "EXPIRED", 130);
  await sub(ali.id, ironElite, "EXPIRED", 100);
  await sub(ali.id, ironPremium, "ACTIVE", 9);
  await sub(zaid.id, ironElite, "EXPIRED", 150);
  await sub(zaid.id, ironElite, "ACTIVE", 40);
  await sub(haider.id, ironBasic, "EXPIRED", 70);
  await sub(haider.id, ironBasic, "ACTIVE", 27); // expiring soon
  await sub(yasser.id, ironPremium, "EXPIRED", 95);
  await sub(yasser.id, ironPremium, "EXPIRED", 62);
  await sub(yasser.id, ironPremium, "ACTIVE", 20);
  await sub(mohammed.id, ironBasic, "ACTIVE", 5);
  await sub(ahmedS.id, ironPremium, "EXPIRED", 120);
  await sub(ahmedS.id, ironElite, "ACTIVE", 14);
  await sub(bilal.id, ironBasic, "EXPIRED", 45);
  await sub(newcomer1.id, ironPremium, "PENDING", 1);
  await sub(newcomer2.id, ironBasic, "PENDING", 0);

  // ---------- Workout program for the demo member ----------
  type Ex = [name: string, sets: number, reps: number, weight: number | null, rest: number, notes?: string];
  const program: { day: DayOfWeek; title: string; notes?: string; ex: Ex[]; done?: number }[] = [
    {
      day: "SATURDAY",
      title: "Push — Chest, Shoulders & Triceps",
      notes: "Control the eccentric (3 seconds down). Add 2.5 kg on bench if all sets feel easy.",
      done: 5,
      ex: [
        ["Bench Press", 4, 8, 70, 120, "Last set to RPE 8"],
        ["Incline Dumbbell Press", 3, 10, 26, 90],
        ["Overhead Press", 3, 8, 40, 90],
        ["Lateral Raise", 3, 15, 10, 60],
        ["Tricep Pushdown", 3, 12, 30, 60],
      ],
    },
    {
      day: "SUNDAY",
      title: "Pull — Back & Biceps",
      done: 3,
      ex: [
        ["Deadlift", 4, 5, 120, 180, "Reset each rep, neutral spine"],
        ["Pull-ups", 4, 8, null, 120],
        ["Barbell Row", 3, 10, 60, 90],
        ["Face Pull", 3, 15, 20, 60],
        ["Hammer Curl", 3, 12, 14, 60],
      ],
    },
    {
      day: "TUESDAY",
      title: "Legs — Quads & Glutes",
      notes: "Warm up with 10 minutes on the bike and hip mobility.",
      ex: [
        ["Back Squat", 4, 6, 95, 180],
        ["Romanian Deadlift", 3, 10, 80, 120],
        ["Leg Press", 3, 12, 160, 90],
        ["Walking Lunges", 3, 12, 16, 60],
        ["Calf Raise", 4, 15, 60, 45],
      ],
    },
    {
      day: "WEDNESDAY",
      title: "Conditioning & Core",
      ex: [
        ["Rowing Machine", 5, 1, null, 60, "500 m intervals"],
        ["Assault Bike", 6, 1, null, 60, "20s all-out / 40s easy"],
        ["Plank", 3, 1, null, 45, "60 seconds"],
        ["Hanging Leg Raise", 3, 12, null, 60],
      ],
    },
    {
      day: "THURSDAY",
      title: "Upper — Strength",
      ex: [
        ["Bench Press", 5, 5, 75, 150],
        ["Pull-ups", 5, 5, 10, 150, "Weighted"],
        ["Arnold Press", 3, 10, 18, 90],
        ["Barbell Curl", 3, 10, 30, 60],
        ["Skull Crushers", 3, 10, 25, 60],
      ],
    },
  ];

  for (const p of program) {
    await prisma.workoutPlan.create({
      data: {
        memberId: ali.id,
        trainerId: coach.id,
        dayOfWeek: p.day,
        title: p.title,
        notes: p.notes,
        exercises: {
          create: p.ex.map(([name, sets, reps, weight, rest, notes], i) => ({
            name,
            sets,
            reps,
            weight,
            restSeconds: rest,
            notes,
            order: i,
            isCompleted: i < (p.done ?? 0),
            completedAt: i < (p.done ?? 0) ? daysAgo(1) : null,
          })),
        },
      },
    });
  }

  // Shorter programs for the other trainees
  for (const [m, tr] of [
    [zaid, coach],
    [haider, coach],
    [yasser, coach2],
    [ahmedS, coach2],
  ] as const) {
    for (const p of program.slice(0, 3)) {
      await prisma.workoutPlan.create({
        data: {
          memberId: m.id,
          trainerId: tr.id,
          dayOfWeek: p.day,
          title: p.title,
          exercises: {
            create: p.ex.slice(0, 4).map(([name, sets, reps, weight, rest], i) => ({
              name,
              sets,
              reps,
              weight,
              restSeconds: rest,
              order: i,
              isCompleted: Math.random() > 0.45,
            })),
          },
        },
      });
    }
  }

  // ---------- Weight logs (weekly, trending toward target) ----------
  const logSeries = async (userId: string, start: number, weeklyDelta: number, weeks: number, bodyFatStart?: number) => {
    for (let w = weeks; w >= 0; w--) {
      const noise = Math.sin(w * 1.7) * 0.35;
      const weight = Math.round((start + weeklyDelta * (weeks - w) + noise) * 10) / 10;
      await prisma.weightLog.create({
        data: {
          userId,
          weight,
          bodyFat: bodyFatStart ? Math.round((bodyFatStart - (weeks - w) * 0.25) * 10) / 10 : null,
          date: daysAgo(w * 7),
        },
      });
    }
    const latest = await prisma.weightLog.findFirst({ where: { userId }, orderBy: { date: "desc" } });
    if (latest) await prisma.user.update({ where: { id: userId }, data: { currentWeight: latest.weight } });
  };
  await logSeries(ali.id, 88.8, -0.5, 12, 22);
  await logSeries(zaid.id, 95, -0.4, 8);
  await logSeries(haider.id, 66.5, 0.35, 8);
  await logSeries(yasser.id, 92, -0.5, 6);
  await logSeries(ahmedS.id, 82, -0.3, 6);

  // ---------- Messages ----------
  await prisma.contactMessage.createMany({
    data: [
      {
        gymId: iron.id,
        name: "Hussein Raad",
        email: "hussein.raad@example.com",
        phone: "+964 770 987 6543",
        subject: "Personal training price",
        message: "Hi, how much is a personal training package for 3 sessions a week? I'm a beginner and want to start next month.",
        createdAt: daysAgo(0.2),
      },
      {
        gymId: iron.id,
        name: "Ammar Jasim",
        email: "ammar.j@example.com",
        subject: "Family / student discount?",
        message: "Do you offer discounts for university students or for two brothers joining together? Thanks.",
        createdAt: daysAgo(1.5),
      },
      {
        gymId: iron.id,
        name: "Tariq Nouri",
        email: "tariq@example.com",
        subject: "Opening hours on Fridays",
        message: "Are you open on Friday mornings? I can only train before noon on weekends.",
        isRead: true,
        createdAt: daysAgo(6),
      },
    ],
  });

  console.log("✅ Done. Demo logins (password: password123):");
  console.log("   Gym owner → admin@fithub.com");
  console.log("   Trainer   → trainer@fithub.com");
  console.log("   Member    → member@fithub.com");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
