import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { InquireButton } from "@/components/InquireButton";
import { PreRollTube, RoundContainer } from "@/components/ProductPlaceholders";

export default function LiveResinDabsPage() {
  return (
    <PageShell brandMark="phlame">
      <SectionHeading className="text-xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8">
        LIVE RESIN DABS & 28PK 1G PREROLLS
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left column */}
        <div className="space-y-6">
          <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 flex-wrap">
            <PreRollTube color="#c23b3b" label="SATIVA" />
            <RoundContainer label="TALLBOY" color="#c23b3b" />
            <RoundContainer label="TALLBOY" color="#2d7a4a" />
            <PreRollTube color="#2d7a4a" label="HYBRID" />
            <PreRollTube color="#4a2c6a" label="INDICA" />
            <PreRollTube color="#f5f0e6" label="PREROLL" />
            <PreRollTube color="#4a2c6a" label="PREROLL" />
          </div>

          <div>
            <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold mb-2">
              Phlame: 2G Live Resin Dabs
            </h2>
            <p className="text-2xl sm:text-3xl font-heading text-nw-gold mb-4">
              $12
            </p>
            <p className="text-base sm:text-lg text-nw-cream/90 mb-4">
              Crafted from fresh-frozen flower, our 2G Live Resin dabs deliver
              vibrant terpene flavor, smooth consistency, and true-to-strain
              effects in every jar.
            </p>
            <p className="text-base sm:text-lg text-nw-cream/90 mb-4">
              12 units - $144 per case
            </p>
            <InquireButton />
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <h2 className="font-heading text-2xl sm:text-3xl text-nw-gold">
            Phlame Tallboy: 28PK 1G Prerolls
          </h2>
          <p className="text-2xl sm:text-3xl font-heading text-nw-gold">$24</p>
          <p className="text-base sm:text-lg text-nw-cream/90">
            A full ounce of premium indoor flower, expertly rolled and ready to
            enjoy — perfect for sharing, stocking up, or everyday sessions.
          </p>
          <p className="text-base sm:text-lg text-nw-cream/90">
            12 units - $288 per case
          </p>

          <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4 pt-4 flex-wrap">
            <RoundContainer label="SATIVA" color="#c29a2d" />
            <RoundContainer label="HYBRID" color="#2d9a5a" />
            <RoundContainer label="INDICA" color="#5a3a9a" />
            <RoundContainer label="SATIVA" color="#c29a2d" />
            <RoundContainer label="INDICA" color="#5a3a9a" />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
