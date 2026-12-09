"use client";

import React from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockSubscriptions, mockPlans } from "@/lib/mock-data";
import { getDaysRemaining, getSubscriptionProgress, formatDate } from "@/lib/utils";
import { CreditCard, Calendar, Clock, Check, Shield } from "lucide-react";

export function SubscriptionPage() {
  const { t } = useLocale();
  const currentSub = mockSubscriptions[0];
  const daysLeft = getDaysRemaining(currentSub.endDate);
  const progress = getSubscriptionProgress(currentSub.startDate, currentSub.endDate);

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
          {t.mySubscription}
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
          Manage your gym subscription
        </p>
      </div>

      {/* Current Subscription */}
      <div
        className="card animate-fade-in"
        style={{
          marginBottom: "2rem",
          background: "linear-gradient(135deg, rgba(109,40,217,0.1), rgba(59,130,246,0.05))",
          border: "1px solid rgba(109,40,217,0.2)",
          opacity: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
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
              <CreditCard size={20} color="white" />
            </div>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>{currentSub.plan.name}</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>Iron Paradise</p>
            </div>
          </div>
          <span className="badge badge-active">{t.active}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.25rem" }}>
              <Calendar size={12} style={{ display: "inline", marginRight: "0.25rem" }} />
              Start Date
            </p>
            <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{formatDate(currentSub.startDate)}</p>
          </div>
          <div>
            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.25rem" }}>
              <Clock size={12} style={{ display: "inline", marginRight: "0.25rem" }} />
              End Date
            </p>
            <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{formatDate(currentSub.endDate)}</p>
          </div>
          <div>
            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.25rem" }}>
              {t.daysRemaining}
            </p>
            <p style={{ fontWeight: 800, fontSize: "1.25rem", color: daysLeft < 7 ? "var(--warning)" : "var(--success)" }}>
              {daysLeft}
            </p>
          </div>
        </div>

        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.375rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Subscription Progress</span>
            <span style={{ fontSize: "0.75rem", fontWeight: 600 }}>{progress}%</span>
          </div>
          <div className="progress-bar" style={{ height: 10 }}>
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem", marginTop: "1.25rem" }}>
          <p style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.25rem" }}>Plan Features:</p>
          {currentSub.plan.features.map((feature: string) => (
            <div key={feature} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Check size={14} style={{ color: "var(--success)" }} />
              <span style={{ fontSize: "0.85rem" }}>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription History */}
      <div className="card animate-fade-in" style={{ animationDelay: "200ms", opacity: 0 }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1rem" }}>
          Subscription History
        </h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Plan</th>
                <th>{t.subscriptionStatus}</th>
                <th>Period</th>
                <th>{t.price}</th>
              </tr>
            </thead>
            <tbody>
              {mockSubscriptions.map((sub) => (
                <tr key={sub.id}>
                  <td>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: "0.85rem" }}>{sub.plan.name}</p>
                      <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{sub.plan.description}</p>
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${sub.status.toLowerCase()}`}>
                      {sub.status === "ACTIVE" ? t.active : sub.status === "PENDING" ? t.pending : t.expired}
                    </span>
                  </td>
                  <td style={{ fontSize: "0.85rem" }}>
                    {formatDate(sub.startDate)} — {formatDate(sub.endDate)}
                  </td>
                  <td style={{ fontWeight: 700, fontSize: "0.9rem" }}>
                    ${sub.plan.price}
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
