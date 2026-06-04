export default function AdminLoading() {
  return (
    <main className="flex-1 px-8 py-4 bg-gray-50 animate-pulse">
      {/* Top Header Skeleton */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
        <div className="h-7 w-32 bg-gray-200 rounded"></div>
        <div className="h-10 w-44 bg-gray-200 rounded-lg"></div>
      </div>

      {/* Section Title Skeleton */}
      <div className="flex items-start justify-between mb-6">
        <div className="space-y-2">
          <div className="h-8 w-44 bg-gray-200 rounded"></div>
          <div className="h-4 w-72 bg-gray-200 rounded"></div>
        </div>
        <div className="h-10 w-40 bg-gray-200 rounded-lg"></div>
      </div>

      {/* Filters Bar Skeleton */}
      <div className="border border-gray-200 rounded-lg bg-white px-4 py-3 flex items-center gap-3 mb-4">
        <div className="h-9 bg-gray-200 rounded flex-1"></div>
        <div className="h-9 w-32 bg-gray-200 rounded"></div>
      </div>

      {/* Table Skeleton */}
      <div className="border border-gray-200 rounded-lg bg-white overflow-hidden">
        {/* Header row */}
        <div className="grid grid-cols-[1fr_120px_160px_140px_60px] px-5 py-3 border-b border-gray-100">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-4 w-16 bg-gray-200 rounded"></div>
          ))}
        </div>

        {/* Content rows */}
        {[1, 2, 3, 4].map((row) => (
          <div
            key={row}
            className="grid grid-cols-[1fr_120px_160px_140px_60px] px-5 py-4 items-center border-b border-gray-100"
          >
            <div className="space-y-1">
              <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
              <div className="h-3 w-1/3 bg-gray-200 rounded"></div>
            </div>
            <div className="h-6 w-16 bg-gray-200 rounded"></div>
            <div className="h-4 w-20 bg-gray-200 rounded"></div>
            <div className="h-4 w-24 bg-gray-200 rounded"></div>
            <div className="h-8 w-8 bg-gray-200 rounded mx-auto"></div>
          </div>
        ))}
      </div>
    </main>
  );
}
