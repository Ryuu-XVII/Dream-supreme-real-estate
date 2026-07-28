import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { o as initializeApp } from "../_libs/@firebase/app+[...].mjs";
import { a as signInWithEmailAndPassword, i as onAuthStateChanged, o as signInWithPopup, r as getAuth, s as signOut, t as GoogleAuthProvider } from "../_libs/firebase__auth.mjs";
import "../_libs/firebase.mjs";
import { d as doc, f as getFirestore, n as getDoc, s as setDoc } from "../_libs/@firebase/firestore+[...].mjs";
import { n as initializeAppCheck, t as ReCaptchaV3Provider } from "../_libs/firebase__app-check.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth--ci1fvQE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
async function getUser(userId) {
	const docSnap = await getDoc(doc(db, "users", userId).withConverter(userProfileConverter));
	return docSnap.exists() ? docSnap.data() : null;
}
async function createUser(userId, data) {
	await setDoc(doc(db, "users", userId).withConverter(userProfileConverter), data);
}
var AuthContext = (0, import_react.createContext)({
	user: null,
	loading: true,
	signIn: async () => {},
	signInWithGoogle: async () => {},
	signOut: async () => {}
});
function AuthProvider({ children }) {
	const [user, setUser] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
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
	return (0, import_react.useContext)(AuthContext);
}
//#endregion
export { db as a, useAuth as c, contactConverter as i, activityLogConverter as n, dealConverter as o, auth as r, propertyConverter as s, AuthProvider as t };
