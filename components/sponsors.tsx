"use client"

import Image from "next/image"

export default function Sponsors() {
    return (
        <section className="relative w-full h-full bg-[#0033FF] text-white py-20 px-6 md:px-12 overflow-hidden">
            {/* Scanlines effect */}
            {/* Lightning bolts background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Center lightning - hidden on mobile */}
                <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-96 opacity-100">
                    <Image
                        src="/images/eclair.svg"
                        alt="Lightning"
                        width={400}
                        height={400}
                        className="w-full h-auto"
                    />
                </div>
                {/* Left lightning - rotated */}
                <div className="absolute top-0 -left-10 w-48 md:w-72 opacity-100 -rotate-45">
                    <Image
                        src="/images/eclair.svg"
                        alt="Lightning"
                        width={300}
                        height={300}
                        className="w-full h-auto"
                    />
                </div>
                {/* Right lightning - rotated */}
                <div className="absolute bottom-1/4 right-10 w-48 md:w-72 opacity-100 rotate-45">
                    <Image
                        src="/images/eclair.svg"
                        alt="Lightning"
                        width={300}
                        height={300}
                        className="w-full h-auto"
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="relative z-20 max-w-[1400px] mx-auto mb-0 lg:mb-20">
                {/* Title */}
                <div className="text-center mb-16">
                    <h2
                        className="text-4xl md:text-6xl font-black font-unison inline-block relative" style={{ fontFamily: "'UnisonPro', sans-serif" }}
                    >
                        NOS SPONSORS
                        <div className="absolute -bottom-2 left-0 right-0 h-3 md:h-4 bg-[#FF3333] -rotate-1 -z-10"></div>
                    </h2>
                </div>

                {/* Sponsors Grid */}
                <div className="mt-12 flex flex-col md:flex-row items-center md:items-start justify-center gap-16 md:gap-8 lg:gap-12">
                    {/* Colonne gauche - Logo Octenium + Texte Samsung */}
                    <div className="w-full md:w-auto md:flex-1 md:max-w-xl flex flex-col gap-12 md:gap-24">
                        {/* Logo Octenium */}
                        <div className="flex justify-center md:justify-start">
                            <Image
                                src="/images/octenium.png"
                                alt="Octenium Logo"
                                width={200}
                                height={150}
                                className="w-48 sm:w-56 md:w-72 lg:w-80 h-auto"
                                priority
                            />
                        </div>
                        {/* Texte Octenium (mobile) / Samsung (desktop) */}
                        <div className="text-center md:text-left flex flex-col gap-3 md:gap-4">
                            <h3 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-black font-unison md:hidden" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                                OCTENIUM
                            </h3>
                            <h3 className="hidden md:block text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-black font-unison" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                                SAMSUNG
                            </h3>
                            <p className="text-base hidden md:block sm:text-lg md:text-xl lg:text-2xl font-bold">
                                Samsung, leader technologique, nous soutient en tant que sponsor et appuie nos innovations.
                            </p>
                            <p className="text-base md:hidden  sm:text-lg md:text-xl lg:text-2xl font-bold md:text-left">
                                Notre partenaire sur l&apos;année, on héberge sur Octenium l&apos;ensemble de nos projets
                            </p>
                        </div>
                    </div>

                    {/* Colonne droite - Texte Octenium + Logo Samsung */}
                    <div className="w-full md:w-auto md:flex-1 md:max-w-xl flex flex-col gap-12 md:gap-24">
                        {/* Texte Samsung (mobile) / Octenium (desktop) */}
                        <div className="text-center md:text-right flex flex-col gap-3 md:gap-4">
                            <h3 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-black font-unison md:hidden" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                                SAMSUNG
                            </h3>
                            <h3 className="hidden md:block md:text-left text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-black font-unison" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                                OCTENIUM
                            </h3>
                            <p className="text-base hidden md:block sm:text-lg md:text-xl lg:text-2xl font-bold md:text-left">
                                Notre partenaire sur l&apos;année, on héberge sur Octenium l&apos;ensemble de nos projets
                            </p>
                            <p className="text-base md:hidden sm:text-lg md:text-xl lg:text-2xl font-bold">
                                Samsung, leader technologique, nous soutient en tant que sponsor et appuie nos innovations.
                            </p>
                        </div>
                        {/* Logo Samsung */}
                        <div className="flex justify-center md:justify-end">
                            <Image
                                src="/images/samsung.png"
                                alt="Samsung Logo"
                                width={500}
                                height={200}
                                className="w-64 sm:w-80 md:w-96 lg:w-[24rem] h-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
