import { ReactNode } from "react";

interface ToolbarBtnProps {
  onClick: () => void;
  title: string;
  children: ReactNode;
}

export default function ToolbarBtn({ onClick, title, children }: ToolbarBtnProps) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="w-8 h-8 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-colors text-sm font-medium"
    >
      {children}
    </button>
  );
}
