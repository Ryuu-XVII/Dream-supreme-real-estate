import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type MockUser = {
  name: string;
  email: string;
  phone: string;
  role: string;
  office: string;
  bio: string;
};

const STORAGE_KEY = "dsp-mock-user";

const DEFAULT_USER: MockUser = {
  name: "Jane Agent",
  email: "jane@dreamsupreme.co.za",
  phone: "+27 82 555 0142",
  role: "Principal Agent",
  office: "Sandton",
  bio: "Specialising in luxury sales across Sandton and the Cape Atlantic Seaboard.",
};

type AuthContextValue = {
  user: MockUser | null;
  ready: boolean;
  signIn: (email: string, name?: string) => void;
  register: (data: { name: string; email: string; phone?: string }) => void;
  updateProfile: (patch: Partial<MockUser>) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function MockAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as MockUser);
    } catch {
      /* ignore corrupted demo state */
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: MockUser | null) => {
    setUser(next);
    try {
      if (next) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      ready,
      signIn: (email, name) =>
        persist({
          ...DEFAULT_USER,
          email,
          name: name ?? email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        }),
      register: ({ name, email, phone }) =>
        persist({ ...DEFAULT_USER, name, email, phone: phone || DEFAULT_USER.phone, role: "Agent" }),
      updateProfile: (patch) => persist(user ? { ...user, ...patch } : null),
      signOut: () => persist(null),
    }),
    [user, ready, persist],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useMockAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useMockAuth must be used inside MockAuthProvider");
  return ctx;
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}
