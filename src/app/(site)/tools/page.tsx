import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/dal";
import { BmiCalculator, CalorieCalculator } from "@/components/tools/calculators";
import { ageFrom } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.tools.title, description: t.tools.subtitle };
}

export default async function ToolsPage() {
  const [{ t }, user] = await Promise.all([getI18n(), getCurrentUser()]);
  const age = ageFrom(user?.dateOfBirth);

  return (
    <div className="container-x py-14">
      <div className="max-w-2xl">
        <h1 className="h-display text-5xl sm:text-6xl">{t.tools.title}</h1>
        <p className="mt-4 text-lg text-muted">{t.tools.subtitle}</p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
        <BmiCalculator initialHeight={user?.height} initialWeight={user?.currentWeight} />
        <CalorieCalculator initialHeight={user?.height} initialWeight={user?.currentWeight} initialAge={age} initialGender={user?.gender} />
      </div>
    </div>
  );
}
