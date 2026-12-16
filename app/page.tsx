"use client";

import { useState } from "react";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import WebGLCarStage from "@/components/WebGLCarStage";
import DesignSequenceCanvas from "@/components/DesignSequenceCanvas";
import PerformanceSection from "@/components/PerformanceSection";
import EngineeringSection from "@/components/EngineeringSection";
import InteriorSection from "@/components/InteriorSection";
import ExperienceSection from "@/components/ExperienceSection";
import FinaleSection from "@/components/FinaleSection";
import CommissionModal from "@/components/CommissionModal";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [commissionOpen, setCommissionOpen] = useState(false);

  return (
    <SmoothScrollProvider>
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <CustomCursor />
      <Navigation onOpenCommission={() => setCommissionOpen(true)} />

      <main className="bg-obsidian min-h-screen w-full overflow-x-clip">
        <HeroSection ready={preloaderDone} />
        <WebGLCarStage />
        <DesignSequenceCanvas />
        <PerformanceSection />
        <EngineeringSection />
        <InteriorSection />
        <ExperienceSection />
        <FinaleSection onOpenCommission={() => setCommissionOpen(true)} />
      </main>

      <CommissionModal
        open={commissionOpen}
        onClose={() => setCommissionOpen(false)}
      />
    </SmoothScrollProvider>
  );
}
