import React from 'react'

const DrugPassport = () => {
  return (
    <div>
        {/* 🌿 Drug Passport Section */}
            <div className="bg-[url('/life/drug-passport-bg.png')] bg-cover bg-top flex flex-col items-center text-center px-6 md:px-20 py-16">
                {/* Heading */}
                <h1 className="text-xl md:text-5xl font-extrabold mb-6">
                    Get Your Drug Passport
                </h1>

                {/* Paragraph */}
                <p className="text-lg md:text-2xl max-w-4xl mb-12">
                    As part of FlahyLife, Flahy conducts a pharmacogenetic assessment, to list suitable drugs most likely to work for you across:
                </p>

                {/* Image Row */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                    <img src="/life/pain.png" alt="Drug category 1" className="w-32 h-32 md:w-32 md:h-32 object-contain" />
                    <img src="/life/inflammation.png" alt="Drug category 6" className="w-32 h-32 md:w-32 md:h-32 object-contain" />
                    <img src="/life/cardiovascularHealth.png" alt="Drug category 3" className="w-32 h-36 md:w-32 md:h-36 object-contain" />
                    <img src="/life/digestiveHealth.png" alt="Drug category 2" className="w-32 h-40 md:w-36 md:h-40 object-contain" />
                    <img src="/life/respiratoryHealth.png" alt="Drug category 5" className="w-32 h-36 md:w-32 md:h-36 object-contain" />
                    <img src="/life/anxiety.png" alt="Drug category 4" className="w-32 h-40 md:w-32 md:h-40 object-contain" />
                    
                    
                </div>
            </div>

    </div>
  )
}

export default DrugPassport