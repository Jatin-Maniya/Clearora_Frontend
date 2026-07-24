"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, PhoneCall, ArrowLeft } from "lucide-react";

export default function ThankYouPage() {
  return (
    <div className="relative bg-mopora-cream/40 min-h-screen flex items-center justify-center py-16 px-4">
      <div className="absolute right-0 top-0 w-80 h-80 bg-accent-terracotta/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-accent-amber/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full bg-white p-8 rounded-3xl border border-accent-terracotta/5 shadow-2xl text-center space-y-6 relative z-10"
      >
        {/* Animated Checkmark Container */}
        <div className="flex justify-center">
          <motion.div 
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20, 
              delay: 0.2 
            }}
            className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-md"
          >
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </motion.div>
        </div>

        <div className="space-y-3">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-primary-charcoal">
            Booking Received!
          </h1>
          <p className="text-neutral-gray text-sm leading-relaxed">
            Thank you for booking with Mopora. Your free estimate request has been logged in our system.
          </p>
        </div>

        {/* Quick expectations info */}
        <div className="bg-[#FCFAF7] border border-neutral-gray/10 rounded-2xl p-5 text-left text-xs sm:text-sm text-neutral-gray space-y-3">
          <div className="flex items-start space-x-3">
            <PhoneCall className="w-4.5 h-4.5 text-accent-terracotta flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-primary-charcoal block">What happens next?</strong>
              A cleaning coordinator will phone or text you within the next 30 minutes to confirm your scheduling window.
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Calendar className="w-4.5 h-4.5 text-accent-terracotta flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-primary-charcoal block">Flexible adjustments</strong>
              Need to reschedule? Call us anytime up to 24 hours before your slot to shift dates completely free.
            </div>
          </div>
        </div>

        <div className="pt-2">
          <Link 
            href="/"
            className="inline-flex items-center space-x-2 bg-primary-charcoal text-white hover:bg-neutral-gray font-semibold px-8 py-3.5 rounded-full text-sm transition-all shadow-md cursor-pointer w-full justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>

      </motion.div>
    </div>
  );
}
