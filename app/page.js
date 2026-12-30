"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Sparkles, Check, X, Shield, Calendar, Clock, Smile, ChevronDown,
  Home, RefreshCw, Layers, Award, Star, ThumbsUp, Send, CheckCircle2, ChevronRight, Briefcase, Key,
  Maximize2, Minimize2
} from "lucide-react";
import Testimonials from "@/components/Testimonials";
import { useDatabaseServices } from "@/lib/useDatabaseServices";
import { validateEmailField } from "@/lib/formValidation";
import FieldError from "@/components/FieldError";

import bathroomBefore from "@/assets/before/bathroom_before.webp";
import bathroomAfter from "@/assets/after/bathroom_after.webp";
import kitchenBefore from "@/assets/before/kitchen_before.webp";
import kitchenAfter from "@/assets/after/kitchen_after.webp";
import livingBefore from "@/assets/before/living_before.webp";
import livingAfter from "@/assets/after/living_after.webp";
import officeBefore from "@/assets/before/office_before.webp";
import officeAfter from "@/assets/after/office_after.webp";

// Mock FAQ list
const FAQ_ITEMS = [
  {
    q: "What is included in a standard Clearora home cleaning?",
    a: "Our standard cleaning package is comprehensive and covers all major areas of your home. In the kitchen, we wipe down countertops, appliance exteriors, cabinet fronts, clean the microwave, and sanitize the sink. In bathrooms, we thoroughly clean and disinfect the tub, shower, toilet, and sink. For bedrooms and living areas, we dust all surfaces, vacuum carpets, mop hard floors, and tidy up. We also empty all trash bins."
  },
  {
    q: "Do I need to be home during my scheduled cleaning?",
    a: "No, you do not need to be present. In fact, many of our clients prefer to be out running errands or at work while we clean. You can provide entry instructions during checkout, such as a key lockbox code, garage code, or key handover instructions. Rest assured, all of our cleaners are fully insured, bonded, and rigorously background-checked."
  },
  {
    q: "Are your cleaners insured and background-checked?",
    a: "Absolutely. The safety and security of your home are our highest priorities. Every cleaning professional in the Clearora network undergoes a comprehensive screening process, including a national criminal background check, reference checks, and practical interviews. We also carry a premium insurance policy that covers liability and damage."
  },
  {
    q: "Does Clearora provide cleaning supplies and equipment?",
    a: "Yes, our cleaning teams arrive fully equipped with premium cleaning agents, microfibers, vacuums, and mops. However, if you have specific eco-friendly products or specialized cleaners you would prefer us to use on certain surfaces (like hardwood or marble), just let us know and leave them out for our team."
  },
  {
    q: "What is your cancellation or rescheduling policy?",
    a: "We understand that plans change. You can cancel or reschedule your cleaning free of charge up to 24 hours before your scheduled appointment. Cancellations made within less than 24 hours of the service may incur a nominal late cancellation fee to compensate our cleaning professionals for their reserved time."
  },
  {
    q: "Can I schedule recurring cleanings?",
    a: "Yes, we offer flexible recurring schedules including weekly, bi-weekly (every two weeks), and monthly. Booking a recurring service unlocks premium discounts of up to 15% off, and helps guarantee that you get the same dedicated cleaner for each visit."
  }
];

const PLAYGAMA_IFRAME_ALLOW =
  "fullscreen *; accelerometer; camera; clipboard-read; clipboard-write; screen-wake-lock; speaker-selection; web-share; geolocation; gyroscope; microphone; xr-spatial-tracking; autoplay; encrypted-media; picture-in-picture; payment; publickey-credentials-get; publickey-credentials-create; storage-access; attribution-reporting; browsing-topics";

const PLAYGAMA_GAMES = [
  {
    id: "car-destruction-derby-arena",
    name: "Car Destruction Derby Arena",
    title: "Car Destruction Derby Arena",
    src: "https://playgama.com/export/game/car-destruction-derby-arena?clid=p_0b0f39e0-718f-4010-b3b1-2f6e78fc0535",
  },
  {
    id: "bubble-shooter-tap--pop",
    name: "Bubble Shooter Tap & Pop",
    title: "Bubble Shooter Tap & Pop",
    src: "https://playgama.com/export/game/bubble-shooter-tap--pop?clid=p_0b0f39e0-718f-4010-b3b1-2f6e78fc0535",
  },
  {
    id: "bikeburg",
    name: "Bikeburg",
    title: "Bikeburg",
    src: "https://playgama.com/export/game/bikeburg?clid=p_0b0f39e0-718f-4010-b3b1-2f6e78fc0535",
  },
  {
    id: "nuts-puzzle-sort-by-color",
    name: "Nuts Puzzle: Sort by Color",
    title: "Nuts Puzzle: Sort by Color",
    src: "https://playgama.com/export/game/nuts-puzzle-sort-by-color?clid=p_0b0f39e0-718f-4010-b3b1-2f6e78fc0535",
  },
  {
    id: "arrow-exit-puzzle",
    name: "Arrow Exit Puzzle",
    title: "Arrow Exit Puzzle",
    src: "https://playgama.com/export/game/arrow-exit-puzzle?clid=p_0b0f39e0-718f-4010-b3b1-2f6e78fc0535",
  },
  {
    id: "piece-of-cake-merge--bake",
    name: "Piece of Cake: Merge & Bake",
    title: "Piece of Cake: Merge & Bake",
    src: "https://playgama.com/export/game/piece-of-cake-merge--bake?clid=p_0b0f39e0-718f-4010-b3b1-2f6e78fc0535",
  },
];

const PLAYKOVO_IFRAME_ALLOW = "fullscreen *; autoplay *; gamepad *; pointer-lock *";

const PLAYKOVO_GAMES = [
  {
    id: "arrow-lines",
    name: "Arrow Lines",
    title: "Arrow Lines on PlayKovo",
    src: "https://playkovo.com/embed/arrow-lines",
  },
  {
    id: "tugboat-post",
    name: "Tugboat Post",
    title: "Tugboat Post on PlayKovo",
    src: "https://playkovo.com/embed/tugboat-post",
  },
  {
    id: "puffin-pier-market",
    name: "Puffin Pier Market",
    title: "Puffin Pier Market on PlayKovo",
    src: "https://playkovo.com/embed/puffin-pier-market",
  },
  {
    id: "don-t-erase-me",
    name: "Don't Erase Me!",
    title: "Don't Erase Me! on PlayKovo",
    src: "https://playkovo.com/embed/don-t-erase-me",
  },
  {
    id: "pizza-drift",
    name: "Pizza Drift",
    title: "Pizza Drift on PlayKovo",
    src: "https://playkovo.com/embed/pizza-drift",
  },
  {
    id: "operation-ironhold",
    name: "Operation Ironhold",
    title: "Operation Ironhold on PlayKovo",
    src: "https://playkovo.com/embed/operation-ironhold",
  },
  {
    id: "turbo-kart-rush",
    name: "Turbo Kart Rush",
    title: "Turbo Kart Rush on PlayKovo",
    src: "https://playkovo.com/embed/turbo-kart-rush",
  },
  {
    id: "stack-tower",
    name: "Stack Tower",
    title: "Stack Tower on PlayKovo",
    src: "https://playkovo.com/embed/stack-tower",
  },
  {
    id: "screw-pop",
    name: "Screw Pop",
    title: "Screw Pop on PlayKovo",
    src: "https://playkovo.com/embed/screw-pop",
  },
  {
    id: "sketch-road",
    name: "Sketch Road",
    title: "Sketch Road on PlayKovo",
    src: "https://playkovo.com/embed/sketch-road",
  },
];

const GAME_SECTIONS = [
  {
    id: "playgama",
    label: "Playgama Games",
    platform: "Playgama",
    badgeClass: "bg-accent-teal/20 border-accent-teal-light/40 text-accent-teal-light",
    dotClass: "bg-accent-teal-light",
    allow: PLAYGAMA_IFRAME_ALLOW,
    games: PLAYGAMA_GAMES,
  },
  {
    id: "playkovo",
    label: "PlayKovo Games",
    platform: "PlayKovo",
    badgeClass: "bg-indigo-500/20 border-indigo-400/40 text-indigo-300",
    dotClass: "bg-indigo-400",
    allow: PLAYKOVO_IFRAME_ALLOW,
    games: PLAYKOVO_GAMES,
  },
];

export default function HomePage() {
  const router = useRouter();
  const gamehubKey = process.env.NEXT_PUBLIC_GAMEHUB_KEY;
  const { services, loading: servicesLoading } = useDatabaseServices();
  const [activeFaq, setActiveFaq] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [activeCity, setActiveCity] = useState("British");
  const gamePortalWidgetRef = useRef(null);
  const gameStageRefs = useRef({});
  const [fullscreenGameId, setFullscreenGameId] = useState(null);
  const [isFallbackFullscreen, setIsFallbackFullscreen] = useState(false);

  useEffect(() => {
    const widgetEl = gamePortalWidgetRef.current;
    if (!gamehubKey || !widgetEl || typeof window === "undefined") return;
    if (window.GamePortalWidget?.scan) {
      window.GamePortalWidget.scan();
    }
    return () => {
      if (window.GamePortalWidget?.unmount) {
        window.GamePortalWidget.unmount(widgetEl);
      }
    };
  }, [gamehubKey]);

  useEffect(() => {
    const syncFullscreenState = () => {
      const fsEl =
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement ||
        null;
      if (!fsEl) {
        setFullscreenGameId((prev) => (isFallbackFullscreen ? prev : null));
        return;
      }
      const matchedEntry = Object.entries(gameStageRefs.current).find(
        ([, node]) => node === fsEl
      );
      if (matchedEntry) {
        setIsFallbackFullscreen(false);
        setFullscreenGameId(matchedEntry[0]);
      }
    };

    document.addEventListener("fullscreenchange", syncFullscreenState);
    document.addEventListener("webkitfullscreenchange", syncFullscreenState);
    document.addEventListener("MSFullscreenChange", syncFullscreenState);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreenState);
      document.removeEventListener("webkitfullscreenchange", syncFullscreenState);
      document.removeEventListener("MSFullscreenChange", syncFullscreenState);
    };
  }, [isFallbackFullscreen]);

  useEffect(() => {
    if (!isFallbackFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsFallbackFullscreen(false);
        setFullscreenGameId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isFallbackFullscreen]);

  const exitGameFullscreen = async () => {
    if (isFallbackFullscreen) {
      setIsFallbackFullscreen(false);
      setFullscreenGameId(null);
      return;
    }
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msFullscreenElement && document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    } finally {
      setFullscreenGameId(null);
    }
  };

  const enterGameFullscreen = async (gameId) => {
    const stageEl = gameStageRefs.current[gameId];
    if (!stageEl) return;
    const requestFs =
      stageEl.requestFullscreen ||
      stageEl.webkitRequestFullscreen ||
      stageEl.msRequestFullscreen;

    if (requestFs) {
      try {
        await requestFs.call(stageEl);
        setIsFallbackFullscreen(false);
        setFullscreenGameId(gameId);
        return;
      } catch {
        // Fall back to full-viewport CSS mode when native Fullscreen API is unavailable/blocked
      }
    }
    setIsFallbackFullscreen(true);
    setFullscreenGameId(gameId);
  };
  const [estimator, setEstimator] = useState({
    propertyType: "House",
    cleaningType: "",
    bedrooms: "2",
    bathrooms: "1",
    cleaningFrequency: "One-Time",
  });
  const activeCleaningType = (
    services.find((s) => s.name === estimator.cleaningType)?.name
    || services[0]?.name
    || estimator.cleaningType
    || "Regular Home Cleaning"
  );
  const [estimateResult, setEstimateResult] = useState({
    estimated_hours: 4,
    estimated_price_min: 200,
    estimated_price_max: 240,
    frequency_discount_percent: 0,
    requires_custom_quote: false,
  });
  const [estimating, setEstimating] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setEstimating(true);
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
        const res = await fetch(`${apiBase}/quotes/estimate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            service_type: activeCleaningType,
            property_type: estimator.propertyType,
            bedrooms: parseInt(estimator.bedrooms, 10) || 1,
            bathrooms: parseInt(estimator.bathrooms, 10) || 1,
            cleaning_frequency: estimator.cleaningFrequency,
          }),
        });
        if (res.ok) {
          const json = await res.json();
          if (json?.success && json.data) {
            setEstimateResult(json.data);
            return;
          }
        }
      } catch (err) {
        if (err.name === "AbortError") return;
      } finally {
        setEstimating(false);
      }
      // Fallback calculation if backend is unreachable
      const beds = parseInt(estimator.bedrooms, 10) || 1;
      const baths = parseInt(estimator.bathrooms, 10) || 1;
      const baseHrs = activeCleaningType.includes("Deep") || activeCleaningType.includes("Move") ? 3 : activeCleaningType.includes("Commercial") ? 3.5 : 2;
      const propHrs = estimator.propertyType === "Office" ? 1 : estimator.propertyType === "House" ? 0.5 : 0;
      const hours = Number((baseHrs + beds * 0.5 + baths * 0.5 + propHrs).toFixed(1));
      const matchedSvc = services.find((s) => s.name === activeCleaningType);
      const basePrice = Number(matchedSvc?.base_price) > 0
        ? Number(matchedSvc.base_price)
        : (activeCleaningType.includes("Deep") ? 250 : activeCleaningType.includes("Move") ? 300 : activeCleaningType.includes("Commercial") ? 200 : 120);
      const disc = estimator.cleaningFrequency === "Weekly" ? 15 : estimator.cleaningFrequency === "Biweekly" ? 10 : estimator.cleaningFrequency === "Monthly" ? 5 : 0;
      const raw = basePrice + beds * 20 + baths * 15 + (propHrs > 0 ? 25 : 0);
      const min = Math.round(raw * (1 - disc / 100));
      setEstimateResult({
        estimated_hours: hours,
        estimated_price_min: min,
        estimated_price_max: Math.round(min * 1.2),
        frequency_discount_percent: disc,
        requires_custom_quote: matchedSvc?.pricing_type === "quote_required" || activeCleaningType.includes("Commercial") || activeCleaningType.includes("Move"),
      });
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [estimator, activeCleaningType, services]);

  // Parallax scroll variables for the "What Defines Clearora" background image
  const whatDefinesRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: whatDefinesRef,
    offset: ["start end", "end start"]
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.15]);


  // Client-side synchronization
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCity = localStorage.getItem("clearora_city");
      if (savedCity && savedCity !== "Cities") {
        setActiveCity(savedCity);
      } else {
        setActiveCity("British");
      }
    }

    const handleCityChange = (e) => {
      if (e.detail && e.detail !== "Cities") {
        setActiveCity(e.detail);
      } else {
        setActiveCity("British");
      }
    };

    window.addEventListener("clearora_city_changed", handleCityChange);
    return () => {
      window.removeEventListener("clearora_city_changed", handleCityChange);
    };
  }, []);

  const handleCityChangeClick = (city) => {
    localStorage.setItem("clearora_city", city);
    setActiveCity(city);
    // Dispatch to Navbar
    window.dispatchEvent(new CustomEvent("clearora_city_changed", { detail: city }));
    // Redirect to the city specific home page
    router.push(`/${city.toLowerCase()}`);
  };


  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const err = validateEmailField(newsletterEmail);
    if (err) {
      setNewsletterError(err);
      return;
    }
    setNewsletterError("");
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterSubscribed(false);
      setNewsletterEmail("");
    }, 3000);
  };

  // Animation variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="relative">

      {/* Game Portal Grid Widget (Top after Navbar) */}
      {gamehubKey && (
        <section className="bg-primary-navy py-6 sm:py-8 border-b border-white/10 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div
                ref={gamePortalWidgetRef}
                data-key={gamehubKey}
                data-widget="2ad4f0cd-6600-4ff2-93e1-01a420e960d6"
                data-type="grid"
                style={{ minHeight: "342px" }}
                className="w-full rounded-2xl overflow-hidden"
              />
              <Script
                src="https://play.khodaltech.in/w/v1.js"
                strategy="afterInteractive"
                onLoad={() => {
                  if (typeof window !== "undefined") {
                    window.GamePortalWidget?.scan?.();
                  }
                }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Games Sections (Playgama & PlayKovo at top after Navbar) */}
      <div className={`relative ${isFallbackFullscreen ? "z-50" : "z-10"}`}>
        {GAME_SECTIONS.map((section) => (
          <section key={section.id} className="bg-primary-navy py-8 sm:py-10 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/15 text-white px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                    <span className={`w-2 h-2 rounded-full animate-pulse ${section.dotClass}`} />
                    <span>{section.label}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/75">
                    {section.platform} • Play directly in your browser
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {section.games.map((game) => {
                    const gameKey = `${section.id}-${game.id}`;
                    const isGameFullscreen = fullscreenGameId === gameKey;
                    const stageClassName = isGameFullscreen
                      ? isFallbackFullscreen
                        ? "fixed inset-0 z-50 w-screen h-screen bg-black"
                        : "relative w-full h-full bg-black"
                      : "relative w-full aspect-video rounded-xl overflow-hidden border border-white/15 bg-black";

                    return (
                      <div
                        key={gameKey}
                        className="bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4 shadow-xl w-full"
                      >
                        <div className="flex items-center justify-between gap-2 mb-3 px-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <h2 className="font-display font-semibold text-sm sm:text-base text-white/95 truncate">
                              {game.name}
                            </h2>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border flex-shrink-0 ${section.badgeClass}`}
                            >
                              {section.platform}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              isGameFullscreen ? exitGameFullscreen() : enterGameFullscreen(gameKey)
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-accent-teal text-white/90 hover:text-white border border-white/15 transition-colors cursor-pointer flex-shrink-0"
                            aria-label={isGameFullscreen ? `Exit ${game.name} fullscreen` : `Play ${game.name} in fullscreen`}
                          >
                            {isGameFullscreen ? (
                              <>
                                <Minimize2 className="w-3.5 h-3.5" />
                                <span>Exit</span>
                              </>
                            ) : (
                              <>
                                <Maximize2 className="w-3.5 h-3.5" />
                                <span>Fullscreen</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div
                          ref={(el) => {
                            gameStageRefs.current[gameKey] = el;
                          }}
                          className={stageClassName}
                        >
                          <iframe
                            src={game.src}
                            title={game.title}
                            loading="lazy"
                            allow={section.allow}
                            allowFullScreen
                            className="absolute inset-0 w-full h-full border-0"
                          />
                          {isGameFullscreen && (
                            <button
                              type="button"
                              onClick={exitGameFullscreen}
                              className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary-navy/85 hover:bg-primary-navy text-white border border-white/25 backdrop-blur-md shadow-lg transition-colors cursor-pointer"
                              aria-label={`Exit ${game.name} fullscreen`}
                            >
                              <Minimize2 className="w-3.5 h-3.5" />
                              <span>Exit Fullscreen</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* 1. Hero Section (Centered Full-Width Image Layout) */}
      <section className="relative min-h-[70vh] flex items-center bg-primary-navy py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1600"
            alt="Pristine cleaned home interior"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.1 }
              }
            }}
            className="max-w-2xl space-y-6 text-white"
          >
            <motion.div variants={fadeUpVariant} className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent-teal to-accent-teal-light text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premium Quality Cleaning</span>
            </motion.div>

            <motion.h1
              variants={fadeUpVariant}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white"
            >
              A Cleaner Home.<br />
              <span className="relative inline-block pb-1.5 whitespace-nowrap mt-2">
                <span>A Clearer Life.</span>
                <svg className="absolute left-0 -bottom-1 w-full h-[8px] text-accent-teal-light overflow-visible pointer-events-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <motion.path
                    d="M2,8 C30,4 70,4 98,6"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    variants={{
                      hidden: { pathLength: 0 },
                      visible: {
                        pathLength: 1,
                        transition: { duration: 1, delay: 0.8, ease: "easeOut" }
                      }
                    }}
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUpVariant}
              className="text-clearora-bg/90 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              Professional, reliable, and thorough cleaning services designed to bring order back into your home, so you can focus on what matters most.
            </motion.p>

            {/* CTA & Trust Badges */}
            <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-4 pt-2 relative z-20">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 10px 20px -5px rgba(13, 148, 136, 0.4)" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => window.dispatchEvent(new Event('clearora_open_quote_modal'))}
                className="premium-button bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold px-8 py-4 rounded-full transition-all shadow-premium text-center cursor-pointer"
              >
                Get a Free Quote
              </motion.button>
              <Link
                href="/#services"
                className="inline-flex justify-center items-center font-semibold text-white hover:text-accent-teal-light transition-colors px-6 py-4 border border-white/20 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20"
              >
                Explore Services
              </Link>
            </motion.div>
          </motion.div>

          {/* Floating Elements (Hidden on mobile) */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-32 right-[8%] hidden lg:flex items-center space-x-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl p-5 shadow-2xl z-10"
          >
            <div className="bg-accent-teal w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
              <Star className="w-6 h-6 text-white fill-current" />
            </div>
            <div>
              <div className="font-bold text-xl leading-tight">4.9/5</div>
              <div className="text-sm text-white/80">Top Rated Service</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute bottom-16 right-[18%] hidden lg:flex items-center space-x-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl p-5 shadow-2xl z-10"
          >
            <div className="bg-secondary-mint text-accent-teal w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-xl leading-tight">100% Guaranteed</div>
              <div className="text-sm text-white/80">Vetted Professionals</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-primary-navy py-4 sm:py-6 border-b border-white/10 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center sm:justify-between items-center gap-4 sm:gap-8 text-white/90">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-accent-teal-light" />
              <span className="font-semibold text-sm">Reliable Service</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-accent-teal-light" />
              <span className="font-semibold text-sm">Flexible Scheduling</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-accent-teal-light" />
              <span className="font-semibold text-sm">Professional Team</span>
            </div>
            <div className="flex items-center space-x-2">
              <Smile className="w-5 h-5 text-accent-teal-light" />
              <span className="font-semibold text-sm">Customer-Focused Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* City Selector Section (Horizontal Bar below Hero) - Only shown if no city is chosen */}
      {(activeCity === "British" || activeCity === "Cities") && (
        <section className="bg-white py-6 border-b border-neutral-gray/10 shadow-sm relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-1.5 h-6 bg-accent-teal rounded-full"></div>
                <h4 className="font-display font-bold text-lg text-primary-navy">
                  Where do you need cleaning services?
                </h4>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {["London", "Edinburgh", "Bristol", "York", "Manchester"].map((city) => (
                  <button
                    key={city}
                    onClick={() => handleCityChangeClick(city)}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all border cursor-pointer flex items-center space-x-1.5 ${activeCity === city
                        ? "bg-gradient-to-r from-accent-teal to-accent-teal-light border-transparent text-white shadow-md shadow-accent-teal/20"
                        : "bg-clearora-bg border-neutral-gray/10 hover:border-accent-teal/40 hover:text-accent-teal text-neutral-gray"
                      }`}
                  >
                    <span>{city}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* How Our Cleaning Services Work */}
      <section className="bg-clearora-bg py-20 md:py-24 border-t border-b border-accent-teal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/5 px-3 py-1 rounded-full border border-accent-teal/10">
              Simple 4-Step Process
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              How It Works
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
              We have a simple goal: to get you from being busy to having more free time for your family and other activities. How do we do this? Simple.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="relative z-10">

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >

              {/* Step 1 */}
              <motion.div
                variants={cardVariant}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="bg-white rounded-3xl p-6 border border-accent-teal/5 shadow-md flex flex-col items-center text-center relative group"
              >
                <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-teal to-accent-teal-light text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                  1
                </div>
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                  <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=500" alt="Tell Us What You Need" className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/20 to-transparent"></div>
                </div>
                <h3 className="font-display font-bold text-xl text-primary-navy mb-3 group-hover:text-accent-teal transition-colors">Tell Us What You Need</h3>
                <p className="text-neutral-gray text-sm leading-relaxed">Let us know what type of cleaning you require and details about your property.</p>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                variants={cardVariant}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="bg-white rounded-3xl p-6 border border-accent-teal/5 shadow-md flex flex-col items-center text-center relative group"
              >
                <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-teal to-accent-teal-light text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                  2
                </div>
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                  <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=500" alt="Get Your Quote" className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/20 to-transparent"></div>
                </div>
                <h3 className="font-display font-bold text-xl text-primary-navy mb-3 group-hover:text-accent-teal transition-colors">Get Your Quote</h3>
                <p className="text-neutral-gray text-sm leading-relaxed">Receive an instant, transparent estimate based on your specific cleaning needs.</p>
              </motion.div>

              {/* Step 3 */}
              <motion.div
                variants={cardVariant}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="bg-white rounded-3xl p-6 border border-accent-teal/5 shadow-md flex flex-col items-center text-center relative group"
              >
                <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-teal to-accent-teal-light text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                  3
                </div>
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                  <img src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=500" alt="Choose Your Schedule" className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/20 to-transparent"></div>
                </div>
                <h3 className="font-display font-bold text-xl text-primary-navy mb-3 group-hover:text-accent-teal transition-colors">Choose Your Schedule</h3>
                <p className="text-neutral-gray text-sm leading-relaxed">Pick a date and time that works best for you, including weekends.</p>
              </motion.div>

              {/* Step 4 */}
              <motion.div
                variants={cardVariant}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="bg-white rounded-3xl p-6 border border-accent-teal/5 shadow-md flex flex-col items-center text-center relative group"
              >
                <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-teal to-accent-teal-light text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                  4
                </div>
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-inner">
                  <img src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=500" alt="Enjoy a Cleaner Space" className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/20 to-transparent"></div>
                </div>
                <h3 className="font-display font-bold text-xl text-primary-navy mb-3 group-hover:text-accent-teal transition-colors">Enjoy a Cleaner Space</h3>
                <p className="text-neutral-gray text-sm leading-relaxed">Relax and let our professionals handle the hard work while you enjoy a spotless home.</p>
              </motion.div>

            </motion.div>
          </div>



        </div>
      </section>

      {/* 2. Intro Section (Split Side-by-Side Grid) */}
      <section className="bg-clearora-bg py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left: Professional image of maid cleaning */}
            <div className="lg:col-span-5 relative order-last lg:order-first">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-video lg:aspect-square shadow-xl border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800"
                  alt="Clearora professional maid dusting a clean shelf"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -top-4 -left-4 bg-primary-navy text-white p-3 rounded-2xl shadow-lg border border-neutral-gray/20">
                <Sparkles className="w-5 h-5 text-accent-teal-light animate-pulse" />
              </div>
            </div>

            {/* Right: Copy & CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 text-accent-teal font-bold text-xs uppercase tracking-widest bg-accent-teal/5 px-3.5 py-1.5 rounded-full border border-accent-teal/10">
                <span>About Our Firm</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy leading-tight">
                Welcome to{' '}
                <span className="relative inline-block pb-1.5 whitespace-nowrap">
                  <span>Clearora</span>
                  <svg className="absolute left-0 -bottom-1 w-full h-[8px] text-accent-teal overflow-visible pointer-events-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <motion.path
                      d="M2,8 C30,4 70,4 98,6"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </svg>
                </span>
                , <span className="gradient-text">{activeCity === "British" ? "UK" : activeCity}&apos;s</span> Trusted Cleaning Service!
              </h2>
              <p className="text-neutral-gray text-base leading-relaxed">
                At Clearora, we understand the demands of your busy life in London, Edinburgh, and Manchester. That&apos;s why we offer comprehensive cleaning services to bring order back into your home, allowing you to rediscover the joy of living.
              </p>
              <p className="text-neutral-gray text-base leading-relaxed">
                We handle the dust, sanitation, and grime using our highly vetted team, so you can claim back your weekends. Whether you need a standard home sweep, a seasonal deep clean, or an Airbnb guest turnover, Clearora ensures top-notch quality on every single call.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => window.dispatchEvent(new Event('clearora_open_quote_modal'))}
                  className="bg-primary-navy hover:bg-neutral-gray text-white font-semibold px-8 py-3.5 rounded-full transition-colors shadow-md text-sm cursor-pointer"
                >
                  Get a Free Quote
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Our Cleaning Services Grid */}
      <section id="services" className="bg-[#FCFAF7] py-20 border-t border-b border-accent-teal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Complete Cleaning Solutions</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              Our Cleaning Services
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Hand-tailored sanitation treatments designed to match the specific rhythm of your household or business.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {servicesLoading && services.length === 0 ? (
              [1, 2, 3].map((item) => (
                <div key={item} className="h-80 bg-white rounded-2xl border border-accent-teal/5 animate-pulse" />
              ))
            ) : (
              services.map((svc) => {
                const HOME_ICON_MAP = {
                  Home,
                  Layers,
                  RefreshCw,
                  CheckCircle2,
                  Shield,
                  Briefcase,
                  Calendar,
                  Key,
                  Sparkles,
                };
                const CardIcon = HOME_ICON_MAP[svc.icon] || Sparkles;
                return (
                  <motion.div
                    key={svc.id || svc.slug}
                    variants={cardVariant}
                    className="bg-white rounded-2xl p-6 border border-accent-teal/5 premium-card group flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={svc.image || "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=500"}
                          alt={svc.name}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                        />
                        {svc.popular && (
                          <div className="absolute top-3 left-3 bg-primary-navy text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                            Popular
                          </div>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-xl text-primary-navy mb-3 group-hover:text-accent-teal transition-colors flex items-center space-x-2">
                        <CardIcon className="w-5 h-5 text-accent-teal flex-shrink-0" />
                        <span>{svc.name}</span>
                      </h3>
                      <p className="text-neutral-gray text-sm leading-relaxed mb-6">
                        {svc.tagline || svc.description}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent('clearora_open_quote_modal', {
                            detail: { serviceType: svc.name },
                          })
                        )
                      }
                      className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-accent-teal hover:text-accent-teal-light transition-colors mt-auto group/link"
                    >
                      <span>Get a Free Quote</span>
                      <ChevronRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
                    </button>
                  </motion.div>
                );
              })
            )}
          </motion.div>
        </div>
      </section>

      {/* 5. Why Choose Clearora */}
      <section className="bg-[#FCFAF7] py-20 md:py-24 relative overflow-hidden border-t border-b border-accent-teal/5">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-accent-teal/5 rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/5 px-3 py-1 rounded-full border border-accent-teal/10">
              Why Choose Clearora
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy leading-tight">
              Why Choose Clearora — The{' '}
              <span className="relative inline-block pb-1.5 mx-1 whitespace-nowrap">
                <span>In Demand</span>
                <svg className="absolute left-0 -bottom-1 w-full h-[8px] text-accent-teal overflow-visible pointer-events-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <motion.path
                    d="M2,8 C30,4 70,4 98,6"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </svg>
              </span>{' '}
              Cleaning Experience
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
              A premium client journey built on quality guarantees, flexibility, and skilled professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Feature 1 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-teal/5 hover:border-accent-teal/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center text-accent-teal">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Professionalism</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                Our cleaners are fully licensed, bonded, insured, and undergo rigorous background checks and training to deliver a premium service experience.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-teal/5 hover:border-accent-teal/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center text-accent-teal">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Reliability</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                We value your time. Our teams arrive punctually and complete their work efficiently, backed by our 100% satisfaction guarantee.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-teal/5 hover:border-accent-teal/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center text-accent-teal">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Attention to Detail</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                We don&apos;t just clean surfaces; we thoroughly sanitize and focus on hard-to-reach areas to ensure every corner of your property sparkles.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-teal/5 hover:border-accent-teal/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center text-accent-teal">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Flexibility</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                We work around your schedule. Whether you need a weekend appointment or a custom cleaning checklist, we adapt to your unique needs.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-teal/5 hover:border-accent-teal/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center text-accent-teal">
                <Smile className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Customer Service</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                Our support team is always accessible. We prioritize clear communication, rapid responses, and complete customer satisfaction above all else.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-accent-teal/5 hover:border-accent-teal/20 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center text-accent-teal">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Easy Booking</h3>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">
                Skip the complicated quoting processes. Our rapid web intake platform allows you to get a customized estimate and book in seconds.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Trust/Value Section */}
      <section className="bg-[#FCFAF7] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left: Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800"
                  alt="Clearora cleaner sanitizing surfaces with cloth"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-lg border border-accent-teal/10 max-w-[200px] hidden sm:block">
                <span className="text-accent-teal font-display font-bold text-3xl">98%</span>
                <p className="text-neutral-gray text-xs mt-1">Client retention and satisfaction rate across the UK.</p>
              </div>
            </div>

            {/* Right: Copy & CTA */}
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Guaranteed Peace of Mind</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
                A Clean Space You Can Fully Trust
              </h2>
              <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
                At Clearora, we understand that allowing clean professionals into your private sanctuary requires immense trust. That is why we do not just filter candidates—we hold them to the highest safety and certification standards. From national background screenings to extensive training in specialty surface protection, our clean crew is built of dedicated, reliable employees.
              </p>
              <p className="text-neutral-gray text-sm sm:text-base leading-relaxed">
                We back every single appointment with our 100% Satisfaction Guarantee. If you notice any area that was overlooked or not cleaned to your exact satisfaction, contact us within 24 hours and we will send a team back to re-clean it immediately, completely free of charge.
              </p>
              <div className="pt-4">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => window.dispatchEvent(new Event('clearora_open_quote_modal'))}
                  className="bg-primary-navy text-white hover:bg-neutral-gray font-semibold px-8 py-3.5 rounded-full transition-colors shadow-md text-sm cursor-pointer"
                >
                  Book Your Guaranteed Service
                </motion.button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Estimator Form Section */}
      <section className="bg-white py-20 border-t border-accent-teal/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal bg-accent-teal/5 px-3 py-1 rounded-full border border-accent-teal/10">
              Quick Estimate
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              Cleaning Time Estimator
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Get a rough estimate of how long your clean will take, then proceed to a personalized quote.
            </p>
          </div>

          <div className="bg-[#FCFAF7] rounded-3xl p-8 shadow-sm border border-accent-teal/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary-navy">Property Type</label>
                <select
                  value={estimator.propertyType}
                  onChange={(e) => setEstimator((prev) => ({ ...prev, propertyType: e.target.value }))}
                  className="w-full bg-white border border-neutral-gray/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-teal"
                >
                  <option value="Apartment">Apartment</option>
                  <option value="House">House</option>
                  <option value="Office">Office</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary-navy">Cleaning Type</label>
                <select
                  value={activeCleaningType}
                  onChange={(e) => setEstimator((prev) => ({ ...prev, cleaningType: e.target.value }))}
                  className="w-full bg-white border border-neutral-gray/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-teal"
                >
                  {services.map((svc) => (
                    <option key={svc.id || svc.slug || svc.name} value={svc.name}>
                      {svc.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary-navy">Bedrooms</label>
                <select
                  value={estimator.bedrooms}
                  onChange={(e) => setEstimator((prev) => ({ ...prev, bedrooms: e.target.value }))}
                  className="w-full bg-white border border-neutral-gray/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-teal"
                >
                  <option value="1">1 Bedroom</option>
                  <option value="2">2 Bedrooms</option>
                  <option value="3">3 Bedrooms</option>
                  <option value="4">4+ Bedrooms</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary-navy">Bathrooms</label>
                <select
                  value={estimator.bathrooms}
                  onChange={(e) => setEstimator((prev) => ({ ...prev, bathrooms: e.target.value }))}
                  className="w-full bg-white border border-neutral-gray/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-teal"
                >
                  <option value="1">1 Bathroom</option>
                  <option value="2">2 Bathrooms</option>
                  <option value="3">3 Bathrooms</option>
                  <option value="4">4+ Bathrooms</option>
                </select>
              </div>
            </div>
            <div className="text-center">
              <p className="text-neutral-gray text-sm mb-6">
                Estimated Time:{" "}
                <span className="font-bold text-accent-teal text-lg">
                  {estimating ? "Calculating..." : `${estimateResult.estimated_hours} Hours`}
                </span>
                {!estimating && estimateResult.estimated_price_min > 0 && (
                  <span className="text-neutral-gray">
                    {" "}· Indicative Price: <span className="font-semibold text-primary-navy">£{estimateResult.estimated_price_min} - £{estimateResult.estimated_price_max}</span>
                  </span>
                )}
              </p>
              <button
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent('clearora_open_quote_modal', {
                      detail: {
                        propertyType: estimator.propertyType,
                        serviceType: activeCleaningType,
                        bedrooms: estimator.bedrooms === "4" ? "4" : estimator.bedrooms,
                        bathrooms: estimator.bathrooms === "4" ? "4+" : estimator.bathrooms,
                      },
                    })
                  )
                }
                className="bg-primary-navy hover:bg-neutral-gray text-white font-semibold px-8 py-3.5 rounded-full transition-colors shadow-md text-sm cursor-pointer w-full sm:w-auto"
              >
                Proceed to Personalized Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Showcase Section */}
      <section className="bg-primary-navy py-20 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal-light bg-white/10 px-3 py-1 rounded-full border border-white/10">
              Real Results
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Before & After Showcase
            </h2>
            <p className="text-white/80 text-sm sm:text-base">
              See the difference our professional cleaning teams can make in your space.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Kitchen */}
            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
              <h3 className="font-display font-bold text-xl mb-4 text-center">Kitchen</h3>
              <div className="flex gap-4">
                <div className="flex-1 relative aspect-square rounded-xl overflow-hidden shadow-inner">
                  <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] font-bold uppercase px-2 py-1 rounded z-10">Before</div>
                  <img src={kitchenBefore.src} alt="Dirty Kitchen" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 relative aspect-square rounded-xl overflow-hidden shadow-md">
                  <div className="absolute top-2 left-2 bg-accent-teal text-white text-[10px] font-bold uppercase px-2 py-1 rounded z-10">After</div>
                  <img src={kitchenAfter.src} alt="Clean Kitchen" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Bathroom */}
            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
              <h3 className="font-display font-bold text-xl mb-4 text-center">Bathroom</h3>
              <div className="flex gap-4">
                <div className="flex-1 relative aspect-square rounded-xl overflow-hidden shadow-inner">
                  <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] font-bold uppercase px-2 py-1 rounded z-10">Before</div>
                  <img src={bathroomBefore.src} alt="Dirty Bathroom" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 relative aspect-square rounded-xl overflow-hidden shadow-md">
                  <div className="absolute top-2 left-2 bg-accent-teal text-white text-[10px] font-bold uppercase px-2 py-1 rounded z-10">After</div>
                  <img src={bathroomAfter.src} alt="Clean Bathroom" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Living Space */}
            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
              <h3 className="font-display font-bold text-xl mb-4 text-center">Living Space</h3>
              <div className="flex gap-4">
                <div className="flex-1 relative aspect-square rounded-xl overflow-hidden shadow-inner">
                  <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] font-bold uppercase px-2 py-1 rounded z-10">Before</div>
                  <img src={livingBefore.src} alt="Dirty Living Space" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 relative aspect-square rounded-xl overflow-hidden shadow-md">
                  <div className="absolute top-2 left-2 bg-accent-teal text-white text-[10px] font-bold uppercase px-2 py-1 rounded z-10">After</div>
                  <img src={livingAfter.src} alt="Clean Living Space" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Office */}
            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
              <h3 className="font-display font-bold text-xl mb-4 text-center">Office</h3>
              <div className="flex gap-4">
                <div className="flex-1 relative aspect-square rounded-xl overflow-hidden shadow-inner">
                  <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] font-bold uppercase px-2 py-1 rounded z-10">Before</div>
                  <img src={officeBefore.src} alt="Dirty Office" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 relative aspect-square rounded-xl overflow-hidden shadow-md">
                  <div className="absolute top-2 left-2 bg-accent-teal text-white text-[10px] font-bold uppercase px-2 py-1 rounded z-10">After</div>
                  <img src={officeAfter.src} alt="Clean Office" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Reviews/Testimonials */}
      <section id="reviews" className="bg-white py-20">
        <Testimonials cityName={activeCity} />
      </section>

      {/* 8. FAQ Accordion */}
      <section id="faq" className="bg-[#FCFAF7] py-20">
        <div className="max-w-4xl mx-auto px-4">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Got Questions?</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              Everything you need to know about Clearora&apos;s clean crew, scheduling, and policies.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-accent-teal/5 overflow-hidden shadow-sm hover:shadow transition-shadow"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none cursor-pointer"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-primary-navy pr-4">
                      {item.q}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-accent-teal flex-shrink-0 transition-transform duration-300 ${isOpen ? "transform rotate-180" : ""
                      }`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-1 text-sm text-neutral-gray leading-relaxed border-t border-neutral-gray/5">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. What Defines Clearora (3-Column Value Props with Parallax Background) */}
      <section
        ref={whatDefinesRef}
        className="relative py-24 md:py-28 overflow-hidden border-t border-b border-accent-teal/5"
      >
        {/* Parallax Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div
            style={{ y: yBg, scale: scaleBg }}
            className="absolute top-[-10%] left-0 w-full h-[120%]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=1600"
              alt="Clearora professional cleaning equipment and sanitization background"
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Dark Overlay matching style with accent tones */}
          <div className="absolute inset-0 bg-primary-navy/80 backdrop-blur-[2px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal-light bg-white/10 px-3 py-1 rounded-full border border-white/10">
              Our Core Focus
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              What Defines Clearora
            </h2>
            <p className="text-clearora-bg/80 text-sm sm:text-base leading-relaxed">
              The foundational pillars that separate us from typical agency clean providers.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >

            {/* Prop 1 */}
            <motion.div
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex gap-4 items-start bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 hover:border-accent-teal/40 hover:bg-white/15 transition-all duration-500 shadow-lg group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-teal-light/20 text-accent-teal-light flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-white">Cleaning & Sanitation</h3>
                <p className="text-clearora-bg/90 text-sm leading-relaxed">
                  We utilize EPA-approved, high-efficiency disinfectants and custom microfibers for all surfaces, trapping dust and removing germs safely.
                </p>
              </div>
            </motion.div>

            {/* Prop 2 */}
            <motion.div
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex gap-4 items-start bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 hover:border-accent-teal/40 hover:bg-white/15 transition-all duration-500 shadow-lg group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-teal-light/20 text-accent-teal-light flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-white">Skilled Professionals</h3>
                <p className="text-clearora-bg/90 text-sm leading-relaxed">
                  Every cleaner undergoes continuous training in property care, client communications, and surface diagnostics to guarantee premier service.
                </p>
              </div>
            </motion.div>

            {/* Prop 3 */}
            <motion.div
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex gap-4 items-start bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 hover:border-accent-teal/40 hover:bg-white/15 transition-all duration-500 shadow-lg group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-teal-light/20 text-accent-teal-light flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Smile className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-white">We Are Always Here</h3>
                <p className="text-clearora-bg/90 text-sm leading-relaxed">
                  Our support coordinators are accessible by phone and live message. From rescheduling requests to custom instructions, we accommodate your needs.
                </p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>


      {/* 10. As Featured In Section */}
      <section className="bg-white py-16 border-t border-b border-neutral-gray/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-primary-navy">
            As Featured In
          </h3>

          <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-16 lg:gap-24">

            {/* The Spruce */}
            <div className="flex flex-col items-center select-none text-neutral-gray/60 hover:text-[#567a87] transition-colors duration-300">
              <div className="flex items-center space-x-2.5">
                {/* House outline */}
                <svg className="w-8 h-8 text-[#8ba5b0] stroke-[1.5]" viewBox="0 0 36 36" fill="none" stroke="currentColor">
                  <path d="M18 4L4 16h6v14h16V16h6L18 4z" />
                  <path d="M15 22h6v8h-6z" />
                  <path d="M26 8v4h3V8h-3z" />
                </svg>
                {/* the spruce text */}
                <div className="flex flex-col items-start leading-none">
                  <span className="font-serif text-[9px] tracking-wider uppercase font-medium">the</span>
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight">spruce</span>
                </div>
              </div>
              <span className="font-serif text-[8.5px] tracking-wide mt-1.5 opacity-90">Make your best home.</span>
            </div>

            {/* MyDomaine */}
            <div className="font-display font-light text-base sm:text-lg tracking-[0.25em] text-neutral-gray/60 hover:text-black transition-colors duration-300 select-none uppercase">
              MYDOMAINE
            </div>

            {/* Project Hatch */}
            <div className="font-sans font-extrabold text-base sm:text-lg tracking-tight text-[#1b2b4c]/70 hover:text-[#1b2b4c] transition-colors duration-300 select-none">
              Project Hatch
            </div>

            {/* Insider */}
            <div className="font-display font-black text-lg sm:text-xl tracking-tighter text-neutral-gray/60 hover:text-black transition-colors duration-300 select-none uppercase">
              INSIDER
            </div>

            {/* Real Homes */}
            <div className="flex flex-col items-start leading-[0.85] font-display font-black text-lg sm:text-xl text-neutral-gray/60 hover:text-black transition-colors duration-300 select-none tracking-tighter uppercase">
              <span>REAL</span>
              <span>HOMES</span>
            </div>

          </div>
        </div>
      </section>

      {/* 11. Comparison Table */}
      <section className="bg-[#FCFAF7] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-teal">Comparison Chart</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-navy">
              How Clearora Compares
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base">
              We hold our clean solutions to the highest accountability benchmarks. See how we stand out.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-lg border border-accent-teal/10 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary-navy text-white font-display text-xs sm:text-sm">
                  <th className="p-4 sm:p-6 font-semibold">Service Features</th>
                  <th className="p-4 text-center font-semibold">Individual Cleaners</th>
                  <th className="p-4 text-center font-semibold">Other Agencies</th>
                  <th className="p-4 text-center font-semibold text-accent-teal-light bg-neutral-gray/25">Clearora Service</th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm text-neutral-gray divide-y divide-neutral-gray/10">
                {[
                  "Brings Premium Cleaning Supplies",
                  "Fully Insured & Bonded",
                  "Rigorous Criminal Background Checks",
                  "Living Wage Employer Certified",
                  "24-Hour Re-Clean Satisfaction Guarantee",
                  "Support Available 7 Days a Week",
                  "Consistent Dedicated Cleaners"
                ].map((feature, fIndex) => (
                  <tr key={fIndex} className="hover:bg-clearora-bg/50 transition-colors">
                    <td className="p-4 sm:p-5 font-medium text-primary-navy">{feature}</td>

                    {/* Individual */}
                    <td className="p-4 text-center">
                      <div className="flex justify-center">
                        {fIndex === 0 ? (
                          <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded">Sometimes</span>
                        ) : (
                          <X className="w-4.5 h-4.5 text-red-500" />
                        )}
                      </div>
                    </td>

                    {/* Other Agencies */}
                    <td className="p-4 text-center">
                      <div className="flex justify-center">
                        {[0, 1, 2, 5].includes(fIndex) ? (
                          <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded">Varies</span>
                        ) : (
                          <X className="w-4.5 h-4.5 text-red-500" />
                        )}
                      </div>
                    </td>

                    {/* Clearora */}
                    <td className="p-4 text-center bg-neutral-gray/5 font-semibold text-primary-navy">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 300, delay: fIndex * 0.08 }}
                        className="flex justify-center"
                      >
                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      </motion.div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-primary-navy">
            Ready for a Spotless Home?
          </h2>
          <p className="text-neutral-gray text-lg sm:text-xl max-w-2xl mx-auto">
            Join thousands of satisfied customers who have reclaimed their free time. Book your guaranteed service today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => window.dispatchEvent(new Event('clearora_open_quote_modal'))}
              className="premium-button bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold px-10 py-4 rounded-full transition-all shadow-premium text-lg cursor-pointer hover:scale-105 w-full sm:w-auto"
            >
              Request a Free Quote
            </button>
            <Link
              href="/#services"
              className="inline-flex justify-center items-center font-semibold text-primary-navy hover:text-accent-teal transition-colors px-10 py-4 border-2 border-primary-navy/10 rounded-full bg-transparent hover:border-accent-teal/40 w-full sm:w-auto text-lg"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Newsletter Signup Band */}
      <section className="bg-gradient-to-r from-accent-teal to-accent-teal-light py-16 text-white text-center relative overflow-hidden">
        <div className="absolute left-0 top-0 w-80 h-80 bg-white/5 rounded-full filter blur-2xl pointer-events-none"></div>

        <div className="max-w-3xl mx-auto px-4 relative z-10 space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full">Special Promotion</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Enjoy 10% Off Your First Cleaning Service
          </h2>
          <p className="text-white/80 text-sm sm:text-base max-w-lg mx-auto">
            Subscribe to our seasonal cleaning tips newsletter and unlock a 10% discount code immediately.
          </p>

          <form noValidate onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-2">
            <div className="flex-grow text-left">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError("");
                }}
                placeholder="Enter your email address"
                className={`w-full bg-white text-primary-navy placeholder-neutral-gray/60 px-5 py-3 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white border transition-all ${newsletterError ? "border-red-500" : "border-transparent"}`}
              />
              <FieldError message={newsletterError} className="pl-4 !text-red-100" />
            </div>
            <button
              type="submit"
              className="bg-primary-navy text-white hover:bg-neutral-gray font-semibold px-6 py-3 rounded-full text-sm transition-all shadow-md cursor-pointer flex-shrink-0 self-start"
            >
              Claim Discount
            </button>
          </form>

          {/* Success message popup */}
          <AnimatePresence>
            {newsletterSubscribed && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-emerald-600 border border-white/20 text-white p-3 rounded-full inline-flex items-center space-x-2 text-xs font-semibold px-6 shadow-lg"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Code MOPORA10 emailed! Check your spam folder if not received.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

    </div>
  );
}
