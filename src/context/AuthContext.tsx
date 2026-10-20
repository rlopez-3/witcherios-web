"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User, onIdTokenChanged } from "firebase/auth";
import { clientAuth } from "@/lib/firebase/client";
import { authenticatedFetch } from "@/lib/api/fetchClient";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: "customer" | "admin";
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  getToken: () => Promise<string | null>;
  syncUserProfile: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  isAdmin: false,
  getToken: async () => null,
  syncUserProfile: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const syncUserProfile = async () => {
    try {
      // Sincroniza y obtiene el perfil con rol desde Express
      const data = await authenticatedFetch<UserProfile>("/users/sync", {
        method: "POST",
      });
      setProfile(data);
    } catch (err) {
      console.error("Error sincronizando usuario:", err);
      setProfile(null);
    }
  };

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(clientAuth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await syncUserProfile();
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const getToken = async (): Promise<string | null> => {
    if (!clientAuth.currentUser) return null;
    return await clientAuth.currentUser.getIdToken();
  };

  const logout = async () => {
    const { logoutUser } = await import("@/lib/firebase/authServices");
    await logoutUser();
    setUser(null);
    setProfile(null);
  };

  const isAdmin = profile?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isAdmin,
        getToken,
        syncUserProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
