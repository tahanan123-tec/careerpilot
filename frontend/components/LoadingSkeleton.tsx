"use client";

export function PageSkeleton() {
  return (
    <div className="min-h-screen p-8 animate-pulse">
      <div className="max-w-7xl mx-auto">
        <div className="h-12 w-64 bg-card rounded mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-40 bg-card rounded-2xl"></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-6 animate-pulse">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="h-6 w-48 bg-background rounded mb-2"></div>
              <div className="h-4 w-32 bg-background rounded"></div>
            </div>
            <div className="w-20 h-20 bg-background rounded-full"></div>
          </div>
          <div className="h-4 w-full bg-background rounded mb-2"></div>
          <div className="h-4 w-3/4 bg-background rounded mb-4"></div>
          <div className="flex gap-2">
            <div className="h-8 w-20 bg-background rounded-full"></div>
            <div className="h-8 w-20 bg-background rounded-full"></div>
            <div className="h-8 w-20 bg-background rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
