"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const cards = [
  { emoji: "✝️", title: "예수 그리스도를 영접하고", desc: "예수 그리스도를 주님으로 영접해요", bg: "bg-pk3" },
  { emoji: "🙏", title: "기쁨으로 예배하며", desc: "하나님을 기쁨으로 예배해요", bg: "bg-ye3" },
  { emoji: "📖", title: "말씀을 배우고", desc: "하나님의 말씀을 배워요", bg: "bg-bl3" },
  { emoji: "🎨", title: "기독교 문화를 체험해요", desc: "건전한 기독교 문화를 체험해요", bg: "bg-mn3" },
];

export default function IntroSection({ onCardClick }: { onCardClick?: () => void }) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div className="py-[88px] px-6 bg-white" id="intro">
      <div className="max-w-[980px] mx-auto">
        <h2 className="font-title text-pk text-center mb-3" style={{ fontSize: "clamp(32px, 6vw, 56px)" }}>
          JUDA KIDS 란? 🤔
        </h2>
        <p className="text-center text-lg text-mid font-semibold mb-13">
          &apos;주님이 다스리는 은혜로운 교회&apos;로<br />
          유치부, 유초등부로 구성되어 있습니다.
        </p>
        <div ref={ref} className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[22px]">
          {cards.map((card, i) => (
            <div
              key={i}
              onClick={onCardClick}
              className={`${card.bg} rounded-[26px] px-6 py-[34px] text-center transition-transform hover:-translate-y-2.5 hover:-rotate-[1.5deg] cursor-pointer opacity-0 translate-y-[50px] [.revealed_&]:animate-visible`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="text-[52px] mb-4 block transition-transform hover:scale-[1.2] hover:rotate-[10deg]">
                {card.emoji}
              </span>
              <h3 className="font-title text-[22px] mb-2">{card.title}</h3>
              <p className="text-[15px] text-mid leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
