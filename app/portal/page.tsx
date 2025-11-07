"use client";
import { useRouter } from "next/navigation";
import RetroBackground from "../components/RetroBackground";
import SolanaPowerButton from "../components/SolanaPowerButton";

export default function Portal() {
  const router = useRouter();
  return (
    <div className="relative h-screen w-full flex items-center justify-center">
      <RetroBackground/>
      <div className="absolute top-10 w-full text-center">
        <h1 className="text-4xl font-extrabold tracking-wide text-white/90 drop-shadow-[0_0_12px_rgba(153,69,255,.5)]">
          blink<span className="text-[var(--sol-green)]">.fun</span>
        </h1>
        <p className="mt-2 text-white/70 font-mono">messaging in a blink on Solana</p>
      </div>

      <SolanaPowerButton onClick={() => router.push("/coming-soon")} />
    </div>
  );
}
