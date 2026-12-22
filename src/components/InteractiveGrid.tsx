import React, { useId } from "react";

interface InteractiveGridProps {
  className?: string;
  density?: "dense" | "narrow" | "default";
}

/**
 * Clean, Static Minimal Grid Background.
 * - Completely stationary (non-responsive to mouse movements)
 * - Ultra-subtle, minimal hairline geometric grid
 * - Pure SVG pattern for razor-sharp rendering at 0% CPU overhead
 * - Harmonized with the minimal 3-color palette
 */
export const InteractiveGrid: React.FC<InteractiveGridProps> = ({
  className = "",
  density = "default",
}) => {
  const patternId = useId();
  // Spacing: finer reduced block pattern
  const size = density === "dense" ? 16 : density === "narrow" ? 20 : 24;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 radial-fade-grid select-none opacity-20 ${className}`}
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
          >
            {/* Subtle minimal square grid hairlines */}
            <path
              d={`M ${size} 0 L 0 0 0 ${size}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-slate-900/[0.045] dark:text-white/[0.045]"
            />
            {/* Minimal micro-dot at intersections for subtle precision */}
            <circle
              cx="0"
              cy="0"
              r="1"
              className="fill-slate-900/[0.12] dark:fill-white/[0.15]"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};

export default InteractiveGrid;
