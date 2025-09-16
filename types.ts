
export interface Question {
  id: number;
  subject: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface UserAnswers {
  [key: number]: string;
}

export enum QuizState {
  NotStarted = 'NOT_STARTED',
  InProgress = 'IN_PROGRESS',
  Completed = 'COMPLETED',
}
