"use client";

export function BackgroundEffects() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Tree silhouettes */}
      <div className="absolute inset-0 tree-pattern opacity-70" />

      {/* Network connection lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f5f0e6" stopOpacity="0" />
            <stop offset="50%" stopColor="#f5f0e6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f5f0e6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 50 Q 25 30, 50 55 T 100 45"
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="0.5"
        />
        <path
          d="M0 60 Q 30 75, 60 50 T 100 65"
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="0.5"
        />
      </svg>

      {/* Glowing nodes */}
      <div className="absolute top-[45%] left-[10%] w-2 h-2 rounded-full bg-nw-gold/80 node-glow" />
      <div className="absolute top-[55%] right-[15%] w-2 h-2 rounded-full bg-nw-gold/80 node-glow" />
      <div className="absolute bottom-[30%] left-[25%] w-1.5 h-1.5 rounded-full bg-nw-gold/60 node-glow" />
      <div className="absolute bottom-[35%] right-[30%] w-1.5 h-1.5 rounded-full bg-nw-gold/60 node-glow" />
    </div>
  );
}
