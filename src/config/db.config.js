import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAzaDoExENMnNqS5GThadLrDIug6XpGNXQ",
  authDomain: "blogging-app-b2366.firebaseapp.com",
  projectId: "blogging-app-b2366",
  storageBucket: "blogging-app-b2366.firebasestorage.app",
  messagingSenderId: "745045305870",
  appId: "1:745045305870:web:1d6389b993b6551d71ea5f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);