"use client";

import { ReactNode } from "react";

interface ProductImageShowcaseProps {
  children: ReactNode;
  className?: string;
}

export function ProductImageShowcase({
  children,
  className = "",
}: ProductImageShowcaseProps) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-4 sm:gap-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function ProductImageBox({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-lg bg-white/5 p-3 sm:p-4 min-h-[140px] sm:min-h-[180px] ${className}`}
    >
      {children}
    </div>
  );
}
