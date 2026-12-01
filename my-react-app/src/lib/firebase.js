import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  connectAuthEmulator,
  getAdditionalUserInfo,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  setDoc,
  addDoc,
  serverTimestamp,
  connectFirestoreEmulator,
} from 'firebase/firestore';

const useEmulator = import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || (useEmulator ? 'demo-api-key' : ''),
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || (useEmulator ? '127.0.0.1' : ''),
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID || (useEmulator ? 'demo-sunya-corporate' : ''),
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const ENQUIRIES_COLLECTION =
  import.meta.env.VITE_FIREBASE_ENQUIRIES_COLLECTION || 'corporate_reset_enquiries';

export const USERS_COLLECTION =
  import.meta.env.VITE_FIREBASE_USERS_COLLECTION || 'corporate_reset_users';

export const isFirebaseConfigured = Boolean(
  useEmulator ||
    (firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId)
);

let authInstance = null;
let googleProvider = null;
let dbInstance = null;

if (isFirebaseConfigured) {
  const isNewApp = getApps().length === 0;
  const app = isNewApp ? initializeApp(firebaseConfig) : getApps()[0];
  authInstance = getAuth(app);
  dbInstance = getFirestore(app);

  if (useEmulator && !globalThis.__SUNYA_FIREBASE_EMULATOR_CONNECTED__) {
    connectAuthEmulator(authInstance, 'http://127.0.0.1:9099', {
      disableWarnings: true,
    });
    connectFirestoreEmulator(dbInstance, '127.0.0.1', 8080);
    globalThis.__SUNYA_FIREBASE_EMULATOR_CONNECTED__ = true;
  }

  googleProvider = new GoogleAuthProvider();
  googleProvider.addScope('email');
  googleProvider.addScope('profile');
  googleProvider.setCustomParameters({ prompt: 'select_account' });
}

export function subscribeToAuth(callback) {
  if (!authInstance) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(authInstance, callback);
}

export async function signInWithGoogle() {
  if (!authInstance || !googleProvider) {
    throw new Error(
      'Firebase configuration is missing. Add your VITE_FIREBASE_* values in my-react-app/.env.'
    );
  }
  const credential = await signInWithPopup(authInstance, googleProvider);
  const info = getAdditionalUserInfo(credential);
  const idToken = await credential.user.getIdToken();
  const isNewUser = Boolean(
    info?.isNewUser ||
      (credential.user?.metadata?.creationTime &&
        credential.user.metadata.creationTime ===
          credential.user?.metadata?.lastSignInTime)
  );
  return { user: credential.user, isNewUser, idToken };
}

export async function signOutUser() {
  if (!authInstance) return;
  return signOut(authInstance);
}

export async function getCorporateUserVerification(uid) {
  if (!dbInstance || !uid) {
    return { verified: false, permissionError: '' };
  }
  try {
    const snap = await getDoc(doc(dbInstance, USERS_COLLECTION, uid));
    if (!snap.exists()) {
      return { verified: false, permissionError: '' };
    }
    const data = snap.data();
    return {
      verified: Boolean(data?.emailVerified),
      data,
      permissionError: '',
    };
  } catch (err) {
    return {
      verified: false,
      permissionError: err?.code || err?.message || 'Firestore read failed',
    };
  }
}

export async function markCorporateUserVerified({
  uid,
  email,
  displayName,
  photoURL,
  welcomeEmailSent = true,
}) {
  if (!dbInstance || !uid) {
    throw new Error('Firebase is not configured.');
  }

  await setDoc(
    doc(dbInstance, USERS_COLLECTION, uid),
    {
      uid,
      email: String(email || '').trim().toLowerCase(),
      displayName: String(displayName || '').trim(),
      photoURL: String(photoURL || '').trim(),
      emailVerified: true,
      welcomeEmailSent: Boolean(welcomeEmailSent),
      source: 'corporate.sifworld.com',
      verifiedAt: serverTimestamp(),
    },
    { merge: true }
  );

  return { uid, collection: USERS_COLLECTION };
}

export async function saveCorporateEnquiry({
  company,
  name,
  email,
  teamSize,
  program,
  message,
}) {
  if (!dbInstance) {
    throw new Error('Firebase is not configured.');
  }

  const docRef = await addDoc(collection(dbInstance, ENQUIRIES_COLLECTION), {
    company: String(company || '').trim(),
    name: String(name || '').trim(),
    email: String(email || '').trim().toLowerCase(),
    emailVerified: true,
    teamSize: String(teamSize || '').trim(),
    program: String(program || '').trim(),
    message: String(message || '').trim(),
    source: 'corporate.sifworld.com',
    status: 'under_review',
    createdAt: serverTimestamp(),
  });

  return { id: docRef.id, collection: ENQUIRIES_COLLECTION };
}
