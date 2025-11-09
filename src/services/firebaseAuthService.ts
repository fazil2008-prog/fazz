import { auth, db } from "@/integrations/firebase/client";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

// Types
interface LoginCredentials {
  email: string;
  password: string;
}

interface UserRegistrationData extends LoginCredentials {
  // Add any additional registration fields here
}

interface LoginDetails {
  userId: string;
  email: string;
  timestamp: Date;
  userAgent: string;
}

// Authentication Service
class FirebaseAuthService {
  private auth = auth;
  private db = db;

  /**
   * Sign in with email and password
   */
  async signIn(credentials: LoginCredentials): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const userCredential = await signInWithEmailAndPassword(
        this.auth, 
        credentials.email, 
        credentials.password
      );
      return { success: true, user: userCredential.user };
    } catch (error: any) {
      console.error("Firebase sign in error:", error);
      return { 
        success: false, 
        error: this.parseAuthError(error) 
      };
    }
  }

  /**
   * Register a new user
   */
  async register(data: UserRegistrationData): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        this.auth,
        data.email,
        data.password
      );
      
      // Optionally save additional user data to Firestore
      await this.saveUserDetails(userCredential.user.uid, {
        email: userCredential.user.email,
        createdAt: new Date()
      });
      
      return { success: true, user: userCredential.user };
    } catch (error: any) {
      console.error("Firebase registration error:", error);
      return { 
        success: false, 
        error: this.parseAuthError(error) 
      };
    }
  }

  /**
   * Sign out the current user
   */
  async signOut(): Promise<void> {
    try {
      await signOut(this.auth);
    } catch (error) {
      console.error("Firebase sign out error:", error);
    }
  }

  /**
   * Listen for authentication state changes
   */
  onAuthStateChange(callback: (user: User | null) => void): () => void {
    return onAuthStateChanged(this.auth, callback);
  }

  /**
   * Save login details to Firestore
   */
  async saveLoginDetails(details: LoginDetails): Promise<{ success: boolean; error?: string }> {
    try {
      const loginRef = doc(this.db, "loginLogs", `${details.userId}_${Date.now()}`);
      await setDoc(loginRef, {
        ...details,
        timestamp: details.timestamp.toISOString()
      });
      return { success: true };
    } catch (error: any) {
      console.error("Error saving login details:", error);
      return { 
        success: false, 
        error: error.message || "Failed to save login details" 
      };
    }
  }

  /**
   * Save user details to Firestore
   */
  private async saveUserDetails(userId: string, details: any): Promise<void> {
    try {
      const userRef = doc(this.db, "users", userId);
      await setDoc(userRef, details, { merge: true });
    } catch (error) {
      console.error("Error saving user details:", error);
    }
  }

  /**
   * Parse Firebase authentication errors into user-friendly messages
   */
  private parseAuthError(error: any): string {
    if (!error.code) return "An unknown error occurred";
    
    switch (error.code) {
      case "auth/invalid-credential":
        return "Invalid email or password. Please check your credentials and try again.";
      case "auth/user-not-found":
        return "No account found with this email. Please check your email or register.";
      case "auth/wrong-password":
        return "Incorrect password. Please try again.";
      case "auth/email-already-in-use":
        return "This email is already registered. Please use a different email or try logging in.";
      case "auth/invalid-email":
        return "The email address is not valid. Please check your email.";
      case "auth/weak-password":
        return "The password is too weak. Please use a stronger password.";
      case "auth/network-request-failed":
        return "Network error. Please check your internet connection and try again.";
      default:
        return error.message || "An authentication error occurred. Please try again.";
    }
  }

  /**
   * Check if Firebase services are properly initialized
   */
  isInitialized(): boolean {
    return !!this.auth && !!this.db;
  }
}

// Export a singleton instance
export const firebaseAuthService = new FirebaseAuthService();

// Export types
export type { LoginCredentials, UserRegistrationData, LoginDetails };