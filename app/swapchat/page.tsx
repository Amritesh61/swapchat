"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

// Components live in app/components/*
import RetroBackground from "../components/RetroBackground";
import SolanaPowerButton from "../components/SolanaPowerButton";
import FloatingOrbs from "../components/FloatingOrbs";
import Typewriter from "../components/Typewriter";
import Reveal from "../components/Reveal";
import MobileNav from "../components/MobileNav";
import Footer from "./Footer"; // adjust path if different


/* =======================
   Local Feature Card + Icon components
   (defined BEFORE use to avoid TS errors)
   ======================= */

type FeatureCardProps = {
  title: string;
  desc: string;
  icon: ReactNode;
};

function FeatureCard({ title, desc, icon }: FeatureCardProps) {
  return (
    <div
      className="
        rounded-2xl p-6 text-left
        bg-black/25 ring-1 ring-white/10
        hover:ring-white/20 hover:bg-black/30
        transition-all duration-300
        shadow-[0_0_20px_rgba(0,0,0,.25)]
        hover:shadow-[0_0_30px_rgba(20,241,149,.15)]
      "
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-white/75 leading-relaxed">{desc}</p>
    </div>
  );
}

/* ---------- Minimal inline SVG icons (no deps) ---------- */

function IconCircle({ children }: { children: ReactNode }) {
  return (
    <div
      className="h-12 w-12 rounded-full grid place-items-center
                 bg-[var(--sol-green)]/90 text-black"
    >
      {children}
    </div>
  );
}

function IconBubbleLock() {
  return (
    <IconCircle>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 10a4 4 0 018 0v1h1.2c.99 0 1.8.8 1.8 1.8v4.4c0 .99-.8 1.8-1.8 1.8H7.8A1.8 1.8 0 016 17.2v-4.4C6 11.8 6.8 11 7.8 11H9v-1z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M10 10a2 2 0 114 0v1h-4v-1z" fill="currentColor" />
      </svg>
    </IconCircle>
  );
}

function IconSwap() {
  return (
    <IconCircle>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 7h10l-3-3m3 13H7l3 3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </IconCircle>
  );
}

function IconWalletUser() {
  return (
    <IconCircle>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M3 7.5A2.5 2.5 0 015.5 5H18a2 2 0 012 2v1H6.5A2.5 2.5 0 004 10.5V18a2 2 0 002 2h14v-4h-3.5a2.5 2.5 0 010-5H22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="10" cy="12" r="2" fill="currentColor" />
      </svg>
    </IconCircle>
  );
}

function IconCall() {
  return (
    <IconCircle>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M21 16.5v2a2 2 0 01-2.18 2 19 19 0 01-8.27-3.27A19 19 0 014.5 9.18 2 2 0 016.5 7h2a1 1 0 011 .75l.5 2a1 1 0 01-.27 1L8.7 12.7a16 16 0 006.6 6.6l1.95-1.03a1 1 0 011 .05l2 1.2a1 1 0 01.75.98z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </IconCircle>
  );
}

function IconImage() {
  return (
    <IconCircle>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M7 15l3-3 3 3 4-4 2 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="9" cy="9" r="1.5" fill="currentColor" />
      </svg>
    </IconCircle>
  );
}

function IconPay() {
  return (
    <IconCircle>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="3"
          y="6"
          width="18"
          height="12"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M16.5 12h2.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="8.5" cy="12" r="2.2" stroke="currentColor" strokeWidth="2" />
      </svg>
    </IconCircle>
  );
}

/* =======================
   Page component (main)
   ======================= */

export default function SwapChatLanding() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen text-white">
      {/* Background layers */}
      <RetroBackground />
      <FloatingOrbs />

      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-30 backdrop-blur-xl bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            <img
              src="/swapchat-badge-3d.svg"
              alt="SwapChat"
              className="
                h-9 w-9
                animate-[floatPulse_5s_ease-in-out_infinite]
                hover:animate-[solGlow_1.8s_ease-in-out_infinite,floatPulse_4s_ease-in-out_infinite]
                transition-all
                cursor-pointer
                drop-shadow-[0_0_8px_rgba(128,236,255,.4)]
                hover:drop-shadow-[0_0_20px_rgba(20,241,149,.7)]
              "
            />

            <span className="text-2xl font-bold tracking-tight text-white drop-shadow-[0_0_10px_rgba(0,0,0,.4)]">
              SwapChat
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-white/80 text-lg font-medium">
            <a
              href="#features"
              className="hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_8px_var(--sol-cyan)]"
            >
              Features
            </a>
            <a
              href="#how"
              className="hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_8px_var(--sol-purple)]"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_8px_var(--sol-green)]"
            >
              FAQ
            </a>

            {/* CTA */}
            <button
              onClick={() => router.push("/coming-soon")}
              className="px-5 py-2.5 rounded-xl font-semibold text-black bg-[var(--sol-green)]
                         shadow-[0_0_12px_rgba(20,241,149,.6)]
                         hover:shadow-[0_0_22px_rgba(20,241,149,1)]
                         active:scale-95 transition-all duration-200"
            >
              Launch dApp
            </button>
          </nav>

          {/* Mobile hamburger + drawer */}
          <MobileNav />
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center text-center pt-24 pb-12 px-4 sm:pt-28 sm:pb-14 sm:px-6">
  <h1
    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight drop-shadow-[0_0_16px_rgba(153,69,255,.4)]"
  >
    <Typewriter
      phrases={[
        "Chat on Solana",
        "Swap inside the chat",
        "Fast Cheap On-chain",
      ]}
    />
  </h1>


        <p className="mt-4 max-w-2xl text-white/80 text-lg">
          <b>SwapChat</b> lets you message anyone and swap tokens <i>inside the chat</i>. One window. Instant payments. Built for
          Solana speed and fees.
        </p>

        <div className="mt-10">
          <SolanaPowerButton onClick={() => router.push("/coming-soon")} />
          <p className="mt-3 text-sm text-white/70 font-mono">
            Open the SwapChat dApp
          </p>
        </div>

        {/* Chat UI Preview */}
        <div className="mt-16 w-full flex justify-center">
          <div
            className="
              w-full max-w-6xl 
              rounded-3xl 
              border border-white/10 
              bg-black/20 
              backdrop-blur-xl 
              shadow-[0_0_45px_rgba(128,236,255,.25)] 
              p-4 md:p-6 
              overflow-hidden 
              hover:shadow-[0_0_60px_rgba(20,241,149,.4)]
              transition-all duration-300
            "
          >
            <div className="rounded-2xl border border-white/10 bg-black/10 p-2">
              <img
                src="/window.svg"
                alt="SwapChat UI"
                className="rounded-xl w-full h-auto opacity-95 hover:opacity-100 transition-all"
              />
            </div>
          </div>
        </div>

        {/* About Section – minimal / SolChat style */}
        <section id="about" className="relative z-10 px-6 mt-24 md:mt-28 font-sans">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            {/* Left: 3D logo with subtle glow, no box */}
            <div className="relative w-full">
              {/* soft radial glow behind the logo */}
              <div
                className="absolute -inset-6 md:-inset-10 blur-2xl opacity-40 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(1200px 500px at 35% 55%, rgba(153,69,255,.18), rgba(128,236,255,.10), rgba(20,241,149,.10), rgba(0,0,0,0) 70%)",
                }}
              />
              <img
                src="/swapchat-badge-3d.svg"
                alt="SwapChat 3D Logo"
                className="relative w-full max-w-xl mx-auto drop-shadow-[0_0_36px_rgba(20,241,149,.22)] mix-blend-screen"
              />
            </div>

            {/* Right: content */}
            <div>
              <p className="text-[var(--sol-green)]/90 text-xs md:text-sm tracking-[0.25em] uppercase">
                About
              </p>
              <h2 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--sol-green)]">
                SwapChat
              </h2>

              <p className="mt-5 text-lg md:text-xl text-white/85 leading-relaxed">
                SwapChat is a communication protocol on Solana that offers text, voice,
                and video—Web2 simplicity in a Web3 world. Built for Solana’s low fees
                and speed, with optional on-chain storage for messages and group chats.
                End-to-end privacy, plus peer-to-peer audio/video via WebRTC.
              </p>

              <ul className="mt-8 space-y-3 text-white/85">
                {[
                  "Versatile Communication Protocol",
                  "Efficient Utilization of Solana’s Features",
                  "Security and Privacy Emphasis",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 rounded-full bg-[var(--sol-green)] grid place-items-center text-black text-xs font-bold">
                      ✓
                    </span>
                    <span className="text-base md:text-lg">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex gap-4">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="px-6 py-3 rounded-xl bg-[var(--sol-green)] text-black font-semibold
                             shadow-[0_0_14px_rgba(20,241,149,.55)]
                             hover:shadow-[0_0_22px_rgba(20,241,149,.95)]
                             transition-all"
                >
                  Learn more
                </button>

                <button
                  onClick={() => router.push('/coming-soon')}
                  className="px-6 py-3 rounded-xl bg-transparent ring-1 ring-white/25 text-white font-semibold
                             hover:bg-white/10 transition-all"
                >
                  Dapp
                </button>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 px-6 py-14">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              t: "On-chain messaging",
              d: "Private chats and groups that live on Solana.",
            },
            {
              t: "Voice & video",
              d: "Peer-to-peer calls via WebRTC for low latency.",
            },
            {
              t: "Swap in chat",
              d: "Send SOL/SPL tokens without leaving the thread.",
            },
          ].map((f, i) => (
            <Reveal key={i}>
              <div className="rounded-2xl bg-black/30 p-6 ring-1 ring-white/10">
                <h3 className="text-lg font-semibold mb-2">{f.t}</h3>
                <p className="text-white/70">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== SwapChat Features ===================== */}
      <section id="swapchat-features" className="relative z-10 px-6 py-20 font-sans">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <p className="text-[var(--sol-green)]/90 text-xs md:text-sm tracking-[0.25em] uppercase">
            Features
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight">
            SwapChat Features
          </h2>
          <p className="mt-4 text-white/80 max-w-3xl mx-auto">
            A wallet-native messenger with instant token swaps inside the chat.
            Built on Solana for speed, tiny fees, and a smooth Web3 experience.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            title="On-chain messaging"
            desc="Private DMs and group chats that live on Solana. Your wallet is your identity."
            icon={<IconBubbleLock />}
          />
          <FeatureCard
            title="In-chat swaps"
            desc="Swap SOL/SPL tokens without leaving the thread. One flow—no context switch."
            icon={<IconSwap />}
          />
          <FeatureCard
            title="Wallet identity"
            desc="Connect, chat, and pay using wallets. Optional handles for human-friendly contacts."
            icon={<IconWalletUser />}
          />
          <FeatureCard
            title="Voice & video"
            desc="Peer-to-peer calls via WebRTC with low latency and end-to-end privacy."
            icon={<IconCall />}
          />
          <FeatureCard
            title="Media storage"
            desc="Share images and files via IPFS/Arweave with verifiable on-chain references."
            icon={<IconImage />}
          />
          <FeatureCard
            title="Payments & requests"
            desc="Send, request, or split payments directly in chat. Solana speed. Tiny fees."
            icon={<IconPay />}
          />
        </div>
      </section>

      {/* ===================== Roadmap (Minimal, animated) ===================== */}
      <section id="roadmap" className="relative z-10 px-6 py-24 bg-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[var(--sol-green)]/90 text-xs md:text-sm tracking-[0.25em] uppercase">
              Roadmap
            </p>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight">
              Roadmap
            </h2>
            <p className="mt-4 text-white/70 max-w-3xl mx-auto">
              Planned milestones and phases for SwapChat — incremental, community-driven releases.
            </p>
          </div>

          {/* Timeline wrapper */}
          <div className="relative">
            {/* central vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[rgba(128,236,255,.15)] via-[rgba(153,69,255,.12)] to-[rgba(20,241,149,.12)]" />

            <div className="space-y-16">
              {/* Phase 1 (left) */}
              <div className="md:flex md:items-start md:gap-8">
                <div className="md:w-1/2 md:pr-8 md:order-1">
                  <div className="animate-fade-in-up transform transition-all duration-700 opacity-0 translate-y-6 will-change-transform"
                       style={{ animationFillMode: "forwards", animationDelay: "0.05s", animationName: "fadeInUp", animationDuration: "700ms" }}>
                    <div className="rounded-2xl p-8 ring-1 ring-white/10 border border-white/5 bg-black/20">
                      <h3 className="text-3xl font-extrabold mb-4">Phase 1</h3>
                      <ul className="space-y-2 text-white/80">
                        <li>Website & branding</li>
                        <li>Message system MVP</li>
                        <li>Basic wallet connect</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* connector + dot */}
                <div className="flex items-center justify-center md:w-0 md:mx-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 via-cyan-300 to-green-300 shadow-[0_6px_22px_rgba(20,241,149,.2)] border border-white/10"></div>
                </div>

                {/* right spacer (empty on this row) */}
                <div className="md:w-1/2 md:pl-8 md:order-3"></div>
              </div>

              {/* Phase 2 (right) */}
              <div className="md:flex md:items-start md:gap-8">
                <div className="md:w-1/2 md:pr-8 md:order-1"></div>

                {/* dot */}
                <div className="flex items-center justify-center md:w-0 md:mx-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 via-cyan-300 to-green-300 shadow-[0_6px_22px_rgba(20,241,149,.2)] border border-white/10"></div>
                </div>

                <div className="md:w-1/2 md:pl-8 md:order-3">
                  <div className="animate-fade-in-up transform transition-all duration-700 opacity-0 translate-y-6 will-change-transform"
                       style={{ animationFillMode: "forwards", animationDelay: "0.1s", animationName: "fadeInUp", animationDuration: "700ms" }}>
                    <div className="rounded-2xl p-8 ring-1 ring-white/10 border border-white/5 bg-black/20">
                      <h3 className="text-3xl font-extrabold mb-4">Phase 2</h3>
                      <ul className="space-y-2 text-white/80">
                        <li>In-chat swaps (MVP)</li>
                        <li>Listings & partnerships</li>
                        <li>Expanded UI/UX</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phase 3 (left) */}
              <div className="md:flex md:items-start md:gap-8">
                <div className="md:w-1/2 md:pr-8 md:order-1">
                  <div className="animate-fade-in-up transform transition-all duration-700 opacity-0 translate-y-6 will-change-transform"
                       style={{ animationFillMode: "forwards", animationDelay: "0.15s", animationName: "fadeInUp", animationDuration: "700ms" }}>
                    <div className="rounded-2xl p-8 ring-1 ring-white/10 border border-white/5 bg-black/20">
                      <h3 className="text-3xl font-extrabold mb-4">Phase 3</h3>
                      <ul className="space-y-2 text-white/80">
                        <li>Audio & video (WebRTC)</li>
                        <li>Community growth & integrations</li>
                        <li>Advanced privacy features</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center md:w-0 md:mx-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 via-cyan-300 to-green-300 shadow-[0_6px_22px_rgba(20,241,149,.2)] border border-white/10"></div>
                </div>

                <div className="md:w-1/2 md:pl-8 md:order-3"></div>
              </div>

              {/* Phase 4 (right) */}
              <div className="md:flex md:items-start md:gap-8">
                <div className="md:w-1/2 md:pr-8 md:order-1"></div>

                <div className="flex items-center justify-center md:w-0 md:mx-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 via-cyan-300 to-green-300 shadow-[0_6px_22px_rgba(20,241,149,.2)] border border-white/10"></div>
                </div>

                <div className="md:w-1/2 md:pl-8 md:order-3">
                  <div className="animate-fade-in-up transform transition-all duration-700 opacity-0 translate-y-6 will-change-transform"
                       style={{ animationFillMode: "forwards", animationDelay: "0.2s", animationName: "fadeInUp", animationDuration: "700ms" }}>
                    <div className="rounded-2xl p-8 ring-1 ring-white/10 border border-white/5 bg-black/20">
                      <h3 className="text-3xl font-extrabold mb-4">Phase 4</h3>
                      <ul className="space-y-2 text-white/80">
                        <li>Mobile app / DApp store launches</li>
                        <li>In-app rewards & features expansion</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative z-10 px-6 pb-24">
        <Reveal>
          <div className="max-w-4xl mx-auto rounded-2xl bg-black/30 p-8 ring-1 ring-white/10">
            <h2 className="text-2xl font-bold mb-4">How SwapChat works</h2>
            <ol className="space-y-3 text-white/80">
              <li>1. Connect your Solana wallet.</li>
              <li>2. Start a chat or join a group.</li>
              <li>3. Send messages, call, or swap tokens directly in the chat.</li>
            </ol>
            <button
              onClick={() => router.push("/coming-soon")}
              className="mt-6 rounded-xl px-5 py-3 bg-white text-black font-semibold"
            >
              Launch SwapChat dApp
            </button>
          </div>
        </Reveal>
      </section>

      

      
      <Footer />
      {/* FAQ placeholder (optional anchor target) */}
      <section id="faq" className="relative z-10 px-6 pb-20">
        <Reveal>
          <div className="max-w-4xl mx-auto text-center text-white/70">
            <p>
              FAQs coming soon. Follow our updates and get ready to message &
              swap in one place.
            </p>
          </div>
        </Reveal>
      </section>
      {/* Footer */}
      <footer className="relative z-10 px-6 pb-10 text-center text-white/60">
        <p>
          © {new Date().getFullYear()} SwapChat — messaging in a blink on
          Solana.
        </p>
      </footer>

    </div>
  );
}
