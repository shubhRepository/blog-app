import { ReactNode } from "react";

export default function Label({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
      {children}
    </p>
  );
}
