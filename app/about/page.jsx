"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Shield, Heart, Users, Zap, CheckCircle2, ChevronRight, X
} from "lucide-react";

export default function AboutPage() {
  // Animation variants

  // Animation variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="relative">
      
      {/* 1. Page Hero */}
      <section className="relative bg-clearora-bg py-16 md:py-24 overflow-hidden border-b border-accent-teal/5">
        <div className="absolute right-0 top-0 w-80 h-80 bg-accent-teal/5 rounded-full filter blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: "easeOut", staggerChildren: 0.1 }
                }
              }}
              className="lg:col-span-7 space-y-6"
            >
              <motion.div variants={fadeUpVariant} className="inline-flex items-center space-x-2 bg-accent-teal/10 text-accent-teal px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" />
                <span>Our Story</span>
              </motion.div>

              <motion.h1 
                variants={fadeUpVariant}
                className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary-navy leading-[1.1]"
              >
                About <span className="gradient-text">Clearora</span>
              </motion.h1>

              <motion.p 
                variants={fadeUpVariant}
                className="text-neutral-gray text-base sm:text-lg max-w-xl leading-relaxed"
              >
                We are more than just a home cleaning crew. Clearora was built to elevate industry benchmarks, provide ethical living wages to professionals, and return precious free hours back to Canadian families.
              </motion.p>

              <motion.div variants={fadeUpVariant} className="pt-2">
                <button 
                  onClick={() => window.dispatchEvent(new Event('clearora_open_quote_modal'))}
                  className="premium-button bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold px-8 py-4 rounded-full shadow-premium text-sm cursor-pointer"
                >
                  Get a Free Quote
                </button>
              </motion.div>
            </motion.div>

            {/* Right Media */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-video lg:aspect-[4/5] shadow-2xl border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800" 
                  alt="Clearora professional team workspace design showcase"
                  className="object-cover w-full h-full"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. Our Vision Section */}
      <section className="bg-[#FCFAF7] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Certifications / Badge */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-xl border border-accent-teal/10 text-center max-w-sm space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-600">
                  <Heart className="w-8 h-8 fill-current" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-primary-navy">Living Wage Certified</h3>
                  <p className="text-accent-teal text-xs font-bold uppercase tracking-wider mt-1">London &amp; The UK</p>
                </div>
                <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                  We proudly guarantee that every cleaner receives a certified living wage. Happy, secure staff do better work and respect your space.
                </p>
                <div className="pt-2">
                  <div className="inline-block bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-emerald-200">
                    Certified Living Wage Employer
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">How We Started</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
                Our Vision
              </h2>
              <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
                Founded by Leila and Daniel in 2020, Clearora was built on a simple vision: to make high-quality professional cleaning accessible while elevating employment standards. We recognized that the domestic cleaning industry was plagued by low wages, high turnover, and inconsistent service. We set out to change that by certifying as a Living Wage Employer from day one.
              </p>
              <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
                By investing in our cleaning professionals through thorough training, fair compensation, and health protections, we create a workplace culture of respect and pride. This directly translates to the service you receive: a higher standard of care, complete consistency, and a team you can welcome into your home with confidence.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Our Mission Section */}
      <section className="bg-clearora-bg py-20 border-t border-b border-accent-teal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Copy */}
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Our Core Mission</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
                Our Mission
              </h2>
              <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
                To simplify the lives of our clients by taking the strain of cleaning away, whilst protecting the environment and supporting our cleaning professionals. We use high-quality, non-toxic products to keep families, pets, and our staff safe. We endeavor to make the booking and cleaning experience seamless, stress-free, and satisfying from the first click to the final sparkle.
              </p>
              <ul className="space-y-3.5">
                {[
                  "Deliver consistent 5-star sanitization results",
                  "Use eco-friendly, family-safe detergents",
                  "Foster career growth for local cleaners",
                  "Support our community through giving initiatives"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-sm text-neutral-gray font-medium">
                    <div className="w-5 h-5 rounded-full bg-accent-teal/10 flex items-center justify-center text-accent-teal flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Two Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-square border-2 border-white mt-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=500" 
                  alt="Clearora worker wiping down table"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-square border-2 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=500" 
                  alt="Clean pristine bedroom"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Our Commitment to Care */}
      <section className="bg-[#FCFAF7] py-20">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Community Action</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
            Our Commitment to Care
          </h2>
          <p className="text-neutral-gray text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            At Clearora, care is not just in our name—it is our guiding practice. We believe a strong community is built when we support our most vulnerable. That is why we partner with local senior centers, offering discounted and sponsored cleaning hours to elderly community members who need assistance maintaining a safe, sanitary home environment. We also contribute regularly to local shelters and community housing developments.
          </p>
          <div className="pt-2">
            <Link 
              href="#contact" 
              className="inline-flex items-center space-x-2 text-sm font-semibold text-accent-teal hover:text-accent-teal-light transition-colors group"
            >
              <span>Get in touch to recommend a community partner</span>
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Our Core Values (3-Column background image cards) */}
      <section className="bg-clearora-bg py-20 border-t border-accent-teal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Pillars of Integrity</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              Our Core Values
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              The ethical guidelines directing every brushstroke, wipe, and booking transaction.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            
            {/* Value 1: Customer Focused */}
            <motion.div 
              variants={fadeUpVariant}
              className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[3/4] shadow-xl group border border-accent-teal/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=500" 
                alt="Client relations focus"
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-navy/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 space-y-2 text-white">
                <div className="w-10 h-10 rounded-lg bg-accent-teal flex items-center justify-center mb-2">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">Customer Focused</h3>
                <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                  Your absolute satisfaction is our benchmark. We structure custom schedules and accommodate specific requests to serve you perfectly.
                </p>
              </div>
            </motion.div>

            {/* Value 2: Quality & Reliability */}
            <motion.div 
              variants={fadeUpVariant}
              className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[3/4] shadow-xl group border border-accent-teal/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=500" 
                alt="Quality equipment standards"
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-navy/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 space-y-2 text-white">
                <div className="w-10 h-10 rounded-lg bg-accent-teal flex items-center justify-center mb-2">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">Quality & Reliability</h3>
                <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                  We arrive on schedule, uniform-equipped, and execute structured checklists. We stand behind our work with our 24h guarantee.
                </p>
              </div>
            </motion.div>

            {/* Value 3: Efficiency */}
            <motion.div 
              variants={fadeUpVariant}
              className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[3/4] shadow-xl group border border-accent-teal/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=500" 
                alt="Quick easy online booking platforms"
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-navy/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 space-y-2 text-white">
                <div className="w-10 h-10 rounded-lg bg-accent-teal flex items-center justify-center mb-2">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">Efficiency</h3>
                <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                  Fast online booking, quick responses from coordinators, and streamlined cleaning routes that maximize quality while saving your time.
                </p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* 6. Closing CTA Band */}
      <section className="bg-gradient-to-r from-accent-teal to-accent-teal-light py-16 text-white text-center relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-white/5 rounded-full filter blur-2xl pointer-events-none"></div>

        <div className="max-w-3xl mx-auto px-4 relative z-10 space-y-6">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Ready to Experience Clearora?
          </h2>
          <p className="text-white/80 text-sm sm:text-base max-w-lg mx-auto">
            Book your customized deep or recurring cleaning session today and discover the warm, cozy feel of a professionally refreshed home.
          </p>
          <div className="pt-2">
            <button 
              onClick={() => window.dispatchEvent(new Event('clearora_open_quote_modal'))}
              className="premium-button bg-primary-navy text-white hover:bg-neutral-gray font-semibold px-8 py-4 rounded-full transition-colors shadow-premium text-sm cursor-pointer"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      </section>



    </div>
  );
}
