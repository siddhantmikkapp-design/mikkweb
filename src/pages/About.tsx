import React from "react";
import { Link } from "react-router-dom";
import { BRAND, ASSETS } from "../types";
import { useInView } from "../hooks/useInView";
import PageMeta from "../components/PageMeta";
import { ArrowRight, BookOpen } from "lucide-react";

export default function About() {
  const [sec1Ref, sec1InView] = useInView<HTMLDivElement>();
  const [sec2Ref, sec2InView] = useInView<HTMLDivElement>();
  const [sec3Ref, sec3InView] = useInView<HTMLDivElement>();
  const [sec4Ref, sec4InView] = useInView<HTMLDivElement>();
  const [sec5Ref, sec5InView] = useInView<HTMLDivElement>();

  return (
    <div className="pt-32 pb-24 px-6 md:px-14 flex flex-col items-center">
      <PageMeta
        title="About Mikk — A Different Register of Speech"
        description="The story behind Mikk, why we built a conversation platform for people who'd rather express than expose themselves."
        canonical="https://mikk.live/about"
      />
      
      {/* Editorial Header */}
      <div className="max-w-[640px] w-full text-left mb-16 md:mb-24">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="h-3.5 w-3.5 text-brand-coral" />
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-brand-muted">
            MANIFESTO & PHILOSOPHY
          </span>
        </div>
        <h1 className="font-serif text-4xl md:text-5.5xl text-brand-text tracking-tight leading-tight">
          A different register of speech.
        </h1>
        <p className="font-sans text-[15px] text-brand-muted/80 mt-4 leading-relaxed">
          The backstory of {BRAND.name}, the technologies that enabled it, and why we refuse to surrender communication to clinical screens.
        </p>
      </div>

      {/* Narrative Essay Column */}
      <div className="max-w-[640px] w-full flex flex-col gap-24 font-sans text-brand-text/80 leading-[1.8] text-[15px] md:text-[16px]">
        
        {/* CHAPTER 1: THE GAP */}
        <section
          ref={sec1Ref}
          className={`transition-all duration-1000 ease-out flex flex-col ${
            sec1InView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-[10px] font-mono tracking-[0.2em] text-brand-coral uppercase mb-2">
            01 — THE GAP
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-brand-text tracking-tight mb-6">
            The Gap Nobody Filled
          </h2>
          <div className="flex flex-col gap-5">
            <p>
              Every communication medium ever designed forces a compromise. In the golden age of written letters, we traded speed for reflection. When phone calls became ubiquitous, we swapped preparation for immediate auditory texture. And then came the digital split.
            </p>
            <p>
              Today, we are expected to live either on stage or in the icebox. Video calls demand our faces, our cameras, our immediate physical backgrounds, and our continuous social performance. It is an exhausting medium designed for boardrooms and extroverts.
            </p>
            <p>
              On the other end, text messages have become freezing cold, flat containers. We tap out symbols in dry bubbles, stripping away the breath, the rising octave, the micro-pause, and the earnest gaze that make speech vulnerable.
            </p>
          </div>

          {/* Large Pull-Quote pause */}
          <div className="my-10 pl-6 border-l-2 border-brand-coral/40 py-2">
            <p className="font-serif text-xl md:text-2xl italic text-brand-text/95 leading-relaxed">
              Mikk is built precisely for that gap.
            </p>
          </div>
        </section>

        {/* CHAPTER 2: WHAT MIKK IS */}
        <section
          ref={sec2Ref}
          className={`transition-all duration-1000 ease-out flex flex-col ${
            sec2InView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-[10px] font-mono tracking-[0.2em] text-brand-coral uppercase mb-2">
            02 — WHAT MIKK IS
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-brand-text tracking-tight mb-6">
            What Mikk Is
          </h2>
          <div className="flex flex-col gap-5">
            <p>
              Mikk is a highly focused 1-on-1 communication space. Instead of broadcasting your raw camera feed, you speak through an expressive, high-fidelity 3D avatar. This avatar is not a gaming caricature; it is a meticulously sculpted, soft-focus presence designed to transmit human posture.
            </p>
            <p>
              When you compose and send a message, Mikk’s underlying emotion-mapping architecture parses your text for tone, phrasing context, and emphasis in under 200 milliseconds.
            </p>
            <p>
              Your avatar then speaks your text back to your partner. It utilizes real-time speech synthesis configured with natural pauses, realistic lip-synchronization, and deep facial Expressions. You are seen, heard, and deeply felt—all without ever feeling exposed.
            </p>
          </div>

          {/* Embedded soft-lit portrait image */}
          <div className="my-10 relative group rounded-2xl overflow-hidden border border-brand-text/5 shadow-lg bg-brand-panel">
            <video
              src={ASSETS.ABOUT_VIDEO}
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              poster={ASSETS.OG_IMAGE}
              className="w-full aspect-video md:h-[400px] object-cover opacity-85 hover:opacity-100 transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14100e]/80 via-transparent to-transparent pointer-events-none" />
          </div>
        </section>

        {/* CHAPTER 3: WHO IT'S FOR */}
        <section
          ref={sec3Ref}
          className={`transition-all duration-1000 ease-out flex flex-col ${
            sec3InView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-[10px] font-mono tracking-[0.2em] text-brand-coral uppercase mb-2">
            03 — WHO IT'S FOR
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-brand-text tracking-tight mb-6">
            Who It's For
          </h2>
          <div className="flex flex-col gap-5">
            <p>
              We built this for the quiet minds, the introverts, the readers, and the ones who naturally formulate thoughts in paragraphs. It is for coders who prefer slow, dense conceptual exchanges over snappy alerts; creators who wish to establish genuine presence without turning on their vanity mirrors; and deep thinkers who value emotional texture.
            </p>
            <p>
              Instead of infinite swipes, Mikk relies on hashtag-based philosophical alignment. You post quiet, text-only conversation prompts about things that consume you. When matched, you step into a shared room where the pacing is calm, the background noise is silent, and you speak back and forth at the speed of letters.
            </p>
          </div>
        </section>

        {/* CHAPTER 4: WHY WE BUILT IT */}
        <section
          ref={sec4Ref}
          className={`transition-all duration-1000 ease-out flex flex-col ${
            sec4InView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-[10px] font-mono tracking-[0.2em] text-brand-coral uppercase mb-2">
            04 — WHY WE BUILT IT
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-brand-text tracking-tight mb-6">
            Why We Built It
          </h2>
          <div className="flex flex-col gap-5">
            <p>
              We didn’t launch {BRAND.name} because we read a market analysis report on digital burnout. We built it because we were our own users. We were tired of exiting video meetings feeling visually exhausted, yet dreading our text threads which made us feel lonely.
            </p>
            <p>
              For three years, our team labored in silence to solve one extremely difficult problem: making 3D avatar animation, neural voice synthesis, and micro-expression mapping execute in under a quarter of a second on standard networks. We designed it to feel as responsive and reliable as WhatsApp, yet as deep as a physical study room.
            </p>
          </div>

          <div className="my-8 text-center bg-brand-panel/30 border border-brand-text/5 p-6 rounded-xl">
            <p className="font-serif text-lg md:text-xl italic text-brand-text/95">
              “We built Mikk because we needed it. And we think a lot of you do too.”
            </p>
          </div>
        </section>

        {/* CHAPTER 5: THE BELIEF */}
        <section
          ref={sec5Ref}
          className={`transition-all duration-1000 ease-out flex flex-col items-center ${
            sec5InView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-[10px] font-mono tracking-[0.2em] text-brand-coral uppercase mb-2 block w-full text-left">
            05 — THE BELIEF
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-brand-text tracking-tight mb-6 w-full text-left">
            The Belief Behind It
          </h2>
          <div className="flex flex-col gap-5 mb-16">
            <p>
              We refuse to believe that the future of connection lies in gamifying our identities or hardening our shields. We believe that technology should serve to lower the tax of expressing our authentic self, protecting our privacy while transmitting our deep warmth.
            </p>
            <p>
              We believe communication is sacred, expression is human, and that a quiet conversation in a warm room can change the trajectory of someone's day.
            </p>
          </div>

          {/* Emotional peak line of the page */}
          <div className="relative py-12 px-6 w-full flex items-center justify-center border-t border-brand-text/5">
            {/* Soft glowing rim behind centered text */}
            <div className="absolute w-44 h-44 rounded-full bg-brand-coral/15 blur-[60px] animate-radial-pulse pointer-events-none" />
            
            <p className="font-serif text-2xl md:text-3.5xl italic text-brand-text text-center leading-relaxed relative z-10 max-w-lg">
              “That technology should make us feel more human — not less.”
            </p>
          </div>
        </section>

        {/* Call to action to Contact */}
        <div className="mt-8 pt-8 border-t border-brand-text/5 flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-brand-coral/30 hover:border-brand-coral/80 text-brand-text text-sm transition-all duration-300 hover:bg-brand-coral/5"
          >
            Get in touch with us
            <ArrowRight className="h-4 w-4 text-brand-coral" />
          </Link>
        </div>

      </div>
    </div>
  );
}
