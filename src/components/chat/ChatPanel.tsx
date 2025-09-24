'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import type { ChatMessage } from '@/lib/types';
import { getAIResponse } from '@/lib/actions/chat';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import ChatMessageBubble from './ChatMessageBubble';
import type { AnswerUserQueryInput } from '@/ai/flows/answer-user-queries-with-ai';

const initialMessages: ChatMessage[] = [
  {
    id: 'init',
    role: 'assistant',
    content: (
      <span>
        ¡Hola! Soy EscuelaBot. Por favor, selecciona una modalidad y un ciclo
        para que pueda ayudarte mejor.
      </span>
    ),
  },
];

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [modality, setModality] = useState<
    'Secundaria' | 'Técnica' | undefined
  >();
  const [cycle, setCycle] = useState<'Básico' | 'Superior' | undefined>();
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || !modality || !cycle) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    startTransition(async () => {
      const loadingMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: <div className="flex items-center gap-2"><span>Pensando...</span> <Sparkles className="h-4 w-4 animate-pulse" /></div>,
      };
      setMessages((prev) => [...prev, loadingMessage]);

      const aiInput: AnswerUserQueryInput = {
        query: input,
        modality,
        ciclo: cycle,
      };

      const { answer, relatedQuestions } = await getAIResponse(aiInput);

      const aiMessageContent = (
        <div>
          <p>{answer}</p>
          {relatedQuestions && relatedQuestions.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold mb-2">Preguntas relacionadas:</h3>
              <div className="flex flex-wrap gap-2">
                {relatedQuestions.map((q, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    onClick={() => handleRelatedQuestionClick(q)}
                  >
                    {q}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      );
      
      const aiMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: aiMessageContent,
      };
      setMessages((prev) => [...prev.slice(0, -1), aiMessage]);
    });
  };

  const handleRelatedQuestionClick = (question: string) => {
    if (!modality || !cycle) return;
    setInput(question);
    const form = document.getElementById('chat-form') as HTMLFormElement;
    if (form) {
        // We need to submit the form programmatically
        // A simple click won't work because React state updates are async.
        // So we set the input and then simulate the submission logic.
        const userMessage: ChatMessage = {
          id: Date.now().toString(),
          role: 'user',
          content: question,
        };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');

        startTransition(async () => {
          const loadingMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: <div className="flex items-center gap-2"><span>Pensando...</span> <Sparkles className="h-4 w-4 animate-pulse" /></div>,
          };
          setMessages((prev) => [...prev, loadingMessage]);
          const aiInput: AnswerUserQueryInput = { query: question, modality, ciclo: cycle };
          const { answer, relatedQuestions } = await getAIResponse(aiInput);
          const aiMessageContent = (
            <div>
              <p>{answer}</p>
              {relatedQuestions && relatedQuestions.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-semibold mb-2">Preguntas relacionadas:</h3>
                  <div className="flex flex-wrap gap-2">
                    {relatedQuestions.map((q, i) => (
                      <Button key={i} variant="outline" size="sm" onClick={() => handleRelatedQuestionClick(q)}>
                        {q}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
          const aiMessage: ChatMessage = { id: Date.now().toString(), role: 'assistant', content: aiMessageContent };
          setMessages((prev) => [...prev.slice(0, -1), aiMessage]);
        });
    }
  };


  return (
    <Card className="w-full h-full flex flex-col shadow-2xl rounded-t-2xl sm:rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between border-b">
        <div className="flex items-center gap-3">
          <Bot className="h-7 w-7 text-primary" />
          <div>
            <CardTitle className="font-headline text-xl">EscuelaBot</CardTitle>
            <CardDescription>Asistente virtual</CardDescription>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
          <div className="flex flex-col gap-4">
            {messages.map((message) => (
              <ChatMessageBubble key={message.id} message={message} />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="border-t p-4">
        <form
          id="chat-form"
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 w-full"
        >
          <div className="grid grid-cols-2 gap-3">
            <Select
              onValueChange={(v) => setModality(v as any)}
              value={modality}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Modalidad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Secundaria">Secundaria</SelectItem>
                <SelectItem value="Técnica">Técnica</SelectItem>
              </SelectContent>
            </Select>
            <Select
              onValueChange={(v) => setCycle(v as any)}
              value={cycle}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Ciclo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Básico">Básico</SelectItem>
                <SelectItem value="Superior">Superior</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end gap-2">
            <Textarea
              placeholder={
                !modality || !cycle
                  ? 'Seleccione modalidad y ciclo primero'
                  : 'Escribe tu pregunta...'
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e as any);
                }
              }}
              rows={1}
              className="min-h-[40px] max-h-28 resize-none"
              disabled={!modality || !cycle || isPending}
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || !modality || !cycle || isPending}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </form>
      </CardFooter>
    </Card>
  );
}
