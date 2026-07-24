"use client";

import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function ServiceGrid({ services }) {
  if (!services || services.length === 0) return null;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full"
    >
      {services.map((service) => (
        <motion.div key={service.slug} variants={cardVariant}>
          <ServiceCard {...service} />
        </motion.div>
      ))}
    </motion.div>
  );
}
