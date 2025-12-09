"use client"

import { useState, useEffect, useRef } from "react"
import Hero from "@/components/hero"
import Formations from "@/components/formations"
import Flashback from "@/components/flashback"
import Questions from "@/components/questions"
import Footer from "@/components/footer"
import Sponsors from "@/components/sponsors"
import Games from "@/components/games"
import { Agenda } from "@/components/agenda"

const SECTIONS = [
  { id: "hero", label: "Accueil" },
  { id: "formations", label: "Formations" },
  { id: "agenda", label: "Agenda" },
  { id: "flashback", label: "Flashback" },
  { id: "qa", label: "Q&A" },
  { id: "sponsors", label: "Sponsors" },
  { id: "footer", label: "Contact" },
]

export default function Home() {
  const [activeId, setActiveId] = useState("hero")
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { threshold: 0.5 }
    )

    const main = mainRef.current
    if (!main) return

    const sectionElements = main.querySelectorAll("section")
    sectionElements.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <div className="fixed inset-0 scanlines pointer-events-none z-50 opacity-10" />

      {/* Navigation Dots */}
      <nav className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4 items-end">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="group flex items-center gap-4 cursor-pointer focus:outline-none"
            aria-label={`Scroll to ${section.label}`}
          >
            <span
              className={`text-sm font-bold uppercase tracking-wider transition-all duration-300 opacity-0 group-hover:opacity-100 ${activeId === section.id ? "text-red-500 opacity-100" : "text-white"
                }`}
              style={{ fontFamily: "'UnisonPro', sans-serif" }}
            >
              {section.label}
            </span>
            <div
              className={`w-3 h-3 rounded-full transition-all duration-300 border-2 ${activeId === section.id
                  ? "bg-red-500 border-red-500 scale-125"
                  : "bg-transparent border-white group-hover:bg-white"
                }`}
            />
          </button>
        ))}
      </nav>

      {/* Main Snap Container */}
      <main
        ref={mainRef}
        className="min-h-[100svh] h-screen max-h-screen w-full overflow-y-scroll overflow-x-hidden snap-y snap-mandatory overscroll-y-contain scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative overflow-visible"
      >
        <section id="hero" className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible">
          <Hero />
        </section>
        <section id="formations" className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible">
          <Formations />
        </section>
        <section id="agenda" className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible">
          <Agenda />
        </section>
        <section id="flashback" className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible relative">
          <div className="sticky top-0 h-screen w-full">
            <Flashback />
          </div>
        </section>
        <section id="flashback-anchor" className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible" aria-hidden="true" />
        <section id="qa" className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible pt-6 md:pt-10">
          <Questions />
        </section>
        <section id="sponsors" className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible">
          <Sponsors />
        </section>
        <section id="footer" className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible">
          <Footer />
        </section>
        <section className="snap-start snap-always shrink-0 min-h-[100svh] lg:h-screen w-full overflow-visible bg-[#111111]">
            <Games />
        </section>
      </main>
    </>
  )
}
