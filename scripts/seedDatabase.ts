import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// Initialize with default credentials (requires `firebase login`)
initializeApp({ projectId: 'dream-supreme-real-estate' });

const db = getFirestore();

async function seed() {
  const uid = process.argv[2];
  if (!uid) {
    console.error("Please provide your Firebase Auth UID as an argument!");
    console.error("Usage: npx tsx scripts/seedDatabase.ts <YOUR_UID>");
    process.exit(1);
  }

  console.log(`Seeding database for Agent UID: ${uid}...`);

  // 1. Users
  const agentId = uid;
  const adminId = "admin123";
  
  await db.collection('users').doc(adminId).set({
    name: "System Admin",
    email: "admin@dreamsupreme.co.za",
    role: "admin",
    createdAt: new Date().toISOString()
  });

  await db.collection('users').doc(agentId).set({
    name: "Jane Agent",
    email: "jane@dreamsupreme.co.za",
    role: "agent",
    createdAt: new Date().toISOString()
  });

  // 2. Contacts
  const contacts = [
    { id: "c1", name: "Thabo Mokoena", type: "buyer", email: "thabo@example.com", phone: "0820000001", notes: "Cash buyer", agentId },
    { id: "c2", name: "Lerato Nkosi", type: "tenant", email: "lerato@example.com", phone: "0820000002", notes: "Needs 12 months", agentId },
    { id: "c3", name: "Pieter van Zyl", type: "seller", email: "pieter@example.com", phone: "0820000003", notes: "Price sensitive", agentId },
    { id: "c4", name: "Aisha Patel", type: "landlord", email: "aisha@example.com", phone: "0820000004", notes: "Multiple units", agentId },
    { id: "c5", name: "Sipho Dlamini", type: "buyer", email: "sipho@example.com", phone: "0820000005", notes: "First time", agentId },
    { id: "c6", name: "Naledi Sithole", type: "tenant", email: "naledi@example.com", phone: "0820000006", notes: "Corporate", agentId }
  ];

  for (const c of contacts) {
    const { id, ...data } = c;
    await db.collection('contacts').doc(id).set({ ...data, createdAt: new Date().toISOString() });
  }

  // 3. Properties
  const properties = [
    { 
      id: "p1", title: "Modern Apartment", description: "A great apartment in Sandton.", type: "apartment", listingType: "sale", status: "available",
      location: { province: "Gauteng", city: "Johannesburg", suburb: "Sandton Central", streetAddress: "12 Maude Street", coordinates: { latitude: -26.107567, longitude: 28.056702 } },
      bedrooms: 4, bathrooms: 4, garages: 2, coveredParking: 0, openParking: 0, sizeSqm: 420,
      listingPrice: 12500000, financials: { ratesAndTaxes: 2000, levies: 3000 },
      features: { interior: ["Air Conditioning"], exterior: ["Pool"], security: ["24/7 Security"], ecoAndUtility: [], petPolicy: "Subject to Approval" },
      media: { photoUrls: [] }, agentId 
    },
    { 
      id: "p2", title: "Luxury Villa", description: "Stunning views.", type: "house", listingType: "sale", status: "under_offer",
      location: { province: "Western Cape", city: "Cape Town", suburb: "Camps Bay", streetAddress: "8 Theresa Avenue" },
      bedrooms: 5, bathrooms: 5, garages: 3, coveredParking: 0, openParking: 2, sizeSqm: 610, erfSizeSqm: 1100,
      listingPrice: 24900000, financials: { ratesAndTaxes: 4500 },
      features: { interior: ["Fireplace"], exterior: ["Pool", "Ocean View", "Garden"], security: ["Alarm", "CCTV"], ecoAndUtility: ["Solar"], petPolicy: "Yes" },
      media: { photoUrls: [] }, agentId 
    },
    { 
      id: "p3", title: "Beach House", description: "Right on the beach.", type: "house", listingType: "sale", status: "sold",
      location: { province: "KwaZulu-Natal", city: "Durban", suburb: "Ballito", streetAddress: "22 Compensation Beach Road" },
      bedrooms: 4, bathrooms: 3, garages: 2, coveredParking: 2, openParking: 0, sizeSqm: 380,
      listingPrice: 8750000, financials: { ratesAndTaxes: 3200 },
      features: { interior: [], exterior: ["Beach Access"], security: ["Beams"], ecoAndUtility: [], petPolicy: "Yes" },
      media: { photoUrls: [] }, agentId 
    },
    { 
      id: "p4", title: "Family Home", description: "Great for families.", type: "house", listingType: "sale", status: "available",
      location: { province: "Gauteng", city: "Johannesburg", suburb: "Morningside", streetAddress: "45 Rivonia Road" },
      bedrooms: 4, bathrooms: 3, garages: 2, coveredParking: 0, openParking: 0, sizeSqm: 340, erfSizeSqm: 800,
      listingPrice: 6450000, financials: { ratesAndTaxes: 2100 },
      features: { interior: [], exterior: ["Garden"], security: ["Electric Fence"], ecoAndUtility: [], petPolicy: "Yes" },
      media: { photoUrls: [] }, agentId 
    },
    { 
      id: "p5", title: "Cozy Flat", description: "Perfect for young professionals.", type: "apartment", listingType: "rental", status: "rented",
      location: { province: "Gauteng", city: "Johannesburg", suburb: "Bryanston", streetAddress: "9 Ballyclare Drive" },
      bedrooms: 3, bathrooms: 2, garages: 1, coveredParking: 1, openParking: 0, sizeSqm: 195,
      rentAmount: 24500, financials: { depositAmount: 49000 },
      features: { interior: [], exterior: ["Gym", "Pool"], security: ["Access Control"], ecoAndUtility: [], petPolicy: "No" },
      media: { photoUrls: [] }, agentId 
    }
  ];

  for (const p of properties) {
    const { id, ...data } = p;
    await db.collection('properties').doc(id).set({ ...data, photoUrls: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }

  // 4. Deals
  const deals = [
    {
      id: "d1", dealType: "sale", stage: "offer_made", status: "active", propertyId: "p1", propertyAddressSnapshot: properties[0].location.streetAddress,
      agentId, primaryContactId: "c1", primaryContactNameSnapshot: "Thabo Mokoena", value: 12500000,
      targetCloseDate: new Date(Date.now() + 45 * 86400000).toISOString(),
      milestones: [
        { key: "lead", completedAt: new Date().toISOString(), completedBy: agentId },
        { key: "viewing_scheduled", completedAt: new Date().toISOString(), completedBy: agentId },
        { key: "offer_made", completedAt: null, completedBy: null },
      ]
    },
    {
      id: "d2", dealType: "rental", stage: "application_submitted", status: "active", propertyId: "p5", propertyAddressSnapshot: properties[4].location.streetAddress,
      agentId, primaryContactId: "c2", primaryContactNameSnapshot: "Lerato Nkosi", value: 24500,
      targetCloseDate: new Date(Date.now() + 14 * 86400000).toISOString(),
      milestones: [
        { key: "lead", completedAt: new Date().toISOString(), completedBy: agentId },
        { key: "viewing_scheduled", completedAt: new Date().toISOString(), completedBy: agentId },
        { key: "application_submitted", completedAt: null, completedBy: null },
      ]
    }
  ];

  for (const d of deals) {
    const { id, ...data } = d;
    await db.collection('deals').doc(id).set({ ...data, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), lastActivityAt: new Date().toISOString() });
    
    // Add activity log
    await db.collection(`deals/${id}/activityLog`).add({
      text: "Deal created",
      authorId: agentId,
      createdAt: new Date().toISOString()
    });
  }

  console.log("Database seeded successfully.");
}

seed().catch(console.error);
