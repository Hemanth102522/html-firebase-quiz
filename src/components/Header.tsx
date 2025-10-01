"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-card border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center h-16">
        <Logo />
        <nav className="flex items-center gap-4">
          <Button asChild variant="ghost" className={cn(pathname === "/" && "bg-accent")}>
            <Link href="/">Home</Link>
          </Button>
          <Button asChild variant="ghost" className={cn(pathname === "/admin" && "bg-accent")}>
            <Link href="/admin">Admin Dashboard</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
