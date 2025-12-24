
export interface Question {
  id: string;
  category: 'signs' | 'right-of-way' | 'technical' | 'safety' | 'environment';
  points: number;
  questionDe: string;
  questionKa: string;
  optionsDe: string[];
  optionsKa: string[];
  correctIndices: number[];
  image?: string;
  explanationDe: string;
  explanationKa: string;
}

export interface UserProgress {
  answeredIds: string[];
  correctIds: string[];
  categoryProgress: Record<string, number>;
}

export type Language = 'de' | 'ka';
