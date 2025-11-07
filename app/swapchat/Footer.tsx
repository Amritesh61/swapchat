"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="relative z-20 mt-12">
      {/* decorative background vignette (keeps same theme) */}
      <div
        className="absolute inset-x-0 -top-8 bottom-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 300px at 30% 20%, rgba(34,62,52,0.12), rgba(0,0,0,0) 30%), radial-gradient(700px 300px at 80% 70%, rgba(90,6,90,0.05), rgba(0,0,0,0) 30%), linear-gradient(90deg, rgba(0,0,0,0.36), rgba(0,0,0,0.38))",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-12 sm:py-14">
        {/* thin top border */}
        <div className="border-t border-[rgba(20,241,149,0.06)] mb-8" />

        {/* Main area */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Left column: title + description */}
          <div className="w-full lg:max-w-2xl">
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-extrabold leading-tight text-white">
              Solchat: Redefining Communication on
              <span className="block">Solana Blockchain</span>
            </h3>

            <p className="mt-4 text-sm sm:text-base md:text-lg text-white/70 leading-relaxed">
              Empowering communication on the Solana blockchain — SwapChat brings Web3 messaging,
              voice & video, on-chain storage and private wallet-native identity. Experience the future
              with tiny fees and real-time interactions.
            </p>
          </div>

          {/* Right column: CTA + links + social icons */}
          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
            {/* CTA area */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-3">
              <a
                href="#buy"
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[var(--sol-green)] text-black font-semibold shadow-[0_8px_28px_rgba(20,241,149,.18)] hover:shadow-[0_10px_36px_rgba(20,241,149,.28)] transform transition duration-250 ease-out motion-reduce:transform-none motion-reduce:transition-none
                           focus:outline-none focus:ring-4 focus:ring-[rgba(20,241,149,0.12)]"
                title="Buy $CHAT on Jupiter"
              >
                Buy $CHAT on Jupiter
              </a>

              {/* compact legal links on small screens (shown in next row too) */}
              <div className="hidden sm:flex items-center gap-3 text-sm">
                <a href="/privacy" className="text-white/70 hover:text-white transition">Privacy</a>
                <span className="text-white/20">•</span>
                <a href="/terms" className="text-white/70 hover:text-white transition">Terms</a>
                <span className="text-white/20">•</span>
                <a href="/cookies" className="text-white/70 hover:text-white transition">Cookies</a>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Accessible icon button pattern (links) */}
              <FooterIconLink href="https://x.com" label="X (Twitter)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M23 4.3c-.8.35-1.7.6-2.6.7.93-.55 1.64-1.4 1.98-2.42-.87.52-1.83.9-2.85 1.1C18.6 2.6 17.47 2 16.24 2c-2.4 0-4.35 1.95-4.35 4.35 0 .34.04.67.11.99C8.1 7.1 4.3 5.1 1.67 2.05c-.37.63-.58 1.35-.58 2.12 0 1.46.74 2.75 1.86 3.5-.7-.02-1.36-.21-1.93-.53v.05c0 2.05 1.46 3.76 3.4 4.15-.36.1-.73.15-1.12.15-.27 0-.54-.03-.79-.08.54 1.68 2.1 2.9 3.95 2.94C6.1 16.5 4.7 17.15 3.2 17.15c-.28 0-.55-.02-.82-.06 1.56 1 3.4 1.6 5.38 1.6 6.46 0 10-5.34 10-9.97v-.45c.7-.5 1.3-1.12 1.78-1.82-.65.28-1.35.47-2.08.56.75-.45 1.33-1.14 1.6-1.98z" fill="currentColor"/>
                </svg>
              </FooterIconLink>

              <FooterIconLink href="https://t.me" label="Telegram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M22 3L2 12.6c-.8.3-.8.8-.2 1.1.6.3 1.1.1 1.6-.1L9 11.4l7.1 3.7c.7.4 1.3.2 1.5-.6L23 4.3c.2-.8-.3-1.5-1-1.3zM9.5 16.7l-.5 4.2c.1 0 .2.1.3.1.2 0 .4-.1.6-.2l1.6-1 3.4-2.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </FooterIconLink>

              <FooterIconLink href="mailto:hello@swapchat.io" label="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 8.5v7.5c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8.5L12 13 3 8.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 6H3l9 6 9-6z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </FooterIconLink>

              <FooterIconLink href="https://github.com" label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 .5C5.6.5.6 5.5.6 11.9c0 5 3.2 9.2 7.6 10.7.6.1.8-.2.8-.5v-1.9c-3.1.7-3.8-1.3-3.8-1.3-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.6.7 2 .9.1-.7.4-1.3.7-1.6-2.5-.3-5.1-1.2-5.1-5.4 0-1.2.4-2.2 1-3-.1-.3-.4-1.5.1-3 0 0 .8-.3 2.8 1.1 1-.3 2-.4 3-.4s2 .1 3 .4c2-1.4 2.8-1.1 2.8-1.1.5 1.5.2 2.7.1 3 .6.8 1 1.8 1 3 0 4.3-2.6 5.1-5.1 5.4.4.4.7 1 1 2v2.9c0 .3.2.6.9.5 4.4-1.5 7.6-5.6 7.6-10.7C23.4 5.5 18.4.5 12 .5z" fill="currentColor"/>
                </svg>
              </FooterIconLink>
            </div>
          </div>
        </div>

        {/* bottom row: mobile-friendly legal and copyright */}
        <div className="mt-8 border-t border-[rgba(255,255,255,0.03)] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-white/60">
          <div className="w-full sm:w-auto">
            © {new Date().getFullYear()} SwapChat. All rights reserved.
          </div>

          {/* mobile-visible legal links (stacked for small screens) */}
          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
            <a href="/privacy" className="hover:text-white transition">Privacy</a>
            <a href="/terms" className="hover:text-white transition">Terms</a>
            <a href="/cookies" className="hover:text-white transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Helper component for icon buttons to keep markup concise */
function FooterIconLink({ href, children, label }: { href: string; children: React.ReactNode; label?: string; }) {
  return (
    <a
      href={href}
      aria-label={label || "social link"}
      className="p-2 rounded-full bg-white/6 hover:bg-white/10 transition transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[rgba(20,241,149,0.12)]"
      target="_blank"
      rel="noreferrer noopener"
    >
      <span className="text-white">{children}</span>
    </a>
  );
}
