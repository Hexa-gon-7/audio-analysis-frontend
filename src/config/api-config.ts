/**
 * Centralized API configuration.
 * Uses environment variables for flexibility during deployment.
 */
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'https://api.d360.ai/v1',
  TIMEOUT: 30000,
  ENDPOINTS: {
    DIALER: '/dialer',
    SENTIMENT: '/sentiment',
    TRANSCRIBE: '/transcribe',
    MESSAGES: '/messages',
    CALLS: '/calls'
  },
};
