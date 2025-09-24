'use server';

/**
 * @fileOverview A flow to suggest related questions based on a user's input question.
 *
 * - suggestRelatedQuestions - A function that suggests related questions.
 * - SuggestRelatedQuestionsInput - The input type for the suggestRelatedQuestions function.
 * - SuggestRelatedQuestionsOutput - The return type for the suggestRelatedQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedQuestionsInputSchema = z.object({
  question: z.string().describe('The question the user asked.'),
  context: z.string().optional().describe('Context about the user, modality and cycle.'),
  existingQuestions: z.array(z.string()).optional().describe('List of existing questions already in the FAQ.'),
});
export type SuggestRelatedQuestionsInput = z.infer<
  typeof SuggestRelatedQuestionsInputSchema
>;

const SuggestRelatedQuestionsOutputSchema = z.object({
  relatedQuestions: z
    .array(z.string())
    .describe('An array of related questions that the user might find helpful.'),
});
export type SuggestRelatedQuestionsOutput = z.infer<
  typeof SuggestRelatedQuestionsOutputSchema
>;

export async function suggestRelatedQuestions(
  input: SuggestRelatedQuestionsInput
): Promise<SuggestRelatedQuestionsOutput> {
  return suggestRelatedQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedQuestionsPrompt',
  input: {schema: SuggestRelatedQuestionsInputSchema},
  output: {schema: SuggestRelatedQuestionsOutputSchema},
  prompt: `You are an assistant helping to generate related questions for a chatbot FAQ.

  The user has asked the following question: {{{question}}}

  {% if context %}The user is in this context: {{{context}}}.{% endif %}

  {% if existingQuestions.length > 0 %}Here are some existing questions in the FAQ:
  {{#each existingQuestions}}- {{{this}}}
  {{/each}}{% endif %}

  Suggest a few related questions that the user might also find helpful.  Return them as a JSON array of strings.
  Make sure the related questions are relevant to the original question and context.  Do not return the original question.
  The questions should be clear, concise, and easy to understand.
  Try to anticipate what the user might want to know next.
`,
});

const suggestRelatedQuestionsFlow = ai.defineFlow(
  {
    name: 'suggestRelatedQuestionsFlow',
    inputSchema: SuggestRelatedQuestionsInputSchema,
    outputSchema: SuggestRelatedQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
