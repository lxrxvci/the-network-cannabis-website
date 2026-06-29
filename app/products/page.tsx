import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import {
  VapeBox,
  VapeDevice,
  VapeCart,
  RoundContainer,
  PreRollTube,
  BatteryDevice,
  LovePodPackage,
} from "@/components/ProductPlaceholders";

export default function ProductsCatalog() {
  return (
    <PageShell brandMark="network">
      <SectionHeading className="text-2xl sm:text-4xl lg:text-5xl mb-4">
        2026 PRODUCT CATALOG
      </SectionHeading>

      <div className="mb-8 sm:mb-10">
        <h2 className="font-heading text-xl sm:text-2xl text-nw-gold mb-2">
          Our Product Lineup
        </h2>
        <p className="text-sm sm:text-base text-nw-cream/90 max-w-3xl">
          Featuring our family of brands and a growing lineup of full-spectrum,
          Oregon-crafted cannabis products. From fresh-frozen live resin to
          premium All-In-One devices, we remain committed to quality, integrity,
          and the success of our retail partners.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <ProductCard
          href="/products/love-pod/"
          title="LOVE POD"
          subtitle="All-In-One Disposable 2G Vape"
          price="$15"
          image={<LovePodPackage className="h-36 sm:h-44" />}
        >
          Share the Love with our 2G All-In-One disposable. Sleek, convenient,
          and full of consistent flavor.
        </ProductCard>

        <ProductCard
          href="/products/liquid-diamonds/"
          title="Phlame Liquid Diamonds"
          subtitle="All-In-One Disposables"
          price="Coming Soon"
          image={
            <div className="flex gap-2">
              <VapeBox color="#c75b2a" label="SATIVA" className="h-32 sm:h-40" />
              <VapeBox color="#2d7a4a" label="HYBRID" className="h-32 sm:h-40" />
              <VapeBox color="#4a2c6a" label="INDICA" className="h-32 sm:h-40" />
            </div>
          }
          badge="NEW"
        >
          Ultra-pure potency and bold flavor in a sleek, rechargeable design.
        </ProductCard>

        <ProductCard
          href="/products/resin-carts/"
          title="Live & Cured Resin"
          subtitle="510 Thread Carts"
          price="$7.50 - $12.50"
          image={
            <div className="flex gap-1 items-end">
              <VapeCart color="#e07b39" />
              <VapeCart color="#c23b3b" />
              <VapeCart color="#7a3b9a" />
              <VapeCart color="#3a9a5a" />
              <VapeCart color="#5a3a9a" />
            </div>
          }
        >
          Terpene-rich live resin and balanced cured resin for everyday
          enjoyment.
        </ProductCard>

        <ProductCard
          href="/products/live-resin-dabs/"
          title="Live Resin Dabs & Prerolls"
          subtitle="2G Dabs · 28PK 1G Prerolls"
          price="$12 - $24"
          image={
            <div className="flex gap-3 items-end">
              <PreRollTube color="#4a1a5a" />
              <PreRollTube color="#1a5a4a" />
              <RoundContainer label="LIVE RESIN" color="#1a4a2e" />
            </div>
          }
        >
          Fresh-frozen flower crafted into vibrant dabs and full-ounce preroll
          packs.
        </ProductCard>

        <ProductCard
          href="/products/cured-resin-dabs/"
          title="Cured Resin Dabs & Prerolls"
          subtitle="2G Dabs · Single 1G Prerolls"
          price="$1 - $8"
          image={
            <div className="flex gap-3 items-end">
              <PreRollTube color="#2a2a2a" label="NETWORK" />
              <RoundContainer label="CURED" color="#2a2a2a" />
            </div>
          }
        >
          Reliable, accessible cured resin dabs and strain-specific single
          prerolls.
        </ProductCard>

        <ProductCard
          href="/products/volt-battery/"
          title="Phlame VOLT"
          subtitle="510 Thread Variable Voltage Battery"
          price="$11.50"
          image={<BatteryDevice className="h-36 sm:h-44" />}
        >
          The best battery in the game. 650mAh, variable voltage, USB-C
          charging.
        </ProductCard>
      </div>

      <div className="mt-8 sm:mt-10 rounded-lg bg-white/5 border border-white/10 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          <div className="flex-1">
            <h3 className="font-heading text-xl sm:text-2xl text-nw-gold mb-2">
              Premium All-In-One Device
            </h3>
            <p className="text-sm sm:text-base text-nw-cream/90">
              Premium All-In-One Device to growing lineup of full-spectrum,
              Oregon-crafted cannabis product assortment. Designed for
              consistency, flavor, and retailer success.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <VapeDevice className="h-32 sm:h-40" />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
