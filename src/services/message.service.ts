import { collection, addDoc, Firestore } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Service for handling SMS and Chat operations in Firestore.
 */
export const MessageService = {
  /**
   * Sends an outbound SMS message by saving it to Firestore.
   */
  async sendSms(db: Firestore, payload: { phone: string; name: string; context?: string }) {
    const messageData = {
      phone_number: payload.phone,
      lead_name: payload.name,
      message: payload.context || 'Conversation initiated',
      sender: 'agent',
      created_at: new Date().toISOString()
    };

    try {
      const docRef = await addDoc(collection(db, 'messages'), messageData);
      return { success: true, messageId: docRef.id };
    } catch (error: any) {
      const permissionError = new FirestorePermissionError({
        path: 'messages',
        operation: 'create',
        requestResourceData: messageData,
      });
      errorEmitter.emit('permission-error', permissionError);
      throw error;
    }
  }
};
