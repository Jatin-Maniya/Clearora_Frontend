"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Star, ShieldCheck, ArrowRight, ChevronDown, ChevronUp, Sparkles, Heart, Clock, RefreshCw, CalendarCheck, Repeat, Home, Key, Layers, Briefcase } from "lucide-react";
import CTASection from "@/components/CTASection";
import { buildAddressDetails } from "@/lib/formatAddress";
import {
  validateMinText,
  validateEmailField,
  validatePhoneField,
} from "@/lib/formValidation";
import FieldError from "@/components/FieldError";

const CITIES = ["London", "Edinburgh", "Bristol", "York", "Manchester"];

const IconMap = {
  Sparkles: Sparkles,
  Heart: Heart,
  Check: Check,
  Clock: Clock,
  ShieldCheck: ShieldCheck,
  Star: Star,
  RefreshCw: RefreshCw,
  Key: Key,
  Layers: Layers,
  Briefcase: Briefcase,
  Repeat: Repeat,
  Home: Home
};

const CALLOUT_SECTIONS = {
  "regular-home-cleaning": [
    {
      title: "Do More, Work Less",
      paragraph: "By hiring our professional cleaning contractors, you can focus your attention on taking care of the things that matter most. Whether spending quality time with your family, starting a new hobby or being more productive when working from home, we’ve got you covered. We put you in charge of your time by helping you save time.",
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
      paragraph: "Clearora is proud to service homes of all shapes and sizes, and with that responsibility comes an absolute necessity to be good to those occupying these properties. We focus on the use of environmentally friendly, less abrasive cleaning solutions that are more than capable of getting the job done.",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Heart"
    },
    {
      title: "What Do Our Deep Cleaning Services Include?",
      paragraph: "Our deep cleaning routine is a top-to-bottom scrub designed to fully reset your living spaces. We allocate additional hours and bring specialized tools to scrub baseboards, remove grout scaling, clean inside oven/fridge appliances, and sanitize touchpoint details.",
      image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Check"
    }
  ],
  "move-in-cleaning": [
    {
      title: "Start Fresh in a Pristine Home",
      paragraph: "Moving is a tedious and time-intensive task. When the day comes, you shouldn't have to worry about cleaning up after the previous owners. Clearora can help make everything easier. We offer professional move-in cleaning services to give you a true fresh start.",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Sparkles"
    },
    {
      title: "Deep Cabinet & Appliance Care",
      paragraph: "We guarantee that our team of experienced cleaners will give your new home the love it needs! Our move-in cleaning services meticulously clean all empty areas, including inside kitchen cabinets, inside the refrigerator, and the oven interior. We ensure your new space is completely sanitary before you unpack.",
      image: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Clock"
    }
  ],
  "move-out-cleaning": [
    {
      title: "Secure Your Deposit Return",
      paragraph: "Landlords and property managers have strict expectations for move-out conditions. Our move-out package is designed to meet and exceed these standard requirements. We focus on every detail to ensure you can confidently hand over the keys and receive your full security deposit back.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "ShieldCheck"
    },
    {
      title: "Leave a Flawless Impression",
      paragraph: "Even if you're a homeowner selling your property, leaving a spotless home is a matter of pride and respect for the new buyers. We remove scuff marks, dust high ceilings, scrub bathrooms, and clean inside all remaining appliances so the property looks show-ready.",
      image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Star"
    }
  ],
  "commercial-office-cleaning": [
    {
      title: "A Spotless Workspace for Maximum Productivity",
      paragraph: "A clean office is not just welcoming—it directly boosts employee health, wellness, and focus. Our certified commercial cleaners deliver consistent, high-standard sanitation checklists matching the layout of your offices or corporate spaces.",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "ShieldCheck"
    },
    {
      title: "Flexible Schedules that Match Your Business Hours",
      paragraph: "We understand that cleaning services shouldn't interrupt your business operations. Clearora offers flexible scheduling, including early morning, late evening, or weekend packages to suit your team's routine.",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Clock"
    }
  ],
  "recurring-cleaning": [
    {
      title: "A Home That Stays Clean Automatically",
      paragraph: "With our recurring cleaning schedules, you never have to think about vacuuming or scrubbing bathrooms again. We assign a dedicated team to your home who understands your preferences, ensuring a consistent, flawless clean every single visit.",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800",
      layout: "left",
      icon: "Repeat"
    },
    {
      title: "Priority Scheduling and Loyalty Discounts",
      paragraph: "Recurring clients are our priority. Lock in your preferred time slot and enjoy significant loyalty discounts on weekly, biweekly, or monthly cleans. Say goodbye to the hassle of booking and hello to a perpetually clean home.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
      layout: "right",
      icon: "Heart"
    }
  ]
};

const HERO_ICON_BOXES = {
  "regular-home-cleaning": [
    { icon: Repeat, title: "Consistent Quality", desc: "Reliable, thorough cleaning you can count on." },
    { icon: CalendarCheck, title: "Flexible Scheduling", desc: "Available for one-time or occasional touch-ups." },
    { icon: Heart, title: "Family Friendly", desc: "Safe, non-toxic products for everyday living." }
  ],
  "deep-cleaning": [
    { icon: Sparkles, title: "Top-to-Bottom Scrub", desc: "Every corner, crevice, and surface gets a thorough clean." },
    { icon: Heart, title: "Eco-Friendly Solutions", desc: "Family-safe products used for every deep clean." },
    { icon: ShieldCheck, title: "Satisfaction Guaranteed", desc: "Not happy? We'll return and re-clean at no extra charge." }
  ],
  "move-in-cleaning": [
    { icon: Home, title: "Fresh Start", desc: "We'll make your new home spotless before you arrive." },
    { icon: Sparkles, title: "Cabinet Interiors", desc: "All empty cabinets and drawers wiped clean inside." },
    { icon: Check, title: "Appliance Detailing", desc: "Inside fridge and oven cleaning included." }
  ],
  "move-out-cleaning": [
    { icon: ShieldCheck, title: "Landlord Standards", desc: "Our checklists follow industry move-out requirements." },
    { icon: CalendarCheck, title: "Flexible Timing", desc: "We work around your chaotic moving schedule." },
    { icon: Sparkles, title: "Show-Ready", desc: "Perfect for real estate showings and handovers." }
  ],
  "commercial-office-cleaning": [
    { icon: ShieldCheck, title: "Offices", desc: "Consistent high-standard office cleaning." },
    { icon: Heart, title: "Medical Clinics", desc: "Certified disinfection protocols for healthcare." },
    { icon: Sparkles, title: "Retail Spaces", desc: "Spotless presentation for your customers." }
  ],
  "recurring-cleaning": [
    { icon: Repeat, title: "Set It and Forget It", desc: "Automated schedules so you never worry about cleaning." },
    { icon: Star, title: "Dedicated Team", desc: "The same trusted professionals every time." },
    { icon: Heart, title: "Loyalty Discounts", desc: "Save up to 15% with regular recurring service." }
  ]
};

// Count-up Animated Statistics Component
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
      <span className="font-display font-black text-6xl sm:text-7xl text-accent-teal block">
        {count}{suffix}
      </span>
      <p className="text-xs font-bold uppercase tracking-wider text-primary-navy max-w-xs mx-auto leading-relaxed">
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
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-clearora-bg/40 transition-colors cursor-pointer"
      >
        <span className="font-semibold text-sm sm:text-base text-primary-navy pr-4">{question}</span>
        {open
          ? <ChevronUp className="w-5 h-5 text-accent-teal flex-shrink-0" />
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
            className="overflow-hidden bg-clearora-bg/20"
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
  const LOGOS = [
    {
      name: "GLOBE Awards & Promo",
      svg: (
        <svg viewBox="0 0 210 64" xmlns="http://www.w3.org/2000/svg" style={{ height: 48, width: "auto" }}>
          <circle cx="24" cy="32" r="20" fill="none" stroke="#1a6b3c" strokeWidth="2" />
          <ellipse cx="24" cy="32" rx="10" ry="20" fill="none" stroke="#1a6b3c" strokeWidth="1.5" />
          <line x1="4" y1="32" x2="44" y2="32" stroke="#1a6b3c" strokeWidth="1.5" />
          <line x1="5" y1="22" x2="43" y2="22" stroke="#1a6b3c" strokeWidth="1" />
          <line x1="5" y1="42" x2="43" y2="42" stroke="#1a6b3c" strokeWidth="1" />
          <text x="52" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="19" fill="#111" letterSpacing="-0.5">GLOBE</text>
          <text x="52" y="44" fontFamily="Arial,sans-serif" fontSize="10" fill="#4a7c5e" letterSpacing="0.3">Awards &amp; Promo</text>
        </svg>
      )
    },
    {
      name: "FLEX property developments",
      svg: (
        <svg viewBox="0 0 210 64" xmlns="http://www.w3.org/2000/svg" style={{ height: 48, width: "auto" }}>
          <polygon points="24,6 8,22 8,50 40,50 40,22" fill="none" stroke="#2a9d8f" strokeWidth="2.5" />
          <polygon points="24,6 16,20 32,20" fill="#2a9d8f" />
          <rect x="18" y="34" width="12" height="16" fill="#2a9d8f" />
          <text x="50" y="30" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="22" fill="#111" letterSpacing="-1">FLEX</text>
          <text x="50" y="46" fontFamily="Arial,sans-serif" fontSize="10" fill="#555" letterSpacing="0.2">property developments</text>
        </svg>
      )
    },
    {
      name: "Ashley HomeStore",
      svg: (
        <svg viewBox="0 0 210 64" xmlns="http://www.w3.org/2000/svg" style={{ height: 48, width: "auto" }}>
          <polygon points="24,4 6,22 6,50 42,50 42,22" fill="none" stroke="#E87722" strokeWidth="2.5" />
          <polygon points="24,4 14,18 34,18" fill="#E87722" />
          <rect x="16" y="32" width="16" height="18" fill="#E87722" />
          <text x="50" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="17" fill="#111" letterSpacing="-0.5">Ashley.</text>
          <text x="50" y="46" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="12" fill="#E87722" letterSpacing="2">HOMESTORE</text>
        </svg>
      )
    },
    {
      name: "Short & Suite by Flex",
      svg: (
        <svg viewBox="0 0 210 64" xmlns="http://www.w3.org/2000/svg" style={{ height: 48, width: "auto" }}>
          <text x="6" y="46" fontFamily="Georgia,serif" fontWeight="700" fontSize="46" fill="#111" fontStyle="italic">S</text>
          <text x="8" y="56" fontFamily="Arial,sans-serif" fontSize="8" fill="#888">°</text>
          <text x="48" y="26" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="11" fill="#bbb" letterSpacing="2">SHORT &amp; SUITE</text>
          <line x1="48" y1="31" x2="205" y2="31" stroke="#ddd" strokeWidth="0.8" />
          <text x="60" y="44" fontFamily="Arial,sans-serif" fontSize="11" fill="#999" letterSpacing="1">— BY FLEX —</text>
        </svg>
      )
    },
    {
      name: "Rent In Ottawa Property Management",
      svg: (
        <svg viewBox="0 0 220 64" xmlns="http://www.w3.org/2000/svg" style={{ height: 48, width: "auto" }}>
          <rect x="4" y="12" width="34" height="42" rx="2" fill="#1D4ED8" opacity="0.9" />
          <rect x="11" y="4" width="20" height="12" rx="1" fill="#1D4ED8" />
          <rect x="12" y="22" width="8" height="9" rx="1" fill="white" />
          <rect x="23" y="22" width="8" height="9" rx="1" fill="white" />
          <rect x="12" y="36" width="8" height="9" rx="1" fill="white" />
          <rect x="23" y="36" width="8" height="9" rx="1" fill="white" />
          <text x="46" y="25" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="12" fill="#111">RENT IN OTTAWA</text>
          <text x="46" y="41" fontFamily="Arial,sans-serif" fontSize="10" fill="#555">Property Management</text>
        </svg>
      )
    },
    {
      name: "Roca Homes",
      svg: (
        <svg viewBox="0 0 180 64" xmlns="http://www.w3.org/2000/svg" style={{ height: 48, width: "auto" }}>
          <rect x="4" y="4" width="42" height="56" rx="3" fill="#DC2626" />
          <text x="11" y="42" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="28" fill="white">R</text>
          <text x="54" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="18" fill="#111" letterSpacing="-0.5">ROCA</text>
          <text x="54" y="46" fontFamily="Arial,sans-serif" fontSize="13" fill="#555" letterSpacing="2">HOMES</text>
        </svg>
      )
    },
  ];

  const allLogos = [...LOGOS, ...LOGOS];

  return (
    <section className="py-12 bg-white border-b border-neutral-gray/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex-shrink-0 md:w-52 text-left">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-primary-navy leading-tight">
              Our Awesome Clients
            </h2>
            <p className="text-neutral-gray text-xs mt-1.5">Clients that have trusted us!</p>
          </div>
          <div className="hidden md:block w-px self-stretch bg-neutral-gray/15 flex-shrink-0" />
          <div className="flex-1 overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div className="flex items-center gap-14 animate-marquee" style={{ width: "max-content" }}>
              {allLogos.map((logo, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 cursor-default"
                  style={{ height: 48 }}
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

const SERVICE_FAQS = {
  "regular-home-cleaning": [
    { question: "How often should I get my home cleaned?", answer: "It depends on your lifestyle. Most families benefit from biweekly cleaning. If you have pets or children, weekly cleaning is often preferred." },
    { question: "Do I need to be home during the cleaning?", answer: "No, you do not need to be home. Many of our clients provide us with a key or entry code. Our team is fully vetted, bonded and insured." },
    { question: "What's included in a standard clean?", answer: "Our standard clean includes vacuuming, mopping, dusting all surfaces, cleaning bathrooms (toilet, sink, shower), kitchen surfaces, and spot cleaning windows." },
    { question: "Do you bring your own cleaning supplies?", answer: "Yes, all our supplies and equipment are provided. We use eco-friendly, professional-grade cleaning products." }
  ],
  "deep-cleaning": [
    { question: "What's the difference between standard and deep cleaning?", answer: "Deep cleaning goes beyond standard. It includes baseboards, detailed cabinet interiors, scrubbing grout, and cleaning behind/underneath furniture." },
    { question: "How often should I get a deep clean?", answer: "We recommend a deep clean every 3–6 months to maintain a truly sanitized home, or before a special event." },
    { question: "How long does a deep cleaning take?", answer: "Deep cleans typically take 4–8 hours depending on the size and condition of the home." },
    { question: "Should I do anything before the team arrives?", answer: "We ask that you declutter surfaces and floors so our team can access all areas." }
  ],
  "move-in-cleaning": [
    { question: "What is included in a move-in cleaning?", answer: "It includes cleaning inside all appliances, inside cabinets and drawers, scrubbing all surfaces, bathroom deep scrubbing, and baseboard wiping to ensure a fresh start." },
    { question: "Do you clean the carpets?", answer: "Carpet vacuuming is included. If you require deep hot water extraction for carpets, that is a separate add-on service." },
    { question: "How long in advance should I book?", answer: "We recommend booking at least 3–5 days before your move date." }
  ],
  "move-out-cleaning": [
    { question: "What is included in a move-out cleaning?", answer: "Our move-out clean is comprehensive. It includes inside appliances, cabinets, baseboards, and deep scrubbing to ensure you receive your deposit back." },
    { question: "Can you guarantee my deposit back?", answer: "We cannot guarantee landlord decisions, but we follow standard landlord checklists to ensure the best possible condition." },
    { question: "Do I need to have power and water active?", answer: "Yes, our team requires active electricity and running hot water to perform a move-out clean effectively." }
  ],
  "commercial-office-cleaning": [
    { question: "What types of commercial properties do you service?", answer: "We clean offices, medical clinics, retail stores, gyms, co-working spaces, and restaurants." },
    { question: "Can you clean after business hours?", answer: "Absolutely. We offer flexible scheduling including evenings and weekends so we never disrupt your business." },
    { question: "Do you use commercial-grade products?", answer: "Yes, we use approved, commercial-grade disinfectants and equipment." },
    { question: "How do I get a custom quote?", answer: "Submit our estimate form with your property details, and our coordinator will contact you with a tailored proposal." }
  ],
  "recurring-cleaning": [
    { question: "Do I get a discount for recurring service?", answer: "Yes! We offer up to 15% off for weekly service, 10% for biweekly, and 5% for monthly cleaning." },
    { question: "Will I get the same cleaners every time?", answer: "We always try to send the same dedicated team to your home so they learn your preferences, though occasional substitutions may happen for illness or time off." },
    { question: "Can I skip or reschedule a cleaning?", answer: "Yes, you can easily reschedule or skip a visit with at least 48 hours notice without any penalty." }
  ]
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

  const getHeroBg = () => {
    switch (service.slug) {
      case "regular-home-cleaning":
        return "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=85";
      case "deep-cleaning":
        return "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=1920&q=85";
      case "move-in-cleaning":
        return "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1920&q=85";
      case "move-out-cleaning":
        return "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85";
      case "commercial-office-cleaning":
        return "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1920&q=85";
      case "recurring-cleaning":
        return "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1920&q=85";
      default:
        return "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=85";
    }
  };

  const [formData, setFormData] = useState({
    email: "", phone: "", city: "London", postalCode: "", addressDetails: "", propertyType: "House",
    bedrooms: "1 Bedroom", bathrooms: "1 Bathroom",
    frequency: "Biweekly", firstName: "", lastName: "",
    organization: "", contactPerson: "", serviceNeeded: "Standard Clean",
    homes: "1 Home", preferredDate: "", preferredTime: "", notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setFieldErrors(prev => (prev[name] ? { ...prev, [name]: "" } : prev));
    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (service.slug === "commercial-office-cleaning") {
      const orgErr = validateMinText(formData.organization, 2, "Company Name");
      if (orgErr) errors.organization = orgErr;
      const contactErr = validateMinText(formData.contactPerson, 2, "Contact Person Full Name");
      if (contactErr) errors.contactPerson = contactErr;
    } else {
      const firstErr = validateMinText(formData.firstName, 2, "First Name");
      if (firstErr) errors.firstName = firstErr;
      const lastErr = validateMinText(formData.lastName, 1, "Last Name");
      if (lastErr) errors.lastName = lastErr;
    }
    const emailErr = validateEmailField(formData.email);
    if (emailErr) errors.email = emailErr;
    const phoneErr = validatePhoneField(formData.phone);
    if (phoneErr) errors.phone = phoneErr;
    const postalErr = validateMinText(formData.postalCode, 3, "Postal / ZIP Code");
    if (postalErr) errors.postalCode = postalErr;
    const addressErr = validateMinText(formData.addressDetails, 5, "Address");
    if (addressErr) errors.addressDetails = addressErr;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const fullName = (formData.firstName || formData.lastName)
      ? `${formData.firstName} ${formData.lastName}`.trim()
      : formData.contactPerson.trim();
    const postal = formData.postalCode.trim() || formData.city || "London";

    setFieldErrors({});
    setIsSubmitting(true);
    setFormError("");
    const payload = {
      customer: {
        full_name: fullName,
        email: formData.email.trim(),
        phone: formData.phone.trim()
      },
      address: {
        postal_code: postal,
        property_type: service.slug === "commercial-office-cleaning"
          ? (formData.organization || "Office")
          : (formData.propertyType || "Residential"),
        address_details: buildAddressDetails(formData.addressDetails, formData.city, postal)
      },
      service_type: service.title,
      bedrooms: parseInt(formData.bedrooms) || 0,
      bathrooms: parseInt(formData.bathrooms) || 0,
      preferred_date: formData.preferredDate || undefined,
      preferred_time: formData.preferredTime || undefined,
      cleaning_frequency: formData.frequency || "One-Time",
      additional_requirements: formData.notes.trim() || undefined
    };

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const response = await fetch(`${apiBase}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        router.push("/book-now/thank-you");
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error("Submission error:", errorData);
        setFormError(errorData.message || "Error submitting request. Please check your details and try again.");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setFormError("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const [selectedPkgTab, setSelectedPkgTab] = useState(0);

  const renderQuoteForm = () => {
    const inputClasses = "w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal transition-colors";
    const labelClasses = "block text-[10px] font-bold uppercase text-neutral-gray tracking-wider mb-1";

    if (service.slug === "commercial-office-cleaning") {
      return (
        <form noValidate onSubmit={handleSubmit} className="space-y-3.5">
          <div className="text-center pb-3 border-b border-neutral-gray/10">
            <h3 className="font-display font-bold text-lg text-primary-navy">Commercial Estimate</h3>
            <p className="text-neutral-gray text-xs mt-1">Connect with our business team</p>
          </div>
          {formError && (
            <div className="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-semibold border border-red-100">
              {formError}
            </div>
          )}
          <div>
            <input type="text" name="organization" value={formData.organization} onChange={handleInputChange} placeholder="Company Name*" className={`${inputClasses} ${fieldErrors.organization ? "!border-red-500" : ""}`} />
            <FieldError message={fieldErrors.organization} />
          </div>
          <div>
            <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleInputChange} placeholder="Contact Person Full Name*" className={`${inputClasses} ${fieldErrors.contactPerson ? "!border-red-500" : ""}`} />
            <FieldError message={fieldErrors.contactPerson} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email Address*" className={`${inputClasses} ${fieldErrors.email ? "!border-red-500" : ""}`} />
              <FieldError message={fieldErrors.email} />
            </div>
            <div>
              <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone Number*" className={`${inputClasses} ${fieldErrors.phone ? "!border-red-500" : ""}`} />
              <FieldError message={fieldErrors.phone} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <select name="city" value={formData.city} onChange={handleInputChange} className={inputClasses}>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <div>
              <input type="text" name="postalCode" value={formData.postalCode} onChange={handleInputChange} placeholder="Postal / ZIP Code*" className={`${inputClasses} ${fieldErrors.postalCode ? "!border-red-500" : ""}`} />
              <FieldError message={fieldErrors.postalCode} />
            </div>
          </div>
          <div>
            <input type="text" name="addressDetails" value={formData.addressDetails} onChange={handleInputChange} placeholder="Address* (e.g. 221B Baker Street, Suite 4)" className={`${inputClasses} ${fieldErrors.addressDetails ? "!border-red-500" : ""}`} />
            <FieldError message={fieldErrors.addressDetails} />
          </div>
          <textarea name="notes" rows={2} value={formData.notes} onChange={handleInputChange} placeholder="Square footage, schedule, or special notes..." className={`${inputClasses} resize-none`} />
          <button type="submit" disabled={isSubmitting} className="w-full bg-primary-navy text-white font-semibold py-3 rounded-lg hover:bg-accent-teal transition-colors cursor-pointer text-sm disabled:opacity-70">
            {isSubmitting ? "Submitting..." : "Submit Intake Form"}
          </button>
        </form>
      );
    }

    return (
      <form noValidate onSubmit={handleSubmit} className="space-y-3">
        <div className="text-center pb-2.5 border-b border-neutral-gray/10">
          <h3 className="font-display font-bold text-lg text-primary-navy">Get a Quote Now</h3>
          <p className="text-neutral-gray text-xs mt-1">Request a quote for your next clean</p>
        </div>
        {formError && (
          <div className="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-semibold border border-red-100">
            {formError}
          </div>
        )}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First Name*" className={`${inputClasses} ${fieldErrors.firstName ? "!border-red-500" : ""}`} />
            <FieldError message={fieldErrors.firstName} />
          </div>
          <div>
            <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Last Name*" className={`${inputClasses} ${fieldErrors.lastName ? "!border-red-500" : ""}`} />
            <FieldError message={fieldErrors.lastName} />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email*" className={`${inputClasses} ${fieldErrors.email ? "!border-red-500" : ""}`} />
            <FieldError message={fieldErrors.email} />
          </div>
          <div>
            <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone*" className={`${inputClasses} ${fieldErrors.phone ? "!border-red-500" : ""}`} />
            <FieldError message={fieldErrors.phone} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className={labelClasses}>City</label>
            <select name="city" value={formData.city} onChange={handleInputChange} className={inputClasses}>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClasses}>Postal / ZIP *</label>
            <input type="text" name="postalCode" value={formData.postalCode} onChange={handleInputChange} placeholder="e.g. SW1A 1AA" className={`${inputClasses} ${fieldErrors.postalCode ? "!border-red-500" : ""}`} />
            <FieldError message={fieldErrors.postalCode} />
          </div>
        </div>
        <div>
          <label className={labelClasses}>Address *</label>
          <input type="text" name="addressDetails" value={formData.addressDetails} onChange={handleInputChange} placeholder="e.g. 221B Baker Street, Flat 2" className={`${inputClasses} ${fieldErrors.addressDetails ? "!border-red-500" : ""}`} />
          <FieldError message={fieldErrors.addressDetails} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className={labelClasses}>Property</label>
            <select name="propertyType" value={formData.propertyType} onChange={handleInputChange} className={inputClasses}>
              {["House", "Apartment", "Office"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClasses}>Bedrooms</label>
            <select name="bedrooms" value={formData.bedrooms} onChange={handleInputChange} className={inputClasses}>
              {["1 Bed", "2 Beds", "3 Beds", "4 Beds", "5+ Beds"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClasses}>Bathrooms</label>
            <select name="bathrooms" value={formData.bathrooms} onChange={handleInputChange} className={inputClasses}>
              {["1 Bath", "2 Baths", "3 Baths", "4+ Baths"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className={labelClasses}>Frequency</label>
            <select name="frequency" value={formData.frequency} onChange={handleInputChange} className={inputClasses}>
              <option value="Weekly">Weekly (15% Off)</option>
              <option value="Biweekly">Biweekly (10% Off)</option>
              <option value="Monthly">Monthly (5% Off)</option>
              <option value="One-Time">One-Time</option>
            </select>
          </div>
          <div>
            <label className={labelClasses}>Preferred Date</label>
            <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleInputChange} className={inputClasses} />
          </div>
        </div>
        <textarea name="notes" rows={2} value={formData.notes} onChange={handleInputChange} placeholder="Additional requirements (optional)..." className={`${inputClasses} resize-none`} />
        <button type="submit" disabled={isSubmitting} className="w-full bg-primary-navy text-white font-semibold py-3 rounded-lg hover:bg-accent-teal transition-colors cursor-pointer text-sm disabled:opacity-70">
          {isSubmitting ? "Submitting..." : "Submit Quote Request"}
        </button>
      </form>
    );
  };

  const rawBase = Number(service.base_price) > 0 ? Math.round(Number(service.base_price)) : 156;
  const basePrices = [rawBase, rawBase + 20, rawBase + 50, rawBase + 80];
  const activeBasePrice = basePrices[selectedPkgTab];
  const faqs = SERVICE_FAQS[service.slug] || SERVICE_FAQS["regular-home-cleaning"];

  const heroChips = {
    "regular-home-cleaning": ["Regular Maintenance", "One Time Clean", "Tidy Home"],
    "deep-cleaning": ["Interior Appliances", "Grout Scrubbing", "Behind Furniture"],
    "move-in-cleaning": ["Moving In?", "Fresh Start", "Appliance Detailing"],
    "move-out-cleaning": ["Moving Out?", "Tenant Turnover", "Landlord Standards"],
    "commercial-office-cleaning": ["Offices", "Medical Clinics", "Retail Spaces"],
    "recurring-cleaning": ["Weekly", "Biweekly", "Monthly", "Loyalty Discounts"],
  };
  const chips = (Array.isArray(service.benefits) && service.benefits.length > 0)
    ? service.benefits
    : (heroChips[service.slug] || heroChips["regular-home-cleaning"]);

  const heroIconBoxes = HERO_ICON_BOXES[service.slug] || HERO_ICON_BOXES["regular-home-cleaning"];

  return (
    <div className="relative bg-[#FCFAF7]">

      {/* ===== HERO ===== */}
      <section
        className="relative min-h-[600px] flex items-center py-20 md:py-28 bg-cover bg-center"
        style={{ backgroundImage: `url('${getHeroBg()}')` }}
      >
        <div className="absolute inset-0 bg-white/78" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

            <motion.div
              initial="hidden" animate="visible" variants={staggerContainer}
              className="lg:col-span-7 space-y-7"
            >
              <motion.span variants={fadeInUp}
                className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/10 px-3.5 py-1.5 rounded-full border border-accent-teal/20 inline-block"
              >
                Clearora Professional Cleaning
              </motion.span>

              <motion.h1 variants={fadeInUp}
                className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-primary-navy leading-[1.08]"
              >
                {service.title}
              </motion.h1>

              <motion.p variants={fadeInUp}
                className="text-neutral-gray text-base sm:text-lg leading-relaxed max-w-xl"
              >
                {service.intro}
              </motion.p>

              <motion.div variants={fadeInUp} className="space-y-4 pt-1">
                {heroIconBoxes.map((box, idx) => {
                  const BoxIcon = box.icon;
                  return (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent-teal flex items-center justify-center flex-shrink-0 shadow-md">
                        <BoxIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-primary-navy">{box.title}</h3>
                        <p className="text-neutral-gray text-xs leading-relaxed mt-0.5">{box.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>

              <motion.div variants={fadeInUp}>
                <div className="flex flex-wrap gap-2 mt-4">
                  {chips.map((chip, idx) => (
                    <span key={idx} className="flex items-center space-x-1.5 text-xs font-bold text-neutral-gray bg-white px-3 py-1.5 rounded-lg border border-neutral-gray/15">
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => router.push(`/book-now/form?service=${encodeURIComponent(service.slug)}`)}
                    className="bg-accent-teal hover:bg-primary-navy text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm shadow-md cursor-pointer inline-flex items-center space-x-2"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#pricing"
                    className="bg-white hover:bg-clearora-bg text-primary-navy font-semibold px-5 py-3 rounded-xl border border-neutral-gray/20 transition-colors text-sm cursor-pointer"
                  >
                    View Pricing &amp; Packages
                  </a>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-gray/10 shadow-2xl relative z-20">
                {renderQuoteForm()}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ClientLogoCarousel />

      {/* ===== RECURRING / REGULAR / DEEP PRICING ===== */}
      {(service.pricing_type === "starting_price" || ["regular-home-cleaning", "recurring-cleaning", "deep-cleaning"].includes(service.slug)) && service.pricing_type !== "hourly" && service.pricing_type !== "quote_required" && service.pricing_type !== "custom" ? (
        <section id="pricing" className="py-20 bg-clearora-bg/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-6 max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Pricing Overview</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-navy">Select Your Frequency</h2>
              <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
                Select your bedroom size to compare pricing across all frequency options:
              </p>
              <div className="inline-flex bg-neutral-gray/8 p-1.5 rounded-2xl border border-neutral-gray/10 gap-1">
                {["1 Bedroom", "2 Bedroom", "3 Bedroom", "4 Bedroom"].map((tab, idx) => (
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
                { label: "Biweekly", discount: "10% Off", price: Math.round(activeBasePrice * 0.9), popular: true, desc: "The perfect balance. Regular coverage every 2 weeks with our most popular schedule.", btnColor: "bg-accent-teal" },
                { label: "Monthly", discount: "5% Off", price: Math.round(activeBasePrice * 0.95), popular: false, desc: "Monthly touch-up visit once every 4 weeks. Easy flexible scheduling.", btnColor: "bg-[#7fa3ae]" },
                { label: "One Time", discount: null, price: activeBasePrice, popular: false, desc: "No contracts. Ideal for move preparation, post-renovation, or a one-off deep clean.", btnColor: "bg-[#7fa3ae]" },
              ].map((pkg, idx) => (
                <motion.div key={idx}
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                  className={`bg-white rounded-3xl p-6 border shadow-sm flex flex-col justify-between space-y-5 relative ${pkg.popular ? "border-2 border-accent-teal shadow-md lg:-translate-y-2" : "border-neutral-gray/15"}`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-teal text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      Popular
                    </div>
                  )}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/8 px-2.5 py-1 rounded-full">{pkg.label}</span>
                      {pkg.discount && <span className="text-xs font-bold text-emerald-600">{pkg.discount}</span>}
                    </div>
                    <div>
                      <span className="font-display font-black text-3xl text-primary-navy">£{pkg.price}</span>
                      <span className="text-xs text-neutral-gray ml-1">/ visit</span>
                    </div>
                    <p className="text-xs text-neutral-gray leading-relaxed">{pkg.desc}</p>
                  </div>
                  <button
                    onClick={() => {
                      const bedsStr = (selectedPkgTab + 1) >= 5 ? "5+" : (selectedPkgTab + 1).toString();
                      const freqStr = pkg.label === "One Time" ? "One time" : pkg.label;
                      const searchParams = new URLSearchParams({
                        service: service.slug || "regular-cleaning",
                        bedrooms: bedsStr,
                        frequency: freqStr,
                        price: pkg.price.toString()
                      });
                      router.push(`/book-now/form?${searchParams.toString()}`);
                    }}
                    className={`w-full ${pkg.btnColor} hover:bg-primary-navy text-white font-semibold py-2.5 rounded-xl transition-colors text-xs cursor-pointer`}
                  >
                    Book Now
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        /* ===== HOURLY / CUSTOM / QUOTE-REQUIRED: Direct booking package card ===== */
        <section id="pricing" className="py-20 bg-white border-b border-neutral-gray/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-navy">Our {service.title} Package</h2>
                <p className="text-neutral-gray text-base leading-relaxed">
                  {["move-in-cleaning", "move-out-cleaning"].includes(service.slug)
                    ? `Moving is stressful enough. Our ${service.title.toLowerCase()} package is designed to handle the deepest scrub of your property so you can focus on settling in or handing over the keys.`
                    : service.description || `Our ${service.title.toLowerCase()} package is tailored to deliver thorough, reliable results for your space.`}
                </p>
                <ul className="space-y-3">
                  {(Array.isArray(service.included) && service.included.length > 0
                    ? service.included.slice(0, 5)
                    : [
                        "Deep scrubbing of baseboards, window sills, and outlets",
                        "Complete sanitization of high-touch surfaces and fixtures",
                        "Experienced, background-checked Clearora cleaning team",
                        "Eco-friendly supplies and equipment included",
                        "Available for flexible direct scheduling",
                      ]
                  ).map((t, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm text-neutral-gray">
                      <Check className="w-4 h-4 text-accent-teal flex-shrink-0 mt-0.5 stroke-[3]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 flex justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-[#FCFAF7] rounded-3xl p-8 border-2 border-accent-teal shadow-xl max-w-sm w-full space-y-5"
                >
                  <div className="text-center space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/8 px-3 py-1 rounded-full border border-accent-teal/15">{service.title}</span>
                    <h3 className="font-display font-black text-4xl text-primary-navy mt-2">
                      {service.pricing_type === "hourly" || ["move-in-cleaning", "move-out-cleaning"].includes(service.slug) ? (
                        <>
                          £{Number(service.base_price) > 0 ? Math.round(Number(service.base_price)) : 50}{" "}
                          <span className="text-base font-semibold text-neutral-gray">/ per hour</span>
                        </>
                      ) : Number(service.base_price) > 0 ? (
                        <>
                          £{Math.round(Number(service.base_price))}{" "}
                          <span className="text-base font-semibold text-neutral-gray">
                            {service.pricing_type === "custom" ? "/ custom" : "starting"}
                          </span>
                        </>
                      ) : (
                        "Custom Quote"
                      )}
                    </h3>
                    <p className="text-xs text-neutral-gray">
                      {service.pricing_type === "hourly" || ["move-in-cleaning", "move-out-cleaning"].includes(service.slug)
                        ? "Minimum 2 hours. Our most complete checklist."
                        : "Book directly online or customize your cleaning scope."}
                    </p>
                  </div>
                  <ul className="space-y-3 border-t border-b border-neutral-gray/10 py-5">
                    {(Array.isArray(service.included) && service.included.length > 0
                      ? service.included.slice(0, 3)
                      : [
                          "Eco-friendly cleaning supplies included",
                          "Vetted and insured professionals",
                          "Flexible scheduling & 100% satisfaction guarantee",
                        ]
                    ).map((t, i) => (
                      <li key={i} className="flex items-start space-x-2.5 text-xs text-neutral-gray">
                        <Check className="w-4 h-4 text-accent-teal flex-shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => {
                      const params = new URLSearchParams({ service: service.slug });
                      if (Number(service.base_price) > 0) {
                        params.set("price", String(Math.round(Number(service.base_price))));
                      }
                      router.push(`/book-now/form?${params.toString()}`);
                    }}
                    className="w-full bg-accent-teal hover:bg-primary-navy text-white font-semibold py-3 rounded-xl transition-colors text-sm cursor-pointer"
                  >
                    Book {service.title}
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== COMMERCIAL: "Did You Know?" Animated Statistics ===== */}
      {service.slug === "commercial-office-cleaning" && (
        <section id="commercial-stats" className="py-20 bg-[#FCFAF7] border-t border-b border-neutral-gray/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Office Germ Statistics</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-navy">Did You Know That?</h2>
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
                        <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-primary-navy leading-tight">{sec.title}</h2>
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
                        <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-primary-navy leading-tight">{sec.title}</h2>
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
              <h2 className="font-display font-black text-2xl sm:text-3xl text-primary-navy">
                What&apos;s Included in {service.title}
              </h2>
              <p className="text-neutral-gray text-base leading-relaxed">
                Our certified cleaning technicians follow detailed checklists tailored to this service:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.included.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-neutral-gray">
                    <div className="w-5 h-5 rounded-full bg-accent-teal/15 flex items-center justify-center text-accent-teal flex-shrink-0 mt-0.5">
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
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">FAQ</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-navy">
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
          <div className="flex justify-center space-x-1 text-accent-teal-light">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
          </div>
          <blockquote className="font-display font-medium text-lg sm:text-xl text-primary-navy italic leading-relaxed max-w-2xl mx-auto">
            &ldquo;Exceptional clean schedules! The team was on-time, polite, and left our home looking spotless. The estimate was accurate to the penny!&rdquo;
          </blockquote>
          <div>
            <cite className="font-semibold text-accent-teal not-italic text-sm">Maya Patel</cite>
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
