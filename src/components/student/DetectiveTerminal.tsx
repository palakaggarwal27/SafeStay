"use client";

import React, { useState } from "react";
import { PropertyDossier } from "@/types/dossier";
import { RubberStamp, StampType } from "@/components/common/RubberStamp";
import { StudentVerificationBadge } from "@/components/student/StudentVerificationBadge";
import { CrossSectionDiagram } from "@/components/student/CrossSectionDiagram";
import { BeforeAfterSlider } from "@/components/student/BeforeAfterSlider";
import { ResidentAMA } from "@/components/student/ResidentAMA";
import { RadarTelemetryLoader } from "@/components/common/RadarTelemetryLoader";
import {
  FileText,
  ShieldCheck,
  Radio,
  Image as ImageIcon,
  MessageSquare,
  AlertTriangle,
  Building,
  Flame,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

interface DetectiveTerminalProps {
  dossier: PropertyDossier;
  onOpenBusinessVerifyModal?: () => void;
}

export const DetectiveTerminal: React.FC<DetectiveTerminalProps> = ({
  dossier,
  onOpenBusinessVerifyModal,
}) => {
  const [activeTab, setActiveTab] = useState<"civic" | "osint" | "evidence" | "ama">("civic");
  const [showRadar, setShowRadar] = useState(false);

  const { civic, osint, evidence, qa, verification } = dossier;

  const determineStampType = (): StampType => {
    if (verification.status === "dual_verified") return "dual_verified";
    if (civic.structural.basementRiskLevel === "critical") return "basement_hazard";
    if (civic.fireSafety.status === "violation") return "violation";
    if (civic.structural.sealingWritStatus !== "none") return "sealing_risk";
    if (verification.status === "student_verified") return "verified";
    return "unverified";
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Classified Header Folder Bar */}
      <div className="relative bg-canvas-surface border border-canvas-border rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Subtle Watermark */}
        <div className="absolute top-4 right-6 pointer-events-none opacity-5 font-mono text-7xl font-black text-white select-none">
          CLASSIFIED
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded">
                CASE FILE #{dossier.dossierRefCode}
              </span>
              <span className="text-xs font-mono text-gray-400">
                Target: {dossier.college} ({dossier.distanceToCampusMeters}m radius)
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              {dossier.name}
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 font-mono mt-1">
              {dossier.address}
            </p>

            {/* Verification Badge with Live Resident Counter */}
            <div className="mt-4">
              <StudentVerificationBadge
                dossierId={dossier.id}
                verification={verification}
                onOpenBusinessVerifyModal={onOpenBusinessVerifyModal}
              />
            </div>
          </div>

          {/* Rubber Stamp Stamp Area */}
          <div className="flex flex-col items-start lg:items-end justify-center gap-3">
            <RubberStamp type={determineStampType()} size="lg" />
            <button
              onClick={() => setShowRadar(!showRadar)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 bg-canvas-elevated hover:bg-canvas-surface px-3 py-1.5 rounded-lg border border-canvas-border transition"
            >
              <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
              <span>{showRadar ? "Hide Telemetry" : "Run Radar Scan"}</span>
            </button>
          </div>
        </div>

        {/* Radar Telemetry Loader if toggled */}
        {showRadar && (
          <div className="mt-6">
            <RadarTelemetryLoader college={dossier.college} />
          </div>
        )}

        {/* Manila Folder Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-8 pt-4 border-t border-canvas-border/80">
          <button
            onClick={() => setActiveTab("civic")}
            className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition flex items-center gap-2 ${
              activeTab === "civic"
                ? "bg-stamp-emerald text-white shadow-lg shadow-stamp-emerald/20"
                : "bg-canvas-elevated text-gray-400 hover:text-white border border-canvas-border"
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>1. Civic & Fire Blueprint</span>
          </button>

          <button
            onClick={() => setActiveTab("osint")}
            className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition flex items-center gap-2 ${
              activeTab === "osint"
                ? "bg-stamp-emerald text-white shadow-lg shadow-stamp-emerald/20"
                : "bg-canvas-elevated text-gray-400 hover:text-white border border-canvas-border"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>2. Reddit OSINT Wire</span>
          </button>

          <button
            onClick={() => setActiveTab("evidence")}
            className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition flex items-center gap-2 ${
              activeTab === "evidence"
                ? "bg-stamp-emerald text-white shadow-lg shadow-stamp-emerald/20"
                : "bg-canvas-elevated text-gray-400 hover:text-white border border-canvas-border"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>3. Ground Truth Visuals</span>
          </button>

          <button
            onClick={() => setActiveTab("ama")}
            className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition flex items-center gap-2 ${
              activeTab === "ama"
                ? "bg-stamp-emerald text-white shadow-lg shadow-stamp-emerald/20"
                : "bg-canvas-elevated text-gray-400 hover:text-white border border-canvas-border"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>4. Resident AMA Wire ({qa.length})</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Civic & Fire Blueprint */}
      {activeTab === "civic" && (
        <div className="space-y-6">
          <CrossSectionDiagram civic={civic} propertyName={dossier.name} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* DFS Safety Register */}
            <div className="bg-canvas-surface border border-canvas-border rounded-xl p-5 md:p-6 space-y-4">
              <div className="flex items-center gap-2 text-stamp-emerald text-xs font-mono uppercase font-bold">
                <Flame className="w-4 h-4 text-orange-400" />
                <span>DELHI FIRE SERVICE (DFS) FSC REGISTER</span>
              </div>
              <div className="text-xs font-mono space-y-2">
                <div className="flex justify-between py-1.5 border-b border-gray-800">
                  <span className="text-gray-400">Certificate Status:</span>
                  <span className={civic.fireSafety.status === "compliant" ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
                    {civic.fireSafety.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-800">
                  <span className="text-gray-400">FSC Number:</span>
                  <span className="text-white">{civic.fireSafety.fscNumber}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-800">
                  <span className="text-gray-400">Staircase Egress:</span>
                  <span className="text-white">
                    {civic.fireSafety.staircaseCount} Exits (Min Required: {civic.fireSafety.minStaircaseRequired})
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-800">
                  <span className="text-gray-400">Wet Riser Pressure:</span>
                  <span className={civic.fireSafety.hoseReelPressurized ? "text-emerald-400" : "text-amber-400"}>
                    {civic.fireSafety.hoseReelPressurized ? "Pressurized" : "0 Bar / Unpressurized"}
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-300 font-mono bg-canvas-charcoal p-3 rounded border border-canvas-border leading-relaxed">
                {civic.fireSafety.notes}
              </p>
            </div>

            {/* Zoning & Legality */}
            <div className="bg-canvas-surface border border-canvas-border rounded-xl p-5 md:p-6 space-y-4">
              <div className="flex items-center gap-2 text-stamp-emerald text-xs font-mono uppercase font-bold">
                <Building className="w-4 h-4" />
                <span>MCD ZONING & MPD 2021 REGULARIZATION</span>
              </div>
              <div className="text-xs font-mono space-y-2">
                <div className="flex justify-between py-1.5 border-b border-gray-800">
                  <span className="text-gray-400">Master Plan Category:</span>
                  <span className="text-white">{civic.zoning.masterPlanCategory}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-800">
                  <span className="text-gray-400">Street Classification:</span>
                  <span className="text-white capitalize">{civic.zoning.streetType.replace("_", " ")}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-800">
                  <span className="text-gray-400">Road Width:</span>
                  <span className="text-white">
                    {civic.zoning.roadWidthMeters}m (Min Required: {civic.zoning.minRequiredWidthMeters}m)
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-800">
                  <span className="text-gray-400">Regularization Status:</span>
                  <span className={civic.zoning.isRegularized ? "text-emerald-400" : "text-amber-400"}>
                    {civic.zoning.isRegularized ? "Notified & Regularized" : "Unregularized Plotted Lane"}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-canvas-charcoal rounded border border-canvas-border text-xs font-mono text-gray-300">
                MCD Sanction Reference: {civic.structural.courtCaseRef || "N/A"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Reddit OSINT Wire */}
      {activeTab === "osint" && (
        <div className="space-y-6">
          {/* OSINT Scores */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-canvas-surface border border-canvas-border p-4 rounded-xl text-center">
              <span className="text-xs font-mono text-gray-400 block mb-1">MESS FOOD RATING</span>
              <span className="text-2xl font-mono font-bold text-white">
                {osint.foodQualityScore}/10
              </span>
            </div>
            <div className="bg-canvas-surface border border-canvas-border p-4 rounded-xl text-center">
              <span className="text-xs font-mono text-gray-400 block mb-1">WASHROOM HYGIENE</span>
              <span className="text-2xl font-mono font-bold text-white">
                {osint.washroomHygieneScore}/10
              </span>
            </div>
            <div className="bg-canvas-surface border border-canvas-border p-4 rounded-xl text-center">
              <span className="text-xs font-mono text-gray-400 block mb-1">WIFI & INTERNET</span>
              <span className="text-2xl font-mono font-bold text-white">
                {osint.wifiScore}/10
              </span>
            </div>
            <div className="bg-canvas-surface border border-canvas-border p-4 rounded-xl text-center">
              <span className="text-xs font-mono text-gray-400 block mb-1">CURFEW RIGIDITY</span>
              <span className="text-2xl font-mono font-bold text-amber-400">
                {osint.curfewStrictnessScore}/10
              </span>
            </div>
          </div>

          {/* Friction Point Dossier Cards */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-white">
              Unfiltered Student Friction Points (Aggregated From Campus Reddit Threads)
            </h3>
            {osint.frictionPoints.map((item, idx) => (
              <div
                key={idx}
                className="bg-canvas-surface border border-canvas-border rounded-xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono bg-canvas-charcoal border border-canvas-border text-emerald-400 px-2 py-0.5 rounded uppercase">
                      {item.category.replace("_", " ")}
                    </span>
                    <h4 className="font-serif text-white font-semibold text-base">
                      {item.title}
                    </h4>
                  </div>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                      item.severity === "critical"
                        ? "bg-red-950 text-red-300 border border-red-500/30"
                        : "bg-amber-950 text-amber-300 border border-amber-500/30"
                    }`}
                  >
                    {item.severity}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                  {item.description}
                </p>

                <div className="p-3 bg-canvas-charcoal border-l-2 border-emerald-500 rounded text-xs font-mono text-emerald-300/90 italic">
                  "{item.redditQuote}"
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-gray-500">
                  <span>Source Subreddit: {item.sourceSubreddit}</span>
                  {item.sourceThreadUrl && (
                    <a
                      href={item.sourceThreadUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-400 hover:text-emerald-400 flex items-center gap-1 transition"
                    >
                      <span>View Thread</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Ground Truth Visuals */}
      {activeTab === "evidence" && (
        <div className="space-y-6">
          <BeforeAfterSlider
            title={evidence.beforeAfter.title}
            brokerBrochureUrl={evidence.beforeAfter.brokerBrochureUrl}
            studentRealityUrl={evidence.beforeAfter.studentRealityUrl}
            caption={evidence.beforeAfter.caption}
            exifVerified={evidence.beforeAfter.exifVerified}
            distanceMetersFromProperty={evidence.beforeAfter.distanceMetersFromProperty}
          />

          {evidence.gallery.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-serif text-white font-semibold text-base">
                Geofenced Visual Evidence Records
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {evidence.gallery.map((g) => (
                  <div
                    key={g.id}
                    className="bg-canvas-surface border border-canvas-border rounded-xl overflow-hidden p-3 space-y-2"
                  >
                    <div className="w-full h-48 rounded-lg overflow-hidden relative">
                      <img src={g.url} alt={g.title} className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-black/70 text-emerald-400 font-mono text-[10px] px-2 py-0.5 rounded">
                        {g.category.toUpperCase()}
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-white font-semibold">{g.title}</span>
                      <span className="text-emerald-400">{g.verifiedByResident}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Resident AMA Wire */}
      {activeTab === "ama" && (
        <ResidentAMA dossierId={dossier.id} qaList={qa} />
      )}
    </div>
  );
};
