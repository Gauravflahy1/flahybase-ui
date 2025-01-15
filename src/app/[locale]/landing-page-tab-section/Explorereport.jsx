import React from 'react';
import Image from 'next/image';

const Explorereport = () => {
    return (
        <section className='bg-[#FDAF8238] py-[50px]'>
            <div className="container mx-auto">
                 <h2 className='text-dark2 text-35 font-medium leading-10 text-center pb-8'>
                     The FlahyRecovery™ Process Step By Step
                </h2>
                <div className="grid lg:grid-cols-2 grid-cols-1 gap-y-8">
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            className='w-full'  
                            src="/images/report-1.svg" alt="" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            className='w-full'  
                            src="/images/report-2.svg" alt="" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            className='w-full'  
                            src="/images/report-3.svg" alt="" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            className='w-full'  
                            src="/images/report-4.svg" alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Explorereport