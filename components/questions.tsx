"use client"

import Image from "next/image"
import questions from '../data/questions.json';
export default function Questions() {
    return (
        <section className="relative w-full min-h-screen bg-[#0033FF] text-white px-6 md:px-12 overflow-hidden flex flex-col justify-center">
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
        </section>
    )
}
