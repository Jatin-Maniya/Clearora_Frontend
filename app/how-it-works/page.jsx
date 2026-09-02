"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import { MessageSquare, Calculator, Calendar, Heart } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "1. Tell Us What You Need",
    description: "Start by reaching out via our simple online form or give us a quick phone call. Share details about your property size and specific cleaning requirements.",
  },
  {
    icon: Calculator,
    title: "2. Get Your Quote",
    description: "Receive fast, transparent pricing tailored precisely to your requirements. No hidden fees or unexpected charges—just clear, upfront estimates.",
  },
  {
    icon: Calendar,
    title: "3. Choose Your Schedule",
    description: "Pick a date and time that fits seamlessly into your life. We offer flexible booking options, including weekend availability, to suit your busy schedule.",
  },
  {
    icon: Heart,
    title: "4. Enjoy a Cleaner Space",
    description: "Relax while our professional, vetted team handles the hard work. Return to a spotless, refreshed environment and reclaim your time.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero 
        title="How It Works"
        subtitle="A seamless 4-step process designed to bring you the best cleaning experience without the hassle."
      />
      
      <section className="py-20 md:py-24 bg-clearora-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-4xl mx-auto space-y-16">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="w-48 h-48 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-accent-teal/10 relative">
                    <div className="absolute inset-0 bg-accent-teal/5 rounded-full animate-pulse-slow"></div>
                    <step.icon className="w-20 h-20 text-accent-teal" />
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 text-center md:text-left space-y-4">
                  <h3 className="font-display font-bold text-2xl text-primary-navy">
                    {step.title}
                  </h3>
                  <p className="text-neutral-gray text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      <CTASection />
    </>
  );
}
