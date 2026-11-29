"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, Star, Plus, Minus, CheckCircle2, Loader2
} from "lucide-react";
import { getApiBase, normalizeDbService, getFallbackNormalizedServices } from "@/lib/servicesApi";
import { buildAddressDetails } from "@/lib/formatAddress";
import {
  validateMinText,
  validateEmailField,
  validatePhoneField,
  validateRequired,
  scrollToFirstFieldError,
} from "@/lib/formValidation";
import FieldError from "@/components/FieldError";

function BookNowFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formTopRef = useRef(null);

  const paramService = searchParams?.get("service");
  const fallbackServices = getFallbackNormalizedServices();
  const matchedInitialService = paramService
    ? fallbackServices.find((s) => s.slug === paramService || s.title === paramService || s.name === paramService)
    : null;

  // Form states aligned with backend bookingSchema
  const [serviceType, setServiceType] = useState(
    matchedInitialService?.title || "Regular Home Cleaning"
  );
  const [propertyType, setPropertyType] = useState(
    searchParams?.get("propertyType") || "House"
  );
  const [bedrooms, setBedrooms] = useState(searchParams?.get("bedrooms") || "3");
  const [bathrooms, setBathrooms] = useState(searchParams?.get("bathrooms") || "2");
  const [halfBathrooms, setHalfBathrooms] = useState("0");
  const [frequency, setFrequency] = useState(searchParams?.get("frequency") || "One time");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Cities");
  const [postalCode, setPostalCode] = useState("");
  const [addressDetails, setAddressDetails] = useState("");

  // Step 2 states
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  // Navigation states
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const clearFieldError = (field) => {
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
  };
  const [services, setServices] = useState(fallbackServices);
  const [price] = useState(searchParams?.get("price") || null);

  useEffect(() => {
    const controller = new AbortController();
    const apiBase = getApiBase();
    fetch(`${apiBase}/services`, { signal: controller.signal })
      .then(async res => {
        if (!res.ok) {
          console.warn(`Services API returned HTTP ${res.status}; using local fallback.`);
          return null;
        }
        return res.json();
      })
      .then(data => {
        if (data?.success && Array.isArray(data.data) && data.data.length > 0) {
          const normalized = data.data.map((s, idx) => normalizeDbService(s, idx));
          setServices(normalized);
          if (paramService) {
            const match = normalized.find((s) => s.slug === paramService || s.name === paramService || s.title === paramService);
            if (match) setServiceType(match.name);
          } else {
            setServiceType((prev) => normalized.some((s) => s.name === prev) ? prev : normalized[0].name);
          }
        }
      })
      .catch(err => {
        if (err.name !== "AbortError") {
          console.warn("Could not reach services API; using local fallback.", err);
        }
      });
    return () => controller.abort();
  }, [paramService]);

  // Accordion toggle states
  const [openAccordions, setOpenAccordions] = useState([]);

  const toggleAccordion = (key) => {
    if (openAccordions.includes(key)) {
      setOpenAccordions(openAccordions.filter(k => k !== key));
    } else {
      setOpenAccordions([...openAccordions, key]);
    }
  };

  const reviewsData = [
    { name: "Sarah L.", text: "My cleaner, Jean, was absolutely outstanding! He was at my house for more than 11 hours to clean up after a renovation project and he went above and beyond to make sure the place was immaculate. Highly recommend this service to anyone looking for a deep clean!", time: "17h ago" },
    { name: "James P.", text: "I had Mohsen clean my home yesterday to get it move in ready and he was amazing! He was punctual, paid attention to every detail, and left the place smelling fresh. Extremely satisfied with Clearora!", time: "21h ago" },
    { name: "Charlotte W.", text: "Carlo was super friendly, did a thorough job cleaning our unit and was super fast! Would absolutely hire him again for our regular cleaning schedules. Outstanding work!", time: "a day ago" },
    { name: "Oliver H.", text: "Clearora did an excellent job cleaning our home. The team was professional, thorough, and very respectful of our space. They made sure all high-traffic areas were fully sanitized. Will definitely use them again.", time: "2 days ago" },
    { name: "Emily B.", text: "The booking process was so simple and they accommodated my last-minute request. The cleaner arrived right on time and did an incredible job. Very impressive work.", time: "3 days ago" },
    { name: "William T.", text: "Clearora is the best maid service I've used. I signed up for their bi-weekly package and it's been a game-changer. Consistent quality and great customer service.", time: "4 days ago" },
    { name: "Harry J.", text: "Highly professional team. They cleaned inside my oven, fridge, and cabinets as part of the move-out package. Got my full security deposit back! Thank you!", time: "5 days ago" },
    { name: "Sophie M.", text: "Great attention to detail. Our carpets look brand new after their steam extraction. Prompt, friendly, and very reasonably priced.", time: "6 days ago" },
    { name: "George D.", text: "Friendly staff and excellent service. My home looks and smells amazing. I appreciate the eco-friendly products they used, safe for my toddler and dogs.", time: "a week ago" },
    { name: "Amelia C.", text: "Reliable, thorough, and efficient. I have tried several local cleaning services but Clearora stands out for their professionalism and customer support.", time: "1 week ago" },
    { name: "Jack K.", text: "Excellent office cleaning. They are flexible with after-hours schedules and maintain a high standard of hygiene. Very reliable service.", time: "1 week ago" },
    { name: "Isabella G.", text: "Same-day turnover for my Airbnb was flawless. The clean coordinator was super helpful, restocked the toiletries, and did excellent staging. Highly recommend.", time: "2 weeks ago" },
    { name: "Muhammad A.", text: "Tidy, polite, and very fast. Cleaned all baseboards, light switches, and cupboards. Excellent service from start to finish.", time: "2 weeks ago" },
    { name: "Mia F.", text: "Outstanding regular clean. They always send the same cleaner, who knows exactly how I like things done. Consistent and highly professional.", time: "3 weeks ago" },
    { name: "Thomas R.", text: "Very impressed with their deep cleaning service. They got rid of tough stains in the bathroom that I thought were permanent. Five stars!", time: "3 weeks ago" }
  ];

  const [reviewPage, setReviewPage] = useState(0);
  const [expandedReviews, setExpandedReviews] = useState({});

  const toggleExpandReview = (idx) => {
    setExpandedReviews(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const scrollToFormTop = () => {
    requestAnimationFrame(() => {
      if (formTopRef.current) {
        formTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  };

  const goToStep = (targetStep) => {
    setErrorMsg("");
    setStep(targetStep);
    scrollToFormTop();
  };

  const nextStep = () => {
    setErrorMsg("");
    const errors = {};
    if (step === 1) {
      const nameErr = validateMinText(fullName, 2, "Full Name");
      if (nameErr) errors.fullName = nameErr;
      const emailErr = validateEmailField(email);
      if (emailErr) errors.email = emailErr;
      const phoneErr = validatePhoneField(phone);
      if (phoneErr) errors.phone = phoneErr;
      if (city === "Cities") {
        errors.city = "Please select your city.";
      }
      const postalErr = validateMinText(postalCode, 3, "Postal / ZIP Code");
      if (postalErr) errors.postalCode = postalErr;
      const addressErr = validateMinText(addressDetails, 5, "Address");
      if (addressErr) errors.addressDetails = addressErr;

      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        scrollToFirstFieldError(formTopRef.current);
        return;
      }
      setFieldErrors({});
      goToStep(2);
    } else if (step === 2) {
      const dateErr = validateRequired(bookingDate, "Service Date");
      if (dateErr) errors.bookingDate = dateErr;
      const timeErr = validateRequired(bookingTime, "Arrival Time");
      if (timeErr) errors.bookingTime = timeErr;

      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        scrollToFirstFieldError(formTopRef.current);
        return;
      }
      setFieldErrors({});
      goToStep(3);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step !== 3) return;

    setIsSubmitting(true);
    setErrorMsg("");
    try {
      const matchedApiService = services.find(
        (s) => s.slug === serviceType || s.name === serviceType
      );
      const resolvedServiceType = matchedApiService?.name || serviceType || "Regular Home Cleaning";

      const notesParts = [];
      if (halfBathrooms && halfBathrooms !== "0") {
        notesParts.push(`Half Bathrooms: ${halfBathrooms}`);
      }
      if (additionalRequirements.trim()) {
        notesParts.push(additionalRequirements.trim());
      }

      const payload = {
        customer: {
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim()
        },
        address: {
          postal_code: postalCode.trim(),
          property_type: propertyType,
          address_details: buildAddressDetails(addressDetails, city, postalCode)
        },
        service_type: resolvedServiceType,
        bedrooms: parseInt(bedrooms.replace('+', '')) || 0,
        bathrooms: parseInt(bathrooms.replace('+', '')) || 0,
        booking_date: bookingDate,
        booking_time: bookingTime,
        cleaning_frequency: frequency,
        additional_requirements: notesParts.join(" | ")
      };

      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const response = await fetch(`${apiBase}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setSubmitted(true);
        scrollToFormTop();
        setTimeout(() => {
          router.push("/book-now/thank-you");
        }, 2000);
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error(errorData);
        setErrorMsg(errorData.message || "There was an error processing your booking. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("Unable to connect to the booking server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative bg-[#FCFAF7] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div
        ref={formTopRef}
        className="max-w-6xl w-full bg-white rounded-[24px] shadow-xl border border-neutral-gray/10 mx-auto flex flex-col md:flex-row items-start overflow-hidden scroll-mt-24"
        style={{ background: 'linear-gradient(to right, #FCFAF7 58%, #ffffff 58%)' }}
      >

        {/* LEFT COLUMN: scrolls with the page */}
        <div className="bg-[#FCFAF7] p-6 sm:p-10 pb-16 flex flex-col w-full md:w-[58%]">

          {/* Step Indicators */}
          <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-4 mb-8 pb-6 border-b border-neutral-gray/10">
            {[
              { num: 1, label: "SERVICE" },
              { num: 2, label: "DATE AND EXTRAS" },
              { num: 3, label: "CONFIRM" }
            ].map((s, idx) => (
              <div key={s.num} className={`flex items-center gap-1.5 sm:gap-2.5 ${idx < 2 ? "flex-1 sm:flex-initial min-w-0" : "shrink-0"}`}>
                <div className={`w-7 h-7 sm:w-8 sm:h-8 aspect-square shrink-0 rounded-full flex items-center justify-center font-bold text-xs leading-none ${s.num <= step
                  ? "bg-accent-teal text-white"
                  : "bg-white border border-neutral-gray/20 text-neutral-gray"
                  }`}>
                  {s.num < step ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : s.num}
                </div>
                <span className={`text-[9px] sm:text-[10px] font-bold tracking-wider whitespace-nowrap ${s.num <= step ? "text-accent-teal" : "text-neutral-gray"
                  }`}>
                  {s.label}
                </span>
                {s.num < 3 && <div className="flex-1 sm:flex-none min-w-[10px] sm:w-10 h-px bg-neutral-gray/20 shrink-0" />}
              </div>
            ))}
          </div>

          {/* Form Content */}
          <div className="flex-grow space-y-6">
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center justify-center h-full">
                <div className="w-16 h-16 aspect-square shrink-0 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 shrink-0" />
                </div>
                <h3 className="font-display font-bold text-2xl text-primary-navy mb-2">Booking Request Received!</h3>
                <p className="text-neutral-gray text-sm max-w-sm">
                  Thank you, {fullName}! Redirecting you to our confirmation page...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="text-left relative">
                {errorMsg && (
                  <div className="mb-6 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-semibold border border-red-100">
                    {errorMsg}
                  </div>
                )}

                {/* STEP 1: SERVICE */}
                <div className={`space-y-6 transition-all duration-300 ${step === 1 ? 'block opacity-100' : 'hidden opacity-0'}`}>
                  <div>
                    <h3 className="font-display font-black text-2xl text-primary-navy mb-4">
                      Step 1: Select Service &amp; Property Size
                    </h3>

                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">CLEANING SERVICE:</label>
                          <div className="relative">
                            <select
                              value={serviceType}
                              onChange={(e) => setServiceType(e.target.value)}
                              className="w-full bg-white border border-neutral-gray/25 rounded-full px-5 py-3 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors cursor-pointer appearance-none shadow-sm font-semibold"
                            >
                              {services.map((s) => {
                                const label = s.name || s.title;
                                return (
                                  <option key={s.id || s.slug || label} value={label}>{label}</option>
                                );
                              })}
                            </select>
                            <ChevronDown className="w-4 h-4 text-primary-navy absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">PROPERTY TYPE:</label>
                          <div className="relative">
                            <select
                              value={propertyType}
                              onChange={(e) => setPropertyType(e.target.value)}
                              className="w-full bg-white border border-neutral-gray/25 rounded-full px-5 py-3 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors cursor-pointer appearance-none shadow-sm font-semibold"
                            >
                              {["House", "Apartment", "Office"].map(pt => <option key={pt} value={pt}>{pt}</option>)}
                            </select>
                            <ChevronDown className="w-4 h-4 text-primary-navy absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">BEDROOMS:</label>
                        <div className="relative">
                          <select
                            value={bedrooms}
                            onChange={(e) => setBedrooms(e.target.value)}
                            className="w-full bg-white border border-neutral-gray/25 rounded-full px-5 py-3 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors cursor-pointer appearance-none shadow-sm font-semibold"
                          >
                            {["1", "2", "3", "4", "5+"].map(n => <option key={n} value={n}>{n}</option>)}
                          </select>
                          <ChevronDown className="w-4 h-4 text-primary-navy absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">BATHROOMS:</label>
                        <div className="relative">
                          <select
                            value={bathrooms}
                            onChange={(e) => setBathrooms(e.target.value)}
                            className="w-full bg-white border border-neutral-gray/25 rounded-full px-5 py-3 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors cursor-pointer appearance-none shadow-sm font-semibold"
                          >
                            {["1", "2", "3", "4+"].map(n => <option key={n} value={n}>{n}</option>)}
                          </select>
                          <ChevronDown className="w-4 h-4 text-primary-navy absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">HALF BATHROOMS:</label>
                        <div className="relative">
                          <select
                            value={halfBathrooms}
                            onChange={(e) => setHalfBathrooms(e.target.value)}
                            className="w-full bg-white border border-neutral-gray/25 rounded-full px-5 py-3 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors cursor-pointer appearance-none shadow-sm font-semibold"
                          >
                            {["0", "1", "2", "3+"].map(n => <option key={n} value={n}>{n}</option>)}
                          </select>
                          <ChevronDown className="w-4 h-4 text-primary-navy absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">FREQUENCY:</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 border border-accent-teal/20 rounded-xl overflow-hidden shadow-sm">
                          {[
                            { id: "One time", label: "One time" },
                            { id: "Monthly", label: "Monthly - 5% off" },
                            { id: "Biweekly", label: "Biweekly - 10% off" },
                            { id: "Weekly", label: "Weekly - 15% off" }
                          ].map(f => {
                            const isSelected = frequency === f.id;
                            return (
                              <button
                                key={f.id}
                                type="button"
                                onClick={() => setFrequency(f.id)}
                                className={`px-3 py-4 text-xs font-semibold cursor-pointer border-r border-accent-teal/15 last:border-0 transition-colors ${isSelected
                                  ? "bg-gradient-to-r from-accent-teal to-accent-teal-light text-white"
                                  : "bg-white text-primary-navy hover:bg-neutral-gray/5"
                                  }`}
                              >
                                {f.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Who You Are Section */}
                  <div className="border-t border-neutral-gray/10 pt-6 space-y-4">
                    <div>
                      <h3 className="font-display font-black text-2xl text-primary-navy">
                        Who You Are
                      </h3>
                      <p className="text-neutral-gray text-xs sm:text-sm">
                        This information will be used to contact you about your service
                      </p>
                    </div>

                    <div>
                      <input
                        type="text"
                        required={step === 1}
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearFieldError("fullName");
                        }}
                        placeholder="Full Name*"
                        className={`w-full bg-white border rounded-full px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal shadow-sm font-semibold placeholder-neutral-gray/50 ${fieldErrors.fullName ? "border-red-500" : "border-neutral-gray/20"}`}
                      />
                      <FieldError message={fieldErrors.fullName} className="pl-3" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="email"
                          required={step === 1}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            clearFieldError("email");
                          }}
                          placeholder="Email*"
                          className={`w-full bg-white border rounded-full px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal shadow-sm font-semibold placeholder-neutral-gray/50 ${fieldErrors.email ? "border-red-500" : "border-neutral-gray/20"}`}
                        />
                        <FieldError message={fieldErrors.email} className="pl-3" />
                      </div>
                      <div>
                        <input
                          type="tel"
                          required={step === 1}
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            clearFieldError("phone");
                          }}
                          placeholder="Phone*"
                          className={`w-full bg-white border rounded-full px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal shadow-sm font-semibold placeholder-neutral-gray/50 ${fieldErrors.phone ? "border-red-500" : "border-neutral-gray/20"}`}
                        />
                        <FieldError message={fieldErrors.phone} className="pl-3" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="relative">
                          <select
                            value={city}
                            onChange={(e) => {
                              setCity(e.target.value);
                              clearFieldError("city");
                            }}
                            className={`w-full bg-white border rounded-full px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal cursor-pointer appearance-none shadow-sm font-semibold ${fieldErrors.city ? "border-red-500" : "border-neutral-gray/20"}`}
                          >
                            <option value="Cities" disabled>Please select a city</option>
                            {["London", "Edinburgh", "Bristol", "York", "Manchester"].map(c => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-primary-navy absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <FieldError message={fieldErrors.city} className="pl-3" />
                      </div>
                      <div>
                        <input
                          type="text"
                          required={step === 1}
                          value={postalCode}
                          onChange={(e) => {
                            setPostalCode(e.target.value);
                            clearFieldError("postalCode");
                          }}
                          placeholder="Postal / ZIP Code*"
                          className={`w-full bg-white border rounded-full px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal shadow-sm font-semibold placeholder-neutral-gray/50 ${fieldErrors.postalCode ? "border-red-500" : "border-neutral-gray/20"}`}
                        />
                        <FieldError message={fieldErrors.postalCode} className="pl-3" />
                      </div>
                    </div>

                    <div>
                      <input
                        type="text"
                        required={step === 1}
                        value={addressDetails}
                        onChange={(e) => {
                          setAddressDetails(e.target.value);
                          clearFieldError("addressDetails");
                        }}
                        placeholder="Address* (e.g. 221B Baker Street, Flat 2)"
                        className={`w-full bg-white border rounded-full px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal shadow-sm font-semibold placeholder-neutral-gray/50 ${fieldErrors.addressDetails ? "border-red-500" : "border-neutral-gray/20"}`}
                      />
                      <FieldError message={fieldErrors.addressDetails} className="pl-3" />
                    </div>
                  </div>

                  <div className="flex justify-start pt-4">
                    <button
                      type="button"
                      onClick={nextStep}
                      className="bg-gradient-to-r from-accent-teal to-accent-teal-light hover:from-primary-navy hover:to-primary-navy text-white font-bold px-8 py-4 rounded-full text-sm shadow-md shadow-accent-teal/20 hover:shadow-none transition-all cursor-pointer border-0 outline-none flex items-center space-x-2"
                    >
                      <span>Next Step</span>
                      <span>&rarr;</span>
                    </button>
                  </div>
                </div>

                {/* STEP 2: DATE & EXTRAS */}
                <div className={`space-y-6 transition-all duration-300 ${step === 2 ? 'block opacity-100' : 'hidden opacity-0'}`}>
                  <div>
                    <h3 className="font-display font-black text-2xl text-primary-navy mb-4">
                      Step 2: Choose Date &amp; Time
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">SERVICE DATE:</label>
                        <input
                          type="date"
                          required={step === 2}
                          value={bookingDate}
                          onChange={(e) => {
                            setBookingDate(e.target.value);
                            clearFieldError("bookingDate");
                          }}
                          className={`w-full bg-white border rounded-full px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal shadow-sm font-semibold ${fieldErrors.bookingDate ? "border-red-500" : "border-neutral-gray/20"}`}
                        />
                        <FieldError message={fieldErrors.bookingDate} className="pl-3" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">ARRIVAL TIME:</label>
                        <div className="relative">
                          <select
                            required={step === 2}
                            value={bookingTime}
                            onChange={(e) => {
                              setBookingTime(e.target.value);
                              clearFieldError("bookingTime");
                            }}
                            className={`w-full bg-white border rounded-full px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors cursor-pointer appearance-none shadow-sm font-semibold ${fieldErrors.bookingTime ? "border-red-500" : "border-neutral-gray/25"}`}
                          >
                            <option value="" disabled>Select Arrival Time</option>
                            <option value="Morning (8AM - 12PM)">Morning (8AM - 12PM)</option>
                            <option value="Afternoon (12PM - 4PM)">Afternoon (12PM - 4PM)</option>
                            <option value="Evening (4PM - 8PM)">Evening (4PM - 8PM)</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-primary-navy absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <FieldError message={fieldErrors.bookingTime} className="pl-3" />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">ADDITIONAL REQUIREMENTS / SPECIAL INSTRUCTIONS:</label>
                      <textarea
                        rows={3}
                        value={additionalRequirements}
                        onChange={(e) => setAdditionalRequirements(e.target.value)}
                        placeholder="Tell us about pets, lockbox/entry instructions, or priority areas..."
                        className="w-full bg-white border border-neutral-gray/20 rounded-2xl px-5 py-3.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal shadow-sm font-medium placeholder-neutral-gray/50 resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-neutral-gray/10">
                    <button
                      type="button"
                      onClick={() => goToStep(1)}
                      className="text-neutral-gray font-bold px-6 py-4 rounded-full text-sm hover:bg-neutral-gray/10 transition-all cursor-pointer flex items-center space-x-2"
                    >
                      <span>&larr;</span>
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="bg-gradient-to-r from-accent-teal to-accent-teal-light hover:from-primary-navy hover:to-primary-navy text-white font-bold px-8 py-4 rounded-full text-sm shadow-md shadow-accent-teal/20 hover:shadow-none transition-all cursor-pointer border-0 outline-none flex items-center space-x-2"
                    >
                      <span>Next Step</span>
                      <span>&rarr;</span>
                    </button>
                  </div>
                </div>

                {/* STEP 3: PAYMENT / SUMMARY */}
                <div className={`space-y-6 transition-all duration-300 ${step === 3 ? 'block opacity-100' : 'hidden opacity-0'}`}>
                  <div>
                    <h3 className="font-display font-black text-2xl text-primary-navy mb-4">
                      Step 3: Confirm Booking
                    </h3>
                    <div className="bg-white border border-accent-teal/20 rounded-2xl p-5 shadow-sm space-y-3 text-sm text-primary-navy">
                      <div className="flex justify-between pb-3 border-b border-neutral-gray/10">
                        <span className="font-bold text-neutral-gray">Customer</span>
                        <span className="font-semibold text-right">{fullName}</span>
                      </div>
                      <div className="flex justify-between pb-3 border-b border-neutral-gray/10">
                        <span className="font-bold text-neutral-gray">Service</span>
                        <span className="font-semibold text-right">{serviceType} ({propertyType})</span>
                      </div>
                      <div className="flex justify-between pb-3 border-b border-neutral-gray/10">
                        <span className="font-bold text-neutral-gray">Property</span>
                        <span className="font-semibold text-right">{bedrooms} Bed, {bathrooms} Bath in {city} ({postalCode})</span>
                      </div>
                      <div className="flex justify-between pb-3 border-b border-neutral-gray/10">
                        <span className="font-bold text-neutral-gray">Schedule</span>
                        <span className="font-semibold text-right">{bookingDate || "TBD"} at {bookingTime || "TBD"} ({frequency})</span>
                      </div>
                      {additionalRequirements.trim() && (
                        <div className="flex justify-between pb-3 border-b border-neutral-gray/10 gap-4">
                          <span className="font-bold text-neutral-gray">Notes</span>
                          <span className="font-semibold text-right">{additionalRequirements}</span>
                        </div>
                      )}
                      {price && (
                        <div className="flex justify-between pb-3 border-b border-neutral-gray/10">
                          <span className="font-bold text-neutral-gray">Estimated Total</span>
                          <span className="font-black text-accent-teal">£{price}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="font-bold text-neutral-gray">Contact</span>
                        <span className="font-semibold text-right">{email}<br />{phone}</span>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-gray mt-4 text-center">Payment will be collected securely after service completion.</p>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-neutral-gray/10">
                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                      className="text-neutral-gray font-bold px-6 py-4 rounded-full text-sm hover:bg-neutral-gray/10 transition-all cursor-pointer flex items-center space-x-2"
                    >
                      <span>&larr;</span>
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-accent-teal to-accent-teal-light hover:from-primary-navy hover:to-primary-navy text-white font-bold px-8 py-4 rounded-full text-sm shadow-md shadow-accent-teal/20 hover:shadow-none transition-all cursor-pointer border-0 outline-none flex items-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                      <span>{isSubmitting ? "Processing..." : "Complete Booking"}</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: SIDEBAR REVIEWS & FAQS — scrolls with the page */}
        <div className="bg-white p-6 sm:p-8 flex flex-col space-y-6 md:border-l border-neutral-gray/10 w-full md:w-[42%]">

          {/* Reviews Banner */}
          <div className="flex items-center space-x-3.5 pb-4 border-b border-neutral-gray/10 text-left">
            <div className="w-11 h-11 rounded-full bg-primary-navy flex items-center justify-center text-white font-bold text-lg select-none">
              M
            </div>
            <div>
              <h4 className="font-display font-black text-sm text-primary-navy">
                Clearora - Cleaning Services {city === "Cities" ? "UK" : city}
              </h4>
              <div className="flex items-center space-x-1.5 mt-0.5">
                <span className="font-bold text-xs text-primary-navy">4.8</span>
                <div className="flex text-accent-teal-light">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
                <span className="text-[10px] text-neutral-gray">Based on 775 reviews</span>
              </div>
            </div>
          </div>

          {/* Inline Google Reviews */}
          <div className="space-y-4 text-left">
            {reviewsData.slice(reviewPage * 3, (reviewPage + 1) * 3).map((rev, idx) => {
              const globalIdx = reviewPage * 3 + idx;
              const isExpanded = expandedReviews[globalIdx];
              const shouldTruncate = rev.text.length > 100;
              const displayText = shouldTruncate && !isExpanded
                ? rev.text.substring(0, 100) + "..."
                : rev.text;

              return (
                <div key={globalIdx} className="bg-white border border-neutral-gray/10 rounded-xl p-3.5 space-y-2 relative shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-primary-navy">{rev.name}</span>
                    <span className="text-neutral-gray text-[9px]">{rev.time}</span>
                  </div>
                  <div className="flex text-accent-teal-light">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-current" />
                    ))}
                  </div>
                  {/* Preview — line-clamp only when text is long */}
                  <p className={`text-neutral-gray text-[11px] leading-relaxed ${shouldTruncate && !isExpanded ? 'line-clamp-2' : ''}`}>
                    {rev.text}
                  </p>
                  {shouldTruncate && (
                    <button
                      type="button"
                      onClick={() => toggleExpandReview(globalIdx)}
                      className="text-accent-teal cursor-pointer font-semibold focus:outline-none border-0 bg-transparent p-0 text-[11px] block"
                    >
                      {isExpanded ? "read less ↑" : "read more ↓"}
                    </button>
                  )}
                </div>
              );
            })}

            {/* Pagination Button */}
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => setReviewPage(prev => (prev + 1) % 5)}
                className="text-xs text-accent-teal hover:text-accent-teal-light font-bold flex items-center space-x-1 cursor-pointer border-0 bg-transparent pt-1 focus:outline-none"
              >
                <span>Next Reviews</span>
                <span>&rarr;</span>
              </button>
            </div>
          </div>

          {/* Collapsible Info Accordion Stack */}
          <div className="border-t border-neutral-gray/10 pt-4 text-left space-y-3">
            {[
              {
                key: "regular",
                title: "What is included in a Regular Cleaning?",
                desc: "Kitchen (sink, countertops, cabinet fronts, stovetop), vacuum and mop all floors, bathroom scrub (toilet, shower, tub, sink), dust bedroom shelving, tidy up beds."
              },
              {
                key: "deep",
                title: "What is included in a Deep Cleaning?",
                desc: "Everything in a Regular Cleaning, plus hand-washing of baseboards, detail dusting of vents/light fixtures, deep scrubbing of tile grout, and thorough sanitization of all high-touch areas."
              },
              {
                key: "moveInOut",
                title: "What is included in a Move-in/Move-out Cleaning?",
                desc: "Top-to-bottom clean of an empty home. Includes cleaning inside all cabinets and drawers, cleaning inside the oven and fridge, baseboards, window sills, and complete sanitation for the next occupant."
              },
              {
                key: "cleanerBring",
                title: "What will my cleaner bring to the service?",
                desc: "Our cleaners arrive fully equipped with commercial-grade cleaning agents, vacuums, mops, microfibres, and sanitizers. If you have specific preferred products, just let us know!"
              },
              {
                key: "cancelReschedule",
                title: "Can I cancel or reschedule?",
                desc: "Yes! You can reschedule or cancel your clean free of charge up to 24 hours before your appointment. Cancellations within 24 hours may incur a small late fee."
              }
            ].map(acc => {
              const isOpen = openAccordions.includes(acc.key);
              return (
                <div key={acc.key} className="bg-[#FCFAF7] border border-neutral-gray/10 rounded-xl p-3.5 space-y-2">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(acc.key)}
                    className="w-full flex items-center justify-between text-xs font-bold text-primary-navy hover:text-accent-teal transition-colors focus:outline-none cursor-pointer text-left border-0 bg-transparent"
                  >
                    <span>{acc.title}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-accent-teal flex-shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-accent-teal flex-shrink-0" />
                    )}
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="text-[11px] text-neutral-gray leading-relaxed pt-2 border-t border-neutral-gray/5 mt-2">
                      {acc.desc}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}

export default function BookNowFormPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-accent-teal" /></div>}>
      <BookNowFormContent />
    </Suspense>
  );
}
