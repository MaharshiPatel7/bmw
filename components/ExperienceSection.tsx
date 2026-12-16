"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DRIVE_MODES = [
  {
    id: "street",
    label: "STREET",
    image: "/images/bmw-m3-gtr/gtr-nfs.jpg",
    alt: "Need for Speed Most Wanted Silver and Blue BMW M3 GTR Street Edition",
    exhaust: "Side-Exit V8 Idle Burble",
    throttle: "Progressive Street Mapping",
    damping: "Tarmac Road Compliance",
    glow: "rgba(0, 87, 184, 0.24)",
  },
  {
    id: "track",
    label: "TRACK",
    image: "/images/bmw-m3-gtr/gtr-track.jpg",
    alt: "BMW M3 E46 GTR racing on Nürburgring Nordschleife track",
    exhaust: "Unrestricted 8,250 RPM Roar",
    throttle: "Individual Throttle Sync",
    damping: "Nürburgring 24h Stiffness",
    glow: "rgba(207, 214, 222, 0.20)",
  },
  {
    id: "blacklist",
    label: "BLACKLIST #1",
    image: "/images/bmw-m3-gtr/gtr-e46-silver.jpg",
    alt: "BMW M3 E46 GTR Widebody Motorsport Spec with Gold BBS Wheels",
    exhaust: "Straight-Cut Gearbox Whine",
    throttle: "Instantaneous Race Shift",
    damping: "Full Aero Downforce Lock",
    glow: "rgba(30, 136, 255, 0.30)",
  },
] as const;

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [modeIdx, setModeIdx] = useState(2);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { clipPath: "inset(10% 12% round 20px)" },
        {
          clipPath: "inset(0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "center center",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { scale: 1.18 },
        {
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeMode = DRIVE_MODES[modeIdx];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative h-screen min-h-[680px] w-full bg-obsidian overflow-hidden border-t hairline-silver"
    >
      <div ref={frameRef} className="relative h-full w-full overflow-hidden">
        <div ref={imgRef} className="absolute inset-0 will-change-transform">
          {DRIVE_MODES.map((m, idx) => (
            <Image
              key={m.id}
              src={m.image}
              alt={m.alt}
              fill
              sizes="100vw"
              className={`object-cover brightness-80 contrast-110 transition-opacity duration-500 ${
                idx === modeIdx ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />
          ))}
        </div>

        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 55% 45%, ${activeMode.glow}, rgba(5,6,8,0.88) 76%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/80" />

        <div className="relative z-10 max-w-[1440px] mx-auto h-full flex flex-col justify-between px-6 md:px-14 pt-24 pb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-silver/60" />
              <span className="font-mono text-[10px] tracking-[0.42em] uppercase text-silver">
                06 · The Experience
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[0.95] text-platinum">
              Born on Track.
              <span className="block italic text-electric-blue">Most Wanted.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm md:text-base text-silver/85 leading-relaxed">
              From Nürburgring endurance stints to midnight Rockport highway runs, the Silver &amp; Blue M3 GTR remains the most iconic silhouette in automotive culture.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t hairline-silver pt-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-silver/60 mr-2">
                Telemetry Mode
              </span>
              {DRIVE_MODES.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModeIdx(i)}
                  data-cursor="MODE"
                  className={`px-4 py-2 rounded-full font-mono text-[11px] tracking-[0.26em] uppercase border transition-all cursor-pointer ${
                    i === modeIdx
                      ? "bg-cobalt border-electric-blue text-platinum"
                      : "bg-obsidian/70 backdrop-blur-md hairline-silver text-silver hover:text-platinum"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-obsidian/75 backdrop-blur-md border hairline-silver px-5 py-4 rounded-xl font-mono text-[10px] tracking-[0.2em] uppercase">
              <div>
                <span className="block text-silver/50 mb-1">Acoustics</span>
                <span className="text-platinum">{activeMode.exhaust}</span>
              </div>
              <div>
                <span className="block text-silver/50 mb-1">Powertrain</span>
                <span className="text-platinum">{activeMode.throttle}</span>
              </div>
              <div>
                <span className="block text-silver/50 mb-1">Suspension</span>
                <span className="text-electric-blue">{activeMode.damping}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
