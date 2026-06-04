import { ReactNode } from "react";

export default function SideCard({ children }: { children: ReactNode }) {
  return (
    <div className="border border-gray-200 rounded-lg bg-white p-5">
      {children}
    </div>
  );
}
