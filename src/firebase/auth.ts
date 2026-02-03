import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from './config';

export type UserProfile = {
    uid: string;
    email: string | null;
    name: string | null;
};

export async function signUp(email: string, password: string): Promise<User> {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  const name = email.split('@')[0];

  await updateProfile(user, { displayName: name });

  const userProfile: UserProfile = {
    uid: user.uid,
    email: user.email,
    name: name,
  };

  await setDoc(doc(db, 'users', user.uid), userProfile);
  
  return user;
}

export async function signIn(email: string, password: string): Promise<User> {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}

export async function signOut(): Promise<void> {
  return firebaseSignOut(auth);
}
