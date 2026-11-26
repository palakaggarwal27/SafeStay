"use client";

import React from "react";
import { motion } from "framer-motion";

export type StampType =
  | "verified"
  | "unverified"
  | "violation"
  | "basement_hazard"
  | "sealing_risk"
  | "dual_verified";

interface RubberStampProps {
  type: StampType;
  customText?: string;
  size?: "sm" | "md" | "lg";
  angle?: number;
}

export const RubberStamp: React.FC<RubberStampProps> = ({
  type,
  customText,
  size = "md",
  angle = -7,
}) => {
  const getStampConfig = () => {
    switch (type) {
      case "verified":
        return {
          text: customText || "VERIFIED COMPLIANT",
          color: "text-emerald-500",
          border: "border-emerald-500/90",
          bg: "bg-emerald-950/20",
          shadow: "shadow-[0_0_15px_rgba(5,150,105,0.3)]",
        };
      case "dual_verified":
        return {
          text: customText || "DUAL-VERIFIED • RESIDENTS & DOCS",
          color: "text-emerald-400",
          border: "border-emerald-400 border-double border-4",
          bg: "bg-emerald-950/30",
          shadow: "shadow-[0_0_20px_rgba(16,185,129,0.4)]",
        };
      case "unverified":
        return {
          text: customText || "UNVERIFIED SCAN // PENDING RESIDENT AUDIT",
          color: "text-amber-500/90",
          border: "border-amber-500/80 border-dashed",
          bg: "bg-amber-950/20",
          shadow: "shadow-[0_0_12px_rgba(217,119,6,0.2)]",
        };
      case "violation":
        return {
          text: customText || "FIRE / CIVIC VIOLATION",
          color: "text-rose-500",
          border: "border-rose-600",
          bg: "bg-rose-950/30",
          shadow: "shadow-[0_0_18px_rgba(225,29,72,0.4)]",
        };
      case "basement_hazard":
        return {
          text: customText || "UNAUTHORIZED BASEMENT OCCUPANCY",
          color: "text-red-500",
          border: "border-red-600 border-2",
          bg: "bg-red-950/40",
          shadow: "shadow-[0_0_20px_rgba(239,68,68,0.5)]",
        };
      case "sealing_risk":
        return {
          text: customText || "MCD SEALING WRIT PENDING",
          color: "text-orange-500",
          border: "border-orange-500",
          bg: "bg-orange-950/30",
          shadow: "shadow-[0_0_15px_rgba(249,115,22,0.3)]",
        };
    }
  };

  const config = getStampConfig();

  const sizeStyles = {
    sm: "px-2.5 py-1 text-[10px] tracking-wider border",
    md: "px-4 py-1.5 text-xs sm:text-sm tracking-widest border-2",
    lg: "px-6 py-2.5 text-sm sm:text-base tracking-[0.2em] border-2 sm:border-4 font-black",
  }[size];

  return (
    <motion.div
      initial={{ scale: 2.2, opacity: 0, rotate: angle - 10 }}
      animate={{ scale: 1, opacity: 1, rotate: angle }}
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 18,
      }}
      className={`inline-block font-mono font-bold uppercase rounded-sm select-none ${config.color} ${config.border} ${config.bg} ${config.shadow} ${sizeStyles}`}
    >
      <div className="flex items-center gap-1.5 justify-center">
        <span>★</span>
        <span>{config.text}</span>
        <span>★</span>
      </div>
    </motion.div>
  );
};
