import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { appleProvider, clientAuth } from "./client";

export async function loginWithEmail(email: string, pass: string) {
  return await signInWithEmailAndPassword(clientAuth, email, pass);
}

export async function registerWithEmail(
  email: string,
  pass: string,
  name: string,
) {
  const userCredential = await createUserWithEmailAndPassword(
    clientAuth,
    email,
    pass,
  );
  if (userCredential.user) {
    await updateProfile(userCredential.user, { displayName: name });
  }
  return userCredential;
}

export async function loginWithGoogle() {
  const provider = new GoogleAuthProvider();
  return await signInWithPopup(clientAuth, provider);
}

export async function sendResetPasswordLink(email: string) {
  return await sendPasswordResetEmail(clientAuth, email);
}

export async function logoutUser() {
  return await signOut(clientAuth);
}

// Login con Apple
export const loginWithApple = async () => {
  try {
    const result = await signInWithPopup(clientAuth, appleProvider);
    return result.user;
  } catch (error) {
    console.error("Error al autenticar con Apple:", error);
    throw error;
  }
};
