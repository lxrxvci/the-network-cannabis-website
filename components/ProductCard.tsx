"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface ProductCardProps {
  href: string;
  title: string;
  subtitle?: string;
  price?: string;
  children?: ReactNode;
  image?: ReactNode;
  badge?: string;
}

export function ProductCard({
  href,
  title,
  subtitle,
  price,
  children,
  image,
  badge,
}: ProductCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-lg bg-white/5 border border-white/10 p-4 sm:p-5 hover:bg-white/10 hover:border-nw-gold/30 transition-all"
    >
      <div className="relative flex flex-col h-full">
        {badge && (
          <span className="absolute -top-2 -right-2 bg-nw-teal text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
            {badge}
          </span>
        )}
        {image && (
          <div className="mb-4 flex items-center justify-center h-40 sm:h-48">
            {image}
          </div>
        )}
        <div className="flex-1">
          <h3 className="font-heading text-lg sm:text-xl font-semibold text-nw-gold group-hover:text-white transition-colors">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-nw-cream/70 mt-1">{subtitle}</p>
          )}
          {price && (
            <p className="text-base font-semibold text-nw-cream mt-2">
              {price}
            </p>
          )}
          {children && <div className="mt-3 text-sm text-nw-cream/80">{children}</div>}
        </div>
      </div>
    </Link>
  );
}
