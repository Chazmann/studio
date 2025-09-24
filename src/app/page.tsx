import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-24 bg-background">
      <div className="w-full max-w-2xl">
        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle className="font-headline text-3xl sm:text-4xl text-center text-foreground">
              Bienvenido a RoberBot
              
            </CardTitle>
            <h6 className="text-center">Comunidad Educativa Roberto Arlt</h6>
            <CardDescription className="text-center pt-2 text-base">
              Su asistente virtual para resolver todas sus dudas. <br />
              Haga clic en el icono de chat en la esquina inferior derecha para
              comenzar.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground text-center">
              ¿Es usted un administrador? Gestione las preguntas y respuestas
              desde el panel de administración.
            </p>
            <Button asChild>
              <Link href="/admin">
                Ir al Panel de Admin
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
