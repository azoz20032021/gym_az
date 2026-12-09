"use client";

import React, { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockWorkoutPlans } from "@/lib/mock-data";
import { Dumbbell, CheckCircle2, Circle, Trophy, Clock } from "lucide-react";

export function WorkoutsPage() {
  const { t } = useLocale();

  const days = [
    { key: "MONDAY", label: t.monday },
    { key: "TUESDAY", label: t.tuesday },
    { key: "WEDNESDAY", label: t.wednesday },
    { key: "THURSDAY", label: t.thursday },
    { key: "FRIDAY", label: t.friday },
    { key: "SATURDAY", label: t.saturday },
    { key: "SUNDAY", label: t.sunday },
  ];

  const todayIndex = (new Date().getDay() + 6) % 7; // Monday = 0
  const [activeDay, setActiveDay] = useState(days[todayIndex]?.key || "MONDAY");

  const currentPlan = mockWorkoutPlans.find(p => p.dayOfWeek === activeDay);

  const [completedExercises, setCompletedExercises] = useState<Set<string>>(() => {
    const set = new Set<string>();
    mockWorkoutPlans.forEach(p => p.exercises.forEach(e => { if (e.isCompleted) set.add(e.id); }));
    return set;
  });

  const toggleExercise = (id: string) => {
    setCompletedExercises(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalExercises = currentPlan?.exercises.length || 0;
  const completedCount = currentPlan?.exercises.filter(e => completedExercises.has(e.id)).length || 0;
  const progressPercent = totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
          {t.myWorkouts}
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
          Your personalized workout plan by Coach Mehmet
        </p>
      </div>

      {/* Day Tabs */}
      <div className="tabs" style={{ marginBottom: "1.5rem", overflowX: "auto" }}>
        {days.map((day) => {
          const hasPlan = mockWorkoutPlans.some(p => p.dayOfWeek === day.key);
          return (
            <button
              key={day.key}
              className={`tab ${activeDay === day.key ? "active" : ""}`}
              onClick={() => setActiveDay(day.key)}
              style={{ position: "relative" }}
            >
              {day.label}
              {hasPlan && activeDay !== day.key && (
                <div
                  style={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "var(--primary)",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {currentPlan ? (
        <>
          {/* Plan Header */}
          <div
            className="card"
            style={{
              marginBottom: "1rem",
              background: "linear-gradient(135deg, rgba(109,40,217,0.1), rgba(59,130,246,0.05))",
              border: "1px solid rgba(109,40,217,0.2)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "var(--radius-md)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  className="gradient-primary"
                >
                  <Dumbbell size={20} color="white" />
                </div>
                <div>
                  <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>{currentPlan.title}</h2>
                  {currentPlan.notes && (
                    <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginTop: "0.125rem" }}>
                      {currentPlan.notes}
                    </p>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)", marginBottom: "0.25rem" }}>Progress</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <div className="progress-bar" style={{ width: 120, height: 8 }}>
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${progressPercent}%`,
                          background: progressPercent === 100
                            ? "linear-gradient(90deg, #22c55e, #06b6d4)"
                            : undefined,
                        }}
                      />
                    </div>
                    <span style={{ fontSize: "0.8rem", fontWeight: 700, color: progressPercent === 100 ? "var(--success)" : "var(--foreground)" }}>
                      {progressPercent}%
                    </span>
                  </div>
                </div>
                {progressPercent === 100 && (
                  <Trophy size={24} style={{ color: "#f59e0b" }} className="animate-float" />
                )}
              </div>
            </div>
          </div>

          {/* Exercises */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {currentPlan.exercises.map((exercise, i) => {
              const isCompleted = completedExercises.has(exercise.id);
              return (
                <div
                  key={exercise.id}
                  className={`exercise-card ${isCompleted ? "completed" : ""} animate-fade-in`}
                  style={{ animationDelay: `${i * 80}ms`, opacity: 0 }}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                    <button
                      onClick={() => toggleExercise(exercise.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        marginTop: "0.125rem",
                        flexShrink: 0,
                        color: isCompleted ? "var(--success)" : "var(--muted-foreground)",
                        transition: "all 0.2s",
                      }}
                    >
                      {isCompleted ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                    </button>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                        <h4
                          style={{
                            fontSize: "0.95rem",
                            fontWeight: 600,
                            textDecoration: isCompleted ? "line-through" : "none",
                            color: isCompleted ? "var(--muted-foreground)" : "var(--foreground)",
                          }}
                        >
                          {exercise.name}
                        </h4>
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                          <span
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              padding: "0.25rem 0.625rem",
                              background: "rgba(109,40,217,0.1)",
                              color: "#a78bfa",
                              borderRadius: "999px",
                            }}
                          >
                            {exercise.sets} × {exercise.reps}
                          </span>
                          {exercise.weight > 0 && (
                            <span
                              style={{
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                padding: "0.25rem 0.625rem",
                                background: "rgba(59,130,246,0.1)",
                                color: "#60a5fa",
                                borderRadius: "999px",
                              }}
                            >
                              {exercise.weight} kg
                            </span>
                          )}
                        </div>
                      </div>
                      {exercise.notes && (
                        <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginTop: "0.375rem" }}>
                          💡 {exercise.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div
          className="card"
          style={{
            textAlign: "center",
            padding: "3rem",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "var(--secondary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1rem",
            }}
          >
            <Clock size={28} style={{ color: "var(--muted-foreground)" }} />
          </div>
          <h3 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>Rest Day</h3>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
            No workout scheduled for this day. Take some time to recover! 💤
          </p>
        </div>
      )}
    </div>
  );
}
