import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // 🚨 MISSING IMPORT FIXED HERE
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBNVRtn_qHYwzOKnsNiXtFXA34vh7kQimU",
  authDomain: "sampletest-8554b.firebaseapp.com",
  projectId: "sampletest-8554b",
  storageBucket: "sampletest-8554b.firebasestorage.app",
  messagingSenderId: "197181391712",
  appId: "1:197181391712:web:0a61fa8dd2652d999d1405",
  measurementId: "G-RDGPK03QWV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export Auth for use in AuthContext.js
export const auth = getAuth(app);