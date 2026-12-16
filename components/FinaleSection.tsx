"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BMW_MODEL } from "@/data/bmwData";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface FinaleSectionProps {
  onOpenCommission: () => void;
}

export default function FinaleSection({ onOpenCommission }: FinaleSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const silhouetteRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        silhouetteRef.current,
        { opacity: 0.25, scale: 1.08 },
        {
          opacity: 0.9,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "center center",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        beamRef.current,
        { scaleX: 0.1, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="finale"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-obsidian overflow-hidden border-t hairline-silver flex flex-col justify-between pt-28 pb-10 px-6 md:px-14"
    >
      <div
        ref={silhouetteRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/bmw-m3-gtr/gtr-rear.jpg"
          alt="BMW M3 GTR rear wing and widebody stance"
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-center opacity-70 contrast-115"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/65 to-obsidian" />
      <div className="pointer-events-none absolute inset-0 cinema-vignette" />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full text-center my-auto py-12">
        <span className="inline-block font-mono text-[10px] tracking-[0.45em] uppercase text-electric-blue mb-5">
          07 · Final Reveal · {BMW_MODEL.edition}
        </span>

        <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] font-light tracking-tight leading-[0.94] text-platinum">
          Silver Steel.
          <span className="block italic text-electric-blue">Cobalt Soul.</span>
        </h2>

        <div
          ref={beamRef}
          className="mx-auto my-8 h-[1px] w-52 bg-gradient-to-r from-transparent via-electric-blue/80 to-transparent"
        />

        <p className="max-w-xl mx-auto text-sm md:text-base text-silver/85 leading-relaxed mb-10">
          With only ten Straßenversion homologation road cars ever built alongside the factory race chassis, the E46 M3 GTR remains BMW Motorsport&apos;s ultimate V8 legend.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenCommission}
            data-cursor="RESERVE"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cobalt hover:bg-electric-blue border border-electric-blue/70 text-platinum font-mono text-xs tracking-[0.26em] uppercase transition-all glow-cobalt cursor-pointer"
          >
            <span>Configure Collector Build</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("stage-3d")}
            data-cursor="REPLAY"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-obsidian/75 backdrop-blur-md border hairline-silver hover:border-silver/60 text-silver hover:text-platinum font-mono text-xs tracking-[0.26em] uppercase transition-all cursor-pointer"
          >
            <span>Revisit 3D Stage</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full pt-6 border-t hairline-silver flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] tracking-[0.26em] uppercase text-silver/60">
        <span>BMW M3 GTR (E46) · P60B40 V8 · Munich</span>
        <span>Most Wanted Silver &amp; Royal Blue Livery</span>
      </div>
    </footer>
  );
}
