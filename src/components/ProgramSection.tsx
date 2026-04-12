"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const items = [
  { time: "11:00", label: "시작", emoji: "🎵", title: "찬양 & 경배", desc: "신나는 CCM으로 예배를 시작해요!", color: "var(--color-pk)" },
  { time: "11:20", label: "말씀", emoji: "📖", title: "말씀 시간", desc: "오늘의 성경 이야기를 함께 배워요", color: "#FFB347" },
  { time: "11:40", label: "활동", emoji: "🎨", title: "소그룹 활동", desc: "말씀을 바탕으로 함께 만들고 나눠요", color: "var(--color-mn2)" },
  { time: "12:00", label: "마침", emoji: "🙏", title: "기도 & 마침", desc: "한 주를 위해 함께 기도하고 마쳐요", color: "var(--color-pp2)" },
];

export default function ProgramSection() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div className="py-[88px] px-10 max-sm:px-8 bg-pp3">
      <div className="max-w-[980px] mx-auto">
        <h2 className="font-title text-pp text-center mb-3" style={{ fontSize: "clamp(32px, 6vw, 56px)" }}>
          이렇게 진행돼요! ⏰
        </h2>
        <p className="text-center text-lg text-mid font-semibold mb-13">
          매주 주일 예배, 이런 순서로 진행돼요
        </p>
        <div ref={ref} className="max-w-[600px] mx-auto relative">
          <div className="absolute left-[50px] top-0 bottom-0 w-[5px] bg-pp2 rounded-[3px] max-sm:hidden" />
          {items.map((item, i) => (
            <div
              key={i}
              className="flex gap-5 mb-7 opacity-0 -translate-x-10 [.revealed_&]:animate-visible-slide-r max-sm:translate-x-0 max-sm:justify-center"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className="min-w-[76px] h-[76px] rounded-full flex items-center justify-center font-extrabold text-xs text-white text-center shrink-0 relative z-[1] leading-tight max-sm:hidden"
                style={{ background: item.color }}
              >
                {item.time}
                <br />
                {item.label}
              </div>
              <div className="bg-white rounded-[18px] px-6 py-5 flex-1 self-center max-sm:flex-none max-sm:w-[88%] max-sm:mx-auto max-sm:text-center">
                <p className="hidden max-sm:block text-xs font-extrabold mb-1" style={{ color: item.color }}>
                  {item.time} {item.label}
                </p>
                <h3 className="font-title text-xl mb-1">
                  {item.emoji} {item.title}
                </h3>
                <p className="text-sm text-mid">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
