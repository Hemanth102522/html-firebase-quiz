export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface Answer {
  questionId: string;
  questionText: string;
  options: string[];
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
  timeSpentMs: number;
  explanation: string;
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
  failedBecause: "tab-switch" | "copy" | "time-out" | null;
  dateTime: string;
}
