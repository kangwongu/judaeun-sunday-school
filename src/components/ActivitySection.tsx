"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const activities = [
  { emoji: "🎭", title: "성경 연극", desc: "말씀을 직접 연기해요", bg: "bg-pk3" },
  { emoji: "🎮", title: "말씀 게임", desc: "퀴즈와 게임으로 배워요", bg: "bg-ye3" },
  { emoji: "🖌️", title: "창작 활동", desc: "그림·만들기·공예", bg: "bg-bl3" },
  { emoji: "🏕️", title: "특별 캠프", desc: "여름·겨울 수련회", bg: "bg-pp3" },
  { emoji: "🎵", title: "찬양대", desc: "노래로 함께 섬겨요", bg: "bg-mn3" },
];

export default function ActivitySection({ onCardClick }: { onCardClick?: () => void }) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div className="py-[88px] px-6 bg-mn3">
      <div className="max-w-[980px] mx-auto">
        <h2 className="font-title text-mn text-center mb-3" style={{ fontSize: "clamp(32px, 6vw, 56px)" }}>
          이런 것도 해요! 🎉
        </h2>
        <p className="text-center text-lg text-mid font-semibold mb-13">
          주일학교에서만 할 수 있는 특별한 활동들!
        </p>
        <div ref={ref} className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-[18px]">
          {activities.map((a, i) => (
            <div
              key={i}
              onClick={onCardClick}
              className={`${a.bg} rounded-[22px] px-[18px] py-8 text-center cursor-pointer transition-transform hover:scale-[1.07] hover:rotate-2 opacity-0 scale-75 [.revealed_&]:animate-visible-pop`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span
                className="text-[54px] block mb-3"
                style={{ animation: `wiggle 3s ease-in-out infinite ${i % 2 === 1 ? "-1.5s" : "0s"}` }}
              >
                {a.emoji}
              </span>
              <h3 className="font-title text-[19px] mb-[5px]">{a.title}</h3>
              <p className="text-sm text-mid">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
