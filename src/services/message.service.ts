import { API_CONFIG } from '@/config/api-config';

/**
 * Service for handling SMS and Chat operations.
 */
export const MessageService = {
  /**
   * Sends an outbound SMS message.
   */
  async sendSms(payload: { phone: string; name: string; context?: string }) {
    console.log('[MessageService] Sending SMS:', payload);
    
    // TODO: Replace with real API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, messageId: `msg_${Date.now()}` });
      }, 1000);
    });
  },

  /**
   * Fetches the latest conversations.
   */
  async getConversations() {
    // TODO: Replace with real API call
    return [
      { phone_number: '+1 555 0102', lead_name: 'Sarah Connor', status: 'Active' },
      { phone_number: '+1 555 0987', lead_name: 'Marcus Wright', status: 'Pending' }
    ];
  }
};
