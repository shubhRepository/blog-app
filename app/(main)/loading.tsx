export default function MainLoading() {
  return (
    <main className="max-w-6xl mx-auto w-full px-6 py-10 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex items-start justify-between gap-8 mb-6">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-gray-200 rounded-md"></div>
          <div className="h-4 w-72 bg-gray-200 rounded-md"></div>
        </div>
        <div className="h-10 w-72 bg-gray-200 rounded-lg"></div>
      </div>

      <div className="flex gap-8 mt-8">
        {/* Sidebar Skeleton */}
        <aside className="w-48 shrink-0 space-y-4">
          <div className="h-4 w-20 bg-gray-200 rounded"></div>
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-9 w-full bg-gray-200 rounded"></div>
            ))}
          </div>
        </aside>

        {/* Content Feed list Skeleton */}
        <div className="flex-1 space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex gap-0 border border-gray-200 rounded-lg overflow-hidden bg-white h-44"
            >
              <div className="w-48 bg-gray-200 shrink-0"></div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="h-4 w-16 bg-gray-200 rounded"></div>
                    <div className="h-4 w-24 bg-gray-200 rounded"></div>
                  </div>
                  <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
                  <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-7 h-7 bg-gray-200 rounded-full"></div>
                  <div className="space-y-1 flex-1">
                    <div className="h-3 w-20 bg-gray-200 rounded"></div>
                    <div className="h-2 w-16 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
