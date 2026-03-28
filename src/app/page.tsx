"use client";

import { useEffect } from "react";
import SoundButton, { useSound } from "@/components/SoundButton";
import ConfettiBox, { useConfetti } from "@/components/Confetti";
import FloatingDecos from "@/components/FloatingDecos";
import EventSection from "@/components/EventSection";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import ProgramSection from "@/components/ProgramSection";
import ActivitySection from "@/components/ActivitySection";
import InfoSection from "@/components/InfoSection";
import CtaSection from "@/components/CtaSection";

export default function Home() {
  const { playJingle, playPop } = useSound();
  const { boxRef, fire } = useConfetti();

  const celebrate = () => {
    fire(100);
    playJingle();
  };

  useEffect(() => {
    const t1 = setTimeout(playJingle, 900);
    const t2 = setTimeout(() => fire(30), 600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [playJingle, fire]);

  return (
    <>
      <SoundButton />
      <ConfettiBox boxRef={boxRef} />
      <FloatingDecos />
      <div className="rainbow-bar" />
      <EventSection onCtaClick={celebrate} />
      <HeroSection onCtaClick={playPop} />
      <IntroSection onCardClick={playPop} />
      <ProgramSection />
      <ActivitySection onCardClick={playPop} />
      <InfoSection />
      <CtaSection onClick={celebrate} />
      <div className="rainbow-bar" />
    </>
  );
}
