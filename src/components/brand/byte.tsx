import { cn } from "@/lib/utils";

/** A rounded block with its offset sky layer: the brand's core shape. Size it with `size-*`. */
export function Byte({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative inline-block size-4 shrink-0", className)}>
      <span className="absolute inset-0 translate-1/4 rounded-[25%] bg-sky" />
      <span className="absolute inset-0 rounded-[25%] bg-cobalt-500" />
    </span>
  );
}

const PATTERNS = {
  letter: "111100100010111100100010111100000000",
  stack: "000000001100011110111111011110001100",
  path: "100000110000011000001100000110000011",
  grid: "101010010101101010010101101010010101",
  bracket: "001100010000100000100000010000001100",
};

export type BytePattern = keyof typeof PATTERNS;

/** Cells drop in one by one, like the byte landing in the mark. */
export function ByteField({ pattern }: { pattern: BytePattern }) {
  return (
    <div aria-hidden="true" className="grid w-full grid-cols-6 gap-2 sm:gap-3">
      {[...PATTERNS[pattern]].map((cell, index) => (
        <span
          key={index}
          className="relative aspect-square animate-drop transition-transform duration-base ease-out-quint hover:-translate-y-1.5"
          style={{ animationDelay: `${300 + (index % 6) * 50 + Math.floor(index / 6) * 70}ms` }}
        >
          {cell === "1" ? (
            <>
              <span className="absolute inset-0 translate-[14%] rounded-[22%] bg-sky dark:bg-accent" />
              <span
                className={cn(
                  "absolute inset-0 rounded-[22%]",
                  index % 7 === 0 ? "bg-navy dark:bg-sky" : "bg-cobalt-500",
                )}
              />
            </>
          ) : (
            <span className="absolute inset-[38%] rounded-full bg-ice dark:bg-border" />
          )}
        </span>
      ))}
    </div>
  );
}
