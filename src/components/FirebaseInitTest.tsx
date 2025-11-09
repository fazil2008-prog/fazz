import { useEffect, useState } from "react";
import { app, auth, db } from "@/integrations/firebase/client";

const FirebaseInitTest = () => {
  const [status, setStatus] = useState<string>("Checking Firebase initialization...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Check if Firebase app is initialized
      if (app) {
        setStatus("Firebase app initialized successfully");
        
        // Check if Auth is working
        const authInstance = auth;
        if (authInstance) {
          setStatus(prev => prev + "\n✅ Firebase Auth initialized");
        } else {
          throw new Error("Firebase Auth not initialized");
        }
        
        // Check if Firestore is working
        const dbInstance = db;
        if (dbInstance) {
          setStatus(prev => prev + "\n✅ Firestore initialized");
        } else {
          throw new Error("Firestore not initialized");
        }
      } else {
        throw new Error("Firebase app not initialized");
      }
    } catch (err: any) {
      setError(err.message || "Unknown error occurred");
      setStatus("Firebase initialization failed");
    }
  }, []);

  return (
    <div className="p-4 border rounded-lg bg-muted mb-4">
      <h2 className="text-lg font-bold mb-2">Firebase Initialization Test</h2>
      <pre className={`font-mono text-sm ${error ? 'text-red-500' : 'text-green-600'}`}>
        {status}
      </pre>
      {error && (
        <div className="mt-2 p-2 bg-red-100 text-red-800 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
};

export default FirebaseInitTest;