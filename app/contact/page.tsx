import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function Contact() {
  return (
    <PageShell brandMark="network">
      <SectionHeading className="text-2xl sm:text-4xl lg:text-5xl mb-6">
        CONTACT US
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-5">
          <h2 className="font-heading text-xl sm:text-2xl text-nw-gold">
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg text-nw-cream/90">
            Whether you&apos;re a retailer looking for wholesale pricing, a customer
            with product questions, or a potential partner, we&apos;d love to hear
            from you.
          </p>

          <div className="space-y-4">
            <div className="rounded-lg bg-white/5 border border-white/10 p-4">
              <p className="text-sm text-nw-cream/70 uppercase tracking-wide">
                General Inquiries
              </p>
              <p className="text-lg text-nw-cream">hello@thenetwork.co</p>
            </div>
            <div className="rounded-lg bg-white/5 border border-white/10 p-4">
              <p className="text-sm text-nw-cream/70 uppercase tracking-wide">
                Wholesale & Sales
              </p>
              <p className="text-lg text-nw-cream">sales@thenetwork.co</p>
            </div>
            <div className="rounded-lg bg-white/5 border border-white/10 p-4">
              <p className="text-sm text-nw-cream/70 uppercase tracking-wide">
                Phone
              </p>
              <p className="text-lg text-nw-cream">(503) 555-0199</p>
            </div>
            <div className="rounded-lg bg-white/5 border border-white/10 p-4">
              <p className="text-sm text-nw-cream/70 uppercase tracking-wide">
                Address
              </p>
              <p className="text-lg text-nw-cream">
                Portland, Oregon
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-white/5 border border-white/10 p-5 sm:p-6">
          <h3 className="font-heading text-xl text-nw-gold mb-4">
            Send a Message
          </h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-nw-cream/80 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-nw-cream placeholder-nw-cream/40 focus:border-nw-gold focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-nw-cream/80 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-nw-cream placeholder-nw-cream/40 focus:border-nw-gold focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-nw-cream/80 mb-1">
                Subject
              </label>
              <select className="w-full rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-nw-cream focus:border-nw-gold focus:outline-none">
                <option>General Inquiry</option>
                <option>Wholesale / Retailer</option>
                <option>Product Question</option>
                <option>Partnership</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-nw-cream/80 mb-1">
                Message
              </label>
              <textarea
                rows={5}
                className="w-full rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-nw-cream placeholder-nw-cream/40 focus:border-nw-gold focus:outline-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-sm bg-nw-teal px-8 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-nw-teal/80 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
