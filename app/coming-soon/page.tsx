import RetroBackground from "../components/RetroBackground";

export default function ComingSoon() {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center text-center text-white">
      <RetroBackground/>
      <h1 className="text-5xl font-extrabold drop-shadow-[0_0_16px_rgba(255,220,120,.7)]">SwapChat</h1>
      <p className="mt-3 text-white/90 font-mono tracking-widest animate-pulse">COMING SOON…</p>
    </div>
  );
}
