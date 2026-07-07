const { initializeApp, applicationDefault } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { FieldValue } = require('firebase-admin/firestore');

initializeApp({
  credential: applicationDefault(),
  projectId: 'dynamic-tutorial-website',
});

const db = getFirestore();

const adminEmails = [
  {
    email: 'pathikritsan80@gmail.com',
    displayName: 'Pathikrit Sanyal'
  },
  {
    email: 'paramitacoursera123@gmail.com',
    displayName: 'Paramita'
  }
];

async function addAdminUsers() {
  try {
    console.log('Adding admin users to Firestore...\n');

    for (const adminUser of adminEmails) {
      // Use email as a simplified UID for this manual setup
      const uid = adminUser.email.split('@')[0] + '_admin';

      const adminUserRef = db.collection('adminUsers').doc(uid);

      await adminUserRef.set({
        uid: uid,
        email: adminUser.email,
        displayName: adminUser.displayName,
        photoURL: null,
        role: 'admin',
        createdAt: new Date(),
        lastLogin: new Date()
      }, { merge: true });

      console.log(`✅ Added admin: ${adminUser.email}`);
    }

    console.log('\n✅ All admin users added successfully!');

  } catch (error) {
    console.error('Error adding admin users:', error);
  }
}

addAdminUsers();
