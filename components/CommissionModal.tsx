"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";

interface CommissionModalProps {
  open: boolean;
  onClose: () => void;
}

const LIVERIES = [
  "Most Wanted Silver & Royal Blue",
  "Nürburgring 24h Motorsport Tri-Color",
  "Titan Silver Straßenversion",
  "Carbon Schwarz Track Spec",
];

const ATELIERS = [
  "BMW Welt Munich",
  "Nürburgring M Test Center",
  "Rockport Collector Lounge",
  "Goodwood Private Studio",
];

export default function CommissionModal({
  open,
  onClose,
}: CommissionModalProps) {
  const [livery, setLivery] = useState(LIVERIES[0]);
  const [atelier, setAtelier] = useState(ATELIERS[0]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    const code = `BMW-M3GTR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedCode(code);
  };

  const resetAndClose = () => {
    setSubmittedCode(null);
    setFullName("");
    setEmail("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="commission-heading"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl rounded-2xl bg-charcoal border hairline-silver p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close collector dialog"
              className="absolute top-5 right-5 h-9 w-9 rounded-full border hairline-silver flex items-center justify-center text-silver hover:text-platinum transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submittedCode ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-cobalt border border-electric-blue flex items-center justify-center text-platinum">
                  <Check className="w-5 h-5" />
                </div>
                <span className="block font-mono text-[10px] tracking-[0.35em] uppercase text-electric-blue">
                  Collector Dossier Registered
                </span>
                <h3
                  id="commission-heading"
                  className="font-display text-3xl text-platinum"
                >
                  Build {submittedCode}
                </h3>
                <p className="text-sm text-silver/80 max-w-md mx-auto leading-relaxed">
                  Thank you, {fullName}. A BMW Motorsport specialist at{" "}
                  <span className="text-platinum">{atelier}</span> will contact{" "}
                  <span className="text-platinum">{email}</span> regarding your{" "}
                  <span className="text-platinum">{livery}</span> specification.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-4 px-6 py-2.5 rounded-full bg-cobalt border border-electric-blue text-platinum font-mono text-[10px] tracking-[0.28em] uppercase cursor-pointer"
                >
                  Return to Showcase
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-electric-blue">
                    BMW Motorsport · Homologation Spec
                  </span>
                  <h3
                    id="commission-heading"
                    className="mt-1 font-display text-3xl sm:text-4xl font-light text-platinum"
                  >
                    Reserve Your M3 GTR
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.24em] uppercase text-silver/70 mb-1.5">
                      Livery Specification
                    </label>
                    <select
                      value={livery}
                      onChange={(e) => setLivery(e.target.value)}
                      className="w-full rounded-lg bg-obsidian border hairline-silver text-sm text-platinum px-3 py-2.5 focus:border-electric-blue focus:outline-none"
                    >
                      {LIVERIES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.24em] uppercase text-silver/70 mb-1.5">
                      Delivery Studio
                    </label>
                    <select
                      value={atelier}
                      onChange={(e) => setAtelier(e.target.value)}
                      className="w-full rounded-lg bg-obsidian border hairline-silver text-sm text-platinum px-3 py-2.5 focus:border-electric-blue focus:outline-none"
                    >
                      {ATELIERS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.24em] uppercase text-silver/70 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="R. Cross"
                      className="w-full rounded-lg bg-obsidian border hairline-silver text-sm text-platinum px-3 py-2.5 focus:border-electric-blue focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.24em] uppercase text-silver/70 mb-1.5">
                      Private Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="driver@rockport.com"
                      className="w-full rounded-lg bg-obsidian border hairline-silver text-sm text-platinum px-3 py-2.5 focus:border-electric-blue focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-silver/50">
                    P60B40 V8 · Silver &amp; Blue
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-cobalt hover:bg-electric-blue border border-electric-blue/70 text-platinum font-mono text-[10px] tracking-[0.28em] uppercase transition-colors cursor-pointer"
                  >
                    Submit Build Request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
