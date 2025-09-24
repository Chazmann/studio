import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { faqData } from '@/lib/faq-data';
import FaqManager from './components/FaqManager';
import { BookUser } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function AdminPage() {
  // In a real application, you would fetch this data from your database.
  const faqs = faqData;

  return (
    <main className="min-h-screen bg-background p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Inicio
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <BookUser className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="font-headline text-2xl">
                  Panel de Administración de FAQs
                </CardTitle>
                <CardDescription>
                  Añade, edita o elimina preguntas y respuestas para el chatbot.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <FaqManager initialFaqs={faqs} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
