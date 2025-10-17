"use client";
import Image from "next/image";
import React, { useState } from "react";


const NeuroReport = () => {

  return (
    <div className="sm:bg-[url('/clarity/bg-report.webp')] bg-[url('/clarity/bg-report-mob.png')]  bg-no-repeat bg-cover bg-center lg:py-[70px] py-[30px]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="lg:text-[36px] text-[20px] lg:leading-[43px] leading-[30px] font-bold sm:px-0 px-[50px] md:mb-[48px] mb-4">
          The FlahyNeuro Report
        </h2>
      </div>

      <div className="container">
        {/* Section 1 - Image Left, Text Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
    before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[50%] before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%]  lg:before:left-[50%] sm:before:left-[48%] before:left-[50%] before:translate-x-[-50%] before:h-full 
    sm:before:bg-[url('/clarity/rectange-line-left.png')] before:bg-[url('/clarity/rectange-line-left-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px] "
        >
          {/* Image */}
          <div className="order-1 lg:order-1 rounded-[30px] flex justify-center items-center py-[15px] px-[10px] relative">
            <Image src={"/neuro/UniqueMetabolic.svg"} width={483} height={400} alt="flahy-metabolic" />
          <div className="order-1 lg:order-1 rounded-[30px] flex justify-center items-center py-[15px] px-[10px] relative">
            <Image src={"/neuro/UniqueMetabolic.webp"} className="object-cover" width={484} height={396}  quality={100} alt="flahy-metabolic" />
          </div>
          {/* Text */}
          <div className="order-2 lg:order-2 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[30px] pl-[50px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Your Unique Metabolic Profile</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This will be a radar plot of your metabolic enzyme activity profile. Each axis represents a liver enzyme (mainly from the CYP450 family) that processes medications. The shaded regions (Slow → Normal → Fast) show how your unique genetic profile affects drug metabolism.
            </p>
          </div>
        </div>

        {/* Section 2 - Text Left, Image Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] sm:gap-[28px] gap-[10px] items-center 
    before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[48%]  before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%] before:left-[50%] before:translate-x-[-50%] before:h-full 
    sm:before:bg-[url('/clarity/rectange-line-right.png')] before:bg-[url('/clarity/rectange-line-right-mob.png')] before:bg-no-repeat before:bg-center sm:before:bg-cover before:bg-contain lg:mb-[87px] sm:mb-[50px] mb-[30px]"
        >
          {/* Text */}
          <div className="order-2 lg:order-1 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[50px] pl-[30px] mb-4">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Your Pharmacogenetics</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              The table below will list drugs in sections based on your genetic profile may affect their response to the medicine. It is organized by the type of action that might be needed. Drugs under the dosage adjustment section may need an increased or decreased dosage for optimal treatment results.
            </p>
          </div>
          {/* Image */}
          <div className="order-1 lg:order-2  relative sm:block hidden">
            <img src={"/neuro/Pharmacogenetics.svg"} className="xl:max-w-[550px] max-w-full rounded-3xl" />
            <img src={"/neuro/Pharmacogenetics.svg"} className="xl:max-w-[550px] max-w-full rounded-3xl" />
          </div>
           <div className="order-1 lg:order-2  relative sm:hidden block">
            <img src={"/neuro/report2-img-mob.svg"} className="xl:max-w-[570px] max-w-full rounded-3xl" />
            <img src={"/neuro/report2-img-mob.svg"} className="xl:max-w-[570px] max-w-full rounded-3xl" />
          </div>
        </div>

        {/* Section 3 - Image Left, Text Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
    before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[50%] before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%]  lg:before:left-[50%] sm:before:left-[48%] before:left-[50%] before:translate-x-[-50%] before:h-full 
    sm:before:bg-[url('/clarity/rectange-line-left.png')] before:bg-[url('/clarity/rectange-line-left-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]"
        >
          {/* Image */}
          <div className="order-1 lg:order-1  relative">
            <img src={"/neuro/report3.svg"} className="xl:max-w-[570px] max-w-full" />
            <img src={"/neuro/report3.svg"} className="xl:max-w-[570px] max-w-full" />
          </div>
          {/* Text */}
          <div className="order-2 lg:order-2 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[30px] pl-[50px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Personalized Guidelines In Detail</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This section presents a detailed, drug-category–wise overview of moderate and serious drug interactions and their potential dosage implications, along with corresponding guideline accession IDs for reference.
            </p>
          </div>
        </div>

        {/* Section 4 - Text Left, Image Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
    before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[48%]  before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%] before:left-[50%] before:translate-x-[-50%] before:h-full 
    sm:before:bg-[url('/clarity/rectange-line-right.png')] before:bg-[url('/clarity/rectange-line-right-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]"
        >
          {/* Text */}
          <div className="order-2 lg:order-1 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[50px] pl-[30px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Emerging Biomarkers</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This section highlights genetic variants for which associations to mental health conditions are supported by emerging evidence. Knowing about them can help you make lifestyle changes to strengthen your neurological health.
            </p>
          </div>
          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <img src={"/neuro/report4.svg"} className="xl:max-w-[570px] max-w-full" />
            <img src={"/neuro/report4.svg"} className="xl:max-w-[570px] max-w-full" />
          </div>
        </div>

        {/* Section 5 - Image Left, Text Right */}
        <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center">
          {/* Image */}
          <div className="order-1 lg:order-1 relative">
            <img src={"/neuro/report5.svg"} className="xl:max-w-[570px] max-w-full" />
            <img src={"/neuro/report5.svg"} className="xl:max-w-[570px] max-w-full" />
          </div>
          {/* Text */}
          <div className="order-2 lg:order-2 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[50px] pl-[30px]">
            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Immunological Interactions</h2>
            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
              This section will outline detected biomarkers associated with immune-mediated drug responses, highlighting potential risks for hypersensitivity reactions and corresponding clinical recommendations, along with corresponding guideline accession IDs for reference.
            </p>
          </div>
        </div>
      </div>

    </div>
    </div>
  );
};

export default NeuroReport;
