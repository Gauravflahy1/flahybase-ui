import React from 'react';
import Image from 'next/image';

const Explorereport = () => {
    return (
        <section className=''>
            <p>
                The FlahyRecovery™ Report And It’s Sections
            </p>
            <div className="container">
                <div className="flex flex-wrap">
                    <div
                        className="flex-1 min-w-[calc(50%-0.5rem)] md:min-w-[calc(50%-1rem)] p-4 m-1 rounded-md"
                    >
                        <Image
                            width={676}
                            height={100}
                            className='w-full'  
                            src="/images/Flahyrecovery.png" alt="" />
                    </div>
                    <div
                        className="flex-1 min-w-[calc(50%-0.5rem)] md:min-w-[calc(50%-1rem)] bg-white p-4 m-1 rounded-md"
                    >
                        <p className="text-center text-gray-700 font-medium">Image2</p>
                    </div>
                    <div
                        className="flex-1 min-w-[calc(50%-0.5rem)] md:min-w-[calc(50%-1rem)] bg-white p-4 m-1 rounded-md"
                    >
                        <p className="text-center text-gray-700 font-medium">Image3 </p>
                    </div>
                    <div
                        className="flex-1 min-w-[calc(50%-0.5rem)] md:min-w-[calc(50%-1rem)] bg-white p-4 m-1 rounded-md"
                    >
                        <p className="text-center text-gray-700 font-medium">Image4</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Explorereport