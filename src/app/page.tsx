"use client";

import React, { useState } from "react";
import { useUserRole } from "@/context/UserRoleContext";
import { Navbar } from "@/components/common/Navbar";
import { RoleSelectionModal } from "@/components/auth/RoleSelectionModal";
import { DossierCard } from "@/components/common/DossierCard";
import { AgreementVettingTool } from "@/components/legal/AgreementVettingTool";
import { BountyWalletModal } from "@/components/wallet/BountyWalletModal";
import { LandlordVerificationModal } from "@/components/landlord/LandlordVerificationModal";
import {
  Search,
  Filter,
  ShieldCheck,
  ShieldAlert,
  Flame,
  Building,
  GraduationCap,
  Users,
  Building2,
  FileText,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
} from "lucide-react";

export default function HomePage() {
  const { role, user, dossiers, isLoaded } = useUserRole();

  // Filter and search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCollege, setSelectedCollege] = useState<string>("ALL");
  const [selectedVerificationFilter, setSelectedVerificationFilter] = useState<string>("ALL");
  const [zeroBasementOnly, setZeroBasementOnly] = useState<boolean>(false);

  // Modal states
  const [isAgreementModalOpen, setIsAgreementModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [claimDossierId, setClaimDossierId] = useState<string | null>(null);

  // Filter dossiers
  const filteredDossiers = dossiers.filter((d) => {
    // College
    if (selectedCollege !== "ALL" && d.college !== selectedCollege) return false;

    // Verification
    if (selectedVerificationFilter === "VERIFIED" && d.verification.studentVerificationCount === 0)
      return false;
    if (selectedVerificationFilter === "UNVERIFIED" && d.verification.studentVerificationCount > 0)
      return false;

    // Basement safety
    if (zeroBasementOnly && d.civic.structural.basementRiskLevel === "critical")
      return false;

    // Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = d.name.toLowerCase().includes(q);
      const matchAddress = d.address.toLowerCase().includes(q);
      const matchTags = d.osint.sentimentTags.some((t) => t.toLowerCase().includes(q));
      if (!matchName && !matchAddress && !matchTags) return false;
    }

    return true;
  });

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-canvas-charcoal flex items-center justify-center font-mono text-emerald-400">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
          <span>INITIALIZING SAFESTAY SECURE BUREAU...</span>
        </div>
      </div>
    );
  }

  // If user hasn't selected their role at login, show the entry gate
  if (!role) {
    return <RoleSelectionModal />;
  }

  return (
    <div className="min-h-screen bg-canvas-charcoal text-gray-100 flex flex-col justify-between">
      <div>
        <Navbar
          onOpenAgreementModal={() => setIsAgreementModalOpen(true)}
          onOpenWalletModal={() => setIsWalletModalOpen(true)}
        />

        {/* Real-time Reddit Community Friction Ticker */}
        <div className="bg-canvas-surface/90 border-b border-canvas-border py-2 px-4 overflow-hidden whitespace-nowrap text-xs font-mono">
          <div className="flex items-center gap-6 animate-pulse">
            <span className="text-red-400 font-bold flex items-center gap-1.5 shrink-0">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>LIVE OSINT WIRE:</span>
            </span>
            <span className="text-gray-300">
              [r/MSIT] "Compulsory 4k mess is super oily... girls wing renovation delayed, warden refusing online allotment"
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-gray-300">
              [r/igdtuforW] "WiFi disconnected before placement interviews... 8 PM hard curfew, insects in meals reported"
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-gray-300">
              [r/delhi] "Janakpuri private PGs charging illegal Rs 12/unit electricity markups over DERC rates"
            </span>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
          {/* Persona Header Banner */}
          <div className="bg-gradient-to-r from-canvas-surface via-canvas-elevated to-canvas-surface border border-canvas-border rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded uppercase border ${
                      role === "student"
                        ? "bg-emerald-950/60 text-emerald-400 border-emerald-500/40"
                        : role === "parent"
                        ? "bg-blue-950/60 text-blue-400 border-blue-500/40"
                        : "bg-amber-950/60 text-amber-400 border-amber-500/40"
                    }`}
                  >
                    {role === "student"
                      ? "DETECTIVE BUREAU TERMINAL"
                      : role === "parent"
                      ? "EXECUTIVE GUARDIAN BRIEFING"
                      : "PROPERTY ATTESTATION DESK"}
                  </span>
                  <span className="text-xs font-mono text-gray-400">
                    Logged in as: <strong className="text-white">{user?.name}</strong>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                  {role === "student"
                    ? "Delhi Student Housing Investigation Agency"
                    : role === "parent"
                    ? "Executive Due Diligence & Safety Dossiers"
                    : "Property Compliance & Fire NOC Attestation"}
                </h1>
                <p className="text-sm text-gray-300 font-sans mt-2 max-w-3xl leading-relaxed">
                  {role === "student"
                    ? "Adversarial property intelligence. Unmasking broker lies with Delhi Fire Service records, floor-sanction blueprints, and crowdsourced student resident photo evidence."
                    : role === "parent"
                    ? "Official municipal due diligence for parents. Comprehensive safety audits evaluating fire evacuation stairs, monsoon basement flood risks, and rental agreement deposit traps."
                    : "Claim your student accommodation, submit certified Delhi Fire Service FSCs and MCD blueprints to clear unverified scan notices and earn the SafeStay Verified badge."}
                </p>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  onClick={() => setIsAgreementModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 transition flex items-center gap-2 shadow"
                >
                  <FileText className="w-4 h-4" />
                  <span>Audit Rental Agreement</span>
                </button>
              </div>
            </div>
          </div>

          {/* Search & Multi-Campus Filtering Control Panel */}
          <div className="bg-canvas-surface border border-canvas-border rounded-2xl p-5 space-y-4 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Search Bar */}
              <div className="md:col-span-6 relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by PG name, street, or tags (e.g. Kaveri, Raja Mahendra, Janakpuri, Mess)..."
                  className="w-full bg-canvas-charcoal border border-canvas-border rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-stamp-emerald transition"
                />
              </div>

              {/* Campus Selector */}
              <div className="md:col-span-3">
                <select
                  value={selectedCollege}
                  onChange={(e) => setSelectedCollege(e.target.value)}
                  className="w-full bg-canvas-charcoal border border-canvas-border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-stamp-emerald font-mono"
                >
                  <option value="ALL">All Delhi Campuses</option>
                  <option value="MSIT">MSIT Janakpuri (West Delhi)</option>
                  <option value="IGDTUW">IGDTUW Kashmere Gate (North Delhi)</option>
                </select>
              </div>

              {/* Verification Status Filter */}
              <div className="md:col-span-3">
                <select
                  value={selectedVerificationFilter}
                  onChange={(e) => setSelectedVerificationFilter(e.target.value)}
                  className="w-full bg-canvas-charcoal border border-canvas-border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-stamp-emerald font-mono"
                >
                  <option value="ALL">All Verification Statuses</option>
                  <option value="VERIFIED">Student Verified Only</option>
                  <option value="UNVERIFIED">Unverified Scans Only</option>
                </select>
              </div>
            </div>

            {/* Quick Toggle Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-canvas-border/60">
              <span className="text-xs font-mono text-gray-400 mr-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                <span>Filters:</span>
              </span>

              <button
                onClick={() => setZeroBasementOnly(!zeroBasementOnly)}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
                  zeroBasementOnly
                    ? "bg-emerald-950 text-emerald-400 border border-emerald-500/50"
                    : "bg-canvas-charcoal text-gray-400 hover:text-white border border-canvas-border"
                }`}
              >
                <span>Zero Basement Risk Only</span>
              </button>

              <button
                onClick={() => {
                  setSelectedCollege("MSIT");
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition ${
                  selectedCollege === "MSIT"
                    ? "bg-stamp-emerald text-white"
                    : "bg-canvas-charcoal text-gray-400 hover:text-white border border-canvas-border"
                }`}
              >
                MSIT Janakpuri Hostels
              </button>

              <button
                onClick={() => {
                  setSelectedCollege("IGDTUW");
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition ${
                  selectedCollege === "IGDTUW"
                    ? "bg-stamp-emerald text-white"
                    : "bg-canvas-charcoal text-gray-400 hover:text-white border border-canvas-border"
                }`}
              >
                IGDTUW Kashmere Gate Hostels
              </button>
            </div>
          </div>

          {/* Dossiers Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-white">
                Declassified Investigation Dossiers ({filteredDossiers.length})
              </h2>
              <span className="text-xs font-mono text-gray-400">
                Click any case file to inspect complete civic proofs
              </span>
            </div>

            {filteredDossiers.length === 0 ? (
              <div className="bg-canvas-surface border border-canvas-border rounded-2xl p-12 text-center space-y-3">
                <ShieldAlert className="w-10 h-10 text-gray-500 mx-auto" />
                <h3 className="font-serif text-lg text-white font-bold">
                  No Matching Case Files Found
                </h3>
                <p className="text-xs text-gray-400 font-mono">
                  Try adjusting your search terms or filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredDossiers.map((dossier) => (
                  <DossierCard key={dossier.id} dossier={dossier} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-16 bg-canvas-surface border-t border-canvas-border py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            <span>SafeStay Civic OSINT Engine • Delhi NCR Student Accommodation Trust Protocol</span>
          </div>
          <div>Protected under Section 79 of Information Technology Act, 2000</div>
        </div>
      </footer>

      {/* Modals */}
      <AgreementVettingTool
        isOpen={isAgreementModalOpen}
        onClose={() => setIsAgreementModalOpen(false)}
      />

      <BountyWalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
      />

      {claimDossierId && (
        <LandlordVerificationModal
          dossierId={claimDossierId}
          propertyName={dossiers.find((d) => d.id === claimDossierId)?.name || "Property"}
          isOpen={!!claimDossierId}
          onClose={() => setClaimDossierId(null)}
        />
      )}
    </div>
  );
}
