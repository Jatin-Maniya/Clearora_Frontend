import Link from "next/link";
import { ShieldCheck, ChevronLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Clearora Cleaning Service",
  description: "Learn how Clearora collects, uses, and protects your personal contact and booking details.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="relative bg-[#FCFAF7] min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-neutral-gray hover:text-primary-navy transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="space-y-4 border-b border-neutral-gray/10 pb-8">
          <div className="flex items-center space-x-2.5 text-accent-teal">
            <ShieldCheck className="w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-wider">Data Protection</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
            Privacy Policy
          </h1>
          <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
            Last Updated: July 2026. Your privacy matters to Clearora Cleaning Services.
          </p>
        </div>

        <div className="space-y-8 text-neutral-gray text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-navy">
              1. Information We Collect
            </h2>
            <p>
              When you request a quote, book a cleaning service, or submit a contact inquiry, we collect only the details needed to deliver your service: your full name, email address, phone number, service address or postal code, property details, and scheduling preferences.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-navy">
              2. How We Use Your Information
            </h2>
            <p>
              We use your contact and property details strictly to prepare accurate cleaning quotes, schedule appointments, communicate updates, and provide customer support. We never sell, rent, or trade your personal information to third-party marketers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-navy">
              3. Data Security &amp; Retention
            </h2>
            <p>
              Access to customer records is restricted to authorized Clearora coordinators through authenticated administrative sessions. You may request access to, correction of, or deletion of your personal data at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-navy">
              4. Contact Us About Privacy
            </h2>
            <p>
              If you have questions regarding this Privacy Policy or your stored information, email us at{" "}
              <a href="mailto:support@clearora.ca" className="text-accent-teal hover:underline">
                support@clearora.ca
              </a>{" "}
              or call{" "}
              <a href="tel:+18005550199" className="text-accent-teal hover:underline">
                +1 (800) 555-0199
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

