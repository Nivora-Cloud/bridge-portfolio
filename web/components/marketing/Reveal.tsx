"use client";

import { useEffect, useRef, useState } from "react";

// Faz mac-58: SSR-safe scroll reveal. The element is VISIBLE by default (server
// HTML + no-JS + reduced-motion all render it shown). Only once JS runs does it
// arm the hidden→in transition, driven by an IntersectionObserver. A safety
// timeout force-reveals if the observer never fires. Use for BELOW-the-fold
// sections only (above-fold content would flash hidden after hydration).
type RevealState = "ssr" | "armed" | "in";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  id,
  variant = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
  id?: string;
  // Faz mac-130: reveal direction — up (default) | left | right | scale. Maps to .mk-reveal-<variant>.
  variant?: "up" | "left" | "right" | "scale";
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<RevealState>("ssr");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setState("in");
      return;
    }
    setState("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    const safety = setTimeout(() => setState("in"), 1400);
    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      id={id}
      data-reveal={state}
      className={`mk-reveal mk-reveal-${variant} ${className}`}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
