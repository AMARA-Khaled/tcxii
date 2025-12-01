"use client"

import Image from "next/image"

export default function Formations() {
    return (
        <section className="relative w-full min-h-screen bg-[#0033FF] text-white py-20 px-6 md:px-12 overflow-hidden">
            {/* Scanlines effect */}
            <div className="scanlines absolute inset-0 pointer-events-none z-10 opacity-10" />

            {/* Main Content */}
            <div className="relative z-20 max-w-[1400px] mx-auto">
                {/* Title */}
                <div className="text-center mb-16">
                    <h2
                        className="text-3xl md:text-7xl font-black "
                        style={{ fontFamily: "'Unison Pro', sans-serif" }}
                    >
                        FORMATIONS
                        <div className="absolute -bottom-2 left-0 right-0 h-2 bg-[#FF3333]"></div>
                    </h2>
                </div>

                {/* Formation Layout */}
                <div className="relative flex items-center justify-center min-h-[600px]">
                    {/* Megaphone - Left */}
                    <div className="absolute left-50px lg:left-10 top-1/2 -translate-y-1/2 w-48 md:w-64 lg:w-64 z-30">
                        <Image
                            src="/images/megaphone.png"
                            alt="Megaphone"
                            width={500}
                            height={900}
                            className="w-full h-auto"
                        />
                    </div>

                    {/* Center: Star (behind) + Book (front) */}
                    <div className="relative flex items-center justify-center">
                        {/* Star Background - centered behind book */}
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                            <Image
                                src="/images/star.png"
                                alt="Star"
                                width={500}
                                height={500}
                                className="w-[400px] md:w-[500px] lg:w-[600px] h-auto"
                            />
                        </div>

                        {/* Book - Front and centered */}
                        <div className="relative z-20 w-full max-w-md lg:max-w-lg">
                            <Image
                                src="/images/book.png"
                                alt="Formation Book"
                                width={600}
                                height={800}
                                className="w-full h-auto drop-shadow-2xl"
                                priority
                            />
                        </div>
                    </div>

                    {/* CD - Bottom Right */}
                    <div className="absolute bottom-0 right-0 lg:right-10 w-32 md:w-40 lg:w-48 z-30">
                        <Image
                            src="/images/cd.png"
                            alt="CD"
                            width={200}
                            height={200}
                            className="w-full h-auto"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
