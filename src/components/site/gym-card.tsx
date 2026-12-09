import Link from "next/link";
import { ArrowUpRight, Dumbbell, MapPin, Star, Users } from "lucide-react";
import type { GymListItem } from "@/lib/queries";
import type { Dict } from "@/lib/i18n/en";
import { fmt, formatCurrency, type Locale } from "@/lib/utils";
import { CoverImage } from "@/components/ui/cover-image";

export function GymCard({ gym, t, locale }: { gym: GymListItem; t: Dict; locale: Locale }) {
  return (
    <Link
      href={`/gyms/${gym.id}`}
      className="group card flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-line-2"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <CoverImage
          src={gym.image}
          alt={gym.name}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        <span className="badge absolute top-3 start-3 bg-bg/80 text-ink backdrop-blur">
          <Star className="size-3.5 fill-volt text-volt" />
          {gym.rating.toFixed(1)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{gym.name}</h3>
          <ArrowUpRight className="size-5 shrink-0 text-faint transition group-hover:text-volt rtl:-scale-x-100" />
        </div>
        {gym.city && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-3.5" /> {gym.city}
          </p>
        )}
        {gym.description && <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{gym.description}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 mt-5 text-sm">
          <div className="flex items-center gap-4 text-muted">
            <span className="flex items-center gap-1.5">
              <Users className="size-4" /> {gym.members} <span className="hidden sm:inline">{t.gyms.members}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Dumbbell className="size-4" /> {gym.trainers}
            </span>
          </div>
          {gym.fromPrice && (
            <span className="text-end">
              <span className="text-xs text-faint">{t.gyms.from} </span>
              <span className="font-bold text-volt">{formatCurrency(gym.fromPrice.price, locale, gym.fromPrice.currency)}</span>
              <span className="text-xs text-faint"> {fmt(t.gym.perDays, { n: gym.fromPrice.days })}</span>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
