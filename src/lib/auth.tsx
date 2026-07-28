import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "./firebase";
import { getUser, createUser } from "@/services/db/users";
import type { UserProfile } from "@/types/models";
import { toast } from "sonner";

export type AuthUser = FirebaseUser & Partial<Omit<UserProfile, "email">>;

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, pass: string) => Promise<any>;
  signInWithGoogle: (role?: "user" | "agent" | "admin") => Promise<any>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => null,
  signInWithGoogle: async () => null,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const profile = await getUser(currentUser.uid);
          setUser({ ...currentUser, ...profile });
        } catch (e) {
          console.error("Failed to fetch user profile", e);
          setUser(currentUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = async (email: string, pass: string) => {
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    const profile = await getUser(cred.user.uid);
    return profile;
  };

  const signInWithGoogle = async (role: "user" | "agent" | "admin" = "user") => {
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    let profile = await getUser(cred.user.uid);
    if (!profile) {
      profile = {
        name: cred.user.displayName || "Google User",
        email: cred.user.email || "",
        role: role,
        createdAt: new Date().toISOString(),
      };
      await createUser(cred.user.uid, profile);
    }
    return profile;
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signInWithGoogle, signOut: logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

