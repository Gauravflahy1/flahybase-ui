import Image from 'next/image'
import React from 'react'

const Pharmacogenetic = () => {
  return (
    <div>
      {/* 💊 Pharmacogenetic Section */}

      <div className="bg-[#E4F7F6] bg-center bg-cover flex flex-col items-center text-center px-6 md:px-32 py-16">
        {/* Heading */}
        <h1 className="text-xl md:text-4xl font-bold mb-8">

          {`How FlahyLife's Non-Invasive Pharmacogenetic Assessment Accelerates Your Recovery`}


        </h1>

        {/* Image */}
        <div className="flex justify-center mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl">
            <Image unoptimized width={100} height={100} src="/life/Pharmacogenetic1.png" alt="Pharma 1" className="h-44 w-full lg:h-56 object-contain rounded-lg" />
            <Image unoptimized width={100} height={100} src="/life/Pharmacogenetic2.png" alt="Pharma 2" className="h-44 w-full lg:h-56 object-contain rounded-lg" />
            <Image unoptimized width={100} height={100} src="/life/Pharmacogenetic3.png" alt="Pharma 3" className="h-44 w-full lg:h-56 object-contain rounded-lg" />
            <Image unoptimized width={100} height={100} src="/life/Pharmacogenetic4.png" alt="Pharma 4" className="h-44 w-full lg:h-56 object-contain rounded-lg" />          </div>
        </div>
      </div>

    </div>
  )
}

export default Pharmacogenetic