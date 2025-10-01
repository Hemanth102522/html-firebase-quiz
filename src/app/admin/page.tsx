"use client";

import { useEffect, useState, useMemo } from "react";
import type { QuizResult } from "@/lib/types";
import { getResults } from "./actions";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WinnerCard } from "@/components/admin/WinnerCard";
import { ResultsTable } from "@/components/admin/ResultsTable";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function AdminDashboardPage() {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      // In a real app, you'd fetch from Firestore. We simulate with local storage for demo.
      const allResults: QuizResult[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith("attempts_")) {
          const storedData = localStorage.getItem(key);
          if (storedData) {
            allResults.push(...JSON.parse(storedData));
          }
        }
      }
      setResults(allResults.sort((a,b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()));
      setLoading(false);
    }
    fetchResults();
  }, []);

  const winners = useMemo(() => {
    if (results.length === 0) return [];
    
    const validAttempts = results.filter(r => r.failedBecause === null);
    if (validAttempts.length === 0) return [];

    const topScore = Math.max(...validAttempts.map(r => r.score));
    
    return validAttempts
      .filter(r => r.score === topScore)
      .reduce((acc, r) => {
          // Keep only the best attempt for each student
          const existing = acc.find(w => w.studentName === r.studentName);
          if (!existing || r.score > existing.score) {
              return [...acc.filter(w => w.studentName !== r.studentName), r];
          }
          return acc;
      }, [] as QuizResult[]);
  }, [results]);
  
  const handleClearResults = () => {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith("attempts_")) {
            keysToRemove.push(key);
        }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    setResults([]);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline">Admin Dashboard</h1>
            <p className="text-muted-foreground">View all student quiz attempts and results.</p>
        </div>
        <div className="flex gap-2 self-end md:self-auto">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" disabled={results.length === 0}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear All Results
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete all quiz
                    results from local storage.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClearResults} className="bg-destructive hover:bg-destructive/90">
                    Yes, delete everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
      </div>

      <WinnerCard winners={winners} />

      <Card>
        <CardHeader>
          <CardTitle>All Attempts</CardTitle>
          <CardDescription>A log of every quiz attempt submitted.</CardDescription>
        </CardHeader>
        <CardContent>
          {results.length > 0 ? (
            <div className="overflow-x-auto">
                <ResultsTable results={results} />
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg font-medium">No results yet.</p>
              <p className="text-muted-foreground">As students complete the quiz, their results will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
