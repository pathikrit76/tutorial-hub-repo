const { initializeApp, applicationDefault } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

initializeApp({
  credential: applicationDefault(),
  projectId: 'dynamic-tutorial-website',
});

const db = getFirestore();

async function checkAdminUsers() {
  try {
    console.log('Fetching admin users from Firestore...\n');

    const adminUsersRef = db.collection('adminUsers');
    const snapshot = await adminUsersRef.get();

    if (snapshot.empty) {
      console.log('❌ No admin users found in the adminUsers collection!');
      return;
    }

    console.log(`✅ Found ${snapshot.size} admin user(s):\n`);

    snapshot.forEach(doc => {
      const userData = doc.data();
      console.log(`📧 Email: ${userData.email}`);
      console.log(`   Display Name: ${userData.displayName || 'Not set'}`);
      console.log(`   UID: ${userData.uid}`);
      console.log(`   Role: ${userData.role || 'Not set'}`);
      console.log(`   Created At: ${userData.createdAt?.toDate() || 'Not set'}`);
      console.log(`   Last Login: ${userData.lastLogin?.toDate() || 'Not set'}`);
      console.log('---');
    });

    // Check specifically for the hardcoded emails
    const targetEmails = [
      'pathikritsan80@gmail.com',
      'paramitacoursera123@gmail.com'
    ];

    console.log('\nChecking for hardcoded admin emails:');
    for (const email of targetEmails) {
      const query = adminUsersRef.where('email', '==', email);
      const querySnapshot = await query.get();
      if (querySnapshot.empty) {
        console.log(`❌ ${email} - NOT FOUND`);
      } else {
        console.log(`✅ ${email} - FOUND`);
      }
    }

  } catch (error) {
    console.error('Error checking admin users:', error);
  }
}

checkAdminUsers();
