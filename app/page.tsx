"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
//import RetroBackground from "../components/RetroBackground";
import RetroBackground from "./components/RetroBackground";

export default function Boot() {
  const [pct, setPct] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const t = setInterval(() => {
      setPct(p => {
        const n = Math.min(100, p + Math.max(1, Math.round(Math.random()*6)));
        if (n >= 100) { clearInterval(t); setTimeout(()=>router.push("/swapchat"), 350); }
        return n;
      });
    }, 90);
    return () => clearInterval(t);
  }, [router]);

  return (
    <div className="relative h-screen w-full flex items-center justify-center text-[#b9c2c4]">
      <RetroBackground/>
      <div className="w-[60%] max-w-xl z-10 text-center">
        <div className="h-4 rounded-full bg-[#1b1f24] overflow-hidden ring-1 ring-white/10">
          <div className="h-full bg-gradient-to-r from-[var(--sol-purple)] via-[var(--sol-cyan)] to-[var(--sol-green)] transition-all duration-100" style={{width:`${pct}%`}}/>
        </div>
        <p className="mt-4 font-mono tracking-widest">LOADING: {pct}%</p>
      </div>
    </div>
  );
}
