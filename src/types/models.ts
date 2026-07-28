export type Role = "user" | "agent" | "admin";
export type PropertyType = "apartment" | "house" | "townhouse" | "land" | "farm" | "commercial";
export type PropertyStatus = "available" | "under_offer" | "rented" | "sold" | "off_market";
export type ContactType = "buyer" | "tenant" | "landlord" | "seller";
export type DealType = "sale" | "rental" | "handover";
export type DealStatus = "active" | "stalled" | "closed_won" | "closed_lost";
export type ListingType = "sale" | "rental";
export type PetPolicy = "Yes" | "No" | "Subject to Approval";

export interface SavedSearch {
  id?: string;
  userId: string;
  name: string;
  criteria: {
    listingType?: ListingType;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
    suburbs?: string[];
  };
  emailAlerts: boolean;
  createdAt: string;
}

export interface UserProfile {
  id?: string;
  name: string;
  surname?: string;
  email: string;
  phone?: string;
  photoURL?: string;
  role: Role;
  savedProperties?: string[]; // Array of property IDs
  createdAt: string; // ISO string
}

export interface PropertyFeatures {
  interior: string[];
  kitchen: string[];
  exterior: string[];
  outdoor: string[];
  security: string[];
  ecoAndUtility: string[];
  parking: string[];
  other: string[];
  petPolicy: PetPolicy;
}

export interface SchoolRating {
  name: string;
  distance: string;
  rating?: string;
}

export interface LocationHierarchy {
  province: string;
  city: string;
  suburb: string;
  streetAddress: string;
  unitOrComplexName?: string;
  estateName?: string;
  estateFeatures?: string[];
  nearbyLandmarks?: string[];
  schoolRatings?: SchoolRating[];
  crimeAndNeighborhoodInsights?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface PropertyFinancials {
  depositAmount?: number;
  ratesAndTaxes?: number;
  levies?: number;
  bodyCorporateLevy?: number;
}

export interface PropertyMedia {
  thumbnailUrl?: string;
  photoUrls: string[];
  matterportUrl?: string;
  youtubeUrl?: string;
  floorPlanUrl?: string;
  virtualTourUrl?: string;
}

export interface Property {
  id?: string;
  referenceNumber?: string;
  title: string;
  description: string;
  
  // Enums
  type: PropertyType;
  listingType: ListingType;
  status: PropertyStatus;
  onShow?: boolean;
  badges?: string[];

  // Nested Structures
  location: LocationHierarchy;
  financials: PropertyFinancials;
  features: PropertyFeatures;
  media: PropertyMedia;

  // Insights
  energyEfficiencyRating?: string;
  availableFrom?: string; // ISO String

  // Core Metrics
  bedrooms: number;
  bathrooms: number;
  garages: number;
  coveredParking: number;
  openParking: number;
  sizeSqm?: number;
  erfSizeSqm?: number;

  // Pricing & Contact
  listingPrice?: number;
  rentAmount?: number;
  ownerContactId?: string;
  agentId: string;
  virtualPhoneProxy?: string;

  // Legacy string equivalents (Optional - kept if they are still used loosely)
  address?: string;
  suburb?: string;
  city?: string;
  amenities?: string[];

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
