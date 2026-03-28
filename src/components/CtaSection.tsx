"use client";

export default function CtaSection({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-dark text-center py-[110px] px-6 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(123,79,224,.4), transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(255,107,157,.3), transparent 60%)",
        }}
      />
      <h2 className="font-title text-white mb-4 relative" style={{ fontSize: "clamp(36px, 7vw, 66px)" }}>
        함께 해요! 🙌
      </h2>
      <p className="text-white/70 text-[19px] font-semibold mb-11 relative">
        처음 오는 친구도 괜찮아요, 우리가 반겨줄게요!
      </p>
      <button
        onClick={onClick}
        className="bg-white text-pk border-none px-[60px] py-5 rounded-full text-[22px] font-extrabold cursor-pointer transition-all shadow-[0_8px_0_rgba(255,107,157,.4)] hover:-translate-y-[5px] hover:shadow-[0_13px_0_rgba(255,107,157,.4)] active:translate-y-[5px] active:shadow-[0_2px_0_rgba(255,107,157,.4)] relative"
      >
        나도 참여할게요! 🎉
      </button>
    </div>
  );
}
