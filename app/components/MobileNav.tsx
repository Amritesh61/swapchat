"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      {/* hamburger */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden rounded-lg p-2 bg-white/10 ring-1 ring-white/15"
        aria-label="Open menu"
      >
        <div className="w-6 h-0.5 bg-white mb-1" />
        <div className="w-6 h-0.5 bg-white mb-1" />
        <div className="w-6 h-0.5 bg-white" />
      </button>

      {/* overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* drawer */}
      <aside
        className={`fixed z-50 top-0 right-0 h-full w-72 bg-[#0c1419]/95 border-l border-white/10
                   transform transition-transform duration-300 md:hidden
                   ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-5 flex items-center justify-between">
          <span className="text-white/80 font-semibold">Menu</span>
          <button onClick={() => setOpen(false)} className="text-white/70">✕</button>
        </div>
        <nav className="px-5 py-3 flex flex-col gap-4 text-white/80 text-lg">
          <a href="#features" onClick={()=>setOpen(false)} className="hover:text-white">Features</a>
          <a href="#how" onClick={()=>setOpen(false)} className="hover:text-white">How it works</a>
          <a href="#faq" onClick={()=>setOpen(false)} className="hover:text-white">FAQ</a>
          <button
            onClick={() => { setOpen(false); router.push("/coming-soon"); }}
            className="mt-2 px-4 py-2 rounded-xl bg-white text-black font-semibold"
          >
            Launch dApp
          </button>
        </nav>
      </aside>
    </>
  );
}
