"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Building2,
  ChartLine,
  ClipboardList,
  CreditCard,
  Dumbbell,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Tags,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { logoutAction } from "@/actions/auth";
import { Logo } from "@/components/brand";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Avatar } from "@/components/ui/primitives";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

const ICONS = {
  overview: LayoutDashboard,
  workouts: Dumbbell,
  progress: ChartLine,
  subscription: CreditCard,
  browse: Search,
  trainees: Users,
  builder: ClipboardList,
  members: Users,
  trainers: UserRound,
  plans: Tags,
  subscriptions: Inbox,
  gym: Building2,
  messages: Inbox,
  profile: UserRound,
} satisfies Record<string, LucideIcon>;

export type NavItem = { href: string; label: string; icon: keyof typeof ICONS; badge?: number };

export function DashboardShell({
  user,
  nav,
  children,
}: {
  user: { name: string; email: string; roleLabel: string };
  nav: NavItem[];
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => (href === "/dashboard" ? pathname === href : pathname.startsWith(href));

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Logo href="/dashboard" />
        <button type="button" className="btn btn-ghost btn-sm lg:hidden" onClick={() => setOpen(false)} aria-label={t.common.close}>
          <X className="size-5" />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {nav.map((item) => {
            const Icon = ICONS[item.icon];
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                    active ? "bg-volt text-volt-ink" : "text-muted hover:bg-surface-2 hover:text-ink",
                  )}
                >
                  <Icon className="size-[18px] shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {!!item.badge && (
                    <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", active ? "bg-volt-ink text-volt" : "bg-volt text-volt-ink")}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 border-t border-line pt-4">
          <Link href="/" className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted hover:bg-surface-2 hover:text-ink">
            <ExternalLink className="size-[18px]" />
            {t.dash.viewSite}
          </Link>
        </div>
      </nav>
      <div className="border-t border-line p-3">
        <div className="flex items-center gap-3 rounded-xl p-2">
          <Avatar name={user.name} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-faint">{user.roleLabel}</p>
          </div>
          <form action={logoutAction}>
            <button className="btn btn-ghost btn-sm px-2" title={t.common.signOut} aria-label={t.common.signOut}>
              <LogOut className="size-4 rtl:-scale-x-100" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh lg:ps-64">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 border-e border-line bg-surface lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 start-0 w-72 max-w-[85vw] border-e border-line bg-surface">{sidebar}</aside>
        </div>
      )}

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-bg/85 px-4 backdrop-blur-xl sm:px-8">
        <div className="flex items-center gap-2">
          <button type="button" className="btn btn-ghost btn-sm px-2 lg:hidden" onClick={() => setOpen(true)} aria-label={t.common.menu}>
            <Menu className="size-5" />
          </button>
          <span className="lg:hidden">
            <Logo href="/dashboard" />
          </span>
        </div>
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <Link href="/dashboard/profile" className="rounded-full" aria-label={t.dash.profile}>
            <Avatar name={user.name} size="sm" />
          </Link>
        </div>
      </header>

      <main className="px-4 py-8 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-6xl animate-fade-up">{children}</div>
      </main>
    </div>
  );
}
