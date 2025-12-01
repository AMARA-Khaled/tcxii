"use client"

import Image from "next/image"

export default function Navbar() {
    return (
        <header className="relative z-20 px-6 lg:px-12 py-6 flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-3">
                <Image src="/etic-logo.png" alt="ETIC Logo" width={67} height={58} priority />
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex gap-12 text-lg font-semibold tracking-wider" style={{ fontFamily: "'Unison Pro', sans-serif" }}>
                <a href="#" className="hover:text-red-400 transition-colors">
                    Accueil
                </a>
                <a href="#" className="hover:text-red-400 transition-colors">
                    Formations
                </a>
                <a href="#" className="hover:text-red-400 transition-colors">
                    Flashback
                </a>
                <a href="#" className="hover:text-red-400 transition-colors">
                    Q&A
                </a>
            </nav>

            {/* CTA Button */}
            <button
                className="px-8 py-4 font-bold text-base tracking-wider hover:scale-105 transition-transform bg-[#FF3333] text-white border-2 border-white"
                style={{ fontFamily: "'Unison Pro', sans-serif" }}
            >
                JE VEUX M'INSCRIRE →
            </button>
        </header>
    )
}
