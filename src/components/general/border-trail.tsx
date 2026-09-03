"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

type BorderTrailProps = {
  className?: string;
  size?: number;
  delay?: number;
  style?: CSSProperties;
  children?: ReactNode;
};

export function BorderTrail({
  className,
  style,
  children,
}: BorderTrailProps) {
  return (
    <div className={cn("relative z-0 rounded-xl p-[1px] overflow-hidden bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 shadow-sm", className)} style={style}>
      {/* Wrapped content */}
      <div className="relative z-10 rounded-[inherit] bg-background">
        {children}
      </div>
    </div>
  );
}

export default BorderTrail;
