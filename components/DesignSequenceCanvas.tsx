"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { TURNTABLE_ANGLES } from "@/data/bmwData";

gsap.registerPlugin(ScrollTrigger);

export default function DesignSequenceCanvas() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const activeAngleIdxRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const degreeTextRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);

  // Preload & decode all 0°–180° photos with image.decode()
  useEffect(() => {
    let active = true;
    const imgs: HTMLImageElement[] = [];
    let loaded = 0;

    Promise.all(
      TURNTABLE_ANGLES.map(
        (angle, i) =>
          new Promise<void>((resolve) => {
            const img = new window.Image();
            img.src = angle.image;
            imgs[i] = img;

            const finish = () => {
              loaded += 1;
              if (active) {
                setLoadProgress(
                  Math.round((loaded / TURNTABLE_ANGLES.length) * 100)
                );
              }
              resolve();
            };

            if (typeof img.decode === "function") {
              img.decode().then(finish).catch(finish);
            } else {
              img.onload = finish;
              img.onerror = finish;
            }
          })
      )
    ).then(() => {
      if (!active) return;
      imagesRef.current = imgs;
      setLoadProgress(100);
      setReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  const renderFrame = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || imgs.length === 0) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;

    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    ctx.fillStyle = "#050608";
    ctx.fillRect(0, 0, w, h);

    const totalSegs = Math.max(1, imgs.length - 1);
    const clamped = Math.max(0, Math.min(1, progress));
    const scaled = clamped * totalSegs;
    const idxA = Math.min(totalSegs, Math.floor(scaled));
    const idxB = Math.min(totalSegs, idxA + 1);
    const rawBlend = scaled - idxA;
    // Quintic smootherstep (C2 continuous) for ultra-silky cross-dissolve
    const blend =
      rawBlend * rawBlend * rawBlend * (rawBlend * (rawBlend * 6 - 15) + 10);

    const drawResponsive = (
      img: HTMLImageElement | undefined,
      alpha: number,
      zoom: number,
      panX: number
    ) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = w / h;
      let drawW: number;
      let drawH: number;

      if (canvasRatio >= 1.1) {
        if (imgRatio > canvasRatio) {
          drawH = h * zoom;
          drawW = drawH * imgRatio;
        } else {
          drawW = w * zoom;
          drawH = drawW / imgRatio;
        }
      } else {
        drawW = w * 1.12 * zoom;
        drawH = drawW / imgRatio;
      }

      const x = (w - drawW) / 2 + panX;
      const y = (h - drawH) / 2;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, x, y, drawW, drawH);
      ctx.restore();
    };

    const baseZoom = 1.035 + Math.sin(clamped * Math.PI) * 0.025;
    const globalPan = (0.5 - clamped) * 32;

    drawResponsive(imgs[idxA], 1, baseZoom, globalPan - blend * 16);
    if (idxB !== idxA && blend > 0.001) {
      drawResponsive(
        imgs[idxB],
        blend,
        baseZoom + (1 - blend) * 0.018,
        globalPan + (1 - blend) * 16
      );
    }

    // Cobalt & Obsidian studio grading sweep
    const grad = ctx.createRadialGradient(
      w * (0.3 + clamped * 0.4),
      h * 0.5,
      w * 0.05,
      w * 0.5,
      h * 0.5,
      w * 0.78
    );
    grad.addColorStop(0, "rgba(0, 87, 184, 0.12)");
    grad.addColorStop(1, "rgba(5, 6, 8, 0.68)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }, []);

  const updateTelemetryDOM = useCallback((progress: number) => {
    const deg = Math.round(progress * 180);
    if (degreeTextRef.current) {
      degreeTextRef.current.textContent = `${String(deg).padStart(3, "0")}°`;
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${(progress * 100).toFixed(2)}%`;
    }
  }, []);

  const startSmoothLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0002) {
        currentProgressRef.current = target;
        renderFrame(target);
        updateTelemetryDOM(target);
        rafRef.current = null;
        return;
      }

      const next = current + diff * 0.11;
      currentProgressRef.current = next;
      renderFrame(next);
      updateTelemetryDOM(next);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [renderFrame, updateTelemetryDOM]);

  useEffect(() => {
    if (!ready) return;

    renderFrame(currentProgressRef.current);
    updateTelemetryDOM(currentProgressRef.current);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ro = new ResizeObserver(() => {
      renderFrame(currentProgressRef.current);
      ScrollTrigger.refresh();
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [ready, renderFrame, updateTelemetryDOM]);

  useEffect(() => {
    if (!ready) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => (window.innerWidth < 768 ? "+=1800" : "+=2600"),
        pin: true,
        pinSpacing: true,
        scrub: 0.75,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          targetProgressRef.current = p;

          const angleIdx = Math.min(
            TURNTABLE_ANGLES.length - 1,
            Math.round(p * (TURNTABLE_ANGLES.length - 1))
          );
          if (angleIdx !== activeAngleIdxRef.current) {
            activeAngleIdxRef.current = angleIdx;
            setActiveAngleIdx(angleIdx);
          }

          startSmoothLoop();
        },
      });

      scrollTriggerRef.current = st;
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [ready, startSmoothLoop]);

  const handleJumpToAngle = (idx: number) => {
    const targetProgress = idx / Math.max(1, TURNTABLE_ANGLES.length - 1);
    activeAngleIdxRef.current = idx;
    setActiveAngleIdx(idx);
    targetProgressRef.current = targetProgress;
    startSmoothLoop();

    const st = scrollTriggerRef.current;
    if (st) {
      const targetScrollY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    }
  };

  const currentAngle =
    TURNTABLE_ANGLES[Math.min(activeAngleIdx, TURNTABLE_ANGLES.length - 1)] ??
    TURNTABLE_ANGLES[0];

  return (
    <section
      id="design"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-obsidian border-t hairline-silver"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-label="BMW M3 GTR E46 0 to 180 degree sequence"
      />

      <AnimatePresence>
        {!ready && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-obsidian/95 px-6"
          >
            <p className="font-mono text-[10px] tracking-[0.42em] uppercase text-electric-blue mb-3">
              BMW Motorsport · 0°–180° Sequence
            </p>
            <div className="w-56 md:w-72 h-[2px] bg-white/10 overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-cobalt via-electric-blue to-platinum transition-all duration-150"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-silver/80">
              {String(loadProgress).padStart(2, "0")}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/80 via-transparent to-obsidian/85" />

      <div className="relative z-10 max-w-[1440px] mx-auto h-full flex flex-col justify-between px-6 md:px-14 pt-24 pb-10 pointer-events-none">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-silver/60" />
              <span className="font-mono text-[10px] tracking-[0.42em] uppercase text-silver">
                02 · The Design
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.h2
                key={currentAngle.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[0.95] text-platinum"
              >
                {currentAngle.headline}
                <span className="block italic text-silver">
                  {currentAngle.subheadline}
                </span>
              </motion.h2>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={`${currentAngle.id}-desc`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-sm text-xs md:text-sm text-silver/80 leading-relaxed"
            >
              {currentAngle.description}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-4 border-t hairline-silver pt-4">
          <div className="flex items-center gap-4">
            <span
              ref={degreeTextRef}
              className="font-mono text-xs tracking-[0.28em] text-electric-blue min-w-[44px]"
            >
              000°
            </span>
            <div className="flex-1 h-[2px] bg-white/10 overflow-hidden rounded-full">
              <div
                ref={progressBarRef}
                className="h-full bg-gradient-to-r from-cobalt via-electric-blue to-platinum"
                style={{ width: "0%" }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.24em] text-silver/70">
              180°
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentAngle.id}-cap`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-electric-blue">
                  {currentAngle.angleDeg} · {currentAngle.label}
                </span>
                <p className="mt-1 text-sm md:text-base text-platinum">
                  {currentAngle.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2.5 pointer-events-auto">
              {TURNTABLE_ANGLES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJumpToAngle(idx)}
                  className={`px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.2em] border transition-all cursor-pointer ${
                    idx === activeAngleIdx
                      ? "border-electric-blue bg-cobalt/80 text-platinum"
                      : "border-white/15 bg-obsidian/60 text-silver/70 hover:text-platinum"
                  }`}
                  data-cursor="ANGLE"
                >
                  {item.angleDeg}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
