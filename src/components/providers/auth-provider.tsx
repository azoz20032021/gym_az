"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

type Role = "ADMIN" | "TRAINER" | "MEMBER";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  gymId: string | null;
  image: string | null;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (role: Role) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsersByRole: Record<Role, AuthUser> = {
  ADMIN: {
    id: "user-1",
    name: "Ahmed Al-Rashid",
    email: "ahmed@ironparadise.com",
    role: "ADMIN",
    gymId: "gym-1",
    image: null,
  },
  TRAINER: {
    id: "user-5",
    name: "Coach Mehmet",
    email: "mehmet@ironparadise.com",
    role: "TRAINER",
    gymId: "gym-1",
    image: null,
  },
  MEMBER: {
    id: "user-6",
    name: "Ali Hassan",
    email: "ali@email.com",
    role: "MEMBER",
    gymId: "gym-1",
    image: null,
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(mockUsersByRole.MEMBER);

  const login = useCallback((role: Role) => {
    setUser(mockUsersByRole[role]);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const switchRole = useCallback((role: Role) => {
    setUser(mockUsersByRole[role]);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
