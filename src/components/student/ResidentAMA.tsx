"use client";

import React, { useState } from "react";
import { ResidentQAItem } from "@/types/dossier";
import { useUserRole } from "@/context/UserRoleContext";
import { MessageSquare, Play, Pause, ThumbsUp, Send, Mic, ShieldCheck, Plus } from "lucide-react";

interface ResidentAMAProps {
  dossierId: string;
  qaList: ResidentQAItem[];
}

export const ResidentAMA: React.FC<ResidentAMAProps> = ({ dossierId, qaList }) => {
  const { role, user, addQuestion, addAnswer } = useUserRole();
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newQuestionCategory, setNewQuestionCategory] = useState("Daily Living");
  const [answeringQuestionId, setAnsweringQuestionId] = useState<string | null>(null);
  const [newAnswerText, setNewAnswerText] = useState("");

  const toggleAudio = (ansId: string) => {
    if (playingAudioId === ansId) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(ansId);
      // Auto pause after 4 seconds for simulation
      setTimeout(() => {
        setPlayingAudioId(null);
      }, 4000);
    }
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    addQuestion(dossierId, newQuestionText, newQuestionCategory);
    setNewQuestionText("");
  };

  const handleAnswerSubmit = (qId: string) => {
    if (!newAnswerText.trim()) return;
    addAnswer(dossierId, qId, newAnswerText);
    setNewAnswerText("");
    setAnsweringQuestionId(null);
  };

  return (
    <div className="w-full bg-canvas-surface border border-canvas-border rounded-xl p-5 md:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-canvas-border pb-4">
        <div>
          <div className="flex items-center gap-2 text-stamp-emerald text-xs font-mono uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            <span>GROUND-TRUTH COMMUNITY INQUIRY WIRE</span>
          </div>
          <h3 className="font-serif text-white font-semibold text-lg mt-0.5">
            Verified Resident Q&A (AMA)
          </h3>
        </div>
        <div className="text-xs font-mono text-gray-400">
          Incentivized peer answers backed by verified residency proofs
        </div>
      </div>

      {/* Ask Question Bar */}
      <form onSubmit={handleQuestionSubmit} className="bg-canvas-charcoal/90 border border-canvas-border rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-gray-300 font-semibold uppercase">
            Ask Current Verified Residents An Anonymous Question
          </span>
          <select
            value={newQuestionCategory}
            onChange={(e) => setNewQuestionCategory(e.target.value)}
            className="bg-canvas-surface border border-canvas-border text-gray-300 text-xs rounded px-2 py-1 font-mono focus:outline-none"
          >
            <option value="Daily Living">Daily Living & Routine</option>
            <option value="Mess & Nutrition">Mess & Nutrition</option>
            <option value="Hostel Rules & Safety">Hostel Rules & Safety</option>
            <option value="Placements & WiFi">Placements & WiFi</option>
            <option value="Deposits & Money">Deposits & Electricity</option>
          </select>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newQuestionText}
            onChange={(e) => setNewQuestionText(e.target.value)}
            placeholder="e.g. Does the 3rd floor cooler work during May? How strict is 8 PM curfew for project work?"
            className="flex-1 bg-canvas-surface border border-canvas-border rounded-lg px-3.5 py-2 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-stamp-emerald"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-stamp-emerald hover:bg-emerald-600 rounded-lg text-xs font-mono font-bold text-white flex items-center gap-1.5 shrink-0 transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Post Inquiry</span>
          </button>
        </div>
      </form>

      {/* Q&A Thread List */}
      <div className="space-y-4">
        {qaList.length === 0 ? (
          <div className="text-center py-8 text-gray-500 font-mono text-xs">
            No questions asked yet. Be the first to inquire!
          </div>
        ) : (
          qaList.map((q) => (
            <div
              key={q.id}
              className="bg-canvas-elevated/40 border border-canvas-border rounded-xl p-4 sm:p-5 space-y-4"
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono bg-canvas-surface border border-canvas-border text-emerald-400 px-2 py-0.5 rounded uppercase">
                      {q.category}
                    </span>
                    <span className="text-xs font-mono text-gray-400">
                      by {q.askedBy} • {q.date}
                    </span>
                  </div>
                  <h4 className="font-serif text-white font-semibold text-base sm:text-lg">
                    {q.question}
                  </h4>
                </div>

                {role === "student" && (
                  <button
                    onClick={() => setAnsweringQuestionId(answeringQuestionId === q.id ? null : q.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 rounded-md hover:bg-emerald-950/70 transition shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Answer (+₹100)</span>
                  </button>
                )}
              </div>

              {/* Answering Form if toggled */}
              {answeringQuestionId === q.id && (
                <div className="bg-canvas-charcoal border border-emerald-500/40 rounded-lg p-3 space-y-2">
                  <span className="text-xs font-mono text-emerald-400 font-bold block">
                    Submit Resident Answer (+₹100 Bounty Credit)
                  </span>
                  <textarea
                    rows={2}
                    value={newAnswerText}
                    onChange={(e) => setNewAnswerText(e.target.value)}
                    placeholder="Provide factual, ground-truth insight..."
                    className="w-full bg-canvas-surface border border-canvas-border rounded p-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setAnsweringQuestionId(null)}
                      className="px-3 py-1 bg-canvas-elevated text-xs font-mono text-gray-400 rounded"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleAnswerSubmit(q.id)}
                      className="px-3 py-1 bg-stamp-emerald text-xs font-mono text-white rounded font-bold"
                    >
                      Publish Answer
                    </button>
                  </div>
                </div>
              )}

              {/* Answers */}
              <div className="space-y-3 pl-2 sm:pl-4 border-l-2 border-emerald-500/20">
                {q.answers.map((ans) => {
                  const isPlaying = playingAudioId === ans.id;

                  return (
                    <div
                      key={ans.id}
                      className="bg-canvas-surface/80 border border-canvas-border rounded-lg p-3.5 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-gray-200">
                            {ans.author}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                            <ShieldCheck className="w-3 h-3" />
                            <span>{ans.verifiedResidentBadge}</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-amber-400 bg-amber-950/40 border border-amber-500/30 px-1.5 py-0.5 rounded">
                            ₹{ans.bountyEarnedInr} Bounty Earned
                          </span>
                          <div className="flex items-center gap-1 text-xs font-mono text-gray-400">
                            <ThumbsUp className="w-3 h-3 text-emerald-500" />
                            <span>{ans.upvotes}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                        {ans.text}
                      </p>

                      {/* 30-Second Audio Voice Note Player if available */}
                      {ans.audioVoiceNoteSeconds && (
                        <div className="flex items-center gap-3 bg-canvas-charcoal border border-canvas-border rounded-lg px-3 py-2 w-full sm:w-auto inline-flex mt-2">
                          <button
                            onClick={() => toggleAudio(ans.id)}
                            className="w-7 h-7 rounded-full bg-stamp-emerald text-white flex items-center justify-center hover:bg-emerald-600 transition shrink-0"
                          >
                            {isPlaying ? (
                              <Pause className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5 ml-0.5" />
                            )}
                          </button>
                          
                          {/* Animated Voice Waveform Bars */}
                          <div className="flex items-center gap-0.5 h-4 w-28 sm:w-36">
                            {[40, 70, 30, 90, 60, 100, 45, 80, 50, 95, 30, 85, 60, 40, 75, 55].map((h, i) => (
                              <div
                                key={i}
                                className={`w-1 rounded-full transition-all duration-200 ${
                                  isPlaying ? "bg-emerald-400 animate-pulse" : "bg-gray-600"
                                }`}
                                style={{ height: isPlaying ? `${Math.max(20, (h * (i % 3 + 1)) % 100)}%` : `${h}%` }}
                              />
                            ))}
                          </div>

                          <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                            <Mic className="w-3 h-3" />
                            <span>{ans.audioVoiceNoteSeconds}s Voice Note</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
