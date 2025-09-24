import type { FAQ } from './types';

export const faqData: FAQ[] = [
  {
    id: 1,
    question: '¿Cuáles son los horarios de clase?',
    answer:
      'El horario de clases para el ciclo básico es de 7:30 a 12:30. Para el ciclo superior, es de 7:30 a 13:10.',
    modality: 'Ambas',
    cycle: 'Ambos',
  },
  {
    id: 2,
    question: '¿Qué especialidades ofrece la modalidad técnica?',
    answer:
      'En la modalidad técnica, ofrecemos las especialidades de Informática, Electromecánica y Química.',
    modality: 'Técnica',
    cycle: 'Superior',
  },
  {
    id: 3,
    question: '¿Cómo es el proceso de inscripción?',
    answer:
      'El proceso de inscripción se realiza en diciembre. Deben presentar el DNI del alumno, partida de nacimiento y certificado de estudios primarios.',
    modality: 'Ambas',
    cycle: 'Básico',
  },
  {
    id: 4,
    question: '¿Hay uniforme obligatorio?',
    answer:
      'Sí, el uniforme es obligatorio para todos los alumnos. Consiste en chomba blanca con el logo del colegio, pantalón gris y zapatos negros.',
    modality: 'Ambas',
    cycle: 'Ambos',
  },
  {
    id: 5,
    question: '¿Qué talleres extracurriculares se ofrecen?',
    answer:
      'Ofrecemos talleres de ajedrez, teatro, música y deportes. La inscripción se realiza al inicio del ciclo lectivo.',
    modality: 'Secundaria',
    cycle: 'Ambos',
  },
];
