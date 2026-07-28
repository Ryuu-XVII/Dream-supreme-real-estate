export type Role = "user" | "agent" | "admin";
export type PropertyType = "apartment" | "house" | "commercial" | "land";
export type PropertyStatus = "available" | "under_offer" | "rented" | "sold" | "off_market";
export type ContactType = "buyer" | "tenant" | "landlord" | "seller";
export type DealType = "sale" | "rental" | "handover";
export type DealStatus = "active" | "stalled" | "closed_won" | "closed_lost";

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string; // ISO string
}

export interface Property {
  id?: string;
  title: string;
  description: string;
  address: string;
  suburb: string;
  city: string;
  type: PropertyType;
  listingType: "sale" | "rental";
  bedrooms: number;
  bathrooms: number;
  sizeSqm: number;
  status: PropertyStatus;
  listingPrice?: number;
  rentAmount?: number;
  ownerContactId?: string;
  photoUrls: string[];
  amenities: string[];
  agentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  id?: string;
  name: string;
  type: ContactType;
  email: string;
  phone: string;
  notes: string;
  agentId: string;
  createdAt: string;
}

export interface Milestone {
  key: string;
  completedAt: string | null; // ISO string
  completedBy: string | null; // userId
  notes?: string;
}

export interface Deal {
  id?: string;
  dealType: DealType;
  stage: string;
  status: DealStatus;
  propertyId: string;
  propertyAddressSnapshot: string;
  agentId: string;
  primaryContactId: string;
  primaryContactNameSnapshot: string;
  counterpartyContactId?: string;
  value: number;
  targetCloseDate: string; // ISO string
  milestones: Milestone[];
  createdAt: string;
  updatedAt: string;
  lastActivityAt: string;
}

export interface ActivityLog {
  id?: string;
  dealId?: string; // Reference to parent deal
  text: string;
  authorId: string;
  createdAt: string;
}
