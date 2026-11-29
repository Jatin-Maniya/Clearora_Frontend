"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronLeft, CheckCircle2, ChevronDown, MapPin, Calendar, Clock, Home, Sparkles, Loader2 } from "lucide-react";
import { useDatabaseServices } from "@/lib/useDatabaseServices";
import { buildAddressDetails } from "@/lib/formatAddress";
import {
  validateMinText,
  validateEmailField,
  validatePhoneField,
  validateRequired,
  scrollToFirstFieldError,
} from "@/lib/formValidation";
import FieldError from "@/components/FieldError";

export default function MultiStepQuoteModal({ isOpen, onClose, initialData = null }) {
  const { services } = useDatabaseServices();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Data aligned with Requirement 9
  const [formData, setFormData] = useState(() => ({
    postalCode: "",
    addressDetails: "",
    propertyType: initialData?.propertyType || "House",
    bedrooms: initialData?.bedrooms || "2",
    bathrooms: initialData?.bathrooms || "1",
    serviceType: initialData?.serviceType || "Regular Home Cleaning",
    frequency: initialData?.frequency || "One time",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    notes: ""
  }));

  const updateForm = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => (prev[key] ? { ...prev, [key]: "" } : prev));
    setErrorMsg("");
  };

  const validateStep = () => {
    const errors = {};
    if (step === 1) {
      const postalErr = validateMinText(formData.postalCode, 3, "Postal / ZIP Code");
      if (postalErr) errors.postalCode = postalErr;
      const addressErr = validateMinText(formData.addressDetails, 5, "Address");
      if (addressErr) errors.addressDetails = addressErr;
    }
    if (step === 3) {
      const dateErr = validateRequired(formData.date, "Preferred Date");
      if (dateErr) errors.date = dateErr;
      const timeErr = validateRequired(formData.time, "Preferred Time");
      if (timeErr) errors.time = timeErr;
    }
    if (step === 4) {
      const nameErr = validateMinText(formData.name, 2, "Full Name");
      if (nameErr) errors.name = nameErr;
      const emailErr = validateEmailField(formData.email);
      if (emailErr) errors.email = emailErr;
      const phoneErr = validatePhoneField(formData.phone);
      if (phoneErr) errors.phone = phoneErr;
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      scrollToFirstFieldError();
      return false;
    }
    setFieldErrors({});
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsSubmitting(true);
    const payload = {
      customer: {
        full_name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim()
      },
      address: {
        postal_code: formData.postalCode.trim(),
        property_type: formData.propertyType,
        address_details: buildAddressDetails(formData.addressDetails, "", formData.postalCode)
      },
      service_type: formData.serviceType,
      bedrooms: parseInt(formData.bedrooms) || 0,
      bathrooms: parseInt(formData.bathrooms) || 0,
      preferred_date: formData.date,
      preferred_time: formData.time,
      cleaning_frequency: formData.frequency,
      additional_requirements: formData.notes.trim()
    };

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const response = await fetch(`${apiBase}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setStep(1);
          setFormData({
            postalCode: "",
            addressDetails: "",
            propertyType: "House",
            bedrooms: "2",
            bathrooms: "1",
            serviceType: "Regular Home Cleaning",
            frequency: "One time",
            date: "",
            time: "",
            name: "",
            email: "",
            phone: "",
            notes: ""
          });
          onClose();
        }, 3000);
      } else {
        const errorData = await response.json();
        console.error("Submission error:", errorData);
        setErrorMsg("Error submitting quote request. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("Error submitting quote request. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-primary-navy/40 backdrop-blur-sm"
      ></motion.div>

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-premium overflow-hidden z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-neutral-gray/10 bg-gray-50/50">
          <div>
            <h2 className="font-display font-bold text-xl text-primary-navy">Get a Free Quote</h2>
            {!submitted && (
              <p className="text-xs text-neutral-gray mt-1">Step {step} of 4</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-gray/10 text-neutral-gray transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        {!submitted && (
          <div className="h-1 bg-neutral-gray/10 w-full">
            <motion.div
              className="h-full bg-accent-teal"
              initial={{ width: "25%" }}
              animate={{ width: `${(step / 4) * 100}%` }}
              transition={{ duration: 0.3 }}
            ></motion.div>
          </div>
        )}

        {/* Error Message Display */}
        {errorMsg && (
          <div className="bg-red-50 text-red-600 px-6 py-3 text-sm font-semibold border-b border-red-100 flex items-center justify-center">
            {errorMsg}
          </div>
        )}

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-secondary-mint text-accent-teal rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary-navy mb-3">Quote Request Sent!</h3>
                <p className="text-neutral-gray text-sm max-w-sm">
                  Thank you! We've received your details and will send you a personalized quote shortly.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* STEP 1: PROPERTY */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 text-primary-navy mb-6">
                      <div className="p-2 bg-accent-teal/10 rounded-lg text-accent-teal">
                        <Home className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg">Tell us about your property</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Postal / ZIP Code *</label>
                        <input
                          type="text"
                          value={formData.postalCode}
                          onChange={(e) => updateForm("postalCode", e.target.value)}
                          placeholder="e.g. SW1A 1AA"
                          className={`w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors ${fieldErrors.postalCode ? "border-red-500" : "border-neutral-gray/20"}`}
                        />
                        <FieldError message={fieldErrors.postalCode} />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Property Type</label>
                        <div className="relative">
                          <select
                            value={formData.propertyType}
                            onChange={(e) => updateForm("propertyType", e.target.value)}
                            className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors appearance-none"
                          >
                            <option value="Apartment">Apartment / Flat</option>
                            <option value="House">House</option>
                            <option value="Office">Office / Commercial</option>
                          </select>
                          <ChevronDown className="absolute right-4 top-3.5 w-4 h-4 text-neutral-gray pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Address *</label>
                      <input
                        type="text"
                        value={formData.addressDetails}
                        onChange={(e) => updateForm("addressDetails", e.target.value)}
                        placeholder="e.g. 221B Baker Street, Flat 2, London"
                        className={`w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors ${fieldErrors.addressDetails ? "border-red-500" : "border-neutral-gray/20"}`}
                      />
                      <FieldError message={fieldErrors.addressDetails} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Bedrooms</label>
                        <div className="relative">
                          <select
                            value={formData.bedrooms}
                            onChange={(e) => updateForm("bedrooms", e.target.value)}
                            className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors appearance-none"
                          >
                            {["1", "2", "3", "4", "5+"].map(n => <option key={n} value={n}>{n} Bed</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-3.5 w-4 h-4 text-neutral-gray pointer-events-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Bathrooms</label>
                        <div className="relative">
                          <select
                            value={formData.bathrooms}
                            onChange={(e) => updateForm("bathrooms", e.target.value)}
                            className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors appearance-none"
                          >
                            {["1", "2", "3", "4+"].map(n => <option key={n} value={n}>{n} Bath</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-3.5 w-4 h-4 text-neutral-gray pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: CLEANING */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 text-primary-navy mb-6">
                      <div className="p-2 bg-accent-teal/10 rounded-lg text-accent-teal">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg">Select Cleaning Type</h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Service Level</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {services.map((svc) => {
                            const serviceLabel = svc.name || svc.title;
                            return (
                              <button
                                key={svc.id || svc.slug || serviceLabel}
                                type="button"
                                onClick={() => updateForm("serviceType", serviceLabel)}
                                className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${formData.serviceType === serviceLabel
                                  ? "border-accent-teal bg-secondary-mint/30 shadow-sm"
                                  : "border-neutral-gray/20 hover:border-accent-teal/50 hover:bg-gray-50"
                                  }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className={`text-sm font-semibold ${formData.serviceType === serviceLabel ? "text-accent-teal" : "text-primary-navy"}`}>
                                    {serviceLabel}
                                  </span>
                                  {formData.serviceType === serviceLabel && <CheckCircle2 className="w-4 h-4 text-accent-teal" />}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2 mt-4">Frequency</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border border-neutral-gray/20 rounded-xl overflow-hidden">
                          {["One time", "Weekly", "Biweekly", "Monthly"].map(freq => (
                            <button
                              key={freq}
                              type="button"
                              onClick={() => updateForm("frequency", freq)}
                              className={`py-3 text-xs font-semibold cursor-pointer transition-colors ${formData.frequency === freq
                                ? "bg-accent-teal text-white"
                                : "bg-gray-50 text-neutral-gray hover:bg-gray-100"
                                }`}
                            >
                              {freq}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: SCHEDULE */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 text-primary-navy mb-6">
                      <div className="p-2 bg-accent-teal/10 rounded-lg text-accent-teal">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg">When should we arrive?</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Preferred Date *</label>
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) => updateForm("date", e.target.value)}
                          className={`w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors ${fieldErrors.date ? "border-red-500" : "border-neutral-gray/20"}`}
                        />
                        <FieldError message={fieldErrors.date} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Preferred Time *</label>
                        <div className="relative">
                          <select
                            value={formData.time}
                            onChange={(e) => updateForm("time", e.target.value)}
                            className={`w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors appearance-none ${fieldErrors.time ? "border-red-500" : "border-neutral-gray/20"}`}
                          >
                            <option value="">Select a time</option>
                            <option value="Morning (8am - 12pm)">Morning (8am - 12pm)</option>
                            <option value="Afternoon (12pm - 4pm)">Afternoon (12pm - 4pm)</option>
                            <option value="Evening (4pm - 8pm)">Evening (4pm - 8pm)</option>
                          </select>
                          <ChevronDown className="absolute right-4 top-3.5 w-4 h-4 text-neutral-gray pointer-events-none" />
                        </div>
                        <FieldError message={fieldErrors.time} />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: CONTACT */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 text-primary-navy mb-6">
                      <div className="p-2 bg-accent-teal/10 rounded-lg text-accent-teal">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg">Your Details</h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Full Name *</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => updateForm("name", e.target.value)}
                          placeholder="John Doe"
                          className={`w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors ${fieldErrors.name ? "border-red-500" : "border-neutral-gray/20"}`}
                        />
                        <FieldError message={fieldErrors.name} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Email *</label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateForm("email", e.target.value)}
                            placeholder="john@example.com"
                            className={`w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors ${fieldErrors.email ? "border-red-500" : "border-neutral-gray/20"}`}
                          />
                          <FieldError message={fieldErrors.email} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Phone *</label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => updateForm("phone", e.target.value)}
                            placeholder="(555) 000-0000"
                            className={`w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors ${fieldErrors.phone ? "border-red-500" : "border-neutral-gray/20"}`}
                          />
                          <FieldError message={fieldErrors.phone} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Additional Requirements / Message</label>
                        <textarea
                          value={formData.notes}
                          onChange={(e) => updateForm("notes", e.target.value)}
                          placeholder="Tell us about pets, access instructions, or special requests..."
                          className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors h-24 resize-none"
                        ></textarea>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        {!submitted && (
          <div className="p-6 border-t border-neutral-gray/10 bg-gray-50/50 flex items-center justify-between">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className={`flex items-center space-x-1 font-semibold text-sm transition-colors cursor-pointer ${step === 1 ? "text-neutral-gray/40 pointer-events-none" : "text-neutral-gray hover:text-primary-navy"
                }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {step < 4 ? (
              <button
                onClick={nextStep}
                className="premium-button bg-primary-navy text-white font-semibold text-sm px-8 py-3.5 rounded-full flex items-center space-x-2 cursor-pointer shadow-md shadow-primary-navy/20"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="premium-button bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold text-sm px-8 py-3.5 rounded-full flex items-center space-x-2 cursor-pointer shadow-premium disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? "Processing..." : "Submit Request"}</span>
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
