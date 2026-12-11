"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Flag,
  Globe,
  Lock,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

type Phase =
  | "studio-before"
  | "ai-read-type"
  | "ai-read-working"
  | "ai-read-result"
  | "ai-write-type"
  | "ai-write-confirm"
  | "ai-write-working"
  | "ai-write-done"
  | "studio-after"
  | "studio-task-open";

interface StepTab {
  id: string;
  label: string;
  badge: string;
  phase: Phase;
}

const STEP_TABS: StepTab[] = [
  { id: "studio-1", label: "1. Project", badge: "Studio", phase: "studio-before" },
  { id: "read", label: "2. Summarize", badge: "Auto", phase: "ai-read-working" },
  { id: "confirm", label: "3. New Task", badge: "Confirm", phase: "ai-write-type" },
  { id: "studio-2", label: "4. Task Live", badge: "Synced", phase: "studio-task-open" },
];

const READ_PROMPT = "Summarize the status of Nebula Telehealth 2.0";

const WRITE_PROMPT = `Create a task in the "Nebula Telehealth 2.0 Core Platform" project:

- Title: Finalize launch-day QA
- Priority: HIGH
- Assignee: Julian Vance
- Due Date: 2027-01-20
- Description: Write a clear, well-structured description covering pre-launch QA verification (critical patient/provider flows, cross-browser & WCAG accessibility, HIPAA/security checks, and release-readiness sign-off).`;

export default function McpWorkspaceDemo() {
  const [phase, setPhase] = useState<Phase>("studio-before");
  const [typedChars, setTypedChars] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [clickPulse, setClickPulse] = useState<string | null>(null);
  const [workingDots, setWorkingDots] = useState(1);
  const [switchingTo, setSwitchingTo] = useState<"antigravity" | "browser" | null>(null);
  const [cursorXY, setCursorXY] = useState<{ x: number; y: number }>({ x: 320, y: 190 });

  const rootRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(rootRef, { once: true, amount: 0.35 });
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const sendBtnRef = useRef<HTMLDivElement | null>(null);
  const confirmBtnRef = useRef<HTMLSpanElement | null>(null);
  const taskRowRef = useRef<HTMLDivElement | null>(null);
  const prevIsStudioRef = useRef<boolean>(true);

  const isStudio =
    phase === "studio-before" || phase === "studio-after" || phase === "studio-task-open";
  const isAfter = phase === "studio-after" || phase === "studio-task-open";

  // Show macOS-style app-switch indicator whenever switching between Browser and Antigravity
  useEffect(() => {
    if (prevIsStudioRef.current !== isStudio) {
      setSwitchingTo(isStudio ? "browser" : "antigravity");
      const t = setTimeout(() => setSwitchingTo(null), 1800);
      prevIsStudioRef.current = isStudio;
      return () => clearTimeout(t);
    }
  }, [isStudio]);

  // Slower, comfortable reading pace — only starts once scrolled into viewport
  useEffect(() => {
    if (!isInView || isPaused) return;

    const durations: Record<Phase, number> = {
      "studio-before": 3800,
      "ai-read-type": 4200,
      "ai-read-working": 3200,
      "ai-read-result": 5200,
      "ai-write-type": 5200,
      "ai-write-confirm": 5500,
      "ai-write-working": 2800,
      "ai-write-done": 4800,
      "studio-after": 4400,
      "studio-task-open": 5800,
    };

    const nextMap: Record<Phase, Phase> = {
      "studio-before": "ai-read-type",
      "ai-read-type": "ai-read-working",
      "ai-read-working": "ai-read-result",
      "ai-read-result": "ai-write-type",
      "ai-write-type": "ai-write-confirm",
      "ai-write-confirm": "ai-write-working",
      "ai-write-working": "ai-write-done",
      "ai-write-done": "studio-after",
      "studio-after": "studio-task-open",
      "studio-task-open": "studio-before",
    };

    const timer = setTimeout(() => {
      setPhase(nextMap[phase]);
    }, durations[phase]);

    return () => clearTimeout(timer);
  }, [phase, isPaused, isInView]);

  // Typing / pasting animation for READ_PROMPT and WRITE_PROMPT
  useEffect(() => {
    if (phase !== "ai-read-type" && phase !== "ai-write-type") {
      setTypedChars(0);
      return;
    }
    if (phase === "ai-write-type") {
      setTypedChars(WRITE_PROMPT.length);
      return;
    }
    setTypedChars(0);
    const interval = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= READ_PROMPT.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 65);
    return () => clearInterval(interval);
  }, [phase]);

  // Animated dots for Working states
  useEffect(() => {
    if (phase !== "ai-read-working" && phase !== "ai-write-working") return;
    const interval = setInterval(() => {
      setWorkingDots((d) => (d % 3) + 1);
    }, 450);
    return () => clearInterval(interval);
  }, [phase]);

  // Smoothly keep chat scrolled to the latest message
  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [phase]);

  // Pixel-accurate cursor placement using real DOM element rects
  useLayoutEffect(() => {
    const updateCursor = () => {
      const vp = viewportRef.current;
      if (!vp) return;
      const vpRect = vp.getBoundingClientRect();

      let targetEl: HTMLElement | null = null;
      let offsetRatioX = 0.5;
      let offsetRatioY = 0.5;

      if (phase === "ai-read-type" || phase === "ai-write-type") {
        targetEl = sendBtnRef.current;
      } else if (phase === "ai-write-confirm") {
        targetEl = confirmBtnRef.current;
      } else if (phase === "studio-after") {
        targetEl = taskRowRef.current;
        offsetRatioX = 0.25;
        offsetRatioY = 0.5;
      }

      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setCursorXY({
            x: rect.left - vpRect.left + rect.width * offsetRatioX,
            y: rect.top - vpRect.top + rect.height * offsetRatioY,
          });
          return;
        }
      }

      // Default resting cursor position inside viewport
      setCursorXY({
        x: vpRect.width * 0.56,
        y: vpRect.height * 0.52,
      });
    };

    // Delay slightly to allow AnimatePresence / scrollHeight to settle
    const t1 = setTimeout(updateCursor, 120);
    const t2 = setTimeout(updateCursor, 500);
    window.addEventListener("resize", updateCursor);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", updateCursor);
    };
  }, [phase]);

  // Click ripple right before sending / confirming / opening task
  useEffect(() => {
    if (phase === "ai-read-type") {
      const t = setTimeout(() => setClickPulse("send"), 3550);
      return () => clearTimeout(t);
    }
    if (phase === "ai-write-type") {
      const t = setTimeout(() => setClickPulse("send"), 4450);
      return () => clearTimeout(t);
    }
    if (phase === "ai-write-confirm") {
      const t = setTimeout(() => setClickPulse("confirm"), 4700);
      return () => clearTimeout(t);
    }
    if (phase === "studio-after") {
      const t = setTimeout(() => setClickPulse("task"), 3550);
      return () => clearTimeout(t);
    }
    setClickPulse(null);
  }, [phase]);

  const showUser1 = !isStudio && phase !== "ai-read-type";
  const showReadSummary =
    phase === "ai-read-result" ||
    phase === "ai-write-type" ||
    phase === "ai-write-confirm" ||
    phase === "ai-write-working" ||
    phase === "ai-write-done";
  const showUser2 =
    phase === "ai-write-confirm" ||
    phase === "ai-write-working" ||
    phase === "ai-write-done";

  const activeTabId =
    phase === "studio-before"
      ? "studio-1"
      : phase === "studio-after" || phase === "studio-task-open"
      ? "studio-2"
      : phase === "ai-write-type" ||
        phase === "ai-write-confirm" ||
        phase === "ai-write-working" ||
        phase === "ai-write-done"
      ? "confirm"
      : "read";

  return (
    <div
      ref={rootRef}
      className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#08090C] overflow-hidden shadow-[0_12px_36px_rgba(15,23,42,0.08)] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Window Chrome */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#111318] border-b border-white/10">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] shrink-0" />
          <span className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[10px] font-mono text-slate-300 truncate min-w-0">
            <Lock size={9} className="text-emerald-400 shrink-0" />
            <span className="truncate">
              {isStudio
                ? phase === "studio-task-open"
                  ? "aetheris-studio.eidoncore.com/projects/nebula-telehealth-platform?task=cmxhm37"
                  : "aetheris-studio.eidoncore.com/projects/nebula-telehealth-platform"
                : "Eidoncore / General Greeting"}
            </span>
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border shrink-0 whitespace-nowrap ${
            phase === "ai-write-confirm"
              ? "bg-amber-500/15 text-amber-300 border-amber-400/30"
              : "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
          }`}
        >
          <ShieldCheck size={10} />
          {phase === "ai-write-confirm" ? "Confirm Action" : "OAuth 2.1 MCP"}
        </span>
      </div>

      {/* Main Viewport */}
      <div ref={viewportRef} className="relative h-[380px] sm:h-[410px] overflow-hidden">
        <AnimatePresence mode="wait">
          {isStudio ? (
            /* AETHERIS STUDIO LIGHT UI (Full width, NO left sidebar) */
            <motion.div
              key={
                phase === "studio-task-open"
                  ? "studio-task-open"
                  : isAfter
                  ? "studio-after"
                  : "studio-before"
              }
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="h-full bg-[#FFFFFF] text-[#0F172A] flex flex-col relative"
            >
              {/* Fixed Top App Bar (clean single-line, no wrapping) */}
              <div className="h-10 border-b border-[#E7E7EA] px-3.5 flex items-center justify-between gap-2.5 bg-white shrink-0">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <span className="text-[11px] font-bold text-[#0F172A] whitespace-nowrap shrink-0">
                    Aetheris Studio
                  </span>
                  <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[10px] text-[#94A3B8] flex-1 max-w-[185px] min-w-0">
                    <Search size={10} className="shrink-0" />
                    <span className="truncate">Search or jump to...</span>
                    <span className="ml-auto font-mono text-[9px] shrink-0">⌘K</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] shrink-0 whitespace-nowrap">
                  <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#E2E8F0] text-[#475569] font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    Get started 12/17
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EEF2FF] text-[#4F46E5] font-semibold">
                    <Sparkles size={10} />
                    AI Copilot
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#334155] font-medium">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-[9px] font-bold shrink-0">
                      JV
                    </span>
                    <span className="hidden sm:inline">Julian Vance</span>
                  </span>
                </div>
              </div>

              {/* Project Content (Full Width) */}
              <div className="flex-1 p-4 sm:p-5 overflow-hidden flex flex-col bg-white">
                <div className="text-[10px] text-[#64748B] flex items-center gap-1 mb-2 truncate">
                  <span>Organizations</span>
                  <ChevronRight size={10} className="shrink-0" />
                  <span>Nebula Health</span>
                  <ChevronRight size={10} className="shrink-0" />
                  <span className="text-[#0F172A] font-medium truncate">
                    Nebula Telehealth 2.0 Core Platform
                  </span>
                </div>

                {/* Project Title + Progress Ring */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full border-[3px] border-[#4F46E5] flex items-center justify-center text-[10px] font-bold text-[#4F46E5] shrink-0">
                      {isAfter ? "82%" : "86%"}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] sm:text-sm font-bold text-[#0F172A] leading-tight truncate">
                        Nebula Telehealth 2.0 Core Platform
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[9.5px]">
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-medium inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                          In progress
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                          ↑ High
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          Lead: Julian V.
                        </span>
                        <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          May 1 → Feb 5, 2027 · 57 days left
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                    <span className="px-2 py-1 rounded-md border border-[#E2E8F0] text-[10px] text-[#334155] font-medium whitespace-nowrap">
                      ✦ AI
                    </span>
                    <span className="px-2 py-1 rounded-md bg-[#4F46E5] text-white text-[10px] font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                      <Plus size={10} /> New
                    </span>
                  </div>
                </div>

                {/* Sub-tabs */}
                <div className="flex items-center gap-4 text-[10.5px] border-b border-[#E7E7EA] mt-3 pb-1.5 text-[#64748B] whitespace-nowrap">
                  <span>Overview</span>
                  <span className="text-[#4F46E5] font-semibold border-b-2 border-[#4F46E5] pb-1.5 -mb-[7px] inline-flex items-center gap-1">
                    Work
                    <span className="px-1.5 py-0.2 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[9px] font-bold">
                      {isAfter ? "22" : "21"}
                    </span>
                  </span>
                  <span>Updates 0</span>
                  <span>Files 7</span>
                  <span>Time &amp; budget</span>
                </div>

                {/* TO DO Table */}
                <div className="mt-3 border border-[#E7E7EA] rounded-lg overflow-hidden">
                  <div className="px-3 py-1.5 bg-[#F8FAFC] border-b border-[#E7E7EA] flex items-center justify-between text-[10px] font-semibold text-[#475569]">
                    <span className="inline-flex items-center gap-1.5">
                      <ChevronDown size={11} />
                      <span className="px-1.5 py-0.5 rounded-full bg-slate-200/70 text-[#334155] text-[9.5px]">
                        TO DO
                      </span>
                      <span className="text-[#64748B] font-medium">
                        {isAfter ? "2" : "1"}
                      </span>
                    </span>
                    <span className="text-[9px] text-[#94A3B8] font-medium tracking-wider">
                      PRIORITY · ASSIGNEE · DUE DATE
                    </span>
                  </div>

                  {isAfter && (
                    <motion.div
                      ref={taskRowRef}
                      initial={{ opacity: 0, backgroundColor: "#DCFCE7" }}
                      animate={{ opacity: 1, backgroundColor: "#F0FDF4" }}
                      transition={{ duration: 0.6 }}
                      className={`px-3 py-2.5 border-b border-[#E7E7EA] flex items-center justify-between gap-2 text-[11px] ${
                        clickPulse === "task" ? "ring-2 ring-inset ring-blue-400" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-3.5 h-3.5 rounded-full border-[1.5px] border-emerald-500 shrink-0" />
                        <span className="font-semibold text-[#0F172A] truncate">
                          Finalize launch-day QA
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[9px] font-semibold shrink-0">
                          Added via MCP
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] shrink-0 whitespace-nowrap">
                        <span className="text-rose-600 font-medium inline-flex items-center gap-0.5">
                          <Flag size={9} /> High
                        </span>
                        <span className="text-[#334155] hidden sm:inline">Julian Vance</span>
                        <span className="text-[#64748B]">Jan 20</span>
                      </div>
                    </motion.div>
                  )}

                  <div className="px-3 py-2.5 flex items-center justify-between gap-2 text-[11px] bg-white">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0" />
                      <span className="text-[#0F172A] truncate">
                        Prepare the launch-day runbook
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-600 text-[9px] shrink-0">
                        delivery
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] shrink-0 whitespace-nowrap">
                      <span className="text-rose-600 font-medium inline-flex items-center gap-0.5">
                        <Flag size={9} /> Urgent
                      </span>
                      <span className="text-[#334155] hidden sm:inline">Julian Vance</span>
                      <span className="text-[#64748B]">Jan 8</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* TASK DETAIL DRAWER OVERLAY */}
              {phase === "studio-task-open" && (
                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 top-10 bg-white z-10 flex flex-col border-t border-[#E7E7EA]"
                >
                  <div className="px-4 py-2 border-b border-[#E7E7EA] flex items-center justify-between bg-[#F8FAFC]">
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-[#EEF2FF] text-[#4F46E5] font-bold">
                        NT
                      </span>
                      <span className="font-semibold text-[#0F172A]">
                        Nebula Telehealth 2.0 Core Platform
                      </span>
                      <span className="text-[#64748B] hidden sm:inline">· Nebula Health</span>
                    </div>
                    <X size={13} className="text-[#64748B]" />
                  </div>

                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 min-h-0 overflow-hidden">
                    <div className="sm:col-span-8 p-4 space-y-2.5 overflow-hidden border-r border-[#E7E7EA]">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[#334155] text-[9.5px] font-semibold">
                          TO DO
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-[9.5px] font-semibold inline-flex items-center gap-1">
                          <Flag size={9} /> High
                        </span>
                        <span className="text-[10px] text-[#64748B] ml-auto whitespace-nowrap">
                          Julian Vance · Due Jan 20, 2027
                        </span>
                      </div>

                      <div className="text-sm font-bold text-[#0F172A]">
                        Finalize launch-day QA
                      </div>

                      <div className="rounded-lg border border-[#E7E7EA] bg-[#F8FAFC] p-2.5 text-[10px] text-[#334155] space-y-1.5 leading-relaxed">
                        <div>
                          <span className="font-semibold text-[#0F172A]">
                            1. Critical Patient &amp; Provider Flows:
                          </span>{" "}
                          Patient intake, multi-language toggles, consent signature, WebRTC room &amp; eRx.
                        </div>
                        <div>
                          <span className="font-semibold text-[#0F172A]">
                            2. Cross-Browser &amp; WCAG Accessibility:
                          </span>{" "}
                          Chrome, Safari, Firefox, Edge, WCAG AAA modal &amp; keyboard checks.
                        </div>
                        <div>
                          <span className="font-semibold text-[#0F172A]">
                            3. HIPAA &amp; Security Checks:
                          </span>{" "}
                          Admin audit trail logging, TOTP MFA recovery, biometric login.
                        </div>
                        <div>
                          <span className="font-semibold text-[#0F172A]">
                            4. Release-Readiness Sign-Off:
                          </span>{" "}
                          Launch-day runbook alignment &amp; final go/no-go approval.
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-[#64748B] pt-0.5">
                        <span className="font-semibold text-[#0F172A]">Checklist</span>
                        <span>0%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full w-0 bg-[#4F46E5]" />
                      </div>
                    </div>

                    <div className="hidden sm:flex sm:col-span-4 p-3.5 flex-col justify-between bg-[#FAFAFC]">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 text-[10px] border-b border-[#E7E7EA] pb-1.5">
                          <span className="font-semibold text-[#4F46E5] border-b-2 border-[#4F46E5] pb-1.5 -mb-[7px]">
                            Comments
                          </span>
                          <span className="text-[#64748B]">Activity</span>
                        </div>
                        <div className="pt-8 text-center text-[10px] text-[#94A3B8]">
                          No comments yet
                        </div>
                      </div>
                      <div className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[9.5px] text-[#94A3B8]">
                        Write a comment...
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ) : (
            /* REALISTIC ANTIGRAVITY DARK UI WITH FULL PERSISTENT CHAT HISTORY */
            <motion.div
              key="ai-view"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="h-full bg-[#07080B] text-slate-200 flex flex-col justify-between relative"
            >
              {/* Subtle Starry Backdrop */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(1px 1px at 18% 40%, #94a3b8 100%, transparent), radial-gradient(1px 1px at 42% 75%, #cbd5e1 100%, transparent), radial-gradient(1px 1px at 68% 30%, #94a3b8 100%, transparent), radial-gradient(1px 1px at 84% 65%, #e2e8f0 100%, transparent)",
                }}
              />

              {/* Scrollable Chat History */}
              <div
                ref={chatScrollRef}
                className="flex-1 p-4 sm:p-5 space-y-3 overflow-y-auto text-[11px] leading-relaxed relative z-10 scrollbar-none"
              >
                <div className="text-slate-300 text-[11.5px]">
                  Hi! How can I help you today?
                </div>

                {showUser1 && (
                  <div className="flex justify-end">
                    <div className="px-3.5 py-1.5 rounded-2xl bg-[#181A20] border border-white/10 text-slate-100 text-[11px]">
                      {READ_PROMPT}
                    </div>
                  </div>
                )}

                {phase === "ai-read-working" && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-1.5 pt-1"
                  >
                    <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                      <span>
                        Fetching Nebula Telehealth 2.0 project details
                        {".".repeat(workingDots)}
                      </span>
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 pl-4">
                      MCP · aetheris-studio.list_projects → list_tasks
                    </div>
                  </motion.div>
                )}

                {showReadSummary && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-2"
                  >
                    <div className="text-[10.5px] text-slate-400">
                      Worked for 37s &rsaquo;
                    </div>
                    <div className="text-slate-100 text-[11px]">
                      Here is the current status of{" "}
                      <span className="font-semibold text-white">
                        Nebula Telehealth 2.0 Core Platform
                      </span>{" "}
                      (Client: Nebula Health, Lead: Julian Vance):
                    </div>
                    <div className="space-y-1 text-[10.5px] text-slate-300 pl-1">
                      <div>
                        • Status:{" "}
                        <code className="px-1 py-0.5 rounded bg-white/10 text-blue-300 font-mono text-[9.5px]">
                          IN_PROGRESS
                        </code>{" "}
                        (High priority) ·{" "}
                        <span className="text-white font-semibold">18 / 21 tasks done (86%)</span>
                      </div>
                      <div>
                        • Milestones: 3 / 4 completed · Phase 4 Deployment &amp; QA in progress
                      </div>
                      <div>
                        • Remaining Open (3{" "}
                        <code className="px-1 py-0.5 rounded bg-white/10 text-amber-300 font-mono text-[9.5px]">
                          STALLED
                        </code>
                        ): Launch-day runbook (Urgent), Onboarding guide (High), Checkout copy (High)
                      </div>
                    </div>
                  </motion.div>
                )}

                {showUser2 && (
                  <div className="flex justify-end pt-1">
                    <div className="px-3.5 py-2 rounded-2xl bg-[#181A20] border border-white/10 text-slate-100 text-[10.5px] max-w-[92%] whitespace-pre-wrap leading-snug">
                      {WRITE_PROMPT}
                    </div>
                  </div>
                )}

                {phase === "ai-write-confirm" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="p-3 rounded-xl bg-[#11141C] border border-amber-400/35 shadow-xl space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
                        <ShieldCheck size={12} />
                        Confirm before creating task
                      </span>
                      <span className="font-mono text-[9.5px] px-1.5 py-0.5 rounded bg-white/5 text-slate-300">
                        create_task
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] text-slate-300 bg-black/40 rounded-lg p-2.5 border border-white/5">
                      <div>
                        <span className="text-slate-500">Project:</span> Nebula Telehealth 2.0
                      </div>
                      <div>
                        <span className="text-slate-500">Priority:</span>{" "}
                        <span className="text-rose-400 font-semibold">HIGH</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Title:</span> Finalize launch-day QA
                      </div>
                      <div>
                        <span className="text-slate-500">Assignee:</span> Julian Vance · 2027-01-20
                      </div>
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-0.5">
                      <span className="px-2.5 py-1 rounded-md border border-white/15 text-[10px] text-slate-300">
                        Cancel
                      </span>
                      <span
                        ref={confirmBtnRef}
                        className={`px-3 py-1 rounded-md bg-[#3B82F6] text-white text-[10px] font-semibold inline-flex items-center gap-1 transition-transform ${
                          clickPulse === "confirm" ? "scale-95 ring-2 ring-blue-300" : ""
                        }`}
                      >
                        <Check size={10} />
                        Confirm &amp; Create
                      </span>
                    </div>
                  </motion.div>
                )}

                {phase === "ai-write-working" && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-1.5 pt-1"
                  >
                    <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                      <span>Working{".".repeat(workingDots)}</span>
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 pl-4">
                      MCP · aetheris-studio.create_task
                    </div>
                  </motion.div>
                )}

                {phase === "ai-write-done" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-1.5"
                  >
                    <div className="text-[10.5px] text-slate-400">
                      Worked for 14s &rsaquo;
                    </div>
                    <div className="font-semibold text-white text-[11px]">
                      Created the task in Nebula Telehealth 2.0 Core Platform:
                    </div>
                    <div className="text-[10.5px] text-slate-300 space-y-0.5 pl-1">
                      <div>• Title: Finalize launch-day QA</div>
                      <div>
                        • Status:{" "}
                        <code className="px-1 py-0.5 rounded bg-white/10 text-blue-300 font-mono text-[9.5px]">
                          TODO
                        </code>{" "}
                        · Priority:{" "}
                        <code className="px-1 py-0.5 rounded bg-white/10 text-rose-300 font-mono text-[9.5px]">
                          HIGH
                        </code>{" "}
                        · Assignee: Julian Vance · Due: 2027-01-20
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Exact Antigravity Bottom Composer */}
              <div className="px-4 pb-3.5 pt-1 relative z-10 shrink-0">
                <div className="rounded-2xl bg-[#12141A] border border-white/15 px-3.5 py-2.5 shadow-lg">
                  <div className="text-[10.5px] text-slate-200 min-h-[18px] leading-snug">
                    {phase === "ai-read-type" ? (
                      <span>
                        {READ_PROMPT.slice(0, typedChars)}
                        <span className="inline-block w-[1.5px] h-3.5 bg-blue-400 ml-0.5 animate-pulse align-middle" />
                      </span>
                    ) : phase === "ai-write-type" ? (
                      <div className="whitespace-pre-wrap max-h-[82px] overflow-hidden text-[10px] leading-snug">
                        {WRITE_PROMPT.slice(0, typedChars)}
                        <span className="inline-block w-[1.5px] h-3 bg-blue-400 ml-0.5 animate-pulse align-middle" />
                      </div>
                    ) : (
                      <span className="text-slate-500">
                        Ask anything, @ to mention, / for actions
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                    <div className="flex items-center gap-2">
                      <span>+</span>
                      <span className="text-slate-300 font-medium inline-flex items-center gap-1">
                        <Sparkles size={10} className="text-blue-400" />
                        Gemini 4 Hydrogen Medium
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline">Turbo</span>
                      <div
                        ref={sendBtnRef}
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform ${
                          phase === "ai-read-type" || phase === "ai-write-type"
                            ? "bg-[#3B82F6] text-white"
                            : "bg-white/10 text-slate-400"
                        } ${clickPulse === "send" ? "scale-90 ring-2 ring-blue-300" : ""}`}
                      >
                        <ArrowRight size={12} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* macOS-style App Switcher Overlay (Browser <-> Antigravity) */}
        <AnimatePresence>
          {switchingTo && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -4 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-black/25 backdrop-blur-[2px]"
            >
              <div className="px-4 py-2.5 rounded-2xl bg-[#141720]/95 border border-white/15 shadow-2xl flex items-center gap-3">
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[10.5px] font-medium transition-colors ${
                    switchingTo === "browser"
                      ? "bg-white text-[#0F172A] border-white shadow-sm"
                      : "bg-white/5 text-slate-400 border-transparent"
                  }`}
                >
                  <Globe size={12} />
                  <span>Browser</span>
                </div>
                <ArrowRight size={12} className="text-slate-400" />
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[10.5px] font-medium transition-colors ${
                    switchingTo === "antigravity"
                      ? "bg-[#3B82F6] text-white border-blue-400 shadow-sm"
                      : "bg-white/5 text-slate-400 border-transparent"
                  }`}
                >
                  <Sparkles size={12} />
                  <span>Antigravity</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pixel-Accurate Simulated Mouse Cursor */}
        <motion.div
          animate={{ x: cursorXY.x, y: cursorXY.y }}
          transition={{ duration: 0.75, ease: "easeInOut" }}
          className="pointer-events-none absolute left-0 top-0 z-20 -translate-x-1 -translate-y-1"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 3L19 12L12 13.5L9 20L5 3Z"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          {clickPulse && (
            <span className="absolute -left-2 -top-2 w-6 h-6 rounded-full border-2 border-blue-400 animate-ping" />
          )}
        </motion.div>
      </div>

      {/* 4-Step Interactive Footer Bar */}
      <div className="grid grid-cols-4 border-t border-white/10 bg-[#111318] divide-x divide-white/10">
        {STEP_TABS.map((tab) => {
          const active = activeTabId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPhase(tab.phase)}
              className={`px-2 py-2 text-left transition-colors flex items-center justify-between gap-1 ${
                active ? "bg-white/[0.08] text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="text-[10px] font-medium truncate">{tab.label}</span>
              <span
                className={`hidden sm:inline text-[8.5px] px-1.5 py-0.5 rounded font-mono shrink-0 ${
                  tab.id === "confirm"
                    ? "bg-amber-500/15 text-amber-300"
                    : tab.id === "studio-2"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-blue-500/15 text-blue-300"
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
