'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/client';
import type { User } from '@/lib/types';
import { useToast } from './use-toast';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Set to a mock user object to bypass auth for development
// Set to null to enable real Firebase authentication
const MOCK_USER: User | null = {
  uid: 'mock-user-id',
  email: 'dev@example.com',
  displayName: 'Dev User',
  photoURL: 'https://picsum.photos/seed/1/40/40',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(MOCK_USER);
  const [loading, setLoading] = useState(MOCK_USER ? false : true);
  const { toast } = useToast();

  useEffect(() => {
    if (MOCK_USER) return;

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const { uid, email, displayName, photoURL } = firebaseUser;
        setUser({ uid, email, displayName, photoURL });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    if (MOCK_USER) return;
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({ title: 'Success', description: 'Signed in successfully.' });
    } catch (error) {
      console.error("Authentication Error: ", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to sign in.' });
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    if (MOCK_USER) {
      setUser(null); // "Sign out" the mock user
      return;
    };
    try {
      await firebaseSignOut(auth);
      toast({ title: 'Signed Out', description: 'You have been signed out.' });
    } catch (error) {
      console.error("Sign Out Error: ", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to sign out.' });
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
