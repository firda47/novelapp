// components/skeletons/UserManagementSkeleton.tsx
export default function UserManagementSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
      <div className="border rounded-lg overflow-hidden">
        <div className="flex bg-gray-100 py-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex-1 px-5">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex border-t py-4">
            <div className="flex-1 px-5 flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
              <div>
                <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
            {[...Array(5)].map((_, j) => (
              <div key={j} className="flex-1 px-5">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
