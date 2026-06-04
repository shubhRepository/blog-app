"use client";

import { useEffect } from "react";
import WarningIcon from "@/icons/WarningIcon";

interface AdminErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminError({ error, reset }: AdminErrorProps) {
  useEffect(() => {
    console.error("Admin area error captured:", error);
  }, [error]);

  return (
    <main className="flex-1 px-8 py-16 bg-gray-50 flex flex-col items-center justify-center text-center space-y-6">
      <div className="inline-flex p-3 bg-red-50 border border-red-200 rounded-full text-red-500">
        <WarningIcon className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">
          Admin Dashboard Error
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto">
          An error occurred inside the administration panel. Please reset the boundary or return to safety.
        </p>
      </div>

      <div className="flex justify-center gap-3">
        <button
          onClick={reset}
          className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold rounded-md transition-colors shadow-sm"
        >
          Reset Boundary
        </button>
        <a
          href="/admin"
          className="px-5 py-2.5 border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-sm font-semibold rounded-md transition-colors shadow-sm"
        >
          Go to Dashboard
        </a>
      </div>
    </main>
  );
}
