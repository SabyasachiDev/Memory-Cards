export interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface Theme {
  name: string;
  emojis: string[];
  bgGradient: string;
  cardBg: string;
  cardBack: string;
  accent: string;
  textColor: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';
