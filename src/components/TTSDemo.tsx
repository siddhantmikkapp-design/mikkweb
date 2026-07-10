import React, { useState, useEffect, useRef } from "react";
import { Mic, Volume2, ArrowRight, Play, Square, Sparkles } from "lucide-react";

interface TTSDemoProps {
  onSpeakStateChange?: (isSpeaking: boolean) => void;
}

export default function TTSDemo({ onSpeakStateChange }: TTSDemoProps) {
  const [text, setText] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechActive, setSpeechActive] = useState(false);
  const [activePreset, setActivePreset] = useState<number | null>(null);
  const [waveformHeights, setWaveformHeights] = useState<number[]>(new Array(14).fill(20));
  const animationRef = useRef<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const presets = [
    "I'm here, listening. Write whenever you're ready.",
    "This is Mikk. It sits in the gap between texting and video calls.",
    "For the ones who think in paragraphs and feel in high definition."
  ];

  // Sync state change with parent if provided
  useEffect(() => {
    if (onSpeakStateChange) {
      onSpeakStateChange(isSpeaking);
    }
  }, [isSpeaking, onSpeakStateChange]);

  // Animate waveform
  useEffect(() => {
    let lastTime = 0;
    const animate = (time: number) => {
      // Limit updates to ~60fps
      if (time - lastTime > 30) {
        lastTime = time;
        if (isSpeaking) {
          // Dynamic, high-energy dancing heights
          setWaveformHeights(prev =>
            prev.map(() => Math.floor(Math.random() * 85) + 15)
          );
        } else if (text.length > 0) {
          // Minor dynamic ripples when typing
          setWaveformHeights(prev =>
            prev.map((h, i) => {
              const pulse = Math.sin(time / 150 + i) * 6 + 18;
              return Math.max(8, Math.min(45, pulse + (Math.random() * 6 - 3)));
            })
          );
        } else {
          // Slow, calm, breathing idle waves
          setWaveformHeights(prev =>
            prev.map((h, i) => {
              const base = Math.sin(time / 600 + i * 0.5) * 8 + 15;
              return Math.max(6, base);
            })
          );
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isSpeaking, text]);

  // Handle cleanups
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  const handleSpeak = (textToSpeak: string, presetIndex: number | null = null) => {
    const speechText = textToSpeak.trim();
    if (!speechText) return;

    // If currently speaking, stop
    if (isSpeaking) {
      handleStop();
      return;
    }

    setIsSpeaking(true);
    setActivePreset(presetIndex);

    // Fallback simulation timer if TTS doesn't start/work
    let simulatedSpeechTimeout: NodeJS.Timeout;
    const fallbackDuration = Math.max(2500, speechText.length * 65);

    // Check if speechSynthesis is supported
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(speechText);
      
      // Try to acquire the best calm voice
      const voices = window.speechSynthesis.getVoices();
      const englishVoices = voices.filter(v => v.lang.startsWith("en"));
      
      // Look for beautiful natural voices
      const selectedVoice = englishVoices.find(
        v => v.name.includes("Natural") || 
             v.name.includes("Google") || 
             v.name.includes("Samantha") ||
             v.name.includes("Daniel")
      ) || englishVoices[0];

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      utterance.pitch = 0.95; // Slightly deeper, calming pitch
      utterance.rate = 0.85;  // Deliberate, relaxed pacing

      utterance.onstart = () => {
        setSpeechActive(true);
        if (timerRef.current) clearTimeout(timerRef.current);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setSpeechActive(false);
        setActivePreset(null);
      };

      utterance.onerror = () => {
        // Fall back to simulation on error
        setSpeechActive(true);
        startSimulation(fallbackDuration);
      };

      window.speechSynthesis.speak(utterance);

      // Set a safety timeout to ensure it terminates even if browser events fail
      timerRef.current = setTimeout(() => {
        if (!speechActive && isSpeaking) {
          startSimulation(fallbackDuration);
        }
      }, 350);
    } else {
      // Browser doesn't support TTS, simulate speaking visually
      startSimulation(fallbackDuration);
    }
  };

  const startSimulation = (duration: number) => {
    setSpeechActive(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsSpeaking(false);
      setSpeechActive(false);
      setActivePreset(null);
    }, duration);
  };

  const handleStop = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsSpeaking(false);
    setSpeechActive(false);
    setActivePreset(null);
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-brand-panel/40 backdrop-blur-md rounded-2xl border border-brand-text/5 p-5 md:p-6 shadow-xl relative z-20">
      <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 w-8 h-8 rounded-full bg-brand-coral/10 blur-xl"></div>
      
      {/* Waveform strip */}
      <div className="flex items-center justify-between mb-5 h-16 bg-brand-ink/40 rounded-xl px-4 border border-brand-text/5">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            {isSpeaking ? (
              <>
                <span className="absolute inline-flex h-2 w-2 rounded-full bg-brand-coral opacity-75 animate-ping"></span>
                <Volume2 className="h-4 w-4 text-brand-coral" />
              </>
            ) : (
              <Mic className="h-4 w-4 text-brand-muted/70" />
            )}
          </div>
          <span className="text-xs font-mono tracking-wider text-brand-muted uppercase">
            {isSpeaking ? "Mikk is speaking" : "Avatar idle"}
          </span>
        </div>
        
        {/* The Waveform Visualizer */}
        <div className="flex items-end gap-1.5 h-10 px-2">
          {waveformHeights.map((height, i) => (
            <div
              key={i}
              className="w-1.5 rounded-full transition-all duration-150"
              style={{
                height: `${height}%`,
                backgroundColor: isSpeaking 
                  ? i % 2 === 0 ? "#ff8a5c" : "#e8c07d"
                  : text.length > 0 
                    ? "rgba(255, 138, 92, 0.45)" 
                    : "rgba(243, 237, 230, 0.15)",
                transformOrigin: "bottom"
              }}
            />
          ))}
        </div>
      </div>

      {/* Interactive text area */}
      <div className="relative flex items-center mb-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && text.trim() && !isSpeaking) {
              handleSpeak(text);
            }
          }}
          disabled={isSpeaking}
          placeholder="Type something and press Enter..."
          className="w-full bg-brand-ink/80 text-brand-text placeholder-brand-muted/40 text-sm pl-4 pr-12 py-3.5 rounded-xl border border-brand-text/10 focus:border-brand-coral/60 focus:outline-none transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        
        <button
          onClick={() => (isSpeaking ? handleStop() : handleSpeak(text))}
          disabled={!text.trim() && !isSpeaking}
          className="absolute right-2 p-2 rounded-lg text-brand-text hover:text-brand-coral transition-colors duration-200 disabled:opacity-20 disabled:hover:text-brand-text"
          aria-label={isSpeaking ? "Stop Speaking" : "Speak Text"}
        >
          {isSpeaking ? (
            <Square className="h-4.5 w-4.5 fill-brand-coral text-brand-coral" />
          ) : (
            <ArrowRight className="h-4.5 w-4.5" />
          )}
        </button>
      </div>

      {/* Suggested interactive presets */}
      <div className="mt-3">
        <div className="flex items-center gap-1.5 mb-2">
          <Sparkles className="h-3 w-3 text-brand-amber/80" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/70">
            Suggested expressions
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {presets.map((preset, index) => {
            const isThisActive = activePreset === index;
            return (
              <button
                key={index}
                onClick={() => handleSpeak(preset, index)}
                disabled={isSpeaking && !isThisActive}
                className={`text-left text-xs px-3 py-2.5 rounded-lg border text-brand-text transition-all duration-300 flex items-center justify-between ${
                  isThisActive
                    ? "bg-brand-coral/10 border-brand-coral/40 text-brand-coral"
                    : isSpeaking
                      ? "bg-brand-panel/10 border-brand-text/5 opacity-30 cursor-not-allowed"
                      : "bg-brand-panel/60 border-brand-text/5 hover:border-brand-coral/30 hover:bg-brand-panel/80"
                }`}
              >
                <span className="line-clamp-1 pr-2">{preset}</span>
                <Play className={`h-3 w-3 shrink-0 ${isThisActive ? "text-brand-coral fill-brand-coral" : "text-brand-muted"}`} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
