"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronLeft, CheckCircle2, ChevronDown, MapPin, Calendar, Clock, Home, Sparkles } from "lucide-react";

const CITIES = ["London", "Edinburgh", "Bristol", "York", "Manchester"];

export default function MultiStepQuoteModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form Data
  const [formData, setFormData] = useState({
    propertySize: "",
    bedrooms: "2",
    bathrooms: "1",
    serviceType: "Regular Cleaning",
    frequency: "One time",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    city: "London",
    notes: ""
  });
  
  const [services, setServices] = useState([]);

  useEffect(() => {
    // Fetch services on mount
    const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
    fetch(`${apiBase}/services`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setServices(data.data);
        }
      })
      .catch(err => console.error("Error fetching services:", err));
  }, []);

  const updateForm = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Transform flat data to backend nested structure
    const selectedService = services.find(s => s.name === formData.serviceType);
    
    if (!selectedService) {
      alert("Error: Selected service is not available.");
      return;
    }

    const payload = {
      customer: {
        full_name: formData.name,
        email: formData.email,
        phone: formData.phone
      },
      address: {
        postal_code: formData.city, // User selects city in this form
        property_type: formData.propertySize,
        address_details: formData.city
      },
      service_id: selectedService.id,
      bedrooms: parseInt(formData.bedrooms.replace('+', '')) || 0,
      bathrooms: parseInt(formData.bathrooms.replace('+', '')) || 0,
      preferred_date: formData.date,
      preferred_time: formData.time,
      cleaning_frequency: formData.frequency,
      additional_requirements: formData.notes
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
          onClose();
        }, 3000);
      } else {
        const errorData = await response.json();
        console.error(errorData);
        alert("Error submitting quote request. Please check your inputs.");
      }
    } catch (error) {
      console.error(error);
      alert("Error submitting quote request.");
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
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">City</label>
                        <select 
                          value={formData.city}
                          onChange={(e) => updateForm("city", e.target.value)}
                          className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors appearance-none"
                        >
                          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Property Size / Details</label>
                        <input 
                          type="text"
                          value={formData.propertySize}
                          onChange={(e) => updateForm("propertySize", e.target.value)}
                          placeholder="e.g. 1500 sqft, 2 stories"
                          className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Bedrooms</label>
                          <select 
                            value={formData.bedrooms}
                            onChange={(e) => updateForm("bedrooms", e.target.value)}
                            className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors appearance-none"
                          >
                            {["1", "2", "3", "4", "5+"].map(n => <option key={n} value={n}>{n} Bed</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Bathrooms</label>
                          <select 
                            value={formData.bathrooms}
                            onChange={(e) => updateForm("bathrooms", e.target.value)}
                            className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors appearance-none"
                          >
                            {["1", "2", "3", "4+"].map(n => <option key={n} value={n}>{n} Bath</option>)}
                          </select>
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
                          {["Regular Cleaning", "Deep Cleaning", "Move-In / Move-Out", "Commercial Cleaning"].map(service => (
                            <button
                              key={service}
                              type="button"
                              onClick={() => updateForm("serviceType", service)}
                              className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                                formData.serviceType === service 
                                  ? "border-accent-teal bg-secondary-mint/30 shadow-sm" 
                                  : "border-neutral-gray/20 hover:border-accent-teal/50 hover:bg-gray-50"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className={`text-sm font-semibold ${formData.serviceType === service ? "text-accent-teal" : "text-primary-navy"}`}>
                                  {service}
                                </span>
                                {formData.serviceType === service && <CheckCircle2 className="w-4 h-4 text-accent-teal" />}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2 mt-4">Frequency</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border border-neutral-gray/20 rounded-xl overflow-hidden">
                          {["One time", "Monthly", "Biweekly", "Weekly"].map(freq => (
                            <button
                              key={freq}
                              type="button"
                              onClick={() => updateForm("frequency", freq)}
                              className={`py-3 text-xs font-semibold cursor-pointer transition-colors ${
                                formData.frequency === freq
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
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Preferred Date</label>
                        <input 
                          type="date"
                          value={formData.date}
                          onChange={(e) => updateForm("date", e.target.value)}
                          className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Preferred Time</label>
                        <select 
                          value={formData.time}
                          onChange={(e) => updateForm("time", e.target.value)}
                          className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors appearance-none"
                        >
                          <option value="">Select a time</option>
                          <option value="Morning (8am - 12pm)">Morning (8am - 12pm)</option>
                          <option value="Afternoon (12pm - 4pm)">Afternoon (12pm - 4pm)</option>
                          <option value="Evening (4pm - 8pm)">Evening (4pm - 8pm)</option>
                        </select>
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
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Full Name</label>
                        <input 
                          type="text"
                          value={formData.name}
                          onChange={(e) => updateForm("name", e.target.value)}
                          placeholder="John Doe"
                          className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Email</label>
                          <input 
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateForm("email", e.target.value)}
                            placeholder="john@example.com"
                            className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Phone</label>
                          <input 
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => updateForm("phone", e.target.value)}
                            placeholder="(555) 000-0000"
                            className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-3.5 text-sm text-primary-navy focus:border-accent-teal outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-gray uppercase tracking-wider mb-2">Any special requests?</label>
                        <textarea 
                          value={formData.notes}
                          onChange={(e) => updateForm("notes", e.target.value)}
                          placeholder="Tell us about pets, access instructions, etc."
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
              className={`flex items-center space-x-1 font-semibold text-sm transition-colors cursor-pointer ${
                step === 1 ? "text-neutral-gray/40 pointer-events-none" : "text-neutral-gray hover:text-primary-navy"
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
                className="premium-button bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold text-sm px-8 py-3.5 rounded-full flex items-center space-x-2 cursor-pointer shadow-premium"
              >
                <span>Submit Request</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
