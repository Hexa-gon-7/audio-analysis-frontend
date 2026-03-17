import { API_CONFIG } from '@/config/api-config';

/**
 * Service for handling all call-related operations.
 * Structured to be easily connected to a REST API or Firebase.
 */
export const CallService = {
  /**
   * Initiates a new AI-powered call session.
   * Currently returns dummy data for the frontend-only state.
   */
  async initiateCall(payload: { name: string; phone: string }) {
    console.log('[CallService] Initiating call:', payload);
    
    // TODO: Replace with real API call
    // const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CALLS}/initiate`, { ... });
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          callId: `call_${Date.now()}`,
          timestamp: new Date().toISOString()
        });
      }, 800);
    });
  },

  /**
   * Fetches mock events for the live activity feed.
   */
  getMockEvents() {
    return [
      { type: 'initiated', message: 'Bridge established via Bond Street gateway', timestamp: new Date().toISOString() },
      { type: 'answering', message: 'Lead line ringing (+1 256...)', timestamp: new Date(Date.now() + 2000).toISOString() },
      { type: 'navigating', message: 'Lead answered. Navigating IVR menu.', timestamp: new Date(Date.now() + 4000).toISOString() },
      { type: 'TRANSCRIPT', message: 'Hello? This is John Doe.', timestamp: new Date(Date.now() + 6000).toISOString(), sender: 'user' },
      { type: 'decision', message: 'WAIT — User speaking, agent on standby.', timestamp: new Date(Date.now() + 8000).toISOString() }
    ];
  }
};
