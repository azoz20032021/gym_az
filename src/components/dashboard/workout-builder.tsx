"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { GripVertical, LoaderCircle, Plus, Save, Trash2 } from "lucide-react";
import type { DayOfWeek } from "@prisma/client";
import { saveWorkoutPlanAction } from "@/actions/trainer";
import { Alert, Field } from "@/components/ui/primitives";
import { useErrorText, useI18n } from "@/lib/i18n/client";
import { EXERCISE_LIBRARY, type MuscleGroup } from "@/lib/exercises";
import { cn } from "@/lib/utils";

type Row = { key: number; name: string; sets: string; reps: string; weight: string; restSeconds: string; notes: string };

let nextKey = 1;
const emptyRow = (name = ""): Row => ({ key: nextKey++, name, sets: "3", reps: "10", weight: "", restSeconds: "60", notes: "" });

export type BuilderPlan = {
  dayOfWeek: DayOfWeek;
  title: string;
  notes: string | null;
  exercises: { name: string; sets: number; reps: number; weight: number | null; restSeconds: number | null; notes: string | null }[];
};

export function WorkoutBuilder({
  members,
  memberId,
  days,
  existing,
}: {
  members: { id: string; name: string }[];
  memberId: string;
  days: DayOfWeek[];
  existing: BuilderPlan[];
}) {
  const { t } = useI18n();
  const err = useErrorText();
  const router = useRouter();
  const [pending, start] = useTransition();

  const firstFree = days.find((d) => !existing.some((p) => p.dayOfWeek === d)) ?? days[0];
  const [day, setDay] = useState<DayOfWeek>(firstFree);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [rows, setRows] = useState<Row[]>([emptyRow()]);
  const [group, setGroup] = useState<MuscleGroup>("chest");
  const [result, setResult] = useState<{ ok?: boolean; error?: string } | null>(null);

  const loadDay = (d: DayOfWeek) => {
    setDay(d);
    setResult(null);
    const p = existing.find((x) => x.dayOfWeek === d);
    if (p) {
      setTitle(p.title);
      setNotes(p.notes ?? "");
      setRows(
        p.exercises.map((e) => ({
          key: nextKey++,
          name: e.name,
          sets: String(e.sets),
          reps: String(e.reps),
          weight: e.weight != null ? String(e.weight) : "",
          restSeconds: e.restSeconds != null ? String(e.restSeconds) : "",
          notes: e.notes ?? "",
        })),
      );
    } else {
      setTitle("");
      setNotes("");
      setRows([emptyRow()]);
    }
  };

  const update = (key: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)));

  const addFromLibrary = (name: string) =>
    setRows((rs) => {
      const blank = rs.find((r) => !r.name.trim());
      return blank ? rs.map((r) => (r.key === blank.key ? { ...r, name } : r)) : [...rs, emptyRow(name)];
    });

  const save = () => {
    setResult(null);
    const payload = {
      memberId,
      dayOfWeek: day,
      title,
      notes,
      exercises: rows
        .filter((r) => r.name.trim())
        .map((r) => ({
          name: r.name,
          sets: r.sets,
          reps: r.reps,
          weight: r.weight === "" ? undefined : r.weight,
          restSeconds: r.restSeconds === "" ? undefined : r.restSeconds,
          notes: r.notes,
        })),
    };
    start(async () => {
      const res = await saveWorkoutPlanAction(payload);
      setResult({ ok: res.ok, error: res.error ?? (res.fields ? Object.values(res.fields)[0] : undefined) });
      if (res.ok) router.refresh();
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <div className="card p-6 xl:col-span-2">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.trainer.selectMember}>
            <select className="input" value={memberId} onChange={(e) => router.push(`/dashboard/builder?member=${e.target.value}`)}>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t.trainer.planTitle}>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t.trainer.planTitlePh} maxLength={80} />
          </Field>
        </div>

        <div className="mt-5">
          <p className="label">{t.trainer.day}</p>
          <div className="flex flex-wrap gap-2">
            {days.map((d) => {
              const has = existing.some((p) => p.dayOfWeek === d);
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => loadDay(d)}
                  className={cn(
                    "relative rounded-lg border px-3.5 py-2 text-sm font-medium transition",
                    day === d ? "border-volt bg-volt text-volt-ink" : "border-line-2 text-muted hover:border-faint hover:text-ink",
                  )}
                >
                  {t.dash.daysShort[d]}
                  {has && <span className={cn("absolute -top-1 -end-1 size-2.5 rounded-full border-2 border-surface", day === d ? "bg-volt-ink" : "bg-volt")} />}
                </button>
              );
            })}
          </div>
          {existing.some((p) => p.dayOfWeek === day) && <p className="mt-2 text-xs text-warn">{t.trainer.replaceNote}</p>}
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="label mb-0">{t.trainer.exercises}</p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setRows((r) => [...r, emptyRow()])}>
              <Plus className="size-3.5" /> {t.trainer.addExercise}
            </button>
          </div>
          <div className="space-y-3">
            {rows.map((r, i) => (
              <div key={r.key} className="rounded-xl border border-line bg-bg/50 p-3">
                <div className="flex items-center gap-2">
                  <GripVertical className="size-4 shrink-0 text-faint" />
                  <span className="w-5 shrink-0 text-center text-xs font-bold text-faint">{i + 1}</span>
                  <input
                    className="input h-10 flex-1"
                    value={r.name}
                    onChange={(e) => update(r.key, { name: e.target.value })}
                    placeholder={t.trainer.customExercise}
                    aria-label={t.trainer.exerciseName}
                  />
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm px-2 text-faint hover:text-danger"
                    onClick={() => setRows((rs) => (rs.length > 1 ? rs.filter((x) => x.key !== r.key) : [emptyRow()]))}
                    aria-label={t.common.delete}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 ps-0 sm:grid-cols-5 sm:ps-11">
                  {(
                    [
                      ["sets", t.member.sets],
                      ["reps", t.member.reps],
                      ["weight", `${t.member.weightKg} (${t.common.kg})`],
                      ["restSeconds", t.trainer.restSec],
                    ] as const
                  ).map(([k, label]) => (
                    <label key={k} className="block">
                      <span className="mb-1 block text-[11px] text-faint">{label}</span>
                      <input
                        type="number"
                        min={0}
                        step={k === "weight" ? 0.5 : 1}
                        inputMode="decimal"
                        className="input h-9 text-center"
                        value={r[k]}
                        onChange={(e) => update(r.key, { [k]: e.target.value })}
                      />
                    </label>
                  ))}
                  <label className="col-span-2 block sm:col-span-1">
                    <span className="mb-1 block text-[11px] text-faint">{t.member.notes}</span>
                    <input className="input h-9" value={r.notes} onChange={(e) => update(r.key, { notes: e.target.value })} maxLength={200} />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Field label={<>{t.trainer.notes} <span className="text-faint">({t.common.optional})</span></>} className="mt-5">
          <textarea className="input" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={500} />
        </Field>

        <div className="mt-6 space-y-3">
          {result?.ok && <Alert tone="success">{t.trainer.planSaved}</Alert>}
          {result?.error && <Alert tone="error">{err(result.error)}</Alert>}
          <button type="button" onClick={save} disabled={pending} className="btn btn-primary btn-lg w-full sm:w-auto">
            {pending ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
            {t.trainer.savePlan}
          </button>
        </div>
      </div>

      {/* Library */}
      <div className="card h-fit p-6 xl:sticky xl:top-24">
        <h2 className="font-semibold">{t.trainer.library}</h2>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(Object.keys(EXERCISE_LIBRARY) as MuscleGroup[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              className={cn("rounded-full px-3 py-1 text-xs font-semibold transition", group === g ? "bg-volt text-volt-ink" : "bg-surface-2 text-muted hover:text-ink")}
            >
              {t.trainer.muscles[g]}
            </button>
          ))}
        </div>
        <ul className="mt-4 space-y-1.5">
          {EXERCISE_LIBRARY[group].map((name) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => addFromLibrary(name)}
                className="flex w-full items-center justify-between rounded-lg border border-line px-3 py-2.5 text-start text-sm transition hover:border-volt/50 hover:bg-volt/5"
              >
                {name}
                <Plus className="size-4 text-volt" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
