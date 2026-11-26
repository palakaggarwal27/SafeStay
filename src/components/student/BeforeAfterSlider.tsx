"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { MoveHorizontal, ShieldCheck, MapPin } from "lucide-react";

interface BeforeAfterSliderProps {
  title: string;
  brokerBrochureUrl: string;
  studentRealityUrl: string;
  caption: string;
  exifVerified: boolean;
  distanceMetersFromProperty: number;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  title,
  brokerBrochureUrl,
  studentRealityUrl,
  caption,
  exifVerified,
  distanceMetersFromProperty,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="w-full bg-canvas-surface border border-canvas-border rounded-xl p-4 sm:p-5 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <h4 className="font-serif text-white font-semibold text-base sm:text-lg">
          {title}
        </h4>
        <div className="flex items-center gap-2">
          {exifVerified ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded">
              <ShieldCheck className="w-3 h-3" />
              <span>EXIF GPS VERIFIED ({distanceMetersFromProperty}m)</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-400 bg-amber-950/40 border border-amber-500/30 px-2 py-0.5 rounded">
              <MapPin className="w-3 h-3" />
              <span>UNVERIFIED GEOLOCATION</span>
            </span>
          )}
        </div>
      </div>

      {/* Interactive Slider Frame */}
      <div
        ref={containerRef}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative w-full h-72 sm:h-96 rounded-lg overflow-hidden select-none cursor-ew-resize bg-black border border-canvas-border"
      >
        {/* Background Image: Student Ground Reality */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={studentRealityUrl}
            alt="Student Ground Reality"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 right-3 bg-red-950/80 backdrop-blur-sm border border-red-500/40 text-red-300 font-mono text-xs px-2.5 py-1 rounded shadow">
            STUDENT REALITY (GROUND TRUTH)
          </div>
        </div>

        {/* Foreground Image: Broker Brochure (Clipped via clipPath) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={brokerBrochureUrl}
            alt="Broker Marketing Brochure"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 bg-blue-950/80 backdrop-blur-sm border border-blue-500/40 text-blue-300 font-mono text-xs px-2.5 py-1 rounded shadow">
            BROKER MARKETING BROCHURE
          </div>
        </div>

        {/* Slider Handle Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] z-20 pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-gray-900 shadow-xl flex items-center justify-center pointer-events-auto cursor-grab">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2 text-xs text-gray-400 font-mono">
        <span className="text-stamp-emerald font-bold shrink-0">EVIDENCE NOTE:</span>
        <p className="leading-relaxed">{caption}</p>
      </div>
    </div>
  );
};
