"use client";

import React from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockWorkoutPlans, mockWeightLogs, mockSubscriptions, mockPlans } from "@/lib/mock-data";
import { calculateBMI, getBMICategory, getDaysRemaining, getSubscriptionProgress } from "@/lib/utils";
import {
  Dumbbell,
  TrendingDown,
  Calendar,
  Target,
  Activity,
  ChevronRight,
  Timer,
  Flame,
} from "lucide-react";

interface MemberDashboardProps {
  onNavigate: (page: string) => void;
}

export function MemberDashboard({ onNavigate }: MemberDashboardProps) {
  const { t } = useLocale();

  const currentWeight = 78.0;
  const targetWeight = 72;
  const height = 175;
  const bmi = calculateBMI(currentWeight, height);
  const bmiCategory = getBMICategory(bmi);

  const subscription = mockSubscriptions[0];
  const daysLeft = getDaysRemaining(subscription.endDate);
  const subProgress = getSubscriptionProgress(subscription.startDate, subscription.endDate);

  const todayDay = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"][new Date().getDay()];
  const todayWorkout = mockWorkoutPlans.find(wp => wp.dayOfWeek === todayDay);

  const latestWeight = mockWeightLogs[mockWeightLogs.length - 1];
  const startWeight = mockWeightLogs[0];
  const weightChange = (currentWeight - startWeight.weight).toFixed(1);

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
          {t.welcome}, Ali 🔥
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
          Let&apos;s crush today&apos;s workout!
        </p>
      </div>

      {/* Top Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        {/* Subscription Card */}
        <div
          className="stat-card animate-fade-in"
          style={{ cursor: "pointer", opacity: 0 }}
          onClick={() => onNavigate("member-subscription")}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
            <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", fontWeight: 500 }}>
              {t.mySubscription}
            </p>
            <span className="badge badge-active" style={{ fontSize: "0.65rem" }}>{t.active}</span>
          </div>
          <p style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.25rem" }}>{daysLeft}</p>
          <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.75rem" }}>
            {t.daysRemaining}
          </p>
          <div className="progress-bar" style={{ height: 6 }}>
            <div className="progress-bar-fill" style={{ width: `${subProgress}%` }} />
          </div>
        </div>

        {/* Current Weight */}
        <div
          className="stat-card animate-fade-in"
          style={{ animationDelay: "100ms", cursor: "pointer", opacity: 0 }}
          onClick={() => onNavigate("member-progress")}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "0.5rem", fontWeight: 500 }}>
                {t.currentWeight}
              </p>
              <p style={{ fontSize: "1.5rem", fontWeight: 800 }}>{currentWeight} kg</p>
              <p style={{ fontSize: "0.75rem", color: "var(--success)", marginTop: "0.25rem", fontWeight: 600 }}>
                <TrendingDown size={12} style={{ display: "inline", marginRight: "0.25rem" }} />
                {weightChange} kg
              </p>
            </div>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#22c55e15",
                color: "#22c55e",
              }}
            >
              <Target size={20} />
            </div>
          </div>
        </div>

        {/* BMI */}
        <div
          className="stat-card animate-fade-in"
          style={{ animationDelay: "200ms", opacity: 0 }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "0.5rem", fontWeight: 500 }}>
                {t.bmi}
              </p>
              <p style={{ fontSize: "1.5rem", fontWeight: 800 }}>{bmi}</p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: bmiCategory.color,
                  marginTop: "0.25rem",
                  fontWeight: 600,
                }}
              >
                {bmiCategory.label}
              </p>
            </div>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: `${bmiCategory.color}15`,
                color: bmiCategory.color,
              }}
            >
              <Activity size={20} />
            </div>
          </div>
        </div>

        {/* Calories */}
        <div
          className="stat-card animate-fade-in"
          style={{ animationDelay: "300ms", opacity: 0 }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "0.5rem", fontWeight: 500 }}>
                Daily {t.calories}
              </p>
              <p style={{ fontSize: "1.5rem", fontWeight: 800 }}>2,450</p>
              <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginTop: "0.25rem" }}>
                kcal target
              </p>
            </div>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#f59e0b15",
                color: "#f59e0b",
              }}
            >
              <Flame size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Today's Workout */}
      <div className="card animate-fade-in" style={{ marginBottom: "1.5rem", animationDelay: "400ms", opacity: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              className="gradient-primary"
            >
              <Dumbbell size={18} color="white" />
            </div>
            <div>
              <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>{t.todaysWorkout}</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                {todayWorkout ? todayWorkout.title : "Rest Day 😴"}
              </p>
            </div>
          </div>
          <button
            className="btn-primary"
            style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}
            onClick={() => onNavigate("member-workouts")}
          >
            {todayWorkout ? "Start" : "View All"}
            <ChevronRight size={14} />
          </button>
        </div>

        {todayWorkout && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {todayWorkout.exercises.slice(0, 3).map((ex) => (
              <div
                key={ex.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.75rem",
                  background: "var(--secondary)",
                  borderRadius: "var(--radius-sm)",
                  border: ex.isCompleted ? "1px solid rgba(34,197,94,0.3)" : "1px solid var(--border)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <input
                    type="checkbox"
                    className="checkbox"
                    checked={ex.isCompleted}
                    readOnly
                  />
                  <span style={{
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    textDecoration: ex.isCompleted ? "line-through" : "none",
                    color: ex.isCompleted ? "var(--muted-foreground)" : "var(--foreground)",
                  }}>
                    {ex.name}
                  </span>
                </div>
                <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                  {ex.sets}×{ex.reps} {ex.weight ? `@ ${ex.weight}kg` : ""}
                </span>
              </div>
            ))}
            {todayWorkout.exercises.length > 3 && (
              <p
                style={{ fontSize: "0.8rem", color: "var(--primary)", textAlign: "center", cursor: "pointer", paddingTop: "0.25rem" }}
                onClick={() => onNavigate("member-workouts")}
              >
                +{todayWorkout.exercises.length - 3} more exercises →
              </p>
            )}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "0.75rem",
        }}
      >
        {[
          { label: t.myWorkouts, icon: Dumbbell, page: "member-workouts", color: "#6d28d9" },
          { label: t.weightTracking, icon: TrendingDown, page: "member-progress", color: "#22c55e" },
          { label: t.browseGyms, icon: Calendar, page: "browse-gyms", color: "#3b82f6" },
        ].map((action, i) => {
          const Icon = action.icon;
          return (
            <div
              key={action.page}
              className="card animate-fade-in"
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                animationDelay: `${(i + 6) * 100}ms`,
                opacity: 0,
              }}
              onClick={() => onNavigate(action.page)}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "var(--radius-sm)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: `${action.color}15`,
                  color: action.color,
                  flexShrink: 0,
                }}
              >
                <Icon size={18} />
              </div>
              <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{action.label}</span>
              <ChevronRight size={14} style={{ marginLeft: "auto", color: "var(--muted-foreground)" }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
