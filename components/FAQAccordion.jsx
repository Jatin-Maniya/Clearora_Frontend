"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQAccordion({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-4 max-w-4xl mx-auto w-full">
      {items.map((item, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={index}
            className="bg-white rounded-xl border border-accent-terracotta/5 overflow-hidden shadow-sm hover:shadow transition-shadow duration-300"
          >
            <button
              onClick={() => toggleIndex(index)}
              className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none cursor-pointer"
            >
              <span className="font-display font-semibold text-base sm:text-lg text-primary-charcoal pr-4">
                {item.q}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-accent-terracotta flex-shrink-0 transition-transform duration-300 ${
                  isOpen ? "transform rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-neutral-gray leading-relaxed border-t border-neutral-gray/5">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
