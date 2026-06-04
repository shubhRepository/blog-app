"use client";

export default function TableHeader() {
  const columns = ["TITLE", "STATUS", "AUTHOR", "DATE", "ACTIONS"];
  return (
    <div className="grid grid-cols-[1fr_120px_160px_140px_60px] px-5 py-3 border-b border-gray-100">
      {columns.map((col) => (
        <span
          key={col}
          className="text-xs font-semibold tracking-widest text-gray-400 uppercase"
        >
          {col}
        </span>
      ))}
    </div>
  );
}
