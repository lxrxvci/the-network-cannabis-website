import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import Link from "next/link";

export default function Retailers() {
  return (
    <PageShell brandMark="network">
      <SectionHeading className="text-2xl sm:text-4xl lg:text-5xl mb-6">
        RETAIL PARTNERS
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-5">
          <h2 className="font-heading text-xl sm:text-2xl text-nw-gold">
            Grow With The Network
          </h2>
          <p className="text-base sm:text-lg text-nw-cream/90">
            We partner with licensed retailers across Oregon who share our
            commitment to quality and customer experience. When you stock The
            Network family of brands, you gain access to competitive wholesale
            pricing, reliable fulfillment, and dedicated support.
          </p>

          <div className="space-y-4">
            {[
              {
                title: "Competitive Wholesale Pricing",
                text: "Margin-friendly price points across every product category.",
              },
              {
                title: "Consistent Supply",
                text: "Reliable inventory so your shelves stay stocked.",
              },
              {
                title: "Marketing Support",
                text: "Access to product imagery, descriptions, and promotional materials.",
              },
              {
                title: "Dedicated Account Support",
                text: "A real partner to help you sell more and serve customers better.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-lg bg-white/5 border border-white/10 p-4"
              >
                <h3 className="font-heading text-lg text-nw-gold">
                  {item.title}
                </h3>
                <p className="text-sm text-nw-cream/80">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="font-heading text-xl sm:text-2xl text-nw-gold">
            Become a Retailer
          </h2>
          <p className="text-base sm:text-lg text-nw-cream/90">
            Interested in carrying The Network brands in your store? Reach out
            to our wholesale team and we&apos;ll get back to you within one business
            day.
          </p>

          <div className="rounded-lg bg-white/5 border border-white/10 p-5 sm:p-6 space-y-4">
            <div>
              <p className="text-sm text-nw-cream/70 uppercase tracking-wide">
                Email
              </p>
              <p className="text-lg text-nw-cream">sales@thenetwork.co</p>
            </div>
            <div>
              <p className="text-sm text-nw-cream/70 uppercase tracking-wide">
                Phone
              </p>
              <p className="text-lg text-nw-cream">(503) 555-0199</p>
            </div>
            <div>
              <p className="text-sm text-nw-cream/70 uppercase tracking-wide">
                Hours
              </p>
              <p className="text-lg text-nw-cream">
                Monday – Friday, 9am – 5pm PST
              </p>
            </div>
          </div>

          <Link
            href="/contact/"
            className="inline-flex items-center justify-center rounded-sm bg-nw-teal px-8 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-nw-teal/80 transition-colors"
          >
            Contact Wholesale
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
