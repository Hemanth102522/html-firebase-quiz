"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from "lucide-react";
import React from "react";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="bg-card border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center h-16">
        <Logo />
        <nav className="hidden md:flex items-center gap-1">
          <Button asChild variant="ghost" className={cn(pathname === "/" && "bg-accent")}>
            <Link href="/">Home</Link>
          </Button>
          <Button asChild variant="ghost" className={cn(pathname === "/admin" && "bg-accent")}>
            <Link href="/admin">Admin Dashboard</Link>
          </Button>
        </nav>
        <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-4 py-8">
                    <Logo />
                    <nav className="flex flex-col gap-4 mt-8">
                        <Button asChild variant={pathname === "/" ? "secondary" : "ghost"} onClick={() => setIsOpen(false)}>
                            <Link href="/">Home</Link>
                        </Button>
                        <Button asChild variant={pathname === "/admin" ? "secondary" : "ghost"} onClick={() => setIsOpen(false)}>
                            <Link href="/admin">Admin Dashboard</Link>
                        </Button>
                    </nav>
                </div>
              </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
