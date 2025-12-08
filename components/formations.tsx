"use client"

import Image from "next/image"

export default function Formations() {
    return (
        <section className="relative w-full min-h-screen bg-[#0033FF] text-white py-12 md:py-20 overflow-visible flex flex-col items-center justify-center">

            {/* Main Container constrained to keep elements grouped like the image */}
            <div className="relative w-full max-w-[1200px] mx-auto px-4 flex flex-col items-center">

                {/* --- 1. TITLE --- */}
                <div className="relative z-40 text-center mb-1 md:mb-2">
                    <h2
                        className="text-3xl md:text-5xl lg:text-7xl font-black inline-block relative uppercase"
                        style={{ fontFamily: "'UnisonPro', sans-serif" }}
                    >
                        FORMATIONS
                        {/* Red underline effect */}
                        <div className="absolute -bottom-2 left-0 right-0 h-2 md:h-4 bg-[#FF3333] -rotate-1 -z-10"></div>
                    </h2>
                </div>

                {/* --- COMPOSITION AREA (Star, Book, Megaphone, CD) --- */}
                <div className="relative w-full flex justify-center items-center mt-2 md:mt-6 min-h-[400px] md:min-h-[600px]">

                    {/* --- 2. MEGAPHONE (Left Side) --- */}
                    {/* Positioned absolute to the left edge of the viewport */}
                    <div className="absolute left-[calc(50%_-_50vw)] -translate-x-1/3 top-[-15%] md:top-[5%] z-30 w-48 sm:w-64 md:w-80 lg:w-96 transform -rotate-12">
                        <Image
                            src="/images/megaphone.png"
                            alt="Megaphone"
                            width={500}
                            height={900}

                        />
                    </div>

                    {/* --- 3. STAR (Background Center) --- */}
                    {/* Centered behind the book - extends to next section */}
                    <div className="absolute left-1/2 top-[22%] md:top-[15%] -translate-x-1/2 -translate-y-1/2 z-15 w-[110%] sm:w-[120%] max-w-[700px] md:max-w-[800px] lg:max-w-[1000px] pointer-events-none">
                        <div className="w-full h-full animate-[spin_20s_linear_infinite]">
                            <Image
                                src="/images/star.png"
                                alt="Star Background"
                                width={900}
                                height={900}
                                className="w-full h-auto opacity-100" // Opacity set to 100 to match the vibrant red in image
                            />
                        </div>
                    </div>

                    {/* --- 4. BOOK (Center Foreground) --- */}
                    {/* The main focal point */}
                    <div className="absolute z-20 w-[100vw] max-w-[500px] md:max-w-[550px] lg:max-w-[700px] transition-transform duration-500 hover:scale-105 left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2">
                        <Image
                            src="/images/book.png"
                            alt="Formation Book"
                            width={800}
                            height={1000}
                            className="w-full h-auto drop-shadow-2xl"
                            priority
                        />
                    </div>

                    {/* --- 5. CD (Bottom Right) --- */}
                    {/* Positioned absolute bottom right, slightly overlapping */}
                    <div className="absolute right-[-20px] -bottom-10 md:right-[-40px] md:bottom-10 lg:right-10 z-30 w-64 sm:w-96 md:w-60 lg:w-72">
                        {/* Added a slight rotation to mimic the perspective 'lying flat' look if possible, or keep spin */}
                        <div className="w-full h-full animate-[spin_10s_linear_infinite]">
                            <Image
                                src="/images/cd.png"
                                alt="CD"
                                width={300}
                                height={300}
                                className="w-full h-auto drop-shadow-xl"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}