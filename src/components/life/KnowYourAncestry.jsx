<<<<<<< HEAD
'use client'
=======
>>>>>>> dev
import React from 'react'

const KnowYourAncestry = () => {
  return (
<<<<<<< HEAD
    <div className="bg-[url('/life/Maskgroup.png')] bg-cover bg-no-repeat sm:min-h-screen flex flex-col items-center justify-start">
      {/* Heading */}
      <h1 className="text-center font-extrabold text-2xl sm:text-3xl md:text-4xl sm:py-36 md:py-10">
=======
    <div className="bg-[url('/life/Maskgroup.png')] bg-cover bg-center bg-no-repeat sm:min-h-screen flex flex-col items-center justify-start">
      {/* Heading */}
      <h1 className="text-center font-extrabold text-2xl sm:text-3xl md:text-4xl py-10 sm:py-16 md:py-20">
>>>>>>> dev
        Know Your Ancestry
      </h1>

      {/* Responsive iframe container */}
<<<<<<< HEAD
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

=======
      <div className="w-full flex justify-center px-4 sm:px-20 md:px-10 pb-10 lg:ml-64 sm:ml-32">
        <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden mx-auto">
          <iframe
            src="/life/sample.html"
            title="Long HTML"
            className="absolute top-0 left-0 w-full h-full sm:ml-20 border-none"
          />
>>>>>>> dev
        </div>
      </div>
    </div>
  )
}

export default KnowYourAncestry
