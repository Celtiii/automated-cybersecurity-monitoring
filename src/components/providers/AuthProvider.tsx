import { useState, useEffect, ReactNode } from 'react';
import { AuthContext } from '@/contexts/AuthContext';
import auth from '@/lib/shared/kliv-auth.js';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ userUuid: string; email: string; firstName?: string; lastName?: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const currentUser = await auth.getUser();
      setUser(currentUser);
    } catch (error) {
      console.log('Not authenticated');
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    const userData = await auth.signIn(email, password);
    setUser(userData);
  };

  const signUp = async (email: string, password: string, name?: string) => {
    const userData = await auth.signUp(email, password, name);
    setUser(userData);
  };

  const signOut = async () => {
    await auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
