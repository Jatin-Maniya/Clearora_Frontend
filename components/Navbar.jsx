"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, Phone, User, 
  Menu, X, ChevronDown, ChevronRight, Sparkles, CheckCircle2, Mail, Calendar, Home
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

const CITIES = ["Surat", "Vadodara", "Ahmedabad", "Rajkot", "Gandhinagar"];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [citiesDropdownOpen, setCitiesDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Surat");
  
  // Quote Modal State
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Surat",
    service: "Residential Cleaning",
  });

  const [showFirstVisitModal, setShowFirstVisitModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    
    // Always show the select city popup on load/refresh
    setShowFirstVisitModal(true);

    if (typeof window !== "undefined") {
      const savedCity = localStorage.getItem("mopora_city");
      if (savedCity) {
        setSelectedCity(savedCity);
        setQuoteForm(prev => ({ ...prev, city: savedCity }));
      }
    }

    // Sync state when changed externally (e.g. from Home page pills)
    const handleExternalCityChange = (e) => {
      setSelectedCity(e.detail);
      setQuoteForm(prev => ({ ...prev, city: e.detail }));
    };
    window.addEventListener("mopora_city_changed", handleExternalCityChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mopora_city_changed", handleExternalCityChange);
    };
  }, []);

  const handleCitySelect = (city) => {
    localStorage.setItem("mopora_city", city);
    setSelectedCity(city);
    setQuoteForm(prev => ({ ...prev, city }));
    setShowFirstVisitModal(false);
    
    // Dispatch event to sync home page selector
    window.dispatchEvent(new CustomEvent("mopora_city_changed", { detail: city }));
  };

  const handleCloseFirstVisitModal = () => {
    localStorage.setItem("mopora_city", "Indian");
    setSelectedCity("Indian");
    setQuoteForm(prev => ({ ...prev, city: "Indian" }));
    setShowFirstVisitModal(false);
    
    // Dispatch event to sync home page selector
    window.dispatchEvent(new CustomEvent("mopora_city_changed", { detail: "Indian" }));
  };

  // Close dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setCitiesDropdownOpen(false);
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
        city: "Surat",
        service: "Residential Cleaning",
      });
    }, 2500);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-primary-charcoal text-mopora-cream text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-neutral-gray/20 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left: City Dropdown & Login */}
          <div className="flex items-center space-x-6 relative">
            <div className="relative">
              <button 
                onClick={() => setCitiesDropdownOpen(!citiesDropdownOpen)}
                className="flex items-center space-x-1.5 hover:text-accent-amber transition-colors focus:outline-none cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-accent-terracotta" />
                <span>{selectedCity}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              
              <AnimatePresence>
                {citiesDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-40 bg-primary-charcoal border border-neutral-gray/30 rounded-md shadow-xl z-50 overflow-hidden"
                  >
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          handleCitySelect(city);
                          setCitiesDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-neutral-gray/20 hover:text-accent-amber transition-colors text-xs cursor-pointer"
                      >
                        {city}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-3 w-px bg-neutral-gray/30"></div>

            <Link href="#login" className="flex items-center space-x-1.5 hover:text-accent-amber transition-colors">
              <User className="w-3.5 h-3.5 text-accent-terracotta" />
              <span>Login</span>
            </Link>
          </div>

          {/* Right: Socials, Phone, Request Quote */}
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

            <div className="h-3 w-px bg-neutral-gray/30"></div>

            <a href="tel:+18005550199" className="flex items-center space-x-1.5 font-semibold text-accent-amber hover:text-mopora-cream transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>+1 (800) 555-0199</span>
            </a>

            <button 
              onClick={() => setQuoteModalOpen(true)}
              className="bg-gradient-to-r from-accent-terracotta to-accent-amber hover:opacity-95 text-white font-medium px-3.5 py-1 rounded text-xs transition-all shadow-md cursor-pointer hover:shadow-lg hover:shadow-accent-terracotta/20"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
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
                      className="absolute left-0 mt-2.5 w-64 bg-white border border-neutral-gray/10 rounded-lg shadow-xl py-2 z-50"
                    >
                      <div className="px-4 py-1 text-[11px] font-semibold text-neutral-gray tracking-wider uppercase border-b border-neutral-gray/5 mb-1">
                        Home Services
                      </div>
                      <Link href="/#services" className="block px-4 py-2 hover:bg-mopora-cream text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors">
                        Residential Cleaning
                      </Link>
                      <Link href="/#services" className="block px-4 py-2 hover:bg-mopora-cream text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors">
                        Move-In / Move-Out Cleaning
                      </Link>
                      <Link href="/#services" className="block px-4 py-2 hover:bg-mopora-cream text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors">
                        Deep Cleaning
                      </Link>
                      <div className="px-4 py-1 text-[11px] font-semibold text-neutral-gray tracking-wider uppercase border-t border-b border-neutral-gray/5 mt-2 mb-1">
                        Commercial Services
                      </div>
                      <Link href="/#commercial" className="block px-4 py-2 hover:bg-mopora-cream text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors">
                        Airbnb Cleaning
                      </Link>
                      <Link href="/#commercial" className="block px-4 py-2 hover:bg-mopora-cream text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors">
                        Commercial Cleaning
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/#faq" className="font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors cursor-pointer relative py-1.5 group">
                <span>FAQ</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>
              
              <Link href="#blog" className="font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors relative py-1.5 group">
                <span>Blog</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>

              <Link href="#careers" className="font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors relative py-1.5 group">
                <span>Careers</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>

              <Link href="#contact" className="font-medium text-sm text-primary-charcoal hover:text-accent-terracotta transition-colors relative py-1.5 group">
                <span>Contact</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-terracotta transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </Link>
            </nav>

            {/* Right: Phone link & Book Online CTA */}
            <div className="hidden lg:flex items-center space-x-6">
              <a href="tel:+18005550199" className="text-primary-charcoal hover:text-accent-terracotta transition-colors font-semibold text-sm">
                +1 (800) 555-0199
              </a>
              <motion.button 
                whileHover={{ scale: 1.04, boxShadow: "0 10px 20px -5px rgba(217, 119, 87, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setQuoteModalOpen(true)}
                className="bg-gradient-to-r from-accent-terracotta to-accent-amber text-white font-semibold text-sm px-6 py-3 rounded-full transition-all shadow-md shadow-accent-terracotta/10 cursor-pointer"
              >
                Book Online
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden space-x-4">
              <a href="tel:+18005550199" className="text-primary-charcoal hover:text-accent-terracotta transition-colors font-semibold text-sm sm:text-base">
                Call Us
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-primary-charcoal hover:text-accent-terracotta hover:bg-neutral-gray/10 transition-colors focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
              className="lg:hidden bg-mopora-cream border-t border-neutral-gray/10 overflow-hidden shadow-inner"
            >
              <div className="px-4 pt-3 pb-6 space-y-3">
                <Link 
                  href="/" 
                  className={`block px-3 py-2.5 rounded-lg font-medium text-base ${
                    pathname === "/" ? "bg-accent-terracotta/10 text-accent-terracotta" : "text-primary-charcoal hover:bg-neutral-gray/5"
                  }`}
                >
                  Home
                </Link>
                <Link 
                  href="/about" 
                  className={`block px-3 py-2.5 rounded-lg font-medium text-base ${
                    pathname === "/about" ? "bg-accent-terracotta/10 text-accent-terracotta" : "text-primary-charcoal hover:bg-neutral-gray/5"
                  }`}
                >
                  About
                </Link>
                
                {/* Services Section in Mobile */}
                <div className="space-y-1.5 pl-3 border-l-2 border-accent-terracotta/20 py-1">
                  <span className="block px-3 py-1 text-xs font-bold uppercase tracking-wider text-neutral-gray">Services</span>
                  <Link href="/#services" className="block px-3 py-2 text-sm text-primary-charcoal hover:text-accent-terracotta">
                    Residential Cleaning
                  </Link>
                  <Link href="/#services" className="block px-3 py-2 text-sm text-primary-charcoal hover:text-accent-terracotta">
                    Move-In / Move-Out Cleaning
                  </Link>
                  <Link href="/#services" className="block px-3 py-2 text-sm text-primary-charcoal hover:text-accent-terracotta">
                    Deep Cleaning
                  </Link>
                  <Link href="/#commercial" className="block px-3 py-2 text-sm text-primary-charcoal hover:text-accent-terracotta">
                    Airbnb Cleaning
                  </Link>
                  <Link href="/#commercial" className="block px-3 py-2 text-sm text-primary-charcoal hover:text-accent-terracotta">
                    Commercial Cleaning
                  </Link>
                </div>

                <Link href="/#faq" className="block px-3 py-2.5 rounded-lg font-medium text-base text-primary-charcoal hover:bg-neutral-gray/5">
                  FAQ
                </Link>
                <Link href="#blog" className="block px-3 py-2.5 rounded-lg font-medium text-base text-primary-charcoal hover:bg-neutral-gray/5">
                  Blog
                </Link>
                <Link href="#careers" className="block px-3 py-2.5 rounded-lg font-medium text-base text-primary-charcoal hover:bg-neutral-gray/5">
                  Careers
                </Link>
                <Link href="#contact" className="block px-3 py-2.5 rounded-lg font-medium text-base text-primary-charcoal hover:bg-neutral-gray/5">
                  Contact
                </Link>
                
                {/* Mobile Dropdowns/Details */}
                <div className="pt-4 border-t border-neutral-gray/10 flex flex-col space-y-4">
                  <div className="flex justify-between items-center px-3 text-xs text-neutral-gray">
                    <span>Active Region:</span>
                    <span className="font-semibold text-primary-charcoal">{selectedCity}</span>
                  </div>
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setQuoteModalOpen(true)}
                    className="w-full text-center bg-gradient-to-r from-accent-terracotta to-accent-amber text-white font-semibold py-3.5 rounded-xl shadow-md cursor-pointer"
                  >
                    Book Cleaning Services
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Quote / Booking Modal */}
      <AnimatePresence>
        {quoteModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuoteModalOpen(false)}
              className="fixed inset-0 bg-primary-charcoal/70 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Dialog */}
            <div className="flex items-center justify-center min-h-screen p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="relative bg-mopora-cream max-w-lg w-full rounded-2xl shadow-2xl p-6 sm:p-8 border border-accent-terracotta/20 z-10"
              >
                {/* Close Button */}
                <button 
                  onClick={() => setQuoteModalOpen(false)}
                  className="absolute top-4 right-4 p-1.5 text-neutral-gray hover:text-primary-charcoal hover:bg-neutral-gray/10 rounded-full transition-colors focus:outline-none"
                >
                  <X className="w-5.5 h-5.5" />
                </button>

                {quoteSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-bounce" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-primary-charcoal mb-2">Quote Request Received!</h3>
                    <p className="text-neutral-gray text-sm max-w-sm">
                      Thank you! One of Mopora&apos;s friendly cleaning coordinators will reach out to you within the next 30 minutes with your customized cleaning estimate.
                    </p>
                  </motion.div>
                ) : (
                  <div>
                    <div className="flex items-center space-x-2 text-accent-terracotta mb-2">
                      <Sparkles className="w-5 h-5" />
                      <span className="text-xs font-bold uppercase tracking-wider">Fast & Free Estimate</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-primary-charcoal mb-1">
                      Request Your Mopora Quote
                    </h3>
                    <p className="text-neutral-gray text-sm mb-6">
                      Tell us a little about your place and receive a detailed cleaning estimate instantly.
                    </p>

                    <form onSubmit={handleQuoteSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                          Full Name
                        </label>
                        <input 
                          type="text" 
                          required
                          value={quoteForm.name}
                          onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                          placeholder="Leslie Knope"
                          className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Email Address
                          </label>
                          <input 
                            type="email" 
                            required
                            value={quoteForm.email}
                            onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})}
                            placeholder="leslie@pawnee.gov"
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Phone Number
                          </label>
                          <input 
                            type="tel" 
                            required
                            value={quoteForm.phone}
                            onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                            placeholder="(555) 019-9234"
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Select Service
                          </label>
                          <select 
                            value={quoteForm.service}
                            onChange={(e) => setQuoteForm({...quoteForm, service: e.target.value})}
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors cursor-pointer"
                          >
                            <option>Residential Cleaning</option>
                            <option>Deep Cleaning</option>
                            <option>Move-In / Move-Out</option>
                            <option>Airbnb Cleaning</option>
                            <option>Commercial Cleaning</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide mb-1.5">
                            Your City
                          </label>
                          <select 
                            value={quoteForm.city}
                            onChange={(e) => setQuoteForm({...quoteForm, city: e.target.value})}
                            className="w-full bg-white border border-neutral-gray/20 rounded-lg px-4 py-2.5 text-sm text-primary-charcoal focus:outline-none focus:border-accent-terracotta focus:ring-1 focus:ring-accent-terracotta transition-colors cursor-pointer"
                          >
                            {CITIES.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="pt-2">
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full bg-gradient-to-r from-accent-terracotta to-accent-amber text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all text-sm cursor-pointer"
                        >
                          Submit Estimate Request
                        </motion.button>
                      </div>
                    </form>
                  </div>
                )}
              </motion.div>
            </div>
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
              className="fixed inset-0 bg-primary-charcoal/80 backdrop-blur-md"
            ></motion.div>

            <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: "spring", duration: 0.5 }}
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
