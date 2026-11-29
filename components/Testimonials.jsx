"use client";

import { useState, useEffect } from "react";
import { Star, ArrowRight, MessageSquarePlus, X, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { validateMinText, validateRequired } from "@/lib/formValidation";
import FieldError from "@/components/FieldError";

const REVIEWS_DATA = [
  {
    name: "Mal R.",
    time: "17h ago",
    text: "My cleaner, Jean, was absolutely outstanding! He was at my house for more than 11 hours to clean up after a renovation project and he went above and beyond to make sure the place was immaculate. Highly recommend this service to anyone looking for a deep clean!",
    color: "bg-[#58e5a7]/20 text-[#2fa874]"
  },
  {
    name: "Robert",
    time: "21h ago",
    text: "I had Mohsen clean my home yesterday to get it move in ready and he was amazing! He was punctual, paid attention to every detail, and left the place smelling fresh. Extremely satisfied with Clearora!",
    color: "bg-[#d97757]/20 text-[#b55839]"
  },
  {
    name: "Rahim M.",
    time: "a day ago",
    text: "Carlo was super friendly, did a thorough job cleaning our unit and was super fast! Would absolutely hire him again for our regular cleaning schedules. Outstanding work!",
    color: "bg-[#e5c158]/20 text-[#a07c1e]"
  },
  {
    name: "Marie-Josee H.",
    time: "2 days ago",
    text: "Mohsen did a fantastic job. He was punctual, thorough and friendly.",
    color: "bg-[#58e5a7]/20 text-[#2fa874]"
  },
  {
    name: "Sylvie A.",
    time: "3 days ago",
    text: "Our cleaner was prompt and thorough ! A job well done !",
    color: "bg-[#7fa3ae]/20 text-[#4c7c88]"
  },
  {
    name: "Robert G.",
    time: "4 days ago",
    text: "Clearora did an excellent job cleaning our home. The team was professional, thorough, and very respectful of our space. They made sure all high-traffic areas were fully sanitized. Will definitely use them again.",
    color: "bg-[#d97757]/20 text-[#b55839]"
  },
  {
    name: "Samantha K.",
    time: "5 days ago",
    text: "The booking process was so simple and they accommodated my last-minute request. The cleaner arrived right on time and did an incredible job. Very impressive work.",
    color: "bg-[#e5c158]/20 text-[#a07c1e]"
  },
  {
    name: "John D.",
    time: "6 days ago",
    text: "Clearora is the best maid service I've used. I signed up for their bi-weekly package and it's been a game-changer. Consistent quality and great customer service.",
    color: "bg-[#58e5a7]/20 text-[#2fa874]"
  },
  {
    name: "Lisa M.",
    time: "a week ago",
    text: "Highly professional team. They cleaned inside my oven, fridge, and cabinets as part of the move-out package. Got my full security deposit back! Thank you!",
    color: "bg-[#7fa3ae]/20 text-[#4c7c88]"
  },
  {
    name: "Ahmad Y.",
    time: "1 week ago",
    text: "Great attention to detail. Our carpets look brand new after their steam extraction. Prompt, friendly, and very reasonably priced.",
    color: "bg-[#d97757]/20 text-[#b55839]"
  },
  {
    name: "Chloe B.",
    time: "1 week ago",
    text: "Friendly staff and excellent service. My home looks and smells amazing. I appreciate the eco-friendly products they used, safe for my toddler and dogs.",
    color: "bg-[#e5c158]/20 text-[#a07c1e]"
  },
  {
    name: "David L.",
    time: "2 weeks ago",
    text: "Reliable, thorough, and efficient. I have tried several local cleaning services but Clearora stands out for their professionalism and customer support.",
    color: "bg-[#58e5a7]/20 text-[#2fa874]"
  },
  {
    name: "Nadia H.",
    time: "2 weeks ago",
    text: "Excellent office cleaning. They are flexible with after-hours schedules and maintain a high standard of hygiene. Very reliable service.",
    color: "bg-[#7fa3ae]/20 text-[#4c7c88]"
  },
  {
    name: "Paul W.",
    time: "3 weeks ago",
    text: "Same-day turnover for my Airbnb was flawless. The clean coordinator was super helpful, restocked the toiletries, and did excellent staging. Highly recommend.",
    color: "bg-[#d97757]/20 text-[#b55839]"
  },
  {
    name: "Emma T.",
    time: "3 weeks ago",
    text: "Tidy, polite, and very fast. Cleaned all baseboards, light switches, and cupboards. Excellent service from start to finish.",
    color: "bg-[#e5c158]/20 text-[#a07c1e]"
  }
];

const PAGE_SIZE = 4;

const AVATAR_PALETTES = [
  "bg-[#58e5a7]/20 text-[#2fa874]",
  "bg-[#d97757]/20 text-[#b55839]",
  "bg-[#e5c158]/20 text-[#a07c1e]",
  "bg-[#7fa3ae]/20 text-[#4c7c88]",
];

function ReviewCard({ review, index }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 135;
  const rating = review.rating || 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.08 }}
      className="bg-white border border-neutral-gray/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col h-full relative"
    >
      {/* Google Logo Icon on top-right */}
      <div className="absolute top-6 right-6">
        <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
      </div>

      <div className="space-y-4">
        {/* Profile Card Header */}
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 rounded-full ${review.color} flex items-center justify-center font-semibold text-lg uppercase`}>
            {review.name.charAt(0)}
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bold text-sm text-primary-navy leading-none">{review.name}</span>
            <span className="text-neutral-gray text-xs mt-1.5">{review.time}</span>
          </div>
        </div>

        {/* Rating Stars */}
        <div className="flex text-accent-teal pt-1">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>

        {/* Review Paragraph */}
        <p className={`text-neutral-gray text-sm leading-relaxed text-left ${isLong && !expanded ? 'line-clamp-3' : ''}`}>
          {review.text}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-accent-teal hover:text-accent-teal-light font-bold flex items-center space-x-1 cursor-pointer select-none whitespace-nowrap bg-transparent border-0 p-0 text-sm outline-none text-left w-fit pt-2"
          >
            <span>{expanded ? "Read less" : "Read more"}</span>
            <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${expanded ? '-rotate-90' : ''}`} />
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function Testimonials({ cityName = "UK" }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [reviews, setReviews] = useState(REVIEWS_DATA);
  const [avgRating, setAvgRating] = useState("4.8");
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    customer_name: "",
    location: cityName === "UK" ? "London" : cityName,
    rating: 5,
    review_text: "",
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
    fetch(`${apiBase}/reviews`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.success && Array.isArray(json.data) && json.data.length > 0) {
          const apiReviews = json.data.map((r, idx) => ({
            name: r.customer_name || "Verified Customer",
            time: r.location || "Verified Review",
            text: r.review_text || "",
            rating: r.rating || 5,
            color: AVATAR_PALETTES[idx % AVATAR_PALETTES.length],
          }));
          setReviews([...apiReviews, ...REVIEWS_DATA]);
          if (json.meta?.averageRating) {
            setAvgRating(Number(json.meta.averageRating).toFixed(1));
          }
        }
      })
      .catch(() => {
        // Keep local fallback reviews if backend is offline
      });
    return () => controller.abort();
  }, []);

  const totalPages = Math.ceil(reviews.length / PAGE_SIZE);
  const startIndex = currentPage * PAGE_SIZE;
  const activeReviews = reviews.slice(startIndex, startIndex + PAGE_SIZE);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    const nameErr = validateMinText(reviewForm.customer_name, 2, "Your Name");
    if (nameErr) errors.customer_name = nameErr;
    const locErr = validateRequired(reviewForm.location, "City");
    if (locErr) errors.location = locErr;
    const textErr = validateMinText(reviewForm.review_text, 10, "Review");
    if (textErr) errors.review_text = textErr;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setReviewSubmitting(true);
    setReviewError("");
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: reviewForm.customer_name.trim(),
          location: reviewForm.location.trim() || "UK",
          rating: Number(reviewForm.rating) || 5,
          review_text: reviewForm.review_text.trim(),
        }),
      });

      if (res.ok) {
        setReviewSubmitted(true);
        setTimeout(() => {
          setReviewSubmitted(false);
          setReviewModalOpen(false);
          setReviewForm({
            customer_name: "",
            location: cityName === "UK" ? "London" : cityName,
            rating: 5,
            review_text: "",
          });
        }, 2200);
      } else {
        setReviewError("Unable to submit review right now. Please try again.");
      }
    } catch {
      setReviewError("Network error while submitting review.");
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/5 px-3 py-1 rounded-full border border-accent-teal/10">
            Client Testimonials
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
            What Our Customers Are Saying
          </h2>
          <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
            Still having doubts? We consistently provide exceptional and cozy cleaning services to {cityName === "UK" ? "UK" : cityName} residents. Here are the thoughts of some people we have provided our services to.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Overall Rating Panel */}
          <div className="lg:col-span-4 bg-white border border-neutral-gray/10 rounded-3xl p-8 shadow-sm text-center lg:text-left space-y-6">
            <div>
              <h4 className="font-display font-bold text-lg text-primary-navy">
                Clearora - Cleaning Services {cityName}
              </h4>
              <div className="flex justify-center lg:justify-start items-center space-x-2 mt-2">
                <span className="font-display font-black text-5xl text-primary-navy">{avgRating}</span>
                <div className="flex flex-col items-start">
                  <div className="flex text-accent-teal">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-neutral-gray text-xs mt-1">Based on {reviews.length} featured reviews</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
              <a
                href="#reviews"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentPage(0);
                }}
                className="flex-1 text-center bg-white hover:bg-neutral-gray/5 border border-neutral-gray/20 text-neutral-gray hover:text-primary-navy font-semibold py-2.5 px-4 rounded-full text-xs transition-colors cursor-pointer"
              >
                See all reviews
              </a>
              <button
                type="button"
                onClick={() => setReviewModalOpen(true)}
                className="flex-1 inline-flex items-center justify-center space-x-1.5 bg-white hover:bg-neutral-gray/5 border border-neutral-gray/20 text-neutral-gray hover:text-primary-navy font-semibold py-2.5 px-4 rounded-full text-xs transition-colors cursor-pointer"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>Leave a Review</span>
              </button>
            </div>
          </div>

          {/* Right Column: Reviews Grid */}
          <div className="lg:col-span-8 flex flex-col justify-between min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
              >
                {activeReviews.map((review, index) => (
                  <ReviewCard key={startIndex + index} review={review} index={index} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Footer Navigation Link */}
        <div className="flex justify-center items-center gap-8 mt-12">
          {currentPage > 0 && (
            <button
              onClick={() => setCurrentPage(p => p - 1)}
              className="text-xs font-bold uppercase tracking-wider text-accent-teal hover:text-accent-teal-light transition-colors focus:outline-none cursor-pointer bg-transparent border-0"
            >
              &laquo; Previous Reviews
            </button>
          )}
          <button
            onClick={() => setCurrentPage(p => (p + 1) % totalPages)}
            className="text-xs font-bold uppercase tracking-wider text-accent-teal hover:text-accent-teal-light transition-colors focus:outline-none cursor-pointer bg-transparent border-0"
          >
            Next Reviews &raquo;
          </button>
        </div>

      </div>

      {/* Leave a Review Modal */}
      <AnimatePresence>
        {reviewModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReviewModalOpen(false)}
              className="fixed inset-0 bg-primary-navy/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative bg-white w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl z-10"
            >
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-gray/10 text-neutral-gray cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {reviewSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary-navy">Thank You!</h3>
                  <p className="text-sm text-neutral-gray">
                    Your review has been submitted for approval.
                  </p>
                </div>
              ) : (
                <form noValidate onSubmit={handleReviewSubmit} className="space-y-4">
                  <h3 className="font-display font-bold text-xl text-primary-navy">Share Your Experience</h3>
                  {reviewError && (
                    <div className="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-semibold border border-red-100">
                      {reviewError}
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-gray uppercase mb-1">Your Name *</label>
                    <input
                      type="text"
                      value={reviewForm.customer_name}
                      onChange={(e) => {
                        setReviewForm((p) => ({ ...p, customer_name: e.target.value }));
                        setFieldErrors((prev) => (prev.customer_name ? { ...prev, customer_name: "" } : prev));
                      }}
                      placeholder="e.g. Sarah L."
                      className={`w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal ${fieldErrors.customer_name ? "border-red-500" : "border-neutral-gray/20"}`}
                    />
                    <FieldError message={fieldErrors.customer_name} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-gray uppercase mb-1">City *</label>
                      <input
                        type="text"
                        value={reviewForm.location}
                        onChange={(e) => {
                          setReviewForm((p) => ({ ...p, location: e.target.value }));
                          setFieldErrors((prev) => (prev.location ? { ...prev, location: "" } : prev));
                        }}
                        placeholder="London"
                        className={`w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal ${fieldErrors.location ? "border-red-500" : "border-neutral-gray/20"}`}
                      />
                      <FieldError message={fieldErrors.location} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-gray uppercase mb-1">Rating</label>
                      <select
                        value={reviewForm.rating}
                        onChange={(e) => setReviewForm((p) => ({ ...p, rating: Number(e.target.value) }))}
                        className="w-full bg-gray-50 border border-neutral-gray/20 rounded-xl px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal"
                      >
                        {[5, 4, 3, 2, 1].map((r) => (
                          <option key={r} value={r}>{r} Stars</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-gray uppercase mb-1">Review *</label>
                    <textarea
                      rows={4}
                      value={reviewForm.review_text}
                      onChange={(e) => {
                        setReviewForm((p) => ({ ...p, review_text: e.target.value }));
                        setFieldErrors((prev) => (prev.review_text ? { ...prev, review_text: "" } : prev));
                      }}
                      placeholder="Tell us about your cleaning service..."
                      className={`w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal resize-none ${fieldErrors.review_text ? "border-red-500" : "border-neutral-gray/20"}`}
                    />
                    <FieldError message={fieldErrors.review_text} />
                  </div>
                  <button
                    type="submit"
                    disabled={reviewSubmitting}
                    className="w-full bg-accent-teal hover:bg-primary-navy text-white font-semibold py-3 rounded-xl text-sm transition-colors cursor-pointer disabled:opacity-70"
                  >
                    {reviewSubmitting ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
