"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const cards = [
  { emoji: "📖", title: "말씀을 배워요", desc: "성경 이야기를 재미있고 쉽게 배우고 나눠요", bg: "bg-pk3" },
  { emoji: "🤝", title: "친구를 사귀어요", desc: "같은 믿음을 가진 소중한 친구들을 만나요", bg: "bg-ye3" },
  { emoji: "🎵", title: "찬양해요", desc: "신나는 노래로 하나님을 찬양해요", bg: "bg-bl3" },
  { emoji: "🎨", title: "함께 만들어요", desc: "다양한 활동으로 믿음을 표현해요", bg: "bg-mn3" },
];

export default function IntroSection({ onCardClick }: { onCardClick?: () => void }) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div className="py-[88px] px-6 bg-white" id="intro">
      <div className="max-w-[980px] mx-auto">
        <h2 className="font-title text-pk text-center mb-3" style={{ fontSize: "clamp(32px, 6vw, 56px)" }}>
          주일학교가 뭐예요? 🤔
        </h2>
        <p className="text-center text-lg text-mid font-semibold mb-13">
          매주 일요일, 친구들과 함께 성장하는 특별한 시간이에요!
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
