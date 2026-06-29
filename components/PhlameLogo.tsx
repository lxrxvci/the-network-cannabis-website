"use client";

interface PhlameLogoProps {
  className?: string;
}

export function PhlameLogo({ className = "h-12 w-auto" }: PhlameLogoProps) {
  return (
    <svg
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Phlame Cannabis logo"
    >
      {/* Flame icon */}
      <path
        d="M30 8 C30 8 18 22 18 36 C18 44 24 50 30 52 C36 50 42 44 42 36 C42 22 30 8 30 8 Z M30 18 C30 18 36 28 36 36 C36 40 33 44 30 45 C27 44 24 40 24 36 C24 28 30 18 30 18 Z"
        fill="#e8dcb5"
      />
      <path
        d="M30 24 C30 24 26 32 26 37 C26 40 28 42 30 43 C32 42 34 40 34 37 C34 32 30 24 30 24 Z"
        fill="#f5f0e6"
      />
      <text
        x="55"
        y="35"
        fill="#f5f0e6"
        fontFamily="var(--font-oswald), sans-serif"
        fontSize="26"
        fontWeight="600"
        letterSpacing="2"
      >
        PHLÂME
      </text>
      <text
        x="55"
        y="52"
        fill="#e8dcb5"
        fontFamily="var(--font-inter), sans-serif"
        fontSize="10"
        fontWeight="500"
        letterSpacing="4"
      >
        CANNABIS
      </text>
    </svg>
  );
}
