import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock, Mail, MapPin, Phone, Star, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { SubscribeForm } from "@/components/forms/subscribe-form";
import { ContactForm } from "@/components/forms/contact-form";
import { Avatar } from "@/components/ui/primitives";
import { asStringArray, cn, fmt, formatCurrency } from "@/lib/utils";
import { CoverImage } from "@/components/ui/cover-image";

async function getGym(id: string) {
  return prisma.gym.findFirst({
    where: { id, isActive: true },
    include: {
      plans: { where: { isActive: true }, orderBy: { price: "asc" } },
      members: { where: { role: "TRAINER" }, select: { id: true, name: true, specialty: true, bio: true } },
      _count: { select: { members: { where: { role: "MEMBER" } } } },
    },
  });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const gym = await getGym((await params).id);
  return gym ? { title: gym.name, description: gym.description ?? undefined } : {};
}

export default async function GymPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [{ t, locale }, gym, user] = await Promise.all([getI18n(), getGym(id), getCurrentUser()]);
  if (!gym) notFound();

  const amenities = asStringArray(gym.amenities);
  const trainers = gym.members;

  return (
    <>
      {/* Cover */}
      <section className="relative -mt-16 h-[26rem] overflow-hidden sm:h-[30rem]">
        <CoverImage src={gym.image} alt={gym.name} priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-bg/30" />
        <div className="container-x relative flex h-full flex-col justify-end pb-10">
          <Link href="/gyms" className="mb-6 inline-flex w-fit items-center gap-1.5 text-sm text-muted hover:text-ink">
            <ArrowLeft className="size-4 rtl:-scale-x-100" /> {t.nav.gyms}
          </Link>
          <h1 className="h-display text-5xl sm:text-7xl">{gym.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/80">
            <span className="flex items-center gap-1.5">
              <Star className="size-4 fill-volt text-volt" /> {gym.rating.toFixed(1)}
            </span>
            {gym.city && (
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" /> {gym.city}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Users className="size-4" /> {gym._count.members} {t.gyms.members}
            </span>
          </div>
        </div>
      </section>

      <div className="container-x grid gap-10 py-12 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          {gym.description && (
            <section>
              <h2 className="text-xl font-semibold">{t.gym.about}</h2>
              <p className="mt-3 leading-relaxed text-muted">{gym.description}</p>
            </section>
          )}

          {amenities.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold">{t.gym.amenities}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {amenities.map((a) => (
                  <span key={a} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">
                    <Check className="size-3.5 text-volt" />
                    {a}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Plans */}
          <section id="plans" className="scroll-mt-24">
            <h2 className="text-xl font-semibold">{t.gym.plans}</h2>
            {gym.plans.length === 0 ? (
              <p className="card mt-4 p-6 text-sm text-muted">{t.gym.noPlans}</p>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {gym.plans.map((p) => {
                  const features = asStringArray(p.features);
                  return (
                    <div
                      key={p.id}
                      className={cn("relative flex flex-col rounded-2xl border p-6", p.isPopular ? "border-volt bg-volt/[0.04]" : "border-line bg-surface")}
                    >
                      {p.isPopular && (
                        <span className="badge absolute -top-3 start-6 bg-volt text-volt-ink">{t.gym.popular}</span>
                      )}
                      <h3 className="font-semibold">{p.name}</h3>
                      {p.description && <p className="mt-1 text-xs text-muted">{p.description}</p>}
                      <p className="mt-4">
                        <span className="text-3xl font-bold">{formatCurrency(p.price, locale, p.currency)}</span>
                        <span className="text-sm text-muted"> {fmt(t.gym.perDays, { n: p.durationDays })}</span>
                      </p>
                      <ul className="mt-5 mb-6 flex-1 space-y-2">
                        {features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-ink/85">
                            <Check className="mt-0.5 size-4 shrink-0 text-volt" /> {f}
                          </li>
                        ))}
                      </ul>
                      {!user ? (
                        <Link href={`/login?next=/gyms/${gym.id}%23plans`} className={cn("btn w-full", p.isPopular ? "btn-primary" : "btn-secondary")}>
                          {t.gym.loginToSubscribe}
                        </Link>
                      ) : user.role === "MEMBER" ? (
                        <SubscribeForm planId={p.id} highlight={p.isPopular} />
                      ) : (
                        <p className="text-center text-xs text-faint">{t.gym.onlyMembers}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Trainers */}
          <section>
            <h2 className="text-xl font-semibold">{t.gym.trainers}</h2>
            {trainers.length === 0 ? (
              <p className="card mt-4 p-6 text-sm text-muted">{t.gym.noTrainers}</p>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {trainers.map((tr) => (
                  <div key={tr.id} className="card flex items-start gap-4 p-5">
                    <Avatar name={tr.name} size="lg" />
                    <div>
                      <p className="font-semibold">{tr.name}</p>
                      {tr.specialty && <p className="text-sm text-volt">{tr.specialty}</p>}
                      {tr.bio && <p className="mt-2 text-sm leading-relaxed text-muted">{tr.bio}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card space-y-4 p-6">
            <h2 className="font-semibold">{t.gym.contact}</h2>
            {gym.address && (
              <p className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="mt-0.5 size-4 shrink-0 text-volt" /> {gym.address}
                {gym.city ? `, ${gym.city}` : ""}
              </p>
            )}
            {gym.openingHours && (
              <p className="flex items-start gap-3 text-sm text-muted">
                <Clock className="mt-0.5 size-4 shrink-0 text-volt" /> <span dir="ltr">{gym.openingHours}</span>
              </p>
            )}
            {gym.phone && (
              <a href={`tel:${gym.phone}`} className="flex items-center gap-3 text-sm text-muted hover:text-ink">
                <Phone className="size-4 shrink-0 text-volt" /> <span dir="ltr">{gym.phone}</span>
              </a>
            )}
            {gym.email && (
              <a href={`mailto:${gym.email}`} className="flex items-center gap-3 text-sm text-muted hover:text-ink">
                <Mail className="size-4 shrink-0 text-volt" /> {gym.email}
              </a>
            )}
            <a href="#plans" className="btn btn-primary w-full">
              {t.gym.plans}
            </a>
          </div>
          <div className="card p-6">
            <h2 className="mb-4 font-semibold">{t.gym.sendMessage}</h2>
            <ContactForm compact fixedGymId={gym.id} defaults={user ? { name: user.name, email: user.email, phone: user.phone ?? undefined } : undefined} />
          </div>
        </aside>
      </div>
    </>
  );
}
