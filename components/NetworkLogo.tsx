"use client";

interface NetworkLogoProps {
  className?: string;
}

export function NetworkLogo({ className = "h-12 w-auto" }: NetworkLogoProps) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="The Network logo"
    >
      {/* Left tree */}
      <path
        d="M30 55 L38 30 L34 30 L42 10 L26 10 L34 30 L30 30 L38 55 Z"
        fill="currentColor"
      />
      {/* Right tree */}
      <path
        d="M82 55 L90 30 L86 30 L94 10 L78 10 L86 30 L82 30 L90 55 Z"
        fill="currentColor"
      />
      {/* Center tree */}
      <path
        d="M56 55 L64 28 L60 28 L68 6 L52 6 L60 28 L56 28 L64 55 Z"
        fill="currentColor"
      />
      {/* N letter / network lines */}
      <path
        d="M20 65 L40 65 L40 58 L44 58 L44 48 L48 48 L48 38 L52 38 L52 28 L56 28 L56 38 L60 38 L60 48 L64 48 L64 58 L68 58 L68 65 L100 65 L100 72 L20 72 Z"
        fill="currentColor"
      />
      <circle cx="44" cy="58" r="3" fill="#f5f0e6" />
      <circle cx="56" cy="28" r="3" fill="#f5f0e6" />
      <circle cx="68" cy="58" r="3" fill="#f5f0e6" />
    </svg>
  );
}

export function NetworkLogoLight({
  className = "h-12 w-auto",
}: NetworkLogoProps) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="The Network logo"
    >
      <path
        d="M30 55 L38 30 L34 30 L42 10 L26 10 L34 30 L30 30 L38 55 Z"
        fill="#f5f0e6"
      />
      <path
        d="M82 55 L90 30 L86 30 L94 10 L78 10 L86 30 L82 30 L90 55 Z"
        fill="#f5f0e6"
      />
      <path
        d="M56 55 L64 28 L60 28 L68 6 L52 6 L60 28 L56 28 L64 55 Z"
        fill="#f5f0e6"
      />
      <path
        d="M20 65 L40 65 L40 58 L44 58 L44 48 L48 48 L48 38 L52 38 L52 28 L56 28 L56 38 L60 38 L60 48 L64 48 L64 58 L68 58 L68 65 L100 65 L100 72 L20 72 Z"
        fill="#f5f0e6"
      />
      <circle cx="44" cy="58" r="3" fill="#1a2e23" />
      <circle cx="56" cy="28" r="3" fill="#1a2e23" />
      <circle cx="68" cy="58" r="3" fill="#1a2e23" />
    </svg>
  );
}
