"use client";

import Link from "next/link";

interface InquireButtonProps {
  href?: string;
  className?: string;
  children?: React.ReactNode;
}

export function InquireButton({
  href = "/contact/",
  className = "",
  children = "Inquire About Bulk Pricing",
}: InquireButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-block font-heading text-lg sm:text-xl font-medium text-nw-gold hover:text-white transition-colors underline underline-offset-4 decoration-nw-gold/50 hover:decoration-white ${className}`}
    >
      {children}
    </Link>
  );
}
