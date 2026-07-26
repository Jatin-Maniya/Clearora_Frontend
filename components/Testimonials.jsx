"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const REVIEWS_DATA = [
  {
    name: "Mal R.",
    time: "17h ago",
    text: "My cleaner, Jean, was absolutely outstanding! He was at my house for more than 11 hours to clean up after a renovation project and he went above and beyond to make sure the place was immaculate. Highly recommend this service to anyone looking for a deep clean!",
    color: "bg-[#7fa3ae]/20 text-[#4c7c88]"
  },
  {
    name: "Radwa",
    time: "21h ago",
    text: "I had Mohsen clean my home yesterday to get it move in ready and he was amazing! He was punctual, paid attention to every detail, and left the place smelling fresh. Extremely satisfied with Mopora!",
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
    text: "Mopora did an excellent job cleaning our home. The team was professional, thorough, and very respectful of our space. They made sure all high-traffic areas were fully sanitized. Will definitely use them again.",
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
    text: "Mopora is the best maid service I've used. I signed up for their bi-weekly package and it's been a game-changer. Consistent quality and great customer service.",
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
    text: "Reliable, thorough, and efficient. I have tried several local cleaning services but Mopora stands out for their professionalism and customer support.",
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

const PAGE_SIZE = 6;
const TOTAL_PAGES = Math.ceil(REVIEWS_DATA.length / PAGE_SIZE);

function ReviewCard({ review, index }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 100;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.08 }}
      className="bg-white border border-neutral-gray/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col relative group"
    >
      {/* Google Logo Icon watermark on top-right */}
      <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
        <svg className="w-5 h-5 text-neutral-gray" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-6.886 4.114-4.833 0-8.75-3.77-8.75-8.514s3.917-8.515 8.75-8.515c2.448 0 4.536.96 6.1 2.505l3.228-3.228C19.536 1.05 16.14 0 12.24 0 5.48 0 0 5.48 0 12.24s5.48 12.24 12.24 12.24c7.056 0 11.76-4.944 11.76-11.96 0-.768-.072-1.536-.192-2.235H12.24z" />
        </svg>
      </div>

      <div className="space-y-4">
        {/* Profile Card Header */}
        <div className="flex items-center space-x-3">
          <div className={`w-9 h-9 rounded-full ${review.color} flex items-center justify-center font-bold text-sm uppercase`}>
            {review.name.charAt(0)}
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bold text-xs sm:text-sm text-primary-charcoal leading-none">{review.name}</span>
            <span className="text-neutral-gray text-[9px] mt-1">{review.time}</span>
          </div>
        </div>

        {/* Rating Stars */}
        <div className="flex text-accent-amber">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-current" />
          ))}
        </div>

        {/* Review Paragraph */}
        <p className={`text-neutral-gray text-xs leading-relaxed text-left ${isLong && !expanded ? 'line-clamp-3' : ''}`}>
          {review.text}
        </p>

        {isLong && (
          <button 
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-accent-terracotta hover:text-accent-amber font-semibold cursor-pointer select-none whitespace-nowrap bg-transparent border-0 p-0 text-xs outline-none text-left w-fit block"
          >
            {expanded ? "read less ↑" : "read more ↓"}
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function Testimonials({ cityName = "UK" }) {
  const [currentPage, setCurrentPage] = useState(0);

  // Paginated reviews subset
  const startIndex = currentPage * PAGE_SIZE;
  const activeReviews = REVIEWS_DATA.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <section className="bg-[#FCFAF7] py-20 border-t border-b border-neutral-gray/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta bg-accent-terracotta/5 px-3 py-1 rounded-full border border-accent-terracotta/10">
            Client Testimonials
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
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
              <h4 className="font-display font-bold text-lg text-primary-charcoal">
                Mopora - Cleaning Services {cityName}
              </h4>
              <div className="flex justify-center lg:justify-start items-center space-x-2 mt-2">
                <span className="font-display font-black text-5xl text-primary-charcoal">4.8</span>
                <div className="flex flex-col items-start">
                  <div className="flex text-accent-amber">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-neutral-gray text-xs mt-1">Based on 775 reviews</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
              <a 
                href="#reviews"
                onClick={(e) => {
                  e.preventDefault();
                  // Reset pagination page to start
                  setCurrentPage(0);
                }}
                className="flex-1 text-center bg-white hover:bg-neutral-gray/5 border border-neutral-gray/20 text-neutral-gray hover:text-primary-charcoal font-semibold py-2.5 px-4 rounded-full text-xs transition-colors cursor-pointer"
              >
                See all reviews
              </a>
              <a 
                href="#write-review"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Thank you for choosing Mopora! Reviews can be written directly on our Google Business Profile page.");
                }}
                className="flex-1 text-center bg-primary-charcoal hover:bg-neutral-gray text-white font-semibold py-2.5 px-4 rounded-full text-xs transition-colors cursor-pointer"
              >
                Write a review
              </a>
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
                className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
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
              className="text-xs font-bold uppercase tracking-wider text-accent-terracotta hover:text-accent-amber transition-colors focus:outline-none cursor-pointer bg-transparent border-0"
            >
              &laquo; Previous Reviews
            </button>
          )}
          <button 
            onClick={() => setCurrentPage(p => (p + 1) % TOTAL_PAGES)}
            className="text-xs font-bold uppercase tracking-wider text-accent-terracotta hover:text-accent-amber transition-colors focus:outline-none cursor-pointer bg-transparent border-0"
          >
            Next Reviews &raquo;
          </button>
        </div>

      </div>
    </section>
  );
}

