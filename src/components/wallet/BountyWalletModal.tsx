"use client";

import React, { useState } from "react";
import { useUserRole } from "@/context/UserRoleContext";
import { Wallet, ArrowDownRight, CheckCircle2, AlertCircle, ShieldCheck, Zap } from "lucide-react";

interface BountyWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BountyWalletModal: React.FC<BountyWalletModalProps> = ({ isOpen, onClose }) => {
  const { user, withdrawWalletUPI } = useUserRole();
  const [upiId, setUpiId] = useState("student.residency@okhdfcbank");
  const [amount, setAmount] = useState(200);
  const [statusMessage, setStatusMessage] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const result = withdrawWalletUPI(upiId, amount);
    setStatusMessage(result);
    if (result.success) {
      setTimeout(() => {
        setStatusMessage(null);
        onClose();
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-md bg-canvas-surface border border-canvas-border rounded-xl p-6 my-8">
        <div className="flex items-center justify-between border-b border-canvas-border pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white">Resident Bounty Wallet</h3>
              <span className="text-[10px] font-mono text-emerald-400">NPCI / UPI DIRECT PAYOUT</span>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white font-mono text-lg">
            ✕
          </button>
        </div>

        {/* Current Balance Card */}
        <div className="bg-gradient-to-br from-emerald-950/40 via-canvas-charcoal to-canvas-surface border border-emerald-500/40 rounded-xl p-5 mb-5 relative overflow-hidden">
          <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">
            Available Unlocked Balance
          </div>
          <div className="flex items-baseline gap-1 text-3xl font-mono font-bold text-emerald-300">
            <span>₹</span>
            <span>{user?.walletBalance || 0}</span>
          </div>
          <div className="text-[11px] font-mono text-gray-400 mt-2 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-stamp-emerald" />
            <span>Earned via Geofenced Visual Evidence & Verified AMAs</span>
          </div>
        </div>

        {statusMessage && (
          <div
            className={`p-3.5 rounded-lg text-xs font-mono mb-4 flex items-start gap-2.5 ${
              statusMessage.success
                ? "bg-emerald-950/50 border border-emerald-500/50 text-emerald-300"
                : "bg-red-950/50 border border-red-500/50 text-red-300"
            }`}
          >
            {statusMessage.success ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            )}
            <p className="leading-relaxed">{statusMessage.message}</p>
          </div>
        )}

        {/* Withdrawal Form */}
        <form onSubmit={handleWithdraw} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1">
              BENEFICIARY UPI ID (VPA)
            </label>
            <input
              type="text"
              required
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-stamp-emerald font-mono"
              placeholder="e.g. mobile@paytm or name@okaxis"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-mono text-gray-400">
                WITHDRAWAL AMOUNT (₹)
              </label>
              <span className="text-[10px] font-mono text-gray-500">Min: ₹200</span>
            </div>
            <input
              type="number"
              min={200}
              max={user?.walletBalance || 200}
              required
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-stamp-emerald font-mono"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-canvas-elevated hover:bg-canvas-surface border border-canvas-border rounded-lg text-xs font-mono text-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!user || user.walletBalance < 200}
              className="px-5 py-2 bg-stamp-emerald hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-xs font-mono font-bold text-white shadow flex items-center gap-1.5"
            >
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span>Withdraw to UPI</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
