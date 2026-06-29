import { PageShell } from "@/components/PageShell";

export default function About() {
  return (
    <PageShell brandMark="network">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <span className="inline-block bg-nw-teal/80 text-white font-heading font-semibold tracking-widest text-sm px-4 py-1.5 rounded-sm">
            ABOUT US
          </span>
        </div>

        <div className="space-y-5 sm:space-y-6 text-nw-cream/95 text-base sm:text-lg leading-relaxed">
          <p>
            We are The Network, a locally owned, family of cannabis brands
            dedicated to delivering exceptional products with integrity,
            consistency, and hands-on support. From the sleek, rechargeable Love
            Cannabis Love Pod All-In-One devices to Phlame&apos;s PURE live resin
            cartridges crafted from fresh-frozen, additive-free material, our
            portfolio is designed around full-spectrum flavor, dependable
            potency, and clean formulations you can stand behind.
          </p>
          <p>
            We&apos;re proud to support the continued growth of Oregon&apos;s cannabis
            market by offering top-tier products at accessible price points,
            offering true value that you can pass on to your customer,
            generating more loyalty and leading to more sales. With a keen focus
            on sustainable practices, rigorous quality control, and innovation,
            The Network is committed to elevating the cannabis experience for
            every customer you serve.
          </p>
          <p>
            That&apos;s the difference of working with a partner who&apos;s truly
            connected...
          </p>
          <p className="font-heading text-xl sm:text-2xl text-nw-gold">
            Connected to the industry, connected to you, connected to the
            customer.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
