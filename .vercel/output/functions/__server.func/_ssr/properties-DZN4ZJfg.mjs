import "../_libs/firebase.mjs";
import { a as orderBy, d as doc, l as where, n as getDoc, o as query, r as getDocs, t as addDoc, u as collection } from "../_libs/@firebase/firestore+[...].mjs";
import { a as db, s as propertyConverter } from "./auth--ci1fvQE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/properties-DZN4ZJfg.js
async function getProperty(propertyId) {
	const docSnap = await getDoc(doc(db, "properties", propertyId).withConverter(propertyConverter));
	return docSnap.exists() ? docSnap.data() : null;
}
async function listPropertiesByAgent(agentId, status) {
	let q = query(collection(db, "properties").withConverter(propertyConverter), where("agentId", "==", agentId));
	if (status) q = query(q, where("status", "==", status));
	return (await getDocs(q)).docs.map((doc) => doc.data()).sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
}
async function listProperties(status) {
	let q = query(collection(db, "properties").withConverter(propertyConverter));
	if (status) q = query(q, where("status", "==", status));
	q = query(q, orderBy("createdAt", "desc"));
	return (await getDocs(q)).docs.map((doc) => doc.data());
}
async function createProperty(data) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	return (await addDoc(collection(db, "properties").withConverter(propertyConverter), {
		...data,
		createdAt: now,
		updatedAt: now
	})).id;
}
//#endregion
export { listPropertiesByAgent as i, getProperty as n, listProperties as r, createProperty as t };
