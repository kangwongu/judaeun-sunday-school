"use client";

import { useState, useRef, useCallback } from "react";

function tone(
  ctx: AudioContext,
  freq: number,
  type: OscillatorType,
  dur: number,
  vol: number,
  delay: number = 0
) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.connect(g);
  g.connect(ctx.destination);
  o.type = type;
  o.frequency.value = freq;
  const t = ctx.currentTime + delay;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.start(t);
  o.stop(t + dur + 0.05);
}

const bgmSeq = [
  { f: 523.25, d: 0.45 }, { f: 587.33, d: 0.45 }, { f: 659.25, d: 0.45 },
  { f: 783.99, d: 0.45 }, { f: 880, d: 0.45 }, { f: 783.99, d: 0.45 },
  { f: 659.25, d: 0.9 }, { f: 587.33, d: 0.45 }, { f: 523.25, d: 0.45 },
  { f: 587.33, d: 0.45 }, { f: 659.25, d: 0.45 }, { f: 698.46, d: 0.45 },
  { f: 659.25, d: 0.45 }, { f: 587.33, d: 0.9 },
];

export default function SoundButton() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepRef = useRef(0);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    return ctxRef.current;
  }, []);

  const bgmTick = useCallback(() => {
    const ctx = getCtx();
    const n = bgmSeq[stepRef.current++ % bgmSeq.length];
    tone(ctx, n.f, "triangle", n.d * 0.9, 0.08);
    timerRef.current = setTimeout(bgmTick, n.d * 1000);
  }, [getCtx]);

  const toggle = () => {
    if (on) {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = null;
      setOn(false);
    } else {
      setOn(true);
      bgmTick();
    }
  };

  return (
    <button
      onClick={toggle}
      className="fixed top-5 right-5 z-[1000] w-[52px] h-[52px] rounded-full border-[3px] border-pk bg-white text-[22px] cursor-pointer shadow-[0_4px_0_var(--color-pk2)] transition-transform hover:scale-110"
    >
      {on ? "🔊" : "🔇"}
    </button>
  );
}

export function useSound() {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = () => {
    if (!ctxRef.current) ctxRef.current = new AudioContext();
    return ctxRef.current;
  };

  const playJingle = () => {
    const ctx = getCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      tone(ctx, f, "triangle", 0.35, 0.2, i * 0.13);
    });
  };

  const playPop = () => {
    try {
      const ctx = getCtx();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g);
      g.connect(ctx.destination);
      o.type = "sine";
      o.frequency.setValueAtTime(900, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.12);
      g.gain.setValueAtTime(0.35, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      o.start();
      o.stop(ctx.currentTime + 0.2);
    } catch {}
  };

  const playChime = () => {
    const ctx = getCtx();
    [659.25, 783.99, 1046.5].forEach((f, i) => {
      tone(ctx, f, "triangle", 0.5, 0.11, i * 0.1);
    });
  };

  return { playJingle, playPop, playChime };
}
