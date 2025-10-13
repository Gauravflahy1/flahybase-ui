import React from 'react'

const KnowYourAncestry = () => {
  return (
    <div className="bg-[url('/life/Maskgroup.png')] bg-cover bg-center bg-no-repeat sm:min-h-screen flex flex-col items-center justify-start">
      {/* Heading */}
      <h1 className="text-center font-extrabold text-2xl sm:text-3xl md:text-4xl py-10 sm:py-16 md:py-20">
        Know Your Ancestry
      </h1>

      {/* Responsive iframe container */}
      <div className="w-full flex justify-center px-4 sm:px-20 md:px-10 pb-10 lg:ml-64 sm:ml-32">
        <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden mx-auto">
          <iframe
            src="/life/sample.html"
            title="Long HTML"
            className="absolute top-0 left-0 w-full h-full sm:ml-20 border-none"
          />
        </div>
      </div>
    </div>
  )
}

export default KnowYourAncestry
