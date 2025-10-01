"use client";

import { useState, useMemo } from 'react';
import type { QuizResult } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, FileDown } from "lucide-react";
import { useRouter } from 'next/navigation';

type SortKey = 'studentName' | 'score' | 'dateTime' | 'totalTimeMs';

export function ResultsTable({ results }: { results: QuizResult[] }) {
  const router = useRouter();
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: 'asc' | 'desc' }>({ key: 'dateTime', direction: 'desc' });

  const sortedResults = useMemo(() => {
    const sorted = [...results].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    return sorted;
  }, [results, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  
  const getSortIcon = (key: SortKey) => {
      if (sortConfig.key !== key) return <ArrowUpDown className="h-4 w-4 opacity-30 ml-2" />;
      if (sortConfig.direction === 'asc') return <ArrowUpDown className="h-4 w-4 ml-2" />;
      return <ArrowUpDown className="h-4 w-4 ml-2" />;
  }

  const formatTime = (ms: number) => `${(ms / 1000).toFixed(2)}s`;

  const handleViewResult = (result: QuizResult) => {
    localStorage.setItem('quizResult', JSON.stringify(result));
    router.push('/results');
  }

  return (
    <Table className="min-w-full">
      <TableHeader>
        <TableRow>
          <TableHead>
            <Button variant="ghost" onClick={() => requestSort('studentName')}>
              Student Name {getSortIcon('studentName')}
            </Button>
          </TableHead>
          <TableHead className="text-center">Attempt</TableHead>
           <TableHead>
            <Button variant="ghost" onClick={() => requestSort('score')}>
              Score {getSortIcon('score')}
            </Button>
          </TableHead>
          <TableHead className="text-center">Correct/Wrong</TableHead>
          <TableHead>
            <Button variant="ghost" onClick={() => requestSort('totalTimeMs')}>
              Total Time {getSortIcon('totalTimeMs')}
            </Button>
          </TableHead>
           <TableHead>
            <Button variant="ghost" onClick={() => requestSort('dateTime')}>
              Date {getSortIcon('dateTime')}
            </Button>
          </TableHead>
          <TableHead className="text-center">Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedResults.map(result => (
          <TableRow key={result.id}>
            <TableCell className="font-medium max-w-xs truncate">{result.studentName}</TableCell>
            <TableCell className="text-center">{result.attemptNumber}</TableCell>
            <TableCell className="font-semibold">{result.score}/{result.totalQuestions}</TableCell>
            <TableCell className="text-center">
              <span className="text-green-600">{result.correctCount}</span> / <span className="text-red-600">{result.wrongCount}</span>
            </TableCell>
            <TableCell>{formatTime(result.totalTimeMs)}</TableCell>
            <TableCell className="max-w-xs truncate">{new Date(result.dateTime).toLocaleString()}</TableCell>
            <TableCell className="text-center">
              {result.failedBecause ? (
                <Badge variant="destructive" className="capitalize">{result.failedBecause.replace('-', ' ')}</Badge>
              ) : (
                <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">Completed</Badge>
              )}
            </TableCell>
            <TableCell className="text-right">
                <Button variant="outline" size="sm" onClick={() => handleViewResult(result)}>
                    <FileDown className="mr-0 md:mr-2 h-4 w-4" />
                    <span className="hidden md:inline">View/Download</span>
                </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
