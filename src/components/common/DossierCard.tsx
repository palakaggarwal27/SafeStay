"use client";

import React from "react";
import Link from "next/link";
import { PropertyDossier } from "@/types/dossier";
import { RubberStamp, StampType } from "@/components/common/RubberStamp";
import { ShieldCheck, ShieldAlert, MapPin, Building, Flame, ArrowUpRight } from "lucide-react";

interface DossierCardProps {
  dossier: PropertyDossier;
}

export const DossierCard: React.FC<DossierCardProps> = ({ dossier }) => {
  const { civic, osint, verification } = dossier;

  const determineStampType = (): StampType => {
    if (verification.status === "dual_verified") return "dual_verified";
    if (civic.structural.basementRiskLevel === "critical") return "basement_hazard";
    if (civic.fireSafety.status === "violation") return "violation";
    if (civic.structural.sealingWritStatus !== "none") return "sealing_risk";
    if (verification.status === "student_verified") return "verified";
    return "unverified";
  };

  const isUnverified = verification.status === "unverified" || verification.studentVerificationCount === 0;

  return (
    <Link
      href={`/dossier/${dossier.id}`}
      className="group block bg-canvas-surface hover:bg-canvas-elevated/70 border border-canvas-border hover:border-gray-500 rounded-2xl p-5 sm:p-6 transition-all duration-300 relative overflow-hidden shadow-lg hover:shadow-2xl"
    >
      {/* Top folder tab accent */}
      <div className="absolute top-0 left-6 w-24 h-1 bg-gradient-to-r from-emerald-500 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Header Info */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="font-mono text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded">
              {dossier.college} CAMPUS
            </span>
            <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-gray-500" />
              <span>{dossier.distanceToCampusMeters}m away</span>
            </span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
            {dossier.name}
          </h3>
          <p className="text-xs text-gray-400 font-mono line-clamp-1 mt-0.5">
            {dossier.address}
          </p>
        </div>

        {/* Small Rubber Stamp */}
        <div className="shrink-0 transform rotate-[-4deg] group-hover:scale-105 transition-transform">
          <RubberStamp type={determineStampType()} size="sm" angle={-4} />
        </div>
      </div>

      {/* Verification & Risk Metric Pills */}
      <div className="grid grid-cols-2 gap-2.5 my-4 text-xs font-mono">
        <div className="bg-canvas-charcoal/90 border border-canvas-border rounded-lg p-2.5">
          <span className="text-[10px] text-gray-400 block mb-0.5 uppercase">
            STUDENT ATTESTATIONS
          </span>
          <div className="flex items-center gap-1.5">
            {isUnverified ? (
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            )}
            <span className={isUnverified ? "text-amber-400 font-bold" : "text-emerald-300 font-bold"}>
              {verification.studentVerificationCount} Verified
            </span>
          </div>
        </div>

        <div className="bg-canvas-charcoal/90 border border-canvas-border rounded-lg p-2.5">
          <span className="text-[10px] text-gray-400 block mb-0.5 uppercase">
            FIRE NOC (DFS)
          </span>
          <div className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span className={civic.fireSafety.status === "compliant" ? "text-emerald-400 font-bold capitalize" : "text-red-400 font-bold capitalize"}>
              {civic.fireSafety.status}
            </span>
          </div>
        </div>
      </div>

      {/* OSINT Summary Snippet */}
      <p className="text-xs text-gray-300 font-sans line-clamp-2 leading-relaxed mb-4">
        {osint.summary}
      </p>

      {/* Card Footer */}
      <div className="pt-3 border-t border-canvas-border flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-gray-400">Rating:</span>
          <span className="font-serif font-black text-white text-sm">
            {osint.letterGrade} ({osint.overallScore}/100)
          </span>
        </div>
        <div className="text-emerald-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-1 font-bold">
          <span>Declassify Case File</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
};
