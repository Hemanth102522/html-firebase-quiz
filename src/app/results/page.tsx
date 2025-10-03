
"use client";

import { useEffect, useState, useRef, Fragment } from "react";
import { useRouter } from "next/navigation";
import type { QuizResult } from "@/lib/types";
import { PASSING_PERCENTAGE } from "@/lib/questions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, AlertTriangle, Clock, FileDown, Loader2, Info, Award } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Certificate } from "@/components/Certificate";


export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [isGeneratingCertificate, setIsGeneratingCertificate] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);
  const certificateRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const resultData = localStorage.getItem("quizResult");
    if (resultData) {
      setResult(JSON.parse(resultData));
    }
    setLoading(false);
  }, []);

  const percentage = result ? Math.round((result.score / result.totalQuestions) * 100) : 0;
  const passed = percentage >= PASSING_PERCENTAGE && result?.failedBecause === null;
  
  const handleExportPdf = async () => {
    if (!printRef.current || !result) return;
    setIsExporting(true);
    
    const canvas = await html2canvas(printRef.current, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false,
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
        orientation: 'p',
        unit: 'px',
        format: [canvas.width, canvas.height]
    });

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`quiz_result_${result.studentName.replace(/ /g, '_')}_attempt_${result.attemptNumber}.pdf`);
    setIsExporting(false);
  };
  
  const handleGenerateCertificate = async () => {
    if (!certificateRef.current || !result) return;
    setIsGeneratingCertificate(true);

    const canvas = await html2canvas(certificateRef.current, {
      scale: 3, // Use a higher scale for better certificate quality
      useCORS: true,
      logging: false,
      width: certificateRef.current.offsetWidth,
      height: certificateRef.current.offsetHeight,
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'l', // landscape
      unit: 'px',
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`certificate_${result.studentName.replace(/ /g, '_')}.pdf`);
    setIsGeneratingCertificate(false);
  };

  const renderExplanation = (explanation: string) => {
    const parts = explanation.split('```');
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        const [lang, ...codeLines] = part.split('\n');
        const code = codeLines.join('\n');
        return (
          <pre key={index} className="bg-gray-800 text-white p-2 md:p-4 rounded-md my-2 text-xs md:text-sm overflow-x-auto">
            <code>{code.trim()}</code>
          </pre>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading Results...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">No result found.</h2>
        <p className="text-muted-foreground">Please start a quiz to see your results.</p>
        <Button asChild className="mt-4">
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    );
  }

  const formatTime = (ms: number) => {
    if (ms < 1000) return `${ms}ms`;
    const seconds = (ms / 1000).toFixed(2);
    if (ms < 60000) return `${seconds}s`;
    const minutes = Math.floor(ms / 60000);
    const remainingSeconds = ((ms % 60000) / 1000).toFixed(0);
    return `${minutes}m ${remainingSeconds}s`;
  }
    
  if (result.failedBecause) {
    let reasonText = "Your exam was automatically terminated due to a policy violation.";
    let reasonSubtext = `Reason: ${result.failedBecause.replace('-', ' ')}`;
    if (result.failedBecause === 'time-out') {
      reasonText = "Time's Up!";
      reasonSubtext = "You ran out of time to complete the exam.";
    }

    return (
        <Card className="w-full max-w-2xl mx-auto mt-10 text-center border-destructive">
            <CardHeader>
                <div className="mx-auto bg-destructive/10 p-4 rounded-full w-fit">
                    <AlertTriangle className="h-12 w-12 text-destructive" />
                </div>
                <CardTitle className="text-2xl md:text-3xl font-headline text-destructive mt-4">{reasonText}</CardTitle>
                <CardDescription>
                    {reasonSubtext}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mt-2">
                    This attempt has been recorded with a score of 0.
                </p>
            </CardContent>
            <CardFooter className="flex justify-center">
                 <Button asChild>
                    <Link href="/">Return to Home</Link>
                </Button>
            </CardFooter>
        </Card>
    )
  }

  return (
    <>
      <div style={{ position: 'absolute', left: '-9999px', top: 0 }}>
        {passed && result && (
          <div ref={certificateRef}>
            <Certificate studentName={result.studentName} date={new Date(result.dateTime).toLocaleDateString()} />
          </div>
        )}
      </div>
      <div className="flex flex-col sm:flex-row justify-end items-center gap-2 mb-4 md:mb-8">
        {passed && (
            <Button onClick={handleGenerateCertificate} disabled={isGeneratingCertificate}>
                {isGeneratingCertificate ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Award className="mr-2 h-4 w-4" />}
                Download Certificate
            </Button>
        )}
        <Button onClick={handleExportPdf} disabled={isExporting} variant="outline">
          {isExporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileDown className="mr-2 h-4 w-4" />}
          Export Results
        </Button>
      </div>
      <div ref={printRef} className="space-y-8 bg-background p-2 md:p-8 rounded-lg">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <CardTitle className="text-2xl md:text-3xl font-headline">Quiz Result for {result.studentName}</CardTitle>
                <CardDescription>Attempt #{result.attemptNumber} - Completed on {new Date(result.dateTime).toLocaleString()}</CardDescription>
              </div>
              <Badge className={cn("text-base md:text-lg self-start md:self-center", passed ? "bg-green-600" : "bg-destructive")}>
                {passed ? "Pass" : "Fail"} ({percentage}%)
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4 text-center">
              <div className="p-2 md:p-4 bg-secondary rounded-lg col-span-2 md:col-span-2">
                  <p className="text-xs md:text-sm text-muted-foreground">Final Score</p>
                  <p className="text-2xl md:text-3xl font-bold text-primary">{percentage}%</p>
                  <p className="text-xs md:text-sm text-muted-foreground">({result.score}/{result.totalQuestions})</p>
              </div>
               <div className="p-2 md:p-4 bg-secondary rounded-lg">
                  <p className="text-xs md:text-sm text-muted-foreground">Correct</p>
                  <p className="text-2xl md:text-3xl font-bold text-green-600">{result.correctCount}</p>
              </div>
               <div className="p-2 md:p-4 bg-secondary rounded-lg">
                  <p className="text-xs md:text-sm text-muted-foreground">Wrong</p>
                  <p className="text-2xl md:text-3xl font-bold text-red-600">{result.wrongCount}</p>
              </div>
               <div className="p-2 md:p-4 bg-secondary rounded-lg">
                  <p className="text-xs md:text-sm text-muted-foreground">Total Time</p>
                  <p className="text-xl md:text-3xl font-bold">{formatTime(result.totalTimeMs)}</p>
              </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
              <CardTitle className="text-xl md:text-2xl">Answer Details</CardTitle>
              <CardDescription>Review your answers for each question.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead className="w-[5%]">#</TableHead>
                          <TableHead>Question</TableHead>
                          <TableHead>Your Answer</TableHead>
                          <TableHead>Correct Answer</TableHead>
                          <TableHead className="text-center">Status</TableHead>
                          <TableHead className="text-right">Time</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {result.answers.map((ans, index) => (
                          <Fragment key={ans.questionId}>
                              <TableRow className={cn(!ans.isCorrect && "bg-destructive/5")}>
                                  <TableCell>{index + 1}</TableCell>
                                  <TableCell className="font-medium max-w-xs break-words">{ans.questionText}</TableCell>
                                  <TableCell className={cn(!ans.isCorrect && "text-destructive font-semibold", "max-w-xs break-words")}>{ans.selectedOption}</TableCell>
                                  <TableCell className={cn("text-green-600 font-semibold", "max-w-xs break-words")}>{ans.correctOption}</TableCell>
                                  <TableCell className="text-center">
                                      {ans.isCorrect ? <CheckCircle className="h-5 w-5 text-green-600 mx-auto" /> : <XCircle className="h-5 w-5 text-destructive mx-auto" />}
                                  </TableCell>
                                  <TableCell className="text-right flex items-center justify-end gap-1">
                                      <Clock className="h-4 w-4 text-muted-foreground" />
                                      {formatTime(ans.timeSpentMs)}
                                  </TableCell>
                              </TableRow>
                              {!ans.isCorrect && (
                                <TableRow className="bg-destructive/5 hover:bg-destructive/5">
                                    <TableCell colSpan={6} className="py-2 px-4">
                                        <div className="flex items-start gap-2 text-sm p-2 rounded-md bg-blue-50 border border-blue-200 dark:bg-blue-900/20 dark:border-blue-700/50">
                                            <Info className="h-4 w-4 text-blue-600 mt-0.5 shrink-0 dark:text-blue-400" />
                                            <div>
                                                <span className="font-semibold text-blue-700 dark:text-blue-300">Explanation: </span>
                                                <span className="text-muted-foreground whitespace-pre-wrap">{renderExplanation(ans.explanation)}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                </TableRow>
                              )}
                          </Fragment>
                      ))}
                  </TableBody>
              </Table>
          </CardContent>
        </Card>
      </div>
      
       <div className="text-center mt-8">
           <Button asChild size="lg">
                <Link href="/">Take Another Quiz</Link>
            </Button>
       </div>
    </>
  );
}

    