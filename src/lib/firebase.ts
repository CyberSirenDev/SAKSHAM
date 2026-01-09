import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const validConfig = firebaseConfig.apiKey && firebaseConfig.projectId;

let app: any = null;
let auth: any = null;
let googleProvider: any = null;
let db: any = null;

if (validConfig) {
    try {
        app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
        auth = getAuth(app);
        googleProvider = new GoogleAuthProvider();
        // Force long polling to avoid timeouts on restrictive networks/Windows
        db = initializeFirestore(app, {
            experimentalForceLongPolling: true
        });
    } catch (e) {
        console.error("Firebase init failed:", e);
    }
} else {
    console.warn("Firebase Config Missing. Running in partial functionality mode (No Auth/DB).");
}

export { app, auth, googleProvider, db };
