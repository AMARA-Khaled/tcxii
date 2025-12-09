import Image from "next/image"
import Snake from "./snake"
export default function Games() {

   return (
      <section 
         className="relative flex flex-col justify-start items-center w-full bg-[#111111] text-white pt-24 md:pt-32 lg:pt-20 pb-16 lg:pb-20 px-6 md:px-12 lg:px-16 h-full"
      > 
         <div className="w-full h-full flex flex-col justify-center items-center">
            <div className="relative md:w-[90%] lg:w-auto">
               <Image 
               src="/games/Group%20200.svg"
               alt="Games Section"
               width={700}
               height={700}
               className="w-full lg:max-w-[130%] lg:max-h-[180vh] h-auto object-contain"
               />
               {/* Snake game positioned inside the TV screen */}
               <div className="absolute top-[12%] left-[14%] w-[72%] h-[52%] flex items-center justify-center overflow-hidden">
                  <Snake />
               </div>
            </div>
         </div>

      </section>
   )


}