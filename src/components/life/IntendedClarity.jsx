import React from "react";


import MentalHealthIcon from "./icons/MentalHealthIcon";
import MedicationEffect from "./icons/MedicationEffect";
import MedicationSideEffectIcon from "./icons/MedicationSideEffectIcon";


const conditions = [
  {
    title: "You are considering taking medical for improving your mental health ",
    icon: <MentalHealthIcon />,
  },
  {
    title: "Your current medication is not effective. ",
    icon: <MedicationEffect />,
  },
  {
    title: " Your current medication is causing side effect.  ",
    icon: <MedicationSideEffectIcon />,
  }
];


const IntendedClarity = () => {
  return (
    <div className="bg-[#FFFEFE] lg:py-[50px] py-[30px]">
      <div className="container mx-auto px-4">
        <h2 className="lg:text-[36px] text-[26px] leading-[30px] font-bold text-center mb-2">
<<<<<<< HEAD
          Intended Use of the FlahyLife Drug Passport
        </h2>
        <p className="text-[#4F4F4F] md:leading-[24px] leading-[18px] md:text-lg text-sm xl:px-[145px] text-center md:mb-[20px]">FlahyLife empowers your clinician with insight needed to personalize your treatment journey. <span className="block">FlahyLife is intended to for use in any of the following scenarios:</span>  </p>
=======
          Intended Use of FlahyClarity
        </h2>
        <p className="text-[#4F4F4F] md:leading-[24px] leading-[18px] md:text-lg text-sm xl:px-[145px] text-center md:mb-[20px]">FlahyClarity empowers your clinician with insight needed to personalize your treatment journey. <span className="block">FlahyClarity is intended to for use in any of the following scenarios:</span>  </p>
>>>>>>> dev

        <div className="grid  md:grid-cols-3 grid-cols-1 md:gap-6 gap-2 xl:px-[50px]">
          {conditions.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[10px] text-center border-[0.5px] md:py-[24px] py-4 md:px-[30px] border-[#80808080] sm:mt-[70px] mt-[60px]"
            >
              <div className="flex justify-center items-center sm:w-[152px] sm:h-[152px] w-[107px] h-[107px] rounded-full bg-[#FFFADE] mx-auto md:mt-[-100px] mt-[-70px] shadow-[0px_4px_10px_0px_#00000014] condition-icon">{item.icon}</div>
              <h3 className="font-semibold md:text-lg text-[15px] md:mb-[10px] mb-1 md:mt-[16px] mt-[10px] px-[7px]">{item.title}</h3>
              <p className="md:text-base text-[13px] md:leading-[19px] leading-[15px] text-[#393939] md:px-[24px] px-3">{item.description}</p>
            </div>
          ))}
        </div>

        <p className="text-[#4F4F4F] md:leading-[19px] leading-[18px] text-xs text-center md:mt-[32px] mt-[24px] px-0 xl:px-[175px]">*Note: Do not make any changes to your existing treatment regime without consulting a medical professional. While your genetic makeup plays a major role in how you may respond to medications, your healthcare provider will make the final decision on medication selection based on their judgment, which may include other factors and thus may differ from the recommendations in this report.  </p>
      </div>
    </div>
  );
};




export default IntendedClarity;
