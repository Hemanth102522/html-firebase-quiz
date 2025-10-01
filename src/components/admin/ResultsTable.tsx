"use client";

import { useState, useMemo } from 'react';
import type { QuizResult } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Download } from "lucide-react";
import { cn } from '@/lib/utils';

type SortKey = 'studentName' | 'score' | 'dateTime' | 'totalTimeMs';

export function ResultsTable({ results }: { results: QuizResult[] }) {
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
      if (sortConfig.key !== key) return <ArrowUpDown className="h-4 w-4 opacity-30" />;
      if (sortConfig.direction === 'asc') return <ArrowUpDown className="h-4 w-4" />;
      return <ArrowUpDown className="h-4 w-4" />;
  }

  const formatTime = (ms: number) => `${(ms / 1000).toFixed(2)}s`;

  const handleDownload = (result: QuizResult) => {
    const headers = [
      "Student Name", "Attempt Number", "Score", "Total Questions", 
      "Correct Count", "Wrong Count", "Total Time (ms)", "Failed Because", 
      "Date Time", "Question ID", "Question Text", "Selected Option",
      "Correct Option", "Is Correct", "Time Spent (ms)"
    ];

    const rows = result.answers.map(answer => [
        result.studentName,
        result.attemptNumber,
        result.score,
        result.totalQuestions,
        result.correctCount,
        result.wrongCount,
        result.totalTimeMs,
        result.failedBecause || 'N/A',
        result.dateTime,
        answer.questionId,
        `"${answer.questionText.replace(/"/g, '""')}"`,
        `"${answer.selectedOption.replace(/"/g, '""')}"`,
        `"${answer.correctOption.replace(/"/g, '""')}"`,
        answer.isCorrect,
        answer.timeSpentMs
    ].join(','));

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `quiz_result_${result.studentName.replace(/ /g, '_')}_attempt_${result.attemptNumber}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Table>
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
            <TableCell className="font-medium">{result.studentName}</TableCell>
            <TableCell className="text-center">{result.attemptNumber}</TableCell>
            <TableCell className="font-semibold">{result.score}/{result.totalQuestions}</TableCell>
            <TableCell className="text-center">
              <span className="text-green-600">{result.correctCount}</span> / <span className="text-red-600">{result.wrongCount}</span>
            </TableCell>
            <TableCell>{formatTime(result.totalTimeMs)}</TableCell>
            <TableCell>{new Date(result.dateTime).toLocaleString()}</TableCell>
            <TableCell className="text-center">
              {result.failedBecause ? (
                <Badge variant="destructive" className="capitalize">{result.failedBecause.replace('-', ' ')}</Badge>
              ) : (
                <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">Completed</Badge>
              )}
            </TableCell>
            <TableCell className="text-right">
                <Button variant="outline" size="sm" onClick={() => handleDownload(result)}>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
