"use client";

// Placeholder StudioWorkspace shell — replace the <main> contents below with
// the real studio implementation (canvas, tools, etc.) when it's ready.

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Layers } from 'lucide-react';

export default function StudioWorkspace() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans flex flex-col">

      {/* Studio Header */}
      <header className="w-full p-6 flex items-center justify-between border-b border-neutral-900">
        <div className="flex items-center gap-3">
          <Layers className="w-6 h-6 text-blue-500" />
          <span className="text-xl font-bold tracking-wider text-white">LUMINA</span>
          <span className="text-sm text-neutral-500 font-medium ml-2">Studio</span>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-white border border-neutral-800 hover:bg-neutral-800 px-4 py-2 rounded-full transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </header>

      {/* Workspace area — swap this out for the real studio */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl aspect-video rounded-2xl border border-dashed border-neutral-800 bg-neutral-900/40 flex flex-col items-center justify-center gap-3">
          <span className="text-lg font-semibold text-white">Studio Workspace</span>
          <span className="text-sm text-neutral-500">Your canvas and tools will live here.</span>
        </div>
      </main>
    </div>
  );
}
