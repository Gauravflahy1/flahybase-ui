'use client';
import React from 'react';
import { usePathname } from 'next/navigation';

import PrescriptionIcon from './icons/PrescriptionIcon';
import DosageIcon from './icons/DosageIcon';
import StrengthIcon from './icons/StrengthIcon';
import SavingsIcon from './icons/SavingsIcon';
import ComfortIcon from './icons/ComfortIcon';

// Example extra icons for the neuro page
import BrainIcon from './icons/BrainIcon';
import FocusIcon from './icons/FocusIcon';
import CalmIcon from './icons/CalmIcon';

// Define separate benefit lists
const clarityBenefits = [
  { title: "Personalized Prescription Best Possible Outcome", icon: <PrescriptionIcon /> },
  { title: "Dosage Just the right amount for you", icon: <DosageIcon /> },
  { title: "Build Lasting Mental Health Strength", icon: <StrengthIcon /> },
  { title: "Save Money and Time on Your Recovery Journey", icon: <SavingsIcon /> },
  { title: "Avoid Discomfort, Reduce Side Effects", icon: <ComfortIcon /> },
];

const neuroBenefits = [
  { title: "Enhance Cognitive Performance", icon: <BrainIcon /> },
  { title: "Improve Mental Focus and Clarity", icon: <FocusIcon /> },
  { title: "Support Emotional Balance", icon: <CalmIcon /> },
  { title: "Personalized Neurological Insights", icon: <PrescriptionIcon /> },
  { title: "Optimize Treatment Effectiveness", icon: <StrengthIcon /> },
];

const AccelerateRecovery = () => {
  const pathname = usePathname();

  // detect which page you're on
  const isNeuro = pathname.includes('flahyneuro');

  // set benefits + heading based on route
  const benefits = isNeuro ? neuroBenefits : clarityBenefits;
  const heading = isNeuro
    ? "How FlahyNeuro’s Genetic Insight Accelerates Cognitive Recovery"
    : "How FlahyClarity’s Non-Invasive Pharmacogenetic Assessment Will Accelerate Your Recovery";

  return (
    <div className="bg-[#E4F7F6] lg:py-[50px] py-[30px]">
      <div className="container mx-auto px-4">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] md:px-0 px-4 font-bold text-center mb-10">
          {heading.split(' ').map((part, i) =>
            i === 0 ? (
              <React.Fragment key={i}>{part} </React.Fragment>
            ) : (
              <span key={i} className="block">{part}</span>
            )
          )}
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
