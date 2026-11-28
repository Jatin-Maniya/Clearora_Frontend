"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Phone, Mail, MapPin, ArrowRight } from "lucide-react";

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

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/login") return null;

  return (
    <footer className="bg-primary-navy text-clearora-bg pt-16 pb-8 border-t border-neutral-gray/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1: Brand & CTA */}
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center space-x-3 group bg-white p-3 rounded-xl shadow-md">
              {/* <div className="w-10 h-10 overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
                <img src="/logo.jpg" alt="Clearora Logo" className="w-full h-full object-contain" />
              </div> */}
              <div className="h-10 flex items-center group-hover:opacity-80 transition-opacity">
                <img src="/logo002.webp" alt="Clearora" className="h-full w-auto object-contain" />
              </div>
            </Link>
            <p className="text-neutral-gray text-sm leading-relaxed">
              Premium professional cleaning services designed to bring warmth, shine, and complete relaxation back into your home. Experience the Clearora difference today.
            </p>
            <div>
              <Link
                href="/services"
                className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-accent-teal to-accent-teal-light hover:opacity-95 text-white px-5 py-3 rounded-full transition-all shadow-md hover:shadow-lg"
              >
                <span>Book a Cleaner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Column 2: Company Links */}
          <div>
            <h4 className="font-display font-semibold text-white tracking-wide mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent-teal">
              Company
            </h4>
            <ul className="space-y-3.5 text-sm text-neutral-gray">
              <li>
                <Link href="/about" className="hover:text-accent-teal-light transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent-teal-light transition-colors">Frequently Asked Questions</Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-accent-teal-light transition-colors">Careers & Hiring</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent-teal-light transition-colors">Our Blog & Tips</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent-teal-light transition-colors">Contact Our Team</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services Links */}
          <div>
            <h4 className="font-display font-semibold text-white tracking-wide mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent-teal">
              Our Services
            </h4>
            <ul className="space-y-3.5 text-sm text-neutral-gray">
              <li>
                <Link href="/services/regular-home-cleaning" className="hover:text-accent-teal-light transition-colors">Regular Home Cleaning</Link>
              </li>
              <li>
                <Link href="/services/deep-cleaning" className="hover:text-accent-teal-light transition-colors">Deep Cleaning Packages</Link>
              </li>
              <li>
                <Link href="/services/move-in-cleaning" className="hover:text-accent-teal-light transition-colors">Move-In Cleaning</Link>
              </li>
              <li>
                <Link href="/services/move-out-cleaning" className="hover:text-accent-teal-light transition-colors">Move-Out Cleaning</Link>
              </li>
              <li>
                <Link href="/services/commercial-office-cleaning" className="hover:text-accent-teal-light transition-colors">Office & Commercial Cleaning</Link>
              </li>
              <li>
                <Link href="/services/recurring-cleaning" className="hover:text-accent-teal-light transition-colors">Recurring Cleaning</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Socials */}
          <div className="space-y-6">
            <h4 className="font-display font-semibold text-white tracking-wide mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent-teal">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-sm text-neutral-gray">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-accent-teal mt-0.5 flex-shrink-0" />
                <div>
                  <span>Office 401, Premium Business Hub, London, EC1A 1BB, UK</span>
                  <span className="block text-xs text-neutral-gray/80 mt-1">
                    Service Areas: London, Edinburgh, Bristol, York &amp; Manchester
                  </span>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-accent-teal flex-shrink-0" />
                <a href="tel:+18005550199" className="hover:text-accent-teal-light transition-colors">+1 (800) 555-0199</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-accent-teal flex-shrink-0" />
                <a href="mailto:support@clearora.ca" className="hover:text-accent-teal-light transition-colors">support@clearora.ca</a>
              </li>
            </ul>
            <div className="pt-4 border-t border-neutral-gray/10 flex items-center space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-neutral-gray/10 hover:bg-gradient-to-tr hover:from-accent-teal hover:to-accent-teal-light flex items-center justify-center transition-all group">
                <FacebookIcon className="w-4 h-4 text-neutral-gray group-hover:text-white transition-colors" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-neutral-gray/10 hover:bg-gradient-to-tr hover:from-accent-teal hover:to-accent-teal-light flex items-center justify-center transition-all group">
                <InstagramIcon className="w-4 h-4 text-neutral-gray group-hover:text-white transition-colors" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-neutral-gray/10 hover:bg-gradient-to-tr hover:from-accent-teal hover:to-accent-teal-light flex items-center justify-center transition-all group">
                <LinkedinIcon className="w-4 h-4 text-neutral-gray group-hover:text-white transition-colors" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-neutral-gray/10 hover:bg-gradient-to-tr hover:from-accent-teal hover:to-accent-teal-light flex items-center justify-center transition-all group">
                <TwitterIcon className="w-4 h-4 text-neutral-gray group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-gray/10 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-gray">
          <p>© {new Date().getFullYear()} Clearora Cleaning Services Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link href="/privacy" className="hover:text-accent-teal-light transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent-teal-light transition-colors">Terms &amp; Conditions</Link>
            <Link href="/gift-certificate" className="hover:text-accent-teal-light transition-colors">Gift Certificates</Link>
            <Link href="/faq" className="hover:text-accent-teal-light transition-colors">Help Center</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
