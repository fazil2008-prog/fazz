import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { firebaseAuthService } from "@/services/firebaseAuthService";
import type { User as FirebaseUser } from "firebase/auth";

// Define a common user type
interface AppUser {
  id: string;
  email: string | null;
  fullName?: string;
  provider: "firebase";
}

interface AuthContextType {
  user: AppUser | null;
  signUp: (email: string, password: string, fullName: string) => Promise<{ success: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state
  useEffect(() => {
    // Check Firebase auth state
    const unsubscribe = firebaseAuthService.onAuthStateChange((firebaseUser) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email,
          provider: "firebase"
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, fullName: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      // Try Firebase registration
      const firebaseResult = await firebaseAuthService.register({ email, password });
      
      if (firebaseResult.success) {
        return { success: true };
      } else {
        return { 
          success: false, 
          error: firebaseResult.error || "Registration failed" 
        };
      }
    } catch (error: any) {
      return { 
        success: false, 
        error: error.message || "Registration failed" 
      };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      // Try Firebase authentication
      const firebaseResult = await firebaseAuthService.signIn({ email, password });
      
      if (firebaseResult.success) {
        return { success: true };
      } else {
        return { 
          success: false, 
          error: firebaseResult.error || "Sign in failed" 
        };
      }
    } catch (error: any) {
      return { 
        success: false, 
        error: error.message || "Sign in failed" 
      };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      // Sign out from Firebase
      await firebaseAuthService.signOut();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, signUp, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};