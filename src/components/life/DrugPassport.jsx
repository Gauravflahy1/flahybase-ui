import Image from 'next/image'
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
                    <Image
                        src="/life/pain.png"
                        alt="Drug category 1"
                        width={128}
                        height={128}
                        unoptimized
                        className="w-32 h-32 object-contain"
                    />
                    <Image
                        src="/life/inflammation.png"
                        alt="Drug category 6"
                        width={128}
                        height={128}
                        unoptimized
                        className="w-32 h-32 object-contain"
                    />
                    <Image
                        src="/life/cardiovascularHealth.png"
                        alt="Drug category 3"
                        width={128}
                        height={144}
                        unoptimized
                        className="w-32 h-36 object-contain"
                    />
                    <Image
                        src="/life/digestiveHealth.png"
                        alt="Drug category 2"
                        width={144}
                        height={160}
                        unoptimized
                        className="w-36 h-40 object-contain"
                    />
                    <Image
                        src="/life/respiratoryHealth.png"
                        alt="Drug category 5"
                        width={128}
                        height={144}
                        unoptimized
                        className="w-32 h-36 object-contain"
                    />
                    <Image
                        src="/life/anxiety.png"
                        alt="Drug category 4"
                        width={128}
                        height={160}
                        unoptimized
                        className="w-32 h-40 object-contain"
                    />
                </div>
            </div>

        </div>
    )
}

export default DrugPassport