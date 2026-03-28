"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const infos = [
  { emoji: "📅", label: "매주", value: "일요일마다" },
  { emoji: "⏰", label: "시간", value: "오전 11:00" },
  { emoji: "🏠", label: "장소", value: "교육관 3층" },
  { emoji: "👤", label: "대상", value: "초등 1~6학년" },
];

export default function InfoSection() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div className="py-[88px] px-6 bg-ye3">
      <div className="max-w-[980px] mx-auto">
        <h2 className="font-title text-pe text-center mb-3" style={{ fontSize: "clamp(32px, 6vw, 56px)" }}>
          언제 어디서? 📍
        </h2>
        <p className="text-center text-lg text-mid font-semibold mb-13">
          언제 처음 와도 괜찮아요, 항상 환영해요!
        </p>
        <div ref={ref} className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-5">
          {infos.map((info, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl px-[26px] py-9 text-center opacity-0 translate-y-[35px] [.revealed_&]:animate-visible hover:-translate-y-2 transition-transform"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="text-[46px] mb-4 block">{info.emoji}</span>
              <h3 className="font-title text-base text-mid mb-2">{info.label}</h3>
              <p className="text-[22px] font-extrabold">{info.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
