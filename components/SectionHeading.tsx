"use client";

import { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  children,
  className = "",
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <Tag
      className={`font-heading font-bold uppercase tracking-wide text-nw-gold ${className}`}
    >
      {children}
    </Tag>
  );
}
