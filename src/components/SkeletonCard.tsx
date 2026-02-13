interface SkeletonCardProps {
  lines?: number;
}

export default function SkeletonCard({ lines = 3 }: SkeletonCardProps) {
  return (
    <div className="p-4 rounded-lg bg-obsidian-200/30 border border-obsidian-300">
      <div className="space-y-3">
        {/* Header skeleton */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded skeleton-gradient" />
            <div className="h-4 w-32 rounded skeleton-gradient" />
          </div>
          <div className="h-4 w-10 rounded skeleton-gradient" />
        </div>

        {/* Description lines */}
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={`h-3 rounded skeleton-gradient ${
              i === lines - 1 ? 'w-3/4' : 'w-full'
            }`}
          />
        ))}

        {/* Footer skeleton */}
        <div className="flex items-center justify-between pt-2">
          <div className="h-3 w-20 rounded skeleton-gradient" />
          <div className="h-6 w-16 rounded skeleton-gradient" />
        </div>
      </div>
    </div>
  );
}
