import { createContext, useContext, useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "~/lib/firebase";
import { getFavoriteIndexes, toggleFavoriteIndex } from "~/lib/api";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  favoriteIds: string[];
  toggleFavorite: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  favoriteIds: [],
  toggleFavorite: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setFavoriteIds([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const ids = await getFavoriteIndexes(firebaseUser.uid);
        if (active) setFavoriteIds(ids);
      } catch {
        if (active) setFavoriteIds([]);
      } finally {
        if (active) setLoading(false);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  async function toggleFavorite(id: string) {
    if (!user) return;

    const previousIds = favoriteIds;
    const nextIds = previousIds.includes(id)
      ? previousIds.filter((favoriteId) => favoriteId !== id)
      : [...previousIds, id];
    setFavoriteIds(nextIds);

    try {
      const savedIds = await toggleFavoriteIndex(user.uid, id);
      setFavoriteIds(savedIds);
    } catch {
      setFavoriteIds(previousIds);
      throw new Error("Unable to update favorites.");
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, favoriteIds, toggleFavorite }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
