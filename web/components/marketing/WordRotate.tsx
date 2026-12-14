"use client";

import { useEffect, useState } from "react";

// Hero rotating word (e.g. "kamp" → "etkinlik"). SSR-stable (renders words[0]
// first, matching the first client render), cycles client-side, respects
// reduced-motion (stays on the first word).
//
// CLS-free: an invisible spacer (the longest word, same .mk-word metrics) reserves
// the width, and the active word is absolutely centered over it — so the h1 never
// reflows as words change. A11y: the visible cycling words are decorative
// (aria-hidden); a stable sr-only list of all words keeps the h1 meaningful without
// re-announcing on every rotation. key={i} remounts the active span so the CSS
// entrance animation replays.
export default function WordRotate({
  words,
  interval = 2400,
}: {
  words: string[];
  interval?: number;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((p) => (p + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className="mk-word-slot">
      <span className="mk-word mk-word-spacer" aria-hidden="true">
        {longest}
      </span>
      <span key={i} className="mk-word mk-word-active" aria-hidden="true">
        {words[i] ?? ""}
      </span>
      <span className="mk-sr-only">{words.join(", ")}</span>
    </span>
  );
}
