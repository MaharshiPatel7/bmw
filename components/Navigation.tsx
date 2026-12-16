"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, ArrowUpRight, Menu, X } from "lucide-react";
import { BMW_MODEL, NAV_CHAPTERS } from "@/data/bmwData";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface NavigationProps {
  onOpenCommission: () => void;
}

export default function Navigation({ onOpenCommission }: NavigationProps) {
  const { scrollToSection, scrollProgress } = useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<string>("00 · Prelude");
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    NAV_CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveChapter(`${ch.num} · ${ch.label}`);
            }
          });
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Optional Web Audio API P60B40 V8 + straight-cut gear harmonic synthesizer
  const toggleSound = () => {
    if (!soundOn) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioCtx();
          const master = ctx.createGain();
          master.gain.value = 0.038;
          master.connect(ctx.destination);

          const freqs = [58, 116, 232];
          freqs.forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            osc.type = idx === 2 ? "sine" : "sawtooth";
            osc.frequency.value = f;
            filter.type = "lowpass";
            filter.frequency.value = idx === 2 ? 420 : 220;
            osc.connect(filter);
            filter.connect(master);
            osc.start();
          });

          audioCtxRef.current = ctx;
          gainRef.current = master;
        } else if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        if (gainRef.current && audioCtxRef.current) {
          gainRef.current.gain.setTargetAtTime(
            0.038,
            audioCtxRef.current.currentTime,
            0.25
          );
        }
        setSoundOn(true);
      } catch {
        setSoundOn(false);
      }
    } else {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(
          0.0,
          audioCtxRef.current.currentTime,
          0.2
        );
      }
      setSoundOn(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handleNavigate = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-obsidian/75 border-b hairline-silver">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          {/* BMW Motorsport Emblem */}
          <button
            type="button"
            onClick={() => handleNavigate("hero")}
            className="flex items-center gap-3 text-left group cursor-pointer"
            data-cursor="TOP"
          >
            <svg
              viewBox="0 0 64 26"
              className="w-10 h-auto"
              fill="none"
              aria-hidden="true"
            >
              <path d="M4 22 L15 4 H23 L12 22 Z" fill="#1e88ff" />
              <path d="M16 22 L27 4 H35 L24 22 Z" fill="#0057b8" />
              <path d="M28 22 L39 4 H47 L36 22 Z" fill="#e11d48" />
            </svg>
            <div className="leading-none">
              <span className="block font-display text-sm md:text-base tracking-[0.22em] uppercase text-platinum">
                {BMW_MODEL.brand}
              </span>
              <span className="block font-mono text-[9px] tracking-[0.3em] uppercase text-electric-blue mt-0.5">
                {BMW_MODEL.model}
              </span>
            </div>
          </button>

          {/* Center Chapter Indicator */}
          <div className="hidden lg:flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-blue animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-silver">
              {activeChapter}
            </span>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 md:gap-4">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? "Mute V8 acoustic audio" : "Play V8 acoustic audio"}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border hairline-silver text-silver hover:text-platinum hover:border-electric-blue/70 transition-colors font-mono text-[10px] tracking-[0.2em] uppercase cursor-pointer"
              data-cursor={soundOn ? "MUTE" : "V8"}
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 text-electric-blue" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span className="hidden md:inline">
                {soundOn ? "P60B40 On" : "V8 Audio"}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCommission}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-cobalt/90 hover:bg-electric-blue border border-electric-blue/60 text-platinum font-mono text-[10px] tracking-[0.24em] uppercase transition-all cursor-pointer"
              data-cursor="RESERVE"
            >
              <span>Collector Build</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border hairline-silver text-platinum hover:border-silver/50 transition-colors font-mono text-[10px] tracking-[0.25em] uppercase cursor-pointer"
              data-cursor="MENU"
            >
              {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              <span>{menuOpen ? "Close" : "Index"}</span>
            </button>
          </div>
        </div>

        {/* Continuous Scroll Progress Hairline */}
        <div className="h-[1.5px] w-full bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-cobalt via-electric-blue to-silver transition-[width] duration-75"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </header>

      {/* Fullscreen Chapter Index Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-xl flex flex-col justify-between pt-24 pb-10 px-6 md:px-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="max-w-5xl mx-auto w-full my-auto grid md:grid-cols-2 gap-x-16 gap-y-4">
              {NAV_CHAPTERS.map((ch, idx) => (
                <motion.button
                  key={ch.id}
                  type="button"
                  onClick={() => handleNavigate(ch.id)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.35 }}
                  className="group flex items-baseline justify-between py-3 border-b hairline-silver text-left cursor-pointer"
                  data-cursor="JUMP"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-electric-blue tracking-[0.25em]">
                      {ch.num}
                    </span>
                    <span className="font-display text-2xl md:text-4xl text-silver group-hover:text-platinum group-hover:translate-x-2 transition-all duration-300">
                      {ch.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-silver/40 group-hover:text-platinum transition-colors" />
                </motion.button>
              ))}
            </div>

            <div className="max-w-5xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 pt-6 border-t hairline-silver font-mono text-[10px] tracking-[0.28em] uppercase text-silver/60">
              <span>{BMW_MODEL.edition}</span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommission();
                }}
                className="text-platinum underline underline-offset-4 hover:text-electric-blue transition-colors cursor-pointer"
              >
                Reserve Collector Allocation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
