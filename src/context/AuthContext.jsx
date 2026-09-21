import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabaseClient.js";
import { userIsInAdminsTable } from "../lib/adminUtils.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminResolved, setAdminResolved] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      setAdminResolved(true);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase) {
      setIsAdmin(false);
      setAdminResolved(true);
      return;
    }
    if (!user) {
      setIsAdmin(false);
      setAdminResolved(true);
      return;
    }

    let cancelled = false;
    setAdminResolved(false);
    userIsInAdminsTable(user.id).then((ok) => {
      if (!cancelled) {
        setIsAdmin(ok);
        setAdminResolved(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const signIn = useCallback(async (email, password) => {
    if (!supabase) {
      return { data: null, error: new Error("Supabase is not configured.") };
    }
    return supabase.auth.signInWithPassword({ email, password });
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  const value = useMemo(
    () => ({ user, loading, isAdmin, adminResolved, signIn, signOut }),
    [user, loading, isAdmin, adminResolved, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
