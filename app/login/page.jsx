"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft, Mail, Lock } from "lucide-react";
import { validateEmailField, validateMinText } from "@/lib/formValidation";
import FieldError from "@/components/FieldError";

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
    />
  </svg>
);

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    const emailErr = validateEmailField(email);
    if (emailErr) errors.email = emailErr;
    const passErr = validateMinText(password, 6, "Password");
    if (passErr) errors.password = passErr;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Sign in simulated successfully!");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] flex flex-col justify-between">
      
      {/* Header */}
      <header className="bg-white border-b border-neutral-gray/10 py-4 px-6 sm:px-12 flex justify-between items-center shadow-sm">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-teal to-accent-teal-light flex items-center justify-center shadow-md p-1.5 text-white group-hover:scale-105 transition-transform">
            <ClearoraLogoIcon className="w-full h-full text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-primary-navy">
            Clearora
          </span>
        </Link>
        <Link 
          href="/login" 
          className="text-sm font-semibold text-accent-teal hover:text-accent-teal-light transition-colors"
        >
          Sign In
        </Link>
      </header>

      {/* Main Login Card */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-6">
          <div className="bg-white border border-neutral-gray/10 rounded-2xl shadow-xl p-8 sm:p-10 space-y-6">
            
            {/* Title / Info */}
            <div className="space-y-2">
              <h2 className="font-display font-bold text-3xl text-primary-navy text-left">
                Sign In
              </h2>
              <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed text-left">
                Sign in to track your Booking, Reschedule, manage Add-ons, and more.
              </p>
            </div>

            {/* Login Form */}
            <form noValidate onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide">
                  Email:
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-neutral-gray/50">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setFieldErrors((prev) => (prev.email ? { ...prev, email: "" } : prev));
                    }}
                    placeholder="Enter your Email"
                    className={`w-full bg-white border rounded-lg pl-10 pr-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors ${fieldErrors.email ? "border-red-500" : "border-neutral-gray/20"}`}
                  />
                </div>
                <FieldError message={fieldErrors.email} />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-neutral-gray tracking-wide">
                  Password:
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-neutral-gray/50">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setFieldErrors((prev) => (prev.password ? { ...prev, password: "" } : prev));
                    }}
                    placeholder="Enter your Password"
                    className={`w-full bg-white border rounded-lg pl-10 pr-4 py-2.5 text-sm text-primary-navy focus:outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors ${fieldErrors.password ? "border-red-500" : "border-neutral-gray/20"}`}
                  />
                </div>
                <FieldError message={fieldErrors.password} />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-accent-teal to-accent-teal-light text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all text-sm cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <span>Signing In...</span>
                ) : (
                  <>
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Under-Card Link Options */}
          <div className="text-center space-y-3">
            <p className="text-neutral-gray text-xs sm:text-sm">
              Don&apos;t have an account?{" "}
              <Link 
                href="/book-now" 
                className="text-accent-teal hover:text-accent-teal-light font-semibold transition-colors underline"
              >
                Sign Up now
              </Link>
              , it takes just a few seconds.
            </p>
            <Link 
              href="#forgot-password" 
              className="block text-xs sm:text-sm text-accent-teal hover:text-accent-teal-light transition-colors font-medium hover:underline"
            >
              Forgot your password?
            </Link>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-neutral-gray/10 text-center text-xs text-neutral-gray">
        &copy; {new Date().getFullYear()} Clearora
      </footer>

    </div>
  );
}
