"use client";

import React, { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockWeightLogs } from "@/lib/mock-data";
import { calculateBMI, getBMICategory, calculateCalories } from "@/lib/utils";
import {
  TrendingDown,
  Plus,
  Scale,
  Target,
  Activity,
  Calculator,
  X,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

export function ProgressPage() {
  const { t } = useLocale();
  const [showAddForm, setShowAddForm] = useState(false);
  const [weightLogs, setWeightLogs] = useState(mockWeightLogs);
  const [newWeight, setNewWeight] = useState("");
  const [newBodyFat, setNewBodyFat] = useState("");
  const [newNotes, setNewNotes] = useState("");

  // BMI Calculator state
  const [bmiHeight, setBmiHeight] = useState("175");
  const [bmiWeight, setBmiWeight] = useState("78");

  // Calorie Calculator state
  const [calWeight, setCalWeight] = useState("78");
  const [calHeight, setCalHeight] = useState("175");
  const [calAge, setCalAge] = useState("25");
  const [calGender, setCalGender] = useState<"male" | "female">("male");
  const [calActivity, setCalActivity] = useState("1.55");

  const targetWeight = 72;
  const currentWeight = weightLogs[weightLogs.length - 1]?.weight || 78;
  const startWeight = weightLogs[0]?.weight || 85;
  const totalChange = (currentWeight - startWeight).toFixed(1);

  const bmi = calculateBMI(Number(bmiWeight), Number(bmiHeight));
  const bmiCategory = getBMICategory(bmi);
  const dailyCalories = calculateCalories(
    Number(calWeight),
    Number(calHeight),
    Number(calAge),
    calGender,
    Number(calActivity)
  );

  const chartData = weightLogs.map((log) => ({
    date: new Date(log.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    weight: log.weight,
    bodyFat: log.bodyFat,
  }));

  const handleAddWeight = () => {
    if (!newWeight) return;
    const newLog = {
      id: `wl-${Date.now()}`,
      userId: "user-6",
      weight: Number(newWeight),
      bodyFat: newBodyFat ? Number(newBodyFat) : null,
      date: new Date().toISOString().split("T")[0],
      notes: newNotes,
    };
    setWeightLogs([...weightLogs, newLog as typeof weightLogs[0]]);
    setNewWeight("");
    setNewBodyFat("");
    setNewNotes("");
    setShowAddForm(false);
  };

  const statCards = [
    { label: t.currentWeight, value: `${currentWeight} kg`, icon: Scale, color: "#6d28d9" },
    { label: t.startingWeight, value: `${startWeight} kg`, icon: Activity, color: "#3b82f6" },
    { label: t.targetWeight, value: `${targetWeight} kg`, icon: Target, color: "#22c55e" },
    { label: t.totalChange, value: `${totalChange} kg`, icon: TrendingDown, color: Number(totalChange) < 0 ? "#22c55e" : "#ef4444" },
  ];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
            {t.myProgress}
          </h1>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
            {t.weightTracking} & {t.bmiCalculator}
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddForm(true)}>
          <Plus size={16} />
          {t.addWeight}
        </button>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="stat-card animate-fade-in" style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "0.5rem", fontWeight: 500 }}>
                    {stat.label}
                  </p>
                  <p style={{ fontSize: "1.5rem", fontWeight: 800 }}>{stat.value}</p>
                </div>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "var(--radius-md)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: `${stat.color}15`,
                    color: stat.color,
                  }}
                >
                  <Icon size={18} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weight Chart */}
      <div className="card animate-fade-in" style={{ marginBottom: "1.5rem", animationDelay: "400ms", opacity: 0 }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1.25rem" }}>
          📊 {t.weightTracking}
        </h3>
        <div style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} />
              <YAxis
                stroke="var(--muted-foreground)"
                fontSize={11}
                domain={["dataMin - 2", "dataMax + 2"]}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
                }}
                labelStyle={{ color: "var(--foreground)", fontWeight: 600 }}
              />
              <defs>
                <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6d28d9" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#6d28d9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <ReferenceLine
                y={targetWeight}
                stroke="#22c55e"
                strokeDasharray="5 5"
                label={{
                  value: `Target: ${targetWeight}kg`,
                  position: "right",
                  fill: "#22c55e",
                  fontSize: 11,
                }}
              />
              <Area
                type="monotone"
                dataKey="weight"
                stroke="#6d28d9"
                strokeWidth={2.5}
                fill="url(#weightGrad)"
                dot={{ fill: "#6d28d9", strokeWidth: 0, r: 3 }}
                activeDot={{ r: 5, fill: "#8b5cf6", stroke: "white", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Calculators Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "1rem",
          marginBottom: "1.5rem",
        }}
      >
        {/* BMI Calculator */}
        <div className="card animate-fade-in" style={{ animationDelay: "500ms", opacity: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1.25rem" }}>
            <Calculator size={18} style={{ color: "var(--primary)" }} />
            <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>{t.bmiCalculator}</h3>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1rem" }}>
            <div>
              <label className="label">{t.height}</label>
              <input
                className="input"
                type="number"
                value={bmiHeight}
                onChange={(e) => setBmiHeight(e.target.value)}
              />
            </div>
            <div>
              <label className="label">{t.weight}</label>
              <input
                className="input"
                type="number"
                value={bmiWeight}
                onChange={(e) => setBmiWeight(e.target.value)}
              />
            </div>
          </div>

          <div
            style={{
              padding: "1rem",
              background: `${bmiCategory.color}10`,
              borderRadius: "var(--radius-md)",
              border: `1px solid ${bmiCategory.color}30`,
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "2rem", fontWeight: 800, color: bmiCategory.color }}>
              {bmi}
            </p>
            <p style={{ fontSize: "0.85rem", fontWeight: 600, color: bmiCategory.color }}>
              {bmiCategory.label}
            </p>
            {/* BMI Scale */}
            <div style={{ marginTop: "0.75rem", position: "relative" }}>
              <div
                style={{
                  height: 8,
                  borderRadius: 999,
                  background: "linear-gradient(90deg, #3b82f6, #22c55e, #f59e0b, #ef4444)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: -4,
                  left: `${Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100))}%`,
                  transform: "translateX(-50%)",
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "white",
                  border: `3px solid ${bmiCategory.color}`,
                  transition: "left 0.3s ease",
                }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.375rem" }}>
              <span style={{ fontSize: "0.65rem", color: "var(--muted-foreground)" }}>15</span>
              <span style={{ fontSize: "0.65rem", color: "var(--muted-foreground)" }}>40</span>
            </div>
          </div>
        </div>

        {/* Calorie Calculator */}
        <div className="card animate-fade-in" style={{ animationDelay: "600ms", opacity: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1.25rem" }}>
            <Calculator size={18} style={{ color: "#f59e0b" }} />
            <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>{t.calorieCalculator}</h3>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "0.75rem" }}>
            <div>
              <label className="label">{t.weight}</label>
              <input className="input" type="number" value={calWeight} onChange={(e) => setCalWeight(e.target.value)} />
            </div>
            <div>
              <label className="label">{t.height}</label>
              <input className="input" type="number" value={calHeight} onChange={(e) => setCalHeight(e.target.value)} />
            </div>
            <div>
              <label className="label">{t.age}</label>
              <input className="input" type="number" value={calAge} onChange={(e) => setCalAge(e.target.value)} />
            </div>
            <div>
              <label className="label">{t.gender}</label>
              <select className="select" value={calGender} onChange={(e) => setCalGender(e.target.value as "male" | "female")}>
                <option value="male">{t.male}</option>
                <option value="female">{t.female}</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label className="label">{t.activityLevel}</label>
            <select className="select" value={calActivity} onChange={(e) => setCalActivity(e.target.value)}>
              <option value="1.2">{t.sedentary}</option>
              <option value="1.375">{t.lightlyActive}</option>
              <option value="1.55">{t.moderatelyActive}</option>
              <option value="1.725">{t.veryActive}</option>
              <option value="1.9">{t.extraActive}</option>
            </select>
          </div>

          <div
            style={{
              padding: "1rem",
              background: "rgba(245,158,11,0.1)",
              borderRadius: "var(--radius-md)",
              border: "1px solid rgba(245,158,11,0.3)",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "2rem", fontWeight: 800, color: "#f59e0b" }}>
              {dailyCalories.toLocaleString()}
            </p>
            <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#f59e0b" }}>
              kcal / day
            </p>
          </div>
        </div>
      </div>

      {/* Weight History */}
      <div className="card animate-fade-in" style={{ animationDelay: "700ms", opacity: 0 }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1rem" }}>
          📋 Weight History
        </h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>{t.weight}</th>
                <th>{t.bodyFat}</th>
                <th>{t.notes}</th>
              </tr>
            </thead>
            <tbody>
              {[...weightLogs].reverse().slice(0, 8).map((log) => (
                <tr key={log.id}>
                  <td style={{ fontWeight: 500 }}>
                    {new Date(log.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td>
                    <span style={{ fontWeight: 700 }}>{log.weight}</span>
                    <span style={{ color: "var(--muted-foreground)" }}> kg</span>
                  </td>
                  <td>
                    {log.bodyFat ? (
                      <>
                        <span style={{ fontWeight: 600 }}>{log.bodyFat}</span>
                        <span style={{ color: "var(--muted-foreground)" }}>%</span>
                      </>
                    ) : (
                      <span style={{ color: "var(--muted-foreground)" }}>—</span>
                    )}
                  </td>
                  <td style={{ color: "var(--muted-foreground)", fontSize: "0.85rem" }}>
                    {log.notes || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Weight Modal */}
      {showAddForm && (
        <>
          <div className="overlay" onClick={() => setShowAddForm(false)} />
          <div
            className="animate-scale-in"
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-xl)",
              padding: "1.5rem",
              width: "90%",
              maxWidth: 440,
              zIndex: 50,
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                <Scale size={18} style={{ display: "inline", marginRight: "0.5rem", verticalAlign: "middle" }} />
                {t.addWeight}
              </h3>
              <button
                className="btn-ghost"
                onClick={() => setShowAddForm(false)}
                style={{ padding: "0.375rem" }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label className="label">{t.weight} *</label>
                <input
                  className="input"
                  type="number"
                  step="0.1"
                  placeholder="e.g. 78.5"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  autoFocus
                />
              </div>
              <div>
                <label className="label">{t.bodyFat}</label>
                <input
                  className="input"
                  type="number"
                  step="0.1"
                  placeholder="e.g. 17.5"
                  value={newBodyFat}
                  onChange={(e) => setNewBodyFat(e.target.value)}
                />
              </div>
              <div>
                <label className="label">{t.notes}</label>
                <input
                  className="input"
                  placeholder="How are you feeling?"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                />
              </div>
              <button className="btn-primary" onClick={handleAddWeight} style={{ width: "100%", marginTop: "0.5rem" }}>
                <Plus size={16} />
                {t.addWeight}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
