import { collection, doc, getDoc, getDocs, addDoc, updateDoc, query, where, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { propertyConverter } from "./firebase/converters";
import type { Property, PropertyStatus } from "@/types/models";

export async function getProperty(propertyId: string): Promise<Property | null> {
  const docRef = doc(db, "properties", propertyId).withConverter(propertyConverter);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
}

export async function listPropertiesByAgent(agentId: string, status?: PropertyStatus): Promise<Property[]> {
  let q = query(
    collection(db, "properties").withConverter(propertyConverter),
    where("agentId", "==", agentId)
  );
  
  if (status) {
    q = query(q, where("status", "==", status));
  }

  const snapshot = await getDocs(q);
  const props = snapshot.docs.map(doc => doc.data());
  return props.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
}



export async function listProperties(status?: PropertyStatus): Promise<Property[]> {
  let q = query(collection(db, "properties").withConverter(propertyConverter));
  
  if (status) {
    q = query(q, where("status", "==", status));
  }
  
  q = query(q, orderBy("createdAt", "desc"));

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
}

export async function createProperty(data: Omit<Property, "id" | "createdAt" | "updatedAt">): Promise<string> {
  const now = new Date().toISOString();
  const docRef = await addDoc(collection(db, "properties").withConverter(propertyConverter), {
    ...data,
    createdAt: now,
    updatedAt: now
  });
  return docRef.id;
}

export async function updateProperty(propertyId: string, data: Partial<Omit<Property, "id" | "createdAt" | "updatedAt">>): Promise<void> {
  const docRef = doc(db, "properties", propertyId);
  await updateDoc(docRef, {
    ...data,
    updatedAt: new Date().toISOString()
  });
}
