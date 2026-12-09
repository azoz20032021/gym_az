import type { Metadata } from "next";
import Link from "next/link";
import { Check, Pencil, Tags } from "lucide-react";
import { requireAdminGym } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { PlanButtons } from "@/components/dashboard/admin-buttons";
import { PlanForm } from "@/components/forms/admin-forms";
import { EmptyState, PageHeader } from "@/components/ui/primitives";
import { asStringArray, cn, fmt, formatCurrency } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.admin.plansTitle };
}

export default async function PlansPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const { gym } = await requireAdminGym();
  const { t, locale } = await getI18n();
  const { edit } = await searchParams;

  const plans = await prisma.subscriptionPlan.findMany({
    where: { gymId: gym.id },
    orderBy: [{ isActive: "desc" }, { price: "asc" }],
    include: { _count: { select: { subscriptions: true } } },
  });
  const editing = plans.find((p) => p.id === edit);

  return (
    <>
      <PageHeader title={t.admin.plansTitle} subtitle={t.admin.plansSubtitle} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {plans.length === 0 ? (
            <EmptyState icon={Tags} title={t.admin.noPlansYet} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {plans.map((p) => (
                <div
                  key={p.id}
                  className={cn("card flex flex-col p-5", p.isPopular && "border-volt/50", !p.isActive && "opacity-60", editing?.id === p.id && "ring-2 ring-volt")}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{p.name}</p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        <span className={cn("badge", p.isActive ? "bg-success/15 text-success" : "bg-faint/20 text-muted")}>
                          {p.isActive ? t.admin.active : t.admin.inactive}
                        </span>
                        {p.isPopular && <span className="badge bg-volt text-volt-ink">{t.gym.popular}</span>}
                      </div>
                    </div>
                    <Link href={`/dashboard/plans?edit=${p.id}`} className="btn btn-ghost btn-sm px-2" aria-label={t.common.edit} title={t.common.edit}>
                      <Pencil className="size-4" />
                    </Link>
                  </div>
                  <p className="mt-4">
                    <span className="text-2xl font-bold">{formatCurrency(p.price, locale, p.currency)}</span>
                    <span className="text-sm text-muted"> {fmt(t.gym.perDays, { n: p.durationDays })}</span>
                  </p>
                  {p.description && <p className="mt-1 text-xs text-muted">{p.description}</p>}
                  <ul className="mt-4 flex-1 space-y-1.5">
                    {asStringArray(p.features).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-ink/85">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-volt" /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                    <span className="text-xs text-muted">{fmt(t.admin.subscribers, { n: p._count.subscriptions })}</span>
                    <PlanButtons id={p.id} isActive={p.isActive} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="card h-fit p-6 lg:sticky lg:top-24">
          <h2 className="mb-4 font-semibold">{editing ? t.admin.editPlan : t.admin.newPlan}</h2>
          <PlanForm
            key={editing?.id ?? "new"}
            plan={
              editing
                ? {
                    id: editing.id,
                    name: editing.name,
                    description: editing.description ?? "",
                    durationDays: editing.durationDays,
                    price: editing.price,
                    currency: editing.currency,
                    features: asStringArray(editing.features),
                    isPopular: editing.isPopular,
                  }
                : undefined
            }
          />
        </div>
      </div>
    </>
  );
}
