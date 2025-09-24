export type FAQ = {
  id: number;
  question: string;
  answer: string;
  modality: 'Técnica' | 'Secundaria' | 'Ambas';
  cycle: 'Básico' | 'Superior' | 'Ambos';
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: React.ReactNode;
};
