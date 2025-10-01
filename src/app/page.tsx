
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { MAX_ATTEMPTS, QUESTION_COUNT, QUIZ_DURATION, PASSING_PERCENTAGE } from "@/lib/questions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ListChecks } from "lucide-react";

const formSchema = z.object({
  studentName: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
});

// In a real app, this would be a server action checking Firestore
async function checkAttempts(studentName: string): Promise<number> {
  const storedAttempts = localStorage.getItem(`attempts_${studentName}`);
  return storedAttempts ? JSON.parse(storedAttempts).length : 0;
}


export default function Home() {
  const router = useRouter();
  const { toast } = useToast();
  const [isRulesDialogOpen, setIsRulesDialogOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
    },
  });

  async function onPreSubmit(values: z.infer<typeof formSchema>) {
    const studentName = values.studentName.trim();
    
    // This check would ideally be in a server action to be secure
    const attemptsCount = await checkAttempts(studentName);
    
    if (attemptsCount >= MAX_ATTEMPTS) {
      toast({
        variant: "destructive",
        title: "Attempt Limit Reached",
        description: `You have already taken the quiz ${MAX_ATTEMPTS} time(s).`,
      });
      return;
    }

    setIsRulesDialogOpen(true);
  }

  function startExam() {
    const studentName = form.getValues("studentName").trim();
    localStorage.setItem("studentName", studentName);
    localStorage.removeItem("quizResult");
    router.push("/quiz");
  }

  return (
    <>
      <div className="flex justify-center items-center min-h-[70vh] px-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl font-headline text-center">
              Welcome to Kalam Dream Labs
            </CardTitle>
            <CardDescription className="text-center">
              Enter your name to begin the exam.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onPreSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="studentName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jane Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Exam
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={isRulesDialogOpen} onOpenChange={setIsRulesDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-lg md:text-xl">
              <ListChecks className="h-6 w-6 text-primary" />
              Exam Rules & Instructions
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-4 pt-4 text-foreground">
                <p>Please read the following rules carefully before starting the exam:</p>
                <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  <li>The exam consists of <strong>{QUESTION_COUNT} questions</strong>.</li>
                  <li>You will have <strong>{QUIZ_DURATION / 60000} minutes</strong> to complete the exam.</li>
                  <li>The passing score is <strong>{PASSING_PERCENTAGE}%</strong>.</li>
                  <li>You have a maximum of <strong>{MAX_ATTEMPTS} attempt(s)</strong>.</li>
                  <li className="font-semibold text-destructive">Do not switch tabs, close the window, or copy content. Any of these actions will result in immediate disqualification.</li>
                  <li>The exam will be automatically submitted when the time runs out.</li>
                </ul>
                <p>Good luck!</p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col-reverse sm:flex-row">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={startExam} className="bg-primary hover:bg-primary/90">
              I Understand, Start the Exam
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
