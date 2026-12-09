import type { Metadata } from "next";
import { Search } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { listCities, listGyms } from "@/lib/queries";
import { GymCard } from "@/components/site/gym-card";
import { fmt } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.gyms.title, description: t.gyms.subtitle };
}

export default async function GymsPage({ searchParams }: { searchParams: Promise<{ q?: string; city?: string }> }) {
  const { t, locale } = await getI18n();
  const { q = "", city = "" } = await searchParams;
  const [gyms, cities] = await Promise.all([listGyms({ q: q.trim() || undefined, city: city || undefined }), listCities()]);

  return (
    <div className="container-x py-14">
      <div className="max-w-2xl">
        <h1 className="h-display text-5xl sm:text-6xl">{t.gyms.title}</h1>
        <p className="mt-4 text-lg text-muted">{t.gyms.subtitle}</p>
      </div>

      <form className="card mt-10 flex flex-col gap-3 p-3 sm:flex-row" role="search">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 size-4 -translate-y-1/2 text-faint" />
          <input name="q" defaultValue={q} placeholder={t.gyms.searchPlaceholder} className="input ps-10" aria-label={t.common.search} />
        </div>
        <select name="city" defaultValue={city} className="input sm:w-56" aria-label={t.auth.gymCity}>
          <option value="">{t.gyms.allCities}</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button className="btn btn-primary">{t.common.search}</button>
      </form>

      <p className="mt-8 text-sm text-muted">{fmt(t.gyms.results, { n: gyms.length })}</p>

      {gyms.length === 0 ? (
        <div className="card mt-4 px-6 py-16 text-center text-muted">{t.gyms.noResults}</div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gyms.map((g) => (
            <GymCard key={g.id} gym={g} t={t} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
