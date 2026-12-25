"use client";

import { createContext, useContext } from "react";

const AuthContext = createContext({ user: null });

export function AuthProvider({ user, children }) {
  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>;
}

// Returns { user } where user is { userId, email, name } or null.
export function useAuth() {
  return useContext(AuthContext);
}
