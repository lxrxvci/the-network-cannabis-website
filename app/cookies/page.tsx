import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function Cookies() {
  return (
    <PageShell brandMark="network">
      <div className="max-w-4xl mx-auto">
        <SectionHeading className="text-2xl sm:text-4xl mb-6">
          COOKIES POLICY
        </SectionHeading>

        <div className="space-y-5 text-nw-cream/90 text-sm sm:text-base leading-relaxed">
          <p>
            This Cookies Policy explains how The Network uses cookies and similar
            tracking technologies on our website.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            What Are Cookies?
          </h2>
          <p>
            Cookies are small text files that are stored on your device when you
            visit a website. They help the website recognize your device and
            remember information about your visit.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            How We Use Cookies
          </h2>
          <p>
            We use cookies to understand how visitors interact with our website,
            improve user experience, and ensure the website functions properly.
            We do not use cookies to collect personally identifiable information
            without your consent.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Types of Cookies We Use
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong className="text-nw-gold">Essential cookies:</strong>{" "}
              Required for the website to function correctly.
            </li>
            <li>
              <strong className="text-nw-gold">Analytics cookies:</strong> Help
              us understand website traffic and usage patterns.
            </li>
            <li>
              <strong className="text-nw-gold">Preference cookies:</strong>{" "}
              Remember your settings and preferences.
            </li>
          </ul>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Managing Cookies
          </h2>
          <p>
            Most web browsers allow you to control cookies through their
            settings. You can choose to block or delete cookies, though this may
            affect your experience on our website.
          </p>

          <h2 className="font-heading text-lg text-nw-gold mt-6">
            Contact Us
          </h2>
          <p>
            If you have questions about our use of cookies, please contact us at
            hello@thenetwork.co.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
