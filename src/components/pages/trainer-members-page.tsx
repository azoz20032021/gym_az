"use client";

import React from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockMembers, mockWorkoutPlans, mockWeightLogs } from "@/lib/mock-data";
import { Search, ChevronRight, TrendingDown, Dumbbell, Target } from "lucide-react";

interface TrainerMembersPageProps {
  onNavigate: (page: string) => void;
}

export function TrainerMembersPage({ onNavigate }: TrainerMembersPageProps) {
  const { t } = useLocale();

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
          {t.myMembers}
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
          View and manage your assigned members
        </p>
      </div>

      <div style={{ position: "relative", marginBottom: "1.5rem" }}>
        <Search size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)" }} />
        <input className="input" placeholder={t.search} style={{ paddingLeft: "2.5rem" }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1rem" }}>
        {mockMembers.map((member, i) => {
          const plans = mockWorkoutPlans.filter(p => p.memberId === member.id);
          const totalEx = plans.reduce((a, p) => a + p.exercises.length, 0);
          const completedEx = plans.reduce((a, p) => a + p.exercises.filter(e => e.isCompleted).length, 0);
          const progress = totalEx > 0 ? Math.round((completedEx / totalEx) * 100) : 0;
          const weightChange = member.id === "user-6"
            ? (mockWeightLogs[mockWeightLogs.length - 1].weight - mockWeightLogs[0].weight).toFixed(1)
            : "0.0";

          return (
            <div key={member.id} className="card animate-fade-in" style={{ animationDelay: `${i * 100}ms`, opacity: 0, cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", fontWeight: 700, color: "white" }} className="gradient-primary">
                  {member.name.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>{member.name}</h3>
                  <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>{member.email}</p>
                </div>
                <ChevronRight size={18} style={{ color: "var(--muted-foreground)" }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem", marginBottom: "1rem" }}>
                <div style={{ padding: "0.5rem", background: "var(--secondary)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                  <Target size={14} style={{ color: "var(--primary)", margin: "0 auto 0.25rem", display: "block" }} />
                  <p style={{ fontSize: "0.85rem", fontWeight: 700 }}>{member.currentWeight}kg</p>
                  <p style={{ fontSize: "0.65rem", color: "var(--muted-foreground)" }}>Current</p>
                </div>
                <div style={{ padding: "0.5rem", background: "var(--secondary)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                  <TrendingDown size={14} style={{ color: "var(--success)", margin: "0 auto 0.25rem", display: "block" }} />
                  <p style={{ fontSize: "0.85rem", fontWeight: 700, color: Number(weightChange) < 0 ? "var(--success)" : "var(--warning)" }}>{weightChange}kg</p>
                  <p style={{ fontSize: "0.65rem", color: "var(--muted-foreground)" }}>Change</p>
                </div>
                <div style={{ padding: "0.5rem", background: "var(--secondary)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                  <Dumbbell size={14} style={{ color: "#3b82f6", margin: "0 auto 0.25rem", display: "block" }} />
                  <p style={{ fontSize: "0.85rem", fontWeight: 700 }}>{plans.length}</p>
                  <p style={{ fontSize: "0.65rem", color: "var(--muted-foreground)" }}>Plans</p>
                </div>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Weekly Progress</span>
                  <span style={{ fontSize: "0.75rem", fontWeight: 600 }}>{progress}%</span>
                </div>
                <div className="progress-bar" style={{ height: 6 }}>
                  <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                <button className="btn-primary" style={{ flex: 1, fontSize: "0.8rem", padding: "0.5rem" }} onClick={() => onNavigate("trainer-workout-builder")}>
                  <Dumbbell size={14} />
                  Create Plan
                </button>
                <button className="btn-secondary" style={{ flex: 1, fontSize: "0.8rem", padding: "0.5rem" }}>
                  View Progress
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
