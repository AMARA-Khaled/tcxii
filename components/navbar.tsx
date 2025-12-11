"use client"

import Image from "next/image"

export default function Navbar() {
    return (
        <header className="relative z-20 px-6 lg:px-12 py-6 flex justify-between items-center">
            {/* Logo */}
            <a className="flex items-center gap-3" href="https://etic-club.net">
                <Image src="/images/Group 51 (1).svg" alt="ETIC Logo" width={67} height={58} priority />
            </a>

            {/* Navigation */}
            <nav className="hidden lg:flex gap-12 text-lg font-semibold tracking-wider" style={{ fontFamily: "'jura', sans-serif" }}>
                <a href="#hero" className="hover:text-red-400 transition-colors">
                    Accueil
                </a>
                <a href="#formations" className="hover:text-red-400 transition-colors">
                    Formations
                </a>
                <a href="#flashback" className="hover:text-red-400 transition-colors">
                    Flashback
                </a>
                <a href="#qa" className="hover:text-red-400 transition-colors">
                    Q&A
                </a>
            </nav>

            {/* CTA Button */}
            <a
                className="px-8 py-4 font-bold text-base tracking-wider hover:scale-105 transition-transform bg-[#FF3333] text-white border-2 border-white"
                style={{ fontFamily: "'Jura', sans-serif" }}
                href="https://docs.google.com/forms/d/e/1FAIpQLSccpV1FcJEHpTHriyYUG2u0-PgASSht1EPeSxGx8eROU9KVbQ/viewform?usp=publish-editor"
            >
                JE VEUX M&apos;INSCRIRE →
            </a>
        </header>
    )
}
