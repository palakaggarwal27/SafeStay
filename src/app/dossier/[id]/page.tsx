"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUserRole } from "@/context/UserRoleContext";
import { Navbar } from "@/components/common/Navbar";
import { RoleSelectionModal } from "@/components/auth/RoleSelectionModal";
import { DetectiveTerminal } from "@/components/student/DetectiveTerminal";
import { ParentDossierView } from "@/components/parent/ParentDossierView";
import { AgreementVettingTool } from "@/components/legal/AgreementVettingTool";
import { BountyWalletModal } from "@/components/wallet/BountyWalletModal";
import { LandlordVerificationModal } from "@/components/landlord/LandlordVerificationModal";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function DossierDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { role, dossiers, isLoaded } = useUserRole();

  const [isAgreementModalOpen, setIsAgreementModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isLandlordModalOpen, setIsLandlordModalOpen] = useState(false);

  const dossierId = params.id as string;
  const dossier = dossiers.find((d) => d.id === dossierId);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-canvas-charcoal flex items-center justify-center font-mono text-emerald-400">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
          <span>DECLASSIFYING CASE FILE...</span>
        </div>
      </div>
    );
  }

  if (!role) {
    return <RoleSelectionModal />;
  }

  if (!dossier) {
    return (
      <div className="min-h-screen bg-canvas-charcoal text-white flex flex-col justify-between">
        <Navbar />
        <div className="max-w-xl mx-auto text-center p-8 space-y-4">
          <ShieldAlert className="w-12 h-12 text-red-400 mx-auto" />
          <h2 className="text-2xl font-serif font-bold">Case File Not Found</h2>
          <p className="text-xs font-mono text-gray-400">
            Dossier reference ID "{dossierId}" could not be retrieved from the active civic registry.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stamp-emerald text-white text-xs font-mono font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Bureau Registry</span>
          </Link>
        </div>
        <div />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas-charcoal text-gray-100 flex flex-col justify-between">
      <div>
        <Navbar
          onOpenAgreementModal={() => setIsAgreementModalOpen(true)}
          onOpenWalletModal={() => setIsWalletModalOpen(true)}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-emerald-400 transition mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Bureau Registry</span>
          </Link>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          {/* Render dedicated view based on role selected at login */}
          {role === "parent" ? (
            <ParentDossierView dossier={dossier} />
          ) : (
            <DetectiveTerminal
              dossier={dossier}
              onOpenBusinessVerifyModal={() => setIsLandlordModalOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-16 bg-canvas-surface border-t border-canvas-border py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            <span>SafeStay Civic OSINT Engine � Case File #{dossier.dossierRefCode}</span>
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

      <LandlordVerificationModal
        dossierId={dossier.id}
        propertyName={dossier.name}
        isOpen={isLandlordModalOpen}
        onClose={() => setIsLandlordModalOpen(false)}
      />
    </div>
  );
}
