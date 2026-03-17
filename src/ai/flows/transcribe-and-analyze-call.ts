'use server';
/**
 * @fileOverview A Genkit flow for transcribing and analyzing call recordings.
 *
 * - transcribeAndAnalyzeCall - A function that handles the transcription and analysis process.
 * - TranscribeAndAnalyzeCallInput - The input type for the transcribeAndAnalyzeCall function.
 * - TranscribeAndAnalyzeCallOutput - The return type for the transcribeAndAnalyzeCall function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// 1. Define Input Schema
const TranscribeAndAnalyzeCallInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio recording, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type TranscribeAndAnalyzeCallInput = z.infer<typeof TranscribeAndAnalyzeCallInputSchema>;

// 2. Define Output Schema
const TranscribeAndAnalyzeCallOutputSchema = z.object({
  transcript: z.string().describe('The full transcription of the audio recording.'),
  summary: z.string().describe('A concise summary of the call content.'),
  keyInsights: z.array(z.string()).describe('A list of key insights or important points from the call.'),
});
export type TranscribeAndAnalyzeCallOutput = z.infer<typeof TranscribeAndAnalyzeCallOutputSchema>;

export async function transcribeAndAnalyzeCall(input: TranscribeAndAnalyzeCallInput): Promise<TranscribeAndAnalyzeCallOutput> {
  return transcribeAndAnalyzeCallFlow(input);
}

// 3. Define the Prompt
const transcribeAndAnalyzeCallPrompt = ai.definePrompt({
  name: 'transcribeAndAnalyzeCallPrompt',
  input: { schema: TranscribeAndAnalyzeCallInputSchema },
  output: { schema: TranscribeAndAnalyzeCallOutputSchema },
  model: 'googleai/gemini-1.5-flash-001', // Using a multimodal model that supports audio input
  prompt: `You are an expert call analyst. Your task is to accurately transcribe the provided audio, then extract key insights, and finally provide a concise summary.\n\nAudio: {{media url=audioDataUri}}\n\nInstructions:\n1. Transcribe the audio meticulously.\n2. Identify 3 to 5 critical key insights or main discussion points from the conversation.\n3. Write a summary of the entire call, covering all major topics discussed.\n4. Format your output strictly as a JSON object matching the following schema, including only the fields specified:\n{{{output.schema}}}`,
});

// 4. Define the Flow
const transcribeAndAnalyzeCallFlow = ai.defineFlow(
  {
    name: 'transcribeAndAnalyzeCallFlow',
    inputSchema: TranscribeAndAnalyzeCallInputSchema,
    outputSchema: TranscribeAndAnalyzeCallOutputSchema,
  },
  async (input) => {
    const { output } = await transcribeAndAnalyzeCallPrompt(input);
    if (!output) {
      throw new Error('Failed to generate transcription and analysis.');
    }
    return output;
  }
);
