"use client";

import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BackgroundEffects } from "./BackgroundEffects";
import { NetworkLogoLight } from "./NetworkLogo";

interface PageShellProps {
  children: ReactNode;
  brandMark?: "network" | "phlame" | "lovepod" | "none";
}

export function PageShell({ children, brandMark = "network" }: PageShellProps) {
  return (
    <div className="flex flex-col min-h-screen bg-nw-cream">
      <Navbar />
      <main className="flex-1 bg-nw-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
          <div className="relative rounded-lg overflow-hidden bg-network shadow-2xl">
            <BackgroundEffects />

            {/* Brand mark top-right */}
            {brandMark === "network" && (
              <div className="relative z-10 flex justify-end px-6 sm:px-10 pt-6 sm:pt-8">
                <div className="text-right">
                  <div className="text-[10px] tracking-[0.3em] text-nw-gold/90 font-semibold uppercase">
                    THE
                  </div>
                  <div className="font-heading text-3xl sm:text-4xl font-bold text-nw-gold tracking-wide">
                    NETWORK
                  </div>
                </div>
              </div>
            )}

            {brandMark === "phlame" && (
              <div className="relative z-10 flex justify-end px-6 sm:px-10 pt-6 sm:pt-8">
                <div className="text-right">
                  <div className="font-heading text-2xl sm:text-3xl font-semibold text-nw-gold tracking-wider">
                    PHLÂME
                  </div>
                  <div className="text-[10px] tracking-[0.25em] text-nw-gold/80 font-medium uppercase">
                    CANNABIS
                  </div>
                </div>
              </div>
            )}

            {brandMark === "lovepod" && (
              <div className="relative z-10 flex justify-end px-6 sm:px-10 pt-6 sm:pt-8">
                <div className="font-heading text-3xl sm:text-4xl font-bold italic text-nw-gold tracking-wide">
                  LOVE POD
                </div>
              </div>
            )}

            {/* Main content card with frame */}
            <div className="relative z-10 px-4 sm:px-6 lg:px-10 pb-8 sm:pb-12 lg:pb-16">
              <div className="page-frame rounded-sm p-5 sm:p-8 lg:p-12 min-h-[400px]">
                <div className="corner-bracket corner-bracket-tl" />
                <div className="corner-bracket corner-bracket-tr" />
                <div className="corner-bracket corner-bracket-bl" />
                <div className="corner-bracket corner-bracket-br" />

                {children}

                {/* Bottom center N logo */}
                <div className="flex justify-center mt-10 sm:mt-14">
                  <NetworkLogoLight className="h-10 sm:h-12 w-auto text-nw-gold/80" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
