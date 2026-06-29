import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function Privacy() {
  return (
    <PageShell brandMark="network">
      <div className="max-w-4xl mx-auto">
        <SectionHeading className="text-2xl sm:text-4xl mb-6">
          PRIVACY POLICY
        </SectionHeading>

        <div className="space-y-5 text-nw-cream/90 text-sm sm:text-base leading-relaxed">
          <p>
            This Privacy Policy describes how The Network (“we”, “us”, or “our”)
            collects, uses, and protects your personal information when you visit
            our website or contact us.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Information We Collect
          </h2>
          <p>
            We may collect personal information that you voluntarily provide to
            us, such as your name, email address, phone number, and business
            information when you fill out a contact or wholesale inquiry form.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            How We Use Your Information
          </h2>
          <p>
            We use the information we collect to respond to inquiries, process
            wholesale applications, improve our website, and communicate with you
            about our products and services.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Information Sharing
          </h2>
          <p>
            We do not sell your personal information. We may share information
            with service providers who assist us in operating our website or
            conducting our business, subject to confidentiality obligations.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Cookies
          </h2>
          <p>
            We may use cookies and similar technologies to enhance your browsing
            experience and analyze website traffic. You can control cookies
            through your browser settings.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at hello@thenetwork.co.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
