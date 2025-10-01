
"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { questions as allQuestions, QUESTION_COUNT, QUIZ_DURATION } from "@/lib/questions";
import { shuffleArray } from "@/lib/utils";
import type { Question, Answer, QuizResult } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Loader2, Clock } from "lucide-react";

type QuizStatus = "loading" | "ongoing" | "submitting" | "completed" | "failed";

export default function QuizPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [studentName, setStudentName] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [startTime, setStartTime] = useState<number>(0);
  const [status, setStatus] = useState<QuizStatus>("loading");
  const [failReason, setFailReason] = useState<"tab-switch" | "copy" | "time-out" | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION);
  
  const handleCheat = useCallback((reason: "tab-switch" | "copy" | "time-out") => {
    setStatus(prevStatus => {
      if (prevStatus === 'ongoing') {
        setFailReason(reason);
        return 'failed';
      }
      return prevStatus;
    });
  }, []);

  useEffect(() => {
    const name = localStorage.getItem("studentName");
    if (!name) {
      router.replace("/");
      return;
    }
    setStudentName(name);

    const shuffledQuestions = shuffleArray(allQuestions).slice(0, QUESTION_COUNT);
    setQuestions(shuffledQuestions.map(q => ({...q, options: shuffleArray(q.options)})));
    setStatus("ongoing");
    setStartTime(Date.now());
  }, [router]);
  
  useEffect(() => {
    if (status !== 'ongoing') return;

    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1000) {
          clearInterval(timer);
          handleCheat('time-out');
          return 0;
        }
        return prevTime - 1000;
      });
    }, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        handleCheat('tab-switch');
      }
    };
    const preventDefault = (e: Event) => e.preventDefault();
    const handleCopy = (e: ClipboardEvent) => {
        e.preventDefault();
        handleCheat('copy');
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('contextmenu', preventDefault);
    document.addEventListener('copy', handleCopy);
    document.body.style.userSelect = 'none';

    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('contextmenu', preventDefault);
      document.removeEventListener('copy', handleCopy);
      document.body.style.userSelect = 'auto';
    };
  }, [status, handleCheat]);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [
    questions,
    currentQuestionIndex,
  ]);
  
  const isLastQuestion = useMemo(() => currentQuestionIndex === questions.length - 1, [currentQuestionIndex, questions.length]);

  const progress = useMemo(() => ((currentQuestionIndex) / questions.length) * 100, [
    currentQuestionIndex,
    questions,
  ]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(0);
    return `${minutes}:${(parseInt(seconds) < 10 ? '0' : '')}${seconds}`;
  };

  const saveResultToFirestore = async (result: QuizResult) => {
    try {
      await addDoc(collection(db, "results"), result);
      console.log("Result saved to Firestore successfully.");
    } catch (e) {
      console.warn("Firebase is not configured. Storing result locally only. Error:", e);
    }
  };

  const finishQuiz = useCallback((finalAnswers: Answer[], failedBecause: "tab-switch" | "copy" | "time-out" | null) => {
    if (!studentName || !questions.length) return;
    
    if (status === 'completed' || status === 'failed' || status === 'submitting') return;
    
    setStatus(failedBecause ? 'failed' : 'submitting');

    const totalTimeTakenMs = QUIZ_DURATION - timeLeft;
    const correctCount = finalAnswers.filter(ans => ans.isCorrect).length;
    
    const result: Omit<QuizResult, 'id' | 'attemptNumber'> = {
      studentName,
      score: failedBecause ? 0 : correctCount,
      totalQuestions: questions.length,
      correctCount: failedBecause ? 0 : correctCount,
      wrongCount: failedBecause ? questions.length : questions.length - correctCount,
      answers: finalAnswers,
      totalTimeMs: totalTimeTakenMs,
      failedBecause,
      dateTime: new Date().toISOString(),
    };
    
    const storedAttemptsStr = localStorage.getItem(`attempts_${studentName}`);
    const storedAttempts: QuizResult[] = storedAttemptsStr ? JSON.parse(storedAttemptsStr) : [];
    
    const newAttempt: QuizResult = {
        ...result,
        id: `local_${Date.now()}`,
        attemptNumber: storedAttempts.length + 1
    };
    
    localStorage.setItem("quizResult", JSON.stringify(newAttempt));
    storedAttempts.push(newAttempt);
    localStorage.setItem(`attempts_${studentName}`, JSON.stringify(storedAttempts));

    saveResultToFirestore(newAttempt);
    
    if(failedBecause) {
      setStatus('failed');
    } else {
      setStatus('completed');
    }

    router.replace("/results");

  }, [studentName, questions.length, router, status, timeLeft]);

  const recordAnswer = useCallback((option: string): Answer[] => {
    if (!currentQuestion) return answers;

    const endTime = Date.now();
    const timeSpentMs = endTime - startTime;
    const isCorrect = option === currentQuestion.options[currentQuestion.correctOptionIndex];

    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.questionText,
      options: currentQuestion.options,
      selectedOption: option,
      correctOption: currentQuestion.options[currentQuestion.correctOptionIndex],
      isCorrect,
      timeSpentMs,
      explanation: currentQuestion.explanation,
    };
    
    return [...answers, newAnswer];
  }, [answers, currentQuestion, startTime]);

  const handleOptionChange = useCallback((option: string) => {
    setSelectedOption(option);
  }, []);

  useEffect(() => {
    if (status === 'failed' && failReason) {
      const finalAnswers = currentQuestion ? recordAnswer(selectedOption || "N/A") : answers;
      finishQuiz(finalAnswers, failReason);
    }
  }, [status, failReason, answers, finishQuiz, recordAnswer, selectedOption, currentQuestion]);

  const handleNext = () => {
    if (!selectedOption) {
      toast({
        variant: "destructive",
        title: "No option selected",
        description: "Please select an option before proceeding.",
      });
      return;
    }

    const updatedAnswers = recordAnswer(selectedOption);
    setAnswers(updatedAnswers);
    setSelectedOption(null);
    setCurrentQuestionIndex(prev => prev + 1);
    setStartTime(Date.now());
  };

  const handleSubmit = () => {
    if (!selectedOption) {
        toast({
            variant: "destructive",
            title: "No option selected",
            description: "Please select an answer before submitting.",
        });
        return;
    }
    const finalAnswers = recordAnswer(selectedOption);
    finishQuiz(finalAnswers, null);
  };

  if (status === "loading" || !currentQuestion) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading Quiz...</p>
      </div>
    );
  }

  return (
    <>
      <Card className="w-full max-w-3xl mx-auto shadow-xl">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
            <CardTitle className="text-xl md:text-2xl font-headline">Question {currentQuestionIndex + 1}/{questions.length}</CardTitle>
            <div className="flex items-center gap-2 font-mono text-base md:text-lg p-2 rounded-md bg-destructive/10 text-destructive border border-destructive/20 self-end sm:self-center">
              <Clock className="h-5 w-5" />
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>
          <Progress value={progress} className="w-full" />
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <p className="text-lg md:text-xl font-semibold min-h-[4rem] md:min-h-[6rem]">{currentQuestion.questionText}</p>
            <RadioGroup onValueChange={handleOptionChange} value={selectedOption || ""}>
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-accent has-[:checked]:border-accent-foreground/50">
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="text-base flex-1 cursor-pointer">{option}</Label>
                </div>
              ))}
            </RadioGroup>
            {!isLastQuestion && (
              <Button onClick={handleNext} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Next Question
              </Button>
            )}
            {isLastQuestion && (
              <Button onClick={handleSubmit} disabled={status === 'submitting'} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : "Submit Exam"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      
      <AlertDialog open={status === 'failed'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cheating Detected</AlertDialogTitle>
            <AlertDialogDescription>
              {failReason === 'tab-switch' 
                ? "You have switched tabs or windows. This action is not allowed during the exam." 
                : failReason === 'copy' 
                ? "An attempt to copy content was detected. This action is not allowed."
                : failReason === 'time-out'
                ? "Time is up! The exam has been automatically submitted."
                : "Your exam was terminated due to a policy violation."
              }
              <br/><br/>
              This attempt has been marked as failed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => router.replace('/results')}>View Results</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
