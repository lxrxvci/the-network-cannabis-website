import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import Link from "next/link";

export default function Home() {
  return (
    <PageShell brandMark="network">
      <div className="flex flex-col items-center justify-center text-center min-h-[420px] py-8 sm:py-12">
        <SectionHeading as="h1" className="text-3xl sm:text-5xl lg:text-6xl mb-6">
          OREGON CRAFTED. RETAILER READY.
        </SectionHeading>
        <p className="max-w-2xl text-base sm:text-lg text-nw-cream/90 mb-8 leading-relaxed">
          The Network is a locally owned, family of cannabis brands built for
          retail success. From premium live resin and cured resin cartridges to
          all-in-one devices and hand-crafted flower, we deliver quality,
          consistency, and value your customers can count on.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/products/"
            className="inline-flex items-center justify-center rounded-sm bg-nw-teal px-8 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-nw-teal/80 transition-colors"
          >
            View Products
          </Link>
          <Link
            href="/contact/"
            className="inline-flex items-center justify-center rounded-sm border-2 border-nw-gold px-8 py-3 text-sm font-bold uppercase tracking-widest text-nw-gold hover:bg-nw-gold hover:text-nw-dark transition-colors"
          >
            Wholesale Inquiry
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8">
        {[
          {
            title: "Premium Quality",
            text: "100% cannabis-derived products crafted with integrity and rigorous quality control.",
          },
          {
            title: "Competitive Pricing",
            text: "Accessible price points designed to drive loyalty and strong margins.",
          },
          {
            title: "Retailer Support",
            text: "Hands-on partnership, reliable supply, and marketing support for your team.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-lg bg-white/5 border border-white/10 p-5 sm:p-6 text-center"
          >
            <h3 className="font-heading text-lg sm:text-xl font-semibold text-nw-gold mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-nw-cream/80">{item.text}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
