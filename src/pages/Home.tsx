import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ASSETS, BRAND } from "../types";
import { useInView } from "../hooks/useInView";
import TTSDemo from "../components/TTSDemo";
import PageMeta from "../components/PageMeta";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Section refs for fade-ins
  const [heroRef, heroInView] = useInView<HTMLDivElement>();
  const [gapRef, gapInView] = useInView<HTMLDivElement>();
  const [stepsRef, stepsInView] = useInView<HTMLDivElement>();
  const [whoRef, whoInView] = useInView<HTMLDivElement>();
  const [ctaRef, ctaInView] = useInView<HTMLDivElement>();

  // Mouse parallax tracker (Subtle: limited to 4px displacement)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      setMousePos({ x: x * 4, y: y * 4 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col w-full overflow-hidden">
      <PageMeta
        title="Mikk — Two Avatars, One Real Conversation"
        description="Type your message, theirs types back — speak to each other through expressive 3D avatars, without ever turning on a camera. Join the waitlist."
        canonical="https://mikk.live/"
      />
      
      {/* SECTION A — HERO */}
      <section
        ref={heroRef}
        className={`min-h-screen flex flex-col justify-center items-center pt-28 pb-16 px-6 md:px-14 relative transition-all duration-1000 ${
          heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          {/* Subtle rim-glow behind centerpiece */}
          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] md:w-[480px] h-[320px] md:h-[480px] rounded-full bg-brand-coral/10 blur-[80px] md:blur-[120px] transition-all duration-1000 ${
              isSpeaking ? "scale-125 opacity-40 bg-brand-coral/15" : "scale-100 opacity-20"
            }`}
            style={{
              transform: `translate3d(calc(-50% + ${mousePos.x}px), calc(-50% + ${mousePos.y}px), 0)`
            }}
          />
        </div>

        <div className="max-w-4xl w-full text-center flex flex-col items-center relative z-10">
          
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-6">
            <span className="h-px w-3 bg-brand-coral/45" />
            <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-brand-coral/95">
              A NEW WAY TO BE HEARD
            </span>
            <span className="h-px w-3 bg-brand-coral/45" />
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-[80px] leading-[1.05] tracking-tight text-brand-text mb-6">
            You type. <span className="text-brand-coral font-medium italic">Mikk</span> speaks.
          </h1>

          {/* Subheading */}
          <p className="font-sans text-[15px] md:text-[17px] text-brand-text/75 leading-relaxed max-w-[580px] mb-12">
            Two avatars, one real conversation. You type your message, theirs types back, and you speak to each other through avatars, without ever turning on a camera.
          </p>

          {/* Centerpiece: AVATAR video loops with radial vignette masking and concentric background rings */}
          <div className="relative mb-10 flex items-center justify-center">
            {/* Elegant Concentric Decorative Rings from Elegant Dark Theme, resized to span both circles */}
            <div className="absolute w-[440px] h-[440px] md:w-[680px] md:h-[680px] border border-brand-text/5 rounded-full pointer-events-none animate-radial-pulse" />
            <div className="absolute w-[520px] h-[520px] md:w-[800px] md:h-[800px] border border-brand-text/5 rounded-full pointer-events-none opacity-40" />

            {/* Glowing connecting line on desktop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-0.5 bg-gradient-to-r from-transparent via-brand-coral/40 to-transparent blur-[2px] hidden md:block animate-pulse pointer-events-none z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-px bg-gradient-to-r from-transparent via-brand-coral/60 to-transparent hidden md:block pointer-events-none z-0" />

            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 relative z-10">
              {/* Avatar A (Left/Top) */}
              <div
                className="w-56 h-56 md:w-[280px] md:h-[280px] relative rounded-full overflow-hidden border border-brand-text/5 shadow-2xl bg-brand-panel flex items-center justify-center transition-all duration-500 ease-out animate-soft-drift avatar-mask"
                style={{
                  transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0) ${
                    isSpeaking ? "scale(1.03)" : "scale(1)"
                  }`
                }}
              >
                <video
                  src={ASSETS.AVATAR_LOOP_VIDEO_A}
                  preload="metadata"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-full"
                  style={{
                    filter: "contrast(1.05) brightness(0.95)",
                  }}
                />
                {/* Radial Vignette Overlay to soften edges */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,transparent_45%,rgba(20,16,14,0.65)_100%)] pointer-events-none" />
                
                {/* Ambient speaking indicator halo */}
                {isSpeaking && (
                  <div className="absolute inset-0 rounded-full border border-brand-coral/35 animate-ping opacity-60 pointer-events-none" />
                )}
              </div>

              {/* Avatar B (Right/Bottom) */}
              <div
                className="w-56 h-56 md:w-[280px] md:h-[280px] relative rounded-full overflow-hidden border border-brand-text/5 shadow-2xl bg-brand-panel flex items-center justify-center transition-all duration-500 ease-out animate-soft-drift avatar-mask"
                style={{
                  transform: `translate3d(${-mousePos.x}px, ${-mousePos.y}px, 0) ${
                    isSpeaking ? "scale(1.03)" : "scale(1)"
                  }`
                }}
              >
                <video
                  src={ASSETS.AVATAR_LOOP_VIDEO_B}
                  preload="metadata"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-full"
                  style={{
                    filter: "contrast(1.05) brightness(0.95)",
                  }}
                />
                {/* Radial Vignette Overlay to soften edges */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,transparent_45%,rgba(20,16,14,0.65)_100%)] pointer-events-none" />
                
                {/* Ambient speaking indicator halo */}
                {isSpeaking && (
                  <div className="absolute inset-0 rounded-full border border-brand-coral/35 animate-ping opacity-60 pointer-events-none" />
                )}
              </div>
            </div>
          </div>

          {/* Interactive TTS Demo Strip */}
          <div className="w-full max-w-lg mb-12">
            <TTSDemo onSpeakStateChange={setIsSpeaking} />
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-brand-coral text-[#1c1613] hover:bg-[#e8916e] shadow-[0_4px_24px_rgba(255,138,92,0.25)] font-medium text-[14px] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2 group"
            >
              Join the waitlist
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button
              onClick={() => scrollToSection("gap-section")}
              className="text-[13px] text-brand-text/75 hover:text-brand-coral transition-colors flex items-center gap-1.5 focus:outline-none"
            >
              See how it works <span className="animate-bounce">↓</span>
            </button>
          </div>

        </div>
      </section>

      {/* SECTION B — THE GAP */}
      <section
        id="gap-section"
        ref={gapRef}
        className={`py-32 px-6 md:px-14 bg-brand-panel/30 border-y border-brand-text/5 relative transition-all duration-1000 delay-150 ${
          gapInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="max-w-[640px] mx-auto text-left">
          <span className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-brand-coral/80 block mb-6">
            01 — THE GAP
          </span>
          
          <p className="font-serif text-2xl md:text-3xl italic text-brand-text leading-relaxed mb-6">
            “Every generation inherits a new way to feel close across distances. Yet, we found ourselves stranded between the aggressive intrusion of a video call and the cold brevity of a text message.”
          </p>
          
          <p className="font-sans text-[15px] md:text-[16px] text-brand-text/75 leading-relaxed mb-8">
            Video demands a stage—it asks you to perform, to dress, to tidy your surroundings. Text, on the other hand, strips away the warmth of timing, breath, and gaze. Mikk is built entirely to inhabit that quiet gap.
          </p>
          
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs font-sans font-medium text-brand-coral hover:text-brand-amber transition-colors group"
          >
            Read our full story
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </section>

      {/* SECTION C — HOW IT WORKS */}
      <section
        ref={stepsRef}
        className={`py-32 px-6 md:px-14 relative transition-all duration-1000 ${
          stepsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center md:text-left mb-16">
            <span className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-brand-coral/80 block mb-3">
              02 — HOW IT WORKS
            </span>
            <h2 className="font-serif text-3.5xl md:text-5xl text-brand-text tracking-tight max-w-xl">
              Three steps. Real conversation.
            </h2>
          </div>

          {/* Two-column chat simulation grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-0 gap-y-16 relative md:mt-20">
            
            {/* Center vertical divider */}
            <div className="hidden md:block absolute top-12 bottom-0 left-1/2 -translate-x-1/2 w-px bg-brand-text/10" />

            {/* Column 1 - Left */}
            <div className="flex flex-col items-center md:items-end md:pr-16 lg:pr-24 relative z-10">
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden mb-16 shadow-2xl shadow-brand-coral/10 border border-brand-text/5 bg-brand-panel relative">
                <div className="absolute inset-0 bg-brand-coral/10 mix-blend-overlay pointer-events-none" />
                <img src={ASSETS.HOW_IT_WORKS_AVATAR_1} className="w-full h-full object-cover grayscale-[0.2]" alt="Your avatar" />
              </div>

              <div className="flex flex-col items-center md:items-end text-center md:text-right gap-3 mb-16 max-w-xs">
                <span className="font-serif text-3xl md:text-4xl text-brand-coral font-medium">01</span>
                <p className="font-sans text-[14px] md:text-[16px] text-brand-text/70 leading-relaxed">
                  You type your message, naturally, no pressure to perform.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-end text-center md:text-right gap-3 mb-16 max-w-xs" style={{ transitionDelay: "150ms" }}>
                <span className="font-serif text-3xl md:text-4xl text-brand-coral font-medium">02</span>
                <p className="font-sans text-[14px] md:text-[16px] text-brand-text/70 leading-relaxed">
                  Your avatar reads it — emotion and context, under 200ms.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-end text-center md:text-right gap-3 max-w-xs" style={{ transitionDelay: "300ms" }}>
                <span className="font-serif text-3xl md:text-4xl text-brand-coral font-medium">03</span>
                <p className="font-sans text-[14px] md:text-[16px] text-brand-text/70 leading-relaxed">
                  It speaks to them — voice, lip-sync, expression.
                </p>
              </div>
            </div>

            {/* Column 2 - Right */}
            <div className="flex flex-col items-center md:items-start md:pl-16 lg:pl-24 relative z-10 md:mt-0">
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden mb-16 shadow-2xl shadow-brand-amber/10 border border-brand-text/5 bg-brand-panel relative">
                <div className="absolute inset-0 bg-brand-amber/10 mix-blend-overlay pointer-events-none" />
                <img src={ASSETS.HOW_IT_WORKS_AVATAR_2} className="w-full h-full object-cover grayscale-[0.2]" alt="Their avatar" />
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3 mb-16 max-w-xs" style={{ transitionDelay: "100ms" }}>
                <span className="font-serif text-3xl md:text-4xl text-brand-amber font-medium">01</span>
                <p className="font-sans text-[14px] md:text-[16px] text-brand-text/70 leading-relaxed">
                  They read your avatar's delivery, live.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3 mb-16 max-w-xs" style={{ transitionDelay: "250ms" }}>
                <span className="font-serif text-3xl md:text-4xl text-brand-amber font-medium">02</span>
                <p className="font-sans text-[14px] md:text-[16px] text-brand-text/70 leading-relaxed">
                  They type back.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3 max-w-xs" style={{ transitionDelay: "400ms" }}>
                <span className="font-serif text-3xl md:text-4xl text-brand-amber font-medium">03</span>
                <p className="font-sans text-[14px] md:text-[16px] text-brand-text/70 leading-relaxed">
                  Their avatar speaks it to you — same screen, same moment.
                </p>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* SECTION D — WHO IT'S FOR */}
      <section
        ref={whoRef}
        className={`py-32 px-6 md:px-14 bg-[#1c1613]/50 border-y border-brand-text/5 relative overflow-hidden transition-all duration-1000 ${
          whoInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-brand-coral/80 block mb-4">
            03 — WHO IT'S FOR
          </span>
          
          <h2 className="font-serif text-3.5xl md:text-5xl text-brand-text tracking-tight max-w-2xl mb-12">
            Built for the ones who want to express without being exposed
          </h2>

          {/* Hashtag floating tag cloud (with slight offset drifts) */}
          <div className="flex flex-wrap justify-center gap-3.5 max-w-3xl mb-12">
            {[
              { text: "#introverts", drift: "animate-soft-drift" },
              { text: "#deep-thinkers", drift: "", coral: true },
              { text: "#writers-room", drift: "" },
              { text: "#readers", drift: "animate-breathe" },
              { text: "#coders", drift: "" },
              { text: "#slow-talkers", drift: "" },
              { text: "#philosophers", drift: "animate-soft-drift", coral: true },
              { text: "#socially-anxious", drift: "" },
              { text: "#creators", drift: "" },
              { text: "#quiet-minds", drift: "animate-breathe" }
            ].map((tag, idx) => (
              <span
                key={idx}
                className={`text-[12px] md:text-sm font-sans px-4 py-2 rounded-full border transition-all duration-300 ${
                  tag.drift
                } ${
                  tag.coral 
                    ? "border-brand-coral/50 text-brand-coral bg-brand-coral/5 shadow-[0_0_15px_rgba(255,138,92,0.1)]" 
                    : "border-brand-text/10 text-brand-text/65 hover:border-brand-coral/30 hover:text-brand-text"
                }`}
              >
                {tag.text}
              </span>
            ))}
          </div>

          <p className="font-sans text-[15px] text-brand-text/75 leading-relaxed max-w-xl">
            Mikk matches you in 1-on-1 rooms based on mutual philosophy, creative interests, or conversational speeds. Discover real human beings who prefer depth over prompt pacing.
          </p>
        </div>
      </section>

      {/* SECTION E — CLOSING CTA */}
      <section
        ref={ctaRef}
        className={`py-36 px-6 md:px-14 relative overflow-hidden text-center flex flex-col items-center transition-all duration-1000 ${
          ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Soft, huge background pulse */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,138,92,0.035)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="max-w-3xl relative z-10">
          <p className="font-serif text-3.5xl md:text-5xl italic text-brand-text tracking-tight leading-relaxed mb-12">
            “{BRAND.tagline}”
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3.5 px-9 py-4 rounded-full border border-brand-coral/50 hover:border-brand-coral hover:bg-brand-coral/5 hover:shadow-[0_0_30px_rgba(255,138,92,0.18)] font-sans text-sm tracking-wide text-brand-text transition-all duration-500 ease-out"
          >
            Request access invitation
            <ArrowRight className="h-4.5 w-4.5 text-brand-coral" />
          </Link>
        </div>
      </section>

    </div>
  );
}
