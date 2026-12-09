import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BicepsFlexed,
  Building2,
  Check,
  ClipboardList,
  Dumbbell,
  HeartPulse,
  Quote,
  Salad,
  Star,
  Trophy,
  UserRound,
  Zap,
} from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { listGyms, platformStats } from "@/lib/queries";
import { IMAGES } from "@/lib/images";
import { GymCard } from "@/components/site/gym-card";
import { formatNumber } from "@/lib/utils";

export default async function HomePage() {
  const { t, locale } = await getI18n();
  const [stats, featured] = await Promise.all([platformStats(), listGyms({ take: 3, orderByRating: true })]);

  const programIcons = [Dumbbell, Zap, HeartPulse, BicepsFlexed, Activity, Salad];
  const roleIcons = [UserRound, ClipboardList, Building2];
  const stepIcons = [Building2, ClipboardList, Trophy];

  const statItems = [
    { value: stats.gyms, label: t.home.statGyms },
    { value: stats.members, label: t.home.statMembers },
    { value: stats.trainers, label: t.home.statTrainers },
    { value: stats.exercises, label: t.home.statWorkouts },
  ];

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 start-1/3 size-[36rem] rounded-full bg-volt/10 blur-[120px]" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/10 px-3.5 py-1.5 text-xs font-semibold text-volt">
              <BicepsFlexed className="size-3.5" />
              {t.home.heroBadge}
            </span>
            <h1 className="h-display mt-6 text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
              {t.home.heroTitle1}
              <br />
              <span className="text-volt">{t.home.heroTitle2}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t.home.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/gyms" className="btn btn-primary btn-lg">
                {t.home.heroCta}
                <ArrowRight className="size-5 rtl:-scale-x-100" />
              </Link>
              <Link href="/register" className="btn btn-secondary btn-lg">
                {t.home.heroCta2}
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3 rtl:space-x-reverse">
                {["#d4ff3f", "#60a5fa", "#f472b6", "#fbbf24"].map((c, i) => (
                  <span key={c} className="flex size-10 items-center justify-center rounded-full border-2 border-bg text-xs font-bold text-bg" style={{ background: c }}>
                    {["SK", "OD", "LT", "AH"][i]}
                  </span>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-0.5 text-volt">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-0.5 text-muted">
                  <span className="font-semibold text-ink">{formatNumber(stats.members, locale)}+</span> {t.home.statMembers}
                </p>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line">
              <Image src={IMAGES.hero} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent" />
            </div>
            <div className="card absolute -start-4 bottom-10 w-56 p-4 shadow-2xl sm:-start-10">
              <p className="text-xs text-muted">{t.member.weeklyProgress}</p>
              <p className="mt-1 text-2xl font-bold">
                18 / 20 <span className="text-sm font-medium text-muted">✓</span>
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full w-[90%] rounded-full bg-volt" />
              </div>
            </div>
            <div className="card absolute -end-3 top-10 flex items-center gap-3 p-3.5 shadow-2xl sm:-end-6">
              <span className="flex size-10 items-center justify-center rounded-xl bg-volt text-volt-ink">
                <Trophy className="size-5" />
              </span>
              <div>
                <p className="text-xs text-muted">{t.member.currentWeight}</p>
                <p className="font-bold">
                  -6.4 <span className="text-xs text-muted">{t.common.kg}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="border-y border-line bg-surface/50">
        <div className="container-x grid grid-cols-2 divide-line py-10 md:grid-cols-4 md:divide-x rtl:md:divide-x-reverse">
          {statItems.map((s) => (
            <div key={s.label} className="px-4 py-3 text-center">
              <p className="h-display text-4xl text-ink sm:text-5xl">
                {formatNumber(s.value, locale)}
                <span className="text-volt">+</span>
              </p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="container-x py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">01 — 03</p>
          <h2 className="h-display mt-3 text-4xl sm:text-5xl">{t.home.howTitle}</h2>
          <p className="mt-4 text-muted">{t.home.howSubtitle}</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.home.steps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <div key={s.title} className="card group relative overflow-hidden p-7 transition hover:border-volt/40">
                <span className="h-display absolute -end-2 -top-6 text-[7rem] leading-none text-surface-2 transition group-hover:text-volt/10">
                  {i + 1}
                </span>
                <span className="relative flex size-12 items-center justify-center rounded-xl bg-volt text-volt-ink">
                  <Icon className="size-6" />
                </span>
                <h3 className="relative mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- PROGRAMS ---------- */}
      <section className="container-x">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">{t.nav.gyms}</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl">{t.home.programsTitle}</h2>
            <p className="mt-4 text-muted">{t.home.programsSubtitle}</p>
          </div>
          <Link href="/gyms" className="btn btn-secondary">
            {t.home.heroCta} <ArrowRight className="size-4 rtl:-scale-x-100" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.programs.map((p, i) => {
            const Icon = programIcons[i];
            return (
              <div key={p.title} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                <Image src={IMAGES.programs[i]} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/10" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-volt text-volt-ink">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="h-display mt-4 text-2xl">{p.title}</h3>
                  <p className="mt-1 text-sm text-ink/80">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- ROLES ---------- */}
      <section className="container-x py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="h-display text-4xl sm:text-5xl">{t.home.rolesTitle}</h2>
          <p className="mt-4 text-muted">{t.home.rolesSubtitle}</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {t.home.roles.map((r, i) => {
            const Icon = roleIcons[i];
            const highlight = i === 0;
            return (
              <div key={r.title} className={highlight ? "rounded-2xl bg-volt p-7 text-volt-ink" : "card p-7"}>
                <Icon className={highlight ? "size-8" : "size-8 text-volt"} />
                <h3 className="mt-5 text-2xl font-bold">{r.title}</h3>
                <p className={highlight ? "mt-1 text-sm text-volt-ink/70" : "mt-1 text-sm text-muted"}>{r.desc}</p>
                <ul className="mt-6 space-y-3">
                  {r.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm font-medium">
                      <Check className={highlight ? "mt-0.5 size-4 shrink-0" : "mt-0.5 size-4 shrink-0 text-volt"} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- FEATURED GYMS ---------- */}
      {featured.length > 0 && (
        <section className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="h-display text-4xl sm:text-5xl">{t.home.featuredTitle}</h2>
              <p className="mt-3 text-muted">{t.home.featuredSubtitle}</p>
            </div>
            <Link href="/gyms" className="btn btn-ghost">
              {t.common.viewAll} <ArrowRight className="size-4 rtl:-scale-x-100" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((g) => (
              <GymCard key={g.id} gym={g} t={t} locale={locale} />
            ))}
          </div>
        </section>
      )}

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="container-x py-24">
        <h2 className="h-display text-center text-4xl sm:text-5xl">{t.home.testimonialsTitle}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.home.testimonials.map((q) => (
            <figure key={q.name} className="card flex flex-col p-7">
              <Quote className="size-8 text-volt" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-ink/90">{q.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span className="flex size-10 items-center justify-center rounded-full bg-surface-2 text-sm font-bold text-volt">{q.name[0]}</span>
                <span>
                  <span className="block text-sm font-semibold">{q.name}</span>
                  <span className="block text-xs text-muted">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-line">
          <Image src={IMAGES.cta} alt="" fill sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent rtl:bg-gradient-to-l" />
          <div className="relative max-w-2xl px-8 py-16 sm:px-14 sm:py-20">
            <h2 className="h-display text-4xl sm:text-6xl">{t.home.ctaTitle}</h2>
            <p className="mt-4 text-lg text-muted">{t.home.ctaSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn btn-primary btn-lg">
                {t.home.ctaButton}
              </Link>
              <Link href="/register?type=owner" className="btn btn-secondary btn-lg">
                {t.home.ctaOwner}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
