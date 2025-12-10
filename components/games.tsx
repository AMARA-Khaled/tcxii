"use client"

import { useState } from "react"
import Image from "next/image"
import Snake from "./snake"
import Tetris from "./tetris"

type GameType = "snake" | "tetris"

export default function Games() {
   const [currentGame, setCurrentGame] = useState<GameType>("snake")

   const toggleGame = () => {
      setCurrentGame(prev => prev === "snake" ? "tetris" : "snake")
   }

   return (
      <section 
         className="relative flex flex-col justify-start hover:cursor-help items-center w-full bg-[#111111] text-white pt-24 md:pt-32 lg:pt-20 pb-16 lg:pb-20 px-6 md:px-12 lg:px-16 h-full"
      > 
         <div className="w-full h-full flex flex-col justify-center items-center">
            <div className="relative md:w-[90%] lg:w-auto">
               <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                  {/* Controls - hidden on mobile, shown on md+ */}
                  <div className="hidden md:block md:w-[200px] lg:w-[250px] flex-shrink-0">
                     <Image
                        src={currentGame === "snake" ? "/games/Group 197.svg" : "/games/Group 203.svg"}
                        alt="Games controls"
                        width={250}
                        height={400}
                        className="w-full h-auto object-contain"
                     />
                  </div>
                  
                  {/* TV with game */}
                  <div className="relative flex-shrink-0">
                     <Image 
                        src="/games/Group%20200.svg"
                        alt="Games Section"
                        width={700}
                        height={700}
                        className="w-full max-w-[400px] md:max-w-[450px] lg:max-w-[550px] h-auto object-contain"
                     />
                     {/* Game positioned inside the TV screen */}
                     <div className="absolute top-[12%] left-[14%] w-[72%] h-[52%] flex items-center justify-center overflow-hidden">
                        {currentGame === "snake" ? <Snake /> : <Tetris />}
                     </div>
                  </div>
               </div>
               
               {/* Controls for mobile - shown below TV */}
               <div className="md:hidden flex justify-center mt-4">
                  <Image
                     src={currentGame === "snake" ? "/games/Group 197.svg" : "/games/Group 203.svg"}
                     alt="Games controls"
                     width={200}
                     height={300}
                     className="w-[150px] h-auto object-contain"
                  />
               </div>
            </div>
            
            {/* Game Switcher Button */}
            <button
               onClick={toggleGame}
               className="mt-6 px-6 py-3 bg-gradient-to-r from-[#003FEF] to-[#F95356] text-white font-bold rounded-lg transition-all duration-500 shadow-lg hover:cursor-pointer hover:shadow-2xl transform hover:scale-110 hover:-translate-y-1 active:scale-95 active:translate-y-0 hover:animate-none"
            >
               Switch to {currentGame === "snake" ? "Tetris" : "Snake"}
            </button>
         </div>

      </section>
   )


}