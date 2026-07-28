import { c as db, o as propertyConverter } from "./auth--ci1fvQE.js";
import { addDoc, collection, doc, getDoc, getDocs, orderBy, query, where } from "firebase/firestore";
//#region src/services/db/properties.ts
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
