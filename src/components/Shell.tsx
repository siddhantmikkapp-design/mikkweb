import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { BRAND } from "../types";
import { useIsMobile } from "../hooks/useIsMobile";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface ShellProps {
  children: React.ReactNode;
}

export default function Shell({ children }: ShellProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isMobile = useIsMobile();

  // Scroll handler for navbar fade
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-brand-ink text-brand-text relative selection:bg-brand-coral/30 selection:text-brand-text">
      {/* Film Grain background overlay */}
      <div className="grain-overlay" />

      {/* Persistent Navigation */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? "bg-[#14100e]/85 backdrop-blur-xl border-b border-brand-text/5 py-4 md:py-5"
            : "bg-transparent py-6 md:py-8"
        } px-5 md:px-14`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Wordmark + Waveform Icon */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="font-serif text-2xl tracking-tight text-brand-text group-hover:text-brand-coral transition-colors duration-300">
              {BRAND.name.toLowerCase()}
            </span>
            <div className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 bg-brand-coral rounded-full animate-waveform-idle" style={{ height: "100%", animationDelay: "0s" }}></span>
              <span className="w-0.5 bg-brand-coral rounded-full animate-waveform-idle" style={{ height: "60%", animationDelay: "0.2s" }}></span>
              <span className="w-0.5 bg-brand-coral rounded-full animate-waveform-idle" style={{ height: "80%", animationDelay: "0.4s" }}></span>
              <span className="w-0.5 bg-brand-coral rounded-full animate-waveform-idle" style={{ height: "40%", animationDelay: "0.6s" }}></span>
            </div>
          </Link>

          {/* Right: Desktop Nav Links */}
          {!isMobile ? (
            <div className="flex items-center gap-10">
              <div className="flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-[13px] font-sans transition-all duration-300 hover:text-brand-coral underline-offset-4 ${
                      location.pathname === link.path
                        ? "text-brand-coral underline decoration-brand-coral/50"
                        : "text-brand-text/75 hover:underline decoration-brand-coral"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* Waitlist CTA button with outline and soft glow on hover */}
              <Link
                to="/contact"
                className="text-[13px] px-5 py-2.5 rounded-full border border-brand-coral/30 hover:border-brand-coral/80 hover:bg-brand-coral/5 hover:shadow-[0_0_20px_rgba(255,138,92,0.15)] text-brand-text transition-all duration-500 ease-out font-sans relative overflow-hidden group"
              >
                <span className="relative z-10">Join the waitlist</span>
              </Link>
            </div>
          ) : (
            /* Mobile Navigation Toggle (Custom mini waveform menu icon) */
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex flex-col justify-between h-3.5 w-6 group cursor-pointer focus:outline-none"
              aria-label="Open navigation menu"
            >
              <span className="h-0.5 bg-brand-text w-full transition-all duration-300 origin-right rounded-full group-hover:bg-brand-coral"></span>
              <span className="h-0.5 bg-brand-text w-4/5 transition-all duration-300 origin-right rounded-full group-hover:bg-brand-coral"></span>
              <span className="h-0.5 bg-brand-text w-3/5 transition-all duration-300 origin-right rounded-full group-hover:bg-brand-coral"></span>
            </button>
          )}
        </div>
      </nav>

      {/* Full-screen mobile overlay menu */}
      {isMobile && mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#14100e] z-[100] flex flex-col p-6 animate-fade-in">
          {/* Mobile menu grain background */}
          <div className="grain-overlay" />

          {/* Top Row: Wordmark & Close Icon */}
          <div className="flex items-center justify-between py-4">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="font-serif text-2.5xl tracking-tight text-brand-text">
              {BRAND.name.toLowerCase()}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 text-brand-text hover:text-brand-coral transition-colors duration-200"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Center Links */}
          <div className="flex-1 flex flex-col justify-center gap-8 px-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-4xl text-left hover:text-brand-coral transition-colors duration-300"
            >
              home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-4xl text-left hover:text-brand-coral transition-colors duration-300"
              >
                {link.name.toLowerCase()}
              </Link>
            ))}
            
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-6 inline-block w-fit font-sans text-sm px-6 py-3.5 rounded-full border border-brand-coral/40 text-brand-coral hover:bg-brand-coral/5 transition-colors duration-300"
            >
              Join the waitlist →
            </Link>
          </div>

          {/* Bottom Footer Info */}
          <div className="pt-8 border-t border-brand-text/5 flex flex-col gap-2 px-4">
            <p className="font-serif text-sm italic text-brand-muted/80">{BRAND.tagline}</p>
            <p className="text-xs font-mono text-brand-muted/40 mt-2">© 2026 Mikk. All rights reserved.</p>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col relative z-10">
        {children}
      </main>

      {/* Persistent Editorial Footer */}
      <footer className="bg-brand-panel border-t border-brand-text/5 mt-auto pt-16 pb-12 px-6 md:px-14 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 mb-16">
            
            {/* Left Column: Tagline */}
            <div className="flex flex-col justify-between max-w-md">
              <div>
                <Link to="/" className="font-serif text-3xl tracking-tight text-brand-text mb-4 inline-block">
                  {BRAND.name.toLowerCase()}
                </Link>
                <p className="font-serif text-xl md:text-2xl italic tracking-tight text-brand-text/90 leading-relaxed mt-2">
                  “{BRAND.tagline}”
                </p>
              </div>
              <p className="text-xs font-mono text-brand-muted/40 mt-8 hidden md:block">
                Architecting quiet communication spaces. Built with patience.
              </p>
            </div>

            {/* Right Column: Directories */}
            <div className="flex flex-col md:items-end justify-between">
              <div className="flex flex-col gap-4 font-sans text-[13px] tracking-wide">
                <span className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/40 mb-1">
                  Connect & Inquire
                </span>
                
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-brand-text/80 hover:text-brand-coral transition-colors duration-300 flex items-center gap-1 w-fit md:ml-auto group"
                >
                  Email <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">↗</span>
                </a>
                
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-text/80 hover:text-brand-coral transition-colors duration-300 flex items-center gap-1 w-fit md:ml-auto group"
                >
                  Instagram <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">↗</span>
                </a>

                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-text/80 hover:text-brand-coral transition-colors duration-300 flex items-center gap-1 w-fit md:ml-auto group"
                >
                  LinkedIn <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Hairline & Legal links */}
          <div className="border-t border-brand-text/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-brand-muted/40">
            <div>
              <span>© 2026 {BRAND.name}. All rights reserved.</span>
            </div>
            
            <div className="flex items-center gap-6">
              <span className="hover:text-brand-coral transition-colors duration-200 cursor-pointer">Privacy Policy</span>
              <span className="hover:text-brand-coral transition-colors duration-200 cursor-pointer">Terms of Service</span>
              <span className="hover:text-brand-coral transition-colors duration-200 cursor-pointer">System Status</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
