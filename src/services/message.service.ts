
/**
 * Service for handling SMS and Chat operations.
 * Placeholder for future API integration.
 */
export const MessageService = {
  /**
   * Sends an outbound SMS message.
   */
  async sendSms(payload: { phone: string; name: string; context?: string }) {
    console.log("Mock API Call: Sending SMS to", payload.phone);
    
    // Simulating a network request
    await new Promise(resolve => setTimeout(resolve, 800));

    return { 
      success: true, 
      messageId: "msg_" + Math.random().toString(36).substr(2, 9) 
    };
  }
};
