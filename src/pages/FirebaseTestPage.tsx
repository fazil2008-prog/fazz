import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// Firebase imports
import { app, auth, db } from "@/integrations/firebase/client";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

const FirebaseTestPage = () => {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const runBasicTests = () => {
    setIsLoading(true);
    const results: string[] = [];
    
    // Test Firebase app
    try {
      if (app) {
        results.push("✅ Firebase app initialized");
        results.push(`   App name: ${app.name}`);
      } else {
        results.push("❌ Firebase app not initialized");
      }
    } catch (error) {
      results.push(`❌ Firebase app error: ${error}`);
    }
    
    // Test Firebase auth
    try {
      if (auth) {
        results.push("✅ Firebase Auth initialized");
        results.push(`   Current user: ${auth.currentUser ? auth.currentUser.email : "None"}`);
      } else {
        results.push("❌ Firebase Auth not initialized");
      }
    } catch (error) {
      results.push(`❌ Firebase Auth error: ${error}`);
    }
    
    // Test Firestore
    try {
      if (db) {
        results.push("✅ Firestore initialized");
      } else {
        results.push("❌ Firestore not initialized");
      }
    } catch (error) {
      results.push(`❌ Firestore error: ${error}`);
    }
    
    setTestResults(results);
    setIsLoading(false);
  };

  const testLogin = async () => {
    if (!email || !password) {
      setTestResults(["❌ Please enter both email and password"]);
      return;
    }
    
    setIsLoading(true);
    const results: string[] = [];
    
    try {
      if (!auth) {
        throw new Error("Firebase Auth not initialized");
      }
      
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      results.push("✅ Login successful");
      results.push(`   User ID: ${userCredential.user.uid}`);
      results.push(`   Email: ${userCredential.user.email}`);
    } catch (error: any) {
      results.push(`❌ Login failed: ${error.code} - ${error.message}`);
      
      // Provide specific guidance based on error code
      if (error.code === 'auth/invalid-credential') {
        results.push("   Tip: Check that your email and password are correct");
      } else if (error.code === 'auth/user-not-found') {
        results.push("   Tip: This user doesn't exist. You may need to register first.");
      } else if (error.code === 'auth/wrong-password') {
        results.push("   Tip: The password is incorrect for this email.");
      } else if (error.code === 'auth/invalid-email') {
        results.push("   Tip: The email address is not valid.");
      }
    }
    
    setTestResults(results);
    setIsLoading(false);
  };

  const testRegistration = async () => {
    if (!email || !password) {
      setTestResults(["❌ Please enter both email and password"]);
      return;
    }
    
    setIsLoading(true);
    const results: string[] = [];
    
    try {
      if (!auth) {
        throw new Error("Firebase Auth not initialized");
      }
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      results.push("✅ Registration successful");
      results.push(`   User ID: ${userCredential.user.uid}`);
      results.push(`   Email: ${userCredential.user.email}`);
    } catch (error: any) {
      results.push(`❌ Registration failed: ${error.code} - ${error.message}`);
      
      // Provide specific guidance based on error code
      if (error.code === 'auth/email-already-in-use') {
        results.push("   Tip: This email is already registered. Try logging in instead.");
      } else if (error.code === 'auth/invalid-email') {
        results.push("   Tip: The email address is not valid.");
      } else if (error.code === 'auth/weak-password') {
        results.push("   Tip: The password is too weak. Use at least 6 characters.");
      }
    }
    
    setTestResults(results);
    setIsLoading(false);
  };

  useEffect(() => {
    runBasicTests();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Firebase Connection Test</CardTitle>
          <CardDescription>
            Verifying Firebase integration in Career Compass
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-bold">Test Credentials</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="test@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={testLogin} disabled={isLoading} variant="secondary">
                {isLoading ? "Testing..." : "Test Login"}
              </Button>
              <Button onClick={testRegistration} disabled={isLoading} variant="outline">
                {isLoading ? "Testing..." : "Test Registration"}
              </Button>
            </div>
          </div>
          
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Test Results</h3>
            {testResults.length > 0 ? (
              <div className="space-y-2">
                {testResults.map((result, index) => (
                  <p 
                    key={index} 
                    className={`font-mono text-sm ${result.startsWith('✅') ? 'text-green-600' : result.startsWith('❌') ? 'text-red-600' : 'text-muted-foreground'}`}
                  >
                    {result}
                  </p>
                ))}
              </div>
            ) : (
              <p>Run a test to see results...</p>
            )}
          </div>
          
          {testResults.some(result => result.startsWith('✅ Firebase app initialized')) && 
           testResults.some(result => result.startsWith('✅ Firebase Auth initialized')) && 
           testResults.some(result => result.startsWith('✅ Firestore initialized')) ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-bold text-green-800">✅ Firebase Services Working!</h3>
              <p className="text-green-700">
                All Firebase services are properly initialized and ready to use.
              </p>
            </div>
          ) : (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h3 className="font-bold text-red-800">❌ Firebase Issues Detected</h3>
              <p className="text-red-700">
                There are issues with the Firebase integration. Check the test results above.
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={() => navigate(-1)}>
            Back
          </Button>
          <Button onClick={runBasicTests} disabled={isLoading}>
            {isLoading ? "Testing..." : "Run Basic Tests"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default FirebaseTestPage;