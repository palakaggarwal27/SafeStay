"use client";

import React, { useState } from "react";
import { useUserRole } from "@/context/UserRoleContext";
import { UserRole } from "@/types/dossier";
import { ShieldAlert, GraduationCap, Users, Building2, ArrowRight, CheckCircle2, Lock } from "lucide-react";

export const RoleSelectionModal: React.FC = () => {
  const { loginAs } = useUserRole();
  const [selectedRole, setSelectedRole] = useState<UserRole>("student");
  const [name, setName] = useState("");
  const [collegeOrOrg, setCollegeOrOrg] = useState("MSIT Janakpuri");

  const handleEnter = () => {
    loginAs(selectedRole, {
      name: name.trim() || undefined,
      college: selectedRole === "student" ? collegeOrOrg : undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-canvas-charcoal/95 backdrop-blur-md p-4 overflow-y-auto">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="relative w-full max-w-4xl bg-canvas-surface border border-canvas-border rounded-2xl shadow-2xl overflow-hidden p-6 md:p-10 my-8">
        {/* Top Header Badge */}
        <div className="flex items-center justify-between border-b border-canvas-border pb-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-stamp-emerald/10 border border-stamp-emerald/30 flex items-center justify-center text-stamp-emerald">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-stamp-emerald font-semibold">
                  SECURE ACCESS GATEWAY
                </span>
                <span className="text-[10px] font-mono bg-canvas-elevated px-2 py-0.5 rounded text-gray-400">
                  BUILD 2026.11
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-serif text-white tracking-tight mt-0.5">
                SafeStay Intelligence Bureau
              </h1>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-gray-400 bg-canvas-elevated px-3 py-1.5 rounded-md border border-canvas-border">
            <Lock className="w-3.5 h-3.5 text-stamp-emerald" />
            <span>IT ACT §79 PROTECTED</span>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            SafeStay operates specialized intelligence interfaces based on your role. Please select your persona to enter the tailored environment:
          </p>
        </div>

        {/* Persona Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Option 1: Student Investigator */}
          <div
            onClick={() => setSelectedRole("student")}
            className={`cursor-pointer rounded-xl border p-5 transition-all relative overflow-hidden flex flex-col justify-between ${
              selectedRole === "student"
                ? "bg-canvas-elevated/90 border-stamp-emerald shadow-[0_0_25px_rgba(5,150,105,0.2)]"
                : "bg-canvas-elevated/30 border-canvas-border hover:border-gray-600 hover:bg-canvas-elevated/60"
            }`}
          >
            {selectedRole === "student" && (
              <div className="absolute top-3 right-3 text-stamp-emerald">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}
            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-white font-semibold mb-1">
                Student Investigator
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                Tactile Classified Case Files, unfiltered Reddit OSINT quotes, Before/After evidence sliders, and student bounty payouts.
              </p>
            </div>
            <div className="pt-3 border-t border-canvas-border/50 text-[11px] font-mono text-emerald-400">
              ⚡ Retro Detective Mode + UPI Wallet
            </div>
          </div>

          {/* Option 2: Parent / Guardian */}
          <div
            onClick={() => setSelectedRole("parent")}
            className={`cursor-pointer rounded-xl border p-5 transition-all relative overflow-hidden flex flex-col justify-between ${
              selectedRole === "parent"
                ? "bg-canvas-elevated/90 border-blue-500 shadow-[0_0_25px_rgba(37,99,235,0.2)]"
                : "bg-canvas-elevated/30 border-canvas-border hover:border-gray-600 hover:bg-canvas-elevated/60"
            }`}
          >
            {selectedRole === "parent" && (
              <div className="absolute top-3 right-3 text-blue-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}
            <div>
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-white font-semibold mb-1">
                Parent / Guardian
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                Executive high-contrast reports, letter safety grades, fire evacuation audits, basement flood alerts, and WhatsApp shareable cards.
              </p>
            </div>
            <div className="pt-3 border-t border-canvas-border/50 text-[11px] font-mono text-blue-400">
              📋 Executive Parent Dossier + PDF View
            </div>
          </div>

          {/* Option 3: Landlord / Property Owner */}
          <div
            onClick={() => setSelectedRole("landlord")}
            className={`cursor-pointer rounded-xl border p-5 transition-all relative overflow-hidden flex flex-col justify-between ${
              selectedRole === "landlord"
                ? "bg-canvas-elevated/90 border-amber-500 shadow-[0_0_25px_rgba(217,119,6,0.2)]"
                : "bg-canvas-elevated/30 border-canvas-border hover:border-gray-600 hover:bg-canvas-elevated/60"
            }`}
          >
            {selectedRole === "landlord" && (
              <div className="absolute top-3 right-3 text-amber-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}
            <div>
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-white font-semibold mb-1">
                Property Owner / PG
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                Attest compliance, upload Delhi Fire Service NOCs, clear unverified scan notices, and respond formally to resident queries.
              </p>
            </div>
            <div className="pt-3 border-t border-canvas-border/50 text-[11px] font-mono text-amber-400">
              🏛️ Official Verification Desk
            </div>
          </div>
        </div>

        {/* Identity Input Fields */}
        <div className="bg-canvas-charcoal/80 border border-canvas-border rounded-xl p-5 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1.5 uppercase">
                {selectedRole === "student"
                  ? "Your Name / Anonymous Pseudonym"
                  : selectedRole === "parent"
                  ? "Parent / Guardian Name"
                  : "Authorized Property Manager Name"}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  selectedRole === "student"
                    ? "e.g. Rohan Sharma"
                    : selectedRole === "parent"
                    ? "e.g. Sunil Sharma"
                    : "e.g. Rajesh Kumar (Manager)"
                }
                className="w-full bg-canvas-surface border border-canvas-border rounded-lg px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-stamp-emerald transition"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1.5 uppercase">
                {selectedRole === "student"
                  ? "Target College / University"
                  : selectedRole === "parent"
                  ? "Child's Target College"
                  : "PG / Hostel Name"}
              </label>
              <select
                value={collegeOrOrg}
                onChange={(e) => setCollegeOrOrg(e.target.value)}
                className="w-full bg-canvas-surface border border-canvas-border rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-stamp-emerald transition"
              >
                <option value="MSIT Janakpuri">MSIT Janakpuri (West Delhi)</option>
                <option value="IGDTUW Kashmere Gate">IGDTUW Kashmere Gate (North Delhi)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-gray-400 font-mono">
            * You can switch personas later via the top-right credentials bar.
          </div>
          <button
            onClick={handleEnter}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-medium text-sm transition-all shadow-lg ${
              selectedRole === "student"
                ? "bg-stamp-emerald hover:bg-emerald-600 text-white shadow-stamp-emerald/30"
                : selectedRole === "parent"
                ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30"
                : "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/30"
            }`}
          >
            <span>
              {selectedRole === "student"
                ? "Launch Detective Terminal"
                : selectedRole === "parent"
                ? "Open Executive Parent Dossier"
                : "Enter Landlord Desk"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
