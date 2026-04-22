import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

//My web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAnccHkooHHhfYbCoEbELD3P8kWheJgZbg",
  authDomain: "itlacupido.firebaseapp.com",
  projectId: "itlacupido",
  storageBucket: "itlacupido.firebasestorage.app",
  messagingSenderId: "890707935948",
  appId: "1:890707935948:web:4e642f29e786b7b1303869"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);