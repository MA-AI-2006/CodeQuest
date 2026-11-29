import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore';
import type { PlayerProgress } from '../types/game';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDkOLYMRWfPzsQoSjQNdm9WKhN7byn2zoY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'my-projects-60959.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'my-projects-60959',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'my-projects-60959.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '668162934132',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:668162934132:web:883ee7fcbb7109dfb85821',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-L2Z9MQL51X',
};

export type OperationType = 'create' | 'update' | 'delete' | 'list' | 'get' | 'write';

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: Array<{ providerId?: string | null; email?: string | null }>;
  };
}

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}

function ensureFirebase(): { app: FirebaseApp; auth: Auth; db: Firestore } {
  if (!app) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  }
  return { app, auth: auth!, db: db! };
}

export async function testFirestoreConnection(): Promise<{ ok: boolean; reason?: string }> {
  try {
    const { db: firestore } = ensureFirebase();
    await getDocFromServer(doc(firestore, 'test', 'connection'));
    return { ok: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('client is offline') || msg.includes('Could not reach Cloud Firestore')) {
      return {
        ok: false,
        reason: 'Firestore appears offline or unreachable. Check your Firebase project setup.',
      };
    }
    // Permission denied on test/connection still confirms Firestore server responded
    return { ok: true };
  }
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = auth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: currentUser?.uid ?? null,
      email: currentUser?.email ?? null,
      emailVerified: currentUser?.emailVerified ?? null,
      isAnonymous: currentUser?.isAnonymous ?? null,
      tenantId: currentUser?.tenantId ?? null,
      providerInfo:
        currentUser?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) ?? [],
    },
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function formatFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';
  const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Double-check your credentials or reset your password.';
    case 'auth/email-already-in-use':
      return 'An adventurer account with this email already exists. Try signing in instead!';
    case 'auth/weak-password':
      return 'Please choose a stronger password (at least 6 characters).';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing. Please try again.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.';
    case 'auth/unauthorized-domain':
      return `Domain "${host}" is not authorized yet in Firebase Console. Add "${host}" under Authentication -> Settings -> Authorized domains.`;
    case 'auth/operation-not-allowed':
      return 'This sign-in provider is not enabled yet in Firebase Console (Authentication -> Sign-in method).';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    default:
      return error instanceof Error ? error.message : 'Authentication failed. Please try again.';
  }
}

export function subscribeToAuth(callback: (user: User | null) => void): () => void {
  const { auth: firebaseAuth } = ensureFirebase();
  return onAuthStateChanged(firebaseAuth, callback);
}

export async function signInWithEmail(
  email: string,
  password: string,
  rememberMe = true
): Promise<User> {
  const { auth: firebaseAuth } = ensureFirebase();
  await setPersistence(
    firebaseAuth,
    rememberMe ? browserLocalPersistence : browserSessionPersistence
  );
  const cred = await signInWithEmailAndPassword(firebaseAuth, email.trim(), password);
  return cred.user;
}

export async function signUpWithEmail(
  email: string,
  password: string,
  username: string
): Promise<User> {
  const { auth: firebaseAuth } = ensureFirebase();
  const cred = await createUserWithEmailAndPassword(firebaseAuth, email.trim(), password);
  if (username.trim()) {
    await updateProfile(cred.user, { displayName: username.trim().slice(0, 40) });
  }
  return cred.user;
}

export async function signInWithGoogle(): Promise<User> {
  const { auth: firebaseAuth } = ensureFirebase();
  const cred = await signInWithPopup(firebaseAuth, googleProvider);
  return cred.user;
}

export async function resetPassword(email: string): Promise<void> {
  const { auth: firebaseAuth } = ensureFirebase();
  await sendPasswordResetEmail(firebaseAuth, email.trim());
}

export async function signOutUser(): Promise<void> {
  const { auth: firebaseAuth } = ensureFirebase();
  await signOut(firebaseAuth);
}

export async function loadCloudProgress(uid: string): Promise<PlayerProgress | null> {
  const { db: firestore } = ensureFirebase();
  const docPath = `users/${uid}/saveData/progress`;
  try {
    const snap = await getDoc(doc(firestore, 'users', uid, 'saveData', 'progress'));
    if (!snap.exists()) return null;
    const data = snap.data() as { progressPayload?: PlayerProgress };
    return data.progressPayload ?? null;
  } catch (err: unknown) {
    handleFirestoreError(err, 'get', docPath);
  }
}

export async function saveCloudProgress(uid: string, progress: PlayerProgress): Promise<void> {
  const { db: firestore } = ensureFirebase();
  const docPath = `users/${uid}/saveData/progress`;
  try {
    await setDoc(doc(firestore, 'users', uid, 'saveData', 'progress'), {
      ownerUid: uid,
      username: (progress.username || 'Adventurer').slice(0, 40),
      activeLanguage: progress.activeLanguage,
      experienceLevel: progress.experienceLevel,
      xp: progress.xp,
      level: progress.level,
      coins: progress.coins,
      progressPayload: progress,
      updatedAt: serverTimestamp(),
    });
  } catch (err: unknown) {
    handleFirestoreError(err, 'write', docPath);
  }
}
