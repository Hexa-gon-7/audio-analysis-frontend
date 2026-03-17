import { config } from 'dotenv';
config();

import '@/ai/flows/ai-call-summary.ts';
import '@/ai/flows/transcribe-and-analyze-call.ts';
import '@/ai/flows/realtime-sentiment-analysis.ts';