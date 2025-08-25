import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  signInAnonymously,
} from "firebase/auth";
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

if (!config.apiKey || !config.apiKey.startsWith("AIza")) {
  throw new Error(
    "Firebase Web API key is missing/invalid in _firebase.web.tsx"
  );
}

const app = getApps().length ? getApp() : initializeApp(config);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const fns = getFunctions(app, "us-central1");
export { httpsCallable };

export async function ensureSignedIn() {
  await setPersistence(auth, browserLocalPersistence);
  if (!auth.currentUser) {
    await signInAnonymously(auth);
  }
}
