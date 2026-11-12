import { cn } from "@/lib/cn";

/**
 * This week's hoop as a straight bar: a section per activity, filled with the crest's band once you've done it.
 * Done ones first, so it fills from the left.
 */
export function HoopBar({ total, done }: { total: number; done: number }) {
  if (total === 0) return null;
  return (
    <div
      role="img"
      aria-label={`${done} of ${total} done`}
      className="grid gap-1"
      style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: sections are interchangeable
          key={i}
          className={cn(
            "flex h-6 flex-col overflow-hidden first:rounded-l-lg last:rounded-r-lg",
            i >= done && "border-2 border-dashed border-white/40",
          )}
        >
          {i < done && (
            <>
              <span className="h-1.5 bg-white" />
              <span className="flex-1 bg-red" />
              <span className="h-1.5 bg-white" />
            </>
          )}
        </span>
      ))}
    </div>
  );
}
