import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)} dir="ltr">
      <span className="flex size-9 items-center justify-center rounded-xl bg-volt text-volt-ink transition group-hover:rotate-[-8deg]">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" aria-hidden>
          <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
        </svg>
      </span>
      <span className="font-[family-name:var(--font-oswald)] text-xl font-bold tracking-wide uppercase">
        Fit<span className="text-volt">Hub</span>
      </span>
    </Link>
  );
}
