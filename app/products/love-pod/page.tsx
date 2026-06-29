import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { FlavorGrid } from "@/components/FlavorGrid";
import { InquireButton } from "@/components/InquireButton";
import { LovePodPackage, VapeDevice } from "@/components/ProductPlaceholders";

const lovePodFlavors = [
  { name: "WHITE WIDOW", color: "#2d5a3d", icon: "herbal" as const },
  { name: "MAUI WOWIES", color: "#c23b5a", icon: "berry" as const },
  { name: "Green Apple", color: "#5a9a2d", icon: "citrus" as const },
  { name: "Blueberry", color: "#3a4a9a", icon: "berry" as const },
  { name: "MELON BLAST", color: "#c24b3b", icon: "melon" as const },
  { name: "Mojito", color: "#3a7a5a", icon: "citrus" as const },
  { name: "LIME SORBET", color: "#7a9a2d", icon: "citrus" as const },
  { name: "Blue Dream", color: "#3a5a9a", icon: "berry" as const },
  { name: "PINEAPPLE", color: "#c29a2d", icon: "tropical" as const },
  { name: "Strawbanna", color: "#c2a02d", icon: "tropical" as const },
  { name: "LEMON LOVE", color: "#c2a82d", icon: "citrus" as const },
  { name: "DURBAN POISON", color: "#5a7a3a", icon: "herbal" as const },
  { name: "GUAVA FREEZE", color: "#c25a6a", icon: "tropical" as const },
  { name: "KEY LIME PIE", color: "#9aa82d", icon: "dessert" as const },
  { name: "GELATO", color: "#5a9a8a", icon: "dessert" as const },
  { name: "SUPER SOUR DIESEL", color: "#9a3a3a", icon: "herbal" as const },
  { name: "BOMB POPS", color: "#3a6a9a", icon: "dessert" as const },
  { name: "PINK LEMONADE", color: "#c25a8a", icon: "citrus" as const },
  { name: "G.M.O", color: "#7a7a3a", icon: "herbal" as const },
  { name: "VERY CHERRY MEBEL", color: "#9a2a2a", icon: "berry" as const },
  { name: "Lightning Lime", color: "#5a9a3a", icon: "citrus" as const },
  { name: "GRAPE", color: "#5a3a7a", icon: "grape" as const },
  { name: "Garlic Cookie", color: "#7a6a4a", icon: "herbal" as const },
  { name: "THE JACK", color: "#c28a2d", icon: "citrus" as const },
];

export default function LovePodPage() {
  return (
    <PageShell brandMark="lovepod">
      <SectionHeading className="text-xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8">
        ALL-IN-ONE DISPOSABLE VAPE
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left column */}
        <div>
          <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-6 mb-6">
            <LovePodPackage className="h-48 sm:h-64" />
            <LovePodPackage className="h-48 sm:h-64" />
            <VapeDevice className="h-40 sm:h-52" />
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold">
              LOVE POD All-In-One Disposable 2G Vape
            </h2>
            <p className="text-2xl sm:text-3xl font-heading text-nw-gold">$15</p>
            <p className="text-base sm:text-lg text-nw-cream/90">
              Share the Love with our 2G All-In-One disposable. A smooth,
              convenient device that delivers full, consistent flavor in a sleek,
              modern form.
            </p>
            <p className="text-base sm:text-lg text-nw-cream/90">
              10 units - $150 per case
            </p>
            <InquireButton />
          </div>
        </div>

        {/* Right column */}
        <div>
          <FlavorGrid flavors={lovePodFlavors} />
        </div>
      </div>
    </PageShell>
  );
}
