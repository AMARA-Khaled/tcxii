"use client"

import Image from "next/image"
import { useState } from "react"

// Composant d'image avec gestion d'erreur
function SafeImage({ src, alt, width, height, className, ...props }: any) {
    const [hasError, setHasError] = useState(false)

    // Utiliser un img HTML standard pour détecter les erreurs (Next.js Image n'a pas onError)
    if (hasError) {
        return (
            <div 
                className={`bg-gray-200 flex items-center justify-center border-2 border-dashed border-gray-400 ${className}`} 
                style={{ minWidth: width, minHeight: height, aspectRatio: `${width}/${height}` }}
            >
                <span className="text-gray-500 text-xs text-center px-2">Image à ajouter</span>
            </div>
        )
    }

    return (
        <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={className}
            onError={() => setHasError(true)}
            {...props}
        />
    )
}

type FlashbackProps = {
    offsetY?: string | number
}

export default function Flashback({ offsetY = 0 }: FlashbackProps) {
    return (
        <section className="relative w-full h-full bg-[#0033FF] text-white py-12 md:py-20 overflow-visible flex items-center">
            {/* Main Content */}
            <div
                className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 h-full flex flex-col justify-center"
                style={offsetY ? { transform: `translateY(${offsetY})` } : undefined}
            >
                {/* Title */}
                <div className="text-center mb-12 md:mb-16 relative z-30">
                    <h2
                        className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black inline-block relative"
                        style={{ fontFamily: "'UnisonPro', sans-serif" }}
                    >
                        FLASHBACK
                    </h2>
                </div>

                {/* Content Container */}
                <div className="relative w-full h-full overflow-visible">
                    {/* Group Photos - Polaroid Style */}
                    <div className="relative w-full h-full">
                        {/* Photo 1 - Center Left */}
                        <div className="absolute top-20 left-0 md:left-10 w-40 md:w-64 lg:w-80 transform rotate-[-8deg] z-20 shadow-2xl hover:scale-105 transition-transform duration-300">
                            <div>
                                <SafeImage
                                    src="/images/flashback/frame.png"
                                    alt="Training Camp Group Photo 1"
                                    width={400}
                                    height={500}
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>

                        {/* Photo 2 - Right of Photo 1 */}
                        <div className="absolute top-32 left-28 md:left-48 lg:left-64 w-40 md:w-64 lg:w-80 transform rotate-[5deg] z-30 shadow-2xl hover:scale-105 transition-transform duration-300">
                            <div>
                                <SafeImage
                                    src="/images/flashback/frame.png"
                                    alt="Training Camp Group Photo 2"
                                    width={400}
                                    height={500}
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>

                        {/* Photo 3 - Below Photo 1 */}
                        <div className="absolute top-64 left-4 md:left-20 w-40 md:w-64 lg:w-80 transform rotate-[3deg] z-10 shadow-2xl hover:scale-105 transition-transform duration-300">
                            <div>
                                <SafeImage
                                    src="/images/flashback/frame.png"
                                    alt="Training Camp Group Photo 3"
                                    width={400}
                                    height={500}
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>

                        {/* Photo 4 - Below Photo 2 */}
                        <div className="absolute top-80 left-32 md:left-56 lg:left-72 w-40 md:w-64 lg:w-80 transform rotate-[-6deg] z-20 shadow-2xl hover:scale-105 transition-transform duration-300">
                            <div>
                                <SafeImage
                                    src="/images/flashback/frame.png"
                                    alt="Training Camp Group Photo 4"
                                    width={400}
                                    height={500}
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>

                        {/* Photo 5 - Far Right */}
                        <div className="absolute top-40 right-0 md:right-10 w-40 md:w-64 lg:w-80 transform rotate-[7deg] z-30 shadow-2xl hover:scale-105 transition-transform duration-300">
                            <div>
                                <SafeImage
                                    src="/images/flashback/frame.png"
                                    alt="Training Camp Group Photo 5"
                                    width={400}
                                    height={500}
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Red Statistics Card - Upper Right */}
                    <div className="absolute top-0 right-2 md:right-10 lg:right-20 w-56 md:w-80 lg:w-96 bg-[#FF3333] p-4 md:p-8 transform rotate-[5deg] z-40 shadow-2xl hover:scale-105 transition-transform duration-300">
                        <div className="space-y-2 md:space-y-4 text-left">
                            <p className="text-lg md:text-3xl lg:text-4xl font-black" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                                11 EDITIONS
                            </p>
                            <p className="text-lg md:text-3xl lg:text-4xl font-black" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                                + 750 PARTICIPANTS
                            </p>
                            <p className="text-lg md:text-3xl lg:text-4xl font-black" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                                +12 FORMATIONS DIFFÉRENTES
                            </p>
                            <p className="text-lg md:text-3xl lg:text-4xl font-black" style={{ fontFamily: "'UnisonPro', sans-serif" }}>
                                200 COACH ET MENTORS
                            </p>
                        </div>
                    </div>

                    {/* Vintage Desktop Computer - Bottom Left */}
                    <div className="absolute bottom-10 left-0 md:left-10 w-40 md:w-64 lg:w-80 transform rotate-[-3deg] z-10 opacity-90 hover:scale-105 transition-transform duration-300">
                        <SafeImage
                            src="/images/flashback/vintage-pc.png"
                            alt="Vintage Computer"
                            width={400}
                            height={400}
                            className="w-full h-auto drop-shadow-xl"
                        />
                    </div>

                    {/* Keyboard and Mouse - Bottom Right */}
                    <div className="absolute bottom-20 right-0 md:right-10 w-48 md:w-72 lg:w-96 transform rotate-[4deg] z-10 opacity-90 hover:scale-105 transition-transform duration-300">
                        <SafeImage
                            src="/images/flashback/keyboard-mouse.png"
                            alt="Vintage Keyboard and Mouse"
                            width={500}
                            height={300}
                            className="w-full h-auto drop-shadow-xl"
                        />
                    </div>

                    {/* Keyboard Keys T and C - Mid Right */}
                    <div className="absolute top-1/2 right-12 md:right-32 lg:right-40 transform -translate-y-1/2 z-30 hidden md:block">
                        {/* Key T */}
                        <div className="relative mb-4 transform rotate-[-5deg] hover:scale-110 transition-transform duration-300">
                            <SafeImage
                                src="/images/flashback/key-t.png"
                                alt="Keyboard Key T"
                                width={80}
                                height={80}
                                className="w-16 md:w-20 lg:w-24 h-auto drop-shadow-lg"
                            />
                        </div>
                        {/* Key C */}
                        <div className="relative transform rotate-[3deg] hover:scale-110 transition-transform duration-300">
                            <SafeImage
                                src="/images/flashback/key-c.png"
                                alt="Keyboard Key C"
                                width={80}
                                height={80}
                                className="w-16 md:w-20 lg:w-24 h-auto drop-shadow-lg"
                            />
                        </div>
                    </div>

                    {/* Lightning Bolts - Above Keys */}
                    <div className="absolute top-1/3 right-8 md:right-28 lg:right-36 z-30 flex flex-col gap-2 hidden md:flex">
                        <div className="transform rotate-[-15deg]">
                            <Image
                                src="/images/eclair.png"
                                alt="Lightning Bolt"
                                width={60}
                                height={60}
                                className="w-12 md:w-16 lg:w-20 h-auto opacity-90"
                            />
                        </div>
                        <div className="transform rotate-[-10deg] ml-4">
                            <Image
                                src="/images/eclair.png"
                                alt="Lightning Bolt"
                                width={60}
                                height={60}
                                className="w-12 md:w-16 lg:w-20 h-auto opacity-90"
                            />
                        </div>
                        <div className="transform rotate-[-5deg] ml-2">
                            <Image
                                src="/images/eclair.png"
                                alt="Lightning Bolt"
                                width={60}
                                height={60}
                                className="w-12 md:w-16 lg:w-20 h-auto opacity-90"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

