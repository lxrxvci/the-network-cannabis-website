"use client";

interface Flavor {
  name: string;
  color: string;
  icon: "berry" | "citrus" | "tropical" | "dessert" | "melon" | "grape" | "herbal" | "generic";
}

interface FlavorGridProps {
  flavors: Flavor[];
}

function FlavorIcon({ icon, color }: { icon: Flavor["icon"]; color: string }) {
  const stroke = color;
  switch (icon) {
    case "berry":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-10 sm:h-10">
          <circle cx="14" cy="22" r="6" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="26" cy="22" r="6" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="20" cy="14" r="6" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <path d="M20 8 L20 4" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "citrus":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-10 sm:h-10">
          <circle cx="20" cy="20" r="10" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <path d="M20 10 L20 30 M10 20 L30 20 M13 13 L27 27 M13 27 L27 13" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    case "tropical":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-10 sm:h-10">
          <ellipse cx="20" cy="20" rx="12" ry="8" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <path d="M20 12 L20 28" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    case "dessert":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-10 sm:h-10">
          <path d="M10 28 Q20 10 30 28 Z" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <path d="M12 24 Q20 14 28 24" stroke={stroke} strokeWidth="1" fill="none" />
        </svg>
      );
    case "melon":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-10 sm:h-10">
          <path d="M6 20 Q20 6 34 20 Q20 34 6 20 Z" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="20" cy="20" r="4" fill={stroke} fillOpacity="0.5" />
        </svg>
      );
    case "grape":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-10 sm:h-10">
          <circle cx="14" cy="16" r="5" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="26" cy="16" r="5" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="20" cy="26" r="5" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <path d="M20 6 L20 11" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "herbal":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-10 sm:h-10">
          <path d="M20 32 Q12 22 20 8 Q28 22 20 32 Z" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
          <path d="M20 32 L20 14" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-10 sm:h-10">
          <circle cx="20" cy="20" r="10" fill={color} fillOpacity="0.3" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
  }
}

export function FlavorGrid({ flavors }: FlavorGridProps) {
  return (
    <div>
      <div className="inline-block bg-nw-teal text-white font-heading font-semibold tracking-widest text-sm px-4 py-1.5 rounded-sm mb-4">
        FLAVORS
      </div>
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
        {flavors.map((flavor, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center bg-white rounded-sm p-2 sm:p-3 text-center"
          >
            <div className="mb-1.5 sm:mb-2">
              <FlavorIcon icon={flavor.icon} color={flavor.color} />
            </div>
            <span
              className="text-[10px] sm:text-xs font-bold uppercase tracking-wide"
              style={{ color: flavor.color }}
            >
              {flavor.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
