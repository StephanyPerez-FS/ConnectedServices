import { initializeApp, getApps } from "firebase/app";
import { getAuth, onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { getFunctions } from "firebase/functions";
import { getFirestore } from "firebase/firestore";

// SAFE to ship: Firebase web config (NOT your third-party API keys)
const firebaseConfig = {
  apiKey: "<YOUR_FIREBASE_API_KEY>",
  authDomain: "<your>.firebaseapp.com",
  projectId: "<your-project-id>",
  storageBucket: "<your>.appspot.com",
  messagingSenderId: "<id>",
  appId: "<id>",
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);

export async function ensureSignedIn() {
  return new Promise<void>((resolve, reject) => {
    onAuthStateChanged(auth, async (user) => {
      try {
        if (!user) await signInAnonymously(auth);
        resolve();
      } catch (e) {
        reject(e);
      }
    });
  });
}
