"use client";

import React, { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockMembers, mockWorkoutPlans } from "@/lib/mock-data";
import {
  Users,
  Dumbbell,
  TrendingUp,
  Plus,
  Search,
  ChevronRight,
  Target,
  Activity,
} from "lucide-react";

interface TrainerDashboardProps {
  onNavigate: (page: string) => void;
}

export function TrainerDashboard({ onNavigate }: TrainerDashboardProps) {
  const { t } = useLocale();

  const stats = [
    {
      label: t.assignedMembers,
      value: mockMembers.length,
      icon: Users,
      color: "#6d28d9",
    },
    {
      label: "Active Plans",
      value: 12,
      icon: Dumbbell,
      color: "#3b82f6",
    },
    {
      label: "Avg. Completion",
      value: "78%",
      icon: Target,
      color: "#22c55e",
    },
    {
      label: "Weekly Sessions",
      value: 24,
      icon: Activity,
      color: "#f59e0b",
    },
  ];

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
          {t.welcome}, Coach Mehmet 💪
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
          {t.trainer} — Iron Paradise
        </p>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="stat-card animate-fade-in"
              style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "0.5rem", fontWeight: 500 }}>
                    {stat.label}
                  </p>
                  <p style={{ fontSize: "1.75rem", fontWeight: 800, lineHeight: 1 }}>
                    {stat.value}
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
                    background: `${stat.color}15`,
                    color: stat.color,
                  }}
                >
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div style={{ marginBottom: "2rem" }}>
        <button
          className="btn-primary"
          onClick={() => onNavigate("trainer-workout-builder")}
          style={{ marginRight: "0.75rem" }}
        >
          <Plus size={16} />
          {t.createWorkout}
        </button>
        <button className="btn-secondary" onClick={() => onNavigate("trainer-members")}>
          <Users size={16} />
          {t.myMembers}
        </button>
      </div>

      {/* Members List */}
      <div className="card animate-fade-in" style={{ animationDelay: "400ms", opacity: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>{t.assignedMembers}</h3>
          <div style={{ position: "relative" }}>
            <Search
              size={14}
              style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)" }}
            />
            <input
              className="input"
              placeholder={t.search}
              style={{ paddingLeft: "2rem", width: 200 }}
            />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {mockMembers.map((member, i) => {
            const memberPlans = mockWorkoutPlans.filter(p => p.memberId === member.id);
            const completedExercises = memberPlans.reduce(
              (acc, plan) => acc + plan.exercises.filter(e => e.isCompleted).length,
              0
            );
            const totalExercises = memberPlans.reduce(
              (acc, plan) => acc + plan.exercises.length,
              0
            );
            const progress = totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0;

            return (
              <div
                key={member.id}
                className="animate-fade-in"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "1rem",
                  background: "var(--secondary)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  animationDelay: `${(i + 5) * 100}ms`,
                  opacity: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(109,40,217,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "white",
                    }}
                    className="gradient-primary"
                  >
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{member.name}</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                      {member.currentWeight}kg → {member.targetWeight}kg
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ textAlign: "right", minWidth: 100 }}>
                    <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.25rem" }}>
                      {t.progress}
                    </p>
                    <div className="progress-bar" style={{ height: 6 }}>
                      <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)", marginTop: "0.125rem" }}>
                      {progress}%
                    </p>
                  </div>
                  <ChevronRight size={16} style={{ color: "var(--muted-foreground)" }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
