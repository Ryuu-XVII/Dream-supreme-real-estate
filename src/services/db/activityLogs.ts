import { collection, addDoc, getDocs, query, orderBy, updateDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { activityLogConverter } from "./firebase/converters";
import type { ActivityLog } from "@/types/models";

export async function listLogsForDeal(dealId: string): Promise<ActivityLog[]> {
  const q = query(
    collection(db, `deals/${dealId}/activityLog`).withConverter(activityLogConverter),
    orderBy("createdAt", "desc")
  );
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
}

export async function addActivityLog(dealId: string, text: string, authorId: string): Promise<string> {
  const now = new Date().toISOString();
  
  // Create log entry in subcollection
  const logRef = collection(db, `deals/${dealId}/activityLog`).withConverter(activityLogConverter);
  const newLog: ActivityLog = {
    text,
    authorId,
    createdAt: now
  };
  const docRef = await addDoc(logRef, newLog);

  // Update parent deal's lastActivityAt
  const dealRef = doc(db, "deals", dealId);
  await updateDoc(dealRef, {
    lastActivityAt: now,
    updatedAt: now
  });

  return docRef.id;
}
