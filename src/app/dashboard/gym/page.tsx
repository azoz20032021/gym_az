import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { requireAdminGym } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { GymForm } from "@/components/forms/admin-forms";
import { PageHeader } from "@/components/ui/primitives";
import { asStringArray } from "@/lib/utils";
import { CoverImage } from "@/components/ui/cover-image";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.admin.gymTitle };
}

export default async function GymProfilePage() {
  const { gym } = await requireAdminGym();
  const { t } = await getI18n();

  return (
    <>
      <PageHeader
        title={t.admin.gymTitle}
        subtitle={t.admin.gymSubtitle}
        actions={
          <Link href={`/gyms/${gym.id}`} className="btn btn-secondary">
            <ExternalLink className="size-4" /> {t.admin.viewPublic}
          </Link>
        }
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <GymForm
            gym={{
              name: gym.name,
              description: gym.description ?? "",
              image: gym.image ?? "",
              address: gym.address ?? "",
              city: gym.city ?? "",
              phone: gym.phone ?? "",
              email: gym.email ?? "",
              openingHours: gym.openingHours ?? "",
              amenities: asStringArray(gym.amenities),
            }}
          />
        </div>
        <div className="card h-fit overflow-hidden">
          <div className="relative aspect-video">
            <CoverImage src={gym.image} alt={gym.name} sizes="400px" />
          </div>
          <div className="p-5">
            <p className="font-semibold">{gym.name}</p>
            <p className="text-sm text-muted">{gym.city}</p>
          </div>
        </div>
      </div>
    </>
  );
}
