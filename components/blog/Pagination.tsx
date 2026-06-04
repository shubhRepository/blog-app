export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  // Build page numbers to show: always show 1, current, current±1, last
  const getPages = () => {
    const pages: (number | "...")[] = [];
    const add = new Set<number>();

    [1, currentPage - 1, currentPage, currentPage + 1, totalPages].forEach(
      (p) => {
        if (p >= 1 && p <= totalPages) add.add(p);
      },
    );

    const sorted = Array.from(add).sort((a, b) => a - b);
    sorted.forEach((p, i) => {
      if (i > 0 && p - sorted[i - 1] > 1) pages.push("...");
      pages.push(p);
    });

    return pages;
  };

  const btnBase =
    "w-9 h-9 flex items-center justify-center rounded text-sm transition-colors";

  return (
    <div className="flex items-center justify-center gap-1 mt-8">
      {/* Prev */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${btnBase} border border-gray-200 text-gray-500 hover:border-gray-400 disabled:opacity-30 disabled:cursor-not-allowed`}
      >
        ‹
      </button>

      {getPages().map((p, i) =>
        p === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="w-9 h-9 flex items-center justify-center text-gray-400 text-sm"
          >
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p as number)}
            className={`${btnBase} ${
              p === currentPage
                ? "bg-indigo-500 text-white font-medium"
                : "border border-gray-200 text-gray-600 hover:border-gray-400"
            }`}
          >
            {p}
          </button>
        ),
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${btnBase} border border-gray-200 text-gray-500 hover:border-gray-400 disabled:opacity-30 disabled:cursor-not-allowed`}
      >
        ›
      </button>
    </div>
  );
}
