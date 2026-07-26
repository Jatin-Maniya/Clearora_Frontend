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

// Custom Logo Icon (House + Shine Sweep)
const MoporaLogoIcon = (props) => (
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
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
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
    { name: "James P.", text: "I had Mohsen clean my home yesterday to get it move in ready and he was amazing! He was punctual, paid attention to every detail, and left the place smelling fresh. Extremely satisfied with Mopora!", time: "21h ago" },
    { name: "Charlotte W.", text: "Carlo was super friendly, did a thorough job cleaning our unit and was super fast! Would absolutely hire him again for our regular cleaning schedules. Outstanding work!", time: "a day ago" },
    { name: "Oliver H.", text: "Mopora did an excellent job cleaning our home. The team was professional, thorough, and very respectful of our space. They made sure all high-traffic areas were fully sanitized. Will definitely use them again.", time: "2 days ago" },
    { name: "Emily B.", text: "The booking process was so simple and they accommodated my last-minute request. The cleaner arrived right on time and did an incredible job. Very impressive work.", time: "3 days ago" },
    { name: "William T.", text: "Mopora is the best maid service I've used. I signed up for their bi-weekly package and it's been a game-changer. Consistent quality and great customer service.", time: "4 days ago" },
    { name: "Harry J.", text: "Highly professional team. They cleaned inside my oven, fridge, and cabinets as part of the move-out package. Got my full security deposit back! Thank you!", time: "5 days ago" },
    { name: "Sophie M.", text: "Great attention to detail. Our carpets look brand new after their steam extraction. Prompt, friendly, and very reasonably priced.", time: "6 days ago" },
    { name: "George D.", text: "Friendly staff and excellent service. My home looks and smells amazing. I appreciate the eco-friendly products they used, safe for my toddler and dogs.", time: "a week ago" },
    { name: "Amelia C.", text: "Reliable, thorough, and efficient. I have tried several local cleaning services but Mopora stands out for their professionalism and customer support.", time: "1 week ago" },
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
      const savedCity = localStorage.getItem("mopora_city");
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

    window.addEventListener("mopora_city_changed", handleExternalCityChange);
    window.addEventListener("mopora_open_quote_modal", handleOpenQuoteModal);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mopora_city_changed", handleExternalCityChange);
      window.removeEventListener("mopora_open_quote_modal", handleOpenQuoteModal);
    };
  }, []);

  const handleCitySelect = (city) => {
    localStorage.setItem("mopora_city", city);
    setSelectedCity(city);
    setQuoteForm(prev => ({ ...prev, city }));
    setShowFirstVisitModal(false);
    
    // Dispatch event to sync home page selector
    window.dispatchEvent(new CustomEvent("mopora_city_changed", { detail: city }));

    // Redirect to the city specific home page e.g. /london
    router.push(`/${city.toLowerCase()}`);
  };

  const handleCloseFirstVisitModal = () => {
    localStorage.setItem("mopora_city", "Cities");
    setSelectedCity("Cities");
    setQuoteForm(prev => ({ ...prev, city: "Cities" }));
    setShowFirstVisitModal(false);
    
    // Dispatch event to sync home page selector
    window.dispatchEvent(new CustomEvent("mopora_city_changed", { detail: "Cities" }));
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
      <div className="bg-primary-charcoal text-mopora-cream text-[11px] sm:text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-neutral-gray/20 block w-full">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left: Socials */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 text-neutral-gray/70">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-amber transition-colors">
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-amber transition-colors">
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-amber transition-colors">
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-amber transition-colors">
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
                className="flex items-center space-x-1.5 hover:text-accent-amber transition-colors focus:outline-none cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-accent-terracotta" />
                <span>{selectedCity === "British" || !selectedCity ? "Cities" : selectedCity}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              
              <AnimatePresence>
                {citiesDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 mt-1 w-40 bg-primary-charcoal border border-neutral-gray/30 rounded-md shadow-xl z-50 overflow-hidden"
                  >
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          handleCitySelect(city);
                          setCitiesDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-neutral-gray/20 hover:text-accent-amber transition-colors text-xs cursor-pointer text-mopora-cream"
                      >
                        {city}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-3 w-px bg-neutral-gray/30"></div>

            <Link href="/login" className="flex items-center space-x-1.5 hover:text-accent-amber transition-colors">
              <User className="w-3.5 h-3.5 text-accent-terracotta" />
              <span>Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header ref={navRef} className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled 
          ? "bg-mopora-cream/90 shadow-md backdrop-blur-md border-b border-accent-terracotta/10" 
          : "bg-mopora-cream border-b border-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center space-x-2 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-terracotta to-accent-amber flex items-center justify-center shadow-md shadow-accent-terracotta/20 group-hover:scale-105 transition-transform p-1.5">
                  <MoporaLogoIcon className="w-full h-full text-white" />
                </div>
                <span className="font-display font-bold text-2xl tracking-tight text-primary-charcoal group-hover:text-accent-terracotta transition-colors">
                  Mopora
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex space-x-8 items-center">
              <Link 
                href="/" 
                className={`font-medium text-sm transition-colors cursor-pointer relative py-1.5 group ${
                  pathname === "/" ? "text-accent-terracotta" : "text-primary-charcoal hover:text-accent-terracotta"
                }`}
              >
                <span>Home</span>
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left ${
                  pathname === "/" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`} />
              </Link>
              
              <Link 
                href="/about" 
                className={`font-medium text-sm transition-colors cursor-pointer relative py-1.5 group ${
                  pathname === "/about" ? "text-accent-terracotta" : "text-primary-charcoal hover:text-accent-terracotta"
                }`}
              >
                <span>About</span>
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left ${
                  pathname === "/about" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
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
                      className="flex items-center space-x-1 font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors focus:outline-none cursor-pointer"
                    >
                      <span>Services</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
                    
                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute left-0 mt-2.5 w-64 bg-white border border-neutral-gray/10 rounded-lg shadow-xl py-0 overflow-hidden z-50"
                        >
                          <Link href="/services/residential-cleaning" className={`block px-4 py-2 hover:bg-mopora-cream text-sm transition-colors cursor-pointer ${
                            pathname === "/services/residential-cleaning" ? "text-accent-terracotta bg-mopora-cream font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                          }`}>
                            Residential Cleaning
                          </Link>
                          <Link href="/services/deep-cleaning" className={`block px-4 py-2 hover:bg-mopora-cream text-sm transition-colors cursor-pointer ${
                            pathname === "/services/deep-cleaning" ? "text-accent-terracotta bg-mopora-cream font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                          }`}>
                            Deep Cleaning
                          </Link>
                          <Link href="/services/move-in-move-out-cleaning" className={`block px-4 py-2 hover:bg-mopora-cream text-sm transition-colors cursor-pointer ${
                            pathname === "/services/move-in-move-out-cleaning" ? "text-accent-terracotta bg-mopora-cream font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                          }`}>
                            Move-In / Move-Out Cleaning
                          </Link>
                          <Link href="/services/carpet-cleaning" className={`block px-4 py-2 hover:bg-mopora-cream text-sm transition-colors cursor-pointer ${
                            pathname === "/services/carpet-cleaning" ? "text-accent-terracotta bg-mopora-cream font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                          }`}>
                            Carpet Cleaning
                          </Link>
                          <Link href="/services/airbnb-cleaning" className={`block px-4 py-2 hover:bg-mopora-cream text-sm transition-colors cursor-pointer ${
                            pathname === "/services/airbnb-cleaning" ? "text-accent-terracotta bg-mopora-cream font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                          }`}>
                            Airbnb Cleaning
                          </Link>
                          <Link href="/services/commercial-cleaning" className={`block px-4 py-2 hover:bg-mopora-cream text-sm transition-colors cursor-pointer ${
                            pathname === "/services/commercial-cleaning" ? "text-accent-terracotta bg-mopora-cream font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                          }`}>
                            Commercial Cleaning
                          </Link>
                          <Link href="/services/homemaking-services" className={`block px-4 py-2 hover:bg-mopora-cream text-sm transition-colors cursor-pointer ${
                            pathname === "/services/homemaking-services" ? "text-accent-terracotta bg-mopora-cream font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                          }`}>
                            Homemaking Services
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })()}

              <Link href="/faq" className="font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors cursor-pointer relative py-1.5 group">
                <span>FAQ</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>
              
              <Link href="/blog" className="font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors relative py-1.5 group">
                <span>Blog</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>

              <Link href="/careers" className="font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors relative py-1.5 group">
                <span>Careers</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>

              <Link href="/contact" className="font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors relative py-1.5 group">
                <span>Contact</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>
            </nav>

            {/* Right: Phone icon & Request Quote CTA */}
            <div className="hidden lg:flex items-center space-x-6">
              <a 
                href="tel:+18005550199" 
                className="flex items-center space-x-2.5 text-primary-charcoal hover:text-accent-terracotta transition-colors font-semibold text-sm group"
                aria-label="Call Mopora"
              >
                <div className="w-11 h-11 rounded-full border border-neutral-gray/20 flex items-center justify-center bg-white shadow-sm group-hover:border-accent-terracotta/40 transition-all">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <span>+1 (800) 555-0199</span>
              </a>
              <motion.button 
                whileHover={{ scale: 1.04, boxShadow: "0 10px 20px -5px rgba(217, 119, 87, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setQuoteModalOpen(true)}
                className="bg-gradient-to-r from-accent-terracotta to-accent-amber text-white font-semibold text-sm px-6 py-3 rounded-full transition-all shadow-md shadow-accent-terracotta/10 cursor-pointer"
              >
                Request Quote
              </motion.button>
            </div>

            {/* Mobile menu button & CTAs */}
            <div className="flex items-center lg:hidden space-x-1.5 sm:space-x-3">
              {/* Request a Quote Button */}
              <button 
                onClick={() => setQuoteModalOpen(true)}
                className="bg-accent-terracotta hover:bg-accent-amber text-white font-bold text-[10px] sm:text-xs px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-md transition-colors cursor-pointer"
              >
                Request a Quote
              </button>

              {/* Phone pill */}
              <a 
                href="tel:+18005550199" 
                className="flex items-center space-x-1 bg-accent-terracotta/5 hover:bg-accent-terracotta/15 text-accent-terracotta font-bold text-[10px] sm:text-xs px-2.5 py-2 sm:px-3 sm:py-2.5 rounded-md border border-accent-terracotta/10 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 fill-current" />
                <span className="hidden xs:inline">+1 (800) 555-0199</span>
                <span className="xs:hidden">Call</span>
              </a>

              {/* Toggle Box */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`w-9 h-9 flex items-center justify-center rounded-md border transition-colors cursor-pointer focus:outline-none ${
                  mobileMenuOpen 
                    ? "bg-accent-terracotta border-accent-terracotta text-white" 
                    : "bg-white border-neutral-gray/20 text-primary-charcoal hover:bg-neutral-gray/5"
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
                  className={`px-6 py-4 font-bold text-sm tracking-wide transition-all ${
                    pathname === "/" 
                      ? "bg-accent-terracotta text-white" 
                      : "text-primary-charcoal hover:bg-neutral-gray/5"
                  }`}
                >
                  Home
                </Link>

                {/* 2. About */}
                <Link 
                  href="/about" 
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${
                    pathname === "/about" ? "text-accent-terracotta bg-neutral-gray/5" : "text-primary-charcoal hover:bg-neutral-gray/5"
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
                        className="w-full flex items-center px-6 py-4 font-bold text-sm text-primary-charcoal hover:bg-neutral-gray/5 focus:outline-none cursor-pointer space-x-1.5"
                      >
                        <span>Services</span>
                        <ChevronDown className={`w-3.5 h-3.5 transform transition-transform duration-300 ${mobileServicesOpen ? "rotate-180 text-accent-terracotta" : "text-neutral-gray"}`} />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="bg-[#FCFAF7] border-l-4 border-accent-terracotta/40 overflow-hidden pl-6"
                          >
                            <Link href="/services" className="block px-4 py-3 text-xs font-bold uppercase tracking-wider text-neutral-gray hover:text-accent-terracotta">
                              Services Hub
                            </Link>
                            <Link href="/services/residential-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === "/services/residential-cleaning" ? "text-accent-terracotta bg-accent-terracotta/5 font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                            }`}>
                              Residential Cleaning
                            </Link>
                            <Link href="/services/deep-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === "/services/deep-cleaning" ? "text-accent-terracotta bg-accent-terracotta/5 font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                            }`}>
                              Deep Cleaning
                            </Link>
                            <Link href="/services/move-in-move-out-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === "/services/move-in-move-out-cleaning" ? "text-accent-terracotta bg-accent-terracotta/5 font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                            }`}>
                              Move-In / Move-Out Cleaning
                            </Link>
                            <Link href="/services/carpet-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === "/services/carpet-cleaning" ? "text-accent-terracotta bg-accent-terracotta/5 font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                            }`}>
                              Carpet Cleaning
                            </Link>
                            <Link href="/services/airbnb-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === "/services/airbnb-cleaning" ? "text-accent-terracotta bg-accent-terracotta/5 font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                            }`}>
                              Airbnb Cleaning
                            </Link>
                            <Link href="/services/commercial-cleaning" className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === "/services/commercial-cleaning" ? "text-accent-terracotta bg-accent-terracotta/5 font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                            }`}>
                              Commercial Cleaning
                            </Link>
                            <Link href="/services/homemaking-services" className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === "/services/homemaking-services" ? "text-accent-terracotta bg-accent-terracotta/5 font-bold" : "text-primary-charcoal hover:text-accent-terracotta"
                            }`}>
                              Homemaking Services
                            </Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })()}

                {/* 4. FAQ */}
                <Link 
                  href="/faq" 
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${
                    pathname === "/faq" ? "text-accent-terracotta bg-neutral-gray/5" : "text-primary-charcoal hover:bg-neutral-gray/5"
                  }`}
                >
                  FAQ
                </Link>

                {/* 5. Blog */}
                <Link 
                  href="/blog" 
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${
                    pathname === "/blog" ? "text-accent-terracotta bg-neutral-gray/5" : "text-primary-charcoal hover:bg-neutral-gray/5"
                  }`}
                >
                  Blog
                </Link>

                {/* 6. Careers */}
                <Link 
                  href="/careers" 
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${
                    pathname === "/careers" ? "text-accent-terracotta bg-neutral-gray/5" : "text-primary-charcoal hover:bg-neutral-gray/5"
                  }`}
                >
                  Careers
                </Link>

                {/* 7. Contact */}
                <Link 
                  href="/contact" 
                  className={`px-6 py-4 font-bold text-sm border-t border-neutral-gray/5 transition-all ${
                    pathname === "/contact" ? "text-accent-terracotta bg-neutral-gray/5" : "text-primary-charcoal hover:bg-neutral-gray/5"
                  }`}
                >
                  Contact
                </Link>

                {/* Active Region & Quick Actions (At the very bottom of drawer) */}
                <div className="p-6 bg-neutral-gray/5 border-t border-neutral-gray/10 flex flex-col space-y-4">
                  <div className="flex justify-between items-center text-xs text-neutral-gray">
                    <span>Selected Region:</span>
                    <span className="font-semibold text-primary-charcoal">{selectedCity}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Redesigned Quote / Booking Modal (Launch27 style) */}
      <AnimatePresence>
        {quoteModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuoteModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Dialog */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", duration: 0.45 }}
              className="relative bg-white max-w-6xl w-full rounded-[24px] shadow-2xl z-10 border border-neutral-gray/10 overflow-hidden"
            >
              {/* Close Button */}
              <button 
                onClick={() => setQuoteModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 text-neutral-gray hover:text-primary-charcoal hover:bg-neutral-gray/10 rounded-full transition-colors focus:outline-none z-20 cursor-pointer bg-white/80 backdrop-blur-sm border-0"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Single scroll wrapper — both columns scroll together */}
              <div
                className="flex flex-col md:flex-row max-h-[88vh] overflow-y-auto"
                style={{ background: 'linear-gradient(to right, #FCFAF7 58%, #ffffff 58%)' }}
              >

              {/* LEFT COLUMN: WIZARD FORM */}
              <div className="bg-[#FCFAF7] p-6 sm:p-10 pb-16 flex flex-col w-full md:w-[58%] md:min-h-full">
                  
                  {/* Step Indicators */}
                  <div className="flex items-center space-x-2 sm:space-x-4 mb-8 pb-6 border-b border-neutral-gray/10">
                    {[
                      { num: 1, label: "SERVICE" },
                      { num: 2, label: "DATE AND EXTRAS" },
                      { num: 3, label: "PAYMENT" }
                    ].map(s => (
                      <div key={s.num} className="flex items-center space-x-1.5 sm:space-x-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                          s.num === 1 
                            ? "bg-accent-terracotta text-white" 
                            : "bg-white border border-neutral-gray/20 text-neutral-gray"
                        }`}>
                          {s.num}
                        </div>
                        <span className={`text-[10px] font-bold tracking-wider ${
                          s.num === 1 ? "text-accent-terracotta" : "text-neutral-gray"
                        }`}>
                          {s.label}
                        </span>
                        {s.num < 3 && <div className="w-6 sm:w-10 h-px bg-neutral-gray/20"></div>}
                      </div>
                    ))}
                  </div>

                  {/* Wizard Step Content */}
                  <div className="flex-1 space-y-6">
                    {quoteSubmitted ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12 flex flex-col items-center justify-center h-full"
                      >
                        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                          <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-bounce" />
                        </div>
                        <h3 className="font-display font-bold text-2xl text-primary-charcoal mb-2">Quote Request Received!</h3>
                        <p className="text-neutral-gray text-sm max-w-sm">
                          Thank you! One of our coordinators will reach out via email or phone shortly with your customized estimate.
                        </p>
                      </motion.div>
                    ) : (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!modalContact.email || !modalContact.phone || selectedCity === "Cities") {
                            alert("Please fill in your Email, Phone and select a City.");
                            return;
                          }
                          setQuoteSubmitted(true);
                          setTimeout(() => {
                            setQuoteSubmitted(false);
                            setQuoteModalOpen(false);
                          }, 3000);
                        }} 
                        className="space-y-6 text-left"
                      >
                        <div>
                          <h3 className="font-display font-black text-2xl text-primary-charcoal mb-4">
                            Step 1: How many bedroom and bathrooms do you have?
                          </h3>
                          
                          <div className="space-y-4">
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">BEDROOMS:</label>
                              <div className="relative">
                                <select 
                                  value={modalBedrooms}
                                  onChange={(e) => setModalBedrooms(e.target.value)}
                                  className="w-full bg-white border border-neutral-gray/25 rounded-full px-5 py-3 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta transition-colors cursor-pointer appearance-none shadow-sm font-semibold"
                                >
                                  {["1", "2", "3", "4", "5+"].map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                                <ChevronDown className="w-4 h-4 text-primary-charcoal absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">BATHROOMS:</label>
                              <div className="relative">
                                <select 
                                  value={modalBathrooms}
                                  onChange={(e) => setModalBathrooms(e.target.value)}
                                  className="w-full bg-white border border-neutral-gray/25 rounded-full px-5 py-3 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta transition-colors cursor-pointer appearance-none shadow-sm font-semibold"
                                >
                                  {["1", "2", "3", "4+"].map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                                <ChevronDown className="w-4 h-4 text-primary-charcoal absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">HALF BATHROOMS:</label>
                              <div className="relative">
                                <select 
                                  value={modalHalfBathrooms}
                                  onChange={(e) => setModalHalfBathrooms(e.target.value)}
                                  className="w-full bg-white border border-neutral-gray/25 rounded-full px-5 py-3 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta transition-colors cursor-pointer appearance-none shadow-sm font-semibold"
                                >
                                  <option>Select the number of half bathrooms</option>
                                  {["0", "1", "2", "3+"].map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                                <ChevronDown className="w-4 h-4 text-primary-charcoal absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold uppercase text-neutral-gray tracking-wider mb-2">FREQUENCY:</label>
                              <div className="grid grid-cols-2 sm:grid-cols-4 border border-accent-terracotta/20 rounded-xl overflow-hidden shadow-sm">
                                {[
                                  { id: "One time", label: "One time" },
                                  { id: "Monthly", label: "Monthly - 5% off" },
                                  { id: "Biweekly", label: "Biweekly - 10% off" },
                                  { id: "Weekly", label: "Weekly - 15% off" }
                                ].map(f => {
                                  const isSelected = modalFrequency === f.id;
                                  return (
                                    <button
                                      key={f.id}
                                      type="button"
                                      onClick={() => setModalFrequency(f.id)}
                                      className={`px-3 py-4 text-xs font-semibold cursor-pointer border-r border-accent-terracotta/15 last:border-0 transition-colors ${
                                        isSelected 
                                          ? "bg-gradient-to-r from-accent-terracotta to-accent-amber text-white" 
                                          : "bg-white text-primary-charcoal hover:bg-neutral-gray/5"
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
                            <h3 className="font-display font-black text-2xl text-primary-charcoal">
                              Who You Are
                            </h3>
                            <p className="text-neutral-gray text-xs sm:text-sm">
                              This information will be used to contact you about your service
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input 
                              type="email"
                              required
                              value={modalContact.email}
                              onChange={(e) => setModalContact({...modalContact, email: e.target.value})}
                              placeholder="Email*"
                              className="w-full bg-white border border-neutral-gray/20 rounded-full px-5 py-3.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta shadow-sm font-semibold placeholder-neutral-gray/50"
                            />
                            <input 
                              type="tel"
                              required
                              value={modalContact.phone}
                              onChange={(e) => setModalContact({...modalContact, phone: e.target.value})}
                              placeholder="Phone*"
                              className="w-full bg-white border border-neutral-gray/20 rounded-full px-5 py-3.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta shadow-sm font-semibold placeholder-neutral-gray/50"
                            />
                          </div>

                          <div className="relative">
                            <select 
                              value={selectedCity}
                              onChange={(e) => {
                                const city = e.target.value;
                                setSelectedCity(city);
                                localStorage.setItem("mopora_city", city);
                              }}
                              className="w-full bg-white border border-neutral-gray/20 rounded-full px-5 py-3.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta cursor-pointer appearance-none shadow-sm font-semibold"
                            >
                              <option value="Cities" disabled>Please select a city</option>
                              {["London", "Edinburgh", "Bristol", "York", "Manchester"].map(c => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                            <ChevronDown className="w-4 h-4 text-primary-charcoal absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>

                        {/* Submit Button (Aligned to the Left) */}
                        <div className="flex justify-start pt-4">
                          <button
                            type="submit"
                            className="bg-gradient-to-r from-accent-terracotta to-accent-amber hover:from-primary-charcoal hover:to-primary-charcoal text-white font-bold px-8 py-4 rounded-full text-sm shadow-md shadow-accent-terracotta/20 hover:shadow-none transition-all cursor-pointer border-0 outline-none flex items-center space-x-2"
                          >
                            <span>Get Your Quote Now</span>
                            <span>&rarr;</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>

                {/* RIGHT COLUMN: SIDEBAR REVIEWS & FAQS */}
                <div className="bg-white p-6 sm:p-8 flex flex-col space-y-6 md:border-l border-neutral-gray/10 w-full md:w-[42%]">
                  
                  {/* Reviews Banner */}
                  <div className="flex items-center space-x-3.5 pb-4 border-b border-neutral-gray/10 text-left">
                    <div className="w-11 h-11 rounded-full bg-primary-charcoal flex items-center justify-center text-white font-bold text-lg select-none">
                      M
                    </div>
                    <div>
                      <h4 className="font-display font-black text-sm text-primary-charcoal">
                        Mopora - Cleaning Services {selectedCity === "Cities" ? "UK" : selectedCity}
                      </h4>
                      <div className="flex items-center space-x-1.5 mt-0.5">
                        <span className="font-bold text-xs text-primary-charcoal">4.8</span>
                        <div className="flex text-accent-amber">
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
                            <span className="font-bold text-xs text-primary-charcoal">{rev.name}</span>
                            <span className="text-neutral-gray text-[9px]">{rev.time}</span>
                          </div>
                          <div className="flex text-accent-amber">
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
                              className="text-accent-terracotta cursor-pointer font-semibold focus:outline-none border-0 bg-transparent p-0 text-[11px] block"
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
                        className="text-xs text-accent-terracotta hover:text-accent-amber font-bold flex items-center space-x-1 cursor-pointer border-0 bg-transparent pt-1 focus:outline-none"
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
                      const isOpen = modalOpenAccordions.includes(acc.key);
                      return (
                        <div key={acc.key} className="bg-[#FCFAF7] border border-neutral-gray/10 rounded-xl p-3.5 space-y-2">
                          <button
                            type="button"
                            onClick={() => toggleModalAccordion(acc.key)}
                            className="w-full flex items-center justify-between text-xs font-bold text-primary-charcoal hover:text-accent-terracotta transition-colors focus:outline-none cursor-pointer text-left border-0 bg-transparent"
                          >
                            <span>{acc.title}</span>
                            {isOpen ? (
                              <Minus className="w-4 h-4 text-accent-terracotta flex-shrink-0" />
                            ) : (
                              <Plus className="w-4 h-4 text-accent-terracotta flex-shrink-0" />
                            )}
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden text-[11px] text-neutral-gray leading-relaxed pt-2 border-t border-neutral-gray/5 mt-2"
                              >
                                {acc.desc}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                </div>

              {/* End single scroll wrapper */}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
                className="bg-mopora-cream max-w-md w-full rounded-3xl shadow-2xl p-8 border border-accent-terracotta/20 text-center relative"
              >
                {/* Close modal X button */}
                <button
                  onClick={handleCloseFirstVisitModal}
                  className="absolute top-4 right-4 text-neutral-gray hover:text-accent-terracotta transition-colors p-1.5 rounded-full hover:bg-neutral-gray/10 cursor-pointer"
                  aria-label="Close location popup"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-accent-terracotta to-accent-amber flex items-center justify-center shadow-lg shadow-accent-terracotta/20 mx-auto mb-6">
                  <MapPin className="w-8 h-8 text-white" />
                </div>

                <h3 className="font-display font-bold text-2xl text-primary-charcoal mb-2">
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
                      className="w-full bg-white hover:bg-accent-terracotta/5 border border-neutral-gray/10 hover:border-accent-terracotta/40 text-primary-charcoal hover:text-accent-terracotta font-semibold py-3.5 px-6 rounded-2xl transition-all shadow-sm flex items-center justify-between cursor-pointer group"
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
