"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import questions from '../data/questions.json';

export default function Questions() {
    const [showLightningT, setShowLightningT] = useState(false)
    const [showLightningC, setShowLightningC] = useState(false)

    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === 't') {
                setShowLightningT(true)
                setTimeout(() => setShowLightningT(false), 1000)
            }
            if (e.key.toLowerCase() === 'c') {
                setShowLightningC(true)
                setTimeout(() => setShowLightningC(false), 1000)
            }
        }

        window.addEventListener('keydown', handleKeyPress)
        return () => window.removeEventListener('keydown', handleKeyPress)
    }, [])

    return (
        <section className="relative w-full h-full bg-[#0033FF] text-white px-6 md:px-12 overflow-hidden flex flex-col justify-center">
            {/* Scanlines effect */}

            {/* Main Content */}
            <div className="relative z-20 max-w-[1400px] mx-auto mb-20">
                {/* Title */}
                <div className="text-center mt-8 mb-16">
                    <h2
                        className="text-3xl md:text-5xl font-black inline-block relative"
                        style={{ fontFamily: "'UnisonPro', sans-serif" }}
                    >
                        Q&A
                        <div className="absolute -bottom-2 left-0 right-0 h-3 md:h-4 bg-[#FF3333] -rotate-1 -z-10"></div>
                    </h2>
                </div>
                {/* Questions List */}
                <div className="flex flex-col items-center justify-center ">
                    {questions.questions.map((item, index) => (
                        <div className="flex flex-col w-full max-w-4xl mb-8" key={index}>
                            <div className="flex flex-row items-center mb-2 gap-2 md:gap-4">
                                <div className=" flex-shrink-0">
                                    <Image
                                        src={item.imagePath}
                                        alt="Question Button"
                                        width={800}
                                        height={150}
                                        className="w-8  lg:w-12 h-auto"
                                    >

                                    </Image>
                                </div>
                                <div className="text-xs sm:text-sm md:text-lg lg:text-xl font-semibold flex-1" style={{ fontFamily: "'unisonPro', sans-serif" }}>
                                    <p>{item.question}</p>
                                </div>
                            </div>
                            <div className="w-full text-sm sm:text-base md:text-lg lg:text-xl">
                                <p>Réponse : {item.answer}</p>
                            </div>
                        </div>

                    ))}
                </div>
            </div>

            {/* Interactive Keys at Bottom */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-8 md:gap-12 z-30">
                {/* Key T with Lightning */}
                <div className="relative">
                    <div className="transform rotate-[-10deg] hover:scale-110 transition-transform duration-300 cursor-pointer">
                        <Image
                            src="/images/flashback/key-t.png"
                            alt="Press T Key"
                            width={100}
                            height={100}
                            className="w-16 md:w-24 lg:w-28 h-auto drop-shadow-2xl"
                        />
                    </div>
                    {/* Lightning bolts for T */}
                    {showLightningT && (
                        <div className="absolute -top-12 -left-4 flex flex-col gap-2 animate-pulse">
                            <Image src="/images/flashback/eclair.png" alt="Lightning" width={40} height={40} className="w-8 md:w-12 h-auto transform rotate-[-15deg]" />
                            <Image src="/images/flashback/eclair.png" alt="Lightning" width={35} height={35} className="w-6 md:w-10 h-auto transform rotate-[10deg] ml-4" />
                        </div>
                    )}
                </div>

                {/* Key C with Lightning */}
                <div className="relative">
                    <div className="transform rotate-[8deg] hover:scale-110 transition-transform duration-300 cursor-pointer">
                        <Image
                            src="/images/flashback/key-c.png"
                            alt="Press C Key"
                            width={100}
                            height={100}
                            className="w-16 md:w-24 lg:w-28 h-auto drop-shadow-2xl"
                        />
                    </div>
                    {/* Lightning bolts for C */}
                    {showLightningC && (
                        <div className="absolute -top-12 -right-4 flex flex-col gap-2 animate-pulse">
                            <Image src="/images/flashback/eclair.png" alt="Lightning" width={40} height={40} className="w-8 md:w-12 h-auto transform rotate-[20deg]" />
                            <Image src="/images/flashback/eclair.png" alt="Lightning" width={35} height={35} className="w-6 md:w-10 h-auto transform rotate-[-10deg] mr-4" />
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
