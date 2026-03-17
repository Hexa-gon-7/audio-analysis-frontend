import { collection, addDoc, serverTimestamp, Firestore } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Service for handling all call-related operations in Firestore.
 */
export const CallService = {
  /**
   * Initiates a new AI-powered call session in Firestore.
   */
  async initiateCall(db: Firestore, payload: { name: string; phone: string }) {
    const callData = {
      phone_number: payload.phone,
      lead_name: payload.name,
      status: 'initiated',
      created_at: new Date().toISOString(),
      updated_at: serverTimestamp(),
      events: [
        {
          type: 'initiated',
          message: 'Bridge established via Bond Street gateway',
          timestamp: new Date().toISOString()
        }
      ],
      transcript: []
    };

    try {
      const docRef = await addDoc(collection(db, 'calls'), callData);
      return { success: true, callId: docRef.id };
    } catch (error: any) {
      const permissionError = new FirestorePermissionError({
        path: 'calls',
        operation: 'create',
        requestResourceData: callData,
      });
      errorEmitter.emit('permission-error', permissionError);
      throw error;
    }
  }
};
