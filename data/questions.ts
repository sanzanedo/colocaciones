
import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 'q1',
    type: 'preposition',
    text: 'Ayer soñé ______ un viaje increíble a los Andes.',
    options: ['con', 'de', 'en', 'por'],
    correctAnswer: 'con',
    explanation: 'El verbo "soñar" rige la preposición "con" cuando nos referimos al contenido del sueño.'
  },
  {
    id: 'q2',
    type: 'collocation',
    text: 'Para aprobar el examen, debes ______ atención a las explicaciones.',
    options: ['dar', 'hacer', 'prestar', 'tomar'],
    correctAnswer: 'prestar',
    explanation: 'La colocación correcta es "prestar atención".'
  },
  {
    id: 'q3',
    type: 'preposition',
    text: 'No me fío de él, nunca cumple lo que dice. No confío ______ sus promesas.',
    options: ['a', 'con', 'en', 'por'],
    correctAnswer: 'en',
    explanation: 'El verbo "confiar" rige la preposición "en".'
  },
  {
    id: 'q4',
    type: 'collocation',
    text: 'El gobierno ha decidido ______ medidas drásticas contra el fraude.',
    options: ['hacer', 'poner', 'tomar', 'realizar'],
    correctAnswer: 'tomar',
    explanation: 'En contextos políticos y legales, se "toman medidas" (en italiano: prendere provvedimenti).'
  },
  {
    id: 'q5',
    type: 'preposition',
    text: 'Se arrepintió amargamente ______ haberle gritado a su madre.',
    options: ['de', 'con', 'en', 'por'],
    correctAnswer: 'de',
    explanation: 'El verbo "arrepentirse" siempre va seguido de la preposición "de".'
  }
];
