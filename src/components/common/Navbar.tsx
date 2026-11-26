"use client";

import React, { useState } from "react";
import { useUserRole } from "@/context/UserRoleContext";
import { ShieldCheck, Wallet, FileText, UserCheck, RefreshCw, LogOut } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  onOpenAgreementModal?: () => void;
  onOpenWalletModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAgreementModal,
  onOpenWalletModal,
}) => {
  const { role, user, logout } = useUserRole();

  return (
    <header className="sticky top-0 z-40 w-full bg-canvas-charcoal/90 backdrop-blur-md border-b border-canvas-border">
      {/* Top Classified Reference Bar */}
      <div className="bg-canvas-surface/80 border-b border-canvas-border/50 px-4 py-1 flex items-center justify-between text-[11px] font-mono text-gray-400">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
          <span className="text-gray-300 font-semibold">BUREAU NETWORK ACTIVE:</span>
          <span className="text-emerald-400">MCD WEST & NORTH GIS ONLINE</span>
          <span className="hidden md:inline text-gray-600">|</span>
          <span className="hidden md:inline text-gray-400">DFS FIRE NOC DATABASE V2.4</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-gray-500">REF: CASE-DEL/2026-9810</span>
          <button
            onClick={logout}
            className="flex items-center gap-1 text-gray-400 hover:text-white transition text-[10px] bg-canvas-elevated px-2 py-0.5 rounded border border-canvas-border"
            title="Switch Persona or Logout"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span>Switch Role</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-stamp-emerald/10 border border-stamp-emerald/30 flex items-center justify-center text-stamp-emerald group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                SafeStay
              </span>
              <span className="text-[10px] font-mono font-bold bg-stamp-emerald/20 text-stamp-emerald px-1.5 py-0.5 rounded border border-stamp-emerald/30 uppercase">
                CIVIC OSINT
              </span>
            </div>
            <div className="text-[10px] font-mono text-gray-400 tracking-wider uppercase">
              Delhi Property Investigation Agency
            </div>
          </div>
        </Link>

        {/* Action Controls & Persona Status */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Agreement Scanner Button */}
          {onOpenAgreementModal && (
            <button
              onClick={onOpenAgreementModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-300 hover:text-white bg-canvas-surface hover:bg-canvas-elevated border border-canvas-border transition"
            >
              <FileText className="w-3.5 h-3.5 text-stamp-amber" />
              <span className="hidden sm:inline">Rental Agreement Audit</span>
              <span className="sm:hidden">Audit</span>
            </button>
          )}

          {/* Student Wallet Button */}
          {role === "student" && onOpenWalletModal && (
            <button
              onClick={onOpenWalletModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-emerald-400 bg-emerald-950/30 hover:bg-emerald-950/50 border border-emerald-500/30 transition shadow-[0_0_10px_rgba(5,150,105,0.15)]"
            >
              <Wallet className="w-3.5 h-3.5" />
              <span>₹{user?.walletBalance || 0}</span>
              <span className="hidden md:inline text-[10px] text-emerald-500/80">(Bounty)</span>
            </button>
          )}

          {/* Role Indicator Pill */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border bg-canvas-elevated border-canvas-border">
            <span
              className={`w-2 h-2 rounded-full ${
                role === "student"
                  ? "bg-emerald-400"
                  : role === "parent"
                  ? "bg-blue-400"
                  : "bg-amber-400"
              }`}
            />
            <span className="text-gray-300 hidden sm:inline">
              {role === "student"
                ? "Detective Mode"
                : role === "parent"
                ? "Executive Parent Portal"
                : "Landlord Desk"}
            </span>
            <span className="text-gray-300 sm:hidden">
              {role === "student" ? "Student" : role === "parent" ? "Parent" : "Owner"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
