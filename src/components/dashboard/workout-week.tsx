"use client";

import { useOptimistic, useState, useTransition } from "react";
import { Check, RotateCcw, Timer } from "lucide-react";
import type { DayOfWeek } from "@prisma/client";
import { resetWeekAction, toggleExerciseAction } from "@/actions/member";
import { ProgressBar } from "@/components/ui/primitives";
import { useI18n } from "@/lib/i18n/client";
import { cn, fmt } from "@/lib/utils";

type Exercise = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number | null;
  restSeconds: number | null;
  notes: string | null;
  isCompleted: boolean;
};
type Plan = { id: string; title: string; dayOfWeek: DayOfWeek; notes: string | null; trainerName: string; exercises: Exercise[] };

export function WorkoutWeek({ plans, days, today }: { plans: Plan[]; days: DayOfWeek[]; today: DayOfWeek }) {
  const { t } = useI18n();
  const planDays = days.filter((d) => plans.some((p) => p.dayOfWeek === d));
  const [day, setDay] = useState<DayOfWeek>(planDays.includes(today) ? today : (planDays[0] ?? today));
  const [, start] = useTransition();
  const [resetting, startReset] = useTransition();

  const [optimistic, setOptimistic] = useOptimistic(plans, (state, upd: { id: string; done: boolean } | "reset") =>
    state.map((p) => ({
      ...p,
      exercises: p.exercises.map((e) =>
        upd === "reset" ? { ...e, isCompleted: false } : e.id === upd.id ? { ...e, isCompleted: upd.done } : e,
      ),
    })),
  );

  const plan = optimistic.find((p) => p.dayOfWeek === day);
  const all = optimistic.flatMap((p) => p.exercises);
  const doneAll = all.filter((e) => e.isCompleted).length;

  const toggle = (ex: Exercise) =>
    start(async () => {
      setOptimistic({ id: ex.id, done: !ex.isCompleted });
      await toggleExerciseAction(ex.id, !ex.isCompleted);
    });

  return (
    <div className="space-y-6">
      {/* Week summary */}
      <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
        <div className="flex-1">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-medium">{t.member.weeklyProgress}</span>
            <span className="text-muted">{fmt(t.member.exercisesDone, { done: doneAll, total: all.length })}</span>
          </div>
          <ProgressBar value={all.length ? (doneAll / all.length) * 100 : 0} />
        </div>
        <button
          type="button"
          disabled={resetting || doneAll === 0}
          onClick={() => {
            if (!window.confirm(t.member.resetConfirm)) return;
            startReset(async () => {
              setOptimistic("reset");
              await resetWeekAction();
            });
          }}
          className="btn btn-secondary btn-sm"
        >
          <RotateCcw className="size-3.5" /> {t.member.resetWeek}
        </button>
      </div>

      {/* Day tabs */}
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {days.map((d) => {
          const p = optimistic.find((x) => x.dayOfWeek === d);
          const done = p ? p.exercises.filter((e) => e.isCompleted).length : 0;
          const complete = p && p.exercises.length > 0 && done === p.exercises.length;
          return (
            <button
              key={d}
              type="button"
              onClick={() => setDay(d)}
              className={cn(
                "relative flex min-w-20 flex-col items-center rounded-xl border px-3 py-2.5 text-sm transition",
                day === d ? "border-volt bg-volt text-volt-ink" : p ? "border-line-2 bg-surface hover:border-faint" : "border-line bg-transparent text-faint",
              )}
            >
              <span className="font-semibold">{t.dash.daysShort[d]}</span>
              <span className={cn("mt-0.5 text-[11px]", day === d ? "text-volt-ink/70" : "text-faint")}>
                {p ? `${done}/${p.exercises.length}` : "—"}
              </span>
              {d === today && <span className={cn("absolute -top-1 end-2 size-2 rounded-full", day === d ? "bg-volt-ink" : "bg-volt")} />}
              {complete && day !== d && <Check className="absolute -top-1.5 -start-1.5 size-4 rounded-full bg-volt p-0.5 text-volt-ink" />}
            </button>
          );
        })}
      </div>

      {/* Exercises */}
      {plan ? (
        <div className="card overflow-hidden">
          <div className="border-b border-line p-6">
            <p className="text-xs text-muted">{t.dash.days[plan.dayOfWeek]} · {fmt(t.member.by, { name: plan.trainerName })}</p>
            <h2 dir="auto" className="mt-1 text-xl font-bold">{plan.title}</h2>
            {plan.notes && (
              <p className="mt-3 rounded-xl bg-surface-2 px-4 py-3 text-sm text-muted">
                <span className="font-semibold text-ink">{t.member.coachNotes}: </span>
                <span dir="auto">{plan.notes}</span>
              </p>
            )}
          </div>
          <ul className="divide-y divide-line">
            {plan.exercises.map((ex, i) => (
              <li key={ex.id}>
                <button
                  type="button"
                  onClick={() => toggle(ex)}
                  aria-pressed={ex.isCompleted}
                  className={cn("flex w-full items-start gap-4 p-5 text-start transition hover:bg-surface-2/60", ex.isCompleted && "bg-volt/[0.03]")}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border-2 transition",
                      ex.isCompleted ? "border-volt bg-volt text-volt-ink" : "border-line-2 text-faint",
                    )}
                  >
                    {ex.isCompleted ? <Check className="size-4" strokeWidth={3} /> : <span className="text-xs font-bold">{i + 1}</span>}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span dir="auto" className={cn("block font-semibold", ex.isCompleted && "text-muted line-through")}>{ex.name}</span>
                    <span className="mt-2 flex flex-wrap gap-2 text-xs">
                      <span className="rounded-md bg-surface-2 px-2 py-1">
                        <b className="text-ink">{ex.sets}</b> <span className="text-muted">{t.member.sets}</span>
                      </span>
                      <span className="rounded-md bg-surface-2 px-2 py-1">
                        <b className="text-ink">{ex.reps}</b> <span className="text-muted">{t.member.reps}</span>
                      </span>
                      {ex.weight ? (
                        <span className="rounded-md bg-surface-2 px-2 py-1">
                          <b className="text-ink">{ex.weight}</b> <span className="text-muted">{t.common.kg}</span>
                        </span>
                      ) : null}
                      {ex.restSeconds ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-surface-2 px-2 py-1 text-muted">
                          <Timer className="size-3" /> {ex.restSeconds}
                          {t.member.sec}
                        </span>
                      ) : null}
                    </span>
                    {ex.notes && <span dir="auto" className="mt-2 block text-xs text-muted">{ex.notes}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="card flex items-center gap-4 p-6">
          <span className="text-3xl">🧘</span>
          <div>
            <p className="font-semibold">{t.member.restDay}</p>
            <p className="text-sm text-muted">{t.member.restDayText}</p>
          </div>
        </div>
      )}
    </div>
  );
}
