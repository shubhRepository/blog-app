"use client";

interface TablePaginationProps {
  filteredCount: number;
  currentPage: number;
  totalPages: number;
  postsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function TablePagination({
  filteredCount,
  currentPage,
  totalPages,
  postsPerPage,
  onPageChange,
}: TablePaginationProps) {
  const start = filteredCount === 0 ? 0 : (currentPage - 1) * postsPerPage + 1;
  const end = Math.min(currentPage * postsPerPage, filteredCount);

  return (
    <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
      <span className="text-sm text-gray-500">
        Showing {start} to {end} of {filteredCount} posts
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="text-sm px-4 py-1.5 border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="text-sm px-4 py-1.5 border border-gray-200 rounded-md bg-white text-gray-800 font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}
