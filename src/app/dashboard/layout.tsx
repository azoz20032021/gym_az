import { DashboardShell, type NavItem } from "@/components/dashboard/shell";
import { getOwnedGym, requireUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, { t }] = await Promise.all([requireUser(), getI18n()]);
  const d = t.dash;
  let nav: NavItem[] = [];

  if (user.role === "MEMBER") {
    nav = [
      { href: "/dashboard", label: d.overview, icon: "overview" },
      { href: "/dashboard/workouts", label: d.workouts, icon: "workouts" },
      { href: "/dashboard/progress", label: d.progress, icon: "progress" },
      { href: "/dashboard/subscription", label: d.subscription, icon: "subscription" },
      { href: "/gyms", label: d.browseGyms, icon: "browse" },
      { href: "/dashboard/profile", label: d.profile, icon: "profile" },
    ];
  } else if (user.role === "TRAINER") {
    nav = [
      { href: "/dashboard", label: d.overview, icon: "overview" },
      { href: "/dashboard/trainees", label: d.trainees, icon: "trainees" },
      { href: "/dashboard/builder", label: d.builder, icon: "builder" },
      { href: "/dashboard/profile", label: d.profile, icon: "profile" },
    ];
  } else {
    const gym = await getOwnedGym(user.id);
    const [pending, unread] = gym
      ? await Promise.all([
          prisma.subscription.count({ where: { gymId: gym.id, status: "PENDING" } }),
          prisma.contactMessage.count({ where: { gymId: gym.id, isRead: false } }),
        ])
      : [0, 0];
    nav = [
      { href: "/dashboard", label: d.overview, icon: "overview" },
      { href: "/dashboard/subscriptions", label: d.subscriptions, icon: "subscriptions", badge: pending },
      { href: "/dashboard/members", label: d.members, icon: "members" },
      { href: "/dashboard/trainers", label: d.trainers, icon: "trainers" },
      { href: "/dashboard/plans", label: d.plans, icon: "plans" },
      { href: "/dashboard/messages", label: d.messages, icon: "messages", badge: unread },
      { href: "/dashboard/gym", label: d.gymProfile, icon: "gym" },
      { href: "/dashboard/profile", label: d.profile, icon: "profile" },
    ];
  }

  return (
    <DashboardShell user={{ name: user.name, email: user.email, roleLabel: d.roles[user.role] }} nav={nav}>
      {children}
    </DashboardShell>
  );
}
