"use client";

import { useEffect, useState, useRef } from "react";

function pad(n: number) {
  return n < 10 ? "0" + n : "" + n;
}

function Stars() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    for (let i = 0; i < 80; i++) {
      const s = document.createElement("div");
      s.className = "ev-star";
      const sz = Math.random() * 3 + 1;
      Object.assign(s.style, {
        position: "absolute",
        borderRadius: "50%",
        background: "white",
        width: `${sz}px`,
        height: `${sz}px`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animation: `evTwinkle ${Math.random() * 3 + 2}s ease-in-out infinite ${-Math.random() * 5}s`,
      });
      box.appendChild(s);
    }
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden" />
  );
}

export default function EventSection({
  onCtaClick,
}: {
  onCtaClick?: () => void;
}) {
  const [cd, setCd] = useState({ d: "--", h: "--", m: "--", s: "--" });

  useEffect(() => {
    const target = new Date(2025, 3, 24, 10, 0, 0);
    const update = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      setCd({
        d: pad(Math.floor(diff / 86400000)),
        h: pad(Math.floor((diff % 86400000) / 3600000)),
        m: pad(Math.floor((diff % 3600000) / 60000)),
        s: pad(Math.floor((diff % 60000) / 1000)),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center text-center px-5 pt-[110px] pb-[90px]"
      style={{
        background:
          "linear-gradient(145deg, #1A0A2E 0%, #2D1060 40%, #1A2E80 80%, #0D1F4A 100%)",
      }}
      id="event"
    >
      <Stars />
      {/* Glows */}
      <div
        className="absolute rounded-full pointer-events-none w-[500px] h-[500px] -top-[150px] -left-[150px]"
        style={{
          background: "radial-gradient(circle, rgba(255,200,50,.14), transparent 70%)",
          animation: "glowPulse 4s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none w-[400px] h-[400px] -bottom-[100px] -right-[100px]"
        style={{
          background: "radial-gradient(circle, rgba(255,107,157,.11), transparent 70%)",
          animation: "glowPulse 4s ease-in-out infinite -2s",
        }}
      />

      <span className="text-[88px] block mb-[18px]" style={{ animation: "evBoom 2s ease-in-out infinite" }}>
        🎪
      </span>

      <div
        className="inline-block px-8 py-2.5 rounded-full text-sm font-extrabold tracking-[3px] text-white mb-5"
        style={{
          background: "linear-gradient(135deg, var(--color-ye), var(--color-pe))",
          boxShadow: "0 4px 20px rgba(255,184,0,.35)",
          animation: "popIn .5s cubic-bezier(.175,.885,.32,1.275) .2s both",
        }}
      >
        ✨ 특별 행사 공지 ✨
      </div>

      <h1
        className="font-title text-white leading-[1.05] mb-4"
        style={{ fontSize: "clamp(44px, 10vw, 96px)", animation: "slideUp .7s ease .4s both" }}
      >
        봄맞이
        <br />
        <span
          className="bg-clip-text"
          style={{
            background: "linear-gradient(90deg, #FFE07A, #FF6B9D, #C4A0FF, #FFE07A)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundSize: "300%",
            animation: "gradShift 4s linear infinite",
          }}
        >
          대잔치!
        </span>
      </h1>

      <p
        className="text-white/80 font-bold mb-10"
        style={{ fontSize: "clamp(17px, 3vw, 22px)", animation: "slideUp .7s ease .6s both" }}
      >
        📅 4월 24일 &nbsp;·&nbsp; 주다은교회 초등부
      </p>

      {/* Countdown */}
      <div
        className="flex gap-3.5 justify-center flex-wrap mb-11"
        style={{ animation: "slideUp .7s ease .7s both" }}
      >
        {[
          { val: cd.d, label: "DAY" },
          { val: cd.h, label: "HOUR" },
          { val: cd.m, label: "MIN" },
          { val: cd.s, label: "SEC" },
        ].map((item, i) => (
          <div key={item.label} className="flex items-center gap-3.5">
            {i > 0 && (
              <span className="font-title text-[44px] text-white/30 pb-[22px] max-sm:hidden">
                :
              </span>
            )}
            <div className="bg-white/10 border-[1.5px] border-white/[.22] rounded-[18px] px-5 py-4 min-w-[82px] text-center">
              <span className="font-title text-white block leading-none" style={{ fontSize: "clamp(34px, 6vw, 54px)" }}>
                {item.val}
              </span>
              <span className="text-xs text-white/55 font-extrabold tracking-[1px] mt-[5px] block">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div
        className="flex gap-2.5 flex-wrap justify-center mb-[46px]"
        style={{ animation: "slideUp .7s ease .8s both" }}
      >
        {[
          { text: "🏃 신나는 체육 게임", bg: "rgba(255,107,157,.3)" },
          { text: "🎁 깜짝 선물", bg: "rgba(255,184,0,.3)" },
          { text: "🤝 새 친구 환영", bg: "rgba(75,121,228,.3)" },
          { text: "🍭 맛있는 간식", bg: "rgba(127,223,196,.3)" },
        ].map((tag) => (
          <span
            key={tag.text}
            className="px-[22px] py-3 rounded-full text-base font-extrabold text-white border-2 border-white/25 cursor-default transition-transform hover:scale-[1.08] hover:-rotate-2"
            style={{ background: tag.bg }}
          >
            {tag.text}
          </span>
        ))}
      </div>

      <a
        href="#intro"
        onClick={onCtaClick}
        className="inline-block no-underline text-white border-none px-[58px] py-[22px] rounded-full font-extrabold cursor-pointer transition-all hover:-translate-y-[5px] hover:shadow-[0_13px_0_rgba(160,80,0,.5)] active:translate-y-[3px] active:shadow-[0_3px_0_rgba(160,80,0,.5)]"
        style={{
          background: "linear-gradient(135deg, var(--color-ye), var(--color-pe))",
          fontSize: "clamp(19px, 3vw, 24px)",
          boxShadow: "0 8px 0 rgba(160,80,0,.5)",
          animation: "popIn .5s cubic-bezier(.175,.885,.32,1.275) 1s both",
        }}
      >
        지금 바로 구경해봐! 🎉
      </a>

      <div
        className="absolute bottom-[26px] left-1/2 text-[28px] text-white/40"
        style={{ animation: "bob 1.8s ease-in-out infinite" }}
      >
        👇
      </div>
    </section>
  );
}
