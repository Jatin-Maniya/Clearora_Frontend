"use client";

import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, MapPin, Send, CheckCircle } from "lucide-react";
import { useState } from "react";
import {
  validateMinText,
  validateEmailField,
  validatePhoneField,
  validateRequired,
} from "@/lib/formValidation";
import FieldError from "@/components/FieldError";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const inputVariant = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const CONTACT_CITIES = [
  {
    name: "London",
    phone: "+44 20 7946 0958",
    email: "london@clearora.co.uk",
    hours: "Monday–Sunday, 9 AM–9 PM GMT",
    address: "Suite 12, 45 Fitzroy Square, London W1T 6EB",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158858.130022416!2d-0.24168146747441584!3d51.52855824147775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
  },
  {
    name: "Edinburgh",
    phone: "+44 131 496 0872",
    email: "edinburgh@clearora.co.uk",
    hours: "Monday–Sunday, 9 AM–9 PM GMT",
    address: "10 Queensferry St, Edinburgh EH2 4PG",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d71597.55400262192!2d-3.2764121566854124!3d55.94073379207011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4887b800a5982623%3A0xff24d9e13d2c1524!2sEdinburgh%2C%20UK!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
  },
  {
    name: "Bristol",
    phone: "+44 117 908 7215",
    email: "bristol@clearora.co.uk",
    hours: "Monday–Sunday, 9 AM–9 PM GMT",
    address: "Harbourside House, 47 Welch Back, Bristol BS1 4SB",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d80362.43477121655!2d-2.650893308350106!3d51.45842880017163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4871836681b3d8fb%3A0x8de39e99eb664654!2sBristol%2C%20UK!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
  },
  {
    name: "York",
    phone: "+44 1904 628 493",
    email: "york@clearora.co.uk",
    hours: "Monday–Sunday, 9 AM–9 PM GMT",
    address: "24 St. Saviourgate, York YO1 8NN",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37482.474671239845!2d-1.1219973215264354!3d53.9590554902341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487930058b8f0cbb%3A0x67db2371b2d713c7!2sYork%2C%20UK!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
  },
  {
    name: "Manchester",
    phone: "+44 161 832 9407",
    email: "manchester@clearora.co.uk",
    hours: "Monday–Sunday, 9 AM–9 PM GMT",
    address: "Spinningfields, 3 Hardman St, Manchester M3 3HF",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d75225.10982563351!2d-2.3117462002167733!3d53.48075932599723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a4d4c5226f5db%3A0x1949c1a501162157!2sManchester%2C%20UK!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
  }
];

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [activeCityIndex, setActiveCityIndex] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const updateContactField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    const firstErr = validateMinText(formData.firstName, 2, "First Name");
    if (firstErr) errors.firstName = firstErr;
    const lastErr = validateRequired(formData.lastName, "Last Name");
    if (lastErr) errors.lastName = lastErr;
    const emailErr = validateEmailField(formData.email);
    if (emailErr) errors.email = emailErr;
    const phoneErr = validatePhoneField(formData.phone);
    if (phoneErr) errors.phone = phoneErr;
    const msgErr = validateMinText(formData.message, 5, "Message");
    if (msgErr) errors.message = msgErr;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitError("");
    setIsSubmitting(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const response = await fetch(`${apiBase}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim()
        }),
      });
      
      if (response.ok) {
        setFormSubmitted(true);
        setTimeout(() => {
          setFormSubmitted(false);
          setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" });
        }, 3000);
      } else {
        setSubmitError("There was an error submitting your message. Please try again.");
      }
    } catch {
      setSubmitError("There was an error submitting your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeCity = CONTACT_CITIES[activeCityIndex];

  return (
    <div className="relative bg-[#FCFAF7]">
      {/* 1. Page Hero */}
      <PageHero 
        title="Contact Clearora Support"
        subtitle="Have special cleaning requests, schedule changes, or janitorial inquiries? Send us a message and our team will get back to you shortly."
      />

      {/* 2. Contact Details & Form Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-accent-teal/5 shadow-xl">
            <h2 className="font-display font-bold text-2xl text-primary-navy mb-6">
              Send Us a Message
            </h2>

            {formSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="font-display font-bold text-2xl text-primary-navy">Message Delivered!</h3>
                <p className="text-neutral-gray text-sm max-w-sm">
                  Thank you! Your message has been sent successfully. A Clearora representative will contact you shortly.
                </p>
              </motion.div>
            ) : (
              <motion.form 
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                noValidate
                onSubmit={handleSubmit} 
                className="space-y-5"
              >
                {submitError && (
                  <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-xs font-semibold border border-red-100">
                    {submitError}
                  </div>
                )}
                {/* Name fields */}
                <motion.div variants={inputVariant} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                      First Name
                    </label>
                    <input 
                      type="text" 
                      value={formData.firstName}
                      onChange={(e) => updateContactField("firstName", e.target.value)}
                      placeholder="Leslie"
                      className={`w-full bg-white premium-card border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:ring-2 focus:ring-accent-teal transition-colors shadow-sm ${fieldErrors.firstName ? "border-red-500" : "border-transparent"}`}
                    />
                    <FieldError message={fieldErrors.firstName} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                      Last Name
                    </label>
                    <input 
                      type="text" 
                      value={formData.lastName}
                      onChange={(e) => updateContactField("lastName", e.target.value)}
                      placeholder="Knope"
                      className={`w-full bg-white premium-card border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:ring-2 focus:ring-accent-teal transition-colors shadow-sm ${fieldErrors.lastName ? "border-red-500" : "border-transparent"}`}
                    />
                    <FieldError message={fieldErrors.lastName} />
                  </div>
                </motion.div>

                {/* Email and Phone fields */}
                <motion.div variants={inputVariant} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => updateContactField("email", e.target.value)}
                      placeholder="leslie@pawnee.gov"
                      className={`w-full bg-white premium-card border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:ring-2 focus:ring-accent-teal transition-colors shadow-sm ${fieldErrors.email ? "border-red-500" : "border-transparent"}`}
                    />
                    <FieldError message={fieldErrors.email} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                      Phone Number
                    </label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => updateContactField("phone", e.target.value)}
                      placeholder="+44 7700 900077"
                      className={`w-full bg-white premium-card border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:ring-2 focus:ring-accent-teal transition-colors shadow-sm ${fieldErrors.phone ? "border-red-500" : "border-transparent"}`}
                    />
                    <FieldError message={fieldErrors.phone} />
                  </div>
                </motion.div>

                {/* Message field */}
                <motion.div variants={inputVariant}>
                  <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                    Your Message
                  </label>
                  <textarea 
                    rows="5"
                    value={formData.message}
                    onChange={(e) => updateContactField("message", e.target.value)}
                    placeholder="Tell us about your cleaning needs or questions..."
                    className={`w-full bg-white premium-card border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:ring-2 focus:ring-accent-teal transition-colors shadow-sm ${fieldErrors.message ? "border-red-500" : "border-transparent"}`}
                  ></textarea>
                  <FieldError message={fieldErrors.message} />
                </motion.div>

                {/* Submit button */}
                <motion.div variants={inputVariant} className="pt-2">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all text-sm cursor-pointer flex items-center space-x-2 border-0 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="w-4 h-4 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </motion.div>
              </motion.form>
            )}
          </div>

          {/* Right Column: Contact Info Card & Maps Selector */}
          <div className="lg:col-span-5 space-y-6 flex flex-col">
            <div>
              <span className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-3">
                Select Your Nearest City Hub
              </span>
              <div className="flex flex-wrap gap-2 mb-4">
                {CONTACT_CITIES.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setActiveCityIndex(idx)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      activeCityIndex === idx
                        ? "bg-accent-teal text-white border-accent-teal shadow-md shadow-accent-teal/20"
                        : "bg-white text-neutral-gray border-neutral-gray/15 hover:border-accent-teal/40"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact details for selected city */}
            <div className="bg-primary-navy text-white p-7 sm:p-8 rounded-3xl space-y-5 shadow-xl relative overflow-hidden border border-neutral-gray/20">
              <div className="absolute right-[-10%] top-[-10%] w-40 h-40 bg-white/5 rounded-full filter blur-xl"></div>
              
              <h3 className="font-display font-bold text-xl text-white">
                Clearora {activeCity.name} Hub
              </h3>
              
              <div className="space-y-4 text-sm text-clearora-bg/80">
                <div className="flex items-center space-x-3.5">
                  <Phone className="w-5 h-5 text-accent-teal-light flex-shrink-0" />
                  <a href={`tel:${activeCity.phone.replace(/\s+/g, '')}`} className="hover:text-accent-teal-light transition-colors font-medium">
                    {activeCity.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-3.5">
                  <Mail className="w-5 h-5 text-accent-teal-light flex-shrink-0" />
                  <a href={`mailto:${activeCity.email}`} className="hover:text-accent-teal-light transition-colors font-medium">
                    {activeCity.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3.5">
                  <Clock className="w-5 h-5 text-accent-teal-light flex-shrink-0" />
                  <span>{activeCity.hours}</span>
                </div>
                <div className="flex items-center space-x-3.5">
                  <MapPin className="w-5 h-5 text-accent-teal-light flex-shrink-0" />
                  <span>{activeCity.address}</span>
                </div>
              </div>
            </div>

            {/* Real responsive Map Frame */}
            <div className="rounded-3xl border border-neutral-gray/15 overflow-hidden aspect-[4/3] shadow-md relative bg-neutral-gray/10 min-h-[250px]">
              <iframe
                src={activeCity.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Clearora Service Map for ${activeCity.name}`}
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Reused CTA */}
      <CTASection 
        title="Ready to Clean Your Space?"
        description="Book your standard or deep home clean directly through our interactive visualizer in just three steps."
        buttonText="Get a Free Quote"
        buttonLink="/book-now"
      />
    </div>
  );
}
