
import Image from "next/image"

export default function Footer() {
    return (
        <footer className="min-h-[66vh] w-full bg-[#111111] text-white py-12 px-6 md:px-12 lg:px-16">
            {/* Version Mobile */}
            <div className="flex flex-col gap-8 md:hidden">
                {/* 1. Titre Training Camp */}
                <div className="text-left">
                    <h2 className="text-2xl text-white font-bold mb-4" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                        Training Camp XII : Libérez l'Innovation
                    </h2>
                    <p className="text-gray-400 text-sm" style={{ fontFamily: "'Jura', sans-serif" }}>
                        Prêt(e) à relever le défi ? Rejoignez-nous pour transformer vos idées en réalité.
                    </p>
                </div>

                {/* 2. Section Formations/Contact */}
                <div className="flex flex-row gap-12 justify-start text-sm" style={{ fontFamily: "'Jura', sans-serif" }}>
                    <div className="flex flex-col gap-4 text-left">
                        <p className="hover:text-red-400 transition-colors cursor-pointer">Formations</p>
                        <p className="hover:text-red-400 transition-colors cursor-pointer">Agenda</p>
                        <p className="hover:text-red-400 transition-colors cursor-pointer">Flashback</p>
                        <p className="hover:text-red-400 transition-colors cursor-pointer">Q&A</p>
                    </div>  
                    <div className="flex flex-col gap-4 text-left">
                        <p className="font-semibold">Contact</p>
                        <p className="text-gray-400">etic@esi.dz</p>
                        <div className="flex flex-row gap-3 mt-2">
                            <a href="#" className="hover:scale-110 transition-transform">
                                <Image src="/images/SOCIALS/facebook.png" alt="Facebook" width={15} height={24} />
                            </a>
                            <a href="#" className="hover:scale-110 transition-transform">
                                <Image src="/images/SOCIALS/instagram.png" alt="Instagram" width={24} height={24} />
                            </a>
                            <a href="#" className="hover:scale-110 transition-transform">
                                <Image src="/images/SOCIALS/github.png" alt="Github" width={24} height={24} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* 3. Logo ETIC + We Act For Impact */}
                <div className="flex flex-row gap-4 items-center justify-center">
                    <Image src="/etic-logo.png" alt="ETIC Logo" width={67} height={58} priority />
                    <div className="text-left">
                        <p className="text-lg font-bold" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                            We Act For Impact
                        </p>
                    </div>
                </div>

                {/* 4. Logo Training Camp */}
                <div className="flex justify-center">
                    <Image src="/images/TC12-LOGO.png" alt="TC LOGO" width={300} height={100} priority className="w-64 h-auto" />
                </div>
            </div>

            {/* Version Desktop */}
            <div className="hidden md:grid grid-cols-[2fr_1fr] gap-6 lg:gap-8 max-w-[1400px] mx-auto">
                {/* Colonne gauche - Haut */}
                <div className="text-left">
                    <h2 className="text-3xl lg:text-4xl text-white font-bold mb-8 max-w-2xl" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                        Training Camp XII : Libérez l'Innovation
                    </h2>
                    <p className="text-gray-400 text-sm" style={{ fontFamily: "'Jura', sans-serif" }}>
                        Prêt(e) à relever le défi ? Rejoignez-nous pour transformer vos idées en réalité.
                    </p>
                </div>
                
                {/* Colonne droite - Haut */}
                <div className="flex flex-col items-end gap-4 pr-12 lg:pr-16">
                    <Image src="/images/TC12-LOGO.png" alt="TC LOGO" width={300} height={100} priority className="w-72 lg:w-80 h-auto" />
                </div>
                
                {/* Colonne gauche - Bas */}
                <div className="flex flex-col gap-4 items-start">
                    <Image src="/etic-logo.png" alt="ETIC Logo" width={67} height={58} priority />
                    <div className="text-sm text-left">
                        <p className="text-xl" style={{ fontFamily: "'UnisonPro', sans-serif" }}>We Act For Impact</p>
                        <p className="text-gray-400 mt-1 text-sm">
                            Ecole Nationale Supérieure d'Informatique (ESI ex.INI), Alger, Oued Smar 16309
                        </p>
                    </div>
                </div>
                
                {/* Colonne droite - Bas */}
                <div className="flex flex-row gap-16 justify-start text-sm" style={{ fontFamily: "'Jura', sans-serif" }}>
                    <div className="flex flex-col gap-4 text-left">
                        <p className="hover:text-red-400 transition-colors cursor-pointer">Formations</p>
                        <p className="hover:text-red-400 transition-colors cursor-pointer">Agenda</p>
                        <p className="hover:text-red-400 transition-colors cursor-pointer">Flashback</p>
                        <p className="hover:text-red-400 transition-colors cursor-pointer">Q&A</p>
                    </div>
                    <div className="flex flex-col gap-4 text-left">
                        <p className="font-semibold">Contact</p>
                        <p className="text-gray-400">etic@esi.dz</p>
                        <div className="flex flex-row gap-3 mt-2">
                            <a href="#" className="hover:scale-110 transition-transform">
                                <Image src="/images/SOCIALS/facebook.png" alt="Facebook" width={15} height={24} />
                            </a>
                            <a href="#" className="hover:scale-110 transition-transform">
                                <Image src="/images/SOCIALS/instagram.png" alt="Instagram" width={24} height={24} />
                            </a>
                            <a href="#" className="hover:scale-110 transition-transform">
                                <Image src="/images/SOCIALS/github.png" alt="Github" width={24} height={24} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}