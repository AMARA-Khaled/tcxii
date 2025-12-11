"use client"

import Image from "next/image"
import { useState } from "react"

interface SafeImageProps {
    src: string
    alt: string
    width?: number
    height?: number
    className?: string
    fill?: boolean
    [key: string]: unknown
}

// Composant d'image avec gestion d'erreur
function SafeImage({ src, alt, width, height, className, fill, ...props }: SafeImageProps) {
    const [hasError, setHasError] = useState(false)

    if (hasError) {
        return (
            <div
                className={`bg-gray-200 flex items-center justify-center border-2 border-dashed border-gray-400 ${className}`}
                style={fill ? { width: '100%', height: '100%' } : { minWidth: width, minHeight: height, aspectRatio: `${width}/${height}` }}
            >
                <span className="text-gray-500 text-xs text-center px-2">Image manquante</span>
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

export default function Flashback() {
    // Tableau des rotations pour effet polaroid aléatoire
    const rotations = [-5, -3, 2, 4, -2, 3]
    // Images from tcxi folder
    const images = ['aa.png', 'ee.png', 'qq.png', 'rr.png', 'yy.png', 'zz.png']

    return (
        <section className="relative w-full h-full max-h-[105vh] bg-[#0033FF] text-white py-6 md:py-12 overflow-hidden">
            <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 h-full">
                {/* Title */}
                <div className="text-center mb-12 md:mb-20 relative z-30">
                    <h2
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black inline-block uppercase"
                        style={{ fontFamily: "'UnisonPro', sans-serif" }}
                    >
                        FLASHBACK
                    </h2>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 h-full">
                    {/* LEFT COLUMN - 3x2 Grid */}
                    <div className="relative h-full flex items-center justify-center">
                        <div className="grid grid-cols-3 grid-rows-2 gap-4 md:gap-6">
                            {images.map((image, i) => (
                                <div
                                    key={i}
                                    className={`transform hover:scale-105 transition-all duration-300 shadow-2xl`}
                                    style={{ rotate: `${rotations[i]}deg` }}
                                >
                                    <SafeImage
                                        src={`/images/tcxi/${image}`}
                                        alt={`Training Camp Photo ${i + 1}`}
                                        width={200}
                                        height={250}
                                        className="w-full h-auto"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN - Post-it */}
                    <div className="relative flex items-start justify-center h-full">
                        <div className="w-[220px] md:w-[280px] lg:w-[320px] transform -translate-y-8 rotate-[3deg] hover:scale-105 transition-transform duration-300">
                            <Image
                                src="Group 209.svg"
                                alt="Post-it Note"
                                width={400}
                                height={400}
                                className="w-full h-auto drop-shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
