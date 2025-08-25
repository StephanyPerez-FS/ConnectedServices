import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth/react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";

export const config = {
  apiKey: "AIzaSyD4WN03LXxPKY04j2qeMpKinr59ig4Ki4Y",
  authDomain: "myapp-bd31b.firebaseapp.com",
  projectId: "myapp-bd31b",
  storageBucket: "myapp-bd31b.firebasestorage.app",
  messagingSenderId: "838302763717",
  appId: "1:838302763717:web:976d200b914fc748e5feac",
};

const app = getApps().length ? getApp() : initializeApp(config);

try {
  initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {}
export const auth = getAuth(app);

export const db = getFirestore(app);
export const fns = getFunctions(app, "us-central1");
export { httpsCallable };

export async function ensureSignedIn() {
  if (!auth.currentUser) {
    await signInAnonymously(auth);
  }
}
