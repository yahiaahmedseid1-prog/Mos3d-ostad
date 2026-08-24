import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  onAuthStateChanged,
  User as FirebaseUser 
} from 'firebase/auth';
import { 
  getDatabase, 
  ref, 
  set, 
  get, 
  push, 
  child, 
  onValue, 
  update, 
  remove 
} from 'firebase/database';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Firebase credentials provided by the user
export const firebaseConfig = {
  apiKey: "AIzaSyBNau423vc1mYiAM_j9yCyR5S6QJ-vhooc",
  authDomain: "cup1-f12de.firebaseapp.com",
  databaseURL: "https://cup1-f12de-default-rtdb.firebaseio.com",
  projectId: "cup1-f12de",
  storageBucket: "cup1-f12de.firebasestorage.app",
  messagingSenderId: "259357972541",
  appId: "1:259357972541:web:026f0e711afb0360bf3254",
  measurementId: "G-0SYRPF9D31"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const database = getDatabase(app);

// Analytics setup safely
export let analytics: any = null;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      try {
        analytics = getAnalytics(app);
      } catch (err) {
        console.warn('Analytics initialization failed:', err);
      }
    }
  }).catch(() => {});
}

// Log general analytics events safely (without student PII as per safety requirements)
export const logAppEvent = (eventName: string, params: Record<string, any> = {}) => {
  try {
    if (analytics) {
      // Avoid sending student personal data
      const safeParams = { ...params };
      delete safeParams.studentName;
      delete safeParams.studentNumber;
      delete safeParams.parentPhone;
      delete safeParams.email;
      // In production Firebase Analytics logs
      console.log(`[Analytics Event] ${eventName}:`, safeParams);
    }
  } catch (err) {
    // Non-blocking
  }
};

export { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  onAuthStateChanged,
  ref, 
  set, 
  get, 
  push, 
  child, 
  onValue, 
  update, 
  remove 
};
export type { FirebaseUser };
