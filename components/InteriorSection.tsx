"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INTERIOR_TRIMS } from "@/data/bmwData";

gsap.registerPlugin(ScrollTrigger);

export default function InteriorSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const [selectedTrimIdx, setSelectedTrimIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"cockpit" | "console">("cockpit");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoWrapRef.current,
        { scale: 1.16, xPercent: -3, yPercent: 2 },
        {
          scale: 1.02,
          xPercent: 2,
          yPercent: -2,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        ".interior-text-reveal",
        { clipPath: "inset(0 0 100% 0)", y: 26, opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const trim = INTERIOR_TRIMS[selectedTrimIdx];

  return (
    <section
      id="interior"
      ref={sectionRef}
      className="relative py-28 md:py-40 bg-charcoal overflow-hidden border-t hairline-silver"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-14">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="interior-text-reveal flex items-center gap-3">
              <span className="h-[1px] w-8 bg-electric-blue" />
              <span className="font-mono text-[10px] tracking-[0.42em] uppercase text-electric-blue">
                05 · The Interior
              </span>
            </div>

            <h2 className="interior-text-reveal font-display text-4xl sm:text-6xl font-light tracking-tight leading-[0.96] text-platinum">
              Driver-Focused
              <span className="block italic text-silver">M Cockpit</span>
            </h2>

            <p className="interior-text-reveal text-sm md:text-base text-silver/80 leading-relaxed">
              {trim.description}
            </p>

            <div className="pt-4 border-t hairline-silver">
              <span className="block font-mono text-[10px] tracking-[0.3em] uppercase text-silver/60 mb-4">
                BMW Individual · Cabin Specification
              </span>

              <div className="space-y-3">
                {INTERIOR_TRIMS.map((item, idx) => {
                  const active = idx === selectedTrimIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTrimIdx(idx)}
                      data-cursor="TRIM"
                      className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? "bg-obsidian/90 border-electric-blue/75"
                          : "bg-obsidian/40 hairline-silver hover:border-silver/40"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className="h-7 w-7 rounded-full border border-white/25 flex items-center justify-center"
                          style={{ backgroundColor: item.leatherHex }}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: item.stitchHex }}
                          />
                        </span>
                        <div>
                          <span className="block text-sm text-platinum font-medium">
                            {item.name}
                          </span>
                          <span className="block font-mono text-[9px] tracking-[0.22em] uppercase text-silver/55">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-silver/60">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-[440px] sm:h-[540px] md:h-[600px] rounded-2xl overflow-hidden border hairline-silver">
              <div
                ref={photoWrapRef}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src={
                    viewMode === "cockpit"
                      ? "/images/bmw-m3-gtr/gtr-interior.jpg"
                      : "/images/bmw-m3-gtr/gtr-cockpit-detail.jpg"
                  }
                  alt="BMW M3 Motorsport Steering Wheel & Cockpit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover brightness-90"
                />
              </div>

              <div
                className="pointer-events-none absolute inset-0 transition-colors duration-700 mix-blend-multiply opacity-45"
                style={{ backgroundColor: trim.accentHex }}
              />
              <div className="pointer-events-none absolute inset-0 cinema-vignette" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/45" />

              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-silver/70">
                    Analog Motorsport Instrumentation
                  </span>
                  <p className="text-sm text-platinum mt-0.5">
                    Brushed aluminum dash, M-tri-stitching & gated 6-speed shifter
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode("cockpit")}
                    className={`px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                      viewMode === "cockpit"
                        ? "bg-cobalt border-electric-blue text-platinum"
                        : "bg-obsidian/70 hairline-silver text-silver"
                    }`}
                  >
                    Driver POV
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("console")}
                    className={`px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                      viewMode === "console"
                        ? "bg-cobalt border-electric-blue text-platinum"
                        : "bg-obsidian/70 hairline-silver text-silver"
                    }`}
                  >
                    E46 Console
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
