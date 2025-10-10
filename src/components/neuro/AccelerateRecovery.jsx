'use client';
import React from 'react';
import { usePathname } from 'next/navigation';

import PrescriptionIcon from './icons/PrescriptionIcon';
import DosageIcon from './icons/DosageIcon';
import StrengthIcon from './icons/StrengthIcon';
import Dollar from './icons/Dollar';
import PersonIcon from './icons/PersonIcon';


// Define separate benefit lists

const neuroBenefits = [
  { title: "Personalized Prescription Best Possible Outcome", icon: <PrescriptionIcon />},
  { title: "Dosage Just the right amount for you", icon: <DosageIcon /> },
  { title: "Better Control", icon: <StrengthIcon /> },
  { title: "Save Money and Time on Your Recovery Journey", icon: <Dollar /> },
  { title: "Avoid Discomfort, Reduce Side Effects", icon: <PersonIcon /> },
  
];

const AccelerateRecovery = () => {
  const pathname = usePathname();

  // detect which page you're on
  const isNeuro = pathname.includes('flahyneuro');

  // set benefits + heading based on route
  const benefits = isNeuro ? neuroBenefits : clarityBenefits;
  
  return (
    <div className="bg-[#E4F7F6] lg:py-[50px] py-[30px]">
      <div className="container mx-auto px-4">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] md:px-0 px-4 font-bold text-center mb-10">
          How FlahyNeuro’s Non-Invasive Pharmacogenetic Assessment Will Accelerate Your Recovery
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {benefits.map((item, i) => (
            <div
              key={i}
              className="
                flex flex-col items-center text-center
                [flex:1_1_calc(50%-1.5rem)] 
                md:[flex:1_1_calc(33.333%-1.5rem)] 
                lg:[flex:1_1_calc(20%-1.5rem)]
              "
            >
              <div className="flex justify-center items-center sm:w-[152px] sm:h-[152px] w-[107px] h-[107px] rounded-full mx-auto bg-[#FFFFFFE5] condition-icon">
                {item.icon}
              </div>

              <h3
                className={`font-semibold md:text-lg text-[15px] md:mb-[10px] mb-1 md:mt-[18px] mt-[10px] ${
                  i === benefits.length - 1 ? "sm:px-0 px-[80px]" : ""
                }`}
              >
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AccelerateRecovery;
