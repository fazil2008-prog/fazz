import { app, auth, db } from "@/integrations/firebase/client";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

/**
 * Test Firebase connection and authentication
 */
export const testFirebaseConnection = async (): Promise<{ success: boolean; message: string }> => {
  try {
    // Test if app is initialized
    if (!app) {
      return { success: false, message: "Firebase app not initialized" };
    }

    // Test if auth is working
    if (!auth) {
      return { success: false, message: "Firebase auth not initialized" };
    }

    // Test if firestore is working
    if (!db) {
      return { success: false, message: "Firestore not initialized" };
    }

    return { success: true, message: "Firebase is properly initialized" };
  } catch (error: any) {
    return { success: false, message: error.message || "Unknown error" };
  }
};

/**
 * Test Firebase authentication by trying to sign in with invalid credentials
 * This will confirm auth is working without actually signing anyone in
 */
export const testFirebaseAuth = async (): Promise<{ success: boolean; message: string }> => {
  try {
    // Check if auth is available
    if (!auth) {
      return { success: false, message: "Firebase Auth not available" };
    }
    
    // Try to sign in with obviously fake credentials
    // This will fail, but we can catch the specific error to confirm auth is working
    await signInWithEmailAndPassword(auth, "test@test.com", "password123");
    return { success: true, message: "Firebase Auth is responding" };
  } catch (error: any) {
    // If we get an auth error, that means Firebase Auth is working
    if (error.code && error.code.includes("auth")) {
      return { success: true, message: "Firebase Auth is working (invalid credentials test)" };
    }
    return { success: false, message: error.message || "Unknown error" };
  }
};

/**
 * Test Firestore by trying to read a non-existent document
 * This will confirm Firestore is working without affecting any real data
 */
export const testFirestore = async (): Promise<{ success: boolean; message: string }> => {
  try {
    // Check if db is available
    if (!db) {
      return { success: false, message: "Firestore not available" };
    }
    
    const docRef = doc(db, "test", "connection-test");
    await getDoc(docRef);
    return { success: true, message: "Firestore is responding" };
  } catch (error: any) {
    // If we get a permission error or not-found error, Firestore is working
    if (error.code && (error.code === "permission-denied" || error.code === "not-found")) {
      return { success: true, message: "Firestore is working (access test)" };
    }
    return { success: false, message: error.message || "Unknown error" };
  }
};

/**
 * Save login details to Firestore
 */
export const saveLoginDetails = async (userId: string, email: string) => {
  try {
    // Check if db is available
    if (!db) {
      throw new Error("Firestore not available");
    }
    
    const loginRef = doc(db, "loginLogs", `${userId}_${Date.now()}`);
    await setDoc(loginRef, {
      userId,
      email,
      timestamp: new Date(),
      userAgent: navigator.userAgent,
    });
    return { success: true, message: "Login details saved" };
  } catch (error: any) {
    console.error("Error saving login details:", error);
    return { success: false, message: error.message || "Failed to save login details" };
  }
};

// Export auth and db with null checks
export const getAuthInstance = () => {
  if (!auth) {
    throw new Error("Firebase Auth is not initialized");
  }
  return auth;
};

export const getFirestoreInstance = () => {
  if (!db) {
    throw new Error("Firestore is not initialized");
  }
  return db;
};