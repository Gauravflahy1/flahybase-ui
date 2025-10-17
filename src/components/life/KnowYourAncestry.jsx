import React from 'react'

const KnowYourAncestry = () => {
  return (
    <div className="bg-[url('/life/Maskgroup.png')] bg-cover bg-fit bg-no-repeat sm:min-h-screen flex flex-col items-center justify-start">
      {/* Heading */}
      <h1 className="text-center font-extrabold text-2xl sm:text-3xl md:text-4xl sm:py-36 md:py-10">
        Know Your Ancestry
      </h1>

      {/* Responsive iframe container */}
     <div className="w-full pb-10">
  <div className="relative lg:w-[90%] max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden md:ml-16">
    
    {/* Iframe */}
    <iframe
      src="/life/sample.html"
      title="Long HTML"
      className="absolute top-0 left-0 w-full h-full border-none"
    />

    {/* Tap Me label with arrow */}
    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none">
  {/* Label */}
  <div className="bg-white bg-opacity-70 px-2 py-1 rounded text-sm font-semibold">
    Tap Me
  </div>
  {/* Down arrow */}
  <div className="w-0 h-0 border-l-6 border-r-6 border-t-6 border-l-transparent border-r-transparent border-t-black" />
</div>


  </div>
</div>




    </div>
  )
}

export default KnowYourAncestry
