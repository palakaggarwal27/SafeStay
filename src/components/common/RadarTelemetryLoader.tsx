"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Radio, ShieldAlert, Cpu } from "lucide-react";

interface RadarTelemetryLoaderProps {
  onComplete?: () => void;
  college: string;
}

const TELEMETRY_STEPS = [
  { time: "0.12s", text: "Connecting to Delhi Municipal GIS (MCD Zone Server)..." },
  { time: "0.38s", text: "Querying Delhi Fire Service (DFS) FSC Active Register..." },
  { time: "0.72s", text: "Ingesting r/delhi, r/IPUniversity, and campus Reddit transcripts..." },
  { time: "1.05s", text: "Cross-referencing Delhi High Court Basement Sealing Writs..." },
  { time: "1.34s", text: "Verifying EXIF geofenced resident photo proofs..." },
  { time: "1.60s", text: "Synthesizing declassified intelligence dossier." },
];

export const RadarTelemetryLoader: React.FC<RadarTelemetryLoaderProps> = ({
  onComplete,
  college,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < TELEMETRY_STEPS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          if (onComplete) {
            setTimeout(onComplete, 400);
          }
          return prev;
        }
      });
    }, 320);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="w-full bg-canvas-charcoal/90 border border-canvas-border rounded-xl p-6 md:p-8 font-mono text-xs overflow-hidden relative">
      {/* Background sweep glow */}
      <div className="absolute inset-0 bg-emerald-500/[0.02] pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
        {/* Radar Animation Graphic */}
        <div className="relative w-28 h-28 rounded-full border border-stamp-emerald/40 bg-canvas-surface/80 flex items-center justify-center overflow-hidden shrink-0">
          <div className="absolute inset-2 rounded-full border border-dashed border-stamp-emerald/30" />
          <div className="absolute inset-6 rounded-full border border-stamp-emerald/20" />
          
          {/* Rotating sweep line */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
            className="absolute inset-0 origin-center"
          >
            <div className="w-1/2 h-full bg-gradient-to-l from-stamp-emerald/30 to-transparent" />
          </motion.div>

          <Radio className="w-6 h-6 text-stamp-emerald animate-pulse relative z-10" />
        </div>

        {/* Telemetry Header */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-stamp-emerald mb-1">
            <Cpu className="w-4 h-4 animate-spin" />
            <span className="font-bold tracking-widest uppercase">
              SAFESTAY ADVERSARIAL SCANNER ACTIVE
            </span>
          </div>
          <p className="text-gray-400 text-xs">
            Scanning civic registers, satellite heights, and crowdsourced student intel for{" "}
            <span className="text-white font-semibold">{college}</span> perimeter.
          </p>
        </div>
      </div>

      {/* Terminal Output Log Lines */}
      <div className="bg-canvas-surface/90 border border-canvas-border rounded-lg p-4 space-y-2">
        {TELEMETRY_STEPS.slice(0, currentStepIndex + 1).map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3"
          >
            <span className="text-emerald-500/70 font-mono text-[11px] shrink-0">
              [{step.time}]
            </span>
            <span className={`text-[11px] ${idx === currentStepIndex ? "text-emerald-300 font-semibold" : "text-gray-400"}`}>
              {idx === currentStepIndex ? "▶ " : "✓ "}
              {step.text}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
