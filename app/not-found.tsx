"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-zinc-950 dark:text-zinc-50 flex flex-col items-center justify-center p-6 text-center">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-md">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/40 border border-blue-200/50 dark:border-blue-800/30 text-blue-700 dark:text-blue-400">
          404 - Not Found
        </span>
        <h1 className="text-6xl font-black tracking-tight mt-6 mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Lost in Space?
        </h1>
        <p className="text-neutral-600 dark:text-zinc-400 text-sm mb-8 leading-relaxed">
          The page you are looking for doesn't exist or has been moved. Let's
          get you back on track!
        </p>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center px-6 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors shadow-md"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
