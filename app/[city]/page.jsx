"use client";

import { useState, useEffect, use } from "react";
import { notFound } from "next/navigation";
import { CITIES } from "@/data/cities";
import { useDatabaseServices } from "@/lib/useDatabaseServices";
import { buildAddressDetails } from "@/lib/formatAddress";
import {
  validateMinText,
  validateEmailField,
  validatePhoneField,
} from "@/lib/formValidation";
import FieldError from "@/components/FieldError";
import ServiceGrid from "@/components/ServiceGrid";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import { Check, X, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Testimonials from "@/components/Testimonials";

const LOCAL_FAQ = [
  {
    q: "How do you calculate cleaning quotes for my local home?",
    a: "Our local rates are completely standardized and transparent. We calculate quotes based on the number of bedrooms and bathrooms in your home rather than hourly rates. This guarantees that our cleaners stay for as long as it takes to complete our cleaning checklists."
  },
  {
    q: "Can I get the same cleaner for each recurring visit?",
    a: "Yes, absolutely! When you sign up for our weekly or bi-weekly recurring cleaning plans, we assign a dedicated local cleaning professional to your account. This ensures they become familiar with your specific home preferences."
  },
  {
    q: "Are the cleaning professionals fully background-checked in my area?",
    a: "Every cleaning professional on the Clearora team undergoes a national criminal background search, reference validation checks, and detailed hands-on training to guarantee safety and premium quality."
  }
];

const COMPARISON_FEATURES = [
  { name: "Living Wage Paid to Cleaners", local: true, other: false, indy: false },
  { name: "Eco-Friendly Non-Toxic Supplies Included", local: true, other: "Extra Charge", indy: "Bring Your Own" },
  { name: "Full Liability Insurance & Bond Coverage", local: true, other: true, indy: false },
  { name: "100% Quality Satisfaction Guarantee", local: true, other: false, indy: false },
  { name: "Background Checked & Uniformed Teams", local: true, other: false, indy: false },
  { name: "Transparent Flat-Rate bedroom pricing", local: true, other: false, indy: "Hourly only" }
];

export default function CityLocationPage({ params }) {
  const resolvedParams = use(params);
  const { city: citySlug } = resolvedParams;
  const city = CITIES.find((c) => c.slug === citySlug);
  const { services } = useDatabaseServices();

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "London",
    postalCode: "",
    addressDetails: "",
    service: "Regular Home Cleaning",
  });

  useEffect(() => {
    if (city) {
      setQuoteForm((prev) => ({ ...prev, city: city.name }));
    }
  }, [city]);

  // Lock body scroll when quote modal is open
  useEffect(() => {
    if (quoteModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [quoteModalOpen]);

  if (!city) {
    notFound();
  }

  // Display top 3 active services from database for location pages
  const locationServices = services.slice(0, 3);

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    const nameErr = validateMinText(quoteForm.name, 2, "Full Name");
    if (nameErr) errors.name = nameErr;
    const emailErr = validateEmailField(quoteForm.email);
    if (emailErr) errors.email = emailErr;
    const phoneErr = validatePhoneField(quoteForm.phone);
    if (phoneErr) errors.phone = phoneErr;
    const addressErr = validateMinText(quoteForm.addressDetails, 5, "Address");
    if (addressErr) errors.addressDetails = addressErr;
    if (quoteForm.postalCode.trim() && quoteForm.postalCode.trim().length < 3) {
      errors.postalCode = "Postal / ZIP Code must be at least 3 characters.";
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setIsSubmitting(true);
    setErrorMsg("");

    const selectedCity = quoteForm.city || city.name;
    const postal = quoteForm.postalCode.trim() || selectedCity;

    const payload = {
      customer: {
        full_name: quoteForm.name.trim(),
        email: quoteForm.email.trim(),
        phone: quoteForm.phone.trim(),
      },
      address: {
        postal_code: postal,
        property_type: "Residential",
        address_details: buildAddressDetails(quoteForm.addressDetails, selectedCity, postal),
      },
      service_type: quoteForm.service,
      bedrooms: 0,
      bathrooms: 0,
      cleaning_frequency: "One time",
    };

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const response = await fetch(`${apiBase}/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setQuoteSubmitted(true);
        setTimeout(() => {
          setQuoteSubmitted(false);
          setQuoteModalOpen(false);
          setQuoteForm({
            name: "",
            email: "",
            phone: "",
            city: city.name,
            postalCode: "",
            addressDetails: "",
            service: services[0]?.name || "Regular Home Cleaning",
          });
        }, 2500);
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error("Quote submission error:", errorData);
        setErrorMsg("Error submitting quote request. Please try again.");
      }
    } catch (error) {
      console.error("Quote submission error:", error);
      setErrorMsg("Error submitting quote request. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <div className="relative bg-[#FCFAF7]">
      
      {/* 1. Hero Section (Centered Full-Width Image Layout matching homepage style) */}
      <section className="relative min-h-[70vh] flex items-center bg-primary-navy py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1600" 
            alt={`Pristine cleaned home interior in ${city.name}`} 
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/80 to-transparent"></div>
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
            <motion.div variants={fadeUpVariant} className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent-teal to-accent-teal-light text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premium Quality Cleaning</span>
            </motion.div>

            <motion.h1 
              variants={fadeUpVariant} 
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white"
            >
              <span className="gradient-text">{city.name}&apos;s</span> Most{' '}
              <span className="relative inline-block pb-1.5 whitespace-nowrap">
                <span>In Demand</span>
                <svg className="absolute left-0 -bottom-1 w-full h-[8px] text-accent-teal-light overflow-visible pointer-events-none" viewBox="0 0 100 10" preserveAspectRatio="none">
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
              className="text-clearora-bg/90 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              {city.flavorText} Trust Clearora to deliver consistent, certified 5-star home sanitization.
            </motion.p>

            {/* CTA & Trust Badges */}
            <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-4 pt-2">
              <motion.button 
                whileHover={{ scale: 1.03, boxShadow: "0 10px 20px -5px rgba(217, 119, 87, 0.4)" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setQuoteModalOpen(true)}
                className="bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold px-8 py-4 rounded-full transition-all shadow-md shadow-accent-teal/20 text-center cursor-pointer"
              >
                Request a Quote
              </motion.button>
              <Link 
                href="/about" 
                className="inline-flex justify-center items-center font-semibold text-white hover:text-accent-teal-light transition-colors px-6 py-4 border border-white/20 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20"
              >
                Learn More About Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. Focused Service Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Popular Packages</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
            Our Services in {city.name}
          </h2>
          <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
            Professional sanitation checklists matching the specific layout and needs of your household.
          </p>
        </div>

        <ServiceGrid services={locationServices} />
      </section>

      {/* 3. Local Trust copy section */}
      <section className="py-20 bg-white border-t border-b border-neutral-gray/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/5 px-3 py-1 rounded-full border border-accent-teal/10">
            Trusted Regionally
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
            Why {city.name} Trusts Clearora
          </h2>
          <p className="text-neutral-gray text-base sm:text-lg leading-relaxed text-left sm:text-center">
            {city.whyTrust}
          </p>
        </div>
      </section>

      {/* 4. Comparison Table (reused from Home) */}
      <section className="py-20 bg-[#FCFAF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Compare Providers</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              Clearora vs. Others in {city.name}
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              See how we stack up against independent options and standard agencies.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-accent-teal/5 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary-navy text-white text-xs sm:text-sm font-semibold uppercase tracking-wider">
                    <th className="p-4 sm:p-5">Service Standard</th>
                    <th className="p-4 sm:p-5 text-center">Independent Cleaners</th>
                    <th className="p-4 sm:p-5 text-center">Standard Agencies</th>
                    <th className="p-4 sm:p-5 text-center bg-primary-navy/80">Clearora Team</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-gray/10 text-xs sm:text-sm">
                  {COMPARISON_FEATURES.map((feature, fIndex) => (
                    <tr key={fIndex} className="hover:bg-clearora-bg/10 transition-colors">
                      <td className="p-4 font-medium text-primary-navy">{feature.name}</td>
                      
                      {/* Indy Cleaners */}
                      <td className="p-4 text-center text-neutral-gray">
                        {typeof feature.indy === "string" ? (
                          <span className="text-xs px-2 py-0.5 bg-neutral-gray/10 rounded">{feature.indy}</span>
                        ) : feature.indy ? (
                          <Check className="w-5 h-5 text-emerald-600 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-red-500 mx-auto" />
                        )}
                      </td>
                      
                      {/* Other Agencies */}
                      <td className="p-4 text-center text-neutral-gray">
                        {typeof feature.other === "string" ? (
                          <span className="text-xs px-2 py-0.5 bg-neutral-gray/10 rounded">{feature.other}</span>
                        ) : feature.other ? (
                          <Check className="w-5 h-5 text-emerald-600 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-red-500 mx-auto" />
                        )}
                      </td>
                      
                      {/* Clearora */}
                      <td className="p-4 text-center bg-neutral-gray/5 font-semibold text-primary-navy">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      <Testimonials cityName={city.name} />

      {/* 5. Accordion FAQs */}
      <section className="py-20 bg-white border-t border-b border-neutral-gray/5">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Location Help</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              Location FAQ
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Got specific questions about booking in {city.name}? Here are our policies.
            </p>
          </div>

          <FAQAccordion items={LOCAL_FAQ} />
        </div>
      </section>

      {/* 6. Closing CTA Section */}
      <CTASection 
        title={`Enjoy a Spotless Home in ${city.name}`}
        description={`Secure your clean schedule slot in ${city.name} today. Our satisfaction guarantee covers every sweep.`}
        buttonText="Get Your Free Estimate"
        buttonLink="/book-now"
      />

      {/* Localized Quote Modal popup */}
      <AnimatePresence>
        {quoteModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuoteModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            <div className="flex items-center justify-center min-h-screen p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-clearora-bg max-w-lg w-full rounded-2xl shadow-2xl p-6 sm:p-8 border border-accent-teal/20 z-10"
              >
                <button 
                  onClick={() => setQuoteModalOpen(false)}
                  className="absolute top-4 right-4 p-1.5 text-neutral-gray hover:text-primary-navy hover:bg-neutral-gray/10 rounded-full transition-colors focus:outline-none"
                >
                  <X className="w-5.5 h-5.5" />
                </button>

                {quoteSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-primary-navy mb-2">Quote Request Received!</h3>
                    <p className="text-neutral-gray text-sm max-w-sm">
                      Thank you! One of Clearora&apos;s friendly cleaning coordinators will reach out to you within the next 30 minutes with your customized cleaning estimate.
                    </p>
                  </motion.div>
                ) : (
                  <div>
                    <div className="flex items-center space-x-2 text-accent-teal mb-2">
                      <Sparkles className="w-5 h-5" />
                      <span className="text-xs font-bold uppercase tracking-wider">Fast & Free Estimate</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-primary-navy mb-1">
                      Request Your Clearora Quote
                    </h3>
                    <p className="text-neutral-gray text-sm mb-6">
                      Tell us a little about your place in {city.name} and receive a detailed cleaning estimate instantly.
                    </p>

                    {errorMsg && (
                      <div className="mb-4 bg-red-50 text-red-600 px-4 py-2.5 rounded-lg text-sm font-semibold border border-red-100">
                        {errorMsg}
                      </div>
                    )}

                    <form noValidate onSubmit={handleQuoteSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                          Full Name
                        </label>
                        <input 
                          type="text" 
                          value={quoteForm.name}
                          onChange={(e) => {
                            setQuoteForm({...quoteForm, name: e.target.value});
                            setFieldErrors((prev) => (prev.name ? { ...prev, name: "" } : prev));
                          }}
                          placeholder="Leslie Knope"
                          className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors ${fieldErrors.name ? "border-red-500" : "border-neutral-gray/20"}`}
                        />
                        <FieldError message={fieldErrors.name} />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Email Address
                          </label>
                          <input 
                            type="email" 
                            value={quoteForm.email}
                            onChange={(e) => {
                              setQuoteForm({...quoteForm, email: e.target.value});
                              setFieldErrors((prev) => (prev.email ? { ...prev, email: "" } : prev));
                            }}
                            placeholder="leslie@pawnee.gov"
                            className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors ${fieldErrors.email ? "border-red-500" : "border-neutral-gray/20"}`}
                          />
                          <FieldError message={fieldErrors.email} />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Phone Number
                          </label>
                          <input 
                            type="tel" 
                            value={quoteForm.phone}
                            onChange={(e) => {
                              setQuoteForm({...quoteForm, phone: e.target.value});
                              setFieldErrors((prev) => (prev.phone ? { ...prev, phone: "" } : prev));
                            }}
                            placeholder="(555) 019-9234"
                            className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors ${fieldErrors.phone ? "border-red-500" : "border-neutral-gray/20"}`}
                          />
                          <FieldError message={fieldErrors.phone} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Select Service
                          </label>
                          <select 
                            value={services.some((s) => s.name === quoteForm.service) ? quoteForm.service : (services[0]?.name || quoteForm.service)}
                            onChange={(e) => setQuoteForm({...quoteForm, service: e.target.value})}
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors cursor-pointer"
                          >
                            {services.map((s) => (
                              <option key={s.id || s.slug || s.name} value={s.name}>{s.name}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Your City
                          </label>
                          <select 
                            value={quoteForm.city}
                            onChange={(e) => setQuoteForm({...quoteForm, city: e.target.value})}
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors cursor-pointer"
                          >
                            {CITIES.map((c) => (
                              <option key={c.slug} value={c.name}>{c.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Address *
                          </label>
                          <input
                            type="text"
                            value={quoteForm.addressDetails}
                            onChange={(e) => {
                              setQuoteForm({...quoteForm, addressDetails: e.target.value});
                              setFieldErrors((prev) => (prev.addressDetails ? { ...prev, addressDetails: "" } : prev));
                            }}
                            placeholder="e.g. 221B Baker Street, Flat 2"
                            className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors ${fieldErrors.addressDetails ? "border-red-500" : "border-neutral-gray/20"}`}
                          />
                          <FieldError message={fieldErrors.addressDetails} />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Postal / ZIP Code
                          </label>
                          <input
                            type="text"
                            value={quoteForm.postalCode}
                            onChange={(e) => {
                              setQuoteForm({...quoteForm, postalCode: e.target.value});
                              setFieldErrors((prev) => (prev.postalCode ? { ...prev, postalCode: "" } : prev));
                            }}
                            placeholder="e.g. SW1A 1AA"
                            className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors ${fieldErrors.postalCode ? "border-red-500" : "border-neutral-gray/20"}`}
                          />
                          <FieldError message={fieldErrors.postalCode} />
                        </div>
                      </div>

                      <div className="pt-2">
                        <button 
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all text-sm cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                        >
                          {isSubmitting ? (
                            <>
                              <svg className="w-4 h-4 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                              <span>Processing...</span>
                            </>
                          ) : (
                            <span>Submit Estimate Request</span>
                          )}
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
