"use client";

interface LovePodLogoProps {
  className?: string;
}

export function LovePodLogo({ className = "h-12 w-auto" }: LovePodLogoProps) {
  return (
    <svg
      viewBox="0 0 220 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Love Pod logo"
    >
      <text
        x="10"
        y="40"
        fill="#e8dcb5"
        fontFamily="var(--font-oswald), sans-serif"
        fontSize="32"
        fontWeight="700"
        fontStyle="italic"
        letterSpacing="1"
      >
        LOVE POD
      </text>
    </svg>
  );
}
