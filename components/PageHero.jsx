"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function PageHero({ title, subtitle, ctaText, ctaLink }) {
  return (
    <section className="relative bg-mopora-cream py-16 md:py-24 overflow-hidden border-b border-accent-terracotta/5">
      {/* Decorative Blur Blob */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-accent-terracotta/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute left-[-10%] bottom-0 w-80 h-80 bg-accent-amber/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary-charcoal leading-[1.1]">
            {title}
          </h1>
          <p className="text-neutral-gray text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            {subtitle}
          </p>

          {ctaText && ctaLink && (
            <div className="pt-2">
              <Link
                href={ctaLink}
                className="inline-block bg-gradient-to-r from-accent-terracotta to-accent-amber text-white font-semibold px-8 py-3.5 rounded-full shadow-md shadow-accent-terracotta/20 hover:shadow-lg transition-all text-sm cursor-pointer"
              >
                {ctaText}
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
