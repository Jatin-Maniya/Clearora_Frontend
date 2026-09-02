"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Phone, User,
  Menu, X, ChevronDown, ChevronRight, Sparkles, CheckCircle2, Mail, Calendar, Home,
  Star, Plus, Minus, Check
} from "lucide-react";
import MultiStepQuoteModal from "./MultiStepQuoteModal";

// Custom Logo Icon (House + Shine Sweep)
const ClearoraLogoIcon = (props) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={props.className}
  >
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeDasharray="8 12" opacity="0.3" />
    <path
      d="M32 46L50 28L68 46V68C68 70.2 66.2 72 64 72H36C33.8 72 32 70.2 32 68V46Z"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M72 18L74 24L80 26L74 28L72 34L70 28L64 26L70 24L72 18Z"
      fill="currentColor"
    />
    <path
      d="M40 58C45 52 55 52 60 58"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Custom Brand Icons
const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const CITIES = ["London", "Edinburgh", "Bristol", "York", "Manchester"];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [citiesDropdownOpen, setCitiesDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [citiesNavDropdownOpen, setCitiesNavDropdownOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Cities");
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef(null);

  // Launch27 Premium Modal State
  const [modalStep, setModalStep] = useState(1);
  const [modalBedrooms, setModalBedrooms] = useState("3");
  const [modalBathrooms, setModalBathrooms] = useState("2");
  const [modalHalfBathrooms, setModalHalfBathrooms] = useState("Select the number of half bathrooms");
  const [modalFrequency, setModalFrequency] = useState("One time");

  // Modal contact data
  const [modalContact, setModalContact] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "Morning",
    cardNumber: "",
    cardExpiry: "",
    cardCVC: "",
    notes: ""
  });

  const [modalExtras, setModalExtras] = useState([]);
  const [modalOpenAccordions, setModalOpenAccordions] = useState([]);

  const toggleModalAccordion = (key) => {
    if (modalOpenAccordions.includes(key)) {
      setModalOpenAccordions(modalOpenAccordions.filter(k => k !== key));
    } else {
      setModalOpenAccordions([...modalOpenAccordions, key]);
    }
  };

  // Close mobile menu on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (mobileMenuOpen && navRef.current && !navRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  // Quote Modal State
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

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
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Cities",
    service: "Residential Cleaning",
  });

  const [showFirstVisitModal, setShowFirstVisitModal] = useState(false);

  // Lock body scroll when quote modal or first visit city selector is open
  useEffect(() => {
    if (quoteModalOpen || showFirstVisitModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [quoteModalOpen, showFirstVisitModal]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Determine city selection modal visibility based on first-visit vs refresh on subpages
    if (typeof window !== "undefined") {
      const savedCity = localStorage.getItem("clearora_city");
      if (savedCity) {
        setSelectedCity(savedCity);
        setQuoteForm(prev => ({ ...prev, city: savedCity }));
        if (pathname === "/") {
          setShowFirstVisitModal(true);
        } else {
          setShowFirstVisitModal(false);
        }
      } else {
        setSelectedCity("Cities");
        setQuoteForm(prev => ({ ...prev, city: "Cities" }));
        // First visit to the site: always show popup
        setShowFirstVisitModal(true);
      }
    }

    // Sync state when changed externally (e.g. from Home page pills)
    const handleExternalCityChange = (e) => {
      setSelectedCity(e.detail);
      setQuoteForm(prev => ({ ...prev, city: e.detail }));
    };

    const handleOpenQuoteModal = () => {
      setQuoteModalOpen(true);
    };

    window.addEventListener("clearora_city_changed", handleExternalCityChange);
    window.addEventListener("clearora_open_quote_modal", handleOpenQuoteModal);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("clearora_city_changed", handleExternalCityChange);
      window.removeEventListener("clearora_open_quote_modal", handleOpenQuoteModal);
    };
  }, []);

  const handleCitySelect = (city) => {
    localStorage.setItem("clearora_city", city);
    setSelectedCity(city);
    setQuoteForm(prev => ({ ...prev, city }));
    setShowFirstVisitModal(false);

    // Dispatch event to sync home page selector
    window.dispatchEvent(new CustomEvent("clearora_city_changed", { detail: city }));

    // Redirect to the city specific home page e.g. /london
    router.push(`/${city.toLowerCase()}`);
  };

  const handleCloseFirstVisitModal = () => {
    localStorage.setItem("clearora_city", "Cities");
    setSelectedCity("Cities");
    setQuoteForm(prev => ({ ...prev, city: "Cities" }));
    setShowFirstVisitModal(false);

    // Dispatch event to sync home page selector
    window.dispatchEvent(new CustomEvent("clearora_city_changed", { detail: "Cities" }));
  };

  // Close dropdowns and trigger city selector on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setCitiesDropdownOpen(false);
    setCitiesNavDropdownOpen(false);
    if (pathname === "/") {
      setShowFirstVisitModal(true);
    }
  }, [pathname]);

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setQuoteModalOpen(false);
      // Reset form
      setQuoteForm({
        name: "",
        email: "",
        phone: "",
        city: "London",
        service: "Residential Cleaning",
      });
    }, 2500);
  };

  if (pathname === "/login") return null;

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-primary-navy text-clearora-bg text-[11px] sm:text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-neutral-gray/20 block w-full">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left: Socials */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 text-neutral-gray/70">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-teal-light transition-colors">
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-teal-light transition-colors">
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-teal-light transition-colors">
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-teal-light transition-colors">
                <TwitterIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Cities & Login */}
          <div className="flex items-center space-x-6 relative">
            <div
              className="relative py-1.5"
              onMouseEnter={() => setCitiesDropdownOpen(true)}
              onMouseLeave={() => setCitiesDropdownOpen(false)}
            >
              <button
                className="flex items-center space-x-1.5 hover:text-accent-teal-light transition-colors focus:outline-none cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-accent-teal" />
                <span>{selectedCity === "British" || !selectedCity ? "Cities" : selectedCity}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              <AnimatePresence>
                {citiesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 mt-1 w-40 bg-primary-navy border border-neutral-gray/30 rounded-md shadow-xl z-50 overflow-hidden"
                  >
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          handleCitySelect(city);
                          setCitiesDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-neutral-gray/20 hover:text-accent-teal-light transition-colors text-xs cursor-pointer text-clearora-bg"
                      >
                        {city}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-3 w-px bg-neutral-gray/30"></div>

            <Link href="/login" className="flex items-center space-x-1.5 hover:text-accent-teal-light transition-colors">
              <User className="w-3.5 h-3.5 text-accent-teal" />
              <span>Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header ref={navRef} className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled
          ? "bg-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] backdrop-blur-xl border-b border-white/50"
          : "bg-[#FCFAF7]/80 backdrop-blur-md border-b border-transparent"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="w-12 h-12 overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
                  <img src="/logo001.png" alt="Clearora Logo" className="w-full h-full object-contain" />
                </div>
                <div className="h-8 flex items-center group-hover:opacity-80 transition-opacity">
                  <img src="/logo002.png" alt="Clearora" className="h-full w-auto object-contain" />
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex space-x-4 xl:space-x-8 items-center whitespace-nowrap">
              <Link
                href="/"
                className={`font-medium text-sm transition-colors cursor-pointer relative py-1.5 group ${pathname === "/" ? "text-accent-teal" : "text-primary-navy hover:text-accent-teal"
                  }`}
              >
                <span>Home</span>
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-accent-teal transition-transform duration-300 origin-left ${pathname === "/" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`} />
              </Link>

              <Link
                href="/about"
                className={`font-medium text-sm transition-colors cursor-pointer relative py-1.5 group ${pathname === "/about" ? "text-accent-teal" : "text-primary-navy hover:text-accent-teal"
                  }`}
              >
                <span>About</span>
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-accent-teal transition-transform duration-300 origin-left ${pathname === "/about" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`} />
              </Link>


              {/* Services Dropdown */}
              {(() => {
                const isServicePage = pathname.startsWith("/services");
                return (
                  <div
                    className="relative py-1.5 group"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                      className="flex items-center space-x-1 font-medium text-sm text-primary-navy hover:text-accent-teal transition-colors focus:outline-none cursor-pointer"
                    >
                      <span>Services</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-teal transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />

                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute left-0 mt-2.5 w-64 bg-white border border-neutral-gray/10 rounded-lg shadow-xl py-0 overflow-hidden z-50"
                        >
                          <Link href="/services/residential-cleaning" className={`block px-4 py-2 hover:bg-clearora-bg text-sm transition-colors cursor-pointer ${pathname === "/services/residential-cleaning" ? "text-accent-teal bg-clearora-bg font-bold" : "text-primary-navy hover:text-accent-teal"
                            }`}>
                            Residential Cleaning
                          </Link>
                          <Link href="/services/deep-cleaning" className={`block px-4 py-2 hover:bg-clearora-bg text-sm transition-colors cursor-pointer ${pathname === "/services/deep-cleaning" ? "text-accent-teal bg-clearora-bg font-bold" : "text-primary-navy hover:text-accent-teal"
                            }`}>
                            Deep Cleaning
                          </Link>
                          <Link href="/services/move-in-move-out-cleaning" className={`block px-4 py-2 hover:bg-clearora-bg text-sm transition-colors cursor-pointer ${pathname === "/services/move-in-move-out-cleaning" ? "text-accent-teal bg-clearora-bg font-bold" : "text-primary-navy hover:text-accent-teal"
                            }`}>
                            Move-In / Move-Out Cleaning
                          </Link>
                          <Link href="/services/carpet-cleaning" className={`block px-4 py-2 hover:bg-clearora-bg text-sm transition-colors cursor-pointer ${pathname === "/services/carpet-cleaning" ? "text-accent-teal bg-clearora-bg font-bold" : "text-primary-navy hover:text-accent-teal"
                            }`}>
                            Carpet Cleaning
                          </Link>
                          <Link href="/services/airbnb-cleaning" className={`block px-4 py-2 hover:bg-clearora-bg text-sm transition-colors cursor-pointer ${pathname === "/services/airbnb-cleaning" ? "text-accent-teal bg-clearora-bg font-bold" : "text-primary-navy hover:text-accent-teal"
                            }`}>
                            Airbnb Cleaning
                          </Link>
                          <Link href="/services/commercial-cleaning" className={`block px-4 py-2 hover:bg-clearora-bg text-sm transition-colors cursor-pointer ${pathname === "/services/commercial-cleaning" ? "text-accent-teal bg-clearora-bg font-bold" : "text-primary-navy hover:text-accent-teal"
                            }`}>
                            Commercial Cleaning
                          </Link>
                          <Link href="/services/homemaking-services" className={`block px-4 py-2 hover:bg-clearora-bg text-sm transition-colors cursor-pointer ${pathname === "/services/homemaking-services" ? "text-accent-teal bg-clearora-bg font-bold" : "text-primary-navy hover:text-accent-teal"
                            }`}>
                            Homemaking Services
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })()}

              <Link href="/pricing" className="font-medium text-sm text-primary-navy hover:text-accent-teal transition-colors relative py-1.5 group">
                <span>Pricing</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-teal transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>

              <Link href="/how-it-works" className="font-medium text-sm text-primary-navy hover:text-accent-teal transition-colors relative py-1.5 group">
                <span>How It Works</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-teal transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>

              <Link href="/#reviews" className="font-medium text-sm text-primary-navy hover:text-accent-teal transition-colors relative py-1.5 group">
                <span>Reviews</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-teal transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>

              <Link href="/faq" className="font-medium text-sm text-primary-navy hover:text-accent-teal transition-colors relative py-1.5 group">
                <span>FAQ</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-teal transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>

              <Link href="/contact" className="font-medium text-sm text-primary-navy hover:text-accent-teal transition-colors relative py-1.5 group">
                <span>Contact</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-teal transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>
            </nav>

            {/* Right: Request Quote CTA */}
            <div className="hidden lg:flex items-center">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 10px 20px -5px rgba(13, 148, 136, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setQuoteModalOpen(true)}
                className="bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold text-sm px-6 xl:px-7 py-3.5 rounded-full transition-all shadow-premium cursor-pointer whitespace-nowrap"
              >
                Get a Free Quote
              </motion.button>
            </div>

            {/* Mobile menu button & CTAs */}
            <div className="flex items-center lg:hidden space-x-1.5 sm:space-x-3">
              <button
                onClick={() => setQuoteModalOpen(true)}
                className="bg-accent-teal hover:bg-accent-teal-light text-white font-bold text-[10px] sm:text-xs px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-md transition-colors cursor-pointer shadow-premium"
              >
                Get a Free Quote
              </button>

              {/* Toggle Box */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`w-9 h-9 flex items-center justify-center rounded-md border transition-colors cursor-pointer focus:outline-none ${mobileMenuOpen
                    ? "bg-accent-teal border-accent-teal text-white"
                    : "bg-white border-neutral-gray/20 text-primary-navy hover:bg-neutral-gray/5"
                  }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu slideout */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="lg:hidden bg-white border-b border-neutral-gray/10 overflow-hidden shadow-xl"
            >
              <div className="flex flex-col">
                {/* 1. Home - highlighted with solid red (terracotta) bg, white text */}
                <Link
                  href="/"
                  className={`px-6 py-4 font-bold text-sm tracking-wide transition-all ${pathname === "/"
                      ? "bg-accent-teal text-white"
                      : "text-primary-navy hover:bg-neutral-gray/5"
                    }`}
                >
                  Home
                </Link>

                {/* 2. About */}
                <Link
                  href="/about"
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${pathname === "/about" ? "text-accent-teal bg-neutral-gray/5" : "text-primary-navy hover:bg-neutral-gray/5"
                    }`}
                >
                  About
                </Link>

                {/* 3. Services (collapsible sublist) */}
                {(() => {
                  const isServicePage = pathname.startsWith("/services");
                  return (
                    <div className="border-t border-neutral-gray/5">
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="w-full flex items-center px-6 py-4 font-bold text-sm text-primary-navy hover:bg-neutral-gray/5 focus:outline-none cursor-pointer space-x-1.5"
                      >
                        <span>Services</span>
                        <ChevronDown className={`w-3.5 h-3.5 transform transition-transform duration-300 ${mobileServicesOpen ? "rotate-180 text-accent-teal" : "text-neutral-gray"}`} />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="bg-[#FCFAF7] border-l-4 border-accent-teal/40 overflow-hidden pl-6"
                          >
                            <Link href="/services" className="block px-4 py-3 text-xs font-bold uppercase tracking-wider text-neutral-gray hover:text-accent-teal">
                              Services Hub
                            </Link>
                            <Link href="/services/residential-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${pathname === "/services/residential-cleaning" ? "text-accent-teal bg-accent-teal/5 font-bold" : "text-primary-navy hover:text-accent-teal"
                              }`}>
                              Residential Cleaning
                            </Link>
                            <Link href="/services/deep-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${pathname === "/services/deep-cleaning" ? "text-accent-teal bg-accent-teal/5 font-bold" : "text-primary-navy hover:text-accent-teal"
                              }`}>
                              Deep Cleaning
                            </Link>
                            <Link href="/services/move-in-move-out-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${pathname === "/services/move-in-move-out-cleaning" ? "text-accent-teal bg-accent-teal/5 font-bold" : "text-primary-navy hover:text-accent-teal"
                              }`}>
                              Move-In / Move-Out Cleaning
                            </Link>
                            <Link href="/services/carpet-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${pathname === "/services/carpet-cleaning" ? "text-accent-teal bg-accent-teal/5 font-bold" : "text-primary-navy hover:text-accent-teal"
                              }`}>
                              Carpet Cleaning
                            </Link>
                            <Link href="/services/airbnb-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${pathname === "/services/airbnb-cleaning" ? "text-accent-teal bg-accent-teal/5 font-bold" : "text-primary-navy hover:text-accent-teal"
                              }`}>
                              Airbnb Cleaning
                            </Link>
                            <Link href="/services/commercial-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${pathname === "/services/commercial-cleaning" ? "text-accent-teal bg-accent-teal/5 font-bold" : "text-primary-navy hover:text-accent-teal"
                              }`}>
                              Commercial Cleaning
                            </Link>
                            <Link href="/services/homemaking-services" className={`block px-4 py-2.5 text-sm transition-colors ${pathname === "/services/homemaking-services" ? "text-accent-teal bg-accent-teal/5 font-bold" : "text-primary-navy hover:text-accent-teal"
                              }`}>
                              Homemaking Services
                            </Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })()}

                {/* 4. Pricing */}
                <Link
                  href="/pricing"
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${pathname === "/pricing" ? "text-accent-teal bg-neutral-gray/5" : "text-primary-navy hover:bg-neutral-gray/5"
                    }`}
                >
                  Pricing
                </Link>

                {/* 5. How It Works */}
                <Link
                  href="/how-it-works"
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${pathname === "/how-it-works" ? "text-accent-teal bg-neutral-gray/5" : "text-primary-navy hover:bg-neutral-gray/5"
                    }`}
                >
                  How It Works
                </Link>

                {/* 6. Reviews */}
                <Link
                  href="/#reviews"
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${pathname === "/#reviews" ? "text-accent-teal bg-neutral-gray/5" : "text-primary-navy hover:bg-neutral-gray/5"
                    }`}
                >
                  Reviews
                </Link>

                {/* 7. FAQ */}
                <Link
                  href="/faq"
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${pathname === "/faq" ? "text-accent-teal bg-neutral-gray/5" : "text-primary-navy hover:bg-neutral-gray/5"
                    }`}
                >
                  FAQ
                </Link>

                {/* 8. Contact */}
                <Link
                  href="/contact"
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${pathname === "/contact" ? "text-accent-teal bg-neutral-gray/5" : "text-primary-navy hover:bg-neutral-gray/5"
                    }`}
                >
                  Contact
                </Link>

                {/* Active Region & Quick Actions (At the very bottom of drawer) */}
                <div className="p-6 bg-neutral-gray/5 border-t border-neutral-gray/10 flex flex-col space-y-4">
                  <div className="flex justify-between items-center text-xs text-neutral-gray">
                    <span>Selected Region:</span>
                    <span className="font-semibold text-primary-navy">{selectedCity}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MultiStepQuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />

      {/* First Visit Force City Selection Modal */}
      <AnimatePresence>
        {showFirstVisitModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseFirstVisitModal}
              className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            ></motion.div>

            <div
              className="flex items-center justify-center min-h-screen p-4 relative z-10"
              onClick={handleCloseFirstVisitModal}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: "spring", duration: 0.5 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-clearora-bg max-w-md w-full rounded-3xl shadow-2xl p-8 border border-accent-teal/20 text-center relative"
              >
                {/* Close modal X button */}
                <button
                  onClick={handleCloseFirstVisitModal}
                  className="absolute top-4 right-4 text-neutral-gray hover:text-accent-teal transition-colors p-1.5 rounded-full hover:bg-neutral-gray/10 cursor-pointer"
                  aria-label="Close location popup"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-accent-teal to-accent-teal-light flex items-center justify-center shadow-lg shadow-accent-teal/20 mx-auto mb-6">
                  <MapPin className="w-8 h-8 text-white" />
                </div>

                <h3 className="font-display font-bold text-2xl text-primary-navy mb-2">
                  Select Your City
                </h3>

                <p className="text-neutral-gray text-sm mb-6 leading-relaxed">
                  To check cleaning schedules, custom rates, and local cleaner availability in your area, please choose your city.
                </p>

                <div className="space-y-3">
                  {CITIES.map((city) => (
                    <motion.button
                      key={city}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCitySelect(city)}
                      className="w-full bg-white hover:bg-accent-teal/5 border border-neutral-gray/10 hover:border-accent-teal/40 text-primary-navy hover:text-accent-teal font-semibold py-3.5 px-6 rounded-2xl transition-all shadow-sm flex items-center justify-between cursor-pointer group"
                    >
                      <span className="text-sm tracking-wide">{city}</span>
                      <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
