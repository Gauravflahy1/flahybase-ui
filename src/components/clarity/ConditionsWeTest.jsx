import React from "react";

import DepressionIcon from "./icons/DepressionIcon";
import AnxietyIcon from "./icons/AnxietyIcon";
import ADHDIcon from "./icons/ADHDIcon";
import OCDIcon from "./icons/OCDIcon";
import PTSDIcon from "./icons/PTSDIcon";
import SubstanceIcon from "./icons/SubstanceIcon";
import InsomniaIcon from "./icons/InsomniaIcon";
import EatingDisorderIcon from "./icons/EatingDisorderIcon";
import MoodDisorderIcon from "./icons/MoodDisorderIcon";
import HallucinationIcon from "./icons/HallucinationIcon";
import PtsdIcon from "./icons/PtsdIcon";
import OcdIcon from "./icons/OCDIcon";

const conditions = [
  {
    title: "Depression",
    description:
      "Persistent sadness or loss of interest that affects daily life.",
    icon: <DepressionIcon />,
  },
  {
    title: "Anxiety",
    description:
      "Excessive worry, fear, or nervousness that feels hard to control.",
    icon: <AnxietyIcon />,
  },
  {
    title: "ADHD/ADD",
    description:
      "Ongoing inattention, impulsivity, or restlessness impacting focus.",
    icon: <ADHDIcon />,
  },
  {
    title: "OCD",
    description:
      "Recurring unwanted thoughts, or repetitive behaviours that interfere with daily life.",
    icon: <OcdIcon />,
  },
  {
    title: "PTSD",
    description:
      "Distress or heightened alertness after a traumatic event.",
    icon: <PtsdIcon />,
  },
  {
    title: "Substance Use Disorder",
    description:
      "Dependence on alcohol or drugs that interferes with health and relationships.",
    icon: <SubstanceIcon />,
  },
  {
    title: "Insomnia",
    description:
      "Difficulty falling or staying asleep, leading to fatigue and poor concentration.",
    icon: <InsomniaIcon />,
  },
  {
    title: "Eating Disorders",
    description:
      "Unhealthy relationship with food that harms physical or emotional well-being.",
    icon: <EatingDisorderIcon />,
  },
  {
    title: "Mood Disorders",
    description:
      "Disturbances in emotional state or bipolar cycles, that disrupt daily life and relationships.",
    icon: <MoodDisorderIcon />,
  },
  {
    title: "Hallucinations",
    description:
      "Distress or heightened alertness after a traumatic event.",
    icon: <HallucinationIcon />,
  },
];


const ConditionTest = () => {
  return (
    <div className="bg-[#FFFEFE] lg:py-[50px] py-[30px]">
      <div className="container mx-auto px-4">
        <h2 className="lg:text-[36px] text-[26px] leading-[30px] font-bold text-center mb-10">
          Conditions We Test For
        </h2>

        <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 md:gap-6 gap-2">
          {conditions.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[10px] text-center border-[0.5px] md:py-[24px] py-4 border-[#80808080] sm:mt-[70px] mt-[60px]"
            >
              <div className="flex justify-center items-center sm:w-[152px] sm:h-[152px] w-[107px] h-[107px] rounded-full bg-[#FFFADE] mx-auto md:mt-[-80px] mt-[-70px] shadow-[0px_4px_10px_0px_#00000014] condition-icon">{item.icon}</div>
              <h3 className="font-semibold md:text-lg text-[15px] md:mb-[10px] mb-1 md:mt-[16px] mt-[10px] px-[7px]">{item.title}</h3>
              <p className="md:text-base text-[13px] md:leading-[19px] leading-[15px] text-[#393939] md:px-[24px] px-3">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};




export default ConditionTest;
