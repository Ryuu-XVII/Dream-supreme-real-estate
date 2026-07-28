import { createContext, useContext, useEffect, useState } from "react";
import { jsx } from "react/jsx-runtime";
import { GoogleAuthProvider, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { doc, getDoc, getFirestore, setDoc } from "firebase/firestore";
import { ReCaptchaV3Provider, initializeAppCheck } from "firebase/app-check";
//#region src/lib/firebase.ts
var app = initializeApp({
	projectId: "dream-supreme-real-estate",
	appId: "1:249054290810:web:1bc4795e47461f73c5ecc3",
	storageBucket: "dream-supreme-real-estate.firebasestorage.app",
	apiKey: "AIzaSyDYyaGZzD-8b8hzc40aWp9MLb1gi0-ci20",
	authDomain: "dream-supreme-real-estate.firebaseapp.com",
	messagingSenderId: "249054290810"
});
if (typeof window !== "undefined") try {
	initializeAppCheck(app, {
		provider: new ReCaptchaV3Provider("YOUR_RECAPTCHA_V3_SITE_KEY"),
		isTokenAutoRefreshEnabled: true
	});
} catch (e) {
	console.error("App check initialization failed", e);
}
var db = getFirestore(app);
var auth = getAuth(app);
//#endregion
//#region src/services/db/firebase/converters.ts
var createConverter = () => ({
	toFirestore: (data) => {
		const { id, ...rest } = data;
		return rest;
	},
	fromFirestore: (snapshot, options) => {
		const data = snapshot.data(options);
		return {
			id: snapshot.id,
			...data
		};
	}
});
var userProfileConverter = createConverter();
var propertyConverter = createConverter();
var contactConverter = createConverter();
var dealConverter = createConverter();
var activityLogConverter = createConverter();
//#endregion
//#region src/services/db/users.ts
async function getUser(userId) {
	const docSnap = await getDoc(doc(db, "users", userId).withConverter(userProfileConverter));
	return docSnap.exists() ? docSnap.data() : null;
}
async function createUser(userId, data) {
	await setDoc(doc(db, "users", userId).withConverter(userProfileConverter), data);
}
//#endregion
//#region src/lib/auth.tsx
var AuthContext = createContext({
	user: null,
	loading: true,
	signIn: async () => {},
	signInWithGoogle: async () => {},
	signOut: async () => {}
});
function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
			if (currentUser) try {
				const profile = await getUser(currentUser.uid);
				setUser({
					...currentUser,
					...profile
				});
			} catch (e) {
				console.error("Failed to fetch user profile", e);
				setUser(currentUser);
			}
			else setUser(null);
			setLoading(false);
		});
		return () => unsubscribe();
	}, []);
	const signIn = async (email, pass) => {
		await signInWithEmailAndPassword(auth, email, pass);
	};
	const signInWithGoogle = async (role = "user") => {
		const cred = await signInWithPopup(auth, new GoogleAuthProvider());
		if (!await getUser(cred.user.uid)) await createUser(cred.user.uid, {
			name: cred.user.displayName || "Google User",
			email: cred.user.email || "",
			role,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	};
	const logout = async () => {
		await signOut(auth);
	};
	return /* @__PURE__ */ jsx(AuthContext.Provider, {
		value: {
			user,
			loading,
			signIn,
			signInWithGoogle,
			signOut: logout
		},
		children
	});
}
function useAuth() {
	return useContext(AuthContext);
}
//#endregion
export { dealConverter as a, db as c, contactConverter as i, useAuth as n, propertyConverter as o, activityLogConverter as r, auth as s, AuthProvider as t };
