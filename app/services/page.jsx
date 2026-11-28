"use client";

import PageHero from "@/components/PageHero";
import ServiceGrid from "@/components/ServiceGrid";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import { useDatabaseServices } from "@/lib/useDatabaseServices";
import { motion } from "framer-motion";
import { Sparkles, Calendar, Clock, Shield } from "lucide-react";

const FAQ_SUBSET = [
  {
    q: "How do I choose the right cleaning package?",
    a: "Our standard Residential Cleaning is perfect for weekly or bi-weekly maintenance. If your home hasn't been professionally cleaned in the past 3 months, we recommend starting with a Deep Cleaning to reset the space. For moving transitions, our Move-In/Move-Out package offers complete cabinet and empty interior sanitization."
  },
  {
    q: "Do you supply all the cleaning agents and equipment?",
    a: "Yes, our Clearora cleaning crews arrive fully equipped with clean vacuums, mops, microfibers, and non-toxic sanitizing solutions. If you require specialized treatment for certain surfaces, we are happy to use products provided by you."
  },
  {
    q: "Can I customize the items on my cleaning checklist?",
    a: "Absolutely! We understand that every household is unique. You can write custom cleaning requests in your booking intake form, and our cleaners will prioritize those areas during their reserved session."
  }
];

export default function ServicesHubPage() {
  const { services, loading } = useDatabaseServices();

  return (
    <div className="relative bg-clearora-bg/40">
      {/* 1. Hero */}
      <PageHero 
        title="Our Professional Cleaning Services"
        subtitle="Explore our comprehensive range of premium domestic, commercial, and specialty cleaning treatments tailored for your peace of mind."
      />

      {/* 2. Services Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/5 px-3.5 py-1.5 rounded-full border border-accent-teal/10">
            Care Catalog
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
            Find the Perfect Treatment
          </h2>
          <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
            From regular weekly upkeep to deep kitchen restorations and hospitality turnovers, we guarantee pristine results.
          </p>
        </div>

        {loading && services.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-80 rounded-3xl bg-white border border-gray-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <ServiceGrid services={services} />
        )}
      </section>

      {/* 3. How It Works Section */}
      <section className="bg-white py-20 border-t border-b border-neutral-gray/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Simple Process</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              How Clearora Works
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              A seamless, three-step journey to a healthier and more inviting home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-clearora-bg/30 rounded-3xl p-6 border border-accent-teal/5 text-center relative group">
              <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-teal to-accent-teal-light text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                1
              </div>
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=500" 
                  alt="Online booking workflow visual"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-display font-bold text-xl text-primary-navy mb-3">
                Book Online or Call
              </h3>
              <p className="text-neutral-gray text-sm leading-relaxed">
                Select your service, define your schedule, and set up your booking details in less than two minutes.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-clearora-bg/30 rounded-3xl p-6 border border-accent-teal/5 text-center relative group">
              <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-teal to-accent-teal-light text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                2
              </div>
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=500" 
                  alt="Sanitizer wiping down counter"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-display font-bold text-xl text-primary-navy mb-3">
                We Handle the Cleaning
              </h3>
              <p className="text-neutral-gray text-sm leading-relaxed">
                Our vetted and certified professionals clean baseboards, countertops, and floor surfaces with care.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-clearora-bg/30 rounded-3xl p-6 border border-accent-teal/5 text-center relative group">
              <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-teal to-accent-teal-light text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                3
              </div>
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=500" 
                  alt="Relaxing inside clean space"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-display font-bold text-xl text-primary-navy mb-3">
                Enjoy Your Spotless Home
              </h3>
              <p className="text-neutral-gray text-sm leading-relaxed">
                Relax and spend time on other important things while enjoying your clean and refreshing home environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ Teaser Accordion */}
      <section className="py-20 bg-clearora-bg/20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/5 px-3 py-1 rounded-full border border-accent-teal/10">
              Common Inquiries
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              Services FAQ
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Got questions about our cleaning checklists or booking details? We have answers.
            </p>
          </div>

          <FAQAccordion items={FAQ_SUBSET} />
        </div>
      </section>

      {/* 5. CTA Section */}
      <CTASection 
        title="Ready to Experience the Clearora Difference?"
        description="Book your standard, deep, or custom turnover cleaning today. Backed by our 100% satisfaction guarantee."
        buttonText="Book Your Estimate"
        buttonLink="/book-now"
      />
    </div>
  );
}
