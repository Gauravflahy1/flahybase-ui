import Image from 'next/image';
import React from 'react'



const GeneticsAi = () => {
    return (
        <div className="bg-[#fff] lg:py-[55px] py-[30px]">
            <div className="container mx-auto px-4">
                <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] md:px-0  px-4 font-bold text-center mb-10">
                    Your Personal AI, Powered By Your Genetics
                </h2>

                <div className="flex lg:flex-row flex-col-reverse items-center gap-0 md:mt-[50px] mt-4 ">
                    <div className='bg-[#FFFADEB2] lg:py-[50px] py-[10px] px-[33px] lg:rounded-tl-[15px] lg:rounded-bl-[15px]  border border-[#80808033] lg:w-[45%] sm:w-[90%] sm:mx-0 mx-[10px] genetics-content'>
                        <p className='md:text-lg font-normal text-black leading-[155%] '>Your genetics can shape your disposition toward conditions that cause distress and influence how your body responds to daily habits. Flahy’s Health AI agent translates these insights into practical lifestyle changes, providing clear, personalized recommendations on sleep routines, nutrition, stress management, and daily practices. Rooted in your unique biology, these suggestions will support and strengthen your mental wellbeing.</p>
                    </div>
                    <Image src={"/clarity/computerImg.png"} width={670} height={442}  alt="flahyhealth" className='lg:w-[55%] w-full md:h-[442px] h-[222px] rounded-5'/>
                </div>
            </div>
        </div>
    );
};




export default GeneticsAi;
