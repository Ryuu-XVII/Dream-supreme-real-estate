import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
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
