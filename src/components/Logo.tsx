import Link from "next/link";
import { BrainCircuit } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <BrainCircuit className="h-8 w-8 text-primary" />
      <div className="flex flex-col">
        <span className="text-xl font-bold font-headline text-primary leading-tight">
          Kalam
        </span>
        <span className="text-xl font-bold font-headline text-primary leading-tight">
          Dream Labs
        </span>
      </div>
    </Link>
  );
}
