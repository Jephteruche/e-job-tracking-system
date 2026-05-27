import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from './firebase';

/**
 * Register a new user and create their Firestore profile
 */
export const signUp = async ({ email, password, fullName, role }) => {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const user = credential.user;

  // Update Firebase display name
  await updateProfile(user, { displayName: fullName });

  // Create Firestore profile document
  const profileData = {
    uid: user.uid,
    email,
    fullName,
    role, // 'student' | 'recruiter' | 'admin'
    createdAt: serverTimestamp(),
    skills: [],
    experience: '',
    bio: '',
    location: '',
    avatarUrl: '',
    cvUrl: '',
    cvText: '',
    // Student-specific
    applications: [],
    savedJobs: [],
    // Recruiter-specific
    company: '',
    postedJobs: [],
    aiEnabled: true,
    status: 'active',
  };

  await setDoc(doc(db, 'users', user.uid), profileData);
  return { user, profile: profileData };
};

/**
 * Sign in an existing user and return their Firestore profile
 */
export const signIn = async ({ email, password }) => {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const user = credential.user;
  const profile = await getUserProfile(user.uid);
  return { user, profile };
};

/**
 * Sign out the current user
 */
export const signOut = async () => {
  await firebaseSignOut(auth);
};

/**
 * Get a user's Firestore profile by UID
 */
export const getUserProfile = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

/**
 * Update fields in a user's Firestore profile
 */
export const updateUserProfile = async (uid, data) => {
  await updateDoc(doc(db, 'users', uid), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

/**
 * Subscribe to auth state changes (returns unsubscribe fn)
 */
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) {
      const profile = await getUserProfile(firebaseUser.uid);
      callback({ user: firebaseUser, profile });
    } else {
      callback(null);
    }
  });
};
