"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection({
  title = "Ready to Experience Clearora?",
  description = "Book your customized deep or recurring cleaning session today and discover the warm, cozy feel of a professionally refreshed home.",
  buttonText = "Get a Free Quote",
  buttonLink = "#"
}) {
  return (
    <section className="bg-gradient-to-r from-accent-teal to-accent-teal-light py-16 text-white text-center relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-white/5 rounded-full filter blur-2xl pointer-events-none"></div>
      <div className="absolute left-[-10%] top-[-10%] w-80 h-80 bg-white/5 rounded-full filter blur-2xl pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 relative z-10 space-y-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-bold text-3xl sm:text-4xl text-white"
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-white/80 text-sm sm:text-base max-w-lg mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-2"
        >
          <button
            onClick={() => window.dispatchEvent(new Event('clearora_open_quote_modal'))}
            className="premium-button inline-block bg-primary-navy text-white hover:bg-neutral-gray font-semibold px-8 py-4 rounded-full transition-colors shadow-premium text-sm cursor-pointer border-0 outline-none"
          >
            {buttonText}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
