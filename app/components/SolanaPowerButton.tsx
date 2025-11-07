"use client";
import { MouseEventHandler } from "react";

/** Solana-gradient “power” button (like solchat), pulses with swapPulse */
export default function SolanaPowerButton({
  onClick,
  className = "",
}: {
  onClick: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}) {
  return (
    <button
      aria-label="Open SwapChat"
      onClick={onClick}
      className={[
        "relative w-[120px] h-[120px] rounded-2xl",
        "border-4 border-[#8ea4ad]",
        "bg-gradient-to-br from-[var(--sol-purple)] via-[var(--sol-cyan)] to-[var(--sol-green)]",
        "shadow-[inset_0_-8px_0_rgba(0,0,0,.18)]",
        "transition-transform duration-200 hover:scale-105 active:scale-95",
        className,
      ].join(" ")}
      style={{ animation: "swapPulse 2.2s ease-in-out infinite" }}
    >
      {/* inner face gloss */}
      <div className="absolute inset-1 rounded-xl bg-[linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.08))]" />
      {/* subtle horizontal stripes */}
      <div className="absolute inset-[10px] rounded-lg bg-[repeating-linear-gradient(180deg,rgba(255,255,255,.09)_0px,rgba(255,255,255,.09)_2px,rgba(0,0,0,0)_3px,rgba(0,0,0,0)_6px)] mix-blend-overlay opacity-60" />

      {/* power symbol */}
      <div className="absolute inset-0 grid place-items-center">
        <svg width="46" height="46" viewBox="0 0 24 24" className="drop-shadow-sm">
          <path d="M12 3v8" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <path d="M6.5 7.5a7 7 0 1 0 11 0" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* purple block-like side shadow */}
      <div className="absolute -right-2.5 top-2 h-[88%] w-5 rounded-xl bg-[#6c34e0] opacity-80" />

      {/* glow ring */}
      <div className="absolute -inset-3 rounded-3xl blur-2xl swap-glow -z-10" />
    </button>
  );
}
