import { doc, getDoc, setDoc, updateDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { userProfileConverter } from "./firebase/converters";
import type { UserProfile } from "@/types/models";

export async function getUser(userId: string): Promise<UserProfile | null> {
  const docRef = doc(db, "users", userId).withConverter(userProfileConverter);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
}

export async function createUser(userId: string, data: Omit<UserProfile, "id">): Promise<void> {
  const docRef = doc(db, "users", userId).withConverter(userProfileConverter);
  await setDoc(docRef, data);
}

export async function updateUser(userId: string, data: Partial<Omit<UserProfile, "id" | "createdAt">>): Promise<void> {
  const docRef = doc(db, "users", userId);
  await updateDoc(docRef, data);
}

export async function toggleSavedProperty(userId: string, propertyId: string): Promise<boolean> {
  const user = await getUser(userId);
  if (!user) throw new Error("User not found");
  
  const saved = user.savedProperties || [];
  const isSaved = saved.includes(propertyId);
  
  const newSaved = isSaved 
    ? saved.filter(id => id !== propertyId)
    : [...saved, propertyId];
    
  await updateUser(userId, { savedProperties: newSaved });
  return !isSaved;
}

export async function listAgents(): Promise<UserProfile[]> {
  const q = query(
    collection(db, "users").withConverter(userProfileConverter),
    where("role", "==", "agent")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
}
