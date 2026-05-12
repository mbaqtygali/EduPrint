import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// In AI Studio, Firebase config can be passed via environment or a specific file
// For this template, we assume it might be missing and provide a way to inject it
const firebaseConfig = {
  apiKey: "AIzaSyCqPZKUxv3bdjAxtrFGPrPMs_Zdp-9q8Mw",
  authDomain: "eduprint-86116.firebaseapp.com",
  projectId: "eduprint-86116",
  storageBucket: "eduprint-86116.firebasestorage.app",
  messagingSenderId: "165151884342",
  appId: "1:165151884342:web:a98c16ba8866c66daa4497",
  measurementId: "G-TRLHZ8L84K"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const APP_ID = "eduprint-pro-2"; // Scope for multitenancy if needed
