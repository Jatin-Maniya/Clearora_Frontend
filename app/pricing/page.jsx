"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

const pricingPlans = [
  {
    name: "Regular Cleaning",
    price: "From £50 / hourly rate",
    description: "Consistent, scheduled cleanings to maintain your home's sparkle.",
    cta: "Get a Free Quote",
    popular: true,
  },
  {
    name: "Deep Cleaning",
    price: "Customized starting price",
    description: "Detailed top-to-bottom cleaning for spaces requiring extra attention.",
    cta: "Get a Free Quote",
    popular: false,
  },
  {
    name: "Move-In / Move-Out",
    price: "From £120 / customized",
    description: "Preparation of a new property before occupancy or before handover.",
    cta: "Get a Free Quote",
    popular: false,
  },
  {
    name: "Commercial Cleaning",
    price: "Custom quote",
    description: "Professional cleaning for workplaces and commercial spaces.",
    cta: "Get a Free Quote",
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
      
      <section className="py-20 md:py-24 bg-clearora-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              Flexible Packages for Every Need
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
              We provide upfront starting prices so you know exactly what to expect. For a precise estimate, request a personalized quote.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingPlans.map((plan, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`premium-card bg-white rounded-3xl p-8 border ${plan.popular ? 'border-accent-teal shadow-xl relative' : 'border-neutral-gray/10'} flex flex-col items-center text-center`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-accent-teal to-accent-teal-light text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full">
                    Most Popular
                  </div>
                )}
                
                <h3 className="font-display font-bold text-xl text-primary-navy mb-4">{plan.name}</h3>
                <div className="text-2xl font-bold text-accent-teal mb-4">{plan.price}</div>
                <p className="text-neutral-gray text-sm leading-relaxed mb-8 flex-grow">{plan.description}</p>
                
                <button 
                  onClick={() => window.dispatchEvent(new Event("clearora_open_quote_modal"))}
                  className={`premium-button w-full py-3 rounded-full font-semibold transition-colors ${
                    plan.popular 
                      ? 'bg-primary-navy text-white hover:bg-neutral-gray' 
                      : 'bg-accent-teal/10 text-accent-teal hover:bg-accent-teal hover:text-white'
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      <CTASection />
    </>
  );
}
