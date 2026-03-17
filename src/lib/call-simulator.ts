import { doc, updateDoc, arrayUnion, serverTimestamp, Firestore } from 'firebase/firestore';

/**
 * Simulates a real-time call progression in Firestore.
 */
export async function simulateCallProgress(db: Firestore, callId: string) {
  const callRef = doc(db, 'calls', callId);

  const steps = [
    {
      delay: 2000,
      update: {
        status: 'answering',
        events: arrayUnion({
          type: 'answering',
          message: 'Agent is connecting to the lead...',
          timestamp: new Date().toISOString()
        })
      }
    },
    {
      delay: 3000,
      update: {
        status: 'navigating',
        events: arrayUnion({
          type: 'navigating',
          message: 'Lead answered. Navigating IVR menu.',
          timestamp: new Date().toISOString()
        }),
        transcript: arrayUnion({
          sender: 'agent',
          text: 'Hello, this is D360 Voice Assistant. Am I speaking with the lead?',
          timestamp: new Date().toISOString()
        })
      }
    },
    {
      delay: 4000,
      update: {
        status: 'active',
        events: arrayUnion({
          type: 'transcript',
          message: 'Voice session active.',
          timestamp: new Date().toISOString()
        }),
        transcript: arrayUnion({
          sender: 'user',
          text: 'Yes, this is they. How can I help you?',
          timestamp: new Date().toISOString()
        })
      }
    },
    {
      delay: 3000,
      update: {
        transcript: arrayUnion({
          sender: 'agent',
          text: 'I am calling to confirm your interest in our premium SaaS platform.',
          timestamp: new Date().toISOString()
        })
      }
    },
    {
      delay: 5000,
      update: {
        status: 'completed',
        events: arrayUnion({
          type: 'decision',
          message: 'Call concluded. Lead interested.',
          timestamp: new Date().toISOString()
        }),
        updated_at: serverTimestamp(),
        duration: 42
      }
    }
  ];

  for (const step of steps) {
    await new Promise(resolve => setTimeout(resolve, step.delay));
    updateDoc(callRef, step.update as any);
  }
}
