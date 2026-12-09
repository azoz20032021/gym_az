"use client";

import React, { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockMembers } from "@/lib/mock-data";
import { Plus, Trash2, GripVertical, Save, Eye, Dumbbell } from "lucide-react";

interface ExerciseRow {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
  notes: string;
}

export function WorkoutBuilderPage() {
  const { t } = useLocale();
  const [selectedMember, setSelectedMember] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [planTitle, setPlanTitle] = useState("");
  const [planNotes, setPlanNotes] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const [exercises, setExercises] = useState<ExerciseRow[]>([
    { id: "1", name: "", sets: 3, reps: 10, weight: 0, notes: "" },
  ]);

  const days = [
    { key: "MONDAY", label: t.monday },
    { key: "TUESDAY", label: t.tuesday },
    { key: "WEDNESDAY", label: t.wednesday },
    { key: "THURSDAY", label: t.thursday },
    { key: "FRIDAY", label: t.friday },
    { key: "SATURDAY", label: t.saturday },
    { key: "SUNDAY", label: t.sunday },
  ];

  const exerciseLibrary = [
    "Bench Press", "Incline Dumbbell Press", "Cable Crossover", "Push-Ups",
    "Deadlift", "Barbell Row", "Lat Pulldown", "Pull-Ups",
    "Barbell Squat", "Leg Press", "Romanian Deadlift", "Leg Curl",
    "Overhead Press", "Lateral Raise", "Face Pull", "Rear Delt Fly",
    "Barbell Curl", "Hammer Curl", "Triceps Pushdown", "Overhead Extension",
    "Plank", "Ab Crunch", "Russian Twist", "Leg Raise",
    "Treadmill", "Cycling", "Jump Rope", "Stretching",
  ];

  const addExercise = () => {
    setExercises([
      ...exercises,
      {
        id: Date.now().toString(),
        name: "",
        sets: 3,
        reps: 10,
        weight: 0,
        notes: "",
      },
    ]);
  };

  const removeExercise = (id: string) => {
    if (exercises.length === 1) return;
    setExercises(exercises.filter((e) => e.id !== id));
  };

  const updateExercise = (id: string, field: keyof ExerciseRow, value: string | number) => {
    setExercises(
      exercises.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      )
    );
  };

  const handleSave = () => {
    alert("Workout plan saved! (Demo mode)");
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
            {t.workoutBuilder}
          </h1>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
            {t.createWorkout}
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button className="btn-secondary" onClick={() => setShowPreview(!showPreview)}>
            <Eye size={16} />
            Preview
          </button>
          <button className="btn-primary" onClick={handleSave}>
            <Save size={16} />
            {t.save}
          </button>
        </div>
      </div>

      {!showPreview ? (
        <>
          {/* Plan Info */}
          <div className="card" style={{ marginBottom: "1.5rem" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1rem" }}>
              Plan Details
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
              }}
            >
              <div>
                <label className="label">{t.selectMember} *</label>
                <select
                  className="select"
                  value={selectedMember}
                  onChange={(e) => setSelectedMember(e.target.value)}
                >
                  <option value="">— {t.selectMember} —</option>
                  {mockMembers.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">{t.selectDay} *</label>
                <select
                  className="select"
                  value={selectedDay}
                  onChange={(e) => setSelectedDay(e.target.value)}
                >
                  <option value="">— {t.selectDay} —</option>
                  {days.map((d) => (
                    <option key={d.key} value={d.key}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Plan Title *</label>
                <input
                  className="input"
                  placeholder="e.g. Chest & Triceps"
                  value={planTitle}
                  onChange={(e) => setPlanTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="label">{t.notes}</label>
                <input
                  className="input"
                  placeholder="Optional notes..."
                  value={planNotes}
                  onChange={(e) => setPlanNotes(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Exercises */}
          <div className="card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>
                <Dumbbell size={18} style={{ display: "inline", marginRight: "0.5rem", verticalAlign: "middle" }} />
                Exercises ({exercises.length})
              </h3>
              <button className="btn-primary" onClick={addExercise} style={{ padding: "0.5rem 0.75rem", fontSize: "0.8rem" }}>
                <Plus size={14} />
                {t.addExercise}
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {exercises.map((exercise, index) => (
                <div
                  key={exercise.id}
                  className="animate-fade-in"
                  style={{
                    padding: "1rem",
                    background: "var(--secondary)",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border)",
                    opacity: 0,
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                    <GripVertical size={16} style={{ color: "var(--muted-foreground)", cursor: "grab" }} />
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--primary)", minWidth: 20 }}>
                      #{index + 1}
                    </span>
                    <div style={{ flex: 1 }} />
                    <button
                      className="btn-ghost"
                      onClick={() => removeExercise(exercise.id)}
                      style={{ padding: "0.25rem", color: "var(--destructive)" }}
                      title={t.removeExercise}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "2fr 1fr 1fr 1fr 2fr",
                      gap: "0.625rem",
                      alignItems: "end",
                    }}
                  >
                    <div>
                      <label className="label" style={{ fontSize: "0.75rem" }}>{t.exerciseName}</label>
                      <input
                        className="input"
                        list={`exercises-${exercise.id}`}
                        placeholder="Search exercise..."
                        value={exercise.name}
                        onChange={(e) => updateExercise(exercise.id, "name", e.target.value)}
                      />
                      <datalist id={`exercises-${exercise.id}`}>
                        {exerciseLibrary.map((name) => (
                          <option key={name} value={name} />
                        ))}
                      </datalist>
                    </div>
                    <div>
                      <label className="label" style={{ fontSize: "0.75rem" }}>{t.sets}</label>
                      <input
                        className="input"
                        type="number"
                        min="1"
                        value={exercise.sets}
                        onChange={(e) => updateExercise(exercise.id, "sets", Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="label" style={{ fontSize: "0.75rem" }}>{t.reps}</label>
                      <input
                        className="input"
                        type="number"
                        min="1"
                        value={exercise.reps}
                        onChange={(e) => updateExercise(exercise.id, "reps", Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="label" style={{ fontSize: "0.75rem" }}>{t.weight}</label>
                      <input
                        className="input"
                        type="number"
                        min="0"
                        step="0.5"
                        value={exercise.weight}
                        onChange={(e) => updateExercise(exercise.id, "weight", Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="label" style={{ fontSize: "0.75rem" }}>{t.notes}</label>
                      <input
                        className="input"
                        placeholder="Optional..."
                        value={exercise.notes}
                        onChange={(e) => updateExercise(exercise.id, "notes", e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Mobile Layout */}
                  <style>{`
                    @media (max-width: 768px) {
                      [data-exercise-grid] {
                        grid-template-columns: 1fr 1fr !important;
                      }
                    }
                  `}</style>
                </div>
              ))}
            </div>

            <button
              className="btn-secondary"
              onClick={addExercise}
              style={{
                width: "100%",
                marginTop: "1rem",
                padding: "0.75rem",
                border: "2px dashed var(--border)",
                background: "transparent",
              }}
            >
              <Plus size={16} />
              {t.addExercise}
            </button>
          </div>
        </>
      ) : (
        /* Preview Mode */
        <div className="card">
          <div
            style={{
              padding: "1rem",
              marginBottom: "1rem",
              background: "linear-gradient(135deg, rgba(109,40,217,0.1), rgba(59,130,246,0.05))",
              borderRadius: "var(--radius-md)",
              border: "1px solid rgba(109,40,217,0.2)",
            }}
          >
            <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
              {planTitle || "Untitled Plan"}
            </h2>
            <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
              {selectedDay ? days.find(d => d.key === selectedDay)?.label : "No day selected"} •{" "}
              {selectedMember ? mockMembers.find(m => m.id === selectedMember)?.name : "No member selected"}
            </p>
            {planNotes && (
              <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginTop: "0.5rem" }}>
                💡 {planNotes}
              </p>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {exercises.filter(e => e.name).map((exercise, i) => (
              <div
                key={exercise.id}
                className="exercise-card"
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                    <span style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      background: "rgba(109,40,217,0.15)",
                      color: "var(--primary)",
                    }}>
                      {i + 1}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{exercise.name}</span>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <span className="badge" style={{ background: "rgba(109,40,217,0.1)", color: "#a78bfa", border: "1px solid rgba(109,40,217,0.2)" }}>
                      {exercise.sets} × {exercise.reps}
                    </span>
                    {exercise.weight > 0 && (
                      <span className="badge" style={{ background: "rgba(59,130,246,0.1)", color: "#60a5fa", border: "1px solid rgba(59,130,246,0.2)" }}>
                        {exercise.weight} kg
                      </span>
                    )}
                  </div>
                </div>
                {exercise.notes && (
                  <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginTop: "0.375rem", paddingLeft: "2.125rem" }}>
                    {exercise.notes}
                  </p>
                )}
              </div>
            ))}
          </div>

          {exercises.filter(e => e.name).length === 0 && (
            <p style={{ textAlign: "center", color: "var(--muted-foreground)", padding: "2rem" }}>
              No exercises added yet. Go back to edit mode to add exercises.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
