export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
}

export interface Answer {
  questionId: string;
  questionText: string;
  options: string[];
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
  timeSpentMs: number;
}

export interface QuizResult {
  id: string;
  studentName: string;
  attemptNumber: number;
  score: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  answers: Answer[];
  totalTimeMs: number;
  failedBecause: "tab-switch" | "copy" | null;
  dateTime: string;
}
