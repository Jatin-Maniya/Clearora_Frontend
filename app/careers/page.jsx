"use client";

import CTASection from "@/components/CTASection";
import { DollarSign, Calendar, Users, Check, ChevronDown, ChevronUp, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const BENEFITS = [
  {
    icon: DollarSign,
    title: "Competitive Compensation",
    desc: "We reward our staff for the effort and time they put into delivering quality cleaning services for our clients. Our starting pay rate is between £13 and £18 per hour, with pay occurring on a biweekly basis. We also provide incentives like tips. In addition, we offer a salary progression model, so you are guaranteed that your salary will always increase."
  },
  {
    icon: Calendar,
    title: "Flexible Work Schedule",
    desc: "We help you achieve a work-life balance by providing a flexible schedule that fits into your lifestyle. Our work shifts include day shifts (Mondays to Fridays) and weekends. You can work full-time or part-time, casually or permanently, when choosing us. You'll also be able to set your own hours, so take a break when you need to and set yourself up for success!"
  },
  {
    icon: Users,
    title: "An Excellent Support Team",
    desc: "You are never alone when you work with us, and that's because we will be with you every step of the way. We are a team of friendly and receptive experts interested in seeing you succeed in your role as a cleaning specialist. We're happy to provide you with all the support you need to reach your maximum potential."
  }
];

const REQUIREMENTS = [
  "More than six months of experience in residential, commercial, and/or hotel cleaning services role",
  "Authorised to work in the UK",
  "Clean criminal record (DBS check required)",
  "Fluent in English",
  "Valid driving licence",
  "Technology-savvy",
  "Positive Attitude and Ready to Learn"
];

const FAQS = [
  {
    q: "What will I do on a daily basis?",
    a: "Mopora has been a leader in residential cleaning for years and we are seeking qualified professionals to join our team. Cleaning technicians are to establish rapport with our clients and perform cleaning duties within our residential clients' residence. This will include surface cleaning, vacuuming, mopping, bathroom cleaning etc."
  },
  {
    q: "Will I have to drive to the client's house?",
    a: "Yes, that is correct. Mopora's service area covers major UK cities including London, Edinburgh, Bristol, York, and Manchester. The expectation is that you will be able to accommodate the travel. We provide a convenient working system by letting you work anywhere in our service area though — you can choose to work in areas close to you, so you can travel less and enjoy the convenience that working in your neighbourhood brings."
  },
  {
    q: "How many hours will I work?",
    a: "We provide a seamless and systematic booking system to ensure that tracking your schedule and logistics are easy. We offer flexible schedules so you can work as much or as little as you want. You can simply update your availability in our application."
  },
  {
    q: "What are your health & safety policies?",
    a: "Our health & safety considerations include: Personal protective equipment provided for all cleaners; We have put sanitizing, disinfecting, and cleaning procedures in place; All staff receive mandatory health and safety training and are provided with appropriate PPE at all times."
  }
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-neutral-gray/15 rounded-2xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-mopora-cream/40 transition-colors cursor-pointer"
      >
        <span className="font-semibold text-sm sm:text-base text-primary-charcoal pr-4">{q}</span>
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
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function VideoThumbnail() {
  const [playing, setPlaying] = useState(false);
  // A relevant cleaning YouTube video (professional home cleaning process)
  const videoId = "WGFKy_p3Wb4";

  return (
    <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl border-4 border-white">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
          title="Mopora Professional Cleaning"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      ) : (
        <div
          className="relative w-full h-full cursor-pointer group"
          onClick={() => setPlaying(true)}
        >
          {/* Thumbnail from YouTube */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            alt="Watch Mopora cleaning video"
            className="object-cover w-full h-full"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center shadow-xl transition-all group-hover:scale-110">
              <Play className="w-7 h-7 sm:w-9 sm:h-9 text-accent-terracotta fill-accent-terracotta ml-1" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CareersPage() {
  return (
    <div className="relative bg-[#FCFAF7]">

      {/* ===== HERO — Two Columns: text left, video right ===== */}
      <section className="relative min-h-[520px] flex items-center py-20 md:py-28 bg-primary-charcoal overflow-hidden">
        {/* Background decorative shapes */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-accent-terracotta/10 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute left-[-10%] bottom-0 w-80 h-80 bg-accent-amber/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: Heading & CTA */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta bg-accent-terracotta/10 px-3.5 py-1.5 rounded-full border border-accent-terracotta/20 inline-block">
                Careers
              </span>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08]">
                Why Join our Team?
              </h1>
              <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-md">
                If you enjoy helping people live happier, healthier lives, here is your chance to do what you love and get rewarded for it. We are on the lookout for qualified cleaning professionals who are dedicated and committed to their jobs.
              </p>
              <a
                href="#careers"
                className="inline-flex items-center space-x-2 bg-accent-terracotta text-white font-semibold px-7 py-3.5 rounded-full shadow-md hover:bg-accent-amber transition-colors text-sm"
              >
                <span>Read More</span>
              </a>
            </motion.div>

            {/* Right: Video */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <VideoThumbnail />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ===== BENEFITS — 3 Icon Boxes ===== */}
      <section id="careers" className="py-20 bg-white border-b border-neutral-gray/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-14">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal">
              Here&apos;s Why You&apos;ll Love Working For Us!
            </h2>
            <p className="text-neutral-gray text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              We are on the lookout for qualified cleaning professionals who are dedicated and committed to their jobs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BENEFITS.map((benefit, idx) => {
              const IconComp = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="space-y-5 bg-[#FCFAF7] p-8 rounded-3xl border border-neutral-gray/10 hover:border-accent-terracotta/20 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-accent-terracotta/10 flex items-center justify-center text-accent-terracotta group-hover:bg-accent-terracotta group-hover:text-white transition-colors">
                    <IconComp className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary-charcoal">{benefit.title}</h3>
                  <p className="text-neutral-gray text-sm leading-relaxed">{benefit.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Apply Now button */}
          <div className="text-center mt-12">
            <a
              href="mailto:careers@mopora.co.uk"
              className="inline-flex items-center space-x-2 bg-accent-terracotta text-white font-semibold px-8 py-4 rounded-full shadow-md hover:bg-primary-charcoal transition-colors text-sm"
            >
              <span>Apply Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* ===== APPLICANT REQUIREMENTS ===== */}
      <section className="py-20 bg-[#FCFAF7] border-b border-neutral-gray/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal">
              Applicant Requirements
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-neutral-gray/10 shadow-sm p-8 sm:p-10">
            <ul className="space-y-4">
              {REQUIREMENTS.map((req, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="flex items-start space-x-3.5 text-sm text-neutral-gray font-medium"
                >
                  <div className="w-5 h-5 rounded-full bg-accent-terracotta/15 flex items-center justify-center text-accent-terracotta flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>{req}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 bg-white border-t border-neutral-gray/8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta">FAQ</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal">
              Got A Few Questions?
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
              >
                <FaqItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </div>

          <p className="text-sm text-neutral-gray text-center">
            Have more questions? Or ready to apply?{" "}
            <a href="mailto:careers@mopora.co.uk" className="text-accent-terracotta font-semibold hover:underline">
              Contact Us
            </a>.
          </p>
        </div>
      </section>

      {/* ===== CLOSING CTA ===== */}
      <CTASection
        title="Ready to Apply?"
        description="Submit your application to our hiring department. Let us know your prior background and availability."
        buttonText="Apply Now via Email"
        buttonLink="mailto:careers@mopora.co.uk?subject=Application%20for%20Cleaning%20Position"
      />
    </div>
  );
}
