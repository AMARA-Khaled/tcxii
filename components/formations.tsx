"use client"

import Image from "next/image"

export default function Formations() {
    return (
        <section className="relative w-full min-h-screen bg-[#0033FF] text-white py-12 md:py-20 overflow-hidden flex flex-col justify-center">
            {/* Main Content */}
            <div className="relative z-20 w-full max-w-[1400px] mx-auto px-0 md:px-8">
                {/* Title */}
                <div className="text-center mb-12 md:mb-24 relative z-30 px-4">
                    <h2
                        className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black inline-block relative"
                        style={{ fontFamily: "'UnisonPro', sans-serif" }}
                    >
                        FORMATIONS
                        <div className="absolute -bottom-2 left-0 right-0 h-3 md:h-4 bg-[#FF3333] -rotate-1 -z-10"></div>
                    </h2>
                </div>

                {/* Formation Layout */}
                <div className="relative flex flex-col md:block items-center justify-center min-h-[500px] md:min-h-[700px]">

                    {/* Megaphone - Mobile: Top Left, Desktop: Absolute Left */}
                    <div className="absolute -top-12 -left-4 md:top-1/2 md:-translate-y-1/2 md:left-0 lg:left-10 w-36 md:w-64 lg:w-80 z-10 transform -rotate-12 md:rotate-0">
                        <Image
                            src="/images/megaphone.png"
                            alt="Megaphone"
                            width={500}
                            height={900}
                            className="w-full h-auto drop-shadow-xl"
                        />
                    </div>

                    {/* Center: Star (behind) + Book (front) */}
                    <div className="relative flex items-center justify-center w-full mt-8 md:mt-0 z-20">
                        {/* Star Background - centered behind book */}
                        <div className="absolute inset-0 flex items-center justify-center z-0">
                            <div className="w-[350px] md:w-[650px] lg:w-[900px]" style={{ animation: "spin 20s linear infinite" }}>
                                <Image
                                    src="/images/star.png"
                                    alt="Star"
                                    width={900}
                                    height={900}
                                    className="w-full h-auto opacity-90"
                                />
                            </div>
                        </div>

                        {/* Book - Front and centered */}
                        <div className="relative z-30 w-[85vw] max-w-[380px] md:max-w-none md:w-[500px] lg:w-[700px] transition-transform duration-500 hover:scale-105">
                            <Image
                                src="/images/book.png"
                                alt="Formation Book"
                                width={800}
                                height={1000}
                                className="w-full h-auto drop-shadow-2xl"
                                priority
                            />
                        </div>
                    </div>

                    {/* CD - Mobile: Bottom Right, Desktop: Absolute Right */}
                    <div className="absolute -bottom-16 -right-6 md:bottom-10 md:right-0 lg:right-10 w-32 md:w-48 lg:w-60 z-30">
                        <div className="w-full h-full" style={{ animation: "spin 10s linear infinite" }}>
                            <Image
                                src="/images/cd.png"
                                alt="CD"
                                width={300}
                                height={300}
                                className="w-full h-auto drop-shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>


        </section>
    )
}
