'use client';

import { useState } from 'react';
import type { FAQ } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Pencil, PlusCircle, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { FaqForm } from './FaqForm';
import { useToast } from '@/hooks/use-toast';

type FaqManagerProps = {
  initialFaqs: FAQ[];
};

export default function FaqManager({ initialFaqs }: FaqManagerProps) {
  const [faqs, setFaqs] = useState<FAQ[]>(initialFaqs);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState<FAQ | null>(null);
  const { toast } = useToast();

  const handleAdd = () => {
    setSelectedFaq(null);
    setIsFormOpen(true);
  };

  const handleEdit = (faq: FAQ) => {
    setSelectedFaq(faq);
    setIsFormOpen(true);
  };

  const handleDelete = (faq: FAQ) => {
    setSelectedFaq(faq);
    setIsAlertOpen(true);
  };

  const confirmDelete = () => {
    if (!selectedFaq) return;
    // In a real app, you'd call an API to delete from the DB
    setFaqs(faqs.filter((f) => f.id !== selectedFaq.id));
    toast({
      title: 'Éxito',
      description: 'La FAQ ha sido eliminada.',
    });
    setIsAlertOpen(false);
    setSelectedFaq(null);
  };

  const handleFormSubmit = (data: FAQ) => {
    // In a real app, you'd call an API to add/update the DB
    if (selectedFaq) {
      // Update
      setFaqs(faqs.map((f) => (f.id === data.id ? data : f)));
      toast({
        title: 'Éxito',
        description: 'La FAQ ha sido actualizada.',
      });
    } else {
      // Add
      const newFaq = { ...data, id: Date.now() }; // Mock ID
      setFaqs([...faqs, newFaq]);
      toast({
        title: 'Éxito',
        description: 'La FAQ ha sido creada.',
      });
    }
    setIsFormOpen(false);
    setSelectedFaq(null);
  };

  return (
    <>
      <div className="flex justify-end mb-4">
        <Button onClick={handleAdd}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Añadir FAQ
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pregunta</TableHead>
              <TableHead>Modalidad</TableHead>
              <TableHead>Ciclo</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {faqs.map((faq) => (
              <TableRow key={faq.id}>
                <TableCell className="font-medium max-w-sm truncate">
                  {faq.question}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{faq.modality}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{faq.cycle}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(faq)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(faq)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>
              {selectedFaq ? 'Editar FAQ' : 'Añadir nueva FAQ'}
            </DialogTitle>
            <DialogDescription>
              Complete los detalles de la pregunta y respuesta.
            </DialogDescription>
          </DialogHeader>
          <FaqForm
            faq={selectedFaq}
            onSubmit={handleFormSubmit}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Esto eliminará permanentemente la
              FAQ.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
