import type { QuizResult } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Trophy } from "lucide-react";

interface WinnerCardProps {
  winners: QuizResult[];
}

export function WinnerCard({ winners }: WinnerCardProps) {
  return (
    <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-accent/50">
      <CardHeader className="flex flex-row items-center gap-4 space-y-0">
        <Trophy className="h-8 w-8 text-amber-500" />
        <CardTitle className="text-xl md:text-2xl font-headline text-amber-700 dark:text-amber-400">
          Quiz Winner{winners.length > 1 ? 's' : ''}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {winners.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {winners.map(winner => (
                <div key={winner.id} className="p-4 bg-background/50 rounded-lg">
                    <p className="text-lg md:text-xl font-bold text-primary truncate">{winner.studentName}</p>
                    <p className="text-muted-foreground">
                        Score: <span className="font-semibold text-foreground">{winner.score}/{winner.totalQuestions}</span>
                    </p>
                </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No valid completions yet to determine a winner.</p>
        )}
      </CardContent>
    </Card>
  );
}
