// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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