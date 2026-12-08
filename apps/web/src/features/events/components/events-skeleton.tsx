export function EventsSkeleton() {
  return (
    <ul aria-hidden className="divide-y divide-line border-t border-line">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i} className="flex items-center gap-6 py-6">
          <div className="w-16 shrink-0 space-y-2">
            <div className="h-3 w-8 animate-pulse rounded bg-surface" />
            <div className="h-9 w-10 animate-pulse rounded bg-surface" />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-6 w-2/3 animate-pulse rounded bg-surface" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-surface" />
          </div>
          <div className="h-9 w-28 shrink-0 animate-pulse rounded-full bg-surface" />
        </li>
      ))}
    </ul>
  );
}
