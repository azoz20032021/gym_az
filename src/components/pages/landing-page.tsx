"use client";

import React from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  Dumbbell,
  TrendingUp,
  Building2,
  BarChart3,
  ChevronRight,
  Star,
  Users,
  Zap,
  Shield,
  ArrowRight,
} from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const { t } = useLocale();

  const features = [
    {
      icon: Building2,
      title: t.feature1Title,
      desc: t.feature1Desc,
      color: "#6d28d9",
    },
    {
      icon: Dumbbell,
      title: t.feature2Title,
      desc: t.feature2Desc,
      color: "#3b82f6",
    },
    {
      icon: TrendingUp,
      title: t.feature3Title,
      desc: t.feature3Desc,
      color: "#22c55e",
    },
    {
      icon: BarChart3,
      title: t.feature4Title,
      desc: t.feature4Desc,
      color: "#f59e0b",
    },
  ];

  const stats = [
    { value: "500+", label: "Active Gyms" },
    { value: "50K+", label: "Members" },
    { value: "1M+", label: "Workouts" },
    { value: "4.9", label: "Rating", icon: Star },
  ];

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Navbar */}
      <nav
        className="glass"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "0.75rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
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
          <span style={{ fontWeight: 800, fontSize: "1.15rem", letterSpacing: "-0.02em" }}>
            {t.appName}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <LanguageSwitcher />
          <button className="btn-primary" onClick={onGetStarted} style={{ fontSize: "0.85rem" }}>
            {t.getStarted}
            <ArrowRight size={14} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="gradient-hero"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "6rem 2rem 4rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Floating Elements */}
        <div className="animate-float" style={{ position: "absolute", top: "20%", left: "10%", opacity: 0.15 }}>
          <Dumbbell size={60} />
        </div>
        <div className="animate-float" style={{ position: "absolute", bottom: "25%", right: "12%", opacity: 0.1, animationDelay: "1s" }}>
          <TrendingUp size={50} />
        </div>
        <div className="animate-float" style={{ position: "absolute", top: "35%", right: "20%", opacity: 0.08, animationDelay: "2s" }}>
          <Shield size={45} />
        </div>

        <div style={{ maxWidth: 800, position: "relative", zIndex: 1 }}>
          <div
            className="animate-fade-in"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.375rem 1rem",
              borderRadius: "999px",
              marginBottom: "1.5rem",
              fontSize: "0.8rem",
              fontWeight: 600,
            }}
          >
            <Zap size={14} style={{ color: "#f59e0b" }} />
            <span style={{ color: "var(--muted-foreground)" }}>The #1 Gym Management Platform</span>
          </div>

          <h1
            className="animate-fade-in"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: "1.25rem",
              letterSpacing: "-0.03em",
              animationDelay: "100ms",
              opacity: 0,
            }}
          >
            {t.heroTitle.split(" ").map((word, i) => (
              <span
                key={i}
                style={{
                  background:
                    i === t.heroTitle.split(" ").length - 1
                      ? "linear-gradient(135deg, #6d28d9, #3b82f6)"
                      : undefined,
                  WebkitBackgroundClip: i === t.heroTitle.split(" ").length - 1 ? "text" : undefined,
                  WebkitTextFillColor: i === t.heroTitle.split(" ").length - 1 ? "transparent" : undefined,
                }}
              >
                {word}{" "}
              </span>
            ))}
          </h1>

          <p
            className="animate-fade-in"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "var(--muted-foreground)",
              lineHeight: 1.6,
              maxWidth: 600,
              margin: "0 auto 2rem",
              animationDelay: "200ms",
              opacity: 0,
            }}
          >
            {t.heroSubtitle}
          </p>

          <div
            className="animate-fade-in"
            style={{
              display: "flex",
              gap: "0.75rem",
              justifyContent: "center",
              flexWrap: "wrap",
              animationDelay: "300ms",
              opacity: 0,
            }}
          >
            <button
              className="btn-primary animate-pulse-glow"
              style={{ padding: "0.875rem 2rem", fontSize: "1rem", fontWeight: 700 }}
              onClick={onGetStarted}
            >
              {t.getStarted}
              <ArrowRight size={18} />
            </button>
            <button
              className="btn-secondary"
              style={{ padding: "0.875rem 2rem", fontSize: "1rem" }}
              onClick={onGetStarted}
            >
              {t.browseGyms}
            </button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section
        style={{
          padding: "2rem",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "3rem",
            flexWrap: "wrap",
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <p style={{ fontSize: "1.75rem", fontWeight: 800, display: "flex", alignItems: "center", gap: "0.25rem", justifyContent: "center" }}>
                {stat.value}
                {stat.icon && <Star size={16} fill="#f59e0b" style={{ color: "#f59e0b" }} />}
              </p>
              <p style={{ fontSize: "0.85rem", color: "var(--muted-foreground)" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 800,
              textAlign: "center",
              marginBottom: "0.75rem",
              letterSpacing: "-0.02em",
            }}
          >
            Everything You Need
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "var(--muted-foreground)",
              marginBottom: "3rem",
              fontSize: "1rem",
              maxWidth: 500,
              margin: "0 auto 3rem",
            }}
          >
            A complete solution for gym owners, trainers, and members
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="card animate-fade-in"
                  style={{ animationDelay: `${i * 100}ms`, opacity: 0, textAlign: "center", padding: "2rem 1.5rem" }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: "var(--radius-lg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 1rem",
                      background: `${feature.color}15`,
                      color: feature.color,
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                    {feature.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "5rem 2rem",
          textAlign: "center",
        }}
        className="gradient-hero"
      >
        <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.75rem" }}>
          Ready to Transform Your Fitness?
        </h2>
        <p style={{ color: "var(--muted-foreground)", marginBottom: "2rem", fontSize: "1rem" }}>
          Join thousands of gyms and members already using FitHub
        </p>
        <button
          className="btn-primary animate-pulse-glow"
          style={{ padding: "0.875rem 2.5rem", fontSize: "1.05rem", fontWeight: 700 }}
          onClick={onGetStarted}
        >
          {t.getStarted}
          <ArrowRight size={18} />
        </button>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "2rem",
          borderTop: "1px solid var(--border)",
          textAlign: "center",
          color: "var(--muted-foreground)",
          fontSize: "0.85rem",
        }}
      >
        <p>© 2026 {t.appName}. All rights reserved.</p>
      </footer>
    </div>
  );
}
