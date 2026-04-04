"use client";

import { useEffect, useRef } from "react";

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
        🎉
      </span>

      <div
        className="inline-block px-8 py-2.5 rounded-full text-sm font-extrabold tracking-[3px] text-white mb-5"
        style={{
          background: "linear-gradient(135deg, var(--color-ye), var(--color-pe))",
          boxShadow: "0 4px 20px rgba(255,184,0,.35)",
          animation: "popIn .5s cubic-bezier(.175,.885,.32,1.275) .2s both",
        }}
      >
        🎉 E.S.T DAY
      </div>

      <h1
        className="font-title text-white leading-[1.05] mb-4"
        style={{ fontSize: "clamp(44px, 10vw, 96px)", animation: "slideUp .7s ease .4s both" }}
      >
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
          E.S.T DAY
        </span>
      </h1>

      <p
        className="text-white/90 font-bold mb-3"
        style={{ fontSize: "clamp(17px, 3vw, 22px)", animation: "slideUp .7s ease .6s both" }}
      >
        복음을 전하고 건전한 기독교 문화를 경험하는 날
      </p>
      <p
        className="text-white/60 font-semibold mb-10"
        style={{ fontSize: "clamp(15px, 2.5vw, 19px)", animation: "slideUp .7s ease .7s both" }}
      >
        &apos;먹고, 놀고, 진리를 배우는 (Eat, Sport, Truth)&apos;
      </p>

      {/* Tags */}
      <div
        className="flex gap-2.5 flex-wrap justify-center mb-10"
        style={{ animation: "slideUp .7s ease .8s both" }}
      >
        {[
          { text: "🍽️ Eat · 먹고", bg: "rgba(255,184,0,.3)" },
          { text: "⚽ Sport · 놀고", bg: "rgba(75,121,228,.3)" },
          { text: "✝️ Truth · 진리를 배우는", bg: "rgba(255,107,157,.3)" },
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

      {/* 일정 */}
      <p
        className="text-white/80 font-bold mb-8"
        style={{ fontSize: "clamp(16px, 2.8vw, 20px)", animation: "slideUp .7s ease .9s both" }}
      >
        📅 매월 마지막 주 금요일 오후 1시부터~
      </p>

      {/* 장소 + 구글맵 */}
      <div
        className="w-full max-w-[500px] mx-auto"
        style={{ animation: "slideUp .7s ease 1s both" }}
      >
        <p className="text-white/80 font-bold mb-4" style={{ fontSize: "clamp(16px, 2.8vw, 20px)" }}>
          📍 주다은교회에서
        </p>
        <div className="rounded-[18px] overflow-hidden border-2 border-white/20">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50829.67149408002!2d126.9124584591321!3d37.22742956866942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357b41f2aa715411%3A0xc2324d7a3f121ec4!2z7JmA7Jqw66as7KCc7J286rWQ7ZqM!5e0!3m2!1sko!2skr!4v1775285720349!5m2!1sko!2skr"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="주다은교회 위치"
          />
        </div>
      </div>

      <div
        className="absolute bottom-[26px] left-1/2 text-[28px] text-white/40"
        style={{ animation: "bob 1.8s ease-in-out infinite" }}
      >
        👇
      </div>
    </section>
  );
}
