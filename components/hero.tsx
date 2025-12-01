"use client"

import Image from "next/image"
import Navbar from "./navbar"

export default function LandingPage() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#0033FF] text-white selection:bg-red-500 selection:text-white">
      {/* Background Elements */}
      <div className="scanlines absolute inset-0 pointer-events-none z-10 opacity-10" />

      {/* Header with Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-20 px-6 md:px-12 pt-12 pb-20 flex flex-col lg:flex-row items-start justify-between gap-12 max-w-[1400px] mx-auto">
        {/* Left Content - Typography */}
        <div className="flex-1 w-full max-w-3xl">
          <div className="mb-8">
            <Image
              src="/images/logo.png"
              alt="Training Camp XI Logo"
              width={900}
              height={202}
              className="w-full max-w-[900px]"
              priority
            />
          </div>

          {/* Subtitle */}
          <div className="mt-18 ml-1 ">
            <p
              className="text-xl md:text-3xl font-bold tracking-widest uppercase leading-tight"
              style={{ fontFamily: "'Unison Pro', sans-serif", letterSpacing: '-0.7px' }}
            >
              À L'ÉCOLE NATIONALE
              <br />
              SUPÉRIEURE D'INFORMATIQUE
            </p>
          </div>

          {/* Date */}
          <div className="mt-6 ml-1">
            <p style={{ fontSize: '26px', fontFamily: "'Unison Pro', sans-serif" }}>
              du 12 au 14 décembre 2025
            </p>
          </div>
        </div>

        {/* Right Content - Computer Graphic */}
        <div className="flex justify-center lg:justify-end relative mt-12 lg:mt-0">
          <div className="relative w-full max-w-md">
            <Image
              src="/images/pc.png"
              alt="Retro Computer Setup"
              width={600}
              height={202}
              className="w-full h-auto drop-shadow-2xl relative z-10"
              priority
            />

            {/* Shadow/Grounding */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/20 blur-xl rounded-full"></div>
          </div>
        </div>
      </main>
    </div>
  )
}
