import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from "react";

// O cliente do Supabase (~150 KB gz) só é baixado quando a área administrativa precisa dele.
// O site público não carrega nada de autenticação no bundle inicial.
const loadSupabase = () => import("@/integrations/supabase/client").then((m) => m.supabase);
const needsAuthNow = () => typeof window !== "undefined" && /^\/admin/.test(window.location.pathname);
import type { User, Session } from "@supabase/supabase-js";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const checkAdminRole = async (userId: string) => {
    try {
      const supabase = await loadSupabase();
      const roleCheck = supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();

      const timeout = new Promise<{ data: null; error: null }>((resolve) =>
        setTimeout(() => resolve({ data: null, error: null }), 4000)
      );

      const { data } = await Promise.race([roleCheck, timeout]);
      setIsAdmin(!!data);
      return !!data;
    } catch {
      setIsAdmin(false);
      return false;
    }
  };

  const started = useRef(false);
  const start = useCallback(async () => {
    if (started.current) return;
    started.current = true;
    const supabase = await loadSupabase();
    const { data: { session } } = await supabase.auth.getSession();
    setSession(session);
    setUser(session?.user ?? null);
    if (session?.user) await checkAdminRole(session.user.id);
    setIsLoading(false);
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        // Use setTimeout to avoid Supabase deadlock
        setTimeout(() => { checkAdminRole(session.user.id); }, 0);
      } else {
        setIsAdmin(false);
      }
    });
  }, []);

  useEffect(() => {
    if (needsAuthNow()) start();
    else setIsLoading(false);
  }, [start]);

  const signIn = async (email: string, password: string) => {
    const supabase = await loadSupabase();
    start();
    const { error, data } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error as Error | null };
    
    // Check admin role immediately after successful sign in
    if (data.user) {
      await checkAdminRole(data.user.id);
    }
    return { error: null };
  };

  const signOut = async () => {
    const supabase = await loadSupabase();
    await supabase.auth.signOut();
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, session, isAdmin, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
