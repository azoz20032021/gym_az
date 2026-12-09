"use client";

import React, { useState } from "react";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { AuthProvider, useAuth } from "@/components/providers/auth-provider";
import { Sidebar } from "@/components/layout/sidebar";
import { LandingPage } from "@/components/pages/landing-page";
import { AdminDashboard } from "@/components/dashboards/admin-dashboard";
import { TrainerDashboard } from "@/components/dashboards/trainer-dashboard";
import { MemberDashboard } from "@/components/dashboards/member-dashboard";
import { WorkoutsPage } from "@/components/pages/workouts-page";
import { ProgressPage } from "@/components/pages/progress-page";
import { SubscriptionPage } from "@/components/pages/subscription-page";
import { BrowseGymsPage } from "@/components/pages/browse-gyms-page";
import { WorkoutBuilderPage } from "@/components/pages/workout-builder-page";
import { TrainerMembersPage } from "@/components/pages/trainer-members-page";
import {
  AdminMembersPage,
  AdminTrainersPage,
  AdminPlansPage,
  AdminSubscriptionsPage,
} from "@/components/pages/admin-pages";

function AppContent() {
  const { user, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState("member-dashboard");
  const [showLanding, setShowLanding] = useState(true);

  if (showLanding && !isAuthenticated) {
    return <LandingPage onGetStarted={() => setShowLanding(false)} />;
  }

  if (showLanding) {
    setShowLanding(false);
  }

  const renderPage = () => {
    switch (currentPage) {
      // Admin pages
      case "admin-dashboard":
        return <AdminDashboard />;
      case "admin-members":
        return <AdminMembersPage />;
      case "admin-trainers":
        return <AdminTrainersPage />;
      case "admin-plans":
        return <AdminPlansPage />;
      case "admin-subscriptions":
        return <AdminSubscriptionsPage />;

      // Trainer pages
      case "trainer-dashboard":
        return <TrainerDashboard onNavigate={setCurrentPage} />;
      case "trainer-members":
        return <TrainerMembersPage onNavigate={setCurrentPage} />;
      case "trainer-workout-builder":
        return <WorkoutBuilderPage />;

      // Member pages
      case "member-dashboard":
        return <MemberDashboard onNavigate={setCurrentPage} />;
      case "member-workouts":
        return <WorkoutsPage />;
      case "member-progress":
        return <ProgressPage />;
      case "member-subscription":
        return <SubscriptionPage />;
      case "browse-gyms":
        return <BrowseGymsPage />;

      default:
        return <MemberDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }} className="gradient-mesh">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          marginLeft: 260,
          padding: "2rem",
          minHeight: "100vh",
          transition: "margin 0.3s ease",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {renderPage()}
        </div>
      </main>

      <style>{`
        @media (max-width: 768px) {
          main {
            margin-left: 0 !important;
            padding: 1rem !important;
            padding-top: 4rem !important;
          }
        }
      `}</style>
    </div>
  );
}

export default function Home() {
  return (
    <LocaleProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LocaleProvider>
  );
}
