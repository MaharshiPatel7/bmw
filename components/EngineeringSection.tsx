"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ENGINEERING_NODES } from "@/data/bmwData";

gsap.registerPlugin(ScrollTrigger);

export default function EngineeringSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const engineLayerRef = useRef<HTMLDivElement>(null);
  const gridLayerRef = useRef<HTMLDivElement>(null);
  const [activeNodeId, setActiveNodeId] = useState(ENGINEERING_NODES[0].id);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        engineLayerRef.current,
        { scale: 1.14, y: 36 },
        {
          scale: 1.0,
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        gridLayerRef.current,
        { y: -24, opacity: 0.2 },
        {
          y: 28,
          opacity: 0.55,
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

  const activeNode =
    ENGINEERING_NODES.find((n) => n.id === activeNodeId) ?? ENGINEERING_NODES[0];

  return (
    <section
      id="engineering"
      ref={sectionRef}
      className="relative py-28 md:py-40 bg-obsidian overflow-hidden border-t hairline-silver"
    >
      <div
        ref={gridLayerRef}
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(207,214,222,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(207,214,222,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-silver/60" />
              <span className="font-mono text-[10px] tracking-[0.42em] uppercase text-silver">
                04 · The Engineering
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[0.95] text-platinum">
              Motorsport
              <span className="block italic text-silver">Architecture</span>
            </h2>
          </div>

          <p className="max-w-md text-xs md:text-sm text-silver/75 leading-relaxed">
            Select any technical node to inspect the dry-sump P60B40 V8, straight-cut sequential transmission, and carbon-fiber widebody engineering.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 relative min-h-[420px] md:min-h-[540px] rounded-2xl overflow-hidden border hairline-silver bg-carbon">
            <div
              ref={engineLayerRef}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src="/images/bmw-m3-gtr/gtr-engine.jpg"
                alt="BMW M3 E46 Motorsport Engine Bay"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover brightness-90 contrast-110"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/35" />

            {ENGINEERING_NODES.map((node) => {
              const selected = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  aria-label={`Inspect ${node.title}`}
                  data-cursor="INSPECT"
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-2 cursor-pointer transition-transform ${
                    selected ? "scale-110 z-20" : "hover:scale-105 z-10"
                  }`}
                >
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-silver/70 bg-obsidian/85 backdrop-blur-md">
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        selected ? "bg-electric-blue" : "bg-cobalt"
                      }`}
                    />
                    {selected && (
                      <span className="absolute inset-0 rounded-full border border-electric-blue/70 animate-ping" />
                    )}
                  </span>
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-obsidian/85 backdrop-blur-md border hairline-silver font-mono text-[9px] tracking-[0.22em] uppercase text-platinum">
                    {node.code}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between p-7 md:p-9 rounded-2xl bg-charcoal/90 border hairline-silver">
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.3em] uppercase text-electric-blue mb-6">
                <span>{activeNode.code}</span>
                <span>E46 GTR Race Spec</span>
              </div>

              <h3 className="font-display text-3xl md:text-4xl font-light text-platinum leading-tight">
                {activeNode.title}
              </h3>

              <div className="mt-4 inline-block px-3 py-1 rounded-full border border-electric-blue/50 bg-cobalt/35 font-mono text-[10px] tracking-[0.22em] uppercase text-platinum">
                {activeNode.metric}
              </div>

              <p className="mt-6 text-sm text-silver/80 leading-relaxed">
                {activeNode.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t hairline-silver space-y-2">
              {ENGINEERING_NODES.map((node) => {
                const isSelected = node.id === activeNodeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`w-full flex items-center justify-between py-2 px-3 rounded-lg text-left font-mono text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-cobalt/70 text-platinum border border-electric-blue/60"
                        : "text-silver/65 hover:text-platinum hover:bg-white/5"
                    }`}
                  >
                    <span>{node.title}</span>
                    <span>{node.code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
