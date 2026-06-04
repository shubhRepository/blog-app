"use client";

import { useEffect } from "react";
import WarningIcon from "@/icons/WarningIcon";

interface MainErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function MainError({ error, reset }: MainErrorProps) {
  useEffect(() => {
    console.error("Public area error captured:", error);
  }, [error]);

  return (
    <main className="max-w-xl mx-auto w-full px-6 py-24 text-center space-y-6">
      <div className="inline-flex p-3 bg-red-50 border border-red-200 rounded-full text-red-500">
        <WarningIcon className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">
          Something went wrong
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto">
          An unexpected error occurred while loading this page. Please try again.
        </p>
      </div>

      <div className="flex justify-center gap-3">
        <button
          onClick={reset}
          className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold rounded-md transition-colors"
        >
          Try Again
        </button>
        <a
          href="/"
          className="px-5 py-2.5 border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-semibold rounded-md transition-colors"
        >
          Return Home
        </a>
      </div>
    </main>
  );
}
