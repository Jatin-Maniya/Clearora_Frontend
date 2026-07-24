"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  Sparkles, Check, X, Shield, Calendar, Clock, Smile, ChevronDown,
  Home, RefreshCw, Layers, Award, Star, ThumbsUp, Send, CheckCircle2, ChevronRight
} from "lucide-react";

// Mock FAQ list
const FAQ_ITEMS = [
  {
    q: "What is included in a standard Mopora home cleaning?",
    a: "Our standard cleaning package is comprehensive and covers all major areas of your home. In the kitchen, we wipe down countertops, appliance exteriors, cabinet fronts, clean the microwave, and sanitize the sink. In bathrooms, we thoroughly clean and disinfect the tub, shower, toilet, and sink. For bedrooms and living areas, we dust all surfaces, vacuum carpets, mop hard floors, and tidy up. We also empty all trash bins."
  },
  {
    q: "Do I need to be home during my scheduled cleaning?",
    a: "No, you do not need to be present. In fact, many of our clients prefer to be out running errands or at work while we clean. You can provide entry instructions during checkout, such as a key lockbox code, garage code, or key handover instructions. Rest assured, all of our cleaners are fully insured, bonded, and rigorously background-checked."
  },
  {
    q: "Are your cleaners insured and background-checked?",
    a: "Absolutely. The safety and security of your home are our highest priorities. Every cleaning professional in the Mopora network undergoes a comprehensive screening process, including a national criminal background check, reference checks, and practical interviews. We also carry a premium insurance policy that covers liability and damage."
  },
  {
    q: "Does Mopora provide cleaning supplies and equipment?",
    a: "Yes, our cleaning teams arrive fully equipped with premium cleaning agents, microfibers, vacuums, and mops. However, if you have specific eco-friendly products or specialized cleaners you would prefer us to use on certain surfaces (like hardwood or marble), just let us know and leave them out for our team."
  },
  {
    q: "What is your cancellation or rescheduling policy?",
    a: "We understand that plans change. You can cancel or reschedule your cleaning free of charge up to 24 hours before your scheduled appointment. Cancellations made within less than 24 hours of the service may incur a nominal late cancellation fee to compensate our cleaning professionals for their reserved time."
  },
  {
    q: "Can I schedule recurring cleanings?",
    a: "Yes, we offer flexible recurring schedules including weekly, bi-weekly (every two weeks), and monthly. Booking a recurring service unlocks premium discounts of up to 15% off, and helps guarantee that you get the same dedicated cleaner for each visit."
  }
];

export default function HomePage() {
  const router = useRouter();
  const [activeFaq, setActiveFaq] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [activeCity, setActiveCity] = useState("British");

  // Parallax scroll variables for the "What Defines Mopora" background image
  const whatDefinesRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: whatDefinesRef,
    offset: ["start end", "end start"]
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.15]);



  // Local Quote Modal State for Hero & trust CTAs
  const [pageQuoteOpen, setPageQuoteOpen] = useState(false);
  const [pageQuoteSubmitted, setPageQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "London",
    service: "Residential Cleaning",
  });

  // Lock body scroll when quote popup is open
  useEffect(() => {
    if (pageQuoteOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [pageQuoteOpen]);

  // Client-side synchronization
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCity = localStorage.getItem("mopora_city");
      if (savedCity && savedCity !== "Cities") {
        setActiveCity(savedCity);
      } else {
        setActiveCity("British");
      }
    }

    const handleCityChange = (e) => {
      if (e.detail && e.detail !== "Cities") {
        setActiveCity(e.detail);
      } else {
        setActiveCity("British");
      }
    };

    window.addEventListener("mopora_city_changed", handleCityChange);
    return () => {
      window.removeEventListener("mopora_city_changed", handleCityChange);
    };
  }, []);

  const handleCityChangeClick = (city) => {
    localStorage.setItem("mopora_city", city);
    setActiveCity(city);
    // Dispatch to Navbar
    window.dispatchEvent(new CustomEvent("mopora_city_changed", { detail: city }));
    // Redirect to the city specific home page
    router.push(`/${city.toLowerCase()}`);
  };

  const handlePageQuoteSubmit = (e) => {
    e.preventDefault();
    setPageQuoteSubmitted(true);
    setTimeout(() => {
      setPageQuoteSubmitted(false);
      setPageQuoteOpen(false);
      setQuoteForm({
        name: "",
        email: "",
        phone: "",
        city: "London",
        service: "Residential Cleaning",
      });
    }, 2500);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterSubscribed(false);
        setNewsletterEmail("");
      }, 3000);
    }
  };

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

  const cardVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  };

  return (
    <div className="relative">
      
      {/* 1. Hero Section (Centered Full-Width Image Layout) */}
      <section className="relative min-h-[70vh] flex items-center bg-primary-charcoal py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1600" 
            alt="Pristine cleaned home interior" 
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-charcoal via-primary-charcoal/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.1 }
              }
            }}
            className="max-w-2xl space-y-6 text-white"
          >
            <motion.div variants={fadeUpVariant} className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent-terracotta to-accent-amber text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premium Quality Cleaning</span>
            </motion.div>

            <motion.h1 
              variants={fadeUpVariant} 
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white"
            >
              <span className="gradient-text">UK&apos;s</span> Most{' '}
              <span className="relative inline-block pb-1.5 whitespace-nowrap">
                <span>In Demand</span>
                <svg className="absolute left-0 -bottom-1 w-full h-[8px] text-accent-amber overflow-visible pointer-events-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <motion.path
                    d="M2,8 C30,4 70,4 98,6"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    variants={{
                      hidden: { pathLength: 0 },
                      visible: { 
                        pathLength: 1, 
                        transition: { duration: 1, delay: 0.8, ease: "easeOut" } 
                      }
                    }}
                  />
                </svg>
              </span>{' '}
              & Reliable Cleaning Service
            </motion.h1>

            <motion.p 
              variants={fadeUpVariant} 
              className="text-mopora-cream/90 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              Trusted cleaning service across the region. We work to help you experience a clean space so that you can spend your time on other important aspects of your life.
            </motion.p>

            {/* CTA & Trust Badges */}
            <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-4 pt-2">
              <motion.button 
                whileHover={{ scale: 1.03, boxShadow: "0 10px 20px -5px rgba(217, 119, 87, 0.4)" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setPageQuoteOpen(true)}
                className="bg-gradient-to-r from-accent-terracotta to-accent-amber text-white font-semibold px-8 py-4 rounded-full transition-all shadow-md shadow-accent-terracotta/20 text-center cursor-pointer"
              >
                Request a Quote
              </motion.button>
              <Link 
                href="/about" 
                className="inline-flex justify-center items-center font-semibold text-white hover:text-accent-amber transition-colors px-6 py-4 border border-white/20 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20"
              >
                Learn More About Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* City Selector Section (Horizontal Bar below Hero) - Only shown if no city is chosen */}
      {(activeCity === "British" || activeCity === "Cities") && (
        <section className="bg-white py-6 border-b border-neutral-gray/10 shadow-sm relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-1.5 h-6 bg-accent-terracotta rounded-full"></div>
                <h4 className="font-display font-bold text-lg text-primary-charcoal">
                  Where do you need cleaning services?
                </h4>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {["London", "Edinburgh", "Bristol", "York", "Manchester"].map((city) => (
                  <button
                    key={city}
                    onClick={() => handleCityChangeClick(city)}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all border cursor-pointer flex items-center space-x-1.5 ${
                      activeCity === city
                        ? "bg-gradient-to-r from-accent-terracotta to-accent-amber border-transparent text-white shadow-md shadow-accent-terracotta/20"
                        : "bg-mopora-cream border-neutral-gray/10 hover:border-accent-terracotta/40 hover:text-accent-terracotta text-neutral-gray"
                    }`}
                  >
                    <span>{city}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* How Our Cleaning Services Work */}
      <section className="bg-mopora-cream py-20 md:py-24 border-t border-b border-accent-terracotta/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta bg-accent-terracotta/5 px-3 py-1 rounded-full border border-accent-terracotta/10">
              Simple 3-Step Flow
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
              How Our Cleaning Services Work
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
              We have a simple goal: to get you from being busy to having more free time for your family and other activities. How do we do this? Simple.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="relative z-10">

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              
              {/* Step 1 */}
              <motion.div 
                variants={cardVariant}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="bg-white rounded-3xl p-6 border border-accent-terracotta/5 shadow-md flex flex-col items-center text-center relative group"
              >
                {/* Step badge/ribbon */}
                <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-terracotta to-accent-amber text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                  1
                </div>

                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=500" 
                    alt="Book cleaning service online or through a call" 
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-charcoal/20 to-transparent"></div>
                </div>

                <h3 className="font-display font-bold text-xl text-primary-charcoal mb-3 group-hover:text-accent-terracotta transition-colors">
                  Book Online Or Through A Call
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed">
                  Schedule a house cleaning that works best for you, and a trusted cleaner will show up. You may choose this cleaning for weekly, bi-weekly, monthly, or just once!
                </p>
              </motion.div>

              {/* Step 2 */}
              <motion.div 
                variants={cardVariant}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="bg-white rounded-3xl p-6 border border-accent-terracotta/5 shadow-md flex flex-col items-center text-center relative group"
              >
                {/* Step badge/ribbon */}
                <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-terracotta to-accent-amber text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                  2
                </div>

                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=500" 
                    alt="Certified Mopora cleaner sweeps and cleans" 
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-charcoal/20 to-transparent"></div>
                </div>

                <h3 className="font-display font-bold text-xl text-primary-charcoal mb-3 group-hover:text-accent-terracotta transition-colors">
                  We Handle The Cleaning
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed">
                  A certified residential cleaner comes over and cleans your place. Guaranteed quality or we come back and perform the cleaning 100% free.
                </p>
              </motion.div>

              {/* Step 3 */}
              <motion.div 
                variants={cardVariant}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="bg-white rounded-3xl p-6 border border-accent-terracotta/5 shadow-md flex flex-col items-center text-center relative group"
              >
                {/* Step badge/ribbon */}
                <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-terracotta to-accent-amber text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                  3
                </div>

                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=500" 
                    alt="Relaxing inside clean spotless home" 
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-charcoal/20 to-transparent"></div>
                </div>

                <h3 className="font-display font-bold text-xl text-primary-charcoal mb-3 group-hover:text-accent-terracotta transition-colors">
                  You Get To Relax
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed">
                  With our easy-to-use booking system, you can look forward to the next cleaning while you enjoy your spotless home.
                </p>
              </motion.div>

            </motion.div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-16">
            <Link 
              href="/#faq" 
              className="inline-flex justify-center items-center font-semibold text-primary-charcoal hover:text-accent-terracotta transition-colors px-8 py-3.5 border border-primary-charcoal/10 rounded-full bg-white hover:bg-mopora-cream shadow-sm text-sm"
            >
              Learn More
            </Link>
            <button 
              onClick={() => setPageQuoteOpen(true)}
              className="bg-primary-charcoal hover:bg-neutral-gray text-white font-semibold px-8 py-3.5 rounded-full transition-colors shadow-md text-sm cursor-pointer animate-pulse-slow"
            >
              Request a Quote
            </button>
          </div>

        </div>
      </section>

      {/* 2. Intro Section (Split Side-by-Side Grid) */}
      <section className="bg-mopora-cream py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Professional image of maid cleaning */}
            <div className="lg:col-span-5 relative order-last lg:order-first">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-video lg:aspect-square shadow-xl border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800" 
                  alt="Mopora professional maid dusting a clean shelf"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -top-4 -left-4 bg-primary-charcoal text-white p-3 rounded-2xl shadow-lg border border-neutral-gray/20">
                <Sparkles className="w-5 h-5 text-accent-amber animate-pulse" />
              </div>
            </div>

            {/* Right: Copy & CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 text-accent-terracotta font-bold text-xs uppercase tracking-widest bg-accent-terracotta/5 px-3.5 py-1.5 rounded-full border border-accent-terracotta/10">
                <span>About Our Firm</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal leading-tight">
                Welcome to{' '}
                <span className="relative inline-block pb-1.5 whitespace-nowrap">
                  <span>Mopora</span>
                  <svg className="absolute left-0 -bottom-1 w-full h-[8px] text-accent-terracotta overflow-visible pointer-events-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <motion.path
                      d="M2,8 C30,4 70,4 98,6"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </svg>
                </span>
                , <span className="gradient-text">{activeCity === "British" ? "UK" : activeCity}&apos;s</span> Trusted Cleaning Service!
              </h2>
              <p className="text-neutral-gray text-base leading-relaxed">
                At Mopora, we understand the demands of your busy life in London, Edinburgh, and Manchester. That&apos;s why we offer comprehensive cleaning services to bring order back into your home, allowing you to rediscover the joy of living.
              </p>
              <p className="text-neutral-gray text-base leading-relaxed">
                We handle the dust, sanitation, and grime using our highly vetted team, so you can claim back your weekends. Whether you need a standard home sweep, a seasonal deep clean, or an Airbnb guest turnover, Mopora ensures top-notch quality on every single call.
              </p>
              <div className="pt-2">
                <button 
                  onClick={() => setPageQuoteOpen(true)}
                  className="bg-primary-charcoal hover:bg-neutral-gray text-white font-semibold px-8 py-3.5 rounded-full transition-colors shadow-md text-sm cursor-pointer"
                >
                  Request a Quote
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Our Home Cleaning Services Grid */}
      <section id="services" className="bg-[#FCFAF7] py-20 border-t border-b border-accent-terracotta/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta">Custom Care Packages</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
              Our Home Cleaning Services
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Hand-tailored sanitation treatments designed to match the specific rhythm of your household.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            
            {/* Card 1: Residential */}
            <motion.div variants={cardVariant} className="bg-white rounded-2xl p-6 border border-accent-terracotta/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=500" 
                    alt="Residential living room dust wiping"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-primary-charcoal text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    Popular
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl text-primary-charcoal mb-3 group-hover:text-accent-terracotta transition-colors flex items-center space-x-2">
                  <Home className="w-5 h-5 text-accent-terracotta flex-shrink-0" />
                  <span>Residential Cleaning</span>
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed mb-6">
                  Consistent, scheduled cleanings to maintain your home&apos;s sparkle and comfort. Ideal for busy families and professionals seeking regular upkeep.
                </p>
              </div>
              <button 
                onClick={() => setPageQuoteOpen(true)}
                className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-accent-terracotta hover:text-accent-amber transition-colors mt-auto group/link"
              >
                <span>Book Service</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Card 2: Move-In/Out */}
            <motion.div variants={cardVariant} className="bg-white rounded-2xl p-6 border border-accent-terracotta/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=500" 
                    alt="Empty cleaned apartment room ready to move in"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display font-bold text-xl text-primary-charcoal mb-3 group-hover:text-accent-terracotta transition-colors flex items-center space-x-2">
                  <RefreshCw className="w-5 h-5 text-accent-terracotta flex-shrink-0" />
                  <span>Move-In / Move-Out</span>
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed mb-6">
                  A thorough, top-to-bottom sanitize designed to make moving simple. We&apos;ll leave your old space spotless or prepare your new property for occupancy.
                </p>
              </div>
              <button 
                onClick={() => setPageQuoteOpen(true)}
                className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-accent-terracotta hover:text-accent-amber transition-colors mt-auto group/link"
              >
                <span>Book Service</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Card 3: Deep Cleaning */}
            <motion.div variants={cardVariant} className="bg-white rounded-2xl p-6 border border-accent-terracotta/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=500" 
                    alt="Deep kitchen scrubbing with supplies"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display font-bold text-xl text-primary-charcoal mb-3 group-hover:text-accent-terracotta transition-colors flex items-center space-x-2">
                  <Layers className="w-5 h-5 text-accent-terracotta flex-shrink-0" />
                  <span>Deep Cleaning</span>
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed mb-6">
                  A comprehensive, detail-oriented scrubbing that targets built-up dirt, grime, and hard-to-reach areas. Perfect for seasonal resets or first-time bookings.
                </p>
              </div>
              <button 
                onClick={() => setPageQuoteOpen(true)}
                className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-accent-terracotta hover:text-accent-amber transition-colors mt-auto group/link"
              >
                <span>Book Service</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
              </button>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* 4. Our Commercial Cleaning Services Grid */}
      <section id="commercial" className="bg-mopora-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta">Business Solutions</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
              Our Commercial Cleaning Services
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Impeccable sanitary care for professional facilities and hospitality listings.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            
            {/* Card 1: Airbnb */}
            <motion.div variants={cardVariant} className="bg-[#FCFAF7] rounded-2xl p-6 border border-accent-terracotta/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="relative rounded-xl overflow-hidden aspect-video mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=600" 
                    alt="Airbnb bedroom bed setup freshly cleaned"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display font-bold text-xl text-primary-charcoal mb-3 group-hover:text-accent-terracotta transition-colors">
                  Airbnb Cleaning & Turnovers
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed mb-6">
                  Fast, detailed turnovers with laundry services and restocking checking. We guarantee 5-star sanitary reviews and flawless transitions for all your incoming travelers.
                </p>
              </div>
              <button 
                onClick={() => setPageQuoteOpen(true)}
                className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-accent-terracotta hover:text-accent-amber transition-colors mt-auto group/link"
              >
                <span>Book Turnover</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Card 2: Office/Commercial */}
            <motion.div variants={cardVariant} className="bg-[#FCFAF7] rounded-2xl p-6 border border-accent-terracotta/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="relative rounded-xl overflow-hidden aspect-video mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600" 
                    alt="Corporate empty office meeting room clean"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display font-bold text-xl text-primary-charcoal mb-3 group-hover:text-accent-terracotta transition-colors">
                  Commercial & Office Cleaning
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed mb-6">
                  Customizable corporate sanitization routines that promote a clean, healthy, and highly productive workspace. Designed for offices, retail hubs, and medical centers.
                </p>
              </div>
              <button 
                onClick={() => setPageQuoteOpen(true)}
                className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-accent-terracotta hover:text-accent-amber transition-colors mt-auto group/link"
              >
                <span>Request Quote</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
              </button>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* 5. Why Choose Mopora */}
      <section className="bg-[#FCFAF7] py-20 md:py-24 relative overflow-hidden border-t border-b border-accent-terracotta/5">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-accent-terracotta/5 rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta bg-accent-terracotta/5 px-3 py-1 rounded-full border border-accent-terracotta/10">
              Why Choose Mopora
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal leading-tight">
              Why Choose Mopora — The{' '}
              <span className="relative inline-block pb-1.5 mx-1 whitespace-nowrap">
                <span>In Demand</span>
                <svg className="absolute left-0 -bottom-1 w-full h-[8px] text-accent-terracotta overflow-visible pointer-events-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <motion.path
                    d="M2,8 C30,4 70,4 98,6"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </svg>
              </span>{' '}
              Cleaning Experience
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
              A premium client journey built on quality guarantees, flexibility, and skilled professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Feature 1 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-terracotta/5 hover:border-accent-terracotta/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-terracotta/10 flex items-center justify-center text-accent-terracotta">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-charcoal">Weekend Reservations</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                Busy schedules call for flexibility. We offer cleaning appointments on Saturdays and Sundays to accommodate your routine without extra surcharges.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-terracotta/5 hover:border-accent-terracotta/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-terracotta/10 flex items-center justify-center text-accent-terracotta">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-charcoal">Customized Services</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                No two properties are identical. We work closely with you to structure custom cleaning checklists that focus strictly on your target problem areas.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-terracotta/5 hover:border-accent-terracotta/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-terracotta/10 flex items-center justify-center text-accent-terracotta">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-charcoal">Professional Cleaning</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                Our cleaners are licensed, bonded, insured, and undergo rigorous training. They arrive in uniform with standard specialized machinery and detergents.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-terracotta/5 hover:border-accent-terracotta/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-terracotta/10 flex items-center justify-center text-accent-terracotta">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-charcoal">Easy Online Estimates</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                Skip long call wait-times and in-person walkthroughs. Quote calculator estimates are delivered in seconds via our rapid web intake platform.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Trust/Value Section */}
      <section className="bg-[#FCFAF7] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800" 
                  alt="Mopora cleaner sanitizing surfaces with cloth"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-lg border border-accent-terracotta/10 max-w-[200px] hidden sm:block">
                <span className="text-accent-terracotta font-display font-bold text-3xl">98%</span>
                <p className="text-neutral-gray text-xs mt-1">Client retention and satisfaction rate across the UK.</p>
              </div>
            </div>

            {/* Right: Copy & CTA */}
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta">Guaranteed Peace of Mind</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
                A Clean Space You Can Fully Trust
              </h2>
              <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
                At Mopora, we understand that allowing clean professionals into your private sanctuary requires immense trust. That is why we do not just filter candidates—we hold them to the highest safety and certification standards. From national background screenings to extensive training in specialty surface protection, our clean crew is built of dedicated, reliable employees.
              </p>
              <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
                We back every single appointment with our 100% Satisfaction Guarantee. If you notice any area that was overlooked or not cleaned to your exact satisfaction, contact us within 24 hours and we will send a team back to re-clean it immediately, completely free of charge.
              </p>
              <div className="pt-4">
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setPageQuoteOpen(true)}
                  className="bg-primary-charcoal text-white hover:bg-neutral-gray font-semibold px-8 py-3.5 rounded-full transition-colors shadow-md text-sm cursor-pointer"
                >
                  Book Your Guaranteed Service
                </motion.button>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* 8. FAQ Accordion */}
      <section id="faq" className="bg-[#FCFAF7] py-20">
        <div className="max-w-4xl mx-auto px-4">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta">Got Questions?</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Everything you need to know about Mopora&apos;s clean crew, scheduling, and policies.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-xl border border-accent-terracotta/5 overflow-hidden shadow-sm hover:shadow transition-shadow"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none cursor-pointer"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-primary-charcoal pr-4">
                      {item.q}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-accent-terracotta flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "transform rotate-180" : ""
                    }`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-1 text-sm text-neutral-gray leading-relaxed border-t border-neutral-gray/5">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. What Defines Mopora (3-Column Value Props with Parallax Background) */}
      <section 
        ref={whatDefinesRef}
        className="relative py-24 md:py-28 overflow-hidden border-t border-b border-accent-terracotta/5"
      >
        {/* Parallax Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div 
            style={{ y: yBg, scale: scaleBg }}
            className="absolute top-[-10%] left-0 w-full h-[120%]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=1600" 
              alt="Mopora professional cleaning equipment and sanitization background" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Dark Overlay matching style with accent tones */}
          <div className="absolute inset-0 bg-primary-charcoal/80 backdrop-blur-[2px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-amber bg-white/10 px-3 py-1 rounded-full border border-white/10">
              Our Core Focus
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              What Defines Mopora
            </h2>
            <p className="text-mopora-cream/80 text-sm sm:text-base leading-relaxed">
              The foundational pillars that separate us from typical agency clean providers.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            
            {/* Prop 1 */}
            <motion.div 
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex gap-4 items-start bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 hover:border-accent-terracotta/40 hover:bg-white/15 transition-all duration-500 shadow-lg group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-amber/20 text-accent-amber flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-white">Cleaning & Sanitation</h3>
                <p className="text-mopora-cream/90 text-sm leading-relaxed">
                  We utilize EPA-approved, high-efficiency disinfectants and custom microfibers for all surfaces, trapping dust and removing germs safely.
                </p>
              </div>
            </motion.div>

            {/* Prop 2 */}
            <motion.div 
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex gap-4 items-start bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 hover:border-accent-terracotta/40 hover:bg-white/15 transition-all duration-500 shadow-lg group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-amber/20 text-accent-amber flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-white">Skilled Professionals</h3>
                <p className="text-mopora-cream/90 text-sm leading-relaxed">
                  Every cleaner undergoes continuous training in property care, client communications, and surface diagnostics to guarantee premier service.
                </p>
              </div>
            </motion.div>

            {/* Prop 3 */}
            <motion.div 
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex gap-4 items-start bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 hover:border-accent-terracotta/40 hover:bg-white/15 transition-all duration-500 shadow-lg group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-amber/20 text-accent-amber flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Smile className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-white">We Are Always Here</h3>
                <p className="text-mopora-cream/90 text-sm leading-relaxed">
                  Our support coordinators are accessible by phone and live message. From rescheduling requests to custom instructions, we accommodate your needs.
                </p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>


      {/* 10. As Featured In Section */}
      <section className="bg-white py-16 border-t border-b border-neutral-gray/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-primary-charcoal">
            As Featured In
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-16 lg:gap-24">
            
            {/* The Spruce */}
            <div className="flex flex-col items-center select-none text-neutral-gray/60 hover:text-[#567a87] transition-colors duration-300">
              <div className="flex items-center space-x-2.5">
                {/* House outline */}
                <svg className="w-8 h-8 text-[#8ba5b0] stroke-[1.5]" viewBox="0 0 36 36" fill="none" stroke="currentColor">
                  <path d="M18 4L4 16h6v14h16V16h6L18 4z" />
                  <path d="M15 22h6v8h-6z" />
                  <path d="M26 8v4h3V8h-3z" />
                </svg>
                {/* the spruce text */}
                <div className="flex flex-col items-start leading-none">
                  <span className="font-serif text-[9px] tracking-wider uppercase font-medium">the</span>
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight">spruce</span>
                </div>
              </div>
              <span className="font-serif text-[8.5px] tracking-wide mt-1.5 opacity-90">Make your best home.</span>
            </div>

            {/* MyDomaine */}
            <div className="font-display font-light text-base sm:text-lg tracking-[0.25em] text-neutral-gray/60 hover:text-black transition-colors duration-300 select-none uppercase">
              MYDOMAINE
            </div>

            {/* Project Hatch */}
            <div className="font-sans font-extrabold text-base sm:text-lg tracking-tight text-[#1b2b4c]/70 hover:text-[#1b2b4c] transition-colors duration-300 select-none">
              Project Hatch
            </div>

            {/* Insider */}
            <div className="font-display font-black text-lg sm:text-xl tracking-tighter text-neutral-gray/60 hover:text-black transition-colors duration-300 select-none uppercase">
              INSIDER
            </div>

            {/* Real Homes */}
            <div className="flex flex-col items-start leading-[0.85] font-display font-black text-lg sm:text-xl text-neutral-gray/60 hover:text-black transition-colors duration-300 select-none tracking-tighter uppercase">
              <span>REAL</span>
              <span>HOMES</span>
            </div>

          </div>
        </div>
      </section>

      {/* 11. Comparison Table */}
      <section className="bg-[#FCFAF7] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta">Comparison Chart</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
              How Mopora Compares
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              We hold our clean solutions to the highest accountability benchmarks. See how we stand out.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-lg border border-accent-terracotta/10 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary-charcoal text-white font-display text-xs sm:text-sm">
                  <th className="p-4 sm:p-6 font-semibold">Service Features</th>
                  <th className="p-4 text-center font-semibold">Individual Cleaners</th>
                  <th className="p-4 text-center font-semibold">Other Agencies</th>
                  <th className="p-4 text-center font-semibold text-accent-amber bg-neutral-gray/25">Mopora Service</th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm text-neutral-gray divide-y divide-neutral-gray/10">
                {[
                  "Brings Premium Cleaning Supplies",
                  "Fully Insured & Bonded",
                  "Rigorous Criminal Background Checks",
                  "Living Wage Employer Certified",
                  "24-Hour Re-Clean Satisfaction Guarantee",
                  "Support Available 7 Days a Week",
                  "Consistent Dedicated Cleaners"
                ].map((feature, fIndex) => (
                  <tr key={fIndex} className="hover:bg-mopora-cream/50 transition-colors">
                    <td className="p-4 sm:p-5 font-medium text-primary-charcoal">{feature}</td>
                    
                    {/* Individual */}
                    <td className="p-4 text-center">
                      <div className="flex justify-center">
                        {fIndex === 0 ? (
                          <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded">Sometimes</span>
                        ) : (
                          <X className="w-4.5 h-4.5 text-red-500" />
                        )}
                      </div>
                    </td>
                    
                    {/* Other Agencies */}
                    <td className="p-4 text-center">
                      <div className="flex justify-center">
                        {[0, 1, 2, 5].includes(fIndex) ? (
                          <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded">Varies</span>
                        ) : (
                          <X className="w-4.5 h-4.5 text-red-500" />
                        )}
                      </div>
                    </td>
                    
                    {/* Mopora */}
                    <td className="p-4 text-center bg-neutral-gray/5 font-semibold text-primary-charcoal">
                      <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 300, delay: fIndex * 0.08 }}
                        className="flex justify-center"
                      >
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      </motion.div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* 12. Newsletter Signup Band */}
      <section className="bg-gradient-to-r from-accent-terracotta to-accent-amber py-16 text-white text-center relative overflow-hidden">
        <div className="absolute left-0 top-0 w-80 h-80 bg-white/5 rounded-full filter blur-2xl pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto px-4 relative z-10 space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full">Special Promotion</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Enjoy 10% Off Your First Cleaning Service
          </h2>
          <p className="text-white/80 text-sm sm:text-base max-w-lg mx-auto">
            Subscribe to our seasonal cleaning tips newsletter and unlock a 10% discount code immediately.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-2">
            <input 
              type="email" 
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-grow bg-white text-primary-charcoal placeholder-neutral-gray/60 px-5 py-3 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white border border-transparent transition-all"
            />
            <button 
              type="submit" 
              className="bg-primary-charcoal text-white hover:bg-neutral-gray font-semibold px-6 py-3 rounded-full text-sm transition-all shadow-md cursor-pointer flex-shrink-0"
            >
              Claim Discount
            </button>
          </form>

          {/* Success message popup */}
          <AnimatePresence>
            {newsletterSubscribed && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-emerald-600 border border-white/20 text-white p-3 rounded-full inline-flex items-center space-x-2 text-xs font-semibold px-6 shadow-lg"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Code MOPORA10 emailed! Check your spam folder if not received.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Quote modal for Home Page CTA buttons */}
      <AnimatePresence>
        {pageQuoteOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPageQuoteOpen(false)}
              className="fixed inset-0 bg-primary-charcoal/70 backdrop-blur-sm"
            ></motion.div>

            <div className="flex items-center justify-center min-h-screen p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-mopora-cream max-w-lg w-full rounded-2xl shadow-2xl p-6 sm:p-8 border border-accent-terracotta/20 z-10"
              >
                <button 
                  onClick={() => setPageQuoteOpen(false)}
                  className="absolute top-4 right-4 p-1.5 text-neutral-gray hover:text-primary-charcoal hover:bg-neutral-gray/10 rounded-full transition-colors focus:outline-none"
                >
                  <X className="w-5.5 h-5.5" />
                </button>

                {pageQuoteSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-bounce" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-primary-charcoal mb-2">Quote Request Received!</h3>
                    <p className="text-neutral-gray text-sm max-w-sm">
                      Thank you! One of Mopora&apos;s friendly cleaning coordinators will reach out to you within the next 30 minutes with your customized cleaning estimate.
                    </p>
                  </motion.div>
                ) : (
                  <div>
                    <div className="flex items-center space-x-2 text-accent-terracotta mb-2">
                      <Sparkles className="w-5 h-5" />
                      <span className="text-xs font-bold uppercase tracking-wider">Fast & Free Estimate</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-primary-charcoal mb-1">
                      Request Your Mopora Quote
                    </h3>
                    <p className="text-neutral-gray text-sm mb-6">
                      Tell us a little about your place and receive a detailed cleaning estimate instantly.
                    </p>

                    <form onSubmit={handlePageQuoteSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                          Full Name
                        </label>
                        <input 
                          type="text" 
                          required
                          value={quoteForm.name}
                          onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                          placeholder="Leslie Knope"
                          className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Email Address
                          </label>
                          <input 
                            type="email" 
                            required
                            value={quoteForm.email}
                            onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})}
                            placeholder="leslie@pawnee.gov"
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Phone Number
                          </label>
                          <input 
                            type="tel" 
                            required
                            value={quoteForm.phone}
                            onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                            placeholder="(555) 019-9234"
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Select Service
                          </label>
                          <select 
                            value={quoteForm.service}
                            onChange={(e) => setQuoteForm({...quoteForm, service: e.target.value})}
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors cursor-pointer"
                          >
                            <option>Residential Cleaning</option>
                            <option>Deep Cleaning</option>
                            <option>Move-In / Move-Out</option>
                            <option>Airbnb Cleaning</option>
                            <option>Commercial Cleaning</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Your City
                          </label>
                          <select 
                            value={quoteForm.city}
                            onChange={(e) => setQuoteForm({...quoteForm, city: e.target.value})}
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors cursor-pointer"
                          >
                            <option>London</option>
                            <option>Edinburgh</option>
                            <option>Bristol</option>
                            <option>York</option>
                            <option>Manchester</option>
                          </select>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button 
                          type="submit"
                          className="w-full bg-gradient-to-r from-accent-terracotta to-accent-amber text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all text-sm cursor-pointer"
                        >
                          Submit Estimate Request
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
