import { useState, useEffect } from "react";
import { 
  collection, 
  doc, 
  onSnapshot, 
  query, 
  where, 
  orderBy, 
  updateDoc, 
  addDoc, 
  getDoc
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { dealConverter } from "./firebase/converters";
import { getProperty } from "./properties";
import { getContact } from "./contacts";
import type { Deal, DealType } from "@/types/models";
import { MILESTONES_CONFIG } from "@/config/milestoneConfig";

// Hooks
export function useDealsListener(agentId: string, dealType?: DealType) {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!agentId) return;

    let q = query(
      collection(db, "deals").withConverter(dealConverter),
      where("agentId", "==", agentId)
    );

    if (dealType) {
      q = query(q, where("dealType", "==", dealType));
    }

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const fetchedDeals = snapshot.docs.map(doc => doc.data());
        fetchedDeals.sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime());
        setDeals(fetchedDeals);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching deals:", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [agentId, dealType]);

  return { deals, loading, error };
}

// Services
export async function getDeal(dealId: string): Promise<Deal | null> {
  const docRef = doc(db, "deals", dealId).withConverter(dealConverter);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
}

export async function createDeal(
  dealInput: Omit<Deal, "id" | "milestones" | "createdAt" | "updatedAt" | "lastActivityAt" | "propertyAddressSnapshot" | "primaryContactNameSnapshot">
): Promise<string> {
  
  // Fetch snapshots via new abstract methods
  const propertySnap = await getProperty(dealInput.propertyId);
  const contactSnap = await getContact(dealInput.primaryContactId);
  
  const propertyAddressSnapshot = propertySnap ? (propertySnap.location?.streetAddress || propertySnap.address || "Unknown Address") : "Unknown Address";
  const primaryContactNameSnapshot = contactSnap ? contactSnap.name : "Unknown Contact";

  const milestones = MILESTONES_CONFIG[dealInput.dealType].map(key => ({
    key,
    completedAt: null,
    completedBy: null
  }));

  const now = new Date().toISOString();

  const newDeal: Deal = {
    ...dealInput,
    propertyAddressSnapshot,
    primaryContactNameSnapshot,
    milestones,
    createdAt: now,
    updatedAt: now,
    lastActivityAt: now
  };

  const docRef = await addDoc(collection(db, "deals").withConverter(dealConverter), newDeal);
  return docRef.id;
}

export async function updateDealStage(dealId: string, newStageKey: string, userId: string): Promise<void> {
  const dealRef = doc(db, "deals", dealId).withConverter(dealConverter);
  const dealSnap = await getDoc(dealRef);
  
  if (!dealSnap.exists()) {
    throw new Error("Deal not found");
  }
  
  const deal = dealSnap.data();
  const now = new Date().toISOString();
  
  const updatedMilestones = deal.milestones.map(m => {
    if (m.key === newStageKey && m.completedAt === null) {
      return { ...m, completedAt: now, completedBy: userId };
    }
    return m;
  });

  await updateDoc(dealRef, {
    stage: newStageKey,
    milestones: updatedMilestones,
    updatedAt: now,
    lastActivityAt: now
  });
}
