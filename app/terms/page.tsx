import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function Terms() {
  return (
    <PageShell brandMark="network">
      <div className="max-w-4xl mx-auto">
        <SectionHeading className="text-2xl sm:text-4xl mb-6">
          TERMS OF USE
        </SectionHeading>

        <div className="space-y-5 text-nw-cream/90 text-sm sm:text-base leading-relaxed">
          <p>
            Welcome to The Network website. By accessing or using this website,
            you agree to be bound by these Terms of Use. If you do not agree,
            please do not use this website.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Age Restriction
          </h2>
          <p>
            This website is intended for use by adults aged 21 and older. By
            using this site, you represent that you are of legal age to consume
            cannabis products in your jurisdiction.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Intellectual Property
          </h2>
          <p>
            All content on this website, including logos, trademarks, text,
            images, and designs, is the property of The Network or its licensors
            and is protected by applicable intellectual property laws.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Product Information
          </h2>
          <p>
            Product availability, pricing, and specifications are subject to
            change without notice. All products are intended for licensed
            retailers and compliant adult-use markets.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by law, The Network shall not be
            liable for any indirect, incidental, or consequential damages arising
            from your use of this website.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Changes to Terms
          </h2>
          <p>
            We may update these Terms of Use from time to time. Continued use of
            the website after changes constitutes acceptance of the revised
            terms.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
