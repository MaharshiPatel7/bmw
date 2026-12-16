"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { BMW_MODEL, HERO_SPECS } from "@/data/bmwData";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
}

export default function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const handleMove = (e: MouseEvent) => {
      const rx = (e.clientY / window.innerHeight - 0.5) * -4;
      const ry = (e.clientX / window.innerWidth - 0.5) * 5;
      gsap.to(bg, {
        rotateX: rx,
        rotateY: ry,
        scale: 1.07,
        duration: 1.1,
        ease: "power2.out",
      });
    };

    section.addEventListener("mousemove", handleMove, { passive: true });

    const ctx = gsap.context(() => {
      gsap.to(bg, {
        yPercent: 18,
        scale: 1.14,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -70,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      section.removeEventListener("mousemove", handleMove);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(".hero-reveal-line", { yPercent: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        ".hero-reveal-line",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.12,
          ease: "power4.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-obsidian flex flex-col justify-between pt-24 pb-8 px-6 md:px-14"
      style={{ perspective: "1200px" }}
    >
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform scale-105"
        aria-hidden="true"
      >
        <Image
          src="/images/bmw-m3-gtr/gtr-hero.jpg"
          alt="BMW M3 GTR E46 Motorsport Edition"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-75 contrast-110"
        />
      </div>

      {/* Silver & Cobalt Atmospheric Grading */}
      <div className="pointer-events-none absolute inset-0 cinema-vignette" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-obsidian/75" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[72vw] h-64 rounded-full bg-cobalt/25 blur-[120px]" />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex items-center justify-between">
        <div className="overflow-hidden">
          <p className="hero-reveal-line font-mono text-[10px] md:text-xs tracking-[0.42em] uppercase text-silver/85">
            {BMW_MODEL.edition}
          </p>
        </div>
        <div className="hidden md:block overflow-hidden">
          <p className="hero-reveal-line font-mono text-[10px] tracking-[0.35em] uppercase text-electric-blue">
            Munich · E46 Homologation Special
          </p>
        </div>
      </div>

      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] mx-auto w-full my-auto pt-16 md:pt-24"
      >
        <div className="overflow-hidden">
          <h1 className="hero-reveal-line font-display text-[13vw] sm:text-7xl md:text-8xl lg:text-[7.5rem] font-light tracking-[-0.02em] leading-[0.9] text-platinum uppercase">
            BMW M3
          </h1>
        </div>
        <div className="overflow-hidden mt-1">
          <p className="hero-reveal-line font-display italic text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.95] text-electric-blue">
            GTR · Most Wanted
          </p>
        </div>
        <div className="overflow-hidden mt-6 max-w-lg">
          <p className="hero-reveal-line text-sm md:text-base text-silver/85 leading-relaxed">
            {BMW_MODEL.tagline}. The unmistakable Metallic Silver & Royal Blue P60B40 V8 icon—reimagined in interactive 3D.
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex flex-col md:flex-row md:items-end justify-between gap-6 border-t hairline-silver pt-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-10">
          {HERO_SPECS.map((stat) => (
            <div key={stat.label}>
              <span className="block font-mono text-[9px] tracking-[0.32em] uppercase text-silver/60">
                {stat.label}
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-2xl md:text-3xl text-platinum">
                  {stat.value}
                </span>
                {stat.unit && (
                  <span className="font-mono text-[10px] tracking-[0.2em] text-electric-blue">
                    {stat.unit}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("stage-3d")}
          className="inline-flex items-center gap-3 self-start md:self-end font-mono text-[10px] tracking-[0.32em] uppercase text-silver hover:text-platinum transition-colors cursor-pointer group"
          data-cursor="SCROLL"
        >
          <span>Enter 3D Silver & Blue Stage</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border hairline-silver group-hover:border-electric-blue transition-colors">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </span>
        </button>
      </div>
    </section>
  );
}
