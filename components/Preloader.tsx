"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CRITICAL_ASSETS = [
  "/images/bmw-m3-gtr/gtr-hero.jpg",
  "/images/bmw-m3-gtr/pose-000.jpg",
  "/images/bmw-m3-gtr/pose-045.jpg",
  "/images/bmw-m3-gtr/pose-090.jpg",
  "/images/bmw-m3-gtr/pose-135.jpg",
  "/images/bmw-m3-gtr/pose-180.jpg",
  "/images/bmw-m3-gtr/gtr-nfs.jpg",
  "/images/bmw-m3-gtr/gtr-track.jpg",
  "/images/bmw-m3-gtr/gtr-engine.jpg",
  "/images/bmw-m3-gtr/gtr-interior.jpg",
  "/images/bmw-m3-gtr/gtr-cockpit-detail.jpg",
];

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setProgress(100);
      setVisible(false);
      onComplete();
      return;
    }

    let loaded = 0;
    let active = true;
    const total = CRITICAL_ASSETS.length;

    const finish = () => {
      if (!active) return;
      setProgress(100);
      setTimeout(() => {
        if (!active) return;
        setVisible(false);
        onComplete();
      }, 360);
    };

    const maxTimeout = setTimeout(finish, 2600);

    CRITICAL_ASSETS.forEach((src) => {
      const img = new window.Image();
      const handleDone = () => {
        if (!active) return;
        loaded += 1;
        const pct = Math.min(98, Math.round((loaded / total) * 100));
        setProgress((prev) => Math.max(prev, pct));
        if (loaded >= total) {
          clearTimeout(maxTimeout);
          setTimeout(finish, 280);
        }
      };
      img.onload = handleDone;
      img.onerror = handleDone;
      img.src = src;
    });

    return () => {
      active = false;
      clearTimeout(maxTimeout);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian px-6"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          {/* Bespoke BMW M-Motorsport 3-Stripe + Kidney Crest */}
          <motion.svg
            viewBox="0 0 180 48"
            className="w-40 md:w-48 h-auto mb-8"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M24 38 L42 10 H56 L38 38 Z"
              stroke="#1e88ff"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7 }}
            />
            <motion.path
              d="M44 38 L62 10 H76 L58 38 Z"
              stroke="#0057b8"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            />
            <motion.path
              d="M64 38 L82 10 H96 L78 38 Z"
              stroke="#e11d48"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            />
            <motion.path
              d="M106 14 H126 V34 H106 Z M134 14 H154 V34 H134 Z"
              stroke="#cfd6de"
              strokeWidth="1.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.15 }}
            />
          </motion.svg>

          <p className="font-mono text-[10px] tracking-[0.45em] uppercase text-silver/70 mb-4">
            BMW Motorsport · M3 GTR Telemetry
          </p>

          <div className="w-56 md:w-72 h-[1px] bg-white/10 relative overflow-hidden mb-4">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-cobalt via-electric-blue to-silver"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.2 }}
            />
          </div>

          <div className="font-mono text-xs tracking-[0.3em] text-platinum/90">
            {String(progress).padStart(2, "0")}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
