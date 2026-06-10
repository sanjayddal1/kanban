"use client";

import { Board } from "@/components/Board";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white px-6 py-5 shadow-sm">
        <h1 className="text-2xl font-bold text-navy">Project Board</h1>
        <p className="mt-1 text-sm text-gray-text">
          Drag cards between columns to track progress
        </p>
      </header>
      <div className="flex-1 overflow-hidden px-6 py-6">
        <Board />
      </div>
    </main>
  );
}
