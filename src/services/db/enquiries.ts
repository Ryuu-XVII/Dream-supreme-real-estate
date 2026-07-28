import { collection, doc, getDocs, addDoc, updateDoc, query, where, orderBy, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface Enquiry {
  id?: string;
  propertyId: string;
  propertyTitle: string;
  agentId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  message: string;
  status: "unread" | "read";
  createdAt?: any;
}

export async function createEnquiry(data: Omit<Enquiry, "id" | "status" | "createdAt">): Promise<string> {
  const docRef = await addDoc(collection(db, "enquiries"), {
    ...data,
    status: "unread",
    createdAt: serverTimestamp()
  });
  return docRef.id;
}

export async function listUserEnquiries(userEmail: string): Promise<Enquiry[]> {
  const q = query(
    collection(db, "enquiries"),
    where("userEmail", "==", userEmail),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Enquiry));
}

export async function listAgentEnquiries(agentId: string): Promise<Enquiry[]> {
  const q = query(
    collection(db, "enquiries"),
    where("agentId", "==", agentId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Enquiry));
}

export async function markEnquiryRead(enquiryId: string): Promise<void> {
  const docRef = doc(db, "enquiries", enquiryId);
  await updateDoc(docRef, { status: "read" });
}
