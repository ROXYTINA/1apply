import { cn } from "./cn";

/** A placeholder bar in the place of something still loading. */
export const Skeleton = ({ className }: { className?: string }) => (
  <span aria-hidden="true" className={cn("skeleton block h-4 rounded-sm", className)} />
);

/** The shape of a card: a heading band and a few lines. */
export const SkeletonCard = ({ lines = 3 }: { lines?: number }) => (
  <div aria-hidden="true" className="panel overflow-hidden">
    <div className="border-b-2 border-ink px-5 py-5">
      <Skeleton className="h-6 w-1/2" />
    </div>
    <div className="flex flex-col gap-4 p-5">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={i % 2 === 0 ? "w-full" : "w-2/3"} />
      ))}
    </div>
  </div>
);
