import type { Metadata } from "next";
import { Mail, Phone, UserRound } from "lucide-react";
import { requireAdminGym } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { RemoveTrainerButton } from "@/components/dashboard/admin-buttons";
import { TrainerForm } from "@/components/forms/admin-forms";
import { Avatar, EmptyState, PageHeader } from "@/components/ui/primitives";
import { fmt } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.admin.trainersTitle };
}

export default async function TrainersPage() {
  const { gym } = await requireAdminGym();
  const { t } = await getI18n();
  const trainers = await prisma.user.findMany({
    where: { gymId: gym.id, role: "TRAINER" },
    orderBy: { name: "asc" },
    include: { _count: { select: { trainees: true } } },
  });

  return (
    <>
      <PageHeader title={t.admin.trainersTitle} subtitle={t.admin.trainersSubtitle} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {trainers.length === 0 ? (
            <EmptyState icon={UserRound} title={t.admin.noTrainersYet} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {trainers.map((tr) => (
                <div key={tr.id} className="card flex flex-col p-5">
                  <div className="flex items-start gap-3">
                    <Avatar name={tr.name} size="lg" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{tr.name}</p>
                      {tr.specialty && <p className="text-sm text-volt">{tr.specialty}</p>}
                      <p className="mt-1 text-xs text-muted">{fmt(t.admin.traineesCount, { n: tr._count.trainees })}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5 text-sm text-muted">
                    <p className="flex items-center gap-2" dir="ltr">
                      <Mail className="size-3.5" /> {tr.email}
                    </p>
                    {tr.phone && (
                      <p className="flex items-center gap-2" dir="ltr">
                        <Phone className="size-3.5" /> {tr.phone}
                      </p>
                    )}
                  </div>
                  <div className="mt-4 flex justify-end border-t border-line pt-4">
                    <RemoveTrainerButton id={tr.id} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="card h-fit p-6">
          <h2 className="mb-4 font-semibold">{t.admin.addTrainer}</h2>
          <TrainerForm />
        </div>
      </div>
    </>
  );
}
