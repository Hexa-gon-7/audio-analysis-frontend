'use server';
/**
 * @fileOverview A Genkit flow for analyzing the sentiment of a given text, simulating real-time sentiment analysis from audio input.
 *
 * - analyzeSentiment - A function that handles the sentiment analysis process.
 * - SentimentAnalysisInput - The input type for the analyzeSentiment function.
 * - SentimentAnalysisOutput - The return type for the analyzeSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SentimentAnalysisInputSchema = z.object({
  text: z.string().describe('The transcribed text from an audio input.'),
});
export type SentimentAnalysisInput = z.infer<typeof SentimentAnalysisInputSchema>;

const SentimentAnalysisOutputSchema = z.object({
  sentiment: z
    .enum(['positive', 'negative', 'neutral', 'mixed'])
    .describe('The overall sentiment of the text.'),
  score: z
    .number()
    .min(-1)
    .max(1)
    .describe(
      'A numerical score representing the sentiment, where 1 is highly positive, -1 is highly negative, and 0 is neutral.'
    ),
  summary: z.string().describe('A brief summary explaining the sentiment analysis.'),
  keywords: z
    .array(z.string())
    .describe('Key words or phrases that influenced the sentiment analysis.'),
});
export type SentimentAnalysisOutput = z.infer<typeof SentimentAnalysisOutputSchema>;

export async function analyzeSentiment(
  input: SentimentAnalysisInput
): Promise<SentimentAnalysisOutput> {
  return realtimeSentimentAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sentimentAnalysisPrompt',
  input: {schema: SentimentAnalysisInputSchema},
  output: {schema: SentimentAnalysisOutputSchema},
  prompt: `You are an expert sentiment analysis AI.
Analyze the sentiment of the provided text and classify it as positive, negative, neutral, or mixed.
Provide a numerical score between -1 and 1, where 1 is highly positive, -1 is highly negative, and 0 is neutral.
Also, provide a brief summary of your analysis and list key words or phrases that contributed to the sentiment.

Text: {{{text}}}`,
});

const realtimeSentimentAnalysisFlow = ai.defineFlow(
  {
    name: 'realtimeSentimentAnalysisFlow',
    inputSchema: SentimentAnalysisInputSchema,
    outputSchema: SentimentAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
