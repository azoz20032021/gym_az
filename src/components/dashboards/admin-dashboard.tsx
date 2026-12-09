"use client";

import React from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockAdminStats, mockSubscriptions, mockMembers } from "@/lib/mock-data";
import {
  Users,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  UserCog,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

export function AdminDashboard() {
  const { t } = useLocale();
  const stats = mockAdminStats;

  const statCards = [
    {
      label: t.activeMembers,
      value: stats.activeMembers,
      total: stats.totalMembers,
      icon: Users,
      change: "+12",
      positive: true,
      color: "#6d28d9",
    },
    {
      label: t.monthlyRevenue,
      value: `$${stats.monthlyRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: "+8.5%",
      positive: true,
      color: "#22c55e",
    },
    {
      label: t.expiringSubscriptions,
      value: stats.expiringSubscriptions,
      icon: AlertTriangle,
      change: "7 days",
      positive: false,
      color: "#f59e0b",
    },
    {
      label: t.totalTrainers,
      value: stats.totalTrainers,
      icon: UserCog,
      change: "+2",
      positive: true,
      color: "#3b82f6",
    },
  ];

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
          {t.welcome}, Ahmed 👋
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
          Iron Paradise — {t.dashboard}
        </p>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="stat-card animate-fade-in"
              style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "0.5rem", fontWeight: 500 }}>
                    {stat.label}
                  </p>
                  <p style={{ fontSize: "1.75rem", fontWeight: 800, lineHeight: 1 }}>
                    {stat.value}
                  </p>
                  {stat.total && (
                    <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginTop: "0.25rem" }}>
                      of {stat.total} total
                    </p>
                  )}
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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  marginTop: "0.75rem",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: stat.positive ? "var(--success)" : "var(--warning)",
                }}
              >
                {stat.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span>{stat.change}</span>
                <span style={{ color: "var(--muted-foreground)", fontWeight: 400, marginLeft: "0.25rem" }}>
                  vs last month
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        {/* Revenue Chart */}
        <div className="card animate-fade-in" style={{ animationDelay: "400ms", opacity: 0 }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1.25rem" }}>
            {t.monthlyRevenue}
          </h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
                  }}
                  labelStyle={{ color: "var(--foreground)" }}
                  itemStyle={{ color: "#6d28d9" }}
                />
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6d28d9" stopOpacity={1} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
                <Bar dataKey="revenue" fill="url(#revenueGrad)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Member Growth Chart */}
        <div className="card animate-fade-in" style={{ animationDelay: "500ms", opacity: 0 }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1.25rem" }}>
            Member Growth
          </h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.memberGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
                  }}
                  labelStyle={{ color: "var(--foreground)" }}
                />
                <defs>
                  <linearGradient id="memberGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="members"
                  stroke="#22c55e"
                  strokeWidth={2}
                  fill="url(#memberGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pending Subscriptions */}
      <div className="card animate-fade-in" style={{ animationDelay: "600ms", opacity: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>{t.pendingApprovals}</h3>
          <span className="badge badge-pending">
            <Clock size={12} style={{ marginRight: "0.25rem" }} />
            {mockSubscriptions.filter(s => s.status === "PENDING").length}
          </span>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>{t.fullName}</th>
                <th>{t.currentPlan}</th>
                <th>{t.subscriptionStatus}</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {mockSubscriptions.map((sub) => (
                <tr key={sub.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "white",
                        }}
                        className="gradient-primary"
                      >
                        {sub.user.name.charAt(0)}
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: "0.85rem" }}>{sub.user.name}</p>
                        <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{sub.user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 500 }}>{sub.plan.name}</td>
                  <td>
                    <span className={`badge badge-${sub.status.toLowerCase()}`}>
                      {sub.status === "ACTIVE" ? t.active : sub.status === "PENDING" ? t.pending : t.expired}
                    </span>
                  </td>
                  <td>
                    {sub.status === "PENDING" ? (
                      <button className="btn-success" style={{ padding: "0.375rem 0.75rem", fontSize: "0.75rem" }}>
                        {t.activate}
                      </button>
                    ) : (
                      <span style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>—</span>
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
