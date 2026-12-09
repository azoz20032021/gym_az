"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

export function Navbar({ signedIn }: { signedIn: boolean }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/gyms", label: t.nav.gyms },
    { href: "/tools", label: t.nav.tools },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition",
                  isActive(l.href) ? "text-volt" : "text-muted hover:text-ink",
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <div className="hidden items-center gap-2 sm:flex">
            {signedIn ? (
              <Link href="/dashboard" className="btn btn-primary btn-sm">
                <LayoutDashboard className="size-4" />
                {t.common.dashboard}
              </Link>
            ) : (
              <>
                <Link href="/login" className="btn btn-ghost btn-sm">
                  {t.common.signIn}
                </Link>
                <Link href="/register" className="btn btn-primary btn-sm">
                  {t.common.getStarted}
                </Link>
              </>
            )}
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm lg:hidden"
            aria-label={t.common.menu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line lg:hidden">
          <ul className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-base font-medium",
                    isActive(l.href) ? "bg-surface-2 text-volt" : "text-muted hover:bg-surface",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
              {signedIn ? (
                <Link href="/dashboard" className="btn btn-primary col-span-2">
                  {t.common.dashboard}
                </Link>
              ) : (
                <>
                  <Link href="/login" className="btn btn-secondary">
                    {t.common.signIn}
                  </Link>
                  <Link href="/register" className="btn btn-primary">
                    {t.common.getStarted}
                  </Link>
                </>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
