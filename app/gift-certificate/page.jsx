"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";
import { Gift, Mail, Calendar, Sparkles, DollarSign, Check } from "lucide-react";
import {
  validateMinText,
  validateEmailField,
} from "@/lib/formValidation";
import FieldError from "@/components/FieldError";

const PRESETS = [50, 100, 200];

export default function GiftCertificatePage() {
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customValue, setCustomValue] = useState("");
  const [isCustomSelected, setIsCustomSelected] = useState(false);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [purchaseSubmitted, setPurchaseSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePresetSelect = (val) => {
    setIsCustomSelected(false);
    setSelectedAmount(val);
    setFieldErrors((prev) => (prev.customValue ? { ...prev, customValue: "" } : prev));
  };

  const handleCustomSelect = () => {
    setIsCustomSelected(true);
    setSelectedAmount(customValue ? parseFloat(customValue) : 0);
  };

  const handleCustomChange = (e) => {
    const val = e.target.value;
    setCustomValue(val);
    setSelectedAmount(val ? parseFloat(val) : 0);
    setFieldErrors((prev) => (prev.customValue ? { ...prev, customValue: "" } : prev));
  };

  const handlePurchaseSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (isCustomSelected) {
      const num = parseFloat(customValue);
      if (!customValue.trim() || Number.isNaN(num)) {
        errors.customValue = "Please enter a custom voucher amount.";
      } else if (num < 25 || num > 1000) {
        errors.customValue = "Amount must be between $25 and $1,000.";
      }
    }
    const nameErr = validateMinText(recipientName, 2, "Recipient Name");
    if (nameErr) errors.recipientName = nameErr;
    const emailErr = validateEmailField(recipientEmail);
    if (emailErr) errors.recipientEmail = emailErr;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setPurchaseSubmitted(true);
      setTimeout(() => {
        setPurchaseSubmitted(false);
        setSelectedAmount(100);
        setCustomValue("");
        setIsCustomSelected(false);
        setRecipientName("");
        setRecipientEmail("");
      }, 3000);
    }, 1000);
  };

  return (
    <div className="relative bg-[#FCFAF7]">
      {/* 1. Page Hero */}
      <PageHero 
        title="Give the Gift of a Clean Home"
        subtitle="Surprise your friends, family, or partners with a Clearora cleaning credit. Perfect for birthdays, housewarmings, or newborn celebrations."
      />

      {/* 2. Selector Mockup Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Gift Card Purchase Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-accent-teal/5 shadow-xl space-y-6">
            <div>
              <h2 className="font-display font-bold text-2xl text-primary-navy">
                Select Voucher Details
              </h2>
              <p className="text-neutral-gray text-xs sm:text-sm mt-1">
                Choose a pre-defined voucher credit value or enter a custom amount:
              </p>
            </div>

            {purchaseSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 animate-bounce">
                  <Gift className="w-9 h-9" />
                </div>
                <h3 className="font-display font-bold text-2xl text-primary-navy">Order Initiated!</h3>
                <p className="text-neutral-gray text-sm max-w-sm">
                  Thank you! Your mockup purchase transaction of <strong className="text-accent-teal">${selectedAmount}</strong> is recorded. (This is a visual demo).
                </p>
              </motion.div>
            ) : (
              <form noValidate onSubmit={handlePurchaseSubmit} className="space-y-6">
                
                {/* Preset Options Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {PRESETS.map((amt) => {
                    const isSelected = !isCustomSelected && selectedAmount === amt;
                    return (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => handlePresetSelect(amt)}
                        className={`p-4 rounded-xl border text-center transition-all cursor-pointer font-display font-bold text-lg flex flex-col items-center justify-center relative ${
                          isSelected 
                            ? "bg-accent-teal/5 border-accent-teal text-accent-teal shadow-sm" 
                            : "bg-white border-neutral-gray/20 text-primary-navy hover:border-accent-teal/40 hover:bg-clearora-bg/10"
                        }`}
                      >
                        <span>${amt}</span>
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 w-4.5 h-4.5 rounded-full bg-accent-teal text-white flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                  
                  {/* Custom Option */}
                  <button
                    type="button"
                    onClick={handleCustomSelect}
                    className={`p-4 rounded-xl border text-center transition-all cursor-pointer font-display font-bold text-sm flex flex-col items-center justify-center relative ${
                      isCustomSelected 
                        ? "bg-accent-teal/5 border-accent-teal text-accent-teal shadow-sm" 
                        : "bg-white border-neutral-gray/20 text-primary-navy hover:border-accent-teal/40 hover:bg-clearora-bg/10"
                    }`}
                  >
                    <span>Custom</span>
                    {isCustomSelected && (
                      <div className="absolute top-1.5 right-1.5 w-4.5 h-4.5 rounded-full bg-accent-teal text-white flex items-center justify-center">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </button>
                </div>

                {/* Custom input toggle */}
                {isCustomSelected && (
                  <div className="relative">
                    <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                      Enter Custom Value ($)
                    </label>
                    <div className="relative max-w-[200px]">
                      <DollarSign className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-neutral-gray" />
                      <input 
                        type="number" 
                        min="25"
                        max="1000"
                        value={customValue}
                        onChange={handleCustomChange}
                        placeholder="Custom amount"
                        className={`w-full bg-white border rounded-lg pl-9 pr-4 py-2 text-sm text-primary-navy focus:outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors ${fieldErrors.customValue ? "border-red-500" : "border-neutral-gray/20"}`}
                      />
                    </div>
                    <FieldError message={fieldErrors.customValue} />
                    <span className="text-[10px] text-neutral-gray/70 block mt-1">Minimum amount is $25, maximum is $1,000.</span>
                  </div>
                )}

                {/* Recipient Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                      Recipient Name
                    </label>
                    <input 
                      type="text" 
                      value={recipientName}
                      onChange={(e) => {
                        setRecipientName(e.target.value);
                        setFieldErrors((prev) => (prev.recipientName ? { ...prev, recipientName: "" } : prev));
                      }}
                      placeholder="Ann Perkins"
                      className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors ${fieldErrors.recipientName ? "border-red-500" : "border-neutral-gray/20"}`}
                    />
                    <FieldError message={fieldErrors.recipientName} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                      Recipient Email
                    </label>
                    <input 
                      type="email" 
                      value={recipientEmail}
                      onChange={(e) => {
                        setRecipientEmail(e.target.value);
                        setFieldErrors((prev) => (prev.recipientEmail ? { ...prev, recipientEmail: "" } : prev));
                      }}
                      placeholder="ann@pawnee.gov"
                      className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors ${fieldErrors.recipientEmail ? "border-red-500" : "border-neutral-gray/20"}`}
                    />
                    <FieldError message={fieldErrors.recipientEmail} />
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-gray/5">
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
                      <span>Purchase ${selectedAmount > 0 ? selectedAmount : 0} Voucher Card</span>
                    )}
                  </button>
                </div>

              </form>
            )}
          </div>

          {/* Right Column: Visual gift card card & how it works */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Rich visual layout of the voucher card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[1.58/1] shadow-2xl bg-gradient-to-tr from-accent-teal to-accent-teal-light text-white p-6 sm:p-8 flex flex-col justify-between border border-white/10 group">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-15"></div>
              
              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded">Digital Gift Card</span>
                  <h3 className="font-display font-bold text-2xl">Clearora Clean Credit</h3>
                </div>
                <Gift className="w-8 h-8 text-white/90" />
              </div>

              <div className="relative z-10 flex justify-between items-end">
                <div className="text-xs text-white/80">
                  <span className="block text-[9px] uppercase tracking-wider">Valid Across</span>
                  <span className="font-semibold">All Clearora Services</span>
                </div>
                <span className="font-display font-black text-4xl sm:text-5xl tracking-tight">${selectedAmount > 0 ? selectedAmount : 0}</span>
              </div>
            </div>

            {/* How Gift Certificates Work */}
            <div className="bg-white p-8 rounded-3xl border border-accent-teal/5 shadow-md space-y-6">
              <h3 className="font-display font-bold text-lg text-primary-navy">
                How It Works
              </h3>
              
              <ul className="space-y-4 text-xs sm:text-sm text-neutral-gray">
                <li className="flex items-start space-x-3.5">
                  <div className="w-6 h-6 rounded-full bg-accent-teal/10 text-accent-teal flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <strong className="text-primary-navy block">Instant Digital Delivery</strong>
                    Vouchers are generated immediately and sent straight to the recipient&apos;s email address with instructions.
                  </div>
                </li>
                <li className="flex items-start space-x-3.5">
                  <div className="w-6 h-6 rounded-full bg-accent-teal/10 text-accent-teal flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <strong className="text-primary-navy block">Redeem Against Any Service</strong>
                    Voucher credits apply to standard residential sweeps, seasonal deep cleaning, or move-out checklists.
                  </div>
                </li>
                <li className="flex items-start space-x-3.5">
                  <div className="w-6 h-6 rounded-full bg-accent-teal/10 text-accent-teal flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <strong className="text-primary-navy block">No Expiration Dates</strong>
                    Clearora gift certificates never expire. Recipients can book whenever they need home sanitizing.
                  </div>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 3. Reused CTA */}
      <CTASection 
        title="Want to Schedule a Cleaning for Yourself?"
        description="Fill out our standard 3-step booking estimate form to schedule your premium cleaning visit today."
        buttonText="Get Your Free Estimate"
        buttonLink="/book-now"
      />
    </div>
  );
}
