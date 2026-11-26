"use client";

import React, { useState } from "react";
import { VerificationData, StudentVerifier } from "@/types/dossier";
import { useUserRole } from "@/context/UserRoleContext";
import { ShieldCheck, ShieldAlert, Award, ThumbsUp, PlusCircle, CheckCircle2, Building2 } from "lucide-react";

interface StudentVerificationBadgeProps {
  dossierId: string;
  verification: VerificationData;
  onOpenBusinessVerifyModal?: () => void;
}

export const StudentVerificationBadge: React.FC<StudentVerificationBadgeProps> = ({
  dossierId,
  verification,
  onOpenBusinessVerifyModal,
}) => {
  const { role, user, verifyDossierAsStudent, upvoteVerifier } = useUserRole();
  const [showModal, setShowModal] = useState(false);
  const [showListModal, setShowListModal] = useState(false);

  // Form states
  const [course, setCourse] = useState("B.Tech CSE");
  const [batchYear, setBatchYear] = useState("2024-2028");
  const [roomOrHostel, setRoomOrHostel] = useState("Wing A, 2nd Floor");
  const [proofType, setProofType] = useState<"college_id" | "rent_receipt" | "allotment_slip">("college_id");
  const [submitted, setSubmitted] = useState(false);

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyDossierAsStudent(dossierId, {
      maskedName: user?.name ? `${user.name.split(" ")[0]}***` : "Student***",
      college: user?.college || "Delhi University",
      course,
      batchYear,
      roomOrHostel,
      proofType,
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowModal(false);
    }, 1200);
  };

  const isUnverified = verification.status === "unverified" || verification.studentVerificationCount === 0;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {/* Verification Status Pill */}
        {isUnverified ? (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-amber-950/30 border border-amber-500/50 text-amber-400">
            <ShieldAlert className="w-4 h-4 animate-pulse" />
            <span>UNVERIFIED SCAN (0 STUDENT ATTESTATIONS)</span>
          </div>
        ) : (
          <button
            onClick={() => setShowListModal(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-500/60 text-emerald-300 transition shadow-[0_0_12px_rgba(5,150,105,0.2)]"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>VERIFIED BY {verification.studentVerificationCount} RESIDENT STUDENTS</span>
            <span className="text-[10px] bg-emerald-500/20 px-1.5 py-0.5 rounded text-emerald-200">
              View Proofs ↗
            </span>
          </button>
        )}

        {/* Business Verified Tag if present */}
        {verification.businessVerified && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-xs bg-blue-950/40 border border-blue-500/50 text-blue-300">
            <Award className="w-3.5 h-3.5 text-blue-400" />
            <span>BUSINESS ATTESTED</span>
          </div>
        )}

        {/* Action Button: Verify as Student */}
        {role === "student" && (
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-stamp-emerald hover:bg-emerald-600 text-white transition shadow"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Verify as Resident (+₹150 Bounty)</span>
          </button>
        )}

        {/* Action Button: Landlord Claim */}
        {role === "landlord" && !verification.businessVerified && onOpenBusinessVerifyModal && (
          <button
            onClick={onOpenBusinessVerifyModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white transition shadow"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Claim & Verify Property (Owner)</span>
          </button>
        )}
      </div>

      {/* Student Resident Proofs List Modal */}
      {showListModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-canvas-surface border border-canvas-border rounded-xl p-6 my-8">
            <div className="flex items-center justify-between border-b border-canvas-border pb-4 mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-serif text-lg font-bold text-white">
                  Student Verification Ledger ({verification.studentVerificationCount} Attestations)
                </h3>
              </div>
              <button
                onClick={() => setShowListModal(false)}
                className="text-gray-400 hover:text-white text-lg font-mono"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300 mb-4 font-mono leading-relaxed">
              Every verification is cryptographically anchored by student residency credentials (masked to shield students from landlord retaliation under IT Act §79).
            </p>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {verification.studentVerifiers.map((v) => (
                <div
                  key={v.id}
                  className="bg-canvas-charcoal border border-canvas-border rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-emerald-300">
                        {v.maskedName}
                      </span>
                      <span className="text-[10px] font-mono bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                        {v.proofType === "college_id"
                          ? "College ID Verified"
                          : v.proofType === "rent_receipt"
                          ? "Rent Receipt Verified"
                          : "Allotment Slip Verified"}
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5 font-mono">
                      {v.college} • {v.course} ({v.batchYear}) • {v.roomOrHostel}
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono mt-1">
                      Attestation Date: {v.verifiedAt}
                    </div>
                  </div>

                  <button
                    onClick={() => upvoteVerifier(dossierId, v.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 hover:text-emerald-400 bg-canvas-elevated hover:bg-canvas-surface px-2.5 py-1.5 rounded border border-canvas-border transition self-start sm:self-center"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Helpful ({v.upvotes})</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowListModal(false)}
                className="px-4 py-2 bg-canvas-elevated hover:bg-canvas-surface border border-canvas-border rounded-lg text-xs font-mono text-gray-300"
              >
                Close Ledger
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Resident Verification Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-canvas-surface border border-canvas-border rounded-xl p-6 my-8">
            <div className="flex items-center justify-between border-b border-canvas-border pb-4 mb-4">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-stamp-emerald" />
                <h3 className="font-serif text-lg font-bold text-white">
                  Resident Verification Submission
                </h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white text-lg font-mono"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="font-serif text-lg text-white font-bold">
                  Attestation Recorded!
                </h4>
                <p className="text-xs text-gray-300 font-mono">
                  ₹150 bounty credited to your resident wallet. Thank you for protecting fellow students.
                </p>
              </div>
            ) : (
              <form onSubmit={handleVerifySubmit} className="space-y-4">
                <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-lg text-xs font-mono text-emerald-300">
                  🎁 Completing this resident verification increases the property's credibility ledger and earns you ₹150 UPI bounty.
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">
                    YOUR COURSE & MAJOR
                  </label>
                  <input
                    type="text"
                    required
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    placeholder="e.g. B.Tech CSE (Evening Shift)"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">
                    BATCH / ACADEMIC YEARS
                  </label>
                  <input
                    type="text"
                    required
                    value={batchYear}
                    onChange={(e) => setBatchYear(e.target.value)}
                    className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    placeholder="e.g. 2024 - 2028"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">
                    WING / FLOOR / ROOM
                  </label>
                  <input
                    type="text"
                    required
                    value={roomOrHostel}
                    onChange={(e) => setRoomOrHostel(e.target.value)}
                    className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    placeholder="e.g. Boys Wing, 3rd Floor"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">
                    VERIFICATION PROOF DOCUMENT TYPE
                  </label>
                  <select
                    value={proofType}
                    onChange={(e) => setProofType(e.target.value as any)}
                    className="w-full bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="college_id">Official College ID Card (Name masked)</option>
                    <option value="rent_receipt">Hostel / PG Rent Payment Receipt</option>
                    <option value="allotment_slip">Hostel Allotment Letter / Slip</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-canvas-elevated hover:bg-canvas-surface border border-canvas-border rounded-lg text-xs font-mono text-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-stamp-emerald hover:bg-emerald-600 rounded-lg text-xs font-mono font-bold text-white shadow"
                  >
                    Submit Verification (+₹150)
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
