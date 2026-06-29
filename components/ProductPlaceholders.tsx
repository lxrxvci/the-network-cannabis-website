"use client";

interface PlaceholderProps {
  className?: string;
  label?: string;
  color?: string;
  accentColor?: string;
}

export function VapeBox({
  className = "h-40 sm:h-52",
  label = "",
  color = "#4a2c6a",
  accentColor = "#e8dcb5",
}: PlaceholderProps) {
  return (
    <div className={`relative flex flex-col ${className}`} style={{ width: "auto", aspectRatio: "3/5" }}>
      <svg
        viewBox="0 0 120 200"
        className="h-full w-auto drop-shadow-lg"
        style={{ filter: "drop-shadow(0 10px 15px rgba(0,0,0,0.4))" }}
      >
        <defs>
          <linearGradient id={`boxGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#1a1025" />
          </linearGradient>
        </defs>
        <rect x="5" y="5" width="110" height="190" rx="8" fill={`url(#boxGrad-${color.replace("#", "")})`} stroke={accentColor} strokeWidth="1.5" />
        <circle cx="60" cy="40" r="14" fill={accentColor} fillOpacity="0.2" stroke={accentColor} strokeWidth="1" />
        <text x="60" y="44" textAnchor="middle" fill={accentColor} fontSize="10" fontWeight="bold">
          PHLÂME
        </text>
        {label && (
          <>
            <rect x="20" y="100" width="80" height="30" rx="4" fill="white" fillOpacity="0.15" />
            <text x="60" y="120" textAnchor="middle" fill={accentColor} fontSize="9" fontWeight="600">
              {label}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}

export function VapeDevice({
  className = "h-32 sm:h-44",
  color = "#c0c0c0",
}: PlaceholderProps) {
  return (
    <div className={`relative ${className}`} style={{ width: "auto", aspectRatio: "1/4" }}>
      <svg
        viewBox="0 0 60 240"
        className="h-full w-auto drop-shadow-lg"
      >
        <rect x="10" y="5" width="40" height="230" rx="20" fill={color} stroke="#888" strokeWidth="1" />
        <rect x="18" y="40" width="24" height="60" rx="4" fill="#1a1a1a" />
        <rect x="20" y="180" width="20" height="8" rx="2" fill="#333" />
      </svg>
    </div>
  );
}

export function VapeCart({
  className = "h-28 sm:h-36",
  color = "#d4af37",
}: PlaceholderProps) {
  return (
    <div className={`relative ${className}`} style={{ width: "auto", aspectRatio: "1/5" }}>
      <svg viewBox="0 0 40 200" className="h-full w-auto drop-shadow-lg">
        <rect x="8" y="30" width="24" height="140" rx="10" fill={color} stroke="#fff" strokeWidth="1" fillOpacity="0.9" />
        <rect x="12" y="5" width="16" height="30" rx="2" fill="#222" />
        <rect x="14" y="170" width="12" height="25" rx="2" fill="#c0c0c0" />
      </svg>
    </div>
  );
}

export function RoundContainer({
  className = "h-24 sm:h-32",
  label = "",
  color = "#1a2e23",
}: PlaceholderProps) {
  return (
    <div className={`relative ${className}`} style={{ width: "auto", aspectRatio: "1/1" }}>
      <svg viewBox="0 0 120 120" className="h-full w-auto drop-shadow-lg">
        <circle cx="60" cy="60" r="55" fill={color} stroke="#e8dcb5" strokeWidth="2" />
        <circle cx="60" cy="60" r="42" fill="#f5f0e6" fillOpacity="0.9" />
        {label && (
          <text x="60" y="58" textAnchor="middle" fill={color} fontSize="10" fontWeight="bold">
            {label.length > 10 ? label.slice(0, 10) + "..." : label}
          </text>
        )}
        <text x="60" y="78" textAnchor="middle" fill="#1a2e23" fontSize="8" fontWeight="600">
          PHLÂME
        </text>
      </svg>
    </div>
  );
}

export function PreRollTube({
  className = "h-36 sm:h-48",
  color = "#1a2e23",
  label = "",
}: PlaceholderProps) {
  return (
    <div className={`relative ${className}`} style={{ width: "auto", aspectRatio: "1/6" }}>
      <svg viewBox="0 0 50 240" className="h-full w-auto drop-shadow-lg">
        <rect x="8" y="5" width="34" height="230" rx="4" fill={color} stroke="#e8dcb5" strokeWidth="1" />
        <rect x="12" y="40" width="26" height="120" rx="2" fill="#f5f0e6" fillOpacity="0.95" />
        {label && (
          <text x="25" y="75" textAnchor="middle" fill={color} fontSize="7" fontWeight="bold" transform="rotate(-90 25 100)">
            {label.toUpperCase()}
          </text>
        )}
      </svg>
    </div>
  );
}

export function BatteryDevice({
  className = "h-36 sm:h-48",
}: PlaceholderProps) {
  return (
    <div className={`relative ${className}`} style={{ width: "auto", aspectRatio: "1/5" }}>
      <svg viewBox="0 0 50 220" className="h-full w-auto drop-shadow-lg">
        <defs>
          <linearGradient id="batteryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2a1a1a" />
            <stop offset="50%" stopColor="#4a2c2c" />
            <stop offset="100%" stopColor="#2a1a1a" />
          </linearGradient>
        </defs>
        <rect x="8" y="5" width="34" height="210" rx="6" fill="url(#batteryGrad)" stroke="#e8dcb5" strokeWidth="1" />
        <circle cx="25" cy="45" r="8" fill="#e8dcb5" fillOpacity="0.3" stroke="#e8dcb5" strokeWidth="1" />
        <text x="25" y="48" textAnchor="middle" fill="#e8dcb5" fontSize="5" fontWeight="bold">
          VOLT
        </text>
        <rect x="15" y="160" width="20" height="6" rx="2" fill="#333" />
        <path d="M28 163 L24 167 L30 167 L26 171" fill="none" stroke="#e8dcb5" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function BatteryDetail({
  className = "h-24 sm:h-32",
}: PlaceholderProps) {
  return (
    <div className={`relative ${className}`} style={{ width: "auto", aspectRatio: "1/1" }}>
      <svg viewBox="0 0 120 120" className="h-full w-auto drop-shadow-lg">
        <circle cx="60" cy="60" r="55" fill="#2a1a1a" stroke="#e8dcb5" strokeWidth="2" />
        <circle cx="60" cy="60" r="25" fill="none" stroke="#e8dcb5" strokeWidth="2" />
        <path d="M60 45 L60 60 L72 60" stroke="#e8dcb5" strokeWidth="2" fill="none" />
        <text x="60" y="100" textAnchor="middle" fill="#e8dcb5" fontSize="9" fontWeight="bold">
          2.0V - 4.0V
        </text>
      </svg>
    </div>
  );
}

export function LovePodPackage({
  className = "h-44 sm:h-56",
}: PlaceholderProps) {
  return (
    <div className={`relative ${className}`} style={{ width: "auto", aspectRatio: "3/5" }}>
      <svg viewBox="0 0 120 200" className="h-full w-auto drop-shadow-lg">
        <defs>
          <linearGradient id="loveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6a2c7a" />
            <stop offset="50%" stopColor="#c43e8a" />
            <stop offset="100%" stopColor="#2a1a4a" />
          </linearGradient>
        </defs>
        <rect x="5" y="5" width="110" height="190" rx="8" fill="url(#loveGrad)" stroke="#e8dcb5" strokeWidth="1.5" />
        <path d="M60 50 C45 35 25 55 25 75 C25 100 60 130 60 130 C60 130 95 100 95 75 C95 55 75 35 60 50 Z" fill="#e8dcb5" fillOpacity="0.9" />
        <text x="60" y="155" textAnchor="middle" fill="#e8dcb5" fontSize="10" fontWeight="bold">
          LOVE POD
        </text>
        <text x="60" y="170" textAnchor="middle" fill="#e8dcb5" fontSize="7">
          ALL-IN-ONE
        </text>
      </svg>
    </div>
  );
}
