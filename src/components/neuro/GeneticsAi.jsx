import Image from 'next/image';
import React from 'react';

const GeneticsAi = () => {
    return (
        <div className="bg-[#fff] lg:py-[55px] py-[30px]">
            <div className="container mx-auto px-4">
                <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] md:px-0 px-4 font-bold text-center mb-10">
                    Your Personal AI, Powered By Your Genetics
                </h2>

                <div className="flex lg:flex-row flex-col-reverse items-center justify-center md:mt-12 mt-6 px-4 gap-0 max-w-[900px] mx-auto">
                    {/* Left Text Box */}
                    <div className="mt-2 bg-[#FFFADEB2]  py-4 px-4 lg:py-12 lg:px-8 lg:rounded-tl-[25px] lg:rounded-bl-[25px] border border-[#80808033] lg:w-[60%] w-full flex items-center justify-center shadow-sm relative z-10">
                        <p className="text-xs md:text-base lg:text-lg font-normal text-black leading-[1.5] text-center">
                            Your genetics can shape your disposition toward conditions that cause distress and influence how your body responds to daily habits. Flahy’s Health AI agent translates these insights into practical lifestyle changes, providing clear, personalized recommendations on sleep routines, nutrition, stress management, and daily practices. Rooted in your unique biology, these suggestions will support and strengthen your mental wellbeing.
                        </p>
                    </div>
                    {/* Right Image */}
                    <div className="lg:w-[35%] w-full flex justify-center relative z-20 lg:-ml-4 mb-[10px] lg:mb-0">
                        <Image
                            src={"/neuro/PhoneImgNeuroMobileAI.png"}
                            width={768}
                            height={1365}
                            alt="flahyhealth"
                            className="lg:w-full lg:h-[550px] rounded-[25px] object-fit shadow-md"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GeneticsAi;
