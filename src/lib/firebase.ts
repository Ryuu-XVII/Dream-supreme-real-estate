import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "dream-supreme-real-estate",
  appId: "1:249054290810:web:1bc4795e47461f73c5ecc3",
  storageBucket: "dream-supreme-real-estate.firebasestorage.app",
  apiKey: "AIzaSyDYyaGZzD-8b8hzc40aWp9MLb1gi0-ci20",
  authDomain: "dream-supreme-real-estate.firebaseapp.com",
  messagingSenderId: "249054290810",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize App Check (Optional, requires reCAPTCHA site key from Google Cloud Console)
// You can remove this block if you don't want to use App Check immediately,
// or replace 'YOUR_RECAPTCHA_V3_SITE_KEY' with your actual key.
if (typeof window !== "undefined") {
  // Only initialize AppCheck on the client-side
  try {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider('YOUR_RECAPTCHA_V3_SITE_KEY'),
      isTokenAutoRefreshEnabled: true
    });
  } catch (e) {
    console.error("App check initialization failed", e);
  }
}

// Initialize and export Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
