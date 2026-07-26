"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Star, ShieldCheck, ArrowRight, ChevronDown, ChevronUp, Sparkles, Heart, Clock, RefreshCw, CalendarCheck, Repeat, Home } from "lucide-react";
import CTASection from "@/components/CTASection";

const CITIES = ["London", "Edinburgh", "Bristol", "York", "Manchester"];

const IconMap = {
  Sparkles: Sparkles,
  Heart: Heart,
  Check: Check,
  Clock: Clock,
  ShieldCheck: ShieldCheck,
  Star: Star,
  RefreshCw: RefreshCw
};

const CALLOUT_SECTIONS = {
  "residential-cleaning": [
    {
      title: "Do More, Work Less",
      paragraph: "By hiring our professional cleaning contractors, you can focus your attention on taking care of the things that matter most. Whether spending quality time with your family, starting a new hobby or being more productive when working from home, we’ve got you covered. We put you in charge of your time by helping you save time. Now, your routine for any day of the week can be a lot more fun with less time wasted on what you don’t want to have to do!",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Sparkles"
    },
    {
      title: "Make Your Guests Feel Welcomed",
      paragraph: "A clean home is warm and inviting while a cluttered, dirty home makes guests feel uncomfortable when they visit. Our network of skilled cleaning pros ensure your home falls under the former category by not skipping any important details that need a serious scrubbing.",
      image: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Heart"
    }
  ],
  "deep-cleaning": [
    {
      title: "We Use Family-Friendly Solutions",
      paragraph: "Mopora is proud to service homes of all shapes and sizes, and with that responsibility comes an absolute necessity to be good to those occupying these properties. To help look after yourself and the rest of your household, we focus on the use of environmentally friendly, less abrasive cleaning solutions that are more than capable of getting the job done. These are less harsh for animals, children, seniors, and quite literally everyone else, which is good news for folks with allergies or sensitivities. Of course, if you require us to use a specific cleaning solution or otherwise, feel free to let us know and we’ll be glad to accommodate for it.",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Heart"
    },
    {
      title: "What Do Our Deep Cleaning Services Include?",
      paragraph: "There are several ways that we are happy to assist. Our deep cleaning routine is a top-to-bottom scrub designed to fully reset your living spaces. We allocate additional hours and bring specialized tools to scrub baseboards, remove grout scaling, clean inside oven/fridge appliances, and sanitize touchpoint details.",
      image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Check"
    }
  ],
  "move-in-move-out-cleaning": [
    {
      title: "Move-in & Move-out Cleaning",
      paragraph: "Cleaning is a tedious and time-intensive task, yet it’s necessary to ensure the safety and sanitation of a home. Busy homeowners and landlords tend to put aside cleaning until the last minute. When the day comes, they don’t have enough time to properly clean their property for the new tenants, which could lead to problems and disputes with the other involved parties. Mopora can help make everything easier. We offer professional move-in and move-out cleaning services for homeowners, landlords, and tenants with busy schedules. Our experienced team of cleaners will do the hard work for you to make the transition easier and hassle-free. Book an appointment with our professional home cleaners today and save yourself the trouble of cleaning.",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Sparkles"
    },
    {
      title: "Convenient Cleaning Services for Homeowners, Tenants, and Landlords",
      paragraph: "You only need a minute of your day to book an appointment with our team of professional cleaners. Whether you need a meticulous deep cleaning for tough stains or a regular cleaning job to ensure your property has been properly sanitized, we have you covered. We guarantee that our team of experienced cleaners will give your home the love it needs! Our move-in cleaning services thoroughly clean all areas, including carpets and floors, windows, doors, walls, bathrooms, kitchens, living spaces, and more. We use modern vacuum cleaners with HEPA filters to ensure your property is well-ventilated and free from dust mites. Our move-out cleaning services focus on ensuring that the property looks pristine for the next tenants. Mopora provides a professional move-in and move-out cleaning service that is tailored to your unique cleaning needs. You can count on us to deliver quality results at an affordable price.",
      image: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Clock"
    }
  ],
  "carpet-cleaning": [
    {
      title: "Restore Your Carpet's Original Beauty",
      paragraph: "Over time, carpets gather heavy dust, dirt, and stains that regular vacuuming cannot lift. Mopora's deep hot water extraction penetrates deep into fibers to break down ground-in grime, restoring the soft pile texture and color of your carpets.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Sparkles"
    },
    {
      title: "Breathe Cleaner, Healthier Air",
      paragraph: "Carpets act as an air filter, capturing dust mites, pollen, pet dander, and biological allergens. Our hot water extraction sanitization kills bacteria and extracts trapped particles, significantly improving indoor air quality for your family.",
      image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Heart"
    }
  ],
  "commercial-cleaning": [
    {
      title: "A Spotless Workspace for Maximum Productivity",
      paragraph: "A clean office is not just welcoming—it directly boosts employee health, wellness, and focus. Our certified commercial cleaners deliver consistent, high-standard sanitation checklists matching the layout of your offices or corporate offices.",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "ShieldCheck"
    },
    {
      title: "Flexible Schedules that Match Your Business Hours",
      paragraph: "We understand that clean office services shouldn't interrupt your business operations. Mopora offers flexible scheduling, including early morning, late evening, or weekend packages to suit your team's routine.",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Clock"
    }
  ],
  "airbnb-cleaning": [
    {
      title: "5-Star Turnover Hospitality Standards",
      paragraph: "In the vacation rental business, guest satisfaction is everything. Our experienced team follows detailed checklist turnarounds, ensuring your Airbnb or VRBO property is fully scrubbed, towels are folded, and amenities are restaged.",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Star"
    },
    {
      title: "Automated iCal Calendar Synchronization",
      paragraph: "Never worry about missed bookings again. We sync with your booking calendar (iCal) to automatically queue cleaning appointments immediately after guest check-out, ensuring a seamless, worry-free hosting experience.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "RefreshCw"
    }
  ],
  "homemaking-services": [
    {
      title: "Gentle Companion Care & Housekeeping Support",
      paragraph: "Our companion support and homemaker services focus on helping you or your loved ones live comfortably at home. We assist with regular daily tasks, light housekeeping, laundry, organization, and warm companionship.",
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Heart"
    },
    {
      title: "Healthy Meal Preparation and Kitchen Sanitization",
      paragraph: "Nutrition is the foundation of energy and health. We help prepare simple, nutritious home meals matching your dietary preferences, and handle the post-cooking cleanup and kitchen sanitation to keep the cooking space pristine.",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Sparkles"
    }
  ]
};

// Per-service hero icon-box rows (matches UrbanMop layout: 3 icons left of the form)
const HERO_ICON_BOXES = {
  "residential-cleaning": [
    { icon: Repeat, title: "Regular Cleaning", desc: "Tired of regularly cleaning? We offer Biweekly, Weekly, or Monthly cleans." },
    { icon: CalendarCheck, title: "One Time Cleaning", desc: "Guests coming over or simply just want a one time clean?" },
    { icon: Home, title: "Moving Cleaning", desc: "Moving is stressful. Leave the cleaning to us." }
  ],
  "deep-cleaning": [
    { icon: Sparkles, title: "Top-to-Bottom Scrub", desc: "Every corner, crevice, and surface gets a thorough professional deep clean." },
    { icon: Heart, title: "Eco-Friendly Solutions", desc: "Family-safe, pet-friendly products used for every deep clean." },
    { icon: ShieldCheck, title: "Satisfaction Guaranteed", desc: "Not happy? We'll return and re-clean at no extra charge." }
  ],
  "move-in-move-out-cleaning": [
    { icon: Home, title: "Moving In?", desc: "We'll make your new home spotless before you arrive." },
    { icon: CalendarCheck, title: "Moving Out?", desc: "We clean to landlord standards to protect your deposit." },
    { icon: ShieldCheck, title: "Landlord Standards", desc: "Our checklists follow industry-standard move-out requirements." }
  ],
  "carpet-cleaning": [
    { icon: Sparkles, title: "Hot Water Extraction", desc: "Steam cleaning penetrates deep fibers to remove embedded grime." },
    { icon: Heart, title: "Allergen Removal", desc: "Removes dust mites, pet dander, pollen and biological allergens." },
    { icon: Repeat, title: "Same-Day Drying", desc: "High-power fans minimize drying time so you're back in quickly." }
  ],
  "airbnb-cleaning": [
    { icon: Repeat, title: "iCal Sync", desc: "Auto-queue turnovers after every guest checkout with iCal." },
    { icon: Star, title: "5-Star Standards", desc: "Detailed checklists ensure every stay gets a 5-star experience." },
    { icon: ShieldCheck, title: "Staging Support", desc: "We restage linens, toiletries, and amenities before every check-in." }
  ],
  "commercial-cleaning": [
    { icon: ShieldCheck, title: "Offices", desc: "Consistent high-standard office cleaning that fits your schedule." },
    { icon: Heart, title: "Medical Clinics", desc: "Certified disinfection protocols for healthcare environments." },
    { icon: Sparkles, title: "Retail Spaces", desc: "Spotless presentation for your customers, every single day." }
  ],
  "homemaking-services": [
    { icon: Heart, title: "Companion Support", desc: "Warm, patient companion care for seniors living independently." },
    { icon: Home, title: "Housekeeping", desc: "Light housekeeping, laundry, and organisation assistance." },
    { icon: Sparkles, title: "Meal Preparation", desc: "Nutritious home meals matched to dietary preferences and needs." }
  ]
};

// Count-up Animated Statistics Component for Commercial Cleaning
function AnimatedStat({ targetNum, suffix, label }) {
  const [count, setCount] = useState(0);
  const [elementRef, setElementRef] = useState(null);

  useEffect(() => {
    if (!elementRef) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const stepTime = Math.max(Math.floor(1200 / targetNum), 8);
        const timer = setInterval(() => {
          start += 1;
          setCount(start);
          if (start >= targetNum) clearInterval(timer);
        }, stepTime);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(elementRef);
    return () => observer.disconnect();
  }, [elementRef, targetNum]);

  return (
    <div ref={setElementRef} className="text-center space-y-3 p-10 bg-white rounded-3xl border border-neutral-gray/10 shadow-lg flex-1">
      <span className="font-display font-black text-6xl sm:text-7xl text-accent-terracotta block">
        {count}{suffix}
      </span>
      <p className="text-xs font-bold uppercase tracking-wider text-primary-charcoal max-w-xs mx-auto leading-relaxed">
        {label}
      </p>
    </div>
  );
}

// FAQ Accordion Item
function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-neutral-gray/15 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-mopora-cream/40 transition-colors cursor-pointer"
      >
        <span className="font-semibold text-sm sm:text-base text-primary-charcoal pr-4">{question}</span>
        {open
          ? <ChevronUp className="w-5 h-5 text-accent-terracotta flex-shrink-0" />
          : <ChevronDown className="w-5 h-5 text-neutral-gray flex-shrink-0" />
        }
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-mopora-cream/20"
          >
            <p className="px-6 py-5 text-sm text-neutral-gray leading-relaxed border-t border-neutral-gray/10">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function ClientLogoCarousel() {
  // All 6 logos duplicated for seamless infinite marquee
  const LOGOS = [
    {
      name: "GLOBE Awards & Promo",
      svg: (
        <svg viewBox="0 0 210 64" xmlns="http://www.w3.org/2000/svg" style={{height:48,width:"auto"}}>
          <circle cx="24" cy="32" r="20" fill="none" stroke="#1a6b3c" strokeWidth="2"/>
          <ellipse cx="24" cy="32" rx="10" ry="20" fill="none" stroke="#1a6b3c" strokeWidth="1.5"/>
          <line x1="4" y1="32" x2="44" y2="32" stroke="#1a6b3c" strokeWidth="1.5"/>
          <line x1="5" y1="22" x2="43" y2="22" stroke="#1a6b3c" strokeWidth="1"/>
          <line x1="5" y1="42" x2="43" y2="42" stroke="#1a6b3c" strokeWidth="1"/>
          <text x="52" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="19" fill="#111" letterSpacing="-0.5">GLOBE</text>
          <text x="52" y="44" fontFamily="Arial,sans-serif" fontSize="10" fill="#4a7c5e" letterSpacing="0.3">Awards &amp; Promo</text>
        </svg>
      )
    },
    {
      name: "FLEX property developments",
      svg: (
        <svg viewBox="0 0 210 64" xmlns="http://www.w3.org/2000/svg" style={{height:48,width:"auto"}}>
          <polygon points="24,6 8,22 8,50 40,50 40,22" fill="none" stroke="#2a9d8f" strokeWidth="2.5"/>
          <polygon points="24,6 16,20 32,20" fill="#2a9d8f"/>
          <rect x="18" y="34" width="12" height="16" fill="#2a9d8f"/>
          <text x="50" y="30" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="22" fill="#111" letterSpacing="-1">FLEX</text>
          <text x="50" y="46" fontFamily="Arial,sans-serif" fontSize="10" fill="#555" letterSpacing="0.2">property developments</text>
        </svg>
      )
    },
    {
      name: "Ashley HomeStore",
      svg: (
        <svg viewBox="0 0 210 64" xmlns="http://www.w3.org/2000/svg" style={{height:48,width:"auto"}}>
          <polygon points="24,4 6,22 6,50 42,50 42,22" fill="none" stroke="#E87722" strokeWidth="2.5"/>
          <polygon points="24,4 14,18 34,18" fill="#E87722"/>
          <rect x="16" y="32" width="16" height="18" fill="#E87722"/>
          <text x="50" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="17" fill="#111" letterSpacing="-0.5">Ashley.</text>
          <text x="50" y="46" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="12" fill="#E87722" letterSpacing="2">HOMESTORE</text>
        </svg>
      )
    },
    {
      name: "Short & Suite by Flex",
      svg: (
        <svg viewBox="0 0 210 64" xmlns="http://www.w3.org/2000/svg" style={{height:48,width:"auto"}}>
          <text x="6" y="46" fontFamily="Georgia,serif" fontWeight="700" fontSize="46" fill="#111" fontStyle="italic">S</text>
          <text x="8" y="56" fontFamily="Arial,sans-serif" fontSize="8" fill="#888">°</text>
          <text x="48" y="26" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="11" fill="#bbb" letterSpacing="2">SHORT &amp; SUITE</text>
          <line x1="48" y1="31" x2="205" y2="31" stroke="#ddd" strokeWidth="0.8"/>
          <text x="60" y="44" fontFamily="Arial,sans-serif" fontSize="11" fill="#999" letterSpacing="1">— BY FLEX —</text>
        </svg>
      )
    },
    {
      name: "Rent In Ottawa Property Management",
      svg: (
        <svg viewBox="0 0 220 64" xmlns="http://www.w3.org/2000/svg" style={{height:48,width:"auto"}}>
          <rect x="4" y="12" width="34" height="42" rx="2" fill="#1D4ED8" opacity="0.9"/>
          <rect x="11" y="4" width="20" height="12" rx="1" fill="#1D4ED8"/>
          <rect x="12" y="22" width="8" height="9" rx="1" fill="white"/>
          <rect x="23" y="22" width="8" height="9" rx="1" fill="white"/>
          <rect x="12" y="36" width="8" height="9" rx="1" fill="white"/>
          <rect x="23" y="36" width="8" height="9" rx="1" fill="white"/>
          <text x="46" y="25" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="12" fill="#111">RENT IN OTTAWA</text>
          <text x="46" y="41" fontFamily="Arial,sans-serif" fontSize="10" fill="#555">Property Management</text>
        </svg>
      )
    },
    {
      name: "Roca Homes",
      svg: (
        <svg viewBox="0 0 180 64" xmlns="http://www.w3.org/2000/svg" style={{height:48,width:"auto"}}>
          <rect x="4" y="4" width="42" height="56" rx="3" fill="#DC2626"/>
          <text x="11" y="42" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="28" fill="white">R</text>
          <text x="54" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="18" fill="#111" letterSpacing="-0.5">ROCA</text>
          <text x="54" y="46" fontFamily="Arial,sans-serif" fontSize="13" fill="#555" letterSpacing="2">HOMES</text>
        </svg>
      )
    },
  ];

  // Duplicate for seamless loop
  const allLogos = [...LOGOS, ...LOGOS];

  return (
    <section className="py-12 bg-white border-b border-neutral-gray/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">

          {/* Left: heading */}
          <div className="flex-shrink-0 md:w-52 text-left">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-primary-charcoal leading-tight">
              Our Awesome Clients
            </h2>
            <p className="text-neutral-gray text-xs mt-1.5">Clients that have trusted us!</p>
          </div>

          {/* Vertical divider */}
          <div className="hidden md:block w-px self-stretch bg-neutral-gray/15 flex-shrink-0" />

          {/* Right: continuous marquee */}
          <div className="flex-1 overflow-hidden relative">
            {/* Edge fades */}
            <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            <div className="flex items-center gap-14 animate-marquee" style={{width:"max-content"}}>
              {allLogos.map((logo, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 cursor-default"
                  style={{height:48}}
                >
                  {logo.svg}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


// Per-service FAQ data

const SERVICE_FAQS = {
  "residential-cleaning": [
    { question: "How often should I get my home cleaned?", answer: "It depends on your lifestyle. Most families benefit from biweekly cleaning. If you have pets or children, weekly cleaning is often preferred. Monthly cleaning works for couples or individuals who maintain a tidy home." },
    { question: "Do I need to be home during the cleaning?", answer: "No, you do not need to be home. Many of our clients provide us with a key or entry code. Our team is fully vetted, bonded and insured, so you can feel confident leaving us in your home." },
    { question: "What's included in a standard residential clean?", answer: "Our standard residential clean includes vacuuming all floors, mopping hard floors, dusting all surfaces, cleaning bathrooms (toilet, sink, shower/tub), kitchen surfaces, and spot cleaning windows and mirrors." },
    { question: "Do you bring your own cleaning supplies?", answer: "Yes, all our supplies and equipment are provided. We use eco-friendly, professional-grade cleaning products that are safe for your family and pets." },
    { question: "How long does a typical residential cleaning take?", answer: "Most residential cleans take 2–4 hours depending on the size of your home. A 1-bedroom unit may take 1.5–2 hours, while a 3–4 bedroom home typically requires 3–4 hours." },
  ],
  "deep-cleaning": [
    { question: "What's the difference between standard and deep cleaning?", answer: "Deep cleaning goes beyond the standard scope. It includes cleaning inside appliances (oven, fridge), washing baseboards, detailed cabinet interiors, scrubbing grout, and cleaning behind and underneath furniture." },
    { question: "How often should I get a deep clean?", answer: "We recommend a deep clean every 3–6 months to maintain a truly sanitized home, or before/after a special event, moving, or long trip." },
    { question: "How long does a deep cleaning take?", answer: "Deep cleans typically take 4–8 hours depending on the size and condition of the home. First-time clients often require extra time as we cover areas that have not been professionally cleaned before." },
    { question: "Should I do anything before the deep clean team arrives?", answer: "We ask that you declutter surfaces and floors so our team can access all areas. You do not need to pre-clean — that is what we are here for." },
  ],
  "move-in-move-out-cleaning": [
    { question: "What is included in a move-out cleaning?", answer: "Our move-out clean is our most comprehensive package. It includes cleaning inside all appliances, inside cabinets and drawers, scrubbing all surfaces, bathroom deep scrubbing, baseboard wiping, and more to ensure you receive your deposit back." },
    { question: "How much does a move-out cleaning cost?", answer: "Our move-in/move-out cleaning starts at $50/hour. The total depends on the size of the unit and its current condition. Request a free estimate for an accurate quote." },
    { question: "Can you guarantee my deposit back?", answer: "We cannot guarantee landlord decisions, but we follow landlord-standard checklists and photograph our work so you have documented evidence of the clean condition." },
    { question: "How long in advance should I book?", answer: "We recommend booking at least 3–5 days before your move date, especially at end-of-month periods when availability is limited." },
  ],
  "carpet-cleaning": [
    { question: "What carpet cleaning method do you use?", answer: "We use hot water extraction (steam cleaning), which is the most effective method for deep cleaning carpets, removing allergens, bacteria, and stubborn stains down to the fibers." },
    { question: "How long does carpet cleaning take to dry?", answer: "Carpets typically take 4–8 hours to dry fully. We use high-powered fans and recommend keeping windows open. Avoid walking on wet carpet with shoes." },
    { question: "Can you remove all stains?", answer: "Most stains can be significantly reduced or fully removed. Some set-in stains (bleach, permanent dye) may not be fully removable, but we will always discuss expectations before starting." },
    { question: "Do I need to move furniture before cleaning?", answer: "We will move light furniture (chairs, coffee tables) at no charge. We ask that heavy furniture like sofas and dressers be pre-moved. We will clean under all accessible areas." },
  ],
  "airbnb-cleaning": [
    { question: "How do you sync with my Airbnb booking calendar?", answer: "We sync with your iCal link from Airbnb, VRBO, or any platform. Once connected, our team is automatically notified for same-day turnovers with no manual scheduling needed." },
    { question: "What happens if a guest checks out late?", answer: "We work with flexible scheduling. If a guest checks out late, we will delay the team start time or reschedule based on availability. We communicate directly with you via the host coordinator." },
    { question: "Do you restock supplies for the guests?", answer: "Yes, we offer an add-on service to replenish toiletries, paper products, and linens. You provide the supplies and we stage them professionally before every check-in." },
    { question: "Can you handle damage reports?", answer: "Yes. Our team is trained to photograph any damage or issues discovered during the turnover and report them to you immediately via message or email with photographic evidence." },
  ],
  "commercial-cleaning": [
    { question: "What types of commercial properties do you service?", answer: "We clean offices, medical clinics, retail stores, gyms, co-working spaces, restaurants, and more. Any commercial space requiring regular professional maintenance qualifies for our service." },
    { question: "Can you clean after business hours?", answer: "Absolutely. We offer flexible scheduling including evenings, early mornings, and weekends so our presence never disrupts your business operations." },
    { question: "Do you use commercial-grade products?", answer: "Yes, we use NHS-approved, commercial-grade disinfectants and equipment. We can also use specific products required by medical or food-service settings." },
    { question: "Are your staff trained and insured?", answer: "All of our commercial cleaning technicians are fully background-checked, insured, and trained in commercial sanitation standards including COSHH compliance." },
    { question: "How do I get a custom quote for my business?", answer: "Submit our commercial estimate form with your property size, frequency, and type of service needed. Our coordinator will contact you within 24 hours with a tailored proposal." },
  ],
  "homemaking-services": [
    { question: "Who are your homemaking services designed for?", answer: "Our homemaking services are primarily designed for seniors living independently, individuals recovering from surgery or illness, and families seeking dedicated home assistance." },
    { question: "Are your staff trained in senior care?", answer: "Our homemakers are selected and trained specifically for senior assistance. They are patient, experienced, and skilled in providing non-medical in-home support." },
    { question: "What's the difference between homemaking and personal care?", answer: "Homemaking covers household tasks like cleaning, laundry, and meal preparation. It does not include personal hygiene assistance — for that, we work with partnered personal support workers." },
    { question: "How do I set up a recurring homemaking schedule?", answer: "Complete our introduction form or call us. We will match your senior or loved one with an appropriate homemaker and set up a recurring schedule tailored to their needs." },
  ],
};

export default function ServicePageClient({ service }) {
  const router = useRouter();

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // Hero background images — use real, vivid interior/cleaning photos
  const getHeroBg = () => {
    switch (service.slug) {
      case "residential-cleaning":
        return "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=85";
      case "deep-cleaning":
        return "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=1920&q=85";
      case "move-in-move-out-cleaning":
        return "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1920&q=85";
      case "airbnb-cleaning":
        return "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1920&q=85";
      case "carpet-cleaning":
        return "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1920&q=85";
      case "homemaking-services":
        return "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1920&q=85";
      case "commercial-cleaning":
        return "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85";
      default:
        return "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=85";
    }
  };

  // Form data state
  const [formData, setFormData] = useState({
    email: "", phone: "", city: "London", bedrooms: "1 Bedroom", bathrooms: "1 Bathroom",
    frequency: "Biweekly", firstName: "", lastName: "", carpetBeds: "1 Bedroom",
    extraroom: "0 Areas", hallways: "0 Hallways", flights: "0 Flights",
    organization: "", contactPerson: "", serviceNeeded: "Standard Clean",
    homes: "1 Home", availableDays: [], availableTime: []
  });

  const handleCheckboxChange = (field, value) => {
    setFormData(prev => {
      const arr = prev[field].includes(value)
        ? prev[field].filter(x => x !== value)
        : [...prev[field], value];
      return { ...prev, [field]: arr };
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push("/book-now/thank-you");
  };

  const [selectedPkgTab, setSelectedPkgTab] = useState(0);

  const renderQuoteForm = () => {
    const inputClasses = "w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta transition-colors";
    const labelClasses = "block text-[10px] font-bold uppercase text-neutral-gray tracking-wider mb-1";

    if (service.slug === "carpet-cleaning") {
      return (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="text-center pb-3 border-b border-neutral-gray/10">
            <h3 className="font-display font-bold text-lg text-primary-charcoal">Get a Free Carpet Clean Estimate</h3>
            <p className="text-neutral-gray text-xs mt-1">Fill in details for an instant quote callback</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input type="text" name="firstName" required value={formData.firstName} onChange={handleInputChange} placeholder="First Name*" className={inputClasses} />
            <input type="text" name="lastName" required value={formData.lastName} onChange={handleInputChange} placeholder="Last Name*" className={inputClasses} />
          </div>
          <input type="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="Email Address*" className={inputClasses} />
          <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} placeholder="Phone Number*" className={inputClasses} />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClasses}>Bedrooms</label>
              <select name="carpetBeds" value={formData.carpetBeds} onChange={handleInputChange} className={inputClasses}>
                {["1 Bedroom","2 Bedrooms","3 Bedrooms","4+ Bedrooms"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClasses}>Other Areas</label>
              <select name="extraroom" value={formData.extraroom} onChange={handleInputChange} className={inputClasses}>
                {["0 Areas","1 Area","2 Areas","3+ Areas"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClasses}>Hallways</label>
              <select name="hallways" value={formData.hallways} onChange={handleInputChange} className={inputClasses}>
                {["0 Hallways","1 Hallway","2+ Hallways"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClasses}>Flights of Steps</label>
              <select name="flights" value={formData.flights} onChange={handleInputChange} className={inputClasses}>
                {["0 Flights","1 Flight","2 Flights","3+ Flights"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" className="w-full bg-primary-charcoal text-white font-semibold py-3 rounded-lg hover:bg-accent-terracotta transition-colors cursor-pointer text-sm">
            Submit Estimate Request
          </button>
        </form>
      );
    }

    if (service.slug === "homemaking-services") {
      return (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="text-center pb-3 border-b border-neutral-gray/10">
            <h3 className="font-display font-bold text-lg text-primary-charcoal">Let&apos;s Get Introduced</h3>
            <p className="text-neutral-gray text-xs mt-1">Connect with our homemaking team</p>
          </div>
          <input type="text" name="organization" value={formData.organization} onChange={handleInputChange} placeholder="Organization Name (Optional)" className={inputClasses} />
          <input type="text" name="contactPerson" required value={formData.contactPerson} onChange={handleInputChange} placeholder="Contact Person*" className={inputClasses} />
          <input type="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="Email Address*" className={inputClasses} />
          <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} placeholder="Phone Number*" className={inputClasses} />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClasses}>Service Needed</label>
              <select name="serviceNeeded" value={formData.serviceNeeded} onChange={handleInputChange} className={inputClasses}>
                {["Standard Clean","Deep Clean","Companion Care","Meal Prep"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClasses}>Homes</label>
              <select name="homes" value={formData.homes} onChange={handleInputChange} className={inputClasses}>
                {["1 Home","2-5 Homes","5+ Homes"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className={labelClasses}>Days Available</label>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {["Mon","Tue","Wed","Thu","Fri"].map(day => (
                <button type="button" key={day} onClick={() => handleCheckboxChange("availableDays", day)}
                  className={`px-3 py-1.5 rounded-lg text-xs border font-semibold cursor-pointer transition-colors ${formData.availableDays.includes(day) ? "bg-accent-terracotta text-white border-accent-terracotta" : "bg-white text-neutral-gray border-neutral-gray/20 hover:border-accent-terracotta/50"}`}>
                  {day}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={labelClasses}>Time of Day</label>
            <div className="flex gap-1.5 mt-1">
              {["Morning","Afternoon","Evening"].map(time => (
                <button type="button" key={time} onClick={() => handleCheckboxChange("availableTime", time)}
                  className={`px-2 py-1.5 rounded-lg text-[11px] border font-semibold flex-1 cursor-pointer transition-colors ${formData.availableTime.includes(time) ? "bg-accent-terracotta text-white border-accent-terracotta" : "bg-white text-neutral-gray border-neutral-gray/20 hover:border-accent-terracotta/50"}`}>
                  {time}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="w-full bg-primary-charcoal text-white font-semibold py-3 rounded-lg hover:bg-accent-terracotta transition-colors cursor-pointer text-sm">
            Submit Intake Form
          </button>
        </form>
      );
    }

    // Default: Residential / Deep / Move-In / Airbnb / Commercial
    return (
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="text-center pb-3 border-b border-neutral-gray/10">
          <h3 className="font-display font-bold text-lg text-primary-charcoal">Get a Quote Now</h3>
          <p className="text-neutral-gray text-xs mt-1">Request a quote for your next clean</p>
        </div>
        <input type="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="example@mail.com" className={inputClasses} />
        <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} placeholder="000-000-0000" className={inputClasses} />
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className={labelClasses}>City</label>
            <select name="city" value={formData.city} onChange={handleInputChange} className={inputClasses}>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClasses}>Bedrooms</label>
            <select name="bedrooms" value={formData.bedrooms} onChange={handleInputChange} className={inputClasses}>
              {["1 Bed","2 Beds","3 Beds","4 Beds","5+ Beds"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClasses}>Bathrooms</label>
            <select name="bathrooms" value={formData.bathrooms} onChange={handleInputChange} className={inputClasses}>
              {["1 Bath","2 Baths","3 Baths","4+ Baths"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className={labelClasses}>Frequency</label>
          <select name="frequency" value={formData.frequency} onChange={handleInputChange} className={inputClasses}>
            <option value="Weekly">Weekly (15% Off)</option>
            <option value="Biweekly">Biweekly (10% Off)</option>
            <option value="Monthly">Monthly (5% Off)</option>
            <option value="One-Time">One-Time (Standard)</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-primary-charcoal text-white font-semibold py-3 rounded-lg hover:bg-accent-terracotta transition-colors cursor-pointer text-sm">
          Submit
        </button>
      </form>
    );
  };

  const basePrices = [156, 176, 206, 236];
  const activeBasePrice = basePrices[selectedPkgTab];
  const faqs = SERVICE_FAQS[service.slug] || SERVICE_FAQS["residential-cleaning"];

  const heroChips = {
    "residential-cleaning": ["Regular Maintenance", "Deep Cleaning", "Turnover Care"],
    "deep-cleaning": ["Interior Appliances", "Grout Scrubbing", "Behind Furniture"],
    "move-in-move-out-cleaning": ["Moving In?", "Moving Out?", "Tenant Turnover?"],
    "airbnb-cleaning": ["iCal Sync", "Host Checklist", "Staging Support"],
    "carpet-cleaning": ["Bedroom Carpet", "Living Rooms", "Stairs & Hallways"],
    "homemaking-services": ["Companion Support", "Housekeeping", "Meal Preparation"],
    "commercial-cleaning": ["Offices", "Medical Clinics", "Retail Spaces"],
  };
  const chips = heroChips[service.slug] || heroChips["residential-cleaning"];

  const heroIconBoxes = HERO_ICON_BOXES[service.slug] || HERO_ICON_BOXES["residential-cleaning"];

  return (
    <div className="relative bg-[#FCFAF7]">

      {/* ===== HERO — Photo background + white overlay (UrbanMop exact structure) ===== */}
      <section
        className="relative min-h-[600px] flex items-center py-20 md:py-28 bg-cover bg-center"
        style={{ backgroundImage: `url('${getHeroBg()}')` }}
      >
        {/* Semi-transparent overlay — lets the photo show through lightly */}
        <div className="absolute inset-0 bg-white/78" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

            {/* Left Column: H1 + intro + 3 icon boxes + CTA button */}
            <motion.div
              initial="hidden" animate="visible" variants={staggerContainer}
              className="lg:col-span-7 space-y-7"
            >
              <motion.span variants={fadeInUp}
                className="text-xs font-bold uppercase tracking-wider text-accent-terracotta bg-accent-terracotta/10 px-3.5 py-1.5 rounded-full border border-accent-terracotta/20 inline-block"
              >
                Mopora Professional Cleaning
              </motion.span>

              <motion.h1 variants={fadeInUp}
                className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-primary-charcoal leading-[1.08]"
              >
                {service.title}
              </motion.h1>

              <motion.p variants={fadeInUp}
                className="text-neutral-gray text-base sm:text-lg leading-relaxed max-w-xl"
              >
                {service.intro}
              </motion.p>

              {/* Icon boxes — inline list style matching UrbanMop */}
              <motion.div variants={fadeInUp} className="space-y-4 pt-1">
                {heroIconBoxes.map((box, idx) => {
                  const BoxIcon = box.icon;
                  return (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent-terracotta flex items-center justify-center flex-shrink-0 shadow-md">
                        <BoxIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-primary-charcoal">{box.title}</h3>
                        <p className="text-neutral-gray text-xs leading-relaxed mt-0.5">{box.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>

              {/* CTA button */}
              <motion.div variants={fadeInUp}>
                {(() => {
                  let ctaText = "View Rates";
                  let ctaHref = "#packages";
                  
                  if (service.slug === "deep-cleaning") {
                    ctaText = "Learn More";
                    ctaHref = "#details";
                  } else if (service.slug === "move-in-move-out-cleaning") {
                    ctaText = "Get a Free Estimate";
                    ctaHref = "#quote-form-section";
                  } else if (service.slug === "carpet-cleaning") {
                    ctaText = "Get a Free Estimate";
                    ctaHref = "#quote-form-section";
                  } else if (service.slug === "airbnb-cleaning") {
                    ctaText = "Learn More";
                    ctaHref = "#airbnb-process";
                  } else if (service.slug === "commercial-cleaning") {
                    ctaText = "Learn More";
                    ctaHref = "#commercial-stats";
                  } else if (service.slug === "homemaking-services") {
                    ctaText = "Book a Call";
                    ctaHref = "#quote-form-section";
                  }
                  
                  return (
                    <a href={ctaHref}
                      onClick={(e) => {
                        if (ctaHref.startsWith("#")) {
                          e.preventDefault();
                          const el = document.querySelector(ctaHref);
                          if (el) {
                            el.scrollIntoView({ behavior: "smooth", block: "start" });
                          }
                        }
                      }}
                      className="inline-flex items-center space-x-2 bg-accent-terracotta text-white font-semibold px-7 py-3.5 rounded-full shadow-md hover:bg-primary-charcoal transition-colors text-sm cursor-pointer"
                    >
                      <span>{ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  );
                })()}
              </motion.div>
            </motion.div>

            {/* Right Column: Quote form card (all services including commercial) */}
            <motion.div
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="lg:col-span-5"
            >
              <div id="quote-form-section" className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-gray/15 shadow-2xl relative">
                <div className="absolute top-4 right-4 text-neutral-gray/30 hidden sm:block">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                {renderQuoteForm()}
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ===== DEEP CLEANING ONLY: Our Awesome Clients — dot-carousel, right after hero ===== */}
      {service.slug === "deep-cleaning" && (
        <ClientLogoCarousel />
      )}



      {/* ===== RESIDENTIAL ONLY: 4-Column Packages Grid ===== */}
      {service.slug === "residential-cleaning" && (
        <section id="packages" className="py-20 bg-white border-b border-neutral-gray/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-10">
              <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal">
                Our Residential Cleaning Packages
              </h2>
              <p className="text-neutral-gray text-sm max-w-lg mx-auto">
                Select your bedroom size to compare pricing across all frequency options:
              </p>
              <div className="inline-flex bg-neutral-gray/8 p-1.5 rounded-2xl border border-neutral-gray/10 gap-1">
                {["1 Bedroom","2 Bedroom","3 Bedroom","4 Bedroom"].map((tab, idx) => (
                  <button key={idx} onClick={() => setSelectedPkgTab(idx)}
                    className="px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer"
                    style={{ backgroundColor: selectedPkgTab === idx ? "white" : "transparent", color: selectedPkgTab === idx ? "#2D2D2D" : "#767676", boxShadow: selectedPkgTab === idx ? "0 1px 4px rgba(0,0,0,0.08)" : "none" }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: "Weekly", discount: "15% Off", price: Math.round(activeBasePrice * 0.85), popular: false, desc: "Maximum savings with professional staff every 7 days. Best for families with children or pets.", btnColor: "bg-[#7fa3ae]" },
                { label: "Biweekly", discount: "10% Off", price: Math.round(activeBasePrice * 0.9), popular: true, desc: "The perfect balance. Regular coverage every 2 weeks with our most popular schedule.", btnColor: "bg-accent-terracotta" },
                { label: "Monthly", discount: "5% Off", price: Math.round(activeBasePrice * 0.95), popular: false, desc: "Monthly touch-up visit once every 4 weeks. Easy flexible scheduling.", btnColor: "bg-[#7fa3ae]" },
                { label: "One Time", discount: null, price: activeBasePrice, popular: false, desc: "No contracts. Ideal for move preparation, post-renovation, or a one-off deep clean.", btnColor: "bg-[#7fa3ae]" },
              ].map((pkg, idx) => (
                <motion.div key={idx}
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                  className={`bg-white rounded-3xl p-6 border shadow-sm flex flex-col justify-between space-y-5 relative ${pkg.popular ? "border-2 border-accent-terracotta shadow-md lg:-translate-y-2" : "border-neutral-gray/15"}`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-terracotta text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      Popular
                    </div>
                  )}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-accent-terracotta bg-accent-terracotta/8 px-2.5 py-1 rounded-full">{pkg.label}</span>
                      {pkg.discount && <span className="text-xs font-bold text-emerald-600">{pkg.discount}</span>}
                    </div>
                    <div>
                      <span className="font-display font-black text-3xl text-primary-charcoal">${pkg.price}</span>
                      <span className="text-xs text-neutral-gray ml-1">/ visit</span>
                    </div>
                    <p className="text-xs text-neutral-gray leading-relaxed">{pkg.desc}</p>
                  </div>
                  <button onClick={handleSubmit} className={`w-full ${pkg.btnColor} hover:bg-primary-charcoal text-white font-semibold py-2.5 rounded-xl transition-colors text-xs cursor-pointer`}>
                    Book Now
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== MOVE-IN: Single $50/hr pricing card ===== */}
      {service.slug === "move-in-move-out-cleaning" && (
        <section className="py-20 bg-white border-b border-neutral-gray/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal">Our Moving Cleaning Package</h2>
                <p className="text-neutral-gray text-base leading-relaxed">Moving is stressful enough. Our move cleaning package is designed to handle the deepest scrub of your property so you can focus on settling in or handing over the keys.</p>
                <ul className="space-y-3">
                  {["Deep scrubbing of baseboards, window sills, and outlets","Complete sanitization of all kitchen appliances inside and out","Detailed inside-cabinet and closet dusting","Bathroom scrubbing including behind toilet and under sinks","Available same-day or on short notice"].map((t, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm text-neutral-gray">
                      <Check className="w-4 h-4 text-accent-terracotta flex-shrink-0 mt-0.5 stroke-[3]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 flex justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-[#FCFAF7] rounded-3xl p-8 border-2 border-accent-terracotta shadow-xl max-w-sm w-full space-y-5"
                >
                  <div className="text-center space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta bg-accent-terracotta/8 px-3 py-1 rounded-full border border-accent-terracotta/15">Moving Cleaning</span>
                    <h3 className="font-display font-black text-4xl text-primary-charcoal mt-2">$50 <span className="text-base font-semibold text-neutral-gray">/ per hour</span></h3>
                    <p className="text-xs text-neutral-gray">Minimum 2 hours. Our most complete checklist.</p>
                  </div>
                  <ul className="space-y-3 border-t border-b border-neutral-gray/10 py-5">
                    {["Full clean including all appliances","Inside cabinet cleaning included","Most extensive checklist package"].map((t, i) => (
                      <li key={i} className="flex items-start space-x-2.5 text-xs text-neutral-gray">
                        <Check className="w-4 h-4 text-accent-terracotta flex-shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={handleSubmit} className="w-full bg-accent-terracotta hover:bg-primary-charcoal text-white font-semibold py-3.5 rounded-xl transition-colors cursor-pointer text-sm shadow">
                    Book Move Clean
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== AIRBNB: 3-step onboarding process ===== */}
      {service.slug === "airbnb-cleaning" && (
        <section id="airbnb-process" className="py-20 bg-white border-b border-neutral-gray/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal">What&apos;s Our Process?</h2>
              <p className="text-neutral-gray text-sm leading-relaxed">Three simple steps to 5-star turnovers on every guest check-out:</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: "01", title: "Consult with an Airbnb Professional", text: "We review your check-in checklists, laundry rules, staging requirements, key details, and property-specific instructions." },
                { step: "02", title: "iCal Onboarding & Sync", text: "We sync with your booking calendar (iCal from Airbnb, VRBO etc.) to automatically queue same-day turnovers with no manual scheduling." },
                { step: "03", title: "Concierge Staging Service", text: "Your dedicated coordinator replenishes toiletries, restages linens, and instantly reports any damage with photo evidence." },
              ].map((proc, idx) => (
                <motion.div key={idx}
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                  className="bg-[#FCFAF7] rounded-3xl p-8 border border-neutral-gray/15 space-y-4 relative"
                >
                  <span className="font-display font-black text-6xl text-accent-terracotta/15 absolute top-4 right-6">{proc.step}</span>
                  <h3 className="font-display font-bold text-lg text-primary-charcoal pt-6">{proc.title}</h3>
                  <p className="text-sm text-neutral-gray leading-relaxed">{proc.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== COMMERCIAL: "Did You Know?" Animated Statistics ===== */}
      {service.slug === "commercial-cleaning" && (
        <section id="commercial-stats" className="py-20 bg-[#FCFAF7] border-t border-b border-neutral-gray/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta">Office Germ Statistics</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal">Did You Know That?</h2>
              <p className="text-neutral-gray text-sm sm:text-base max-w-lg mx-auto">Office hygiene directly impacts employee wellness, attendance, and corporate productivity:</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <AnimatedStat targetNum={400} suffix="X" label="The average desk has 400X more germs than a washroom toilet" />
              <AnimatedStat targetNum={66} suffix="%" label="The average person is 66% more likely to get sick yearly from their office" />
            </div>
          </div>
        </section>
      )}

      {/* ===== alternating image-text features callout sections ===== */}
      {CALLOUT_SECTIONS[service.slug] && (
        <section id="details" className="py-20 bg-white border-b border-neutral-gray/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-24">
            {CALLOUT_SECTIONS[service.slug].map((sec, idx) => {
              const IconComp = IconMap[sec.icon] || Sparkles;
              return (
                <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {sec.layout === "left" ? (
                    <>
                      <div className="lg:col-span-6">
                        <div className="rounded-3xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] shadow-lg border border-neutral-gray/10">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={sec.image} alt={sec.title} className="object-cover w-full h-full" />
                        </div>
                      </div>
                      <div className="lg:col-span-6 space-y-4 text-left">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                          <IconComp className="w-6 h-6 stroke-[2]" />
                        </div>
                        <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-primary-charcoal leading-tight">{sec.title}</h2>
                        <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">{sec.paragraph}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="lg:col-span-6 lg:order-2">
                        <div className="rounded-3xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] shadow-lg border border-neutral-gray/10">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={sec.image} alt={sec.title} className="object-cover w-full h-full" />
                        </div>
                      </div>
                      <div className="lg:col-span-6 lg:order-1 space-y-4 text-left">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                          <IconComp className="w-6 h-6 stroke-[2]" />
                        </div>
                        <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-primary-charcoal leading-tight">{sec.title}</h2>
                        <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">{sec.paragraph}</p>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ===== WHAT'S INCLUDED Checklist ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-primary-charcoal">
                What&apos;s Included in {service.title}
              </h2>
              <p className="text-neutral-gray text-base leading-relaxed">
                Our certified cleaning technicians follow detailed checklists tailored to this service:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.included.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-neutral-gray">
                    <div className="w-5 h-5 rounded-full bg-accent-terracotta/15 flex items-center justify-center text-accent-terracotta flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-lg border border-neutral-gray/10">
                <img src={service.image} alt={service.title} className="object-cover w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GOT A FEW QUESTIONS? FAQ Section ===== */}
      <section className="py-20 bg-[#FCFAF7] border-t border-neutral-gray/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta">FAQ</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal">
              Got a Few Questions?
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Here are the most common questions about our {service.title.toLowerCase()} service:
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: idx * 0.07 } } }}
              >
                <FaqItem question={faq.question} answer={faq.answer} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIAL Strip ===== */}
      <section className="py-16 bg-white border-t border-neutral-gray/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center space-x-1 text-accent-amber">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
          </div>
          <blockquote className="font-display font-medium text-lg sm:text-xl text-primary-charcoal italic leading-relaxed max-w-2xl mx-auto">
            &ldquo;Exceptional clean schedules! The team was on-time, polite, and left our 3-bedroom home looking spotless. The estimate was accurate to the penny!&rdquo;
          </blockquote>
          <div>
            <cite className="font-semibold text-accent-terracotta not-italic text-sm">Maya Patel</cite>
            <span className="text-neutral-gray text-xs block mt-0.5">Verified London Customer</span>
          </div>
        </div>
      </section>

      {/* ===== CTA Banner ===== */}
      <CTASection
        title="Ready to Book Your Clean?"
        description="Connect with our booking coordinators for a custom quote or to schedule your first appointment."
        buttonText="Get Free Estimate"
        buttonLink="/book-now"
      />

    </div>
  );
}
