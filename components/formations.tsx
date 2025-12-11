"use client"

import Image from "next/image"

export default function Formations() {
  return (
    <section className="relative w-full min-h-screen bg-[#0033FF] overflow-visible flex flex-col items-center justify-center">
      
      {/* TITRE */}
      <h2
        className="text-white text-5xl sm:text-6xl uppercase tracking-widest font-bold z-30 mb-8"
        style={{ fontFamily: "'UnisonPro', sans-serif" }}
      >
        FORMATIONS
      </h2>

      {/* GRILLE DES FORMATIONS */}
      <div className="relative w-full max-w-[1200px] grid grid-cols-1 sm:grid-cols-2 gap-8 z-30 px-4">
        
        {/* Frontend */}
        <div className="bg-[#5D9DFB] text-white p-6 shadow-xl hover:scale-105 transition-transform">
          <h3 className="text-2xl font-bold mb-3">Frontend</h3>
          <p className="mb-2 text-sm">
            Développement d&apos;interfaces web interactives et responsives.
          </p>
          <p className="text-xs">
            Prérequis : HTML, CSS, JavaScript de base.
          </p>
        </div>

        {/* Backend */}
        <div className="bg-[#5D9DFB] text-white p-6 shadow-xl hover:scale-105 transition-transform">
          <h3 className="text-2xl font-bold mb-3">Backend</h3>
          <p className="mb-2 text-sm">
            Gestion des serveurs, bases de données et API pour les applications web.
          </p>
          <p className="text-xs">
            Prérequis : Python, notions fondamentales du web, protocole HTTP et requêtes–réponses.
          </p>
        </div>

        {/* AI Agentic */}
        <div className="bg-[#5D9DFB] text-white p-6 shadow-xl hover:scale-105 transition-transform">
          <h3 className="text-2xl font-bold mb-3">AI Agentic</h3>
          <p className="mb-2 text-sm">
            Création d&apos;agents intelligents et systèmes d&apos;IA autonomes.
          </p>
          <p className="text-xs">
            Prérequis : Python, bases en IA/LLM, compréhension des communications web (APIs, webhooks).
          </p>
        </div>

        {/* UI/UX Design */}
        <div className="bg-[#5D9DFB] text-white p-6 shadow-xl hover:scale-105 transition-transform">
          <h3 className="text-2xl font-bold mb-3">UI/UX Design</h3>
          <p className="mb-2 text-sm">
            Conception d&apos;interfaces et d&apos;expériences utilisateurs efficaces et attractives.
          </p>
          <p className="text-xs">
            Prérequis : résolution de problèmes,  empathie et envie d’apprendre.
          </p>
        </div>

      </div>

      {/* ÉTOILE CENTRALE */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none -translate-y-[15%]">
        <div className="relative w-[900px] h-[900px] animate-[spin_20s_linear_infinite]">
          <Image
            src="/images/star.png"
            alt="Star Background"
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* MÉGAPHONE GAUCHE */}
      <div className="absolute left-[-5%] top-[12%] z-20 w-[320px] rotate-[-12deg]">
        <Image
          src="/images/megaphone.png"
          alt="Megaphone"
          width={600}
          height={600}
          className="w-full h-auto drop-shadow-2xl"
        />
      </div>

      {/* CD BAS DROITE */}
      <div className="absolute right-[-10%] bottom-[0%] z-20 w-[420px]">
        <div className="w-full transform rotate-[60deg] skew-x-12 scale-y-50">
          <Image
            src="/images/cd.png"
            alt="CD"
            width={500}
            height={500}
            className="w-full h-auto drop-shadow-xl"
          />
        </div>
      </div>

    </section>
  )
}
