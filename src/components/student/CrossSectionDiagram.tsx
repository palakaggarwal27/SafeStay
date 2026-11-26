"use client";

import React, { useState } from "react";
import { CivicAudit } from "@/types/dossier";
import { AlertTriangle, CheckCircle, ShieldAlert, Layers } from "lucide-react";

interface CrossSectionDiagramProps {
  civic: CivicAudit;
  propertyName: string;
}

export const CrossSectionDiagram: React.FC<CrossSectionDiagramProps> = ({
  civic,
  propertyName,
}) => {
  const { structural, fireSafety } = civic;
  const [selectedFloor, setSelectedFloor] = useState<string>("basement");

  const floors = [];

  // Unauthorized rooftop floors if any
  if (structural.unauthorizedFloorsCount > 0) {
    for (let i = structural.observedFloors; i > structural.sanctionedFloors; i--) {
      floors.push({
        id: `unauthorized-${i}`,
        name: `Floor ${i} (UNAUTHORIZED EXTENSION)`,
        sanctioned: false,
        status: "hazard",
        description: `Constructed without MCD West/North Zone building sanction. Violation of MPD 2021 height limits. High sealing risk under Sec 343/344.`,
        fireEgress: "Single narrow staircase access; high entrapment hazard in fire.",
      });
    }
  }

  // Sanctioned Floors
  for (let i = structural.sanctionedFloors; i >= 1; i--) {
    floors.push({
      id: `floor-${i}`,
      name: `Floor ${i} (Permitted Student Residential)`,
      sanctioned: true,
      status: "compliant",
      description: `Sanctioned for residential occupancy. Floor capacity: approx 15-25 students. Wet riser hose reel connection present.`,
      fireEgress: fireSafety.hoseReelPressurized
        ? "Connected to pressurized fire riser."
        : "Fire hose reel unpressurized or maintenance pending.",
    });
  }

  // Ground Floor
  floors.push({
    id: "ground",
    name: "Ground Floor & Main Reception / Gate",
    sanctioned: true,
    status: "compliant",
    description: `Main egress gate. Staircase width: ${
      fireSafety.staircaseCount >= 2 ? "Dual exits compliant (>1.5m)" : "Single exit choke point (<1.2m)"
    }.`,
    fireEgress: `${fireSafety.staircaseCount} staircases available.`,
  });

  // Basement
  if (structural.hasBasement) {
    floors.push({
      id: "basement",
      name: `Basement Level (${structural.basementUsage.replace("_", " ").toUpperCase()})`,
      sanctioned: structural.basementRiskLevel === "safe",
      status: structural.basementRiskLevel === "critical" ? "hazard" : structural.basementRiskLevel === "moderate" ? "warning" : "compliant",
      description:
        structural.basementRiskLevel === "critical"
          ? "CRITICAL VIOLATION: Subterranean basement operated as study hall / library / dorms in direct violation of 2024 High Court sealing orders. Extreme monsoon flash-flood hazard with single narrow exit."
          : structural.basementRiskLevel === "moderate"
          ? "Restricted utility basement with single egress notice."
          : "Compliant basement reserved strictly for vehicular parking and generator services.",
      fireEgress:
        structural.basementRiskLevel === "critical"
          ? "Zero secondary emergency fire egress shaft. Padlocked utility exits."
          : "Ventilated vehicle ramp egress.",
    });
  }

  const activeFloorData = floors.find((f) => f.id === selectedFloor) || floors[0];

  return (
    <div className="w-full bg-canvas-surface border border-canvas-border rounded-xl p-5 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2 text-stamp-emerald text-xs font-mono uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>ARCHITECTURAL CROSS-SECTION & ELEVATION AUDIT</span>
          </div>
          <h3 className="font-serif text-white font-semibold text-lg mt-0.5">
            Floor-by-Floor Legality Cutaway
          </h3>
        </div>
        <div className="text-xs font-mono text-gray-400">
          Sanctioned: <span className="text-white font-bold">{structural.sanctionedFloors} Floors</span> | Observed:{" "}
          <span className={structural.observedFloors > structural.sanctionedFloors ? "text-red-400 font-bold" : "text-emerald-400 font-bold"}>
            {structural.observedFloors} Floors
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Cutaway Building Visualization */}
        <div className="lg:col-span-6 flex flex-col space-y-2 bg-canvas-charcoal/80 p-4 rounded-xl border border-canvas-border">
          {floors.map((fl) => {
            const isSelected = selectedFloor === fl.id;
            let bgColor = "bg-canvas-elevated hover:bg-canvas-elevated/80 border-gray-700";
            let textColor = "text-gray-300";

            if (fl.status === "hazard") {
              bgColor = isSelected
                ? "bg-red-950/80 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                : "bg-red-950/40 border-red-700/60";
              textColor = "text-red-300";
            } else if (fl.status === "warning") {
              bgColor = isSelected
                ? "bg-amber-950/80 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                : "bg-amber-950/40 border-amber-700/60";
              textColor = "text-amber-300";
            } else if (isSelected) {
              bgColor = "bg-emerald-950/60 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]";
              textColor = "text-emerald-300";
            }

            return (
              <button
                key={fl.id}
                onClick={() => setSelectedFloor(fl.id)}
                className={`w-full p-3 rounded-lg border text-left transition-all flex items-center justify-between ${bgColor}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0">
                    {fl.status === "hazard" ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping inline-block" />
                    ) : fl.status === "warning" ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                    ) : (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                    )}
                  </div>
                  <span className={`text-xs font-mono font-bold tracking-tight ${textColor}`}>
                    {fl.name}
                  </span>
                </div>
                <div className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-black/40 text-gray-300">
                  {fl.status === "hazard" ? "VIOLATION" : fl.status === "warning" ? "CAUTION" : "PERMITTED"}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Floor Inspector Details */}
        <div className="lg:col-span-6 bg-canvas-elevated/70 border border-canvas-border rounded-xl p-5">
          <div className="flex items-center justify-between border-b border-canvas-border pb-3 mb-4">
            <span className="text-xs font-mono text-gray-400 uppercase">
              SELECTED LEVEL INSPECTOR
            </span>
            <div className="flex items-center gap-1.5">
              {activeFloorData.status === "hazard" ? (
                <span className="inline-flex items-center gap-1 text-xs font-mono text-red-400 bg-red-950/50 border border-red-500/40 px-2.5 py-0.5 rounded">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>HIGH HAZARD</span>
                </span>
              ) : activeFloorData.status === "warning" ? (
                <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-400 bg-amber-950/50 border border-amber-500/40 px-2.5 py-0.5 rounded">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>REQUIRES SCRUTINY</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-500/40 px-2.5 py-0.5 rounded">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>SANCTIONED</span>
                </span>
              )}
            </div>
          </div>

          <h4 className="font-serif text-white font-semibold text-base mb-2">
            {activeFloorData.name}
          </h4>
          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
            {activeFloorData.description}
          </p>

          <div className="bg-canvas-charcoal/80 rounded-lg p-3.5 border border-canvas-border space-y-2">
            <div className="text-[11px] font-mono text-gray-400 uppercase">
              Fire & Evacuation Route Assessment:
            </div>
            <p className="text-xs font-mono text-emerald-300">
              {activeFloorData.fireEgress}
            </p>
          </div>

          {structural.sealingWritStatus !== "none" && (
            <div className="mt-4 p-3 rounded-lg bg-red-950/30 border border-red-500/30 text-xs font-mono text-red-300">
              ⚠️ High Court Litigation Writ Reference: {structural.courtCaseRef}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
