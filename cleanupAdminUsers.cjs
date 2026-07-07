const { initializeApp, applicationDefault } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

initializeApp({
  credential: applicationDefault(),
  projectId: 'dynamic-tutorial-website',
});

const db = getFirestore();

async function cleanupAdminUsers() {
  try {
    console.log('Cleaning up admin users with incorrect UIDs...\n');

    const adminUsersRef = db.collection('adminUsers');
    
    // Delete the manually created ones with wrong UIDs
    const wrongUIDs = [
      'pathikritsan80_admin',
      'paramitacoursera123_admin'
    ];

    for (const uid of wrongUIDs) {
      await adminUsersRef.doc(uid).delete();
      console.log(`❌ Deleted: ${uid}`);
    }

    console.log('\n✅ Cleanup complete! Admin users will be recreated with correct UIDs when they log in.');

  } catch (error) {
    console.error('Error cleaning up admin users:', error);
  }
}

cleanupAdminUsers();
