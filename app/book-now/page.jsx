"use client";

import Link from "next/link";
import { Smartphone, Monitor, Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function BookNowLanding() {
  return (
    <div className="relative bg-[#FCFAF7] min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-5xl mx-auto w-full space-y-12">
        
        {/* Page Title */}
        <div className="text-center">
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-primary-charcoal">
            Book Now
          </h1>
        </div>

        {/* Option Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card 1: Call Us or Request A Price */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-[#F5F5F3] rounded-[32px] p-8 sm:p-12 border border-neutral-gray/10 flex flex-col items-center text-center justify-between min-h-[380px]"
          >
            <div className="space-y-6 flex flex-col items-center">
              {/* Rounded Green Square Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-accent-terracotta to-accent-amber flex items-center justify-center text-white shadow-lg shadow-accent-terracotta/20">
                <Smartphone className="w-8 h-8" />
              </div>
              
              <div className="space-y-3">
                <h3 className="font-display font-black text-2xl text-primary-charcoal">
                  Call Us or Request A Price
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed max-w-sm">
                  You can call us at the phone number below, or leave your contact information to get a price.
                </p>
              </div>
            </div>

            {/* Bottom Row Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center pt-8">
              <a
                href="tel:+18005550199"
                className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-neutral-gray/5 text-primary-charcoal font-bold px-6 py-3.5 rounded-full border border-neutral-gray/25 shadow-sm text-sm transition-all w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 text-accent-terracotta fill-current" />
                <span>+1 (800) 555-0199</span>
              </a>
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("mopora_open_quote_modal"));
                }}
                className="inline-flex items-center justify-center bg-accent-terracotta hover:bg-primary-charcoal text-white font-bold px-7 py-3.5 rounded-full shadow-md transition-all text-sm w-full sm:w-auto cursor-pointer border-0 outline-none"
              >
                Get A Price
              </button>
            </div>
          </motion.div>

          {/* Card 2: Book Online */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#F5F5F3] rounded-[32px] p-8 sm:p-12 border border-neutral-gray/10 flex flex-col items-center text-center justify-between min-h-[380px]"
          >
            <div className="space-y-6 flex flex-col items-center">
              {/* Rounded Green Square Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-accent-terracotta to-accent-amber flex items-center justify-center text-white shadow-lg shadow-accent-terracotta/20">
                <Monitor className="w-8 h-8" />
              </div>
              
              <div className="space-y-3">
                <h3 className="font-display font-black text-2xl text-primary-charcoal">
                  Book Online
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed max-w-sm">
                  You can fill out a quick form to book your cleaning online now.
                </p>
              </div>
            </div>

            {/* Bottom Row Action */}
            <div className="w-full flex justify-center pt-8">
              <Link
                href="/book-now/form"
                className="inline-flex items-center justify-center bg-accent-terracotta hover:bg-primary-charcoal text-white font-bold px-8 py-4 rounded-full shadow-md transition-all text-sm w-full sm:w-auto cursor-pointer"
              >
                <span>Book And Pay Online</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
