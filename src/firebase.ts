// Firebase core initialization functions
import { initializeApp, getApps } from "firebase/app";

// Firestore database service
import { getFirestore } from "firebase/firestore";

/* ================================
   🔐 FIREBASE CONFIGURATION
================================ */
const firebaseConfig = {
  apiKey: "AIzaSyB74WmqNbrkOSEIz7gQobQ-5keZ-yu2vdY",
  authDomain: "reactapp3-8dd24.firebaseapp.com",
  projectId: "reactapp3-8dd24",
  storageBucket: "reactapp3-8dd24.firebasestorage.app",
  messagingSenderId: "486693311048",
  appId: "1:486693311048:web:b8d7672768ac0026d9be7d"
};

/* ================================
   🚀 FIREBASE APP INITIALIZATION
   - Prevents multiple initialization errors
   - Reuses existing app instance if already created
================================ */
const app = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApps()[0];

/* ================================
   🗄️ FIRESTORE DATABASE EXPORT
================================ */
export const db = getFirestore(app);