"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Scales a single line of text so it spans its container edge to edge.
 * Renders spans (display: block via CSS) so it can sit inside headings and links.
 */
export default function FitText({ children, className }: { children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = box.current;
    const inner = line.current;
    if (!el || !inner) return;

    const fit = () => {
      inner.style.fontSize = "100px";
      const w = inner.getBoundingClientRect().width;
      const target = el.clientWidth;
      if (w > 0) inner.style.fontSize = `${(100 * target) / w}px`;
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <span ref={box} className={`fit${className ? ` ${className}` : ""}`}>
      <span ref={line} className="fit-line">
        {children}
      </span>
    </span>
  );
}
