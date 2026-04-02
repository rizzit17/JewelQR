import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { subscribeToAuth } from "../firebase/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, setState] = useState({
    user: null,
    profile: null,
    loading: true,
  });

  useEffect(() => {
    const unsubscribe = subscribeToAuth((next) => setState(next));
    return unsubscribe;
  }, []);

  const value = useMemo(() => state, [state]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }
  return context;
}
