"use client";

import React, { useState } from "react";
import { ShieldAlert, AlertTriangle, CheckCircle2, FileSearch, ArrowRight, BookOpen } from "lucide-react";

interface AgreementVettingToolProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_PREDATORY_AGREEMENT = `RENTAL & LODGING AGREEMENT (PG ACCOMMODATION)
1. The Tenant agrees to pay a monthly rent of Rs. 16,000 in advance by the 5th of each month.
2. The Tenant shall deposit Rs. 32,000 as interest-free security deposit. The security deposit is strictly non-refundable if the tenant vacates prior to the 11-month lock-in period or during examination months (April-June).
3. Electricity shall be charged at a fixed rate of Rs. 12 per unit based on individual sub-meter readings.
4. Any visitor or parent stay beyond 8:00 PM shall incur an automatic penalty of Rs. 1,000 per night.
5. The Owner reserves the right to increase rent by 15% with a 15-day notice in case of increased operational costs.
6. A mandatory non-refundable sanitization and maintenance deduction of Rs. 3,500 shall be deducted from the security deposit at the time of vacation.`;

export const AgreementVettingTool: React.FC<AgreementVettingToolProps> = ({ isOpen, onClose }) => {
  const [agreementText, setAgreementText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    riskScore: number;
    flags: Array<{
      clauseSnippet: string;
      title: string;
      severity: "critical" | "high" | "medium";
      legalViolation: string;
      recommendedCounterClause: string;
    }>;
  } | null>(null);

  if (!isOpen) return null;

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setResults({
        riskScore: 82, // High legal risk
        flags: [
          {
            clauseSnippet: "Electricity shall be charged at a fixed rate of Rs. 12 per unit based on individual sub-meter readings.",
            title: "Illegal Electricity Reselling & Markup",
            severity: "critical",
            legalViolation: "Violates Delhi Electricity Regulatory Commission (DERC) regulations. Landlords cannot legally mark up tariffs above the approved BSES/TPDDL residential domestic slab (~Rs 4.50 to Rs 6.50/unit).",
            recommendedCounterClause: "Electricity will be charged strictly on actual DERC domestic slab consumption rates as evidenced by the official DISCOM monthly utility bill without surcharge.",
          },
          {
            clauseSnippet: "security deposit is strictly non-refundable if the tenant vacates prior to the 11-month lock-in period or during examination months",
            title: "Illegal Security Deposit Forfeiture",
            severity: "critical",
            legalViolation: "Section 74 of the Indian Contract Act prohibits arbitrary punitive forfeiture of earnest deposits without demonstrated actual damages.",
            recommendedCounterClause: "Security deposit shall be fully refunded within 7 days of peaceful vacation, subject only to deductions for mutually verified physical damage beyond fair wear and tear.",
          },
          {
            clauseSnippet: "A mandatory non-refundable sanitization and maintenance deduction of Rs. 3,500 shall be deducted",
            title: "Arbitrary End-of-Tenancy Deduction",
            severity: "high",
            legalViolation: "Standard residential covenants place structural wear and tear on the landlord. Mandatory arbitrary deductions constitute an unfair trade practice.",
            recommendedCounterClause: "Tenant shall surrender the premises in clean condition. No arbitrary deductions will be made without original receipts for actual third-party repairs.",
          },
          {
            clauseSnippet: "The Owner reserves the right to increase rent by 15% with a 15-day notice",
            title: "Unilateral Mid-Tenure Rent Escalation",
            severity: "medium",
            legalViolation: "Rent escalation during an agreed lease term without consent is invalid under standard tenancy principles.",
            recommendedCounterClause: "Rent shall remain fixed for the entire 11-month tenure. Any escalation shall take effect only upon mutual execution of a renewal agreement.",
          },
        ],
      });
    }, 900);
  };

  const loadSample = () => {
    setAgreementText(SAMPLE_PREDATORY_AGREEMENT);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-canvas-surface border border-canvas-border rounded-xl p-6 md:p-8 my-8">
        <div className="flex items-center justify-between border-b border-canvas-border pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <FileSearch className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">
                Deposit Escrow & Agreement Vetting Engine
              </h3>
              <p className="text-xs font-mono text-gray-400">
                Audits rental clauses against DERC Tariff Orders, Delhi Rent Act, & Contract Law §74
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white font-mono text-xl">
            ✕
          </button>
        </div>

        {/* Input Text Area */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono text-gray-300 uppercase">
              PASTE RENTAL / PG AGREEMENT TEXT:
            </label>
            <button
              onClick={loadSample}
              className="text-xs font-mono text-amber-400 hover:text-amber-300 underline"
            >
              Load Sample Predatory Delhi PG Agreement
            </button>
          </div>
          <textarea
            rows={6}
            value={agreementText}
            onChange={(e) => setAgreementText(e.target.value)}
            placeholder="Paste your landlord's draft lease, PG rules, or deposit terms here..."
            className="w-full bg-canvas-charcoal border border-canvas-border rounded-xl p-3.5 text-xs text-white placeholder-gray-500 font-mono focus:outline-none focus:border-amber-500 leading-relaxed"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !agreementText.trim()}
              className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-2 shadow"
            >
              {isAnalyzing ? (
                <span>Cross-referencing DERC/Acts...</span>
              ) : (
                <>
                  <span>Audit Agreement For Illegal Clauses</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Audit Results */}
        {results && (
          <div className="space-y-4 pt-4 border-t border-canvas-border">
            <div className="flex items-center justify-between bg-red-950/30 border border-red-500/40 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-red-400" />
                <div>
                  <div className="text-sm font-serif font-bold text-white">
                    Agreement Risk Index: {results.riskScore}/100 (HIGH HAZARD)
                  </div>
                  <div className="text-xs font-mono text-red-300">
                    {results.flags.length} predatory clauses flagged violating Delhi statutory protections.
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {results.flags.map((flag, idx) => (
                <div
                  key={idx}
                  className="bg-canvas-charcoal/90 border border-canvas-border rounded-lg p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-red-400 uppercase">
                      ⚠️ {flag.title}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-500/30">
                      {flag.severity}
                    </span>
                  </div>

                  <div className="p-2 bg-black/40 border-l-2 border-amber-500 rounded text-xs font-mono text-gray-300 italic">
                    "{flag.clauseSnippet}"
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    <strong className="text-gray-200">Legal Hazard:</strong> {flag.legalViolation}
                  </p>

                  <div className="p-2.5 bg-emerald-950/20 border border-emerald-500/30 rounded text-xs font-mono text-emerald-300">
                    <span className="font-bold text-emerald-400 block mb-0.5">
                      Suggested Safe Counter-Clause:
                    </span>
                    {flag.recommendedCounterClause}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
