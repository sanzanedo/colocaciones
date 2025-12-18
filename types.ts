
export interface Collocation {
  id: string;
  phrase: string;
  meaning: string;
  example: string;
  category: string;
  italianEquivalent: string;
  nuance?: string;
}

export interface VerbPreposition {
  id: string;
  verb: string;
  preposition: 'a' | 'de' | 'en' | 'por' | 'para' | 'con';
  meaning: string;
  example: string;
  italianNote?: string;
}

export interface Question {
  id: string;
  type: 'collocation' | 'preposition';
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export type ViewState = 'home' | 'collocations' | 'verbs' | 'practice';
