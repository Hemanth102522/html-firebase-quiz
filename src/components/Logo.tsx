import Link from "next/link";
import { Rocket } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Rocket className="h-8 w-8 text-primary" />
      <span className="text-xl font-headline text-primary leading-tight">
        <span className="font-bold">Kalam</span><br/><span className="font-bold">Dream Labs</span>
      </span>
    </Link>
  );
}
