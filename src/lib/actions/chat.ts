'use server';

import {
  answerUserQuery,
  AnswerUserQueryInput,
} from '@/ai/flows/answer-user-queries-with-ai';
import { suggestRelatedQuestions } from '@/ai/flows/suggest-related-questions';

export type AIResponse = {
  answer: string;
  relatedQuestions: string[];
};

export async function getAIResponse(
  input: AnswerUserQueryInput
): Promise<AIResponse> {
  try {
    const [answerResult, relatedQuestionsResult] = await Promise.all([
      answerUserQuery(input),
      suggestRelatedQuestions({ question: input.query }),
    ]);

    return {
      answer: answerResult.answer,
      relatedQuestions: relatedQuestionsResult.relatedQuestions,
    };
  } catch (error) {
    console.error('Error getting AI response:', error);
    return {
      answer:
        'Lo siento, ha ocurrido un error al procesar tu pregunta. Por favor, intenta de nuevo más tarde.',
      relatedQuestions: [],
    };
  }
}
