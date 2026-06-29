import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureList } from "@/components/FeatureList";
import { InquireButton } from "@/components/InquireButton";
import { BatteryDevice, BatteryDetail, VapeBox } from "@/components/ProductPlaceholders";

export default function VoltBatteryPage() {
  return (
    <PageShell brandMark="phlame">
      <SectionHeading className="text-xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8">
        510 THREAD VARIAL VOLTAGE BATTERY
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left column */}
        <div className="space-y-6">
          <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-6 flex-wrap">
            <VapeBox color="#3a1a1a" label="VOLT" className="h-40 sm:h-52" />
            <BatteryDevice className="h-44 sm:h-56" />
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4 flex-wrap">
            <BatteryDetail className="h-28 sm:h-36" />
            <BatteryDetail className="h-28 sm:h-36" />
            <BatteryDetail className="h-28 sm:h-36" />
          </div>

          <p className="font-heading text-xl sm:text-2xl text-nw-gold italic text-center sm:text-left">
            — dial it in, turn it up, stay powered.
          </p>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <h2 className="font-heading text-xl sm:text-2xl text-nw-gold">
            The Best Battery in the Game!
          </h2>

          <div>
            <p className="font-heading text-2xl sm:text-3xl text-nw-gold">
              Phlame <span className="italic text-nw-teal">VOLT</span>
            </p>
            <p className="text-sm text-nw-cream/80">
              510 Thread 650mAh Varial Voltage Battery
            </p>
            <p className="text-2xl sm:text-3xl font-heading text-nw-gold mt-1">
              $11.50
            </p>
          </div>

          <p className="text-base sm:text-lg text-nw-cream/90">
            Power meets precision with the Phlame VOLT™ 650mAh Varial Voltage
            Battery — premium, high-performance vape battery engineered for
            exact control and consistent results.
          </p>
          <p className="text-base sm:text-lg text-nw-cream/90">
            At the core of the VOLT is a smooth-turn spinner dial located at the
            base of the battery, allowing users to fine-tune variable voltage
            from 2.0V to 4.0V. Built with universal 510 precision, VOLT is
            compatible with virtually all 510 cartridges.
          </p>

          <h3 className="font-heading text-lg sm:text-xl text-nw-gold mt-4">
            Key Features:
          </h3>
          <FeatureList
            items={[
              "650mAh high-capacity battery",
              "Variable voltage battery: 2.0V – 4.0V",
              "Precision spinner dial for easy adjustment",
              "Universal 510-thread compatibility",
              "USB-C charging for fast, efficient power-ups",
              "Premium build with high-performance output",
            ]}
          />

          <p className="text-base sm:text-lg text-nw-cream/90">
            10 units - $115 per case
          </p>
          <InquireButton />
        </div>
      </div>
    </PageShell>
  );
}
