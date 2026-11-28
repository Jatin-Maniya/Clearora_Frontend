"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import { CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";

const pricingPlans = [
  {
    name: "Regular Cleaning",
    modalService: "Regular Home Cleaning",
    pricingDisplay: "Starting price / hourly rate",
    cta: "Get a Quote",
    popular: true,
  },
  {
    name: "Deep Cleaning",
    modalService: "Deep Cleaning",
    pricingDisplay: "Starting price / customized",
    cta: "Get a Quote",
    popular: false,
  },
  {
    name: "Move-In / Move-Out",
    modalService: "Move-In Cleaning",
    pricingDisplay: "From price / customized",
    cta: "Get a Quote",
    popular: false,
  },
  {
    name: "Commercial Cleaning",
    modalService: "Commercial / Office Cleaning",
    pricingDisplay: "Custom quote",
    cta: "Request Quote",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Simple, Transparent Pricing"
        subtitle="No hidden fees. Just exceptional cleaning services tailored to your space."
      />

      <section className="py-20 md:py-24 bg-[#FCFAF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-navy">
              Flexible Pricing Packages
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
              We provide upfront starting prices so you know exactly what to expect. Since exact pricing depends on property size and requirements, all customers receive a personalized quote.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl border border-neutral-gray/15 shadow-xl overflow-hidden"
          >
            {/* Desktop Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 bg-primary-navy/5 p-6 border-b border-neutral-gray/15">
              <div className="col-span-5 text-sm font-bold uppercase tracking-wider text-primary-navy">Service</div>
              <div className="col-span-4 text-sm font-bold uppercase tracking-wider text-primary-navy">Pricing Display</div>
              <div className="col-span-3 text-sm font-bold uppercase tracking-wider text-primary-navy text-right">Action</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-neutral-gray/10">
              {pricingPlans.map((plan, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-4 p-6 sm:p-8 items-center hover:bg-neutral-gray/5 transition-colors relative"
                >
                  <div className="col-span-1 md:col-span-5 flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-teal flex-shrink-0" />
                    <div>
                      <h3 className="font-display font-bold text-lg text-primary-navy flex items-center">
                        {plan.name}
                        {plan.popular && (
                          <span className="ml-3 bg-accent-teal/10 text-accent-teal text-[10px] font-bold uppercase tracking-wider py-0.5 px-2 rounded-full border border-accent-teal/20">
                            Popular
                          </span>
                        )}
                      </h3>
                    </div>
                  </div>

                  <div className="col-span-1 md:col-span-4 mt-2 md:mt-0">
                    <span className="md:hidden text-xs font-bold uppercase text-neutral-gray mr-2">Pricing:</span>
                    <span className="text-base font-medium text-neutral-gray">{plan.pricingDisplay}</span>
                  </div>

                  <div className="col-span-1 md:col-span-3 mt-4 md:mt-0 text-left md:text-right">
                    <button
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("clearora_open_quote_modal", {
                            detail: { serviceType: plan.modalService },
                          })
                        )
                      }
                      className="inline-flex items-center justify-center space-x-2 bg-accent-teal hover:bg-primary-navy text-white font-semibold py-2.5 px-6 rounded-xl transition-all cursor-pointer text-sm w-full md:w-auto shadow-sm hover:shadow-md"
                    >
                      <span>{plan.cta}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Value Props under table */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto bg-accent-teal/10 rounded-full flex items-center justify-center text-accent-teal font-bold">1</div>
              <h4 className="font-bold text-primary-navy">Request a Quote</h4>
              <p className="text-xs text-neutral-gray px-4">Tell us about your space and cleaning requirements.</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto bg-accent-teal/10 rounded-full flex items-center justify-center text-accent-teal font-bold">2</div>
              <h4 className="font-bold text-primary-navy">Get Custom Pricing</h4>
              <p className="text-xs text-neutral-gray px-4">We'll provide a transparent, personalized estimate.</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto bg-accent-teal/10 rounded-full flex items-center justify-center text-accent-teal font-bold">3</div>
              <h4 className="font-bold text-primary-navy">Enjoy Your Clean</h4>
              <p className="text-xs text-neutral-gray px-4">Our certified team handles the rest, hassle-free.</p>
            </div>
          </div>

        </div>
      </section>

      <CTASection />
    </>
  );
}
