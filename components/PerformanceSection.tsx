"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERFORMANCE_METRICS } from "@/data/bmwData";

gsap.registerPlugin(ScrollTrigger);

export default function PerformanceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackImageRef = useRef<HTMLDivElement>(null);
  const marqueeTopRef = useRef<HTMLDivElement>(null);
  const marqueeBottomRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const [rpmDisplay, setRpmDisplay] = useState(2200);
  const [speedDisplay, setSpeedDisplay] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setRpmDisplay(8250);
      setSpeedDisplay(183);
      return;
    }

    const circumference = 2 * Math.PI * 82;

    const ctx = gsap.context(() => {
      gsap.to(marqueeTopRef.current, {
        xPercent: -28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.fromTo(
        marqueeBottomRef.current,
        { xPercent: -24 },
        {
          xPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        trackImageRef.current,
        { scale: 1.12, skewY: 2 },
        {
          scale: 1,
          skewY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "center center",
            scrub: 0.8,
          },
        }
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "center 35%",
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress;
          if (arcRef.current) {
            const fillRatio = 0.72 * p;
            arcRef.current.style.strokeDashoffset = String(
              circumference * (1 - fillRatio)
            );
          }
          setRpmDisplay(Math.round(2200 + p * (8250 - 2200)));
          setSpeedDisplay(Math.round(p * 183));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const circumference = 2 * Math.PI * 82;

  return (
    <section
      id="performance"
      ref={sectionRef}
      className="relative py-28 md:py-40 bg-charcoal overflow-hidden border-t hairline-silver"
    >
      <div
        className="pointer-events-none select-none opacity-[0.06] mb-12 space-y-2"
        aria-hidden="true"
      >
        <div
          ref={marqueeTopRef}
          className="whitespace-nowrap font-display text-6xl sm:text-8xl md:text-[9rem] tracking-tight text-platinum"
        >
          444 HP · 8,250 RPM · 183 MPH · P60B40 V8 · 444 HP · 8,250 RPM ·
        </div>
        <div
          ref={marqueeBottomRef}
          className="whitespace-nowrap font-display italic text-6xl sm:text-8xl md:text-[9rem] tracking-tight text-silver"
        >
          3.4 SECONDS · STRAIGHT-CUT GEARBOX · E46 GTR · 3.4 SECONDS ·
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-14">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-electric-blue" />
              <span className="font-mono text-[10px] tracking-[0.42em] uppercase text-electric-blue">
                03 · The Performance
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[0.95] text-platinum">
              8,250 RPM
              <span className="block italic text-silver">V8 Ferocity</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm md:text-base text-silver/80 leading-relaxed">
              Unlike the inline-six street M3, the GTR packs BMW Motorsport&apos;s dry-sump 4.0-liter P60B40 V8—screaming through a straight-cut 6-speed gearbox to 183 mph.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-center justify-start lg:justify-end">
            <div className="relative flex items-center gap-6 p-5 rounded-2xl bg-obsidian/70 border hairline-silver backdrop-blur-md">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-full h-full -rotate-[220deg]">
                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    fill="none"
                    stroke="rgba(207,214,222,0.12)"
                    strokeWidth="6"
                    strokeDasharray={`${circumference * 0.72} ${circumference}`}
                    strokeLinecap="round"
                  />
                  <circle
                    ref={arcRef}
                    cx="100"
                    cy="100"
                    r="82"
                    fill="none"
                    stroke="#1e88ff"
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-display text-3xl text-platinum">
                    {speedDisplay}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.28em] uppercase text-silver/65">
                    MPH VMAX
                  </span>
                </div>
              </div>

              <div className="space-y-3 font-mono text-[10px] tracking-[0.22em] uppercase">
                <div>
                  <span className="block text-silver/50">Engine Speed</span>
                  <span className="text-base text-electric-blue">
                    {rpmDisplay.toLocaleString()} RPM
                  </span>
                </div>
                <div>
                  <span className="block text-silver/50">Redline</span>
                  <span className="text-sm text-m-red">8,250 RPM Cutoff</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-[52vh] md:h-[66vh] w-full rounded-2xl overflow-hidden border hairline-silver glow-cobalt mb-16">
          <div ref={trackImageRef} className="absolute inset-0 will-change-transform">
            <Image
              src="/images/bmw-m3-gtr/gtr-track.jpg"
              alt="BMW M3 E46 GTR attacking Nürburgring apex"
              fill
              sizes="(max-width: 768px) 100vw, 92vw"
              className="object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/35" />

          <div
            className="pointer-events-none absolute top-1/3 left-0 h-[1px] w-72 bg-gradient-to-r from-transparent via-silver/65 to-transparent animate-speed-streak"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-2/3 left-0 h-[1px] w-96 bg-gradient-to-r from-transparent via-electric-blue/80 to-transparent animate-speed-streak"
            style={{ animationDelay: "1.05s" }}
            aria-hidden="true"
          />

          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-electric-blue">
                Nürburgring Nordschleife Pedigree
              </span>
              <p className="mt-1 text-sm md:text-base text-platinum/95">
                24-Hour Endurance winner engineered for relentless apex attack
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-silver/70">
              0–60 MPH · 3.4 Seconds
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8 border-t hairline-silver pt-10">
          {PERFORMANCE_METRICS.map((m, idx) => (
            <div
              key={m.label}
              className="group border-b hairline-silver pb-6 transition-colors hover:border-electric-blue/70"
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.28em] uppercase text-silver/60 mb-3">
                <span>{m.label}</span>
                <span>0{idx + 1}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl md:text-5xl text-platinum">
                  {m.value}
                </span>
                {m.unit && (
                  <span className="font-mono text-xs tracking-[0.25em] text-electric-blue">
                    {m.unit}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs md:text-sm text-silver/70 leading-relaxed">
                {m.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
