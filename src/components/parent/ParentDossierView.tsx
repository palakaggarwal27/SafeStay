"use client";

import React, { useState } from "react";
import { PropertyDossier } from "@/types/dossier";
import { useUserRole } from "@/context/UserRoleContext";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  FileText,
  Printer,
  Share2,
  PhoneCall,
  Clock,
  Zap,
  Building,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from "lucide-react";

interface ParentDossierViewProps {
  dossier: PropertyDossier;
}

export const ParentDossierView: React.FC<ParentDossierViewProps> = ({ dossier }) => {
  const { user } = useUserRole();
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);

  const { civic, osint, pricing, verification } = dossier;

  const generateWhatsAppText = () => {
    return `*SafeStay Executive Due Diligence Report*
━━━━━━━━━━━━━━━━━━━━
*Property:* ${dossier.name}
*Target College:* ${dossier.college} (${dossier.distanceToCampusMeters}m from campus)
*Overall Safety Grade:* ${osint.letterGrade} (${osint.overallScore}/100)
*Status:* ${
      verification.studentVerificationCount > 0
        ? `Verified by ${verification.studentVerificationCount} Student Residents`
        : "Unverified Civic Scan"
    }

*1. FIRE & LIFE SAFETY:*
• FSC Status: ${civic.fireSafety.status.toUpperCase()} (${civic.fireSafety.fscNumber})
• Staircases: ${civic.fireSafety.staircaseCount} (Min Required: ${civic.fireSafety.minStaircaseRequired})
• Note: ${civic.fireSafety.notes}

*2. STRUCTURAL & BASEMENT HAZARD:*
• Sanctioned Floors: ${civic.structural.sanctionedFloors} | Observed: ${civic.structural.observedFloors}
• Basement Risk: ${civic.structural.basementRiskLevel.toUpperCase()} (${civic.structural.basementUsage})

*3. FINANCIAL & DEPOSIT SAFETY:*
• Monthly Expense: Approx ₹${pricing.monthlyRent + pricing.messFeePerMonth}
• Electricity Rate: ₹${pricing.electricityPerUnitInr}/unit ${
      pricing.electricityPerUnitInr > 7 ? "(WARNING: Over DERC rates)" : "(Domestic)"
    }
• Security Deposit: ₹${pricing.securityDeposit} (${pricing.depositRefundability})

*4. RESIDENT ADVISORY SUMMARY:*
${osint.summary}

Full Audit Reference: https://safestay.delhi.gov/${dossier.id}`;
  };

  const handleCopyWhatsApp = () => {
    navigator.clipboard.writeText(generateWhatsAppText());
    setCopiedWhatsApp(true);
    setTimeout(() => setCopiedWhatsApp(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const gradeColors: Record<string, { bg: string; text: string; border: string }> = {
    A: { bg: "bg-emerald-950/30", text: "text-emerald-400", border: "border-emerald-500" },
    "B+": { bg: "bg-emerald-950/20", text: "text-emerald-300", border: "border-emerald-400" },
    B: { bg: "bg-blue-950/30", text: "text-blue-400", border: "border-blue-500" },
    C: { bg: "bg-amber-950/30", text: "text-amber-400", border: "border-amber-500" },
    D: { bg: "bg-orange-950/30", text: "text-orange-400", border: "border-orange-500" },
    F: { bg: "bg-red-950/40", text: "text-red-400", border: "border-red-500" },
  };

  const gradeStyle = gradeColors[osint.letterGrade] || gradeColors.C;

  return (
    <div className="max-w-5xl mx-auto space-y-8 font-sans text-gray-100 print:text-black print:bg-white">
      {/* Executive Header Banner */}
      <div className="bg-canvas-surface border border-canvas-border rounded-2xl p-6 sm:p-8 shadow-xl print:border-none print:shadow-none">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-canvas-border pb-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs uppercase tracking-wider text-blue-400 font-bold">
                EXECUTIVE GUARDIAN AUDIT DOSSIER
              </span>
              <span className="text-[11px] font-mono text-gray-400">
                • {dossier.dossierRefCode}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              {dossier.name}
            </h1>
            <p className="text-sm text-gray-300 mt-1 font-mono">
              {dossier.address} ({dossier.distanceToCampusMeters}m from {dossier.college})
            </p>
          </div>

          {/* Action Buttons for Parents */}
          <div className="flex items-center gap-3 shrink-0 print:hidden">
            <button
              onClick={handleCopyWhatsApp}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg transition"
            >
              <Share2 className="w-4 h-4" />
              <span>{copiedWhatsApp ? "Copied to Clipboard!" : "Share to WhatsApp"}</span>
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-canvas-elevated hover:bg-canvas-surface border border-canvas-border text-gray-200 transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* Executive Score & High-Level Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Safety Grade */}
          <div className={`p-5 rounded-xl border ${gradeStyle.bg} ${gradeStyle.border} flex flex-col justify-between`}>
            <span className="text-xs font-mono uppercase text-gray-400 font-semibold">
              PARENT SAFETY RATING
            </span>
            <div className="my-2">
              <span className={`text-5xl font-serif font-black ${gradeStyle.text}`}>
                {osint.letterGrade}
              </span>
              <span className="text-xs font-mono text-gray-400 ml-2">
                ({osint.overallScore}/100)
              </span>
            </div>
            <span className="text-[11px] font-mono text-gray-300">
              {osint.letterGrade === "A" || osint.letterGrade === "B+"
                ? "Recommended for admission"
                : osint.letterGrade === "B" || osint.letterGrade === "C"
                ? "Conditional caution advised"
                : "High hazard: Not recommended"}
            </span>
          </div>

          {/* Fire Safety */}
          <div className="p-5 rounded-xl border border-canvas-border bg-canvas-elevated/40 flex flex-col justify-between">
            <span className="text-xs font-mono uppercase text-gray-400 font-semibold">
              FIRE & EMERGENCY EVACUATION
            </span>
            <div className="my-2 flex items-center gap-2">
              {civic.fireSafety.status === "compliant" ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0" />
              ) : (
                <ShieldAlert className="w-7 h-7 text-red-400 shrink-0" />
              )}
              <span className="text-lg font-serif font-bold text-white capitalize">
                {civic.fireSafety.status}
              </span>
            </div>
            <span className="text-[11px] font-mono text-gray-400">
              {civic.fireSafety.staircaseCount} stairwells (Min required: {civic.fireSafety.minStaircaseRequired})
            </span>
          </div>

          {/* Structural / Basement Hazard */}
          <div className="p-5 rounded-xl border border-canvas-border bg-canvas-elevated/40 flex flex-col justify-between">
            <span className="text-xs font-mono uppercase text-gray-400 font-semibold">
              BASEMENT FLOOD & SEALS
            </span>
            <div className="my-2 flex items-center gap-2">
              {civic.structural.basementRiskLevel === "safe" ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0" />
              ) : (
                <AlertTriangle className="w-7 h-7 text-red-400 shrink-0" />
              )}
              <span className="text-lg font-serif font-bold text-white capitalize">
                {civic.structural.basementRiskLevel} Risk
              </span>
            </div>
            <span className="text-[11px] font-mono text-gray-400">
              {civic.structural.hasBasement
                ? `Basement used for: ${civic.structural.basementUsage.replace("_", " ")}`
                : "No basement present"}
            </span>
          </div>

          {/* Student Residency Attestations */}
          <div className="p-5 rounded-xl border border-canvas-border bg-canvas-elevated/40 flex flex-col justify-between">
            <span className="text-xs font-mono uppercase text-gray-400 font-semibold">
              VERIFIED STUDENT LEDGER
            </span>
            <div className="my-2 flex items-center gap-2">
              <ShieldCheck className="w-7 h-7 text-emerald-400 shrink-0" />
              <span className="text-2xl font-mono font-bold text-white">
                {verification.studentVerificationCount}
              </span>
            </div>
            <span className="text-[11px] font-mono text-gray-400">
              {verification.studentVerificationCount > 0
                ? "Active residents with verified college IDs"
                : "Pending resident verification"}
            </span>
          </div>
        </div>
      </div>

      {/* Section 1: Official Municipal & Legal Compliance Audit */}
      <div className="bg-canvas-surface border border-canvas-border rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b border-canvas-border pb-4">
          <Building className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-serif font-bold text-white">
            1. Municipal & Civic Regulatory Compliance
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3 bg-canvas-charcoal p-4 rounded-xl border border-canvas-border">
            <h4 className="text-xs font-mono uppercase text-blue-400 font-bold">
              DELHI FIRE SERVICE (DFS) AUDIT
            </h4>
            <div className="text-xs space-y-1.5 font-mono">
              <div className="flex justify-between py-1 border-b border-gray-800">
                <span className="text-gray-400">FSC Certificate No:</span>
                <span className="text-white font-bold">{civic.fireSafety.fscNumber}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800">
                <span className="text-gray-400">Validity Period:</span>
                <span className="text-white">
                  {civic.fireSafety.issueDate} to {civic.fireSafety.expiryDate}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800">
                <span className="text-gray-400">Pressurized Water Riser:</span>
                <span className={civic.fireSafety.hoseReelPressurized ? "text-emerald-400" : "text-red-400"}>
                  {civic.fireSafety.hoseReelPressurized ? "Verified Operational" : "Unpressurized / Faulty"}
                </span>
              </div>
              <p className="text-xs text-gray-300 font-sans pt-2 leading-relaxed">
                {civic.fireSafety.notes}
              </p>
            </div>
          </div>

          <div className="space-y-3 bg-canvas-charcoal p-4 rounded-xl border border-canvas-border">
            <h4 className="text-xs font-mono uppercase text-blue-400 font-bold">
              MCD / DDA STRUCTURAL & SANCTION AUDIT
            </h4>
            <div className="text-xs space-y-1.5 font-mono">
              <div className="flex justify-between py-1 border-b border-gray-800">
                <span className="text-gray-400">Sanctioned Height:</span>
                <span className="text-white font-bold">{civic.structural.sanctionedFloors} Floors</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800">
                <span className="text-gray-400">Observed Actual Floors:</span>
                <span className={civic.structural.observedFloors > civic.structural.sanctionedFloors ? "text-red-400 font-bold" : "text-emerald-400"}>
                  {civic.structural.observedFloors} Floors{" "}
                  {civic.structural.observedFloors > civic.structural.sanctionedFloors && "(+1 Unauthorized)"}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800">
                <span className="text-gray-400">Basement Legality:</span>
                <span className={civic.structural.basementRiskLevel === "critical" ? "text-red-400 font-bold" : "text-emerald-400"}>
                  {civic.structural.basementRiskLevel.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-gray-300 font-sans pt-2 leading-relaxed">
                Zoning Category: {civic.zoning.masterPlanCategory} ({civic.zoning.streetType.replace("_", " ")}).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Financial Transparency & Hidden Costs */}
      <div className="bg-canvas-surface border border-canvas-border rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b border-canvas-border pb-4">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2 className="text-xl font-serif font-bold text-white">
            2. Cost Analysis & Financial Trap Advisory
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-4 bg-canvas-charcoal rounded-xl border border-canvas-border space-y-2">
            <span className="text-xs font-mono text-gray-400 uppercase">MONTHLY RENT & MESS</span>
            <div className="text-2xl font-mono font-bold text-white">
              ₹{pricing.monthlyRent + pricing.messFeePerMonth}
              <span className="text-xs text-gray-400 font-normal"> / month</span>
            </div>
            <p className="text-xs text-gray-400">
              Rent: ₹{pricing.monthlyRent} | Mess: ₹{pricing.messFeePerMonth}
            </p>
          </div>

          <div className="p-4 bg-canvas-charcoal rounded-xl border border-canvas-border space-y-2">
            <span className="text-xs font-mono text-gray-400 uppercase">ELECTRICITY BILLING</span>
            <div className={`text-2xl font-mono font-bold ${pricing.electricityPerUnitInr > 7 ? "text-red-400" : "text-emerald-400"}`}>
              {pricing.electricityPerUnitInr === 0 ? "Included" : `₹${pricing.electricityPerUnitInr}/unit`}
            </div>
            <p className="text-xs text-gray-400">
              {pricing.electricityPerUnitInr > 7
                ? "⚠️ Landlord markup exceeds Delhi DERC domestic ceiling (₹4.50-₹6.50/unit)."
                : "Standard domestic rates apply or bundled in hostel fees."}
            </p>
          </div>

          <div className="p-4 bg-canvas-charcoal rounded-xl border border-canvas-border space-y-2">
            <span className="text-xs font-mono text-gray-400 uppercase">SECURITY DEPOSIT REFUND</span>
            <div className="text-2xl font-mono font-bold text-white">
              ₹{pricing.securityDeposit}
            </div>
            <p className="text-xs text-gray-400 leading-tight">
              {pricing.depositRefundability}
            </p>
          </div>
        </div>

        {pricing.hiddenCharges.length > 0 && (
          <div className="p-4 bg-amber-950/20 border border-amber-500/30 rounded-xl space-y-1.5">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase block">
              Flagged Mandatory Surcharges & Hidden Fees:
            </span>
            <ul className="list-disc pl-5 text-xs text-gray-300 space-y-1">
              {pricing.hiddenCharges.map((ch, idx) => (
                <li key={idx}>{ch}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Section 3: Parent Emergency & Practical Checklist */}
      <div className="bg-canvas-surface border border-canvas-border rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b border-canvas-border pb-4">
          <Clock className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl font-serif font-bold text-white">
            3. Guardian Security Checklist & Ground Realities
          </h2>
        </div>

        <div className="space-y-3">
          {osint.frictionPoints.map((fp, idx) => (
            <div
              key={idx}
              className="p-4 bg-canvas-charcoal border border-canvas-border rounded-xl flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-white">
                    {fp.title}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                      fp.severity === "critical"
                        ? "bg-red-950 text-red-300 border border-red-500/30"
                        : fp.severity === "high"
                        ? "bg-orange-950 text-orange-300 border border-orange-500/30"
                        : "bg-gray-800 text-gray-300"
                    }`}
                  >
                    {fp.severity}
                  </span>
                </div>
                <p className="text-xs text-gray-300 font-sans leading-relaxed">
                  {fp.description}
                </p>
                <div className="text-[11px] font-mono text-gray-400 italic pt-1">
                  Source Student Forum: "{fp.redditQuote.slice(0, 140)}..."
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
