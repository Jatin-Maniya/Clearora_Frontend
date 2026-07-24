import Link from "next/link";
import { ShieldCheck, ChevronLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="relative bg-[#FCFAF7] min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Link back */}
        <div>
          <Link 
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-neutral-gray hover:text-primary-charcoal transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header Block */}
        <div className="space-y-4 border-b border-neutral-gray/10 pb-8">
          <div className="flex items-center space-x-2.5 text-accent-terracotta">
            <ShieldCheck className="w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-wider">Mopora Guidelines</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
            Terms of Service & Policies
          </h1>
          <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
            Last Updated: July 2026. Please read these terms carefully before scheduling services with Mopora.
          </p>
        </div>

        {/* Legal copy */}
        <div className="space-y-8 text-neutral-gray text-sm sm:text-base leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-charcoal">
              1. Booking & Estimate Policy
            </h2>
            <p>
              When scheduling a service with Mopora, you agree to provide accurate details regarding the size and condition of your property. Our flat-rate estimates are calculated based on normal living conditions. If a property is found to have extreme dirt buildup, hoarded materials, or hazardous conditions, Mopora reserves the right to adjust the final cleaning quote or cancel the booking.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-charcoal">
              2. Cancellation & Rescheduling
            </h2>
            <p>
              We understand that schedules change. You may cancel or reschedule any appointment free of charge up to 24 hours prior to your scheduled cleaning time. Cancellations or schedule modifications made within less than 24 hours of the appointment will incur a late fee of up to $50 to compensate our cleaning professionals for their reserved availability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-charcoal">
              3. Payment Terms & Cashless Billing
            </h2>
            <p>
              Mopora operates a secure, cashless online billing system. A credit card is required to hold your booking reservation. We authorize your credit card for the estimated amount 24 hours prior to the service, but we do not charge the card until after the cleaning has been completed to your satisfaction. All transaction records are kept confidential under secure processing guidelines.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-charcoal">
              4. Limitation of Liability & Damage Claims
            </h2>
            <p>
              Our cleaning professionals undergo training and handle your items with the utmost respect. However, accidents can occur. Mopora carries full general liability insurance coverage. If any item is damaged or broken during a visit, claims must be submitted to Mopora support with photos within 24 hours of the cleaning session. Our maximum liability for any single damaged property item is capped at the total cost of the scheduled clean service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary-charcoal">
              5. Privacy Policy & Personal Safety
            </h2>
            <p>
              We value your privacy. Mopora collects only the details necessary to schedule and invoice your cleaning services (Name, Address, Email, Phone). We never share, sell, or rent your personal details to third-party marketing companies. Our staff will never take photos inside your home that expose private personal identifiers, sensitive belongings, or client likenesses.
            </p>
          </section>

        </div>

        {/* Footer info */}
        <div className="border-t border-neutral-gray/10 pt-8 text-center text-xs text-neutral-gray/70">
          Got specific questions about our terms? Contact our support staff at{" "}
          <a href="mailto:support@mopora.ca" className="text-accent-terracotta hover:underline">
            support@mopora.ca
          </a>
        </div>

      </div>
    </div>
  );
}
