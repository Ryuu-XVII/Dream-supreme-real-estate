import type { PipelineType } from "@/config/milestones";
import prop1 from "@/assets/prop-1.jpg";
import prop2 from "@/assets/prop-2.jpg";
import prop3 from "@/assets/prop-3.jpg";
import prop4 from "@/assets/prop-4.jpg";
import prop5 from "@/assets/prop-5.jpg";
import prop6 from "@/assets/prop-6.jpg";

export type PropertyStatus = "Available" | "Under Offer" | "Rented" | "Sold" | "Off Market";
export type ListingType = "Sale" | "Rental";

export interface Property {
  id: string;
  title: string;
  address: string;
  suburb: string;
  city: string;
  listingType: ListingType;
  status: PropertyStatus;
  price: number;
  beds: number;
  baths: number;
  sqm: number;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  featured: boolean;
}

export const PROPERTIES: Property[] = [
  {
    id: "sandton-skyline-penthouse",
    title: "Skyline Penthouse, Sandton Central",
    address: "12 Maude Street, Sandton Central",
    suburb: "Sandton Central",
    city: "Johannesburg",
    listingType: "Sale",
    status: "Available",
    price: 12500000,
    beds: 4,
    baths: 4,
    sqm: 420,
    image: prop1,
    gallery: [prop1, prop4, prop6],
    description:
      "A rare full-floor penthouse above Sandton Central with panoramic city views, private lift access and a wrap-around entertainment terrace. Finished with Italian joinery, gas fireplace and staff quarters.",
    amenities: [
      "Private lift access",
      "24/7 concierge & biometric security",
      "4 secure basement bays",
      "Rooftop pool & gym",
      "Backup power & water",
      "Fibre ready",
      "Gas fireplace",
      "Staff accommodation",
    ],
    featured: true,
  },
  {
    id: "camps-bay-ocean-villa",
    title: "Ocean Terrace Villa, Camps Bay",
    address: "8 Theresa Avenue, Camps Bay",
    suburb: "Camps Bay",
    city: "Cape Town",
    listingType: "Sale",
    status: "Under Offer",
    price: 24900000,
    beds: 5,
    baths: 5,
    sqm: 610,
    image: prop2,
    gallery: [prop2, prop4, prop3],
    description:
      "Architect-designed Atlantic Seaboard villa with uninterrupted ocean and mountain views, infinity pool and seamless indoor-outdoor living across three levels.",
    amenities: [
      "Infinity pool",
      "Sea & mountain views",
      "Home cinema",
      "Wine cellar",
      "Solar & inverter system",
      "Double garage",
      "Underfloor heating",
      "Landscaped garden",
    ],
    featured: true,
  },
  {
    id: "ballito-beach-house",
    title: "Palm Grove Beach House, Ballito",
    address: "22 Compensation Beach Road, Ballito",
    suburb: "Ballito",
    city: "KwaZulu-Natal",
    listingType: "Sale",
    status: "Available",
    price: 8750000,
    beds: 4,
    baths: 3,
    sqm: 380,
    image: prop3,
    gallery: [prop3, prop4, prop2],
    description:
      "Steps from the beach in a secure Ballito estate. Open-plan living opens onto a sun-drenched pool deck framed by mature palms.",
    amenities: [
      "Beach access",
      "Swimming pool",
      "Estate security",
      "Braai patio",
      "Borehole",
      "Pet friendly",
      "Air conditioning",
      "Guest cottage",
    ],
    featured: true,
  },
  {
    id: "morningside-family-home",
    title: "Garden Family Home, Morningside",
    address: "45 Rivonia Road, Morningside",
    suburb: "Morningside",
    city: "Johannesburg",
    listingType: "Sale",
    status: "Available",
    price: 6450000,
    beds: 4,
    baths: 3,
    sqm: 340,
    image: prop4,
    gallery: [prop4, prop5, prop1],
    description:
      "Warm north-facing family home with vaulted ceilings, a study and a private garden in a sought-after Morningside pocket.",
    amenities: [
      "North facing",
      "Study",
      "Fireplace",
      "Double garage",
      "Electric fence",
      "Irrigation system",
      "Solar geyser",
      "Play area",
    ],
    featured: false,
  },
  {
    id: "bryanston-townhouse-rental",
    title: "Modern Townhouse, Bryanston",
    address: "9 Ballyclare Drive, Bryanston",
    suburb: "Bryanston",
    city: "Johannesburg",
    listingType: "Rental",
    status: "Rented",
    price: 24500,
    beds: 3,
    baths: 2,
    sqm: 195,
    image: prop5,
    gallery: [prop5, prop4],
    description:
      "Low-maintenance duplex in a boutique complex with communal gardens, ideal for professionals working in Sandton.",
    amenities: [
      "Complex security",
      "Communal garden",
      "Two carports",
      "Fibre included",
      "Pet friendly",
      "Prepaid electricity",
    ],
    featured: false,
  },
  {
    id: "de-waterkant-loft",
    title: "City Loft, De Waterkant",
    address: "31 Napier Street, De Waterkant",
    suburb: "De Waterkant",
    city: "Cape Town",
    listingType: "Rental",
    status: "Available",
    price: 32000,
    beds: 2,
    baths: 2,
    sqm: 128,
    image: prop6,
    gallery: [prop6, prop4],
    description:
      "Double-volume loft in the heart of De Waterkant with exposed brick, Table Mountain glimpses and secure parking.",
    amenities: [
      "Furnished option",
      "Secure parking",
      "Rooftop deck",
      "Walk to V&A Waterfront",
      "Air conditioning",
      "Backup power",
    ],
    featured: true,
  },
];

export type ContactType = "Buyer" | "Tenant" | "Landlord" | "Seller";

export interface Contact {
  id: string;
  name: string;
  type: ContactType;
  email: string;
  phone: string;
  notes: string;
}

export const CONTACTS: Contact[] = [
  {
    id: "c1",
    name: "Thabo Mokoena",
    type: "Buyer",
    email: "thabo.mokoena@gmail.com",
    phone: "+27 82 445 1123",
    notes: "Cash buyer relocating from Pretoria. Budget up to R13m, wants Sandton penthouse stock.",
  },
  {
    id: "c2",
    name: "Lerato Nkosi",
    type: "Tenant",
    email: "lerato.nkosi@outlook.com",
    phone: "+27 71 902 7788",
    notes: "Needs 12-month lease from 1 September. Pre-approved affordability of R35k p/m.",
  },
  {
    id: "c3",
    name: "Pieter van Zyl",
    type: "Seller",
    email: "pvanzyl@mweb.co.za",
    phone: "+27 83 220 6641",
    notes: "Emigrating to Perth. Sole mandate on Camps Bay villa, price sensitive above R24m.",
  },
  {
    id: "c4",
    name: "Aisha Patel",
    type: "Landlord",
    email: "aisha@patelholdings.co.za",
    phone: "+27 84 116 3390",
    notes: "Owns three Bryanston units. Prefers corporate tenants, wants monthly rental statements.",
  },
  {
    id: "c5",
    name: "Sipho Dlamini",
    type: "Buyer",
    email: "sipho.dlamini@dlaminigroup.co.za",
    phone: "+27 76 554 2001",
    notes: "First-time coastal buyer. Bond application with FNB in progress for Ballito property.",
  },
];

export interface ActivityEntry {
  id: string;
  at: string;
  author: string;
  note: string;
}

export interface Deal {
  id: string;
  pipeline: PipelineType;
  stage: string;
  propertyAddress: string;
  clientName: string;
  value: number;
  targetClose: string;
  lastActivity: string;
  completedMilestones: string[];
  documents: string[];
  activity: ActivityEntry[];
}

const iso = (daysAgo: number) => new Date(Date.now() - daysAgo * 86_400_000).toISOString();
const future = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString();

export const DEALS: Deal[] = [
  {
    id: "d1",
    pipeline: "Sale",
    stage: "Offer Made",
    propertyAddress: "12 Maude Street, Sandton Central",
    clientName: "Thabo Mokoena",
    value: 12500000,
    targetClose: future(45),
    lastActivity: iso(2),
    completedMilestones: ["Lead", "Viewing Scheduled"],
    documents: ["FICA Documents"],
    activity: [
      { id: "a1", at: iso(2), author: "Jane Agent", note: "Offer of R12.1m submitted to seller attorney." },
      { id: "a2", at: iso(6), author: "Jane Agent", note: "Second viewing with buyer's interior designer." },
    ],
  },
  {
    id: "d2",
    pipeline: "Sale",
    stage: "Due Diligence",
    propertyAddress: "8 Theresa Avenue, Camps Bay",
    clientName: "Pieter van Zyl",
    value: 24900000,
    targetClose: future(70),
    lastActivity: iso(19),
    completedMilestones: ["Lead", "Viewing Scheduled", "Offer Made", "Offer Accepted"],
    documents: ["FICA Documents", "Offer to Purchase"],
    activity: [
      { id: "a3", at: iso(19), author: "Jane Agent", note: "Awaiting municipal rates clearance figures." },
    ],
  },
  {
    id: "d3",
    pipeline: "Sale",
    stage: "Financing Approved",
    propertyAddress: "22 Compensation Beach Road, Ballito",
    clientName: "Sipho Dlamini",
    value: 8750000,
    targetClose: future(30),
    lastActivity: iso(1),
    completedMilestones: [
      "Lead",
      "Viewing Scheduled",
      "Offer Made",
      "Offer Accepted",
      "Due Diligence",
    ],
    documents: ["FICA Documents", "Offer to Purchase", "Bond Approval Letter"],
    activity: [
      { id: "a4", at: iso(1), author: "Jane Agent", note: "FNB bond approved at 100% — 10.75% linked rate." },
    ],
  },
  {
    id: "d4",
    pipeline: "Sale",
    stage: "Lead",
    propertyAddress: "45 Rivonia Road, Morningside",
    clientName: "Naledi Sithole",
    value: 6450000,
    targetClose: future(90),
    lastActivity: iso(4),
    completedMilestones: [],
    documents: [],
    activity: [{ id: "a5", at: iso(4), author: "Jane Agent", note: "Enquiry from Property24 portal." }],
  },
  {
    id: "d5",
    pipeline: "Rental",
    stage: "Application Submitted",
    propertyAddress: "31 Napier Street, De Waterkant",
    clientName: "Lerato Nkosi",
    value: 32000,
    targetClose: future(14),
    lastActivity: iso(3),
    completedMilestones: ["Lead", "Viewing Scheduled"],
    documents: ["ID Copy", "Proof of Income"],
    activity: [
      { id: "a6", at: iso(3), author: "Jane Agent", note: "TPN credit check submitted, awaiting score." },
    ],
  },
  {
    id: "d6",
    pipeline: "Rental",
    stage: "Lease Signed",
    propertyAddress: "9 Ballyclare Drive, Bryanston",
    clientName: "Aisha Patel",
    value: 24500,
    targetClose: future(7),
    lastActivity: iso(21),
    completedMilestones: [
      "Lead",
      "Viewing Scheduled",
      "Application Submitted",
      "Application Approved",
      "Lease Agreed",
    ],
    documents: ["ID Copy", "Proof of Income", "Credit Check", "Lease Agreement"],
    activity: [
      { id: "a7", at: iso(21), author: "Jane Agent", note: "Lease signed by both parties, deposit invoice sent." },
    ],
  },
  {
    id: "d7",
    pipeline: "Rental",
    stage: "Viewing Scheduled",
    propertyAddress: "14 Kloof Road, Sea Point",
    clientName: "Michael Botha",
    value: 28500,
    targetClose: future(21),
    lastActivity: iso(5),
    completedMilestones: ["Lead"],
    documents: [],
    activity: [{ id: "a8", at: iso(5), author: "Jane Agent", note: "Viewing booked Saturday 10:00." }],
  },
  {
    id: "d8",
    pipeline: "Handover",
    stage: "Keys Handed Over",
    propertyAddress: "9 Ballyclare Drive, Bryanston",
    clientName: "Lerato Nkosi",
    value: 24500,
    targetClose: future(3),
    lastActivity: iso(2),
    completedMilestones: ["Inspection Done"],
    documents: ["Snag List"],
    activity: [
      { id: "a9", at: iso(2), author: "Jane Agent", note: "Two sets of keys and remote handed to tenant." },
    ],
  },
];
