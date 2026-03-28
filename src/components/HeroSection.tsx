"use client";

export default function HeroSection({
  onCtaClick,
}: {
  onCtaClick?: () => void;
}) {
  return (
    <section
      className="min-h-screen relative flex flex-col items-center justify-center text-center overflow-hidden px-5 pt-[100px] pb-[80px]"
      style={{
        background: "linear-gradient(180deg, #C8E6FF 0%, #FFF0A0 55%, #FFD6E8 100%)",
      }}
    >
      {/* Clouds */}
      {[
        { cls: "w-[140px] h-[50px] top-[8%] -left-[10%]", anim: "fc1 22s linear infinite", before: "w-[70px] h-[70px] -top-[35px] left-[18px]", after: "w-[50px] h-[50px] -top-[22px] left-[60px]" },
        { cls: "w-[180px] h-[65px] top-[18%] -right-[12%]", anim: "fc2 28s linear infinite", before: "w-[90px] h-[90px] -top-[45px] left-[22px]", after: "w-[60px] h-[60px] -top-[28px] left-[90px]" },
        { cls: "w-[110px] h-[42px] top-[55%] left-[2%]", anim: "fc1 19s linear infinite 5s", before: "w-[55px] h-[55px] -top-[28px] left-[12px]", after: "w-[38px] h-[38px] -top-[18px] left-[50px]" },
      ].map((c, i) => (
        <div
          key={i}
          className={`absolute bg-white/90 rounded-[50px] ${c.cls}`}
          style={{ animation: c.anim }}
        >
          <div className={`absolute bg-white/90 rounded-full ${c.before}`} />
          <div className={`absolute bg-white/90 rounded-full ${c.after}`} />
        </div>
      ))}

      {/* Stars */}
      {[
        { top: "14%", left: "8%", delay: "0s" },
        { top: "22%", right: "12%", delay: "0.6s" },
        { top: "65%", left: "18%", delay: "1.2s" },
        { top: "58%", right: "8%", delay: "1.8s" },
      ].map((s, i) => (
        <div
          key={i}
          className="absolute text-[22px]"
          style={{ top: s.top, left: s.left, right: s.right, animation: `twinkle 2.5s ease-in-out infinite ${s.delay}` }}
        >
          ⭐
        </div>
      ))}

      {/* Sun */}
      <div className="relative w-[155px] h-[155px] mx-auto mb-[26px]" style={{ animation: "sunFloat 3.5s ease-in-out infinite" }}>
        <div className="absolute inset-0" style={{ animation: "sunSpin 20s linear infinite" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-[10px] h-[28px] bg-ye2 rounded-[5px] border-2 border-ye top-0 left-1/2 -ml-[5px]"
              style={{ transformOrigin: "50% 78px", transform: `rotate(${i * 45}deg)` }}
            />
          ))}
        </div>
        <div className="absolute w-[108px] h-[108px] bg-ye2 rounded-full border-4 border-ye top-[24px] left-[24px]">
          <div className="absolute w-[15px] h-[17px] bg-dark rounded-full top-[34px] left-[27px]" style={{ animation: "blink 4s ease-in-out infinite" }} />
          <div className="absolute w-[15px] h-[17px] bg-dark rounded-full top-[34px] right-[27px]" style={{ animation: "blink 4s ease-in-out infinite" }} />
          <div className="absolute w-[18px] h-[11px] rounded-full bottom-[28px] left-[13px]" style={{ background: "rgba(255,120,120,.38)" }} />
          <div className="absolute w-[18px] h-[11px] rounded-full bottom-[28px] right-[13px]" style={{ background: "rgba(255,120,120,.38)" }} />
          <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-[40px] h-[20px] border-4 border-dark border-t-0 rounded-b-[40px]" />
        </div>
      </div>

      <div
        className="bg-pk text-white px-7 py-2.5 rounded-full text-[15px] font-extrabold tracking-[2px] mb-[22px] inline-block"
        style={{ animation: "popIn .5s cubic-bezier(.175,.885,.32,1.275) .3s both" }}
      >
        ✝️ &nbsp;주다은교회 초등부
      </div>

      <h1
        className="font-title font-bold leading-[1.05] mb-[18px]"
        style={{ fontSize: "clamp(44px, 9vw, 88px)", animation: "slideUp .7s ease .5s both" }}
      >
        하나님과 함께
        <br />
        <span className="text-pk inline-block" style={{ animation: "wobble 2.5s ease-in-out infinite .5s" }}>
          신나는
        </span>{" "}
        <span className="text-pp inline-block" style={{ animation: "wobble 2.5s ease-in-out infinite .8s" }}>
          주일!
        </span>
      </h1>

      <p
        className="text-mid font-bold mb-[42px]"
        style={{ fontSize: "clamp(17px, 3vw, 23px)", animation: "slideUp .7s ease .7s both" }}
      >
        초등부 친구들을 위한 매주 특별한 시간 🎉
      </p>

      <a
        href="#intro"
        onClick={onCtaClick}
        className="bg-pk text-white border-none px-[54px] py-5 rounded-full text-[21px] font-extrabold cursor-pointer no-underline inline-block transition-all hover:-translate-y-1 hover:shadow-[0_11px_0_#CC3366] active:translate-y-1 active:shadow-[0_2px_0_#CC3366]"
        style={{
          boxShadow: "0 7px 0 #CC3366",
          animation: "popIn .5s cubic-bezier(.175,.885,.32,1.275) 1s both",
        }}
      >
        자세히 알아보기 →
      </a>
    </section>
  );
}
