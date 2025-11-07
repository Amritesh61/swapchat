"use client";
import { useEffect, useState } from "react";

export default function Typewriter({
  phrases = [
    "Chat on Solana",
    "Swap inside the chat",
    "Fast. Cheap. On-chain.",
  ],
  speed = 45,
  hold = 900,
}: {
  phrases?: string[];
  speed?: number;
  hold?: number;
}) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");

  useEffect(() => {
    let cancelled = false;
    const phrase = phrases[i % phrases.length];
    let j = 0;

    const type = () => {
      if (cancelled) return;
      if (j <= phrase.length) {
        setTxt(phrase.slice(0, j));
        j++;
        setTimeout(type, speed);
      } else {
        setTimeout(() => {
          // delete then go next
          const del = () => {
            if (cancelled) return;
            if (j >= 0) {
              setTxt(phrase.slice(0, j));
              j--;
              setTimeout(del, 18);
            } else {
              setI((k) => k + 1);
            }
          };
          del();
        }, hold);
      }
    };
    type();
    return () => { cancelled = true; };
  }, [i, phrases, speed, hold]);

  return (
    <span className="relative">
      {txt}
      <span className="ml-1 inline-block w-[2px] h-[1em] align-middle bg-white/80"
            style={{ animation: "caretBlink 1s step-end infinite" }} />
    </span>
  );
}
