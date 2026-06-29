import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { InquireButton } from "@/components/InquireButton";
import { PreRollTube, RoundContainer } from "@/components/ProductPlaceholders";

export default function CuredResinDabsPage() {
  return (
    <PageShell brandMark="network">
      <SectionHeading className="text-xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8">
        CURED RESIN DABS & SINGLE PREROLLS
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left column */}
        <div className="space-y-6">
          <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 flex-wrap">
            <PreRollTube color="#f5f0e6" label="LEMON HAZE" />
            <PreRollTube color="#f5f0e6" label="PERMANENT MARKER" />
            <PreRollTube color="#f5f0e6" label="E LA LA" />
            <PreRollTube color="#f5f0e6" label="LEMON HAZE" />
            <PreRollTube color="#f5f0e6" label="PREROLL" />
            <PreRollTube color="#f5f0e6" label="PREROLL" />
          </div>

          <div>
            <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold mb-2">
              The Network: 2G Cured Resin Dabs
            </h2>
            <p className="text-2xl sm:text-3xl font-heading text-nw-gold mb-4">
              $8
            </p>
            <p className="text-base sm:text-lg text-nw-cream/90 mb-4">
              Crafted from premium material. The Network Cured Resin dabs
              deliver bold flavor and balanced potency to every hit. A reliable,
              accessible option designed for daily enjoyment.
            </p>
            <p className="text-base sm:text-lg text-nw-cream/90 mb-4">
              12 units - $96 per case
            </p>
            <InquireButton />
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold">
            The Network: Strain Specific 1G Prerolls
          </h2>
          <p className="text-2xl sm:text-3xl font-heading text-nw-gold">$1</p>
          <p className="text-base sm:text-lg text-nw-cream/90">
            Individually packaged 1G Prerolls provide a convenient, ready-to-enjoy
            option for any customer.
          </p>
          <p className="text-base sm:text-lg text-nw-cream/90">
            Tubed, Labeled & Ready For Sale
          </p>

          <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4 pt-4 flex-wrap">
            <RoundContainer label="LEMON HAZE" color="#f5f0e6" />
            <RoundContainer label="PERMANENT MARKER" color="#f5f0e6" />
            <RoundContainer label="E LA LA" color="#f5f0e6" />
            <RoundContainer label="CURED" color="#f5f0e6" />
            <RoundContainer label="CURED" color="#f5f0e6" />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
