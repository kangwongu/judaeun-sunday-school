"use client";

const decos = [
  { emoji: "🌟", top: "15%", right: "4%", delay: "-2s" },
  { emoji: "🎈", top: "35%", left: "2%", delay: "-1s" },
  { emoji: "🌈", top: "55%", right: "6%", delay: "-3.5s" },
  { emoji: "🦋", top: "75%", left: "4%", delay: "-0.5s" },
  { emoji: "✨", top: "90%", right: "3%", delay: "-4s" },
];

export default function FloatingDecos() {
  return (
    <>
      {decos.map((d, i) => (
        <div
          key={i}
          className="fixed pointer-events-none z-[2] text-[26px] opacity-55"
          style={{
            top: d.top,
            left: d.left,
            right: d.right,
            animation: `fdFloat 6s ease-in-out infinite ${d.delay}`,
          }}
        >
          {d.emoji}
        </div>
      ))}
    </>
  );
}
