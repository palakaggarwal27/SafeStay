"use client";

import React, { useState } from "react";
import { useUserRole } from "@/context/UserRoleContext";
import { Building2, ShieldCheck, CheckCircle2, FileText, Upload } from "lucide-react";

interface LandlordVerificationModalProps {
  dossierId: string;
  propertyName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const LandlordVerificationModal: React.FC<LandlordVerificationModalProps> = ({
  dossierId,
  propertyName,
  isOpen,
  onClose,
}) => {
  const { verifyDossierAsBusiness } = useUserRole();
  const [docName, setDocName] = useState("Delhi Fire Service FSC Certificate");
  const [docType, setDocType] = useState<"fire_noc" | "mcd_sanction" | "trade_license">("fire_noc");
  const [documentRef, setDocumentRef] = useState("DFS/WZ/2026/FSC-991");
  const [issuedBy, setIssuedBy] = useState("Delhi Fire Service HQ, Connaught Place");
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyDossierAsBusiness(dossierId, {
      name: docName,
      docType,
      documentRef,
      issuedBy,
      verifiedDate: new Date().toISOString().split("T")[0],
    });
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-canvas-surface border border-canvas-border rounded-xl p-6 my-8">
        <div className="flex items-center justify-between border-b border-canvas-border pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-stamp-amber" />
            <h3 className="font-serif text-lg font-bold text-white">
              Official Property Attestation Desk
            </h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white font-mono">
            ✕
          </button>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h4 className="font-serif text-lg text-white font-bold">
              Business Attestation Verified!
            </h4>
            <p className="text-xs text-gray-300 font-mono">
              The civic ledger for {propertyName} has been updated with the verified document badge.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-3 bg-amber-950/20 border border-amber-500/30 rounded-lg text-xs font-mono text-amber-300">
              🏛️ As an authorized manager/owner, submitting municipal documentation will clear the "Unverified Scan" warning and provide your listing with the SafeStay Business Verified badge.
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">
                DOCUMENT CLASSIFICATION
              </label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value as any)}
                className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="fire_noc">Delhi Fire Service FSC / Fire NOC</option>
                <option value="mcd_sanction">MCD / DDA Sanctioned Floor Blueprint</option>
                <option value="trade_license">Municipal Corporation Trade / Lodging License</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">
                DOCUMENT TITLE
              </label>
              <input
                type="text"
                required
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                placeholder="e.g. Fire Safety Certificate Renewal"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">
                CERTIFICATE / SANCTION REFERENCE NUMBER
              </label>
              <input
                type="text"
                required
                value={documentRef}
                onChange={(e) => setDocumentRef(e.target.value)}
                className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                placeholder="e.g. DFS/MS/WZ/2026/410"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">
                ISSUING MUNICIPAL AUTHORITY
              </label>
              <input
                type="text"
                required
                value={issuedBy}
                onChange={(e) => setIssuedBy(e.target.value)}
                className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                placeholder="e.g. MCD West Zone Building Dept"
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
                className="px-5 py-2 bg-amber-600 hover:bg-amber-700 rounded-lg text-xs font-mono font-bold text-white shadow"
              >
                Submit Attestation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
