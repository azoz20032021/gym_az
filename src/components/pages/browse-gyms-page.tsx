"use client";

import React, { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { mockGyms, mockPlans } from "@/lib/mock-data";
import {
  MapPin,
  Star,
  Users,
  UserCog,
  Search,
  Check,
  ChevronRight,
  Building2,
  Phone,
  Mail,
  X,
} from "lucide-react";

export function BrowseGymsPage() {
  const { t } = useLocale();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGym, setSelectedGym] = useState<string | null>(null);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const filteredGyms = mockGyms.filter(
    (gym) =>
      gym.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gym.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const gym = selectedGym ? mockGyms.find((g) => g.id === selectedGym) : null;

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.25rem" }}>
          {t.browseGyms}
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
          Find and join the perfect gym for your fitness goals
        </p>
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: "1.5rem" }}>
        <Search
          size={18}
          style={{
            position: "absolute",
            left: "1rem",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--muted-foreground)",
          }}
        />
        <input
          className="input"
          placeholder="Search gyms by name or city..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ paddingLeft: "2.75rem", fontSize: "0.95rem", padding: "0.875rem 1rem 0.875rem 2.75rem" }}
        />
      </div>

      {/* Gym Cards Grid */}
      {!selectedGym ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1rem",
          }}
        >
          {filteredGyms.map((gym, i) => (
            <div
              key={gym.id}
              className="card animate-fade-in"
              style={{
                cursor: "pointer",
                animationDelay: `${i * 100}ms`,
                opacity: 0,
                overflow: "hidden",
                padding: 0,
              }}
              onClick={() => setSelectedGym(gym.id)}
            >
              {/* Gym Header Gradient */}
              <div
                style={{
                  height: 120,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
                className="gradient-hero"
              >
                <Building2 size={40} style={{ color: "rgba(255,255,255,0.3)" }} />
                <div
                  style={{
                    position: "absolute",
                    top: "0.75rem",
                    right: "0.75rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.25rem",
                    padding: "0.25rem 0.5rem",
                    borderRadius: "999px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#f59e0b",
                  }}
                  className="glass"
                >
                  <Star size={12} fill="#f59e0b" />
                  {gym.rating}
                </div>
              </div>

              <div style={{ padding: "1.25rem" }}>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                  {gym.name}
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "0.75rem", lineHeight: 1.5 }}>
                  {gym.description?.slice(0, 100)}...
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <MapPin size={14} style={{ color: "var(--muted-foreground)", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                    {gym.address}, {gym.city}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "1rem", marginTop: "0.75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
                    <Users size={14} style={{ color: "var(--primary)" }} />
                    <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>{gym.memberCount}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{t.members}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
                    <UserCog size={14} style={{ color: "#3b82f6" }} />
                    <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>{gym.trainerCount}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{t.trainers}</span>
                  </div>
                </div>

                <button
                  className="btn-primary"
                  style={{ width: "100%", marginTop: "1rem", fontSize: "0.85rem" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedGym(gym.id);
                  }}
                >
                  View Details
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Gym Detail View */
        <div>
          <button
            className="btn-ghost"
            onClick={() => setSelectedGym(null)}
            style={{ marginBottom: "1rem" }}
          >
            ← {t.back} to {t.gyms}
          </button>

          <div className="card" style={{ marginBottom: "1.5rem" }}>
            <div
              style={{
                height: 160,
                borderRadius: "var(--radius-md)",
                marginBottom: "1.25rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              className="gradient-hero"
            >
              <Building2 size={48} style={{ color: "rgba(255,255,255,0.3)" }} />
            </div>

            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                  {gym?.name}
                </h2>
                <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginBottom: "0.25rem" }}>
                  <Star size={14} fill="#f59e0b" style={{ color: "#f59e0b" }} />
                  <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>{gym?.rating}</span>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)", lineHeight: 1.6, marginTop: "0.75rem", maxWidth: 500 }}>
                  {gym?.description}
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
                  <MapPin size={14} /> {gym?.address}, {gym?.city}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
                  <Phone size={14} /> {gym?.phone}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
                  <Mail size={14} /> {gym?.email}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1.5rem", marginTop: "1.25rem" }}>
              <div className="stat-card" style={{ flex: 1, padding: "1rem" }}>
                <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{t.members}</p>
                <p style={{ fontSize: "1.25rem", fontWeight: 800 }}>{gym?.memberCount}</p>
              </div>
              <div className="stat-card" style={{ flex: 1, padding: "1rem" }}>
                <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{t.trainers}</p>
                <p style={{ fontSize: "1.25rem", fontWeight: 800 }}>{gym?.trainerCount}</p>
              </div>
            </div>
          </div>

          {/* Subscription Plans */}
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>
            Available Plans
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1rem",
            }}
          >
            {mockPlans.map((plan, i) => (
              <div
                key={plan.id}
                className="card animate-fade-in"
                style={{
                  animationDelay: `${i * 100}ms`,
                  opacity: 0,
                  border: i === 1 ? "2px solid var(--primary)" : undefined,
                  position: "relative",
                }}
              >
                {i === 1 && (
                  <div
                    style={{
                      position: "absolute",
                      top: -12,
                      left: "50%",
                      transform: "translateX(-50%)",
                      padding: "0.25rem 1rem",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      borderRadius: "999px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                    className="gradient-primary"
                  >
                    Popular
                  </div>
                )}

                <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                  {plan.name}
                </h4>
                <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "1rem" }}>
                  {plan.description}
                </p>

                <div style={{ marginBottom: "1rem" }}>
                  <span style={{ fontSize: "2rem", fontWeight: 800, color: "var(--primary)" }}>
                    ${plan.price}
                  </span>
                  <span style={{ fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
                    {" "}/ {plan.durationDays} days
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.25rem" }}>
                  {plan.features.map((feature) => (
                    <div key={feature} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <Check size={14} style={{ color: "var(--success)", flexShrink: 0 }} />
                      <span style={{ fontSize: "0.85rem" }}>{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={i === 1 ? "btn-primary" : "btn-secondary"}
                  style={{ width: "100%" }}
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    setShowSubscribeModal(true);
                  }}
                >
                  {t.subscribeTo}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subscribe Modal */}
      {showSubscribeModal && (
        <>
          <div className="overlay" onClick={() => setShowSubscribeModal(false)} />
          <div
            className="animate-scale-in"
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-xl)",
              padding: "2rem",
              width: "90%",
              maxWidth: 420,
              zIndex: 50,
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <button
              className="btn-ghost"
              onClick={() => setShowSubscribeModal(false)}
              style={{ position: "absolute", top: "1rem", right: "1rem", padding: "0.375rem" }}
            >
              <X size={18} />
            </button>

            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem",
              }}
              className="gradient-success"
            >
              <Check size={28} color="white" />
            </div>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              Subscription Request Sent!
            </h3>
            <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Your subscription request has been sent to the gym admin. You&apos;ll be notified once it&apos;s approved.
            </p>
            <button
              className="btn-primary"
              style={{ width: "100%" }}
              onClick={() => setShowSubscribeModal(false)}
            >
              Got it!
            </button>
          </div>
        </>
      )}
    </div>
  );
}
