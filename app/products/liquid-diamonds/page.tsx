import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureList } from "@/components/FeatureList";
import { InquireButton } from "@/components/InquireButton";
import { VapeBox } from "@/components/ProductPlaceholders";

export default function LiquidDiamondsPage() {
  return (
    <PageShell brandMark="phlame">
      <SectionHeading className="text-xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8">
        LIQUID DIAMONDS ALL-IN-ONE DISPOSABLES
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left column */}
        <div className="space-y-6">
          <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4">
            <VapeBox color="#c75b2a" label="SATIVA" className="h-44 sm:h-56" />
            <VapeBox color="#2d7a4a" label="HYBRID" className="h-44 sm:h-56" />
            <VapeBox color="#4a2c6a" label="INDICA" className="h-44 sm:h-56" />
          </div>

          <div>
            <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold mb-2">
              Phlame: 2G Liquid Diamonds Product Details
            </h2>
            <p className="text-2xl sm:text-3xl font-heading text-nw-gold mb-4">
              $ Coming Soon
            </p>
            <FeatureList
              items={[
                "Ultra-Pure Potency & Bold Flavor",
                "Sleek, Rechargeable All-In-One",
                "ALWAYS 100% Cannabis-Derived, Never Any Additives",
              ]}
              className="mb-4"
            />
            <p className="text-base sm:text-lg text-nw-cream/90 mb-4">
              Units - TBA
            </p>
            <InquireButton>Inquire About Wholesale and Bulk Pricing</InquireButton>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold">
            COMING SOON... (Wholesale Inquiries)
          </h2>
          <p className="text-base sm:text-lg text-nw-cream/90">
            Ultra-pure potency and bold flavor in a sleek, rechargeable design —
            uncompromised quality.
          </p>
          <FeatureList
            items={[
              "Units - TBA (Call for Case Quantities)",
              "Case Price - TBA",
            ]}
          />
          <InquireButton>Inquire About Wholesale and Bulk Pricing</InquireButton>

          <div className="flex items-center justify-center gap-3 sm:gap-4 pt-6">
            <VapeBox color="#c75b2a" label="SATIVA" className="h-36 sm:h-48" />
            <VapeBox color="#2d7a4a" label="HYBRID" className="h-36 sm:h-48" />
            <VapeBox color="#4a2c6a" label="INDICA" className="h-36 sm:h-48" />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
