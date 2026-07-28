import { DocumentData, FirestoreDataConverter, QueryDocumentSnapshot, SnapshotOptions } from "firebase/firestore";
import type { UserProfile, Property, Contact, Deal, ActivityLog } from "@/types/models";

const createConverter = <T extends { id?: string }>(): FirestoreDataConverter<T> => ({
  toFirestore: (data: T): DocumentData => {
    const { id, ...rest } = data;
    return rest as DocumentData;
  },
  fromFirestore: (snapshot: QueryDocumentSnapshot, options: SnapshotOptions): T => {
    const data = snapshot.data(options);
    return { id: snapshot.id, ...data } as T;
  },
});

export const userProfileConverter = createConverter<UserProfile>();
export const propertyConverter = createConverter<Property>();
export const contactConverter = createConverter<Contact>();
export const dealConverter = createConverter<Deal>();
export const activityLogConverter = createConverter<ActivityLog>();
