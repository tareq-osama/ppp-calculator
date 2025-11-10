"use client";

import { Calculator } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calculator className="h-6 w-6" />
          <h1 className="text-xl font-bold">PPP Calculator</h1>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

