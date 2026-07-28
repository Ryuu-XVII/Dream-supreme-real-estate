import { collection, doc, getDoc, getDocs, addDoc, updateDoc, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { contactConverter } from "./firebase/converters";
import type { Contact } from "@/types/models";

export async function getContact(contactId: string): Promise<Contact | null> {
  const docRef = doc(db, "contacts", contactId).withConverter(contactConverter);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
}

export async function listContactsByAgent(agentId: string): Promise<Contact[]> {
  const q = query(
    collection(db, "contacts").withConverter(contactConverter),
    where("agentId", "==", agentId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
}

export async function createContact(data: Omit<Contact, "id" | "createdAt">): Promise<string> {
  const now = new Date().toISOString();
  const docRef = await addDoc(collection(db, "contacts").withConverter(contactConverter), {
    ...data,
    createdAt: now
  });
  return docRef.id;
}

export async function updateContact(contactId: string, data: Partial<Omit<Contact, "id" | "createdAt">>): Promise<void> {
  const docRef = doc(db, "contacts", contactId);
  await updateDoc(docRef, data);
}
