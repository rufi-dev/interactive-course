export type QuizQuestionType =
  | 'multiple_choice_single'
  | 'multiple_choice_multi'
  | 'drag_drop'
  | 'match_pairs'
  | 'scenario'
  | 'lightning';

export interface BaseQuestion {
  id: string;
  type: QuizQuestionType;
  question: string;
  explanation?: string;
}

export interface MultipleChoiceOption {
  id: string;
  text: string;
  correct: boolean;
}

export interface MCQuestion extends BaseQuestion {
  type: 'multiple_choice_single' | 'multiple_choice_multi';
  options: MultipleChoiceOption[];
}

export interface DragDropQuestion extends BaseQuestion {
  type: 'drag_drop';
  items: string[];
  correctOrder: string[];
}

export interface MatchPair {
  left: string;
  right: string;
}

export interface MatchPairsQuestion extends BaseQuestion {
  type: 'match_pairs';
  pairs: MatchPair[];
}

export interface ScenarioOption {
  id: string;
  text: string;
  correct: boolean;
}

export interface ScenarioQuestion extends BaseQuestion {
  type: 'scenario';
  scenario: string;
  options: ScenarioOption[];
}

export type QuizQuestion =
  | MCQuestion
  | DragDropQuestion
  | MatchPairsQuestion
  | ScenarioQuestion;

export type QuizDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  questions: QuizQuestion[];
  xpPerCorrect: number;
  /** Optional time limit in seconds per question (0 = no limit). */
  timeLimitPerQuestion?: number;
  difficulty?: QuizDifficulty;
}
