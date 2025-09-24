'use server';
/**
 * @fileOverview An AI agent that answers user queries about the school based on a knowledge base.
 *
 * - answerUserQuery - A function that handles the user query and retrieves a relevant answer.
 * - AnswerUserQueryInput - The input type for the answerUserQuery function.
 * - AnswerUserQueryOutput - The return type for the answerUserQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerUserQueryInputSchema = z.object({
  modality: z.enum(['Secundaria', 'Técnica']).describe('The modality of the school (Secundaria or Técnica).'),
  ciclo: z.enum(['Básico', 'Superior']).describe('The cycle of the school (Básico or Superior).'),
  query: z.string().describe('The user query about the school.'),
});
export type AnswerUserQueryInput = z.infer<typeof AnswerUserQueryInputSchema>;

const AnswerUserQueryOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type AnswerUserQueryOutput = z.infer<typeof AnswerUserQueryOutputSchema>;

export async function answerUserQuery(input: AnswerUserQueryInput): Promise<AnswerUserQueryOutput> {
  return answerUserQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerUserQueryPrompt',
  input: {schema: AnswerUserQueryInputSchema},
  output: {schema: AnswerUserQueryOutputSchema},
  prompt: `You are a chatbot for a school. You will answer questions based on the modality and ciclo provided.

Modality: {{{modality}}}
Ciclo: {{{ciclo}}}

Question: {{{query}}}

Answer:`,
});

const answerUserQueryFlow = ai.defineFlow(
  {
    name: 'answerUserQueryFlow',
    inputSchema: AnswerUserQueryInputSchema,
    outputSchema: AnswerUserQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
