"use client";

import React from "react";
import { useAuth } from "@/components/providers/auth-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  LayoutDashboard,
  Users,
  UserCog,
  CreditCard,
  ClipboardList,
  Dumbbell,
  TrendingUp,
  Crown,
  Menu,
  X,
  LogOut,
  ChevronDown,
  Building2,
} from "lucide-react";

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { user, switchRole, logout } = useAuth();
  const { t } = useLocale();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = React.useState(false);

  const role = user?.role || "MEMBER";

  const adminLinks = [
    { id: "admin-dashboard", label: t.dashboard, icon: LayoutDashboard },
    { id: "admin-members", label: t.members, icon: Users },
    { id: "admin-trainers", label: t.trainers, icon: UserCog },
    { id: "admin-plans", label: t.plans, icon: CreditCard },
    { id: "admin-subscriptions", label: t.subscriptions, icon: ClipboardList },
  ];

  const trainerLinks = [
    { id: "trainer-dashboard", label: t.dashboard, icon: LayoutDashboard },
    { id: "trainer-members", label: t.myMembers, icon: Users },
    { id: "trainer-workout-builder", label: t.workoutBuilder, icon: Dumbbell },
  ];

  const memberLinks = [
    { id: "member-dashboard", label: t.dashboard, icon: LayoutDashboard },
    { id: "member-workouts", label: t.myWorkouts, icon: Dumbbell },
    { id: "member-progress", label: t.myProgress, icon: TrendingUp },
    { id: "member-subscription", label: t.mySubscription, icon: CreditCard },
    { id: "browse-gyms", label: t.browseGyms, icon: Building2 },
  ];

  const links = role === "ADMIN" ? adminLinks : role === "TRAINER" ? trainerLinks : memberLinks;

  const roleColors: Record<string, string> = {
    ADMIN: "#ef4444",
    TRAINER: "#3b82f6",
    MEMBER: "#22c55e",
  };

  const roleLabels: Record<string, string> = {
    ADMIN: t.admin,
    TRAINER: t.trainer,
    MEMBER: t.member,
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div style={{ padding: "1.25rem 1rem", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "1rem",
                color: "white",
              }}
              className="gradient-primary"
            >
              F
            </div>
            <span style={{ fontWeight: 700, fontSize: "1.15rem", letterSpacing: "-0.02em" }}>
              {t.appName}
            </span>
          </div>
          <button
            className="btn-ghost"
            onClick={() => setMobileOpen(false)}
            style={{ display: "none", padding: "0.375rem" }}
            id="close-mobile-menu"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Role Switcher (Demo) */}
      <div style={{ padding: "0.75rem", borderBottom: "1px solid var(--border)" }}>
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              padding: "0.5rem 0.75rem",
              background: "var(--secondary)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              color: "var(--foreground)",
              fontFamily: "inherit",
              fontSize: "0.8rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: roleColors[role],
                }}
              />
              <span style={{ fontWeight: 600 }}>{roleLabels[role]}</span>
              <span style={{ color: "var(--muted-foreground)", fontSize: "0.75rem" }}>
                (Demo)
              </span>
            </div>
            <ChevronDown size={14} style={{ color: "var(--muted-foreground)" }} />
          </button>

          {roleMenuOpen && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                marginTop: "0.25rem",
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                padding: "0.25rem",
                zIndex: 50,
                boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
              }}
              className="animate-scale-in"
            >
              {(["ADMIN", "TRAINER", "MEMBER"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    switchRole(r);
                    setRoleMenuOpen(false);
                    onNavigate(
                      r === "ADMIN"
                        ? "admin-dashboard"
                        : r === "TRAINER"
                        ? "trainer-dashboard"
                        : "member-dashboard"
                    );
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    width: "100%",
                    padding: "0.5rem 0.75rem",
                    background: role === r ? "rgba(109,40,217,0.15)" : "transparent",
                    border: "none",
                    borderRadius: "calc(var(--radius-md) - 2px)",
                    cursor: "pointer",
                    color: "var(--foreground)",
                    fontFamily: "inherit",
                    fontSize: "0.8rem",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => {
                    if (role !== r) e.currentTarget.style.background = "var(--secondary)";
                  }}
                  onMouseLeave={(e) => {
                    if (role !== r) e.currentTarget.style.background = "transparent";
                  }}
                >
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: roleColors[r],
                    }}
                  />
                  <span style={{ fontWeight: role === r ? 600 : 400 }}>{roleLabels[r]}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav style={{ flex: 1, padding: "0.5rem 0", overflowY: "auto" }}>
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = currentPage === link.id;
          return (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id);
                setMobileOpen(false);
              }}
              className={`sidebar-link ${isActive ? "active" : ""}`}
              style={{ width: "calc(100% - 1.5rem)", border: isActive ? undefined : "1px solid transparent" }}
            >
              <Icon size={18} />
              <span>{link.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div style={{ padding: "0.75rem", borderTop: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
          <LanguageSwitcher />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.625rem 0.75rem",
            background: "var(--secondary)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "white",
            }}
            className="gradient-primary"
          >
            {user?.name?.charAt(0) || "U"}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user?.name}
            </p>
            <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)" }}>
              {user?.email}
            </p>
          </div>
          <button
            className="btn-ghost"
            onClick={logout}
            style={{ padding: "0.375rem", color: "var(--muted-foreground)" }}
            title={t.logout}
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        style={{
          position: "fixed",
          top: "1rem",
          left: "1rem",
          zIndex: 50,
          padding: "0.5rem",
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-md)",
          cursor: "pointer",
          color: "var(--foreground)",
          display: "none",
        }}
        className="mobile-menu-btn"
        id="mobile-menu-btn"
      >
        <Menu size={20} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${mobileOpen ? "open" : ""}`}
        style={{
          display: "flex",
          flexDirection: "column",
        }}
      >
        {sidebarContent}
      </aside>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block !important; }
          #close-mobile-menu { display: block !important; }
        }
      `}</style>
    </>
  );
}
