"use client";

import { useState } from "react";
import { Flame, Scale } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { bmiCategory, bmiColor, calculateBMI, calculateCalories, cn, fmt, formatNumber } from "@/lib/utils";
import { Field } from "@/components/ui/primitives";

const ACTIVITY = [1.2, 1.375, 1.55, 1.725, 1.9];

function num(v: string) {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function BmiCalculator({ initialHeight, initialWeight, compact }: { initialHeight?: number | null; initialWeight?: number | null; compact?: boolean }) {
  const { t, locale } = useI18n();
  const [height, setHeight] = useState(initialHeight ? String(initialHeight) : "175");
  const [weight, setWeight] = useState(initialWeight ? String(initialWeight) : "75");

  const h = num(height);
  const w = num(weight);
  const bmi = h && w ? calculateBMI(w, h) : null;
  const cat = bmi ? bmiCategory(bmi) : null;
  // Map BMI 15–40 onto the scale bar.
  const pos = bmi ? Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100)) : 0;

  return (
    <div className={cn("card p-6", !compact && "sm:p-8")}>
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-volt text-volt-ink">
          <Scale className="size-5" />
        </span>
        <div>
          <h2 className="text-lg font-semibold">{t.tools.bmiTitle}</h2>
          {!compact && <p className="mt-0.5 text-sm text-muted">{t.tools.bmiDesc}</p>}
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <Field label={t.tools.height}>
          <input type="number" inputMode="decimal" min={80} max={250} value={height} onChange={(e) => setHeight(e.target.value)} className="input" />
        </Field>
        <Field label={t.tools.weight}>
          <input type="number" inputMode="decimal" min={20} max={400} value={weight} onChange={(e) => setWeight(e.target.value)} className="input" />
        </Field>
      </div>
      <div className="mt-6 rounded-xl bg-surface-2 p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-muted">{t.tools.yourBmi}</p>
            <p className="text-4xl font-bold tabular-nums">{bmi ? formatNumber(bmi, locale, 1) : "—"}</p>
          </div>
          {cat && (
            <span className="badge text-sm" style={{ background: `${bmiColor[cat]}22`, color: bmiColor[cat] }}>
              {t.tools.bmiCats[cat]}
            </span>
          )}
        </div>
        <div className="relative mt-5" dir="ltr">
          <div className="flex h-2.5 overflow-hidden rounded-full">
            <div className="h-full" style={{ width: "14%", background: bmiColor.under }} />
            <div className="h-full" style={{ width: "26%", background: bmiColor.normal }} />
            <div className="h-full" style={{ width: "20%", background: bmiColor.over }} />
            <div className="h-full flex-1" style={{ background: bmiColor.obese }} />
          </div>
          {bmi && (
            <span
              className="absolute -top-1 size-4.5 -translate-x-1/2 rounded-full border-[3px] border-bg bg-ink shadow transition-all duration-500"
              style={{ left: `${pos}%` }}
            />
          )}
          <div className="mt-2 flex justify-between text-[10px] text-faint">
            <span>15</span>
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
            <span>40</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CalorieCalculator({
  initialHeight,
  initialWeight,
  initialAge,
  initialGender,
}: {
  initialHeight?: number | null;
  initialWeight?: number | null;
  initialAge?: number | null;
  initialGender?: string | null;
}) {
  const { t, locale } = useI18n();
  const [height, setHeight] = useState(initialHeight ? String(initialHeight) : "175");
  const [weight, setWeight] = useState(initialWeight ? String(initialWeight) : "75");
  const [age, setAge] = useState(initialAge ? String(initialAge) : "28");
  const [gender, setGender] = useState<"male" | "female">(initialGender === "female" ? "female" : "male");
  const [activity, setActivity] = useState(2);

  const h = num(height);
  const w = num(weight);
  const a = num(age);
  const kcal = h && w && a ? calculateCalories(w, h, a, gender, ACTIVITY[activity]) : null;

  const targets = kcal
    ? [
        { label: t.tools.cut, value: kcal - 450, tone: "text-info" },
        { label: t.tools.maintenance, value: kcal, tone: "text-volt" },
        { label: t.tools.bulk, value: kcal + 300, tone: "text-warn" },
      ]
    : [];

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-volt text-volt-ink">
          <Flame className="size-5" />
        </span>
        <div>
          <h2 className="text-lg font-semibold">{t.tools.caloriesTitle}</h2>
          <p className="mt-0.5 text-sm text-muted">{t.tools.caloriesDesc}</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label={t.tools.height}>
          <input type="number" inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} className="input" />
        </Field>
        <Field label={t.tools.weight}>
          <input type="number" inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} className="input" />
        </Field>
        <Field label={t.tools.age}>
          <input type="number" inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} className="input" />
        </Field>
        <Field label={t.tools.gender} className="col-span-2 sm:col-span-1">
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-line-2 bg-bg p-1">
            {(["male", "female"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={cn("h-9 rounded-lg text-sm font-medium transition", gender === g ? "bg-volt text-volt-ink" : "text-muted hover:text-ink")}
              >
                {t.tools[g]}
              </button>
            ))}
          </div>
        </Field>
        <Field label={t.tools.activity} className="col-span-2">
          <select value={activity} onChange={(e) => setActivity(Number(e.target.value))} className="input">
            {t.tools.activityLevels.map((l, i) => (
              <option key={l} value={i}>
                {l}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {targets.map((x) => (
          <div key={x.label} className="rounded-xl bg-surface-2 p-4 text-center">
            <p className="text-xs text-muted">{x.label}</p>
            <p className={cn("mt-1 text-2xl font-bold tabular-nums", x.tone)}>{formatNumber(x.value, locale)}</p>
            <p className="text-[11px] text-faint">{t.tools.kcal}</p>
          </div>
        ))}
      </div>
      {w && (
        <p className="mt-4 text-sm text-muted">
          {t.tools.protein}: <span className="font-semibold text-ink">{fmt(t.tools.proteinValue, { n: `${Math.round(w * 1.6)}–${Math.round(w * 2.2)}` })}</span>
        </p>
      )}
      <p className="mt-4 text-xs text-faint">{t.tools.disclaimer}</p>
    </div>
  );
}
