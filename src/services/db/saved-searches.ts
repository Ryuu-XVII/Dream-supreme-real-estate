import { collection, doc, getDoc, getDocs, query, where, addDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { SavedSearch } from "@/types/models";

const COLLECTION_NAME = "savedSearches";

export async function saveSearch(userId: string, data: Omit<SavedSearch, "id" | "userId" | "createdAt">): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    userId,
    createdAt: new Date().toISOString()
  });
  return docRef.id;
}

export async function getUserSavedSearches(userId: string): Promise<SavedSearch[]> {
  const q = query(collection(db, COLLECTION_NAME), where("userId", "==", userId));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as SavedSearch));
}

export async function deleteSavedSearch(searchId: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION_NAME, searchId));
}
