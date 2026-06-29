import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { InquireButton } from "@/components/InquireButton";
import { VapeBox, VapeCart } from "@/components/ProductPlaceholders";

export default function ResinCartsPage() {
  return (
    <PageShell brandMark="phlame">
      <SectionHeading className="text-xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8">
        LIVE RESIN & CURED RESIN 510 THREAD CARTS
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left column */}
        <div className="space-y-6">
          <div className="flex items-center justify-center sm:justify-start gap-1 sm:gap-2">
            <VapeBox color="#e07b39" label="ORANGE RESIN" className="h-36 sm:h-48" />
            <VapeCart color="#e07b39" />
            <VapeBox color="#c23b3b" label="RED RESIN" className="h-36 sm:h-48" />
            <VapeCart color="#c23b3b" />
            <VapeBox color="#7a3b9a" label="PURPLE RESIN" className="h-36 sm:h-48" />
            <VapeCart color="#7a3b9a" />
            <VapeBox color="#3a9a5a" label="GREEN RESIN" className="h-36 sm:h-48" />
            <VapeCart color="#3a9a5a" />
            <VapeBox color="#5a3a9a" label="DARK PURPLE" className="h-36 sm:h-48" />
            <VapeCart color="#5a3a9a" />
          </div>

          <div>
            <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold mb-2">
              Phlame: Live Resin 510 Thread Vape Cart
            </h2>
            <p className="text-2xl sm:text-3xl font-heading text-nw-gold mb-4">
              Price $12.50
            </p>
            <p className="text-base sm:text-lg text-nw-cream/90 mb-4">
              Terpene-rich live resin made from fresh-frozen flower for smooth
              hits and true strain flavor.
            </p>
            <p className="text-base sm:text-lg text-nw-cream/90 mb-4">
              12 units - $150 per case
            </p>
            <InquireButton />
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold">
            Phlame: Cured Resin 510 Thread Vape Cart
          </h2>
          <p className="text-2xl sm:text-3xl font-heading text-nw-gold">
            Price $7.50
          </p>
          <p className="text-base sm:text-lg text-nw-cream/90">
            A perfect balance of flavor, potency, and value — our cured resin
            carts are built for everyday enjoyment without compromise.
          </p>
          <p className="text-base sm:text-lg text-nw-cream/90">
            20 units - $150 per case
          </p>

          <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-6 pt-4">
            <VapeBox color="#6a2c7a" label="WEDDING CAKE" className="h-40 sm:h-52" />
            <VapeBox color="#c43e8a" label="LIVE RESIN" className="h-40 sm:h-52" />
            <VapeCart color="#c43e8a" />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
