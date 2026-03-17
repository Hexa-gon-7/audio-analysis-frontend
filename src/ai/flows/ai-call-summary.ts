'use server';
/**
 * @fileOverview A Genkit flow for summarizing AI-powered call conversations.
 *
 * - aiCallSummary - A function that generates a concise summary of a conversation.
 * - AICallSummaryInput - The input type for the aiCallSummary function.
 * - AICallSummaryOutput - The return type for the aiCallSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICallSummaryInputSchema = z.object({
  transcript: z.string().describe('The full transcript of the conversation.'),
});
export type AICallSummaryInput = z.infer<typeof AICallSummaryInputSchema>;

const AICallSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the conversation.'),
});
export type AICallSummaryOutput = z.infer<typeof AICallSummaryOutputSchema>;

export async function aiCallSummary(
  input: AICallSummaryInput
): Promise<AICallSummaryOutput> {
  return aiCallSummaryFlow(input);
}

const aiCallSummaryPrompt = ai.definePrompt({
  name: 'aiCallSummaryPrompt',
  input: {schema: AICallSummaryInputSchema},
  output: {schema: AICallSummaryOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing a call transcript. Read the following conversation transcript and provide a concise, factual summary of the key points, decisions, and outcomes.

Conversation Transcript:
{{{transcript}}}`,
});

const aiCallSummaryFlow = ai.defineFlow(
  {
    name: 'aiCallSummaryFlow',
    inputSchema: AICallSummaryInputSchema,
    outputSchema: AICallSummaryOutputSchema,
  },
  async input => {
    const {output} = await aiCallSummaryPrompt(input);
    return output!;
  }
);
