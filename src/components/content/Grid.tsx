import { type ReactNode } from "react";

type GridProps = {
  children: ReactNode;
  cols?: 1 | 2 | 3 | 4;
  className?: string;
};

const colsMap: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
};

/**
 * Grid — responsive card/content grid.
 * Uses the standard 1→2→N responsive breakpoint pattern.
 */
export function Grid({
  children,
  cols = 3,
  className = "",
}: GridProps) {
  const colsClass = colsMap[cols] ?? colsMap[3];

  return (
    <div className={`grid ${colsClass} gap-8 ${className}`}>
      {children}
    </div>
  );
}