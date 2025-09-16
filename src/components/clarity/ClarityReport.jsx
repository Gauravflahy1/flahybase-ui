"use client";
import Image from "next/image";
import React, { useState } from "react";


const ClarityReport = () => {

  return (
    <div className="sm:bg-[url('/clarity/bg-report.png')] bg-[url('/clarity/bg-report-mob.png')]  bg-no-repeat bg-cover bg-center lg:py-[70px] py-[30px]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] font-bold md:px-0 px-[57px] md:mb-[48px] mb-4">
          The FlahyClarity Report
        </h2>
      </div>

      <div className="container">
        {/* Section 1 - Image Left, Text Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
    before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[50%] before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%]  lg:before:left-[50%] sm:before:left-[48%] before:left-[50%] before:translate-x-[-50%] before:h-full 
    sm:before:bg-[url('/clarity/rectange-line-left.png')] before:bg-[url('/clarity/rectange-line-left-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px] "
        >
          {/* Image */}
          <div className="order-1 lg:order-1 bg-white rounded-[30px] border-2 border-[#8080804D] shadow-[0px_2px_6px_0px_#0000002E] flex justify-center items-center py-[15px] px-[30px] relative">
            <Image src={"/clarity/metabolic-img.png"} width={407} height={368} />
          </div>
          {/* Text */}
          <div className="order-2 lg:order-2 lg:px-0 sm:px-[80px] px-[50px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Your Unique Metabolic Profile</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This will be a radar plot of your metabolic enzyme activity profile. Each axis represents a liver enzyme (mainly from the CYP450 family) that processes medications. The shaded regions (Slow → Normal → Fast) show how your unique genetic profile affects drug metabolism.
            </p>
          </div>
        </div>

        {/* Section 2 - Text Left, Image Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
    before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[48%]  before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%] before:left-[50%] before:translate-x-[-50%] before:h-full 
    sm:before:bg-[url('/clarity/rectange-line-right.png')] before:bg-[url('/clarity/rectange-line-right-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]"
        >
          {/* Text */}
          <div className="order-2 lg:order-1 lg:px-0 sm:px-[80px] px-[50px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Your Unique Metabolic Profile</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This will be a radar plot of your metabolic enzyme activity profile. Each axis represents a liver enzyme (mainly from the CYP450 family) that processes medications. The shaded regions (Slow → Normal → Fast) show how your unique genetic profile affects drug metabolism.
            </p>
          </div>
          {/* Image */}
          <div className="order-1 lg:order-2  relative">
            <img src={"/clarity/report2-img.png"} className="xl:max-w-[570px] max-w-full" />
          </div>
        </div>

        {/* Section 3 - Image Left, Text Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
    before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[50%] before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%]  lg:before:left-[50%] sm:before:left-[48%] before:left-[50%] before:translate-x-[-50%] before:h-full 
    sm:before:bg-[url('/clarity/rectange-line-left.png')] before:bg-[url('/clarity/rectange-line-left-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]"
        >
          {/* Image */}
          <div className="order-1 lg:order-1  relative">
            <img src={"/clarity/report3-img.png"} className="xl:max-w-[570px] max-w-full" />
          </div>
          {/* Text */}
          <div className="order-2 lg:order-2 lg:px-0 sm:px-[80px] px-[50px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Your Unique Metabolic Profile</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This will be a radar plot of your metabolic enzyme activity profile. Each axis represents a liver enzyme (mainly from the CYP450 family) that processes medications. The shaded regions (Slow → Normal → Fast) show how your unique genetic profile affects drug metabolism.
            </p>
          </div>
        </div>

        {/* Section 4 - Text Left, Image Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
    before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[48%]  before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%] before:left-[50%] before:translate-x-[-50%] before:h-full 
    sm:before:bg-[url('/clarity/rectange-line-right.png')] before:bg-[url('/clarity/rectange-line-right-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]"
        >
          {/* Text */}
          <div className="order-2 lg:order-1 lg:px-0 sm:px-[80px] px-[50px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Your Unique Metabolic Profile</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This will be a radar plot of your metabolic enzyme activity profile. Each axis represents a liver enzyme (mainly from the CYP450 family) that processes medications. The shaded regions (Slow → Normal → Fast) show how your unique genetic profile affects drug metabolism.
            </p>
          </div>
          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <img src={"/clarity/report4-img.png"} className="xl:max-w-[570px] max-w-full" />
          </div>
        </div>

        {/* Section 5 - Image Left, Text Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center">
          {/* Image */}
          <div className="order-1 lg:order-1 relative">
            <img src={"/clarity/report5-img.png"} className="xl:max-w-[570px] max-w-full" />
          </div>
          {/* Text */}
          <div className="order-2 lg:order-2 lg:px-0 sm:px-[80px] px-[50px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Your Unique Metabolic Profile</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This will be a radar plot of your metabolic enzyme activity profile. Each axis represents a liver enzyme (mainly from the CYP450 family) that processes medications. The shaded regions (Slow → Normal → Fast) show how your unique genetic profile affects drug metabolism.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ClarityReport;
