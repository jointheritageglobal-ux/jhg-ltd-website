import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCwz9m09J3QHm-VdWNDfI0GCmoHI32EdWI",
  authDomain: "joint-heritage-global-ltd.firebaseapp.com",
  projectId: "joint-heritage-global-ltd",
  storageBucket: "joint-heritage-global-ltd.firebasestorage.app",
  messagingSenderId: "703212328099",
  appId: "1:703212328099:web:530497b20c67c454255b16",
  measurementId: "G-CZGBBCFNPR"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export const BOOTSTRAPPED_ADMIN_EMAIL = 'jointheritageglobal@gmail.com';

export async function signInWithGooglePopup() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutUser() {
  return signOut(auth);
}