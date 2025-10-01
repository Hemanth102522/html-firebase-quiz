"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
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
import { MAX_ATTEMPTS } from "@/lib/questions";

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

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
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

    localStorage.setItem("studentName", studentName);
    localStorage.removeItem("quizResult");
    router.push("/quiz");
  }

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-center">
            Welcome to QuizWhiz Pro
          </CardTitle>
          <CardDescription className="text-center">
            Enter your name to begin the exam.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
  );
}
