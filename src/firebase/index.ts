'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { firebaseConfig } from './config';

/**
 * Initializes Firebase services if they haven't been initialized already.
 * Returns null values if the configuration is missing or invalid (e.g., in frontend-only mode).
 * This prevents the SDK from throwing 'invalid-api-key' errors during development.
 */
export function initializeFirebase(): {
  firebaseApp: FirebaseApp | null;
  firestore: Firestore | null;
  auth: Auth | null;
} {
  // Check if the API key is present and looks valid (not an empty string or placeholder)
  const isConfigValid = 
    firebaseConfig.apiKey && 
    firebaseConfig.apiKey.length > 0 && 
    firebaseConfig.apiKey !== 'undefined';

  if (!isConfigValid) {
    console.warn("Firebase: No valid API key found. Entering frontend-only mode.");
    return { firebaseApp: null, firestore: null, auth: null };
  }

  try {
    // Initialize or retrieve the existing app instance
    const firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    
    // Services are initialized only if the app exists
    const firestore = getFirestore(firebaseApp);
    const auth = getAuth(firebaseApp);

    return { firebaseApp, firestore, auth };
  } catch (error) {
    // Silently handle initialization errors to keep the UI running
    console.error("Firebase initialization failed:", error);
    return { firebaseApp: null, firestore: null, auth: null };
  }
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './auth/use-user';
export * from './utils';
