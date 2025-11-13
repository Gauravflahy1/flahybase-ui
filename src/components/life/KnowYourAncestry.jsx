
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
        </div>
      </div>
    </div>
  )
}

export default KnowYourAncestry
