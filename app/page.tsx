"use client"

import Hero from "@/components/hero"
import Formations from "@/components/formations"
import Flashback from "@/components/flashback"
import Questions from "@/components/questions"
import Footer from "@/components/footer"
import Sponsors from "@/components/sponsors"
import { Agenda } from "@/components/agenda"

export default function Home() {
  return (
    <>
      <div className="fixed inset-0 scanlines pointer-events-none z-50 opacity-10" />
      <Hero />
      <Formations />
      <Flashback />
      <Agenda />
      <Questions />
      <Sponsors />
      <Footer />
    </>
  )
}
