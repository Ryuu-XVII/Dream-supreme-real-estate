import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// Point to emulator or real DB
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
initializeApp({ projectId: 'demo-dream-supreme' });

const db = getFirestore();

async function refreshSnapshots() {
  console.log("Starting migration: 001_refresh_snapshots");

  const dealsSnapshot = await db.collection('deals').get();
  
  if (dealsSnapshot.empty) {
    console.log("No deals found to migrate.");
    return;
  }

  const batch = db.batch();
  let updateCount = 0;

  for (const doc of dealsSnapshot.docs) {
    const deal = doc.data();
    let needsUpdate = false;
    let updates: any = {};

    // 1. Fetch Property to refresh address snapshot
    if (deal.propertyId) {
      const propertySnap = await db.collection('properties').doc(deal.propertyId).get();
      if (propertySnap.exists) {
        const address = propertySnap.data()?.address;
        if (address && address !== deal.propertyAddressSnapshot) {
          updates.propertyAddressSnapshot = address;
          needsUpdate = true;
        }
      }
    }

    // 2. Fetch Contact to refresh name snapshot
    if (deal.primaryContactId) {
      const contactSnap = await db.collection('contacts').doc(deal.primaryContactId).get();
      if (contactSnap.exists) {
        const name = contactSnap.data()?.name;
        if (name && name !== deal.primaryContactNameSnapshot) {
          updates.primaryContactNameSnapshot = name;
          needsUpdate = true;
        }
      }
    }

    if (needsUpdate) {
      batch.update(doc.ref, updates);
      updateCount++;
    }
  }

  if (updateCount > 0) {
    console.log(`Committing ${updateCount} updates...`);
    await batch.commit();
    console.log("Migration complete.");
  } else {
    console.log("All snapshots are up to date. No updates performed.");
  }
}

refreshSnapshots().catch(console.error);
