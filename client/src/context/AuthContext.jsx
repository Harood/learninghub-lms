import { createContext, useContext, useMemo, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("learnhub-user") || "null");
    } catch {
      localStorage.removeItem("learnhub-user");
      localStorage.removeItem("learnhub-token");
      return null;
    }
  });

  const authenticate = async (endpoint, credentials) => {
    const { data } = await api.post(`/auth/${endpoint}`, credentials);
    localStorage.setItem("learnhub-token", data.token);
    localStorage.setItem("learnhub-user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const value = useMemo(
    () => ({
      user,
      login: (credentials) => authenticate("login", credentials),
      register: (credentials) => authenticate("register", credentials),
      logout: () => {
        localStorage.removeItem("learnhub-token");
        localStorage.removeItem("learnhub-user");
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
