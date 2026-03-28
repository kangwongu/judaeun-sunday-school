"use client";

import { useRef, useCallback } from "react";

const colors = [
  "#FF6B9D", "#FFB347", "#FFE07A", "#7FDFC4",
  "#8AC8FF", "#C4A0FF", "#FF6B6B", "white",
];

export function useConfetti() {
  const boxRef = useRef<HTMLDivElement>(null);

  const fire = useCallback((n = 60) => {
    const box = boxRef.current;
    if (!box) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = `${Math.random() * 100}vw`;
      p.style.width = `${Math.random() * 8 + 6}px`;
      p.style.height = `${Math.random() * 8 + 6}px`;
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px";
      p.style.animationDuration = `${Math.random() * 2.5 + 2}s`;
      p.style.animationDelay = `${Math.random() * 0.8}s`;
      box.appendChild(p);
      setTimeout(() => p.remove(), 4500);
    }
  }, []);

  return { boxRef, fire };
}

export default function ConfettiBox({
  boxRef,
}: {
  boxRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={boxRef}
      className="fixed inset-0 pointer-events-none z-[998]"
    />
  );
}
