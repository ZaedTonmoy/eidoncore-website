"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import styles from "./doodles.module.css";

/** Plays the doodle inside it once, when it scrolls into view. */
export default function DoodleStage({
  caption,
  className = "my-7",
  children,
}: {
  caption?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"rest" | "wait" | "play">("rest");
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("play");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={className}>
      <div
        ref={ref}
        className="relative rounded-2xl border border-[#E8E4D8] bg-[#FBFAF6] p-3 sm:p-5"
      >
        <div key={run} data-state={state} className={styles.stage}>
          {children}
        </div>
        {state === "play" && (
          <button
            type="button"
            onClick={() => setRun((n) => n + 1)}
            aria-label="Play the drawing again"
            title="Play again"
            className="absolute right-1 top-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#1B1F3B]/60 hover:text-[#1B1F3B] focus-visible:outline-2 focus-visible:outline-[#4F46E5] print:hidden"
          >
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-[#64748B] leading-relaxed">{caption}</figcaption>
      )}
    </figure>
  );
}
