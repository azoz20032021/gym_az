import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, HeartHandshake, Target, Users } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { platformStats } from "@/lib/queries";
import { IMAGES } from "@/lib/images";
import { formatNumber } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.nav.about, description: t.about.subtitle };
}

export default async function AboutPage() {
  const [{ t, locale }, stats] = await Promise.all([getI18n(), platformStats()]);
  const valueIcons = [Target, Users, Eye, HeartHandshake];

  return (
    <>
      <section className="container-x py-16">
        <p className="eyebrow">{t.nav.about}</p>
        <h1 className="h-display mt-4 max-w-4xl text-5xl leading-[0.95] sm:text-7xl">{t.about.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{t.about.subtitle}</p>
      </section>

      <section className="container-x grid gap-5 md:grid-cols-5">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line md:col-span-3 md:aspect-auto md:h-[28rem]">
          <Image src={IMAGES.about2} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-5 md:col-span-2">
          <div className="rounded-3xl bg-volt p-8 text-volt-ink">
            <h2 className="text-2xl font-bold">{t.about.missionTitle}</h2>
            <p className="mt-3 leading-relaxed text-volt-ink/80">{t.about.missionText}</p>
          </div>
          <div className="card grid flex-1 grid-cols-2 gap-4 p-8">
            {[
              { v: stats.gyms, l: t.home.statGyms },
              { v: stats.members, l: t.home.statMembers },
              { v: stats.trainers, l: t.home.statTrainers },
              { v: stats.exercises, l: t.home.statWorkouts },
            ].map((s) => (
              <div key={s.l}>
                <p className="h-display text-3xl">{formatNumber(s.v, locale)}+</p>
                <p className="text-xs text-muted">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <h2 className="h-display text-4xl sm:text-5xl">{t.about.valuesTitle}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.values.map((v, i) => {
            const Icon = valueIcons[i];
            return (
              <div key={v.title} className="card p-6">
                <Icon className="size-7 text-volt" />
                <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-x grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="h-display text-4xl sm:text-5xl">{t.about.storyTitle}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{t.about.storyText}</p>
          <div className="card mt-8 p-6">
            <h3 className="text-lg font-semibold">{t.about.joinTitle}</h3>
            <p className="mt-1 text-sm text-muted">{t.about.joinText}</p>
            <Link href="/register?type=owner" className="btn btn-primary mt-5">
              {t.home.ctaOwner} <ArrowRight className="size-4 rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-line">
          <Image src={IMAGES.about} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
    </>
  );
}
