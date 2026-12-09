"use client";

import React, { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockUsers, mockSubscriptions, mockTrainers, mockPlans } from "@/lib/mock-data";
import { Search, UserPlus, MoreVertical, Shield, Mail, Phone } from "lucide-react";

export function AdminMembersPage() {
  const { t } = useLocale();
  const [searchQuery, setSearchQuery] = useState("");

  const members = mockUsers.filter(u => u.role === "MEMBER");
  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>{t.members}</h1>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
            Manage your gym members and their subscriptions
          </p>
        </div>
        <button className="btn-primary">
          <UserPlus size={16} />
          {t.newMember}
        </button>
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: "1.5rem" }}>
        <Search size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)" }} />
        <input className="input" placeholder={t.search} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ paddingLeft: "2.5rem" }} />
      </div>

      {/* Members Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>{t.fullName}</th>
                <th>{t.email}</th>
                <th>{t.trainer}</th>
                <th>{t.subscriptionStatus}</th>
                <th>{t.currentWeight}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((member) => {
                const sub = mockSubscriptions.find(s => s.userId === member.id);
                const trainer = mockTrainers.find(tr => tr.id === (member as typeof member & { trainerId?: string }).trainerId);
                return (
                  <tr key={member.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                        <div style={{ width: 34, height: 34, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, color: "white" }} className="gradient-primary">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <p style={{ fontWeight: 600, fontSize: "0.85rem" }}>{member.name}</p>
                          <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)" }}>{member.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: "0.85rem" }}>{member.email}</td>
                    <td>
                      {trainer ? (
                        <span style={{ fontSize: "0.85rem", fontWeight: 500 }}>{trainer.name}</span>
                      ) : (
                        <span style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>Not assigned</span>
                      )}
                    </td>
                    <td>
                      <span className={`badge badge-${sub?.status.toLowerCase() || "pending"}`}>
                        {sub?.status === "ACTIVE" ? t.active : sub?.status === "PENDING" ? t.pending : t.expired}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{member.currentWeight} kg</td>
                    <td>
                      <button className="btn-ghost" style={{ padding: "0.25rem" }}>
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AdminTrainersPage() {
  const { t } = useLocale();
  const trainers = [
    { ...mockUsers[1], membersCount: 3, activePlans: 12 },
    { id: "user-9", name: "Fatma Kaya", email: "fatma@ironparadise.com", role: "TRAINER" as const, phone: "+90 555 444 5555", membersCount: 5, activePlans: 18, height: 168, currentWeight: 62, targetWeight: 60 },
    { id: "user-10", name: "Hassan Khalil", email: "hassan@ironparadise.com", role: "TRAINER" as const, phone: "+964 770 666 7777", membersCount: 4, activePlans: 15, height: 182, currentWeight: 88, targetWeight: 85 },
  ];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>{t.trainers}</h1>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
            Manage trainers and their assignments
          </p>
        </div>
        <button className="btn-primary">
          <UserPlus size={16} />
          {t.addTrainer}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
        {trainers.map((trainer, i) => (
          <div key={trainer.id} className="card animate-fade-in" style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", fontWeight: 700, color: "white" }} className="gradient-primary">
                {trainer.name.charAt(0)}
              </div>
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>{trainer.name}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                  <Shield size={12} style={{ display: "inline", marginRight: "0.25rem" }} />
                  {t.trainer}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.375rem", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
              <Mail size={14} /> {trainer.email}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
              <Phone size={14} /> {trainer.phone}
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <div style={{ flex: 1, padding: "0.625rem", background: "var(--secondary)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                <p style={{ fontSize: "1.1rem", fontWeight: 800 }}>{trainer.membersCount}</p>
                <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)" }}>{t.members}</p>
              </div>
              <div style={{ flex: 1, padding: "0.625rem", background: "var(--secondary)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                <p style={{ fontSize: "1.1rem", fontWeight: 800 }}>{trainer.activePlans}</p>
                <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)" }}>Plans</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminPlansPage() {
  const { t } = useLocale();
  const [plans] = useState(mockPlans);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>{t.plans}</h1>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>Create and manage subscription plans</p>
        </div>
        <button className="btn-primary">
          <UserPlus size={16} />
          {t.createPlan}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
        {plans.map((plan, i) => (
          <div key={plan.id} className="card animate-fade-in" style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}>
            <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.25rem" }}>{plan.name}</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "1rem" }}>{plan.description}</p>
            <div style={{ marginBottom: "1rem" }}>
              <span style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--primary)" }}>${plan.price}</span>
              <span style={{ color: "var(--muted-foreground)" }}> / {plan.durationDays} days</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem", marginBottom: "1rem" }}>
              {plan.features.map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.85rem" }}>
                  <span style={{ color: "var(--success)" }}>✓</span> {f}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn-secondary" style={{ flex: 1 }}>{t.edit}</button>
              <button className="btn-danger" style={{ padding: "0.625rem 0.75rem" }}>{t.delete}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSubscriptionsPage() {
  const { t } = useLocale();

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>{t.subscriptions}</h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>Manage all member subscriptions</p>
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>{t.fullName}</th>
                <th>{t.currentPlan}</th>
                <th>{t.subscriptionStatus}</th>
                <th>Start</th>
                <th>End</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {mockSubscriptions.map((sub) => (
                <tr key={sub.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: 700, color: "white" }} className="gradient-primary">
                        {sub.user.name.charAt(0)}
                      </div>
                      <span style={{ fontWeight: 600, fontSize: "0.85rem" }}>{sub.user.name}</span>
                    </div>
                  </td>
                  <td style={{ fontWeight: 500, fontSize: "0.85rem" }}>{sub.plan.name}</td>
                  <td>
                    <span className={`badge badge-${sub.status.toLowerCase()}`}>
                      {sub.status === "ACTIVE" ? t.active : sub.status === "PENDING" ? t.pending : t.expired}
                    </span>
                  </td>
                  <td style={{ fontSize: "0.85rem" }}>{new Date(sub.startDate).toLocaleDateString()}</td>
                  <td style={{ fontSize: "0.85rem" }}>{new Date(sub.endDate).toLocaleDateString()}</td>
                  <td>
                    {sub.status === "PENDING" ? (
                      <div style={{ display: "flex", gap: "0.375rem" }}>
                        <button className="btn-success" style={{ padding: "0.375rem 0.625rem", fontSize: "0.75rem" }}>{t.activate}</button>
                        <button className="btn-danger" style={{ padding: "0.375rem 0.625rem", fontSize: "0.75rem" }}>{t.cancel}</button>
                      </div>
                    ) : (
                      <span style={{ color: "var(--muted-foreground)", fontSize: "0.8rem" }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
