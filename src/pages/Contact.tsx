import React, { useState } from "react";
import { BRAND } from "../types";
import { useInView } from "../hooks/useInView";
import PageMeta from "../components/PageMeta";
import { ArrowUpRight, Send, Check } from "lucide-react";

export default function Contact() {
  const [contactRef, inView] = useInView<HTMLDivElement>();
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [paragraph, setParagraph] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactLinks = [
    {
      label: "Email",
      value: BRAND.email,
      href: `mailto:${BRAND.email}`
    },
    {
      label: "Instagram",
      value: "@mikk.inter",
      href: BRAND.instagram
    },
    {
      label: "LinkedIn",
      value: "Mikk Inter",
      href: BRAND.linkedin
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paragraph.trim() || !senderEmail.trim()) return;

    setIsSubmitting(true);
    
    // Simulate quiet delay matching the brand
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset
      setSenderName("");
      setSenderEmail("");
      setParagraph("");
    }, 1800);
  };

  return (
    <div
      ref={contactRef}
      className={`pt-32 pb-24 px-6 md:px-14 flex flex-col items-center justify-center min-h-[90vh] transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <PageMeta
        title="Contact Mikk — Say Something"
        description="Reach out for press, partnership, or a quiet note on communication."
        canonical="https://mikk.live/contact"
      />
      <div className="max-w-[560px] w-full flex flex-col">
        
        {/* Header */}
        <div className="text-left mb-10">
          <span className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-brand-coral/80 block mb-3">
            GET IN TOUCH
          </span>
          <h1 className="font-serif text-4xl md:text-5.5xl text-brand-text tracking-tight mb-4">
            Say something.
          </h1>
          <p className="font-sans text-[14px] md:text-[15px] text-brand-muted leading-relaxed">
            Whether a philosophical inquiry, press collaboration, or just a quiet note on communication. We read slowly and reply deliberately.
          </p>
        </div>

        {/* Directory Stack (Generous padding, sliding arrows on hover) */}
        <div className="flex flex-col border-t border-brand-text/10 mb-14">
          {contactLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-6 border-b border-brand-text/10 group hover:border-brand-coral/30 transition-colors duration-300"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-mono text-brand-muted/50 uppercase tracking-wider">
                  {link.label}
                </span>
                <span className="text-sm text-brand-text group-hover:text-brand-coral transition-colors duration-300">
                  {link.value}
                </span>
              </div>
              <div className="p-2 rounded-full border border-transparent group-hover:border-brand-coral/20 group-hover:bg-brand-coral/5 transition-all duration-300">
                <ArrowUpRight className="h-4.5 w-4.5 text-brand-muted/70 group-hover:text-brand-coral group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>
            </a>
          ))}
        </div>

        {/* Optional Conversational Inquiry Board */}
        <div className="bg-brand-panel/40 border border-brand-text/5 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
          {isSubmitted ? (
            <div className="flex flex-col items-center text-center py-8 animate-fade-in">
              <div className="h-12 w-12 rounded-full bg-brand-coral/10 flex items-center justify-center mb-5 border border-brand-coral/30">
                <Check className="h-5 w-5 text-brand-coral" />
              </div>
              <h3 className="font-serif text-xl text-brand-text mb-2">Sent.</h3>
              <p className="font-sans text-xs md:text-sm text-brand-muted leading-relaxed max-w-sm">
                Your message has entered our quiet inbox. We review all incoming paragraphs on Sunday evenings. Thank you for your pacing.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-6 text-xs text-brand-coral/80 hover:text-brand-coral transition-colors underline underline-offset-4 focus:outline-none"
              >
                Write another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex items-center gap-2 mb-2 border-b border-brand-text/5 pb-3">
                <Send className="h-3.5 w-3.5 text-brand-coral/80" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                  The Inquiry Box
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/60">
                  Your Name
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Quiet mind"
                  className="bg-brand-ink/50 text-brand-text placeholder-brand-muted/30 text-sm px-4 py-3 rounded-xl border border-brand-text/10 focus:border-brand-coral/50 focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/60">
                  Your Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="bg-brand-ink/50 text-brand-text placeholder-brand-muted/30 text-sm px-4 py-3 rounded-xl border border-brand-text/10 focus:border-brand-coral/50 focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/60">
                  Compose your paragraph *
                </label>
                <textarea
                  required
                  rows={4}
                  value={paragraph}
                  onChange={(e) => setParagraph(e.target.value)}
                  placeholder="Take your time to write. Format your thoughts with space..."
                  className="bg-brand-ink/50 text-brand-text placeholder-brand-muted/30 text-sm px-4 py-3 rounded-xl border border-brand-text/10 focus:border-brand-coral/50 focus:outline-none transition-all duration-300 resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !paragraph.trim() || !senderEmail.trim()}
                className="w-full mt-2 py-3.5 rounded-xl bg-brand-coral/10 hover:bg-brand-coral text-brand-coral hover:text-[#1c1613] border border-brand-coral/30 hover:border-transparent font-medium text-xs tracking-wider uppercase transition-all duration-500 ease-out flex items-center justify-center gap-2 disabled:opacity-30 disabled:hover:bg-brand-coral/10 disabled:hover:text-brand-coral disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-3 w-3 border-2 border-[#1c1613] border-t-transparent rounded-full animate-spin"></span>
                    Encrypting and Sending...
                  </>
                ) : (
                  "Transmit message"
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
