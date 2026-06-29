"use client";

interface FeatureListProps {
  items: string[];
  className?: string;
}

export function FeatureList({ items, className = "" }: FeatureListProps) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3 text-nw-cream/90">
          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-nw-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
