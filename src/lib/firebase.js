import { getAnalytics } from 'firebase/analytics';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { browserLocalPersistence, getAuth } from 'firebase/auth';

let app;

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_PUBLIC_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

if (getApps().length) {
    app = getApp();
} else {
    app = initializeApp(firebaseConfig);
    const analytics = getAnalytics(app);
}

const auth = getAuth(app);

auth.setPersistence(browserLocalPersistence);

export default auth;
