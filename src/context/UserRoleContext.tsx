"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserRole, PropertyDossier, StudentVerifier, BusinessDocument } from "@/types/dossier";
import { INITIAL_DOSSIERS } from "@/lib/dossiers-data";

interface UserProfile {
  name: string;
  college?: string;
  role: UserRole;
  walletBalance: number;
  verifiedStudentBadge?: string;
}

interface UserRoleContextType {
  role: UserRole | null;
  user: UserProfile | null;
  dossiers: PropertyDossier[];
  loginAs: (role: UserRole, profileData?: Partial<UserProfile>) => void;
  logout: () => void;
  verifyDossierAsStudent: (
    dossierId: string,
    verifierInfo: Omit<StudentVerifier, "id" | "verifiedAt" | "upvotes">
  ) => boolean;
  verifyDossierAsBusiness: (
    dossierId: string,
    docInfo: BusinessDocument
  ) => boolean;
  addQuestion: (dossierId: string, question: string, category: string) => void;
  addAnswer: (
    dossierId: string,
    questionId: string,
    text: string,
    voiceSeconds?: number
  ) => void;
  upvoteVerifier: (dossierId: string, verifierId: string) => void;
  withdrawWalletUPI: (upiId: string, amount: number) => { success: boolean; message: string };
  isLoaded: boolean;
}

const UserRoleContext = createContext<UserRoleContextType | undefined>(undefined);

const STORAGE_KEYS = {
  ROLE: "safestay_user_role",
  USER: "safestay_user_profile",
  DOSSIERS: "safestay_dossiers_db",
};

export const UserRoleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [dossiers, setDossiers] = useState<PropertyDossier[]>(INITIAL_DOSSIERS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize from LocalStorage
  useEffect(() => {
    try {
      const savedRole = localStorage.getItem(STORAGE_KEYS.ROLE) as UserRole | null;
      const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
      const savedDossiers = localStorage.getItem(STORAGE_KEYS.DOSSIERS);

      if (savedRole) {
        setRole(savedRole);
      }
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      if (savedDossiers) {
        setDossiers(JSON.parse(savedDossiers));
      } else {
        setDossiers(INITIAL_DOSSIERS);
      }
    } catch (e) {
      console.warn("Storage hydration failed", e);
      setDossiers(INITIAL_DOSSIERS);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const saveDossiers = (updated: PropertyDossier[]) => {
    setDossiers(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.DOSSIERS, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save dossiers", e);
    }
  };

  const loginAs = (selectedRole: UserRole, profileData?: Partial<UserProfile>) => {
    const defaultUser: UserProfile = {
      name:
        selectedRole === "student"
          ? "Rohan K. (Student Investigator)"
          : selectedRole === "parent"
          ? "Sunil Sharma (Guardian)"
          : "Capital Estates (PG Management)",
      college: selectedRole === "student" ? "MSIT Janakpuri" : undefined,
      role: selectedRole,
      walletBalance: selectedRole === "student" ? 250 : 0,
      verifiedStudentBadge: selectedRole === "student" ? "Student Resident #ID-9821" : undefined,
      ...profileData,
    };

    setRole(selectedRole);
    setUser(defaultUser);

    try {
      localStorage.setItem(STORAGE_KEYS.ROLE, selectedRole);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(defaultUser));
    } catch (e) {
      console.error("Storage error", e);
    }
  };

  const logout = () => {
    setRole(null);
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.ROLE);
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (e) {
      console.error("Storage error", e);
    }
  };

  const verifyDossierAsStudent = (
    dossierId: string,
    verifierInfo: Omit<StudentVerifier, "id" | "verifiedAt" | "upvotes">
  ): boolean => {
    const updated = dossiers.map((d) => {
      if (d.id === dossierId) {
        const newVerifier: StudentVerifier = {
          ...verifierInfo,
          id: `v-user-${Date.now()}`,
          verifiedAt: new Date().toISOString().split("T")[0],
          upvotes: 1,
        };

        const newCount = d.verification.studentVerificationCount + 1;
        let newStatus = d.verification.status;

        if (d.verification.businessVerified) {
          newStatus = "dual_verified";
        } else {
          newStatus = "student_verified";
        }

        return {
          ...d,
          verification: {
            ...d.verification,
            status: newStatus,
            studentVerificationCount: newCount,
            studentVerifiers: [newVerifier, ...d.verification.studentVerifiers],
          },
        };
      }
      return d;
    });

    saveDossiers(updated);

    // Credit student wallet bounty
    if (user && role === "student") {
      const updatedUser = {
        ...user,
        walletBalance: user.walletBalance + 150,
      };
      setUser(updatedUser);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
    }

    return true;
  };

  const verifyDossierAsBusiness = (
    dossierId: string,
    docInfo: BusinessDocument
  ): boolean => {
    const updated = dossiers.map((d) => {
      if (d.id === dossierId) {
        let newStatus = d.verification.status;
        if (d.verification.studentVerificationCount > 0) {
          newStatus = "dual_verified";
        } else {
          newStatus = "business_verified";
        }

        const existingDocs = d.verification.businessDocuments || [];

        return {
          ...d,
          verification: {
            ...d.verification,
            status: newStatus,
            businessVerified: true,
            businessVerifiedAt: new Date().toISOString().split("T")[0],
            businessDocuments: [docInfo, ...existingDocs],
          },
        };
      }
      return d;
    });

    saveDossiers(updated);
    return true;
  };

  const addQuestion = (dossierId: string, question: string, category: string) => {
    const updated = dossiers.map((d) => {
      if (d.id === dossierId) {
        const newQ = {
          id: `qa-${Date.now()}`,
          category,
          question,
          askedBy: user?.name || "Verified Parent/Student",
          date: new Date().toISOString().split("T")[0],
          answers: [],
        };
        return {
          ...d,
          qa: [newQ, ...d.qa],
        };
      }
      return d;
    });
    saveDossiers(updated);
  };

  const addAnswer = (
    dossierId: string,
    questionId: string,
    text: string,
    voiceSeconds?: number
  ) => {
    const updated = dossiers.map((d) => {
      if (d.id === dossierId) {
        return {
          ...d,
          qa: d.qa.map((q) => {
            if (q.id === questionId) {
              const newAns = {
                id: `ans-${Date.now()}`,
                author: user?.name || "Verified Resident",
                verifiedResidentBadge: user?.verifiedStudentBadge || "Resident • Verified 2026",
                text,
                audioVoiceNoteSeconds: voiceSeconds,
                upvotes: 0,
                bountyEarnedInr: 100,
              };
              return {
                ...q,
                answers: [...q.answers, newAns],
              };
            }
            return q;
          }),
        };
      }
      return d;
    });

    saveDossiers(updated);

    if (user && role === "student") {
      const updatedUser = {
        ...user,
        walletBalance: user.walletBalance + 100,
      };
      setUser(updatedUser);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
    }
  };

  const upvoteVerifier = (dossierId: string, verifierId: string) => {
    const updated = dossiers.map((d) => {
      if (d.id === dossierId) {
        return {
          ...d,
          verification: {
            ...d.verification,
            studentVerifiers: d.verification.studentVerifiers.map((v) =>
              v.id === verifierId ? { ...v, upvotes: v.upvotes + 1 } : v
            ),
          },
        };
      }
      return d;
    });
    saveDossiers(updated);
  };

  const withdrawWalletUPI = (upiId: string, amount: number) => {
    if (!user || user.walletBalance < amount) {
      return { success: false, message: "Insufficient wallet balance." };
    }
    if (amount < 200) {
      return { success: false, message: "Minimum withdrawal threshold is ₹200." };
    }

    const updatedUser = {
      ...user,
      walletBalance: user.walletBalance - amount,
    };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));

    return {
      success: true,
      message: `Successfully initiated payout of ₹${amount} to ${upiId}. Reference: UPI-RR-${Date.now()}`,
    };
  };

  return (
    <UserRoleContext.Provider
      value={{
        role,
        user,
        dossiers,
        loginAs,
        logout,
        verifyDossierAsStudent,
        verifyDossierAsBusiness,
        addQuestion,
        addAnswer,
        upvoteVerifier,
        withdrawWalletUPI,
        isLoaded,
      }}
    >
      {children}
    </UserRoleContext.Provider>
  );
};

export const useUserRole = () => {
  const context = useContext(UserRoleContext);
  if (!context) {
    throw new Error("useUserRole must be used within a UserRoleProvider");
  }
  return context;
};
