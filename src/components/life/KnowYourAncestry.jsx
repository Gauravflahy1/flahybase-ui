
'use client'

import React from 'react'

const KnowYourAncestry = () => {
  return (

    <div className="bg-[url('/life/Maskgroup.png')] bg-cover bg-no-repeat sm:min-h-screen flex flex-col items-center justify-start">
      {/* Heading */}
      <h1 className="text-center font-extrabold text-2xl sm:text-3xl md:text-4xl sm:py-36 md:py-10">

        Know Your Ancestry
      </h1>

      {/* Responsive iframe container */}

      <div className="w-full pb-10">
        <div className="relative w-[170%] lg:w-[90%] max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden md:ml-16">
          
          {/* Iframe */}
          <iframe
            src="/life/sample.html"
            title="Long HTML"
            className="absolute lg:top-8 sm:top-0 lg:left-0 left-6 w-full h-full border-none"
          />

          {/* Tap Me + Arrow*/}
          {/* <div className="absolute -top-0 left-4 lg:top-4 lg:left-12 transform flex pointer-events-none ">
            
            <div className=" px-4 py-4 rounded-lg lg:text-2xl sm:text-lg font-bold text-[#2C2C2C]">
              Tap Me
            </div>

            
            <img
              src="/life/arrow.png"
              alt="arrow"
              className= " absolute top-0 left-20 lg:top-2 lg:left-24 lg:w-[100px] lg:h-[100px] w-[50px] sm:w-[50px] sm:h-[50px] object-contain mix-blend-multiply"
            />
          </div>  */}


        </div>
      </div>
    </div>
  )
}

export default KnowYourAncestry
