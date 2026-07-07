// Script to recreate the 'tutorials' collection in Firestore with dummy data
// Usage: Run this script with Node.js after setting up Firebase Admin SDK credentials

const { initializeApp, applicationDefault } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const path = require('path');

// Initialize Firebase Admin SDK
// Make sure GOOGLE_APPLICATION_CREDENTIALS env var is set to your service account key
initializeApp({
  credential: applicationDefault(),
  projectId: 'dynamic-tutorial-website',
});

const db = getFirestore();

async function recreateTutorialsCollection() {
  // Dynamically import ES module
  const { default: sampleTutorials } = await import('./sample-data.js');
  
  const tutorialsRef = db.collection('tutorials');

  // Delete all existing documents in 'tutorials' collection
  const snapshot = await tutorialsRef.get();
  const batch = db.batch();
  snapshot.forEach(doc => {
    batch.delete(doc.ref);
  });
  await batch.commit();
  console.log('Deleted all existing tutorials.');

  // Add sample tutorials
  for (const tutorial of sampleTutorials) {
    // Convert JS Date to Firestore Timestamp if needed
    const data = { ...tutorial };
    if (data.createdAt instanceof Date) data.createdAt = FieldValue.serverTimestamp();
    if (data.updatedAt instanceof Date) data.updatedAt = FieldValue.serverTimestamp();
    await tutorialsRef.add(data);
    console.log('Added tutorial:', data.title);
  }
  console.log('Recreated tutorials collection with sample data.');
}

recreateTutorialsCollection().catch(err => {
  console.error('Error recreating tutorials collection:', err);
  process.exit(1);
});
