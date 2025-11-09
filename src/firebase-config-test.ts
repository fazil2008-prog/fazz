// Test Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAoYY5nCHiZJ7gyioe4-TBbZko0OkeXaSo",
  authDomain: "fazil-f4029.firebaseapp.com",
  projectId: "fazil-f4029",
  storageBucket: "fazil-f4029.firebasestorage.app",
  messagingSenderId: "648040057717",
  appId: "1:648040057717:web:05e0c932465e669ffd613c",
  measurementId: "G-22JF39DPY9"
};

console.log("Firebase Config Test");
console.log("====================");
console.log("API Key:", firebaseConfig.apiKey ? "✅ Present" : "❌ Missing");
console.log("Auth Domain:", firebaseConfig.authDomain ? "✅ Present" : "❌ Missing");
console.log("Project ID:", firebaseConfig.projectId ? "✅ Present" : "❌ Missing");
console.log("All required fields present:", 
  firebaseConfig.apiKey && 
  firebaseConfig.authDomain && 
  firebaseConfig.projectId ? "✅ Yes" : "❌ No");

export default firebaseConfig;